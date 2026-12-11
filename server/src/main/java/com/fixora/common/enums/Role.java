package com.fixora.common.enums;

public enum Role {
    ROLE_CITIZEN,
    ROLE_PANCHAYAT_ADMIN,
    ROLE_PANCHAYAT_OFFICIAL,
    ROLE_DEPARTMENT_OFFICIAL,
    ROLE_WORKER,
    ROLE_SUPER_ADMIN;

    public static Role fromFrontend(String roleStr) {
        if (roleStr == null) return ROLE_CITIZEN;
        String normalized = roleStr.trim().toLowerCase();
        return switch (normalized) {
            case "admin", "super_admin", "superadmin" -> ROLE_SUPER_ADMIN;
            case "local", "panchayat", "official" -> ROLE_PANCHAYAT_OFFICIAL;
            case "department", "dept" -> ROLE_DEPARTMENT_OFFICIAL;
            case "worker" -> ROLE_WORKER;
            default -> ROLE_CITIZEN;
        };
    }

    public String toFrontend() {
        return switch (this) {
            case ROLE_SUPER_ADMIN -> "admin";
            case ROLE_PANCHAYAT_ADMIN, ROLE_PANCHAYAT_OFFICIAL, ROLE_DEPARTMENT_OFFICIAL -> "local";
            case ROLE_WORKER -> "worker";
            default -> "citizen";
        };
    }
}
