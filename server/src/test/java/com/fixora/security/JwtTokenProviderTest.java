package com.fixora.security;

import com.fixora.common.enums.Role;
import com.fixora.config.JwtConfig;
import com.fixora.user.entity.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;

class JwtTokenProviderTest {

    private JwtTokenProvider jwtTokenProvider;
    private CustomUserDetails userDetails;

    @BeforeEach
    void setUp() {
        JwtConfig jwtConfig = new JwtConfig();
        jwtConfig.setSecret("404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970");
        jwtConfig.setExpirationMs(3600000L);
        jwtConfig.setRefreshExpirationMs(7200000L);

        jwtTokenProvider = new JwtTokenProvider(jwtConfig);
        jwtTokenProvider.init();

        User user = User.builder()
                .id(UUID.randomUUID())
                .email("citizen@gmail.com")
                .fullName("Aarav Sharma")
                .role(Role.ROLE_CITIZEN)
                .status("ACTIVE")
                .passwordHash("hashed")
                .build();
        userDetails = new CustomUserDetails(user);
    }

    @Test
    @DisplayName("Should generate valid JWT access token and extract correct claims")
    void testGenerateAndValidateToken() {
        String token = jwtTokenProvider.generateAccessToken(userDetails);

        assertNotNull(token);
        assertTrue(jwtTokenProvider.validateToken(token));
        assertEquals("citizen@gmail.com", jwtTokenProvider.getEmailFromToken(token));
        assertEquals(userDetails.getId(), jwtTokenProvider.getUserIdFromToken(token));
    }

    @Test
    @DisplayName("Should generate valid refresh token")
    void testGenerateRefreshToken() {
        String refreshToken = jwtTokenProvider.generateRefreshToken(userDetails);

        assertNotNull(refreshToken);
        assertTrue(jwtTokenProvider.validateToken(refreshToken));
        assertEquals("citizen@gmail.com", jwtTokenProvider.getEmailFromToken(refreshToken));
    }

    @Test
    @DisplayName("Should reject malformed or tampered token")
    void testInvalidToken() {
        String fakeToken = "eyJhbGciOiJIUzI1NiJ9.fakePayload.fakeSignature";
        assertFalse(jwtTokenProvider.validateToken(fakeToken));
    }
}
