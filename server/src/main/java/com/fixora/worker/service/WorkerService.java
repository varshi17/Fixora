package com.fixora.worker.service;

import com.fixora.assignment.entity.IssueAssignment;
import com.fixora.assignment.repository.IssueAssignmentRepository;
import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Role;
import com.fixora.common.exception.BadRequestException;
import com.fixora.common.exception.ForbiddenException;
import com.fixora.common.exception.ResourceNotFoundException;
import com.fixora.department.entity.Department;
import com.fixora.department.repository.DepartmentRepository;
import com.fixora.issue.dto.IssueDto;
import com.fixora.issue.entity.Issue;
import com.fixora.issue.entity.IssueHistory;
import com.fixora.issue.repository.IssueHistoryRepository;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.issue.service.IssueService;
import com.fixora.location.entity.Panchayat;
import com.fixora.location.repository.PanchayatRepository;
import com.fixora.notification.entity.Notification;
import com.fixora.notification.repository.NotificationRepository;
import com.fixora.user.entity.User;
import com.fixora.user.repository.UserRepository;
import com.fixora.worker.dto.WorkerDto;
import com.fixora.worker.entity.Worker;
import com.fixora.worker.repository.WorkerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.*;

@Service
@RequiredArgsConstructor
public class WorkerService {

    private final WorkerRepository workerRepository;
    private final IssueAssignmentRepository assignmentRepository;
    private final IssueRepository issueRepository;
    private final IssueHistoryRepository historyRepository;
    private final NotificationRepository notificationRepository;
    private final DepartmentRepository departmentRepository;
    private final PanchayatRepository panchayatRepository;
    private final UserRepository userRepository;
    private final IssueService issueService;

