package com.fixora.auth.controller;

import com.fixora.auth.dto.AuthResponse;
import com.fixora.auth.dto.LoginRequest;
import com.fixora.auth.dto.ProfileUpdateRequest;
import com.fixora.auth.dto.RegisterRequest;
import com.fixora.auth.dto.UserDto;
import com.fixora.auth.service.AuthService;
import com.fixora.common.response.ApiResponse;
import com.fixora.security.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Endpoints for user registration, login, profile management, and token management")
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    @Operation(summary = "Login user with email/password and optional role validation")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    @Operation(summary = "Register new citizen account with welcome points")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/guest")
    @Operation(summary = "Generate guest browsing citizen session")
    public ResponseEntity<AuthResponse> guestLogin() {
        AuthResponse response = authService.guestLogin();
        return ResponseEntity.ok(response);
    }

    @GetMapping("/me")
    @Operation(summary = "Get currently authenticated user's profile and stats")
    public ResponseEntity<UserDto> getProfile() {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        UserDto profile = authService.getCurrentUser(currentUserId);
        return ResponseEntity.ok(profile);
    }

    @PutMapping("/profile")
    @Operation(summary = "Update current user profile information")
    public ResponseEntity<UserDto> updateProfile(@RequestBody ProfileUpdateRequest request) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        UserDto updated = authService.updateProfile(currentUserId, request);
        return ResponseEntity.ok(updated);
    }

    @PostMapping("/refresh")
    @Operation(summary = "Refresh expired JWT access token using valid refresh token")
    public ResponseEntity<AuthResponse> refreshToken(@RequestBody Map<String, String> body) {
        String refreshToken = body.get("refreshToken");
        AuthResponse response = authService.refreshToken(refreshToken);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    @Operation(summary = "Logout user and invalidate session")
    public ResponseEntity<ApiResponse<Void>> logout() {
        return ResponseEntity.ok(ApiResponse.ok("Logged out successfully", null));
    }
}
