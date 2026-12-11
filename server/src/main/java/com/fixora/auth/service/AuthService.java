package com.fixora.auth.service;

import com.fixora.auth.dto.AuthResponse;
import com.fixora.auth.dto.LoginRequest;
import com.fixora.auth.dto.ProfileUpdateRequest;
import com.fixora.auth.dto.RegisterRequest;
import com.fixora.auth.dto.UserDto;
import com.fixora.citizen.entity.Citizen;
import com.fixora.citizen.repository.CitizenRepository;
import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Role;
import com.fixora.common.exception.BadRequestException;
import com.fixora.common.exception.DuplicateResourceException;
import com.fixora.common.exception.ResourceNotFoundException;
import com.fixora.common.exception.UnauthorizedException;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.reward.entity.RewardTransaction;
import com.fixora.reward.repository.RewardTransactionRepository;
import com.fixora.security.CustomUserDetails;
import com.fixora.security.JwtTokenProvider;
import com.fixora.user.entity.User;
import com.fixora.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final CitizenRepository citizenRepository;
    private final IssueRepository issueRepository;
    private final RewardTransactionRepository rewardRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    @Transactional
    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.getEmail().trim())
                .orElseThrow(() -> new UnauthorizedException("Invalid email/ID or password. Use demo accounts: citizen@gmail.com / citizen123, local@gmail.com / local123, or admin@gmail.com / admin123"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new UnauthorizedException("Invalid email/ID or password. Use demo accounts: citizen@gmail.com / citizen123, local@gmail.com / local123, or admin@gmail.com / admin123");
        }

        if ("DEACTIVATED".equalsIgnoreCase(user.getStatus())) {
            throw new UnauthorizedException("Your account has been deactivated. Please contact municipal administration.");
        }

        // Role Validation against the UI Role Dropdown
        if (request.getRole() != null && !request.getRole().isBlank()) {
            validateRoleMatch(request.getRole(), user.getRole());
        }

        user.setLastLoginAt(Instant.now());
        userRepository.save(user);

        CustomUserDetails userDetails = new CustomUserDetails(user);
        String token = tokenProvider.generateAccessToken(userDetails);
        String refreshToken = tokenProvider.generateRefreshToken(userDetails);

        return AuthResponse.builder()
                .token(token)
                .refreshToken(refreshToken)
                .user(mapToUserDto(user))
                .build();
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmailIgnoreCase(request.getEmail().trim())) {
            throw new DuplicateResourceException("An account with this email address already exists.");
        }

        User user = User.builder()
                .email(request.getEmail().trim().toLowerCase())
                .fullName(request.getName().trim())
                .phone(request.getPhone())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(Role.ROLE_CITIZEN)
                .status("ACTIVE")
                .ward(request.getWard() != null ? request.getWard() : "Ward 12 - Model Town Market")
                .mandal(request.getMandal() != null ? request.getMandal() : "Ludhiana West")
                .district(request.getDistrict() != null ? request.getDistrict() : "Ludhiana")
                .city("Ludhiana")
                .profileImage("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80")
                .emailVerified(true)
                .lastLoginAt(Instant.now())
                .build();

        User savedUser = userRepository.save(user);

        // Create Citizen profile extension with 100 welcome civic points
        Citizen citizen = Citizen.builder()
                .user(savedUser)
                .address(request.getAddress())
                .civicPoints(100)
                .impactCount(0)
                .build();
        citizenRepository.save(citizen);

        // Record welcome points transaction
        RewardTransaction reward = RewardTransaction.builder()
                .user(savedUser)
                .points(100)
                .reason("Welcome bonus: Citizen registration completed")
                .build();
        rewardRepository.save(reward);

        CustomUserDetails userDetails = new CustomUserDetails(savedUser);
        String token = tokenProvider.generateAccessToken(userDetails);
        String refreshToken = tokenProvider.generateRefreshToken(userDetails);

        return AuthResponse.builder()
                .token(token)
                .refreshToken(refreshToken)
                .user(mapToUserDto(savedUser))
                .build();
    }

    @Transactional(readOnly = true)
    public AuthResponse guestLogin() {
        // Return simulated guest session
        UserDto guestUser = UserDto.builder()
                .id("usr_guest")
                .name("Guest Citizen")
                .email("guest@fixora.local")
                .role("citizen")
                .isGuest(true)
                .ward("Ward 12 - Model Town Market")
                .mandal("Ludhiana West")
                .district("Ludhiana")
                .city("Ludhiana")
                .status("ACTIVE")
                .avatar("https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80")
                .stats(Map.of(
                        "totalReports", 0,
                        "pending", 0,
                        "inProgress", 0,
                        "resolved", 0,
                        "civicPoints", 0,
                        "impactCount", 0
                ))
                .badges(Collections.emptyList())
                .build();

        // Guest token with citizen authority
        User tempGuest = User.builder()
                .id(UUID.randomUUID())
                .email("guest@fixora.local")
                .fullName("Guest Citizen")
                .role(Role.ROLE_CITIZEN)
                .status("ACTIVE")
                .build();
        CustomUserDetails userDetails = new CustomUserDetails(tempGuest);
        String token = tokenProvider.generateAccessToken(userDetails);

        return AuthResponse.builder()
                .token(token)
                .user(guestUser)
                .build();
    }

    @Transactional(readOnly = true)
    public UserDto getCurrentUser(UUID userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return mapToUserDto(user);
    }

    @Transactional
    public UserDto updateProfile(UUID userId, ProfileUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (request.getName() != null && !request.getName().isBlank()) {
            user.setFullName(request.getName().trim());
        }
        if (request.getPhone() != null) {
            user.setPhone(request.getPhone().trim());
        }
        if (request.getWard() != null) {
            user.setWard(request.getWard().trim());
        }
        if (request.getMandal() != null) {
            user.setMandal(request.getMandal().trim());
        }
        if (request.getDistrict() != null) {
            user.setDistrict(request.getDistrict().trim());
        }
        if (request.getAvatar() != null && !request.getAvatar().isBlank()) {
            user.setProfileImage(request.getAvatar().trim());
        }
        if (request.getDesignation() != null) {
            user.setDesignation(request.getDesignation().trim());
        }

        User updated = userRepository.save(user);

        if (request.getAddress() != null) {
            citizenRepository.findByUserId(userId).ifPresent(c -> {
                c.setAddress(request.getAddress().trim());
                citizenRepository.save(c);
            });
        }

        return mapToUserDto(updated);
    }

    @Transactional(readOnly = true)
    public AuthResponse refreshToken(String refreshToken) {
        if (!tokenProvider.validateToken(refreshToken)) {
            throw new UnauthorizedException("Invalid or expired refresh token");
        }
        String email = tokenProvider.getEmailFromToken(refreshToken);
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new UnauthorizedException("User not found"));

        CustomUserDetails userDetails = new CustomUserDetails(user);
        String newToken = tokenProvider.generateAccessToken(userDetails);
        String newRefreshToken = tokenProvider.generateRefreshToken(userDetails);

        return AuthResponse.builder()
                .token(newToken)
                .refreshToken(newRefreshToken)
                .user(mapToUserDto(user))
                .build();
    }

    public UserDto mapToUserDto(User user) {
        String frontendRole = user.getRole().toFrontend();

        Map<String, Object> stats = new HashMap<>();
        List<Map<String, Object>> badges = new ArrayList<>();

        if (user.getRole() == Role.ROLE_CITIZEN) {
            long totalReports = issueRepository.countByCitizenId(user.getId());
            long pending = issueRepository.countByCitizenIdAndStatus(user.getId(), IssueStatus.PENDING);
            long inProgress = issueRepository.countCitizenInProgress(user.getId());
            long resolved = issueRepository.countByCitizenIdAndStatus(user.getId(), IssueStatus.RESOLVED);

            int points = rewardRepository.sumPointsByUserId(user.getId());
            if (points == 0) points = 100; // baseline welcome points

            stats.put("totalReports", totalReports);
            stats.put("pending", pending);
            stats.put("inProgress", inProgress);
            stats.put("resolved", resolved);
            stats.put("civicPoints", points);
            stats.put("impactCount", (resolved * 240) + (inProgress * 80) + 50);

            badges.add(Map.of(
                    "id", "registered",
                    "name", "Citizen Registered",
                    "icon", "UserCheck",
                    "date", user.getCreatedAt() != null ? user.getCreatedAt().toString().split("T")[0] : "2026-08-10",
                    "desc", "Joined Fixora community"
            ));

            if (totalReports >= 1) {
                badges.add(Map.of(
                        "id", "first_report",
                        "name", "First Report",
                        "icon", "Award",
                        "date", "2026-08-10",
                        "desc", "Submitted your first verified civic issue"
                ));
            }
            if (resolved >= 1) {
                badges.add(Map.of(
                        "id", "verified_reporter",
                        "name", "Verified Reporter",
                        "icon", "CheckCircle",
                        "date", "2026-09-04",
                        "desc", "Active reports with municipal verification"
                ));
            }
            if (resolved >= 3) {
                badges.add(Map.of(
                        "id", "neighbourhood_hero",
                        "name", "Neighbourhood Hero",
                        "icon", "Shield",
                        "date", "2026-10-18",
                        "desc", "Helped resolve critical community hazards"
                ));
            }
        }

        return UserDto.builder()
                .id(user.getId().toString())
                .name(user.getFullName())
                .email(user.getEmail())
                .role(frontendRole)
                .phone(user.getPhone())
                .ward(user.getWard())
                .mandal(user.getMandal())
                .district(user.getDistrict())
                .city(user.getCity() != null ? user.getCity() : "Ludhiana")
                .status(user.getStatus())
                .avatar(user.getProfileImage())
                .department(user.getDepartment() != null ? user.getDepartment().getName() : (frontendRole.equals("local") ? "Public Works Department (PWD)" : null))
                .deptCode(user.getDepartment() != null ? user.getDepartment().getCode() : (frontendRole.equals("local") ? "PWD" : null))
                .designation(user.getDesignation() != null ? user.getDesignation() : (frontendRole.equals("local") ? "Sub-Divisional Engineer (Zone 3)" : (frontendRole.equals("admin") ? "Municipal Commissioner & Smart City Nodal Officer" : null)))
                .stats(stats.isEmpty() ? null : stats)
                .badges(badges.isEmpty() ? null : badges)
                .build();
    }

    private void validateRoleMatch(String selectedRole, Role actualRole) {
        String sel = selectedRole.toLowerCase();
        boolean matches = switch (sel) {
            case "citizen", "user" -> actualRole == Role.ROLE_CITIZEN;
            case "local", "panchayat" -> actualRole == Role.ROLE_PANCHAYAT_OFFICIAL || actualRole == Role.ROLE_PANCHAYAT_ADMIN || actualRole == Role.ROLE_DEPARTMENT_OFFICIAL;
            case "admin", "superadmin" -> actualRole == Role.ROLE_SUPER_ADMIN;
            default -> false;
        };

        if (!matches) {
            Map<String, String> labels = Map.of(
                    "citizen", "Citizen",
                    "local", "Grama Panchayat Member",
                    "admin", "Super Admin"
            );
            String actualLabel = switch (actualRole) {
                case ROLE_CITIZEN -> "Citizen";
                case ROLE_PANCHAYAT_OFFICIAL, ROLE_PANCHAYAT_ADMIN, ROLE_DEPARTMENT_OFFICIAL -> "Grama Panchayat Member";
                case ROLE_SUPER_ADMIN -> "Super Admin";
                default -> actualRole.name();
            };
            throw new BadRequestException("Role mismatch: You selected \"" + labels.getOrDefault(sel, sel) + "\", but these credentials belong to a " + actualLabel + " account. Please select the corresponding role in the dropdown.");
        }
    }
}
