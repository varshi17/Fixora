package com.fixora.panchayat.controller;

import com.fixora.announcement.entity.Announcement;
import com.fixora.announcement.repository.AnnouncementRepository;
import com.fixora.common.exception.ResourceNotFoundException;
import com.fixora.issue.dto.AssignWorkerRequest;
import com.fixora.issue.dto.IssueDto;
import com.fixora.issue.dto.UpdateStatusRequest;
import com.fixora.issue.service.IssueService;
import com.fixora.panchayat.service.PanchayatService;
import com.fixora.project.entity.DevelopmentProject;
import com.fixora.project.repository.DevelopmentProjectRepository;
import com.fixora.security.SecurityUtils;
import com.fixora.worker.dto.WorkerDto;
import com.fixora.worker.entity.Worker;
import com.fixora.worker.repository.WorkerRepository;
import com.fixora.worker.service.WorkerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/panchayat")
@RequiredArgsConstructor
@Tag(name = "Local Panchayat Operations", description = "Endpoints for Grama Panchayat administration, complaints triage, development projects, workers, and village telemetry")
public class PanchayatController {

    private final PanchayatService panchayatService;
    private final IssueService issueService;
    private final DevelopmentProjectRepository projectRepository;
    private final WorkerRepository workerRepository;
    private final WorkerService workerService;
    private final AnnouncementRepository announcementRepository;

    @GetMapping("/village")
    @Operation(summary = "Get Grama Panchayat demographics, infrastructure status, and ward roster")
    public ResponseEntity<Map<String, Object>> getVillageOverview() {
        return ResponseEntity.ok(panchayatService.getVillageOverview());
    }

    @GetMapping("/dashboard")
    @Operation(summary = "Get Panchayat operational dashboard summary with critical queue and projects")
    public ResponseEntity<Map<String, Object>> getDashboard(
            @RequestParam(required = false, defaultValue = "ALL") String ward) {
        UUID officialUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(panchayatService.getPanchayatDashboard(ward, officialUserId));
    }

    @GetMapping("/complaints")
    @Operation(summary = "Get filtered complaints list for Panchayat desk")
    public ResponseEntity<List<IssueDto>> getComplaints(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String ward,
            @RequestParam(required = false) String search) {
        UUID officialUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(issueService.getAllIssues(status, priority, category, null, ward, search, officialUserId));
    }

    @GetMapping("/priority-queue")
    @Operation(summary = "Get active Panchayat complaints ordered by priority and urgency")
    public ResponseEntity<List<IssueDto>> getPriorityQueue() {
        UUID officialUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(panchayatService.getPriorityQueue(officialUserId));
    }

    @PutMapping("/complaints/{id}/status")
    @Operation(summary = "Update Panchayat complaint status with remarks and resolution details")
    public ResponseEntity<IssueDto> updateComplaintStatus(
            @PathVariable String id,
            @RequestBody UpdateStatusRequest request) {
        UUID officialUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(issueService.updateIssueStatus(id, request, officialUserId));
    }

    @PostMapping("/complaints/{id}/assign")
    @Operation(summary = "Assign complaint to Panchayat worker or crew")
    public ResponseEntity<IssueDto> assignWorker(
            @PathVariable String id,
            @RequestBody AssignWorkerRequest request) {
        UUID officialUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(issueService.assignWorker(id, request, officialUserId));
    }

    @PostMapping("/complaints/{id}/reject")
    @Operation(summary = "Reject complaint with detailed reason")
    public ResponseEntity<IssueDto> rejectComplaint(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        UUID officialUserId = SecurityUtils.getCurrentUserId();
        UpdateStatusRequest req = UpdateStatusRequest.builder()
                .status("REJECTED")
                .remarks(body.getOrDefault("reason", "Declined or marked duplicate by Panchayat Member desk."))
                .build();
        return ResponseEntity.ok(issueService.updateIssueStatus(id, req, officialUserId));
    }

    @PostMapping("/complaints/{id}/accept")
    @Operation(summary = "Accept complaint into active workflow")
    public ResponseEntity<IssueDto> acceptComplaint(
            @PathVariable String id,
            @RequestBody(required = false) Map<String, String> body) {
        UUID officialUserId = SecurityUtils.getCurrentUserId();
        String notes = body != null ? body.get("notes") : "Verified and accepted by Grama Panchayat Member desk";
        UpdateStatusRequest req = UpdateStatusRequest.builder()
                .status("IN_PROGRESS")
                .remarks(notes)
                .build();
        return ResponseEntity.ok(issueService.updateIssueStatus(id, req, officialUserId));
    }

    @GetMapping("/projects")
    @Operation(summary = "Get development projects in Panchayat jurisdiction")
    public ResponseEntity<List<DevelopmentProject>> getProjects(
            @RequestParam(required = false, defaultValue = "ALL") String status) {
        if ("ALL".equalsIgnoreCase(status)) {
            return ResponseEntity.ok(projectRepository.findAllByOrderByCreatedAtDesc());
        }
        return ResponseEntity.ok(projectRepository.findByStatusIgnoreCase(status));
    }

