package com.fixora.issue.dto;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class IssueDto {

    private String id; // Ticket complaint ID e.g. "FIX-2026-1082"
    private String title;
    private String description;
    private String category;
    private String subcategory;
    private String customOtherText;
    private String status;
    private String priority;
    private String mandal;
    private String panchayat;
    private String ward;
    private String address;
    private String landmark;
    private String locationInstructions;
    private Double lat;
    private Double lng;

    private Map<String, Object> reportedBy;
    private String photoUrl;
    private List<String> additionalPhotos;
    private String department;
    private String deptCode;
    private String assignedWorker;
    private String assignedTo;
    private String assignedWorkerId;
    private String assignedAt;

    private String reportedAt;
    private String updatedAt;
    private Integer confirmationsCount;
    private Boolean userConfirmed;

    private Map<String, Object> aiAnalysis;
    private Map<String, Object> resolutionProof;
    private List<Map<String, Object>> timeline;
}
