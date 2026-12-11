package com.fixora.triage.service;

import com.fixora.triage.dto.IssueTriageRequest;
import com.fixora.triage.dto.IssueTriageResult;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Locale;

@Service
public class RuleBasedIssueTriageService implements IssueTriageService {

    @Override
    public IssueTriageResult analyze(IssueTriageRequest request) {
        String text = ((request.getTitle() != null ? request.getTitle() : "") + " " +
                (request.getDescription() != null ? request.getDescription() : "")).toLowerCase(Locale.ROOT);

        String category = "Other";
        String deptCode = "ADMIN";
        String priority = "MEDIUM";
        double confidence = 0.85;
        String risk = "Standard civic grievance logged for jurisdictional routing.";

        if (text.contains("pothole") || text.contains("road") || text.contains("asphalt") || text.contains("crater") || text.contains("tarmac")) {
            category = "Road/Pothole";
            deptCode = "PWD";
            priority = text.contains("deep") || text.contains("skid") || text.contains("accident") ? "CRITICAL" : "HIGH";
            confidence = 0.96;
            risk = "Vehicle axle damage and two-wheeler skid hazard identified.";
        } else if (text.contains("garbage") || text.contains("trash") || text.contains("dump") || text.contains("waste")) {
            category = "Garbage";
            deptCode = "SWM";
            priority = text.contains("overflow") || text.contains("cattle") ? "HIGH" : "MEDIUM";
            confidence = 0.94;
            risk = "Vector-borne pathogen risk and blocked pedestrian right-of-way.";
        } else if (text.contains("light") || text.contains("streetlight") || text.contains("dark") || text.contains("wire") || text.contains("pole")) {
            category = "Streetlight";
            deptCode = "ELEC";
            priority = text.contains("exposed") || text.contains("spark") ? "CRITICAL" : "HIGH";
            confidence = 0.92;
            risk = "Public nighttime safety hazard and shock prevention.";
        } else if (text.contains("waterlogging") || text.contains("flood") || text.contains("rainwater")) {
            category = "Waterlogging";
            deptCode = "DRAIN";
            priority = "HIGH";
            confidence = 0.91;
            risk = "Submergence risk and urban runoff stagnation.";
        } else if (text.contains("drain") || text.contains("sewer") || text.contains("manhole")) {
            category = "Drainage";
            deptCode = "DRAIN";
            priority = text.contains("open") || text.contains("overflow") ? "CRITICAL" : "HIGH";
            confidence = 0.93;
            risk = "Open manhole hazard and foul sewage backflow.";
        } else if (text.contains("water") || text.contains("pipeline") || text.contains("leak") || text.contains("drinking")) {
            category = "Water Supply";
            deptCode = "WSSB";
            priority = text.contains("contaminated") || text.contains("muddy") ? "CRITICAL" : "HIGH";
            confidence = 0.95;
            risk = "Potable drinking water safety and contamination prevention.";
        }

        return IssueTriageResult.builder()
                .suggestedCategory(category)
                .suggestedDeptCode(deptCode)
                .suggestedPriority(priority)
                .confidenceScore(confidence)
                .riskAssessment(risk)
                .duplicateDetected(false)
                .providerName("RuleBasedHeuristicEngine")
                .aiAvailable(true)
                .analyzedAt(Instant.now())
                .build();
    }
}
