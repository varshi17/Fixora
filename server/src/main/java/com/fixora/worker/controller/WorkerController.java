package com.fixora.worker.controller;

import com.fixora.security.SecurityUtils;
import com.fixora.worker.dto.WorkerDto;
import com.fixora.worker.service.WorkerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@Tag(name = "Worker Operations", description = "Endpoints for worker roster, personal task queue, work order acceptance, and field resolution")
public class WorkerController {

    private final WorkerService workerService;

    // --- Global Workers Roster Endpoint ---
    @GetMapping("/api/workers")
    @Operation(summary = "Get workers roster with optional department filter")
    public ResponseEntity<List<WorkerDto>> getWorkers(
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String search) {
        return ResponseEntity.ok(workerService.getAllWorkers(status, department, search));
    }

    // --- Worker Self-Service Operations ---

    @GetMapping("/api/worker/dashboard")
    @Operation(summary = "Get worker dashboard summary with workload, rating, and active tasks")
    public ResponseEntity<Map<String, Object>> getWorkerDashboard() {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(workerService.getWorkerDashboard(currentUserId));
    }

    @GetMapping("/api/worker/assignments")
    @Operation(summary = "Get assigned work orders for the authenticated worker")
    public ResponseEntity<List<Map<String, Object>>> getAssignments(
            @RequestParam(required = false) String status) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(workerService.getWorkerAssignments(currentUserId, status));
    }

    @GetMapping("/api/worker/assignments/{id}")
    @Operation(summary = "Get work order details with complaint context")
    public ResponseEntity<Map<String, Object>> getAssignmentDetails(@PathVariable String id) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(workerService.getAssignmentDetails(currentUserId, id));
    }

    @PostMapping("/api/worker/assignments/{id}/accept")
    @Operation(summary = "Worker accepts assigned work order")
    public ResponseEntity<Map<String, Object>> acceptAssignment(@PathVariable String id) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(workerService.acceptAssignment(currentUserId, id));
    }

    @PostMapping("/api/worker/assignments/{id}/reject")
    @Operation(summary = "Worker declines assigned work order with reason")
    public ResponseEntity<Map<String, Object>> rejectAssignment(
            @PathVariable String id,
            @RequestBody(required = false) Map<String, String> body) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        String reason = body != null ? body.get("reason") : "Worker unable to service ticket.";
        return ResponseEntity.ok(workerService.rejectAssignment(currentUserId, id, reason));
    }

    @PostMapping("/api/worker/assignments/{id}/complete")
    @Operation(summary = "Worker submits field resolution with photographic evidence")
    public ResponseEntity<Map<String, Object>> completeAssignment(
            @PathVariable String id,
            @RequestBody Map<String, String> body) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        String photoUrl = body.get("proofPhotoUrl");
        String remarks = body.get("remarks");
        return ResponseEntity.ok(workerService.completeAssignment(currentUserId, id, photoUrl, remarks));
    }

    @GetMapping("/api/worker/profile")
    @Operation(summary = "Get authenticated worker profile")
    public ResponseEntity<WorkerDto> getProfile() {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(workerService.mapToDto(workerService.resolveWorkerForUser(currentUserId)));
    }
}
