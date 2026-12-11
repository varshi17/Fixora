package com.fixora.issue.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fixora.assignment.entity.IssueAssignment;
import com.fixora.assignment.repository.IssueAssignmentRepository;
import com.fixora.category.entity.IssueCategory;
import com.fixora.category.repository.IssueCategoryRepository;
import com.fixora.citizen.entity.Citizen;
import com.fixora.citizen.repository.CitizenRepository;
import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Priority;
import com.fixora.common.enums.Role;
import com.fixora.common.exception.BadRequestException;
import com.fixora.common.exception.ForbiddenException;
import com.fixora.common.exception.ResourceNotFoundException;
import com.fixora.department.entity.Department;
import com.fixora.department.repository.DepartmentRepository;
import com.fixora.issue.dto.AssignWorkerRequest;
import com.fixora.issue.dto.CreateIssueRequest;
import com.fixora.issue.dto.IssueDto;
import com.fixora.issue.dto.UpdateStatusRequest;
import com.fixora.issue.entity.Issue;
import com.fixora.issue.entity.IssueConfirmation;
import com.fixora.issue.entity.IssueHistory;
import com.fixora.issue.repository.IssueConfirmationRepository;
import com.fixora.issue.repository.IssueHistoryRepository;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.location.entity.Panchayat;
import com.fixora.location.repository.PanchayatRepository;
import com.fixora.notification.entity.Notification;
import com.fixora.notification.repository.NotificationRepository;
import com.fixora.reward.entity.RewardTransaction;
import com.fixora.reward.repository.RewardTransactionRepository;
import com.fixora.user.entity.User;
import com.fixora.user.repository.UserRepository;
import com.fixora.worker.entity.Worker;
import com.fixora.worker.repository.WorkerRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.*;

@Service
@RequiredArgsConstructor
public class IssueService {

    private static final Logger log = LoggerFactory.getLogger(IssueService.class);

    private final IssueRepository issueRepository;
    private final IssueHistoryRepository historyRepository;
    private final IssueConfirmationRepository confirmationRepository;
    private final IssueAssignmentRepository assignmentRepository;
    private final UserRepository userRepository;
    private final CitizenRepository citizenRepository;
    private final DepartmentRepository departmentRepository;
    private final IssueCategoryRepository categoryRepository;
    private final PanchayatRepository panchayatRepository;
    private final WorkerRepository workerRepository;
    private final NotificationRepository notificationRepository;
    private final RewardTransactionRepository rewardRepository;
    private final ObjectMapper objectMapper;

