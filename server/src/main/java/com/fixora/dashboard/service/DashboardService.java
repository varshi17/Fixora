package com.fixora.dashboard.service;

import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Priority;
import com.fixora.department.entity.Department;
import com.fixora.department.repository.DepartmentRepository;
import com.fixora.issue.dto.IssueDto;
import com.fixora.issue.entity.Issue;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.issue.service.IssueService;
import com.fixora.location.repository.PanchayatRepository;
import com.fixora.location.repository.WardRepository;
import com.fixora.reward.repository.RewardTransactionRepository;
import com.fixora.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final IssueRepository issueRepository;
    private final IssueService issueService;
    private final RewardTransactionRepository rewardRepository;
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final PanchayatRepository panchayatRepository;
    private final WardRepository wardRepository;

    @Transactional(readOnly = true)
    public Map<String, Object> getCitizenSummary(UUID citizenUserId) {
        List<Issue> myIssues = issueRepository.findByCitizenIdOrderByReportedAtDesc(citizenUserId);

        long totalReports = myIssues.size();
        long pending = myIssues.stream().filter(i -> i.getStatus() == IssueStatus.PENDING || i.getStatus() == IssueStatus.SUBMITTED).count();
        long inProgress = myIssues.stream().filter(i -> i.getStatus() == IssueStatus.IN_PROGRESS || i.getStatus() == IssueStatus.ASSIGNED).count();
        long resolved = myIssues.stream().filter(i -> i.getStatus() == IssueStatus.RESOLVED || i.getStatus() == IssueStatus.CLOSED).count();

        int points = rewardRepository.sumPointsByUserId(citizenUserId);

        Map<String, Object> stats = Map.of(
                "totalReports", totalReports,
                "pending", pending,
                "inProgress", inProgress,
                "resolved", resolved,
                "civicPoints", points,
                "impactCitizens", (resolved * 240) + (inProgress * 80)
        );

        List<Map<String, Object>> reportsTrend = calculateMonthlyTrends(myIssues);

        Map<String, String> colorMap = Map.of(
                "Road/Pothole", "#f59e0b",
                "Garbage", "#10b981",
                "Waterlogging", "#06b6d4",
                "Water Supply", "#6366f1",
                "Streetlight", "#eab308",
                "Drainage", "#3b82f6"
        );

        List<Map<String, Object>> categoryDistribution = new ArrayList<>();
        List<Object[]> catCounts = issueRepository.countCitizenCategoryDistribution(citizenUserId);
        for (Object[] row : catCounts) {
            String cat = (String) row[0];
            long count = ((Number) row[1]).longValue();
            categoryDistribution.add(Map.of(
                    "name", cat,
                    "value", count,
                    "color", colorMap.getOrDefault(cat, "#0D9488")
            ));
        }

        List<IssueDto> recentIssues = myIssues.stream().limit(5)
                .map(i -> issueService.mapToDto(i, citizenUserId))
                .toList();

        Map<String, Object> result = new HashMap<>();
        result.put("stats", stats);
        result.put("reportsTrend", reportsTrend);
        result.put("categoryDistribution", categoryDistribution);
        result.put("recentIssues", recentIssues);
        return result;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getLocalSummary(String deptCode, UUID officialUserId) {
        List<Issue> issues = issueRepository.findAll();
        List<Issue> deptIssues = issues.stream()
                .filter(i -> deptCode == null || deptCode.equalsIgnoreCase("ALL") || (i.getDeptCode() != null && i.getDeptCode().equalsIgnoreCase(deptCode)))
                .toList();

        long total = deptIssues.size();
        long pending = deptIssues.stream().filter(i -> i.getStatus() == IssueStatus.PENDING || i.getStatus() == IssueStatus.ASSIGNED).count();
        long inProgress = deptIssues.stream().filter(i -> i.getStatus() == IssueStatus.IN_PROGRESS).count();
        long resolved = deptIssues.stream().filter(i -> i.getStatus() == IssueStatus.RESOLVED || i.getStatus() == IssueStatus.CLOSED).count();
        long criticalCount = deptIssues.stream().filter(i -> i.getPriority() == Priority.CRITICAL && i.getStatus() != IssueStatus.RESOLVED && i.getStatus() != IssueStatus.CLOSED).count();

        double resolutionRate = total > 0 ? ((double) resolved / total) * 100.0 : 0.0;
        double avgHours = calculateAvgResolutionHours(deptIssues);

        List<IssueDto> dtos = deptIssues.stream()
                .map(i -> issueService.mapToDto(i, officialUserId))
                .toList();

        Map<String, Object> result = new HashMap<>();
        result.put("totalAssigned", total);
        result.put("pending", pending);
        result.put("inProgress", inProgress);
        result.put("resolved", resolved);
        result.put("criticalCount", criticalCount);
        result.put("avgResolutionHours", avgHours > 0 ? avgHours : 24.0);
        result.put("slaComplianceRate", Math.round(resolutionRate));
        result.put("issues", dtos);
        return result;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getAdminAnalytics(UUID adminUserId) {
        List<Issue> issues = issueRepository.findAll();

        long totalCount = issues.size();
        long resolvedCount = issues.stream().filter(i -> i.getStatus() == IssueStatus.RESOLVED || i.getStatus() == IssueStatus.CLOSED).count();
        long inProgressCount = issues.stream().filter(i -> i.getStatus() == IssueStatus.IN_PROGRESS || i.getStatus() == IssueStatus.ASSIGNED).count();
        long pendingCount = issues.stream().filter(i -> i.getStatus() == IssueStatus.PENDING || i.getStatus() == IssueStatus.SUBMITTED).count();
        long criticalCount = issues.stream().filter(i -> i.getPriority() == Priority.CRITICAL && i.getStatus() != IssueStatus.RESOLVED && i.getStatus() != IssueStatus.CLOSED).count();

        long totalCitizens = userRepository.countCitizens();
        long totalOfficials = userRepository.countOfficials();
        long totalPanchayats = panchayatRepository.count();
        long totalWards = wardRepository.count();

        double resolutionRate = totalCount > 0 ? ((double) resolvedCount / totalCount) * 100.0 : 0.0;
        double avgHours = calculateAvgResolutionHours(issues);

        Map<String, Object> citySummary = new HashMap<>();
        citySummary.put("totalCitizens", totalCitizens);
        citySummary.put("totalOfficials", totalOfficials);
        citySummary.put("totalPanchayatsWards", totalPanchayats + totalWards);
        citySummary.put("totalDepartments", departmentRepository.count());
        citySummary.put("totalIssuesReported", totalCount);
        citySummary.put("totalResolved", resolvedCount);
        citySummary.put("pendingReview", pendingCount);
        citySummary.put("inProgress", inProgressCount);
        citySummary.put("criticalActive", criticalCount);
        citySummary.put("resolutionRate", String.format(Locale.ENGLISH, "%.1f%%", resolutionRate));
        citySummary.put("avgResolutionHours", String.format(Locale.ENGLISH, "%.1f hrs", avgHours > 0 ? avgHours : 24.0));

        List<Department> departments = departmentRepository.findAll();
        List<Map<String, Object>> departmentPerformance = new ArrayList<>();
        for (Department d : departments) {
            long deptTotal = issues.stream().filter(i -> d.getCode().equalsIgnoreCase(i.getDeptCode())).count();
            long deptResolved = issues.stream().filter(i -> d.getCode().equalsIgnoreCase(i.getDeptCode()) && (i.getStatus() == IssueStatus.RESOLVED || i.getStatus() == IssueStatus.CLOSED)).count();
            double compliance = deptTotal > 0 ? ((double) deptResolved / deptTotal) * 100.0 : 100.0;
            departmentPerformance.add(Map.of(
                    "name", d.getName(),
                    "code", d.getCode(),
                    "totalAssigned", deptTotal,
                    "resolved", deptResolved,
                    "avgHours", d.getSlaHours() != null ? d.getSlaHours() : 24,
                    "complianceRate", String.format(Locale.ENGLISH, "%.1f%%", compliance)
            ));
        }

        List<Map<String, Object>> wardHotspots = calculateWardHotspots(issues);
        List<Map<String, Object>> reportsTrend = calculateMonthlyTrends(issues);

        Map<String, Long> catCounts = issues.stream()
                .filter(i -> i.getCategoryKey() != null)
                .collect(Collectors.groupingBy(Issue::getCategoryKey, Collectors.counting()));

        Map<String, String> colorMap = Map.of(
                "Road/Pothole", "#f59e0b",
                "Garbage", "#10b981",
                "Streetlight", "#eab308",
                "Drainage", "#3b82f6",
                "Waterlogging", "#06b6d4",
                "Water Supply", "#6366f1"
        );

        List<Map<String, Object>> categoryDistribution = new ArrayList<>();
        for (Map.Entry<String, Long> entry : catCounts.entrySet()) {
            categoryDistribution.add(Map.of(
                    "name", entry.getKey(),
                    "value", entry.getValue(),
                    "color", colorMap.getOrDefault(entry.getKey(), "#0D9488")
            ));
        }

        Map<String, Object> result = new HashMap<>();
        result.put("citySummary", citySummary);
        result.put("departmentPerformance", departmentPerformance);
        result.put("wardHotspots", wardHotspots);
        result.put("reportsTrend", reportsTrend);
        result.put("categoryDistribution", categoryDistribution);
        return result;
    }

    private double calculateAvgResolutionHours(List<Issue> issues) {
        long totalSeconds = 0;
        int count = 0;
        for (Issue i : issues) {
            if ((i.getStatus() == IssueStatus.RESOLVED || i.getStatus() == IssueStatus.CLOSED) &&
                    i.getResolvedAt() != null && i.getReportedAt() != null) {
                long seconds = Duration.between(i.getReportedAt(), i.getResolvedAt()).getSeconds();
                if (seconds > 0) {
                    totalSeconds += seconds;
                    count++;
                }
            }
        }
        if (count == 0) return 0.0;
        double hours = (double) totalSeconds / (count * 3600.0);
        return Math.round(hours * 10.0) / 10.0;
    }

    private List<Map<String, Object>> calculateMonthlyTrends(List<Issue> issues) {
        Map<String, int[]> monthMap = new LinkedHashMap<>();
        LocalDate now = LocalDate.now();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("MMM", Locale.ENGLISH);

        for (int i = 5; i >= 0; i--) {
            YearMonth ym = YearMonth.from(now.minusMonths(i));
            monthMap.put(ym.format(fmt), new int[]{0, 0});
        }

        for (Issue issue : issues) {
            if (issue.getReportedAt() != null) {
                YearMonth ym = YearMonth.from(issue.getReportedAt().atZone(ZoneId.systemDefault()).toLocalDate());
                String monthKey = ym.format(fmt);
                if (monthMap.containsKey(monthKey)) {
                    monthMap.get(monthKey)[0]++;
                }
            }
            if ((issue.getStatus() == IssueStatus.RESOLVED || issue.getStatus() == IssueStatus.CLOSED) && issue.getResolvedAt() != null) {
                YearMonth ym = YearMonth.from(issue.getResolvedAt().atZone(ZoneId.systemDefault()).toLocalDate());
                String monthKey = ym.format(fmt);
                if (monthMap.containsKey(monthKey)) {
                    monthMap.get(monthKey)[1]++;
                }
            }
        }

        List<Map<String, Object>> trend = new ArrayList<>();
        for (Map.Entry<String, int[]> e : monthMap.entrySet()) {
            trend.add(Map.of(
                    "month", e.getKey(),
                    "reported", e.getValue()[0],
                    "resolved", e.getValue()[1]
            ));
        }
        return trend;
    }

    private List<Map<String, Object>> calculateWardHotspots(List<Issue> issues) {
        Map<String, List<Issue>> byWard = issues.stream()
                .filter(i -> i.getWard() != null)
                .collect(Collectors.groupingBy(Issue::getWard));

        List<Map<String, Object>> hotspots = new ArrayList<>();
        for (Map.Entry<String, List<Issue>> entry : byWard.entrySet()) {
            long active = entry.getValue().stream().filter(i -> i.getStatus() != IssueStatus.RESOLVED && i.getStatus() != IssueStatus.CLOSED).count();
            long resolved = entry.getValue().stream().filter(i -> i.getStatus() == IssueStatus.RESOLVED || i.getStatus() == IssueStatus.CLOSED).count();
            long critical = entry.getValue().stream().filter(i -> i.getPriority() == Priority.CRITICAL && i.getStatus() != IssueStatus.RESOLVED && i.getStatus() != IssueStatus.CLOSED).count();

            hotspots.add(Map.of(
                    "ward", entry.getKey(),
                    "active", active,
                    "resolved", resolved,
                    "critical", critical,
                    "trend", critical > 0 ? "warning" : (active > 3 ? "attention" : "stable")
            ));
        }
        return hotspots;
    }
}
