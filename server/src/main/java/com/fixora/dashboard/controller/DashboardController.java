package com.fixora.dashboard.controller;

import com.fixora.dashboard.service.DashboardService;
import com.fixora.security.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@Tag(name = "Dashboards & Telemetry", description = "Endpoints providing real-time telemetry, aggregations, KPIs, and chart data")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/citizen")
    @Operation(summary = "Get private KPI statistics, trend charts, and recent reports for authenticated citizen")
    public ResponseEntity<Map<String, Object>> getCitizenSummary() {
        UUID citizenUserId = SecurityUtils.getCurrentUserId();
        Map<String, Object> summary = dashboardService.getCitizenSummary(citizenUserId);
        return ResponseEntity.ok(summary);
    }

    @GetMapping("/local")
    @Operation(summary = "Get department/panchayat dashboard KPIs, SLA compliance, and assigned complaints")
    public ResponseEntity<Map<String, Object>> getLocalSummary(
            @RequestParam(required = false, defaultValue = "PWD") String deptCode) {
        UUID officialUserId = SecurityUtils.getCurrentUserId();
        Map<String, Object> summary = dashboardService.getLocalSummary(deptCode, officialUserId);
        return ResponseEntity.ok(summary);
    }

    @GetMapping("/admin")
    @Operation(summary = "Get city-wide high-level telemetry, department ratings, and ward hotspot charts")
    public ResponseEntity<Map<String, Object>> getAdminAnalytics() {
        UUID adminUserId = SecurityUtils.getCurrentUserId();
        Map<String, Object> analytics = dashboardService.getAdminAnalytics(adminUserId);
        return ResponseEntity.ok(analytics);
    }
}
