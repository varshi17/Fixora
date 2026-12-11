package com.fixora.triage.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class IssueTriageResult {
    private String suggestedCategory;
    private String suggestedDeptCode;
    private String suggestedPriority;
    private Double confidenceScore;
    private String riskAssessment;
    private boolean duplicateDetected;
    private String providerName; // e.g. "RuleEngine", "VertexAI", "NotConfigured"
    private boolean aiAvailable;
    @Builder.Default
    private Instant analyzedAt = Instant.now();
}
