package com.fixora.common.enums;

public enum IssueStatus {
    PENDING,
    SUBMITTED,
    UNDER_REVIEW,
    ASSIGNED,
    IN_PROGRESS,
    RESOLVED,
    REJECTED,
    REOPENED,
    ON_HOLD,
    CLOSED;

    public static IssueStatus fromString(String statusStr) {
        if (statusStr == null || statusStr.isBlank() || statusStr.equalsIgnoreCase("ALL")) {
            return null;
        }
        try {
            return IssueStatus.valueOf(statusStr.trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            return PENDING;
        }
    }
}
