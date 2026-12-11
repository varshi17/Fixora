package com.fixora.dashboard;

import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Priority;
import com.fixora.dashboard.service.DashboardService;
import com.fixora.department.entity.Department;
import com.fixora.department.repository.DepartmentRepository;
import com.fixora.issue.entity.Issue;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.issue.service.IssueService;
import com.fixora.location.repository.PanchayatRepository;
import com.fixora.location.repository.WardRepository;
import com.fixora.reward.repository.RewardTransactionRepository;
import com.fixora.user.entity.User;
import com.fixora.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.Instant;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class DashboardServiceTest {

    @Mock
    private IssueRepository issueRepository;
    @Mock
    private IssueService issueService;
    @Mock
    private RewardTransactionRepository rewardRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private DepartmentRepository departmentRepository;
    @Mock
    private PanchayatRepository panchayatRepository;
    @Mock
    private WardRepository wardRepository;

    @InjectMocks
    private DashboardService dashboardService;

    private UUID mockUserId;
    private Issue mockResolvedIssue;
    private Issue mockPendingIssue;

    @BeforeEach
    void setUp() {
        mockUserId = UUID.randomUUID();

        User citizen = User.builder().id(mockUserId).fullName("Citizen").build();

        mockResolvedIssue = Issue.builder()
                .id(UUID.randomUUID())
                .citizen(citizen)
                .categoryKey("Road/Pothole")
                .status(IssueStatus.RESOLVED)
                .priority(Priority.HIGH)
                .ward("Ward 12 - Model Town Market")
                .deptCode("PWD")
                .reportedAt(Instant.now().minusSeconds(3600 * 20))
                .resolvedAt(Instant.now())
                .build();

        mockPendingIssue = Issue.builder()
                .id(UUID.randomUUID())
                .citizen(citizen)
                .categoryKey("Garbage")
                .status(IssueStatus.PENDING)
                .priority(Priority.CRITICAL)
                .ward("Ward 12 - Model Town Market")
                .deptCode("SWM")
                .reportedAt(Instant.now())
                .build();
    }

    @Test
    @DisplayName("Citizen Summary - Correctly aggregates citizen's personal report counts and points")
    void getCitizenSummary_Success() {
        when(issueRepository.findByCitizenIdOrderByReportedAtDesc(mockUserId))
                .thenReturn(List.of(mockResolvedIssue, mockPendingIssue));
        when(rewardRepository.sumPointsByUserId(mockUserId)).thenReturn(160);
        when(issueRepository.countCitizenCategoryDistribution(mockUserId))
                .thenReturn(List.of(new Object[]{"Road/Pothole", 1L}, new Object[]{"Garbage", 1L}));

        Map<String, Object> summary = dashboardService.getCitizenSummary(mockUserId);

        assertNotNull(summary);
        @SuppressWarnings("unchecked")
        Map<String, Object> stats = (Map<String, Object>) summary.get("stats");
        assertEquals(2L, stats.get("totalReports"));
        assertEquals(1L, stats.get("resolved"));
        assertEquals(1L, stats.get("pending"));
        assertEquals(160, stats.get("civicPoints"));
    }

    @Test
    @DisplayName("Admin Analytics - Dynamically calculates live counts from actual database state")
    void getAdminAnalytics_DynamicCalculations() {
        when(issueRepository.findAll()).thenReturn(List.of(mockResolvedIssue, mockPendingIssue));
        when(userRepository.countCitizens()).thenReturn(10L);
        when(userRepository.countOfficials()).thenReturn(4L);
        when(panchayatRepository.count()).thenReturn(2L);
        when(wardRepository.count()).thenReturn(8L);
        when(departmentRepository.count()).thenReturn(5L);
        when(departmentRepository.findAll()).thenReturn(Collections.emptyList());

        Map<String, Object> analytics = dashboardService.getAdminAnalytics(UUID.randomUUID());

        assertNotNull(analytics);
        @SuppressWarnings("unchecked")
        Map<String, Object> summary = (Map<String, Object>) analytics.get("citySummary");
        assertEquals(2L, summary.get("totalIssuesReported"));
        assertEquals(1L, summary.get("totalResolved"));
        assertEquals(1L, summary.get("pendingReview"));
        assertEquals(10L, summary.get("totalCitizens"));
        assertEquals(4L, summary.get("totalOfficials"));
        assertEquals(10L, summary.get("totalPanchayatsWards"));
    }
}
