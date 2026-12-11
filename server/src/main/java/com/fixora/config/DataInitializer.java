package com.fixora.config;

import com.fixora.common.enums.Role;
import com.fixora.user.entity.User;
import com.fixora.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataInitializer.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        log.info("Ensuring verified demo credential hashes for Citizen, Local Panchayat, and Super Admin...");

        ensureUser("citizen@gmail.com", "citizen123", "Aarav Sharma", Role.ROLE_CITIZEN, "Ward 12 - Model Town Market");
        ensureUser("local@gmail.com", "local123", "Er. Rajesh Verma", Role.ROLE_PANCHAYAT_OFFICIAL, "Ward 12 - Model Town Market");
        ensureUser("admin@gmail.com", "admin123", "Dr. Pooja Malhotra, IAS", Role.ROLE_SUPER_ADMIN, "Ward 4 - Civil Lines");

        log.info("FIXORA security credentials verification complete.");
    }

    private void ensureUser(String email, String rawPassword, String fullName, Role role, String ward) {
        userRepository.findByEmailIgnoreCase(email).ifPresentOrElse(user -> {
            if (!passwordEncoder.matches(rawPassword, user.getPasswordHash())) {
                user.setPasswordHash(passwordEncoder.encode(rawPassword));
                userRepository.save(user);
                log.info("Updated password hash for user: {}", email);
            }
        }, () -> {
            User newUser = User.builder()
                    .email(email)
                    .fullName(fullName)
                    .passwordHash(passwordEncoder.encode(rawPassword))
                    .role(role)
                    .status("ACTIVE")
                    .ward(ward)
                    .mandal("Ludhiana West")
                    .district("Ludhiana")
                    .city("Ludhiana")
                    .profileImage("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80")
                    .emailVerified(true)
                    .build();
            userRepository.save(newUser);
            log.info("Created missing demo user: {}", email);
        });
    }
}