    @Transactional(readOnly = true)
    public List<WorkerDto> getAllWorkers(String status, String deptCode, String search) {
        List<Worker> list = workerRepository.findAll();

        return list.stream()
                .filter(w -> {
                    if (status != null && !status.isBlank() && !status.equalsIgnoreCase("ALL")) {
                        if (!status.equalsIgnoreCase(w.getAvailabilityStatus())) return false;
                    }
                    if (deptCode != null && !deptCode.isBlank() && !deptCode.equalsIgnoreCase("ALL")) {
                        if (w.getDeptCode() == null || !w.getDeptCode().equalsIgnoreCase(deptCode)) return false;
                    }
                    if (search != null && !search.isBlank()) {
                        String q = search.toLowerCase();
                        boolean matches = (w.getName() != null && w.getName().toLowerCase().contains(q)) ||
                                (w.getDesignation() != null && w.getDesignation().toLowerCase().contains(q)) ||
                                (w.getAssignedArea() != null && w.getAssignedArea().toLowerCase().contains(q)) ||
                                (w.getEmployeeCode() != null && w.getEmployeeCode().toLowerCase().contains(q));
                        if (!matches) return false;
                    }
                    return true;
                })
                .map(this::mapToDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public WorkerDto getWorkerById(String id) {
        Worker w = findWorkerByIdOrCode(id);
        return mapToDto(w);
    }

    @Transactional
    public WorkerDto createWorker(Map<String, Object> body) {
        String deptCode = (String) body.getOrDefault("deptCode", "PWD");
        Department dept = departmentRepository.findByCodeIgnoreCase(deptCode).orElse(null);

        String employeeCode = "W-" + (1000 + (System.currentTimeMillis() % 9000));
        if (body.containsKey("employeeCode") && body.get("employeeCode") != null) {
            employeeCode = (String) body.get("employeeCode");
        }

        Worker worker = Worker.builder()
                .employeeCode(employeeCode)
                .name((String) body.get("name"))
                .mobile((String) body.getOrDefault("mobile", "+91 98765 00000"))
                .designation((String) body.getOrDefault("designation", "Field Technician"))
                .department(dept)
                .deptCode(deptCode)
                .assignedArea((String) body.getOrDefault("assignedArea", "Ward 12 - Model Town Market"))
                .skills((String) body.get("skills"))
                .availabilityStatus((String) body.getOrDefault("status", "Available"))
                .photo((String) body.getOrDefault("photo", "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120"))
                .currentWorkload(0)
                .completedTasks(0)
                .rating(new BigDecimal("5.0"))
                .build();

        return mapToDto(workerRepository.save(worker));
    }

    @Transactional
    public WorkerDto updateWorker(String id, Map<String, Object> body) {
        Worker worker = findWorkerByIdOrCode(id);

        if (body.containsKey("name")) worker.setName((String) body.get("name"));
        if (body.containsKey("mobile")) worker.setMobile((String) body.get("mobile"));
        if (body.containsKey("status")) worker.setAvailabilityStatus((String) body.get("status"));
        if (body.containsKey("availabilityStatus")) worker.setAvailabilityStatus((String) body.get("availabilityStatus"));
        if (body.containsKey("designation")) worker.setDesignation((String) body.get("designation"));
        if (body.containsKey("assignedArea")) worker.setAssignedArea((String) body.get("assignedArea"));
        if (body.containsKey("skills")) worker.setSkills((String) body.get("skills"));

        return mapToDto(workerRepository.save(worker));
    }

    @Transactional
    public void deleteWorker(String id) {
        Worker worker = findWorkerByIdOrCode(id);
        workerRepository.delete(worker);
    }

    // --- Worker Self-Service Methods ---

    @Transactional(readOnly = true)
    public Map<String, Object> getWorkerDashboard(UUID currentUserId) {
        Worker worker = resolveWorkerForUser(currentUserId);

        List<IssueAssignment> assignments = assignmentRepository.findByWorkerIdOrderByAssignedAtDesc(worker.getId());

        long activeOrders = assignments.stream()
                .filter(a -> "ASSIGNED".equalsIgnoreCase(a.getStatus()) || "ACCEPTED".equalsIgnoreCase(a.getStatus()) || "IN_PROGRESS".equalsIgnoreCase(a.getStatus()))
                .count();

        long completedOrders = assignments.stream()
                .filter(a -> "COMPLETED".equalsIgnoreCase(a.getStatus()))
                .count();

        List<Map<String, Object>> recentAssignments = assignments.stream()
                .limit(5)
                .map(a -> mapAssignmentToSummary(a, currentUserId))
                .toList();

        Map<String, Object> response = new HashMap<>();
        response.put("worker", mapToDto(worker));
        response.put("activeOrders", activeOrders);
        response.put("completedOrders", completedOrders);
        response.put("currentWorkload", worker.getCurrentWorkload());
        response.put("rating", worker.getRating());
        response.put("recentAssignments", recentAssignments);
        return response;
    }

    @Transactional(readOnly = true)
    public List<Map<String, Object>> getWorkerAssignments(UUID currentUserId, String status) {
        Worker worker = resolveWorkerForUser(currentUserId);
        List<IssueAssignment> assignments = assignmentRepository.findByWorkerIdOrderByAssignedAtDesc(worker.getId());

        return assignments.stream()
                .filter(a -> {
                    if (status != null && !status.isBlank() && !status.equalsIgnoreCase("ALL")) {
                        return a.getStatus().equalsIgnoreCase(status);
                    }
                    return true;
                })
                .map(a -> mapAssignmentToSummary(a, currentUserId))
                .toList();
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getAssignmentDetails(UUID currentUserId, String assignmentOrIssueId) {
        Worker worker = resolveWorkerForUser(currentUserId);
        IssueAssignment assignment = findAssignment(assignmentOrIssueId);

        // Worker Isolation: workers can only access assignments dispatched to them
        if (!assignment.getWorker().getId().equals(worker.getId())) {
            throw new ForbiddenException("You are not authorized to view this work order");
        }

        IssueDto issueDto = issueService.mapToDto(assignment.getIssue(), currentUserId);

        Map<String, Object> details = new HashMap<>();
        details.put("assignmentId", assignment.getId().toString());
        details.put("assignmentStatus", assignment.getStatus());
        details.put("assignedAt", assignment.getAssignedAt().toString());
        details.put("assignmentNotes", assignment.getAssignmentNotes());
        details.put("worker", mapToDto(worker));
        details.put("issue", issueDto);
        return details;
    }

    @Transactional
    public Map<String, Object> acceptAssignment(UUID currentUserId, String assignmentOrIssueId) {
        Worker worker = resolveWorkerForUser(currentUserId);
        IssueAssignment assignment = findAssignment(assignmentOrIssueId);

        if (!assignment.getWorker().getId().equals(worker.getId())) {
            throw new ForbiddenException("Unauthorized to modify this assignment");
        }

        assignment.setStatus("ACCEPTED");
        assignmentRepository.save(assignment);

        Issue issue = assignment.getIssue();
        issue.setStatus(IssueStatus.IN_PROGRESS);
        issue.setUpdatedAt(Instant.now());
        issueRepository.save(issue);

        // Record history event
        IssueHistory history = IssueHistory.builder()
                .issue(issue)
                .previousStatus(IssueStatus.ASSIGNED)
                .newStatus(IssueStatus.IN_PROGRESS)
                .title("Work Order Accepted by " + worker.getName())
                .remarks("Worker confirmed dispatch to field location.")
                .actorName(worker.getName() + " (Field Staff)")
                .build();
        historyRepository.save(history);

        // Notify reporting citizen
        if (issue.getCitizen() != null) {
            Notification notif = Notification.builder()
                    .recipient(issue.getCitizen())
                    .title("Field Crew Dispatched")
                    .message("Worker " + worker.getName() + " has accepted work order #" + issue.getComplaintNumber() + " and is on site.")
                    .type("WORKER_UPDATE")
                    .ticketId(issue.getComplaintNumber())
                    .relatedEntityId(issue.getId())
                    .build();
            notificationRepository.save(notif);
        }

        return Map.of("success", true, "message", "Work order accepted", "status", "ACCEPTED");
    }

    @Transactional
    public Map<String, Object> rejectAssignment(UUID currentUserId, String assignmentOrIssueId, String reason) {
        Worker worker = resolveWorkerForUser(currentUserId);
        IssueAssignment assignment = findAssignment(assignmentOrIssueId);

        if (!assignment.getWorker().getId().equals(worker.getId())) {
            throw new ForbiddenException("Unauthorized to modify this assignment");
        }

        assignment.setStatus("REJECTED");
        assignmentRepository.save(assignment);

        Issue issue = assignment.getIssue();
        issue.setStatus(IssueStatus.ASSIGNED); // Needs reassignment by official
        issue.setAssignedWorker(null);
        issue.setAssignedWorkerName(null);
        issue.setUpdatedAt(Instant.now());
        issueRepository.save(issue);

        // Release worker workload
        worker.setCurrentWorkload(Math.max(0, worker.getCurrentWorkload() - 1));
        if (worker.getCurrentWorkload() == 0) {
            worker.setAvailabilityStatus("Available");
        }
        workerRepository.save(worker);

        // History
        IssueHistory history = IssueHistory.builder()
                .issue(issue)
                .previousStatus(IssueStatus.IN_PROGRESS)
                .newStatus(IssueStatus.ASSIGNED)
                .title("Assignment Declined by " + worker.getName())
                .remarks("Reason: " + (reason != null ? reason : "Worker unavailable/conflicting emergency dispatch."))
                .actorName(worker.getName() + " (Field Staff)")
                .build();
        historyRepository.save(history);

        return Map.of("success", true, "message", "Work order declined", "status", "REJECTED");
    }

    @Transactional
    public Map<String, Object> completeAssignment(UUID currentUserId, String assignmentOrIssueId, String proofPhotoUrl, String remarks) {
        Worker worker = resolveWorkerForUser(currentUserId);
        IssueAssignment assignment = findAssignment(assignmentOrIssueId);

        if (!assignment.getWorker().getId().equals(worker.getId())) {
            throw new ForbiddenException("Unauthorized to modify this assignment");
        }

        assignment.setStatus("COMPLETED");
        assignmentRepository.save(assignment);

        Issue issue = assignment.getIssue();
        issue.setStatus(IssueStatus.RESOLVED);
        issue.setResolvedAt(Instant.now());
        issue.setResolutionRemarks(remarks != null ? remarks : "Work completed and verified on ground by field crew.");
        issue.setResolutionOfficerName(worker.getName() + " (" + worker.getDesignation() + ")");
        if (proofPhotoUrl != null && !proofPhotoUrl.isBlank()) {
            issue.setResolutionProofUrl(proofPhotoUrl);
        } else {
            issue.setResolutionProofUrl("https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800");
        }
        issue.setUpdatedAt(Instant.now());
        issueRepository.save(issue);

        // Update worker performance stats
        worker.setCompletedTasks(worker.getCompletedTasks() + 1);
        worker.setCurrentWorkload(Math.max(0, worker.getCurrentWorkload() - 1));
        if (worker.getCurrentWorkload() == 0) {
            worker.setAvailabilityStatus("Available");
        }
        workerRepository.save(worker);

        // Record history event
        IssueHistory history = IssueHistory.builder()
                .issue(issue)
                .previousStatus(IssueStatus.IN_PROGRESS)
                .newStatus(IssueStatus.RESOLVED)
                .title("Field Resolution Completed by " + worker.getName())
                .remarks(remarks != null ? remarks : "Civic hazard rectified. Photo evidence attached.")
                .actorName(worker.getName())
                .build();
        historyRepository.save(history);

        // Notify citizen
        if (issue.getCitizen() != null) {
            Notification notif = Notification.builder()
                    .recipient(issue.getCitizen())
                    .title("Resolution Completed!")
                    .message("Work order #" + issue.getComplaintNumber() + " has been completed by field worker " + worker.getName() + ". You may now verify and close the ticket.")
                    .type("STATUS_RESOLVED")
                    .ticketId(issue.getComplaintNumber())
                    .relatedEntityId(issue.getId())
                    .build();
            notificationRepository.save(notif);
        }

        return Map.of("success", true, "message", "Work order resolved with verification proof", "status", "RESOLVED");
    }

    public Worker findWorkerByIdOrCode(String idOrCode) {
        if (idOrCode == null) throw new ResourceNotFoundException("Worker not found");
        try {
            UUID uuid = UUID.fromString(idOrCode);
            Optional<Worker> byId = workerRepository.findById(uuid);
            if (byId.isPresent()) return byId.get();
        } catch (IllegalArgumentException ignored) {}

        return workerRepository.findByEmployeeCode(idOrCode)
                .orElseThrow(() -> new ResourceNotFoundException("Worker not found with ID/Code: " + idOrCode));
    }

    public Worker resolveWorkerForUser(UUID userId) {
        return workerRepository.findByUserId(userId)
                .orElseGet(() -> {
                    // Fallback to first available worker for demo accounts if unlinked
                    List<Worker> all = workerRepository.findAll();
                    if (!all.isEmpty()) return all.get(0);
                    throw new ResourceNotFoundException("No worker profile linked to current user account");
                });
    }

    private IssueAssignment findAssignment(String assignmentOrIssueId) {
        try {
            UUID uuid = UUID.fromString(assignmentOrIssueId);
            Optional<IssueAssignment> byId = assignmentRepository.findById(uuid);
            if (byId.isPresent()) return byId.get();
        } catch (IllegalArgumentException ignored) {}

        // Look up by Issue ID or complaint number
        Issue issue = issueService.findIssueByIdOrTicket(assignmentOrIssueId);
        return assignmentRepository.findFirstByIssueIdOrderByAssignedAtDesc(issue.getId())
                .orElseThrow(() -> new ResourceNotFoundException("No active assignment found for issue: " + assignmentOrIssueId));
    }

    private Map<String, Object> mapAssignmentToSummary(IssueAssignment a, UUID currentUserId) {
        Issue issue = a.getIssue();
        Map<String, Object> map = new HashMap<>();
        map.put("assignmentId", a.getId().toString());
        map.put("ticketId", issue.getComplaintNumber());
        map.put("title", issue.getTitle());
        map.put("category", issue.getCategoryKey());
        map.put("ward", issue.getWard());
        map.put("address", issue.getAddress());
        map.put("priority", issue.getPriority().name());
        map.put("assignmentStatus", a.getStatus());
        map.put("issueStatus", issue.getStatus().name());
        map.put("assignedAt", a.getAssignedAt().toString());
        map.put("assignmentNotes", a.getAssignmentNotes());
        map.put("photoUrl", issue.getPhotoUrl());
        return map;
    }

    public WorkerDto mapToDto(Worker w) {
        String deptName = w.getDepartment() != null ? w.getDepartment().getName() : "Public Works Department (PWD)";
        return WorkerDto.builder()
                .id(w.getId().toString())
                .employeeCode(w.getEmployeeCode())
                .name(w.getName())
                .mobile(w.getMobile())
                .phone(w.getMobile())
                .photo(w.getPhoto() != null ? w.getPhoto() : "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120")
                .avatar(w.getPhoto() != null ? w.getPhoto() : "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120")
                .designation(w.getDesignation())
                .department(deptName)
                .deptCode(w.getDeptCode() != null ? w.getDeptCode() : "PWD")
                .assignedArea(w.getAssignedArea() != null ? w.getAssignedArea() : "Ward 12 - Model Town Market")
                .ward(w.getAssignedArea() != null ? w.getAssignedArea() : "Ward 12 - Model Town Market")
                .skills(w.getSkills())
                .status(w.getAvailabilityStatus())
                .availabilityStatus(w.getAvailabilityStatus())
                .currentWorkload(w.getCurrentWorkload())
                .activeTasks(w.getCurrentWorkload())
                .completedTasks(w.getCompletedTasks())
                .taskCompletionCount(w.getCompletedTasks())
                .rating(w.getRating() != null ? w.getRating() : new BigDecimal("5.0"))
                .joinedDate(w.getCreatedAt() != null ? w.getCreatedAt().toString().split("T")[0] : "2026-01-15")
                .build();
    }
}
