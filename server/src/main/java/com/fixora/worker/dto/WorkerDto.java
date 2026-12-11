package com.fixora.worker.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkerDto {
    private String id;
    private String employeeCode;
    private String name;
    private String mobile;
    private String phone;
    private String photo;
    private String avatar;
    private String designation;
    private String department;
    private String deptCode;
    private String assignedArea;
    private String ward;
    private String skills;
    private String status;              // "Available", "Busy", "On Leave"
    private String availabilityStatus;  // Dual compatibility with entity field name
    private Integer currentWorkload;
    private Integer activeTasks;        // Dual compatibility with frontend mock
    private Integer completedTasks;
    private Integer taskCompletionCount;// Dual compatibility with frontend mock
    private BigDecimal rating;
    private String joinedDate;
}