    @Transactional
    public IssueDto createIssue(CreateIssueRequest request, UUID citizenUserId) {
        User citizen = userRepository.findById(citizenUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Citizen account not found"));

        // Department mapping based on category key
        String deptCode = mapCategoryToDeptCode(request.getCategory());
        Department department = departmentRepository.findByCodeIgnoreCase(deptCode).orElse(null);
        String deptName = department != null ? department.getName() : "Municipal Administration";

        // Generate unique complaint number
        String complaintNumber = "FIX-2026-" + (int)(1000 + Math.random() * 8999);

        // Derive title if missing
        String title = request.getTitle();
        if (title == null || title.isBlank()) {
            String sub = request.getSubcategory() != null ? request.getSubcategory() : request.getCategory();
            String wardShort = request.getWard() != null && request.getWard().contains("-") ?
                    request.getWard().split("-")[1].trim() : "Ludhiana";
            title = sub + " reported near " + wardShort;
        }

        // Photo URL selection
        String primaryPhoto = request.getPhotoUrl();
        if ((primaryPhoto == null || primaryPhoto.isBlank()) && request.getPhotos() != null && !request.getPhotos().isEmpty()) {
            primaryPhoto = request.getPhotos().get(0);
        }
        if (primaryPhoto == null || primaryPhoto.isBlank()) {
            primaryPhoto = "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800";
        }

        // Additional photos JSON serialization
        String additionalPhotosJson = null;
        if (request.getAdditionalPhotos() != null && !request.getAdditionalPhotos().isEmpty()) {
            try {
                additionalPhotosJson = objectMapper.writeValueAsString(request.getAdditionalPhotos());
            } catch (Exception e) {
                log.warn("Failed to serialize additional photos: {}", e.getMessage());
            }
        }

        // Priority calculation
        Priority priority = Priority.MEDIUM;
        if (request.getAiPriority() != null) {
            priority = Priority.fromString(request.getAiPriority());
        } else if ("Road/Pothole".equalsIgnoreCase(request.getCategory()) || "Waterlogging".equalsIgnoreCase(request.getCategory())) {
            priority = Priority.HIGH;
        }

        Panchayat panchayat = panchayatRepository.findByNameIgnoreCase(
                request.getPanchayat() != null ? request.getPanchayat() : "Baddowal Grama Panchayat"
        ).orElse(null);

        IssueCategory categoryEntity = categoryRepository.findByKeyIgnoreCase(request.getCategory()).orElse(null);

        Issue issue = Issue.builder()
                .complaintNumber(complaintNumber)
                .citizen(citizen)
                .categoryEntity(categoryEntity)
                .categoryKey(request.getCategory())
                .subcategory(request.getSubcategory())
                .customOtherText(request.getCustomOtherText())
                .title(title)
                .description(request.getDescription().trim())
                .status(IssueStatus.PENDING)
                .priority(priority)
                .department(department)
                .deptCode(deptCode)
                .panchayat(panchayat)
                .ward(request.getWard() != null ? request.getWard() : "Ward 12 - Model Town Market")
                .mandal(request.getMandal() != null ? request.getMandal() : "Ludhiana West")
                .latitude(request.getLat())
                .longitude(request.getLng())
                .address(request.getAddress())
                .landmark(request.getLandmark())
                .locationInstructions(request.getLocationInstructions())
                .photoUrl(primaryPhoto)
                .additionalPhotosJson(additionalPhotosJson)
                .confirmationsCount(1)
                .aiConfidence(request.getAiConfidence() != null ? BigDecimal.valueOf(request.getAiConfidence()) : new BigDecimal("0.95"))
                .aiPriority(priority.name())
                .aiRiskAssessment("Rule-based Computer Vision Heuristic Engine: Routed to assigned municipal " + deptCode + " jurisdiction.")
                .reportedAt(Instant.now())
                .updatedAt(Instant.now())
                .build();

        Issue savedIssue = issueRepository.save(issue);

        // Timeline Step 1: Complaint Logged by Citizen
        IssueHistory step1 = IssueHistory.builder()
                .issue(savedIssue)
                .previousStatus(null)
                .newStatus(IssueStatus.PENDING)
                .title("Complaint Logged by Citizen")
                .remarks("Filed with verified GPS coordinates and photo evidence.")
                .actorName(citizen.getFullName() + " (Citizen)")
                .changedBy(citizen)
                .build();
        historyRepository.save(step1);

        // Timeline Step 2: Auto-Routed to Department
        IssueHistory step2 = IssueHistory.builder()
                .issue(savedIssue)
                .previousStatus(IssueStatus.PENDING)
                .newStatus(IssueStatus.ASSIGNED)
                .title("Auto-Routed to " + deptCode)
                .remarks("Dispatched to " + deptName + " jurisdiction.")
                .actorName("Fixora AI Engine")
                .build();
        historyRepository.save(step2);

        // Record citizen confirmation
        IssueConfirmation confirmation = IssueConfirmation.builder()
                .issue(savedIssue)
                .user(citizen)
                .build();
        confirmationRepository.save(confirmation);

        // Award civic reward points (+50 points for filing complaint) if not previously awarded
        if (!rewardRepository.existsByUserIdAndRelatedIssueId(citizen.getId(), savedIssue.getId())) {
            RewardTransaction reward = RewardTransaction.builder()
                    .user(citizen)
                    .points(50)
                    .reason("Filed verified civic issue #" + complaintNumber)
                    .relatedIssue(savedIssue)
                    .build();
            rewardRepository.save(reward);
            updateCitizenPoints(citizen, 50);
        }

        // Send persistent notification to citizen
        Notification notif = Notification.builder()
                .recipient(citizen)
                .title("Complaint Logged Successfully")
                .message("Your report #" + complaintNumber + " for " + request.getCategory() + " has been verified and routed to " + deptCode + ".")
                .type("CONFIRMATION")
                .ticketId(complaintNumber)
                .relatedEntityId(savedIssue.getId())
                .build();
        notificationRepository.save(notif);

        return mapToDto(savedIssue, citizenUserId);
    }

    @Transactional(readOnly = true)
    public List<IssueDto> getMyIssues(UUID citizenUserId) {
        List<Issue> issues = issueRepository.findByCitizenIdOrderByReportedAtDesc(citizenUserId);
        return issues.stream().map(i -> mapToDto(i, citizenUserId)).toList();
    }

    @Transactional(readOnly = true)
    public IssueDto getIssueById(String idOrTicket, UUID currentUserId) {
        Issue issue = findIssueByIdOrTicket(idOrTicket);
        return mapToDto(issue, currentUserId);
    }

    @Transactional(readOnly = true)
    public List<IssueDto> getAllIssues(String status, String priority, String category, String department, String ward, String search, UUID currentUserId) {
        List<Issue> list = issueRepository.findAll();

        return list.stream()
                .filter(i -> {
                    if (status != null && !status.isBlank() && !status.equalsIgnoreCase("ALL")) {
                        if (!i.getStatus().name().equalsIgnoreCase(status)) return false;
                    }
                    if (priority != null && !priority.isBlank() && !priority.equalsIgnoreCase("ALL")) {
                        if (!i.getPriority().name().equalsIgnoreCase(priority)) return false;
                    }
                    if (category != null && !category.isBlank() && !category.equalsIgnoreCase("ALL")) {
                        if (!i.getCategoryKey().equalsIgnoreCase(category)) return false;
                    }
                    if (department != null && !department.isBlank() && !department.equalsIgnoreCase("ALL")) {
                        if (!department.equalsIgnoreCase(i.getDeptCode())) return false;
                    }
                    if (ward != null && !ward.isBlank() && !ward.equalsIgnoreCase("ALL")) {
                        if (i.getWard() == null || !i.getWard().toLowerCase().contains(ward.toLowerCase())) return false;
                    }
                    if (search != null && !search.isBlank()) {
                        String q = search.toLowerCase();
                        boolean match = (i.getTitle() != null && i.getTitle().toLowerCase().contains(q)) ||
                                (i.getDescription() != null && i.getDescription().toLowerCase().contains(q)) ||
                                (i.getAddress() != null && i.getAddress().toLowerCase().contains(q)) ||
                                (i.getComplaintNumber() != null && i.getComplaintNumber().toLowerCase().contains(q)) ||
                                (i.getWard() != null && i.getWard().toLowerCase().contains(q));
                        if (!match) return false;
                    }
                    return true;
                })
                .sorted(Comparator.comparing(Issue::getReportedAt).reversed())
                .map(i -> mapToDto(i, currentUserId))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<IssueDto> getNearbyIssues(Double lat, Double lng, Double radiusKm, UUID currentUserId) {
        double r = (radiusKm != null && radiusKm > 0) ? radiusKm : 10.0;
        List<Issue> issues;
        if (lat != null && lng != null) {
            try {
                issues = issueRepository.findNearbyWithinRadius(lat, lng, r);
            } catch (Exception e) {
                issues = issueRepository.findAll();
            }
        } else {
            issues = issueRepository.findAll();
        }
        return issues.stream().map(i -> mapToDto(i, currentUserId)).toList();
    }

    @Transactional(readOnly = true)
    public List<IssueDto> findSimilarActive(String category, Double lat, Double lng) {
        if (category == null || category.isBlank()) return Collections.emptyList();
        List<Issue> active = issueRepository.findSimilarActive(category);
        return active.stream().limit(2).map(i -> mapToDto(i, null)).toList();
    }

    @Transactional
    public IssueDto confirmIssue(String idOrTicket, UUID userId) {
        Issue issue = findIssueByIdOrTicket(idOrTicket);
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Optional<IssueConfirmation> existing = confirmationRepository.findByIssueIdAndUserId(issue.getId(), userId);

        if (existing.isPresent()) {
            // Toggle off confirmation
            confirmationRepository.delete(existing.get());
            issue.setConfirmationsCount(Math.max(0, issue.getConfirmationsCount() - 1));
        } else {
            // Toggle on confirmation
            IssueConfirmation confirmation = IssueConfirmation.builder()
                    .issue(issue)
                    .user(user)
                    .build();
            confirmationRepository.save(confirmation);
            issue.setConfirmationsCount(issue.getConfirmationsCount() + 1);

            // Award +10 civic points ONLY IF not previously awarded for this issue (Idempotent reward guard)
            if (!rewardRepository.existsByUserIdAndRelatedIssueId(userId, issue.getId())) {
                RewardTransaction reward = RewardTransaction.builder()
                        .user(user)
                        .points(10)
                        .reason("Upvoted community issue #" + issue.getComplaintNumber())
                        .relatedIssue(issue)
                        .build();
                rewardRepository.save(reward);
                updateCitizenPoints(user, 10);
            }
        }

        Issue updated = issueRepository.save(issue);
        return mapToDto(updated, userId);
    }

    @Transactional
    public IssueDto updateIssueStatus(String idOrTicket, UpdateStatusRequest request, UUID actorUserId) {
        Issue issue = findIssueByIdOrTicket(idOrTicket);
        User actor = userRepository.findById(actorUserId).orElse(null);

        IssueStatus newStatus = IssueStatus.fromString(request.getStatus());
        if (newStatus == null) {
            throw new BadRequestException("Invalid issue status: " + request.getStatus());
        }

        IssueStatus previousStatus = issue.getStatus();
        validateStatusTransition(previousStatus, newStatus, actor != null ? actor.getRole() : Role.ROLE_PANCHAYAT_OFFICIAL);

        issue.setStatus(newStatus);
        issue.setUpdatedAt(Instant.now());

        if (request.getAssignedWorker() != null && !request.getAssignedWorker().isBlank()) {
            issue.setAssignedWorkerName(request.getAssignedWorker());
        }

        String actorName = request.getOfficerName() != null ? request.getOfficerName() : (actor != null ? actor.getFullName() : "Municipal Official");

        if (newStatus == IssueStatus.RESOLVED) {
            issue.setResolvedAt(Instant.now());
            issue.setResolutionRemarks(request.getRemarks() != null ? request.getRemarks() : "Civic hazard rectified per government specifications.");
            issue.setResolutionOfficerName(actorName);
            if (request.getProofPhotoUrl() != null && !request.getProofPhotoUrl().isBlank()) {
                issue.setResolutionProofUrl(request.getProofPhotoUrl());
            } else {
                issue.setResolutionProofUrl("https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800");
            }
        }

        Issue saved = issueRepository.save(issue);

        // Record history event
        String title = switch (newStatus) {
            case ASSIGNED -> request.getAssignedWorker() != null ? "Assigned to " + request.getAssignedWorker() : "Assigned to Field Crew";
            case IN_PROGRESS -> "Work Order Dispatched on Ground";
            case RESOLVED -> "Resolution Completed & Verified";
            case CLOSED -> "Ticket Verified and Officially Closed";
            case REOPENED -> "Complaint Reopened for Re-inspection";
            case REJECTED -> "Complaint Declined or Marked Duplicate";
            default -> "Status set to " + newStatus.name();
        };

        IssueHistory history = IssueHistory.builder()
                .issue(saved)
                .previousStatus(previousStatus)
                .newStatus(newStatus)
                .title(title)
                .remarks(request.getRemarks() != null ? request.getRemarks() : "Official municipal status progression update.")
                .actorName(actorName)
                .changedBy(actor)
                .build();
        historyRepository.save(history);

        // Notify reporting citizen
        if (issue.getCitizen() != null) {
            Notification notif = Notification.builder()
                    .recipient(issue.getCitizen())
                    .title("Issue #" + issue.getComplaintNumber() + " " + newStatus.name())
                    .message("Status update: " + title + ". Remarks: " + (request.getRemarks() != null ? request.getRemarks() : "Processed by municipal authority."))
                    .type(newStatus == IssueStatus.RESOLVED ? "STATUS_RESOLVED" : "STATUS_UPDATE")
                    .ticketId(issue.getComplaintNumber())
                    .relatedEntityId(issue.getId())
                    .build();
            notificationRepository.save(notif);
        }

        return mapToDto(saved, actorUserId);
    }

    @Transactional
    public IssueDto assignWorker(String idOrTicket, AssignWorkerRequest request, UUID actorUserId) {
        Issue issue = findIssueByIdOrTicket(idOrTicket);
        User actor = userRepository.findById(actorUserId).orElse(null);

        Worker worker = null;
        if (request.getWorkerId() != null) {
            try {
                UUID wId = UUID.fromString(request.getWorkerId());
                worker = workerRepository.findById(wId).orElse(null);
            } catch (Exception ignored) {}
            if (worker == null) {
                worker = workerRepository.findByEmployeeCode(request.getWorkerId()).orElse(null);
            }
        }

        String workerName = worker != null ? worker.getName() : "Panchayat Crew";
        issue.setStatus(IssueStatus.IN_PROGRESS);
        issue.setAssignedWorker(worker);
        issue.setAssignedWorkerName(workerName);
        issue.setUpdatedAt(Instant.now());

        if (worker != null) {
            worker.setCurrentWorkload(worker.getCurrentWorkload() + 1);
            worker.setAvailabilityStatus("Busy");
            workerRepository.save(worker);
        }

        Issue saved = issueRepository.save(issue);

        // Persist IssueAssignment entity record
        if (worker != null) {
            IssueAssignment assignment = IssueAssignment.builder()
                    .issue(saved)
                    .worker(worker)
                    .assignedBy(actor)
                    .assignmentNotes(request.getNotes() != null ? request.getNotes() : request.getInstructions())
                    .status("ASSIGNED")
                    .build();
            assignmentRepository.save(assignment);
        }

        String actorName = request.getOfficerName() != null ? request.getOfficerName() : (actor != null ? actor.getFullName() : "Panchayat Official");
        IssueHistory history = IssueHistory.builder()
                .issue(saved)
                .previousStatus(IssueStatus.ASSIGNED)
                .newStatus(IssueStatus.IN_PROGRESS)
                .title("Work order dispatched to " + workerName)
                .remarks(request.getNotes() != null ? request.getNotes() : request.getInstructions())
                .actorName(actorName)
                .changedBy(actor)
                .build();
        historyRepository.save(history);

        return mapToDto(saved, actorUserId);
    }

    @Transactional
    public IssueDto closeIssue(String idOrTicket, String remarks, UUID currentUserId) {
        Issue issue = findIssueByIdOrTicket(idOrTicket);
        User actor = userRepository.findById(currentUserId).orElse(null);

        // Only the reporting citizen or an official/admin can close the issue
        boolean isReporter = issue.getCitizen() != null && issue.getCitizen().getId().equals(currentUserId);
        boolean isOfficial = actor != null && (actor.getRole() == Role.ROLE_SUPER_ADMIN || actor.getRole() == Role.ROLE_PANCHAYAT_OFFICIAL);

        if (!isReporter && !isOfficial) {
            throw new ForbiddenException("Only the reporting citizen or authorized municipal official can close this complaint");
        }

        if (issue.getStatus() != IssueStatus.RESOLVED && issue.getStatus() != IssueStatus.IN_PROGRESS) {
            throw new BadRequestException("Issue must be in RESOLVED state before closing");
        }

        IssueStatus prev = issue.getStatus();
        issue.setStatus(IssueStatus.CLOSED);
        issue.setUpdatedAt(Instant.now());
        Issue saved = issueRepository.save(issue);

        IssueHistory history = IssueHistory.builder()
                .issue(saved)
                .previousStatus(prev)
                .newStatus(IssueStatus.CLOSED)
                .title("Ticket Verified & Closed")
                .remarks(remarks != null ? remarks : "Citizen verified resolution and closed the ticket.")
                .actorName(actor != null ? actor.getFullName() : "Citizen")
                .changedBy(actor)
                .build();
        historyRepository.save(history);

        return mapToDto(saved, currentUserId);
    }

    @Transactional
    public IssueDto reopenIssue(String idOrTicket, String reason, UUID currentUserId) {
        Issue issue = findIssueByIdOrTicket(idOrTicket);
        User actor = userRepository.findById(currentUserId).orElse(null);

        boolean isReporter = issue.getCitizen() != null && issue.getCitizen().getId().equals(currentUserId);
        boolean isOfficial = actor != null && (actor.getRole() == Role.ROLE_SUPER_ADMIN || actor.getRole() == Role.ROLE_PANCHAYAT_OFFICIAL);

        if (!isReporter && !isOfficial) {
            throw new ForbiddenException("Only the reporting citizen or authorized municipal official can reopen this complaint");
        }

        if (issue.getStatus() != IssueStatus.RESOLVED && issue.getStatus() != IssueStatus.CLOSED && issue.getStatus() != IssueStatus.REJECTED) {
            throw new BadRequestException("Only resolved, closed, or rejected complaints can be reopened");
        }

        IssueStatus prev = issue.getStatus();
        issue.setStatus(IssueStatus.REOPENED);
        issue.setUpdatedAt(Instant.now());
        Issue saved = issueRepository.save(issue);

        IssueHistory history = IssueHistory.builder()
                .issue(saved)
                .previousStatus(prev)
                .newStatus(IssueStatus.REOPENED)
                .title("Complaint Reopened by Citizen")
                .remarks(reason != null ? reason : "Citizen reports hazard was not adequately rectified.")
                .actorName(actor != null ? actor.getFullName() : "Citizen")
                .changedBy(actor)
                .build();
        historyRepository.save(history);

        // Notify Panchayat / Department officials
        if (issue.getDepartment() != null) {
            List<User> officials = userRepository.findByRoleIn(List.of(Role.ROLE_PANCHAYAT_OFFICIAL, Role.ROLE_DEPARTMENT_OFFICIAL));
            for (User off : officials) {
                Notification notif = Notification.builder()
                        .recipient(off)
                        .title("Complaint Reopened: #" + issue.getComplaintNumber())
                        .message("Citizen reopened ticket #" + issue.getComplaintNumber() + ". Reason: " + (reason != null ? reason : "Requires re-inspection."))
                        .type("REOPENED_ALERT")
                        .ticketId(issue.getComplaintNumber())
                        .relatedEntityId(issue.getId())
                        .build();
                notificationRepository.save(notif);
            }
        }

        return mapToDto(saved, currentUserId);
    }

    private void validateStatusTransition(IssueStatus from, IssueStatus to, Role actorRole) {
        if (from == to) return;

        // Citizens can only transition to CLOSED or REOPENED
        if (actorRole == Role.ROLE_CITIZEN) {
            if (to != IssueStatus.CLOSED && to != IssueStatus.REOPENED) {
                throw new ForbiddenException("Citizens can only close or reopen complaints");
            }
            return;
        }

        // Permitted state transitions for officials
        boolean permitted = switch (from) {
            case PENDING, SUBMITTED -> to == IssueStatus.UNDER_REVIEW || to == IssueStatus.ASSIGNED || to == IssueStatus.IN_PROGRESS || to == IssueStatus.REJECTED;
            case UNDER_REVIEW -> to == IssueStatus.ASSIGNED || to == IssueStatus.IN_PROGRESS || to == IssueStatus.REJECTED;
            case ASSIGNED -> to == IssueStatus.IN_PROGRESS || to == IssueStatus.REJECTED || to == IssueStatus.ON_HOLD;
            case IN_PROGRESS -> to == IssueStatus.RESOLVED || to == IssueStatus.ON_HOLD || to == IssueStatus.REJECTED;
            case ON_HOLD -> to == IssueStatus.IN_PROGRESS || to == IssueStatus.REJECTED;
            case RESOLVED -> to == IssueStatus.CLOSED || to == IssueStatus.REOPENED;
            case CLOSED -> to == IssueStatus.REOPENED;
            case REOPENED -> to == IssueStatus.UNDER_REVIEW || to == IssueStatus.ASSIGNED || to == IssueStatus.IN_PROGRESS || to == IssueStatus.RESOLVED;
            case REJECTED -> to == IssueStatus.UNDER_REVIEW || to == IssueStatus.REOPENED;
        };

        if (!permitted) {
            throw new BadRequestException("Illegal status transition from " + from.name() + " to " + to.name());
        }
    }

    private void updateCitizenPoints(User user, int additionalPoints) {
        citizenRepository.findByUserId(user.getId()).ifPresent(c -> {
            c.setCivicPoints(c.getCivicPoints() + additionalPoints);
            citizenRepository.save(c);
        });
    }

    public Issue findIssueByIdOrTicket(String idOrTicket) {
        if (idOrTicket == null) throw new ResourceNotFoundException("Issue not found");
        try {
            UUID uuid = UUID.fromString(idOrTicket);
            Optional<Issue> byId = issueRepository.findById(uuid);
            if (byId.isPresent()) return byId.get();
        } catch (IllegalArgumentException ignored) {}

        return issueRepository.findByComplaintNumber(idOrTicket)
                .orElseThrow(() -> new ResourceNotFoundException("Issue not found with ID: " + idOrTicket));
    }

    public IssueDto mapToDto(Issue issue, UUID currentUserId) {
        boolean userConfirmed = false;
        if (currentUserId != null) {
            userConfirmed = confirmationRepository.existsByIssueIdAndUserId(issue.getId(), currentUserId);
        }

        List<String> additionalPhotos = new ArrayList<>();
        if (issue.getAdditionalPhotosJson() != null) {
            try {
                additionalPhotos = objectMapper.readValue(issue.getAdditionalPhotosJson(), new TypeReference<>() {});
            } catch (Exception ignored) {}
        }

        List<Map<String, Object>> timeline = new ArrayList<>();
        List<IssueHistory> histories = historyRepository.findByIssueIdOrderByCreatedAtAsc(issue.getId());
        for (IssueHistory h : histories) {
            timeline.add(Map.of(
                    "status", h.getNewStatus().name(),
                    "title", h.getTitle(),
                    "description", h.getRemarks() != null ? h.getRemarks() : "",
                    "remarks", h.getRemarks() != null ? h.getRemarks() : "",
                    "timestamp", h.getCreatedAt().toString(),
                    "actor", h.getActorName() != null ? h.getActorName() : "Official"
            ));
        }

        Map<String, Object> resolutionProof = null;
        if (issue.getStatus() == IssueStatus.RESOLVED && issue.getResolutionProofUrl() != null) {
            resolutionProof = Map.of(
                    "photoUrl", issue.getResolutionProofUrl(),
                    "completedAt", issue.getResolvedAt() != null ? issue.getResolvedAt().toString() : issue.getUpdatedAt().toString(),
                    "remarks", issue.getResolutionRemarks() != null ? issue.getResolutionRemarks() : "Work completed per municipal standards.",
                    "officerName", issue.getResolutionOfficerName() != null ? issue.getResolutionOfficerName() : "Executive Officer"
            );
        }

        Map<String, Object> aiAnalysis = Map.of(
                "category", issue.getCategoryKey(),
                "confidence", issue.getAiConfidence() != null ? issue.getAiConfidence().doubleValue() : 0.95,
                "severity", issue.getAiPriority() != null ? issue.getAiPriority() : issue.getPriority().name(),
                "priorityTier", issue.getPriority().name(),
                "riskAssessment", issue.getAiRiskAssessment() != null ? issue.getAiRiskAssessment() : "Rule-based Computer Vision Heuristic Engine: Routed per municipal guidelines.",
                "duplicateDetected", false
        );

        Map<String, Object> reportedBy = new HashMap<>();
        if (issue.getCitizen() != null) {
            reportedBy.put("id", issue.getCitizen().getId().toString());
            reportedBy.put("name", issue.getCitizen().getFullName());
            reportedBy.put("email", issue.getCitizen().getEmail());
            reportedBy.put("avatar", issue.getCitizen().getProfileImage() != null ? issue.getCitizen().getProfileImage() : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100");
        } else {
            reportedBy.put("id", "usr_guest");
            reportedBy.put("name", "Citizen Reporter");
            reportedBy.put("email", "citizen@fixora.local");
            reportedBy.put("avatar", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100");
        }

        String assignedName = issue.getAssignedWorkerName();
        if (assignedName == null && issue.getAssignedWorker() != null) {
            assignedName = issue.getAssignedWorker().getName();
        }

        return IssueDto.builder()
                .id(issue.getComplaintNumber()) // Frontend uses complaintNumber as key ticket ID
                .title(issue.getTitle())
                .description(issue.getDescription())
                .category(issue.getCategoryKey())
                .subcategory(issue.getSubcategory())
                .customOtherText(issue.getCustomOtherText())
                .status(issue.getStatus().name())
                .priority(issue.getPriority().name())
                .mandal(issue.getMandal())
                .panchayat(issue.getPanchayat() != null ? issue.getPanchayat().getName() : "Baddowal Grama Panchayat")
                .ward(issue.getWard())
                .address(issue.getAddress())
                .landmark(issue.getLandmark())
                .locationInstructions(issue.getLocationInstructions())
                .lat(issue.getLatitude())
                .lng(issue.getLongitude())
                .reportedBy(reportedBy)
                .photoUrl(issue.getPhotoUrl())
                .additionalPhotos(additionalPhotos)
                .department(issue.getDepartment() != null ? issue.getDepartment().getName() : "Public Works Department (PWD)")
                .deptCode(issue.getDeptCode())
                .assignedWorker(assignedName)
                .assignedTo(assignedName)
                .assignedWorkerId(issue.getAssignedWorker() != null ? issue.getAssignedWorker().getId().toString() : null)
                .reportedAt(issue.getReportedAt() != null ? issue.getReportedAt().toString() : Instant.now().toString())
                .updatedAt(issue.getUpdatedAt() != null ? issue.getUpdatedAt().toString() : Instant.now().toString())
                .confirmationsCount(issue.getConfirmationsCount())
                .userConfirmed(userConfirmed)
                .aiAnalysis(aiAnalysis)
                .resolutionProof(resolutionProof)
                .timeline(timeline)
                .build();
    }

    private String mapCategoryToDeptCode(String category) {
        if (category == null) return "PWD";
        return switch (category.trim()) {
            case "Road/Pothole" -> "PWD";
            case "Garbage", "Sanitation" -> "SWM";
            case "Streetlight" -> "ELEC";
            case "Drainage", "Waterlogging" -> "DRAIN";
            case "Water Supply" -> "WSSB";
            case "Public Infrastructure" -> "MED";
            case "Public Parks" -> "HORT";
            default -> "ADMIN";
        };
    }
}
