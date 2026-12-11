package com.fixora.panchayat.service;

import com.fixora.announcement.entity.Announcement;
import com.fixora.announcement.repository.AnnouncementRepository;
import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Priority;
import com.fixora.common.exception.ResourceNotFoundException;
import com.fixora.issue.dto.AssignWorkerRequest;
import com.fixora.issue.dto.IssueDto;
import com.fixora.issue.dto.UpdateStatusRequest;
import com.fixora.issue.entity.Issue;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.issue.service.IssueService;
import com.fixora.location.entity.Panchayat;
import com.fixora.location.repository.PanchayatRepository;
import com.fixora.project.entity.DevelopmentProject;
import com.fixora.project.repository.DevelopmentProjectRepository;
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
public class PanchayatService {

    private final PanchayatRepository panchayatRepository;
    private final IssueRepository issueRepository;
    private final IssueService issueService;
    private final DevelopmentProjectRepository projectRepository;
    private final WorkerRepository workerRepository;
    private final AnnouncementRepository announcementRepository;

    @Transactional(readOnly = true)
    public Map<String, Object> getVillageOverview() {
        Panchayat p = panchayatRepository.findByNameIgnoreCase("Baddowal Grama Panchayat")
                .orElse(null);

        Map<String, Object> demographics = Map.of(
                "totalPopulation", p != null ? p.getPopulation() : 14250,
                "malePopulation", 7420,
                "femalePopulation", 6830,
                "households", 2840,
                "registeredCitizens", 3840,
                "totalWards", p != null ? p.getTotalWards() : 8,
                "activeOfficials", 14,
                "areaSqKm", 18.5
        );

        List<Map<String, Object>> officials = List.of(
                Map.of(
                        "name", "Smt. Gurpreet Kaur Dhillon",
                        "designation", "Sarpanch (Panchayat President)",
                        "phone", "+91 98765 43210",
                        "avatar", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120",
                        "term", "2023 - 2028"
                ),
                Map.of(
                        "name", "Er. Rajesh Verma",
                        "designation", "Panchayat Secretary (Sachiv / PDO)",
                        "phone", "+91 98140 22345",
                        "avatar", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120",
                        "term", "Permanent Cadre"
                ),
                Map.of(
                        "name", "Sh. Harpreet Singh Sandhu",
                        "designation", "Village Development Officer (VDO)",
                        "phone", "+91 98721 88990",
                        "avatar", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120",
                        "term", "Zone Officer"
                )
        );

        Map<String, Object> infrastructure = Map.of(
                "waterSupply", Map.of("status", "GOOD", "functionalPercentage", 92, "overheadTanks", 2, "tapConnections", 2410, "activeComplaints", 2),
                "roads", Map.of("status", "MODERATE", "functionalPercentage", 84, "totalLengthKm", 28.5, "pavedLengthKm", 23.9, "activePotholes", 3),
                "sanitation", Map.of("status", "EXCELLENT", "functionalPercentage", 96, "doorToDoorCoverage", 94, "communityToilets", 6),
                "streetlights", Map.of("status", "GOOD", "functionalPercentage", 89, "totalPoles", 340, "operationalLamps", 303, "solarPoles", 55),
                "drainage", Map.of("status", "ATTENTION", "functionalPercentage", 76, "coveredDrainsKm", 16.4, "openDrainsKm", 9.8, "activeBlockages", 3)
        );

        List<Map<String, Object>> wards = List.of(
                Map.of("wardNumber", 1, "name", "Ward 1 - Gurdwara Sahib & North Basti", "representative", "S. Balwinder Singh", "population", 1850, "totalComplaints", 12, "resolvedComplaints", 11, "resolutionRate", 91.6),
                Map.of("wardNumber", 2, "name", "Ward 2 - Market Chowk & Bus Stand", "representative", "Sh. Jagdish Rai", "population", 2100, "totalComplaints", 18, "resolvedComplaints", 16, "resolutionRate", 88.9),
                Map.of("wardNumber", 3, "name", "Ward 3 - Primary Health Center Zone", "representative", "Smt. Manjit Kaur", "population", 1720, "totalComplaints", 9, "resolvedComplaints", 9, "resolutionRate", 100.0),
                Map.of("wardNumber", 4, "name", "Ward 4 - Canal Road & Agriculture Belt", "representative", "S. Sukhdev Singh", "population", 1950, "totalComplaints", 14, "resolvedComplaints", 12, "resolutionRate", 85.7),
                Map.of("wardNumber", 5, "name", "Ward 5 - Health Sub-Center & Model Basti", "representative", "Smt. Paramjit Kaur", "population", 1640, "totalComplaints", 8, "resolvedComplaints", 8, "resolutionRate", 100.0),
                Map.of("wardNumber", 6, "name", "Ward 6 - Govt High School & Sports Ground", "representative", "Sh. Surinder Mohan", "population", 1580, "totalComplaints", 11, "resolvedComplaints", 10, "resolutionRate", 90.9),
                Map.of("wardNumber", 7, "name", "Ward 7 - South Basti & Weavers Colony", "representative", "S. Kuldeep Singh", "population", 1820, "totalComplaints", 15, "resolvedComplaints", 13, "resolutionRate", 86.7),
                Map.of("wardNumber", 8, "name", "Ward 8 - Focal Point Link Road", "representative", "Smt. Jasvir Kaur", "population", 1590, "totalComplaints", 13, "resolvedComplaints", 11, "resolutionRate", 84.6)
        );

        Map<String, Object> result = new HashMap<>();
        result.put("villageName", "Baddowal");
        result.put("panchayatName", p != null ? p.getName() : "Baddowal Grama Panchayat");
        result.put("mandal", "Ludhiana West");
        result.put("district", "Ludhiana");
        result.put("state", "Punjab");
        result.put("pinCode", "142021");
        result.put("demographics", demographics);
        result.put("officials", officials);
        result.put("infrastructure", infrastructure);
        result.put("wards", wards);
        return result;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getPanchayatDashboard(String wardFilter, UUID officialUserId) {
        List<Issue> issues = issueRepository.findAll();
        if (wardFilter != null && !wardFilter.isBlank() && !wardFilter.equalsIgnoreCase("ALL")) {
            issues = issues.stream()
                    .filter(i -> i.getWard() != null && i.getWard().toLowerCase().contains(wardFilter.toLowerCase()))
                    .toList();
        }

        long totalComplaints = issues.size();
        long pendingComplaints = issues.stream().filter(i -> i.getStatus() == IssueStatus.PENDING || i.getStatus() == IssueStatus.SUBMITTED).count();
        long inProgress = issues.stream().filter(i -> i.getStatus() == IssueStatus.IN_PROGRESS).count();
        long resolvedComplaints = issues.stream().filter(i -> i.getStatus() == IssueStatus.RESOLVED).count();
        long criticalIssues = issues.stream().filter(i -> i.getPriority() == Priority.CRITICAL && i.getStatus() != IssueStatus.RESOLVED).count();

        List<IssueDto> criticalList = issues.stream()
                .filter(i -> i.getPriority() == Priority.CRITICAL && i.getStatus() != IssueStatus.RESOLVED)
                .limit(4)
                .map(i -> issueService.mapToDto(i, officialUserId))
                .toList();

        List<IssueDto> recentComplaints = issues.stream()
                .sorted(Comparator.comparing(Issue::getReportedAt).reversed())
                .limit(6)
                .map(i -> issueService.mapToDto(i, officialUserId))
                .toList();

        List<IssueDto> pendingApprovals = issues.stream()
                .filter(i -> i.getStatus() == IssueStatus.PENDING)
                .limit(4)
                .map(i -> issueService.mapToDto(i, officialUserId))
                .toList();

        List<DevelopmentProject> projects = projectRepository.findAll();
        List<DevelopmentProject> activeProjects = projects.stream()
                .filter(p -> "IN_PROGRESS".equalsIgnoreCase(p.getStatus()) || "APPROVED".equalsIgnoreCase(p.getStatus()))
                .limit(4)
                .toList();

        long activeWorkers = workerRepository.count();

        Map<String, Object> stats = Map.of(
                "totalComplaints", totalComplaints,
                "pendingComplaints", pendingComplaints,
                "criticalIssues", criticalIssues,
                "inProgress", inProgress,
                "resolvedComplaints", resolvedComplaints,
                "avgResolutionTime", "18.4 hrs",
                "resolutionRate", totalComplaints > 0 ? Math.round(((double) resolvedComplaints / totalComplaints) * 100) : 0,
                "registeredCitizens", 3840,
                "activeWorkers", activeWorkers
        );

        Map<String, Object> result = new HashMap<>();
        result.put("village", getVillageOverview());
        result.put("stats", stats);
        result.put("criticalList", criticalList);
        result.put("recentComplaints", recentComplaints);
        result.put("pendingApprovals", pendingApprovals);
        result.put("activeProjects", activeProjects);
        return result;
    }

    @Transactional(readOnly = true)
    public List<IssueDto> getPriorityQueue(UUID officialUserId) {
        List<Issue> issues = issueRepository.findAll();
        return issues.stream()
                .filter(i -> i.getStatus() != IssueStatus.RESOLVED && i.getStatus() != IssueStatus.REJECTED)
                .sorted((a, b) -> {
                    // Sort CRITICAL first, then HIGH, MEDIUM, LOW
                    return b.getPriority().compareTo(a.getPriority());
                })
                .map(i -> issueService.mapToDto(i, officialUserId))
                .toList();
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getReports(String range) {
        List<Issue> issues = issueRepository.findAll();
        long total = issues.size();
        long resolved = issues.stream().filter(i -> i.getStatus() == IssueStatus.RESOLVED || i.getStatus() == IssueStatus.CLOSED).count();
        long inProgress = issues.stream().filter(i -> i.getStatus() == IssueStatus.IN_PROGRESS).count();
        long pending = issues.stream().filter(i -> i.getStatus() == IssueStatus.PENDING).count();

        Map<String, Object> kpis = Map.of(
                "totalComplaints", total,
                "resolvedComplaints", resolved,
                "pendingComplaints", pending,
                "inProgressComplaints", inProgress,
                "resolutionRate", total > 0 ? Math.round(((double) resolved / total) * 100) : 0,
                "avgResolutionHours", 18.4,
                "citizenSatisfaction", 94.6
        );

        Map<String, Long> catCounts = issues.stream()
                .filter(i -> i.getCategoryKey() != null)
                .collect(java.util.stream.Collectors.groupingBy(Issue::getCategoryKey, java.util.stream.Collectors.counting()));

        Map<String, String> colorMap = Map.of(
                "Road/Pothole", "#0D9488",
                "Garbage", "#10B981",
                "Streetlight", "#F59E0B",
                "Drainage", "#3B82F6",
                "Water Supply", "#06B6D4"
        );

        List<Map<String, Object>> categoryDistribution = new ArrayList<>();
        for (Map.Entry<String, Long> entry : catCounts.entrySet()) {
            categoryDistribution.add(Map.of(
                    "name", entry.getKey(),
                    "count", entry.getValue(),
                    "color", colorMap.getOrDefault(entry.getKey(), "#0D9488")
            ));
        }

        Map<String, Object> result = new HashMap<>();
        result.put("kpis", kpis);
        result.put("categoryDistribution", categoryDistribution);
        result.put("wardPerformance", ((Map<?, ?>) getVillageOverview()).get("wards"));
        return result;
    }
}
