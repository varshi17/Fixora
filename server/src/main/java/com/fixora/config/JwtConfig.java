package com.fixora.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConfigurationProperties(prefix = "fixora.jwt")
@Getter
@Setter
public class JwtConfig {
    private String secret = "404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970";
    private long expirationMs = 86400000L; // 24 hours
    private long refreshExpirationMs = 604800000L; // 7 days
}
