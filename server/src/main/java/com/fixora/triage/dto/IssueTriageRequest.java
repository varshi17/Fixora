package com.fixora.triage.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class IssueTriageRequest {
    private String title;
    private String description;
    private String categoryHint;
    private Double latitude;
    private Double longitude;
    private List<String> photoUrls;
}