    @PostMapping("/projects")
    @Operation(summary = "Create new Panchayat development project")
    public ResponseEntity<DevelopmentProject> createProject(@RequestBody Map<String, Object> body) {
        String code = "PRJ-2026-" + String.format("%02d", projectRepository.count() + 1);
        DevelopmentProject project = DevelopmentProject.builder()
                .projectCode(code)
                .title((String) body.get("title"))
                .category((String) body.getOrDefault("category", "COMMUNITY_INFRA"))
                .ward((String) body.get("ward"))
                .budgetLakhs(body.get("budgetLakhs") != null ? new BigDecimal(body.get("budgetLakhs").toString()) : BigDecimal.ZERO)
                .progressPercentage(body.get("progressPercentage") != null ? Integer.parseInt(body.get("progressPercentage").toString()) : 0)
                .inCharge((String) body.get("inCharge"))
                .contractor((String) body.get("contractor"))
                .description((String) body.get("description"))
                .photo((String) body.get("photo"))
                .status((String) body.getOrDefault("status", "APPROVED"))
                .build();
        return ResponseEntity.status(HttpStatus.CREATED).body(projectRepository.save(project));
    }

    @PutMapping("/projects/{id}")
    @Operation(summary = "Update development project progress, status, or details")
    public ResponseEntity<DevelopmentProject> updateProject(
            @PathVariable String id,
            @RequestBody Map<String, Object> body) {
        DevelopmentProject project = projectRepository.findByProjectCode(id)
                .orElseGet(() -> {
                    try {
                        return projectRepository.findById(UUID.fromString(id)).orElse(null);
                    } catch (Exception e) {
                        return null;
                    }
                });

        if (project == null) throw new ResourceNotFoundException("Project not found: " + id);

        if (body.containsKey("title")) project.setTitle((String) body.get("title"));
        if (body.containsKey("progressPercentage")) project.setProgressPercentage(Integer.parseInt(body.get("progressPercentage").toString()));
        if (body.containsKey("budgetLakhs")) project.setBudgetLakhs(new BigDecimal(body.get("budgetLakhs").toString()));
        if (body.containsKey("status")) project.setStatus((String) body.get("status"));
        if (body.containsKey("inCharge")) project.setInCharge((String) body.get("inCharge"));
        if (body.containsKey("contractor")) project.setContractor((String) body.get("contractor"));
        if (body.containsKey("description")) project.setDescription((String) body.get("description"));

        return ResponseEntity.ok(projectRepository.save(project));
    }

    @DeleteMapping("/projects/{id}")
    @Operation(summary = "Delete development project")
    public ResponseEntity<Map<String, Object>> deleteProject(@PathVariable String id) {
        DevelopmentProject project = projectRepository.findByProjectCode(id)
                .orElseGet(() -> {
                    try {
                        return projectRepository.findById(UUID.fromString(id)).orElse(null);
                    } catch (Exception e) {
                        return null;
                    }
                });
        if (project != null) {
            projectRepository.delete(project);
        }
        return ResponseEntity.ok(Map.of("success", true, "id", id));
    }

    @GetMapping("/workers")
    @Operation(summary = "Get list of workers in Panchayat")
    public ResponseEntity<List<WorkerDto>> getWorkers() {
        return ResponseEntity.ok(workerService.getAllWorkers(null, null, null));
    }

    @PostMapping("/workers")
    @Operation(summary = "Create worker in Panchayat roster")
    public ResponseEntity<WorkerDto> createWorker(@RequestBody Map<String, Object> body) {
        return ResponseEntity.status(HttpStatus.CREATED).body(workerService.createWorker(body));
    }

    @GetMapping("/announcements")
    @Operation(summary = "Get Panchayat announcements")
    public ResponseEntity<List<Announcement>> getAnnouncements() {
        return ResponseEntity.ok(announcementRepository.findAllByOrderByPublishDateDesc());
    }

    @PostMapping("/announcements")
    @Operation(summary = "Publish new Panchayat announcement")
    public ResponseEntity<Announcement> createAnnouncement(@RequestBody Map<String, Object> body) {
        Announcement announcement = Announcement.builder()
                .title((String) body.get("title"))
                .content((String) body.get("content"))
                .targetAudience((String) body.getOrDefault("targetAudience", "ALL_RESIDENTS"))
                .category((String) body.getOrDefault("category", "CIVIC"))
                .priority((String) body.getOrDefault("priority", "NORMAL"))
                .status("PUBLISHED")
                .publishDate(Instant.now())
                .build();
        return ResponseEntity.status(HttpStatus.CREATED).body(announcementRepository.save(announcement));
    }

    @DeleteMapping("/announcements/{id}")
    @Operation(summary = "Delete Panchayat announcement")
    public ResponseEntity<Map<String, Object>> deleteAnnouncement(@PathVariable String id) {
        try {
            announcementRepository.deleteById(UUID.fromString(id));
        } catch (Exception ignored) {}
        return ResponseEntity.ok(Map.of("success", true, "id", id));
    }

    @GetMapping("/reports")
    @Operation(summary = "Get Panchayat analytics and performance report")
    public ResponseEntity<Map<String, Object>> getReports(
            @RequestParam(required = false, defaultValue = "THIS_MONTH") String range) {
        return ResponseEntity.ok(panchayatService.getReports(range));
    }
}
