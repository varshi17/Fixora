package com.fixora.security;

import com.fixora.common.enums.Role;
import com.fixora.common.exception.UnauthorizedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

import java.util.UUID;

public final class SecurityUtils {

    private SecurityUtils() {}

    public static CustomUserDetails getCurrentUserDetails() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof CustomUserDetails userDetails) {
            return userDetails;
        }
        throw new UnauthorizedException("User is not authenticated");
    }

    public static UUID getCurrentUserId() {
        return getCurrentUserDetails().getId();
    }

    public static String getCurrentUserEmail() {
        return getCurrentUserDetails().getEmail();
    }

    public static Role getCurrentUserRole() {
        return getCurrentUserDetails().getRole();
    }

    public static boolean hasRole(Role role) {
        try {
            return getCurrentUserRole() == role;
        } catch (UnauthorizedException e) {
            return false;
        }
    }
}
