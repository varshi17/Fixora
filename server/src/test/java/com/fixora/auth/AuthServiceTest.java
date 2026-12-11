package com.fixora.auth;

import com.fixora.auth.dto.AuthResponse;
import com.fixora.auth.dto.LoginRequest;
import com.fixora.auth.dto.RegisterRequest;
import com.fixora.auth.service.AuthService;
import com.fixora.citizen.repository.CitizenRepository;
import com.fixora.common.enums.Role;
import com.fixora.common.exception.BadRequestException;
import com.fixora.common.exception.DuplicateResourceException;
import com.fixora.common.exception.UnauthorizedException;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.reward.repository.RewardTransactionRepository;
import com.fixora.security.JwtTokenProvider;
import com.fixora.user.entity.User;
import com.fixora.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;
    @Mock
    private CitizenRepository citizenRepository;
    @Mock
    private IssueRepository issueRepository;
    @Mock
    private RewardTransactionRepository rewardRepository;
    @Mock
    private PasswordEncoder passwordEncoder;
    @Mock
    private JwtTokenProvider tokenProvider;

    @InjectMocks
    private AuthService authService;

    private User mockUser;

    @BeforeEach
    void setUp() {
        mockUser = User.builder()
                .id(UUID.randomUUID())
                .email("citizen@gmail.com")
                .fullName("Aarav Sharma")
                .passwordHash("$2a$10$hashedPassword")
                .role(Role.ROLE_CITIZEN)
                .status("ACTIVE")
                .ward("Ward 12 - Model Town Market")
                .build();
    }

    @Test
    @DisplayName("Should successfully login user with correct credentials and matching role")
    void testLoginSuccess() {
        when(userRepository.findByEmailIgnoreCase("citizen@gmail.com")).thenReturn(Optional.of(mockUser));
        when(passwordEncoder.matches("citizen123", mockUser.getPasswordHash())).thenReturn(true);
        when(tokenProvider.generateAccessToken(any())).thenReturn("mock_access_token");
        when(tokenProvider.generateRefreshToken(any())).thenReturn("mock_refresh_token");

        LoginRequest request = LoginRequest.builder()
                .email("citizen@gmail.com")
                .password("citizen123")
                .role("citizen")
                .build();

        AuthResponse response = authService.login(request);

        assertNotNull(response);
        assertEquals("mock_access_token", response.getToken());
        assertEquals("citizen", response.getUser().getRole());
        assertEquals("Aarav Sharma", response.getUser().getName());
        verify(userRepository).save(mockUser);
    }

    @Test
    @DisplayName("Should throw UnauthorizedException when password does not match")
    void testLoginBadPassword() {
        when(userRepository.findByEmailIgnoreCase("citizen@gmail.com")).thenReturn(Optional.of(mockUser));
        when(passwordEncoder.matches("wrongPassword", mockUser.getPasswordHash())).thenReturn(false);

        LoginRequest request = LoginRequest.builder()
                .email("citizen@gmail.com")
                .password("wrongPassword")
                .build();

        assertThrows(UnauthorizedException.class, () -> authService.login(request));
    }

    @Test
    @DisplayName("Should throw BadRequestException when selected role mismatches actual account role")
    void testLoginRoleMismatch() {
        when(userRepository.findByEmailIgnoreCase("citizen@gmail.com")).thenReturn(Optional.of(mockUser));
        when(passwordEncoder.matches("citizen123", mockUser.getPasswordHash())).thenReturn(true);

        LoginRequest request = LoginRequest.builder()
                .email("citizen@gmail.com")
                .password("citizen123")
                .role("admin") // selected admin, but account is citizen
                .build();

        assertThrows(BadRequestException.class, () -> authService.login(request));
    }

    @Test
    @DisplayName("Should successfully register citizen and award 100 welcome civic points")
    void testRegisterSuccess() {
        when(userRepository.existsByEmailIgnoreCase(anyString())).thenReturn(false);
        when(passwordEncoder.encode(anyString())).thenReturn("$2a$10$newHashedPassword");
        when(userRepository.save(any())).thenAnswer(inv -> {
            User u = inv.getArgument(0);
            u.setId(UUID.randomUUID());
            return u;
        });
        when(tokenProvider.generateAccessToken(any())).thenReturn("mock_token");
        when(tokenProvider.generateRefreshToken(any())).thenReturn("mock_refresh");

        RegisterRequest request = RegisterRequest.builder()
                .name("Sunita Rao")
                .email("sunita.rao@example.com")
                .password("password123")
                .phone("+91 98221 44556")
                .ward("Ward 4 - Civil Lines")
                .build();

        AuthResponse response = authService.register(request);

        assertNotNull(response);
        assertEquals("Sunita Rao", response.getUser().getName());
        verify(citizenRepository).save(any());
        verify(rewardRepository).save(any()); // Welcome points
    }

    @Test
    @DisplayName("Should throw DuplicateResourceException if email is already registered")
    void testRegisterDuplicate() {
        when(userRepository.existsByEmailIgnoreCase("citizen@gmail.com")).thenReturn(true);

        RegisterRequest request = RegisterRequest.builder()
                .name("Duplicate Citizen")
                .email("citizen@gmail.com")
                .password("pass123")
                .build();

        assertThrows(DuplicateResourceException.class, () -> authService.register(request));
    }

    @Test
    @DisplayName("Should generate valid guest session")
    void testGuestLogin() {
        when(tokenProvider.generateAccessToken(any())).thenReturn("guest_token");

        AuthResponse response = authService.guestLogin();

        assertNotNull(response);
        assertTrue(response.getUser().getIsGuest());
        assertEquals("Guest Citizen", response.getUser().getName());
    }
}
