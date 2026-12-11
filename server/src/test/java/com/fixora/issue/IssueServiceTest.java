package com.fixora.issue;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fixora.assignment.repository.IssueAssignmentRepository;
import com.fixora.category.entity.IssueCategory;
import com.fixora.category.repository.IssueCategoryRepository;
import com.fixora.citizen.repository.CitizenRepository;
import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Priority;
import com.fixora.common.enums.Role;
import com.fixora.common.exception.BadRequestException;
import com.fixora.common.exception.ForbiddenException;
import com.fixora.department.entity.Department;
import com.fixora.department.repository.DepartmentRepository;
import com.fixora.issue.dto.AssignWorkerRequest;
import com.fixora.issue.dto.CreateIssueRequest;
import com.fixora.issue.dto.IssueDto;
import com.fixora.issue.dto.UpdateStatusRequest;
import com.fixora.issue.entity.Issue;
import com.fixora.issue.entity.IssueConfirmation;
import com.fixora.issue.repository.IssueConfirmationRepository;
import com.fixora.issue.repository.IssueHistoryRepository;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.issue.service.IssueService;
import com.fixora.location.repository.PanchayatRepository;
import com.fixora.notification.repository.NotificationRepository;
import com.fixora.reward.repository.RewardTransactionRepository;
import com.fixora.user.entity.User;
import com.fixora.user.repository.UserRepository;
import com.fixora.worker.entity.Worker;
import com.fixora.worker.repository.WorkerRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Spy;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class IssueServiceTest {

    @Mock
    private IssueRepository issueRepository;
    @Mock
    private IssueHistoryRepository historyRepository;
    @Mock
    private IssueConfirmationRepository confirmationRepository;
    @Mock
    private IssueAssignmentRepository assignmentRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private CitizenRepository citizenRepository;
    @Mock
    private DepartmentRepository departmentRepository;
    @Mock
    private IssueCategoryRepository categoryRepository;
    @Mock
    private PanchayatRepository panchayatRepository;
    @Mock
    private WorkerRepository workerRepository;
    @Mock
    private NotificationRepository notificationRepository;
    @Mock
    private RewardTransactionRepository rewardRepository;
    @Spy
    private ObjectMapper objectMapper = new ObjectMapper();

    @InjectMocks
    private IssueService issueService;

    private User mockCitizen;
    private Department mockDept;
    private Issue mockIssue;

    @BeforeEach
    void setUp() {
        mockCitizen = User.builder()
                .id(UUID.randomUUID())
                .email("citizen@gmail.com")
                .fullName("Aarav Sharma")
                .role(Role.ROLE_CITIZEN)
                .build();

        mockDept = Department.builder()
                .id(UUID.randomUUID())
                .name("Public Works Department (PWD)")
                .code("PWD")
                .build();

        mockIssue = Issue.builder()
                .id(UUID.randomUUID())
                .complaintNumber("FIX-2026-1082")
                .citizen(mockCitizen)
                .categoryKey("Road/Pothole")
                .title("Deep hazardous pothole near Model Town Main Market")
                .description("A crater-like 8-inch deep pothole outside Gupta Sweets.")
                .status(IssueStatus.PENDING)
                .priority(Priority.HIGH)
                .confirmationsCount(1)
                .department(mockDept)
                .deptCode("PWD")
                .reportedAt(java.time.Instant.now())
                .updatedAt(java.time.Instant.now())
                .build();
    }

    @Test
    @DisplayName("Create Issue - Successful creation, timeline step logging, and civic points awarded")
    void createIssue_Success() {
        CreateIssueRequest req = CreateIssueRequest.builder()
                .title("Deep hazardous pothole near Model Town Main Market")
                .description("A crater-like 8-inch deep pothole outside Gupta Sweets.")
                .category("Road/Pothole")
                .ward("Ward 12 - Model Town Market")
                .lat(30.8926)
                .lng(75.8362)
                .build();

        when(userRepository.findById(mockCitizen.getId())).thenReturn(Optional.of(mockCitizen));
        when(departmentRepository.findByCodeIgnoreCase("PWD")).thenReturn(Optional.of(mockDept));
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);
        when(rewardRepository.existsByUserIdAndRelatedIssueId(any(), any())).thenReturn(false);

        IssueDto result = issueService.createIssue(req, mockCitizen.getId());

        assertNotNull(result);
        assertEquals("FIX-2026-1082", result.getId());
        assertEquals("Road/Pothole", result.getCategory());
        verify(historyRepository, atLeast(2)).save(any());
        verify(rewardRepository, times(1)).save(any());
        verify(notificationRepository, times(1)).save(any());
    }

    @Test
    @DisplayName("Confirm Issue - Toggles confirmation and prevents duplicate reward points")
    void confirmIssue_TogglesUserConfirmation_WithoutDuplicateReward() {
        when(issueRepository.findByComplaintNumber("FIX-2026-1082")).thenReturn(Optional.of(mockIssue));
        when(userRepository.findById(mockCitizen.getId())).thenReturn(Optional.of(mockCitizen));
        when(confirmationRepository.findByIssueIdAndUserId(mockIssue.getId(), mockCitizen.getId()))
                .thenReturn(Optional.empty()); // First confirmation
        when(rewardRepository.existsByUserIdAndRelatedIssueId(mockCitizen.getId(), mockIssue.getId()))
                .thenReturn(true); // Already awarded previously
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);

        IssueDto result = issueService.confirmIssue("FIX-2026-1082", mockCitizen.getId());

        assertNotNull(result);
        assertEquals(2, mockIssue.getConfirmationsCount());
        verify(confirmationRepository, times(1)).save(any(IssueConfirmation.class));
        // Verify duplicate reward is prevented
        verify(rewardRepository, never()).save(any());
    }

    @Test
    @DisplayName("Update Status - Transitions to RESOLVED with photographic verification proof")
    void updateIssueStatus_ResolvedWithProof() {
        UpdateStatusRequest req = UpdateStatusRequest.builder()
                .status("RESOLVED")
                .remarks("Cold asphalt mix compacted and surface leveled.")
                .proofPhotoUrl("https://example.com/proof.jpg")
                .officerName("Er. Ravinder Sharma")
                .build();

        User official = User.builder().id(UUID.randomUUID()).role(Role.ROLE_PANCHAYAT_OFFICIAL).fullName("Official").build();
        when(issueRepository.findByComplaintNumber("FIX-2026-1082")).thenReturn(Optional.of(mockIssue));
        mockIssue.setStatus(IssueStatus.IN_PROGRESS);
        when(userRepository.findById(official.getId())).thenReturn(Optional.of(official));
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);

        IssueDto result = issueService.updateIssueStatus("FIX-2026-1082", req, official.getId());

        assertNotNull(result);
        assertEquals(IssueStatus.RESOLVED, mockIssue.getStatus());
        assertEquals("https://example.com/proof.jpg", mockIssue.getResolutionProofUrl());
        verify(historyRepository, times(1)).save(any());
    }

    @Test
    @DisplayName("Update Status - Rejects illegal state transition")
    void updateIssueStatus_IllegalTransition_ThrowsBadRequest() {
        UpdateStatusRequest req = UpdateStatusRequest.builder()
                .status("CLOSED") // PENDING -> CLOSED directly is illegal
                .remarks("Trying to close immediately")
                .build();

        User official = User.builder().id(UUID.randomUUID()).role(Role.ROLE_PANCHAYAT_OFFICIAL).build();
        when(issueRepository.findByComplaintNumber("FIX-2026-1082")).thenReturn(Optional.of(mockIssue));
        when(userRepository.findById(official.getId())).thenReturn(Optional.of(official));

        assertThrows(BadRequestException.class, () ->
                issueService.updateIssueStatus("FIX-2026-1082", req, official.getId())
        );
    }

    @Test
    @DisplayName("Assign Worker - Dispatches crew, saves assignment record, and sets status to IN_PROGRESS")
    void assignWorker_Success() {
        AssignWorkerRequest req = AssignWorkerRequest.builder()
                .workerId("W-1044")
                .instructions("Fill road crater before evening traffic rush.")
                .build();

        Worker mockWorker = Worker.builder()
                .id(UUID.randomUUID())
                .name("Surjit Kumar")
                .employeeCode("W-1044")
                .currentWorkload(1)
                .build();

        User official = User.builder().id(UUID.randomUUID()).role(Role.ROLE_PANCHAYAT_OFFICIAL).build();
        when(issueRepository.findByComplaintNumber("FIX-2026-1082")).thenReturn(Optional.of(mockIssue));
        when(workerRepository.findByEmployeeCode("W-1044")).thenReturn(Optional.of(mockWorker));
        when(userRepository.findById(official.getId())).thenReturn(Optional.of(official));
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);

        IssueDto result = issueService.assignWorker("FIX-2026-1082", req, official.getId());

        assertNotNull(result);
        assertEquals(IssueStatus.IN_PROGRESS, mockIssue.getStatus());
        assertEquals(2, mockWorker.getCurrentWorkload());
        assertEquals("Busy", mockWorker.getAvailabilityStatus());
        verify(assignmentRepository, times(1)).save(any());
        verify(historyRepository, times(1)).save(any());
    }

    @Test
    @DisplayName("Close Issue - Citizen successfully verifies resolution and closes complaint")
    void closeIssue_Success() {
        mockIssue.setStatus(IssueStatus.RESOLVED);
        when(issueRepository.findByComplaintNumber("FIX-2026-1082")).thenReturn(Optional.of(mockIssue));
        when(userRepository.findById(mockCitizen.getId())).thenReturn(Optional.of(mockCitizen));
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);

        IssueDto result = issueService.closeIssue("FIX-2026-1082", "Citizen verified work completed", mockCitizen.getId());

        assertNotNull(result);
        assertEquals(IssueStatus.CLOSED, mockIssue.getStatus());
        verify(historyRepository, times(1)).save(any());
    }

    @Test
    @DisplayName("Reopen Issue - Citizen reopens unresolved complaint")
    void reopenIssue_Success() {
        mockIssue.setStatus(IssueStatus.RESOLVED);
        when(issueRepository.findByComplaintNumber("FIX-2026-1082")).thenReturn(Optional.of(mockIssue));
        when(userRepository.findById(mockCitizen.getId())).thenReturn(Optional.of(mockCitizen));
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);

        IssueDto result = issueService.reopenIssue("FIX-2026-1082", "Hazard recurring after rain", mockCitizen.getId());

        assertNotNull(result);
        assertEquals(IssueStatus.REOPENED, mockIssue.getStatus());
        verify(historyRepository, times(1)).save(any());
    }

    @Test
    @DisplayName("Reopen Issue - Unrelated citizen cannot reopen another user's complaint")
    void reopenIssue_UnrelatedCitizen_ThrowsForbidden() {
        User otherCitizen = User.builder().id(UUID.randomUUID()).role(Role.ROLE_CITIZEN).build();
        when(issueRepository.findByComplaintNumber("FIX-2026-1082")).thenReturn(Optional.of(mockIssue));
        when(userRepository.findById(otherCitizen.getId())).thenReturn(Optional.of(otherCitizen));

        assertThrows(ForbiddenException.class, () ->
                issueService.reopenIssue("FIX-2026-1082", "Reopen attempt", otherCitizen.getId())
        );
    }
}
