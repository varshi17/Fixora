package com.fixora.worker;

import com.fixora.assignment.entity.IssueAssignment;
import com.fixora.assignment.repository.IssueAssignmentRepository;
import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Priority;
import com.fixora.common.exception.ForbiddenException;
import com.fixora.department.entity.Department;
import com.fixora.department.repository.DepartmentRepository;
import com.fixora.issue.dto.IssueDto;
import com.fixora.issue.entity.Issue;
import com.fixora.issue.repository.IssueHistoryRepository;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.issue.service.IssueService;
import com.fixora.location.repository.PanchayatRepository;
import com.fixora.notification.repository.NotificationRepository;
import com.fixora.user.entity.User;
import com.fixora.user.repository.UserRepository;
import com.fixora.worker.dto.WorkerDto;
import com.fixora.worker.entity.Worker;
import com.fixora.worker.repository.WorkerRepository;
import com.fixora.worker.service.WorkerService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WorkerServiceTest {

    @Mock
    private WorkerRepository workerRepository;
    @Mock
    private IssueAssignmentRepository assignmentRepository;
    @Mock
    private IssueRepository issueRepository;
    @Mock
    private IssueHistoryRepository historyRepository;
    @Mock
    private NotificationRepository notificationRepository;
    @Mock
    private DepartmentRepository departmentRepository;
    @Mock
    private PanchayatRepository panchayatRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private IssueService issueService;

    @InjectMocks
    private WorkerService workerService;

    private User mockWorkerUser;
    private Worker mockWorker;
    private Issue mockIssue;
    private IssueAssignment mockAssignment;

    @BeforeEach
    void setUp() {
        mockWorkerUser = User.builder()
                .id(UUID.randomUUID())
                .email("worker@fixora.local")
                .fullName("Surjit Kumar")
                .build();

        mockWorker = Worker.builder()
                .id(UUID.randomUUID())
                .user(mockWorkerUser)
                .name("Surjit Kumar")
                .employeeCode("W-1044")
                .mobile("+91 98765 11223")
                .designation("Road Maintenance Gang Lead")
                .availabilityStatus("Available")
                .currentWorkload(1)
                .completedTasks(5)
                .rating(new BigDecimal("4.8"))
                .build();

        mockIssue = Issue.builder()
                .id(UUID.randomUUID())
                .complaintNumber("FIX-2026-1082")
                .title("Deep pothole near market")
                .categoryKey("Road/Pothole")
                .priority(Priority.HIGH)
                .status(IssueStatus.ASSIGNED)
                .photoUrl("https://example.com/pothole.jpg")
                .build();

        mockAssignment = IssueAssignment.builder()
                .id(UUID.randomUUID())
                .issue(mockIssue)
                .worker(mockWorker)
                .status("ASSIGNED")
                .assignedAt(Instant.now())
                .build();
    }

    @Test
    @DisplayName("Worker Dashboard - Returns active tasks, completed count, and rating")
    void getWorkerDashboard_Success() {
        when(workerRepository.findByUserId(mockWorkerUser.getId())).thenReturn(Optional.of(mockWorker));
        when(assignmentRepository.findByWorkerIdOrderByAssignedAtDesc(mockWorker.getId()))
                .thenReturn(List.of(mockAssignment));

        Map<String, Object> dashboard = workerService.getWorkerDashboard(mockWorkerUser.getId());

        assertNotNull(dashboard);
        assertEquals(1L, dashboard.get("activeOrders"));
        assertEquals(1, dashboard.get("currentWorkload"));
        assertEquals(new BigDecimal("4.8"), dashboard.get("rating"));
    }

    @Test
    @DisplayName("Accept Assignment - Worker confirms assignment and issue transitions to IN_PROGRESS")
    void acceptAssignment_Success() {
        when(workerRepository.findByUserId(mockWorkerUser.getId())).thenReturn(Optional.of(mockWorker));
        when(assignmentRepository.findById(mockAssignment.getId())).thenReturn(Optional.of(mockAssignment));
        when(assignmentRepository.save(any(IssueAssignment.class))).thenReturn(mockAssignment);
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);

        Map<String, Object> result = workerService.acceptAssignment(mockWorkerUser.getId(), mockAssignment.getId().toString());

        assertNotNull(result);
        assertEquals("ACCEPTED", result.get("status"));
        assertEquals(IssueStatus.IN_PROGRESS, mockIssue.getStatus());
        verify(historyRepository, times(1)).save(any());
    }

    @Test
    @DisplayName("Reject Assignment - Worker declines assignment and issue reverts to ASSIGNED")
    void rejectAssignment_Success() {
        when(workerRepository.findByUserId(mockWorkerUser.getId())).thenReturn(Optional.of(mockWorker));
        when(assignmentRepository.findById(mockAssignment.getId())).thenReturn(Optional.of(mockAssignment));
        when(assignmentRepository.save(any(IssueAssignment.class))).thenReturn(mockAssignment);
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);
        when(workerRepository.save(any(Worker.class))).thenReturn(mockWorker);

        Map<String, Object> result = workerService.rejectAssignment(mockWorkerUser.getId(), mockAssignment.getId().toString(), "Heavy equipment broken");

        assertNotNull(result);
        assertEquals("REJECTED", result.get("status"));
        assertNull(mockIssue.getAssignedWorker());
        assertEquals(0, mockWorker.getCurrentWorkload());
        verify(historyRepository, times(1)).save(any());
    }

    @Test
    @DisplayName("Complete Assignment - Worker uploads resolution proof, completes assignment, and issue is RESOLVED")
    void completeAssignment_Success() {
        when(workerRepository.findByUserId(mockWorkerUser.getId())).thenReturn(Optional.of(mockWorker));
        when(assignmentRepository.findById(mockAssignment.getId())).thenReturn(Optional.of(mockAssignment));
        when(assignmentRepository.save(any(IssueAssignment.class))).thenReturn(mockAssignment);
        when(issueRepository.save(any(Issue.class))).thenReturn(mockIssue);
        when(workerRepository.save(any(Worker.class))).thenReturn(mockWorker);

        Map<String, Object> result = workerService.completeAssignment(
                mockWorkerUser.getId(),
                mockAssignment.getId().toString(),
                "https://example.com/resolved.jpg",
                "Asphalt patched and cured"
        );

        assertNotNull(result);
        assertEquals("RESOLVED", result.get("status"));
        assertEquals(IssueStatus.RESOLVED, mockIssue.getStatus());
        assertEquals("https://example.com/resolved.jpg", mockIssue.getResolutionProofUrl());
        assertEquals(6, mockWorker.getCompletedTasks());
        verify(historyRepository, times(1)).save(any());
    }

    @Test
    @DisplayName("Worker Isolation - Worker cannot view or complete another worker's assignment")
    void workerIsolation_UnauthorizedWorkerThrowsForbidden() {
        Worker otherWorker = Worker.builder().id(UUID.randomUUID()).build();
        when(workerRepository.findByUserId(mockWorkerUser.getId())).thenReturn(Optional.of(otherWorker));
        when(assignmentRepository.findById(mockAssignment.getId())).thenReturn(Optional.of(mockAssignment));

        assertThrows(ForbiddenException.class, () ->
                workerService.getAssignmentDetails(mockWorkerUser.getId(), mockAssignment.getId().toString())
        );
    }
}
