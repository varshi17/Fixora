package com.fixora.common.enums;

public enum Priority {
    LOW,
    MEDIUM,
    HIGH,
    CRITICAL;

    public static Priority fromString(String pStr) {
        if (pStr == null || pStr.isBlank() || pStr.equalsIgnoreCase("ALL")) {
            return null;
        }
        try {
            return Priority.valueOf(pStr.trim().toUpperCase());
        } catch (IllegalArgumentException e) {
            return MEDIUM;
        }
    }
}
