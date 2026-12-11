package com.fixora.issue.controller;

import com.fixora.issue.dto.AssignWorkerRequest;
import com.fixora.issue.dto.CreateIssueRequest;
import com.fixora.issue.dto.IssueDto;
import com.fixora.issue.dto.UpdateStatusRequest;
import com.fixora.issue.service.IssueService;
import com.fixora.security.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/issues")
@RequiredArgsConstructor
@Tag(name = "Issue Management", description = "Endpoints for creating, tracking, upvoting, updating, closing, and assigning civic issues")
public class IssueController {

    private final IssueService issueService;

    @GetMapping("/my")
    @Operation(summary = "Get private list of complaints reported by currently authenticated citizen")
    public ResponseEntity<List<IssueDto>> getMyIssues() {
        UUID citizenUserId = SecurityUtils.getCurrentUserId();
        List<IssueDto> myIssues = issueService.getMyIssues(citizenUserId);
        return ResponseEntity.ok(myIssues);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get single issue by ticket complaint ID or UUID")
    public ResponseEntity<IssueDto> getIssueById(@PathVariable String id) {
        UUID currentUserId = null;
        try {
            currentUserId = SecurityUtils.getCurrentUserId();
        } catch (Exception ignored) {}
        IssueDto issue = issueService.getIssueById(id, currentUserId);
        return ResponseEntity.ok(issue);
    }

    @GetMapping
    @Operation(summary = "Get filtered list of all issues across wards and departments")
    public ResponseEntity<List<IssueDto>> getAllIssues(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String priority,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String department,
            @RequestParam(required = false) String ward,
            @RequestParam(required = false) String search) {
        UUID currentUserId = null;
        try {
            currentUserId = SecurityUtils.getCurrentUserId();
        } catch (Exception ignored) {}
        List<IssueDto> issues = issueService.getAllIssues(status, priority, category, department, ward, search, currentUserId);
        return ResponseEntity.ok(issues);
    }

    @GetMapping("/nearby")
    @Operation(summary = "Get nearby active issues within geographic radius")
    public ResponseEntity<List<IssueDto>> getNearbyIssues(
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng,
            @RequestParam(required = false, defaultValue = "10.0") Double radius) {
        UUID currentUserId = null;
        try {
            currentUserId = SecurityUtils.getCurrentUserId();
        } catch (Exception ignored) {}
        List<IssueDto> nearby = issueService.getNearbyIssues(lat, lng, radius, currentUserId);
        return ResponseEntity.ok(nearby);
    }

    @GetMapping("/similar")
    @Operation(summary = "Proximity duplicate check for category and coordinates")
    public ResponseEntity<List<IssueDto>> findNearbySimilar(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double lat,
            @RequestParam(required = false) Double lng) {
        List<IssueDto> similar = issueService.findSimilarActive(category, lat, lng);
        return ResponseEntity.ok(similar);
    }

    @PostMapping
    @Operation(summary = "Report a new civic issue with GPS, photo, and details")
    public ResponseEntity<IssueDto> createIssue(@Valid @RequestBody CreateIssueRequest request) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        IssueDto created = issueService.createIssue(request, currentUserId);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @PostMapping("/{id}/confirm")
    @Operation(summary = "Confirm/Upvote an issue to raise civic priority")
    public ResponseEntity<IssueDto> confirmIssue(@PathVariable String id) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        IssueDto updated = issueService.confirmIssue(id, currentUserId);
        return ResponseEntity.ok(updated);
    }

    @PatchMapping("/{id}/status")
    @Operation(summary = "Update issue status with remarks and optional resolution proof")
    public ResponseEntity<IssueDto> updateIssueStatus(
            @PathVariable String id,
            @RequestBody UpdateStatusRequest request) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        IssueDto updated = issueService.updateIssueStatus(id, request, currentUserId);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/{id}/assign")
    @Operation(summary = "Assign issue to a field worker or crew")
    public ResponseEntity<IssueDto> assignWorker(
            @PathVariable String id,
            @RequestBody AssignWorkerRequest request) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        IssueDto updated = issueService.assignWorker(id, request, currentUserId);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/{id}/close")
    @Operation(summary = "Citizen or official verifies resolution and closes the complaint")
    public ResponseEntity<IssueDto> closeIssue(
            @PathVariable String id,
            @RequestBody(required = false) Map<String, String> body) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        String remarks = body != null ? body.get("remarks") : "Citizen confirmed rectification.";
        IssueDto updated = issueService.closeIssue(id, remarks, currentUserId);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/{id}/reopen")
    @Operation(summary = "Citizen reopens complaint if resolution is unsatisfactory")
    public ResponseEntity<IssueDto> reopenIssue(
            @PathVariable String id,
            @RequestBody(required = false) Map<String, String> body) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        String reason = body != null ? body.get("reason") : "Resolution unsatisfactory.";
        IssueDto updated = issueService.reopenIssue(id, reason, currentUserId);
        return ResponseEntity.ok(updated);
    }
}
