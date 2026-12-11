package com.fixora.issue.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdateStatusRequest {

    private String status;
    private String remarks;
    private String proofPhotoUrl;
    private String officerName;
    private String assignedWorker;
    private String completionDate;
    private Object resolutionProof; // May accept object from frontend
}
