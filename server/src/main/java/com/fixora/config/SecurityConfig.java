package com.fixora.config;

import com.fixora.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfigurationSource;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;
    private final CorsConfigurationSource corsConfigurationSource;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(cors -> cors.configurationSource(corsConfigurationSource))
                .csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth -> auth
                        // Public endpoints
                        .requestMatchers(
                                "/api/auth/login",
                                "/api/auth/register",
                                "/api/auth/guest",
                                "/api/auth/refresh",
                                "/api/public/**",
                                "/api/uploads/**",
                                "/uploads/**",
                                "/swagger-ui/**",
                                "/swagger-ui.html",
                                "/v3/api-docs/**",
                                "/swagger-resources/**",
                                "/webjars/**"
                        ).permitAll()

                        // Static assets & public endpoints
                        .requestMatchers(HttpMethod.GET, "/api/issues/nearby").permitAll()

                        // Super Admin only routes
                        .requestMatchers("/api/admin/**", "/api/dashboard/admin").hasRole("SUPER_ADMIN")

                        // Local Panchayat / Department routes
                        .requestMatchers("/api/panchayat/**", "/api/department/**", "/api/dashboard/local").hasAnyRole("PANCHAYAT_OFFICIAL", "PANCHAYAT_ADMIN", "DEPARTMENT_OFFICIAL", "SUPER_ADMIN")

                        // Citizen routes
                        .requestMatchers("/api/dashboard/citizen", "/api/rewards/**").hasAnyRole("CITIZEN", "SUPER_ADMIN")

                        // Worker self-service routes
                        .requestMatchers("/api/worker/**").hasAnyRole("WORKER", "SUPER_ADMIN", "PANCHAYAT_OFFICIAL", "DEPARTMENT_OFFICIAL")

                        // Authenticated operations (User profile, notifications, generic issue tracking)
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
