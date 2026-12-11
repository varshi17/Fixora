package com.fixora.issue.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AssignWorkerRequest {

    private String workerId;
    private String notes;
    private String officerName;
    private String instructions;
}
