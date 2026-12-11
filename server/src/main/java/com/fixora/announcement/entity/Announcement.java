package com.fixora.announcement.entity;

import com.fixora.location.entity.Panchayat;
import com.fixora.user.entity.User;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "announcements")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Announcement {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "panchayat_id")
    private Panchayat panchayat;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by")
    private User createdBy;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "target_audience", length = 100)
    @Builder.Default
    private String targetAudience = "ALL_RESIDENTS"; // ALL_RESIDENTS, WARD_RESIDENTS, OFFICIALS

    @Column(length = 100)
    @Builder.Default
    private String category = "CIVIC"; // SANITATION, HEALTH, ADVISORY, EVENT, CIVIC

    @Column(length = 30)
    @Builder.Default
    private String priority = "NORMAL"; // URGENT, HIGH, NORMAL

    @Column(name = "publish_date")
    @Builder.Default
    private Instant publishDate = Instant.now();

    @Column(name = "expiry_date")
    private Instant expiryDate;

    @Column(nullable = false, length = 30)
    @Builder.Default
    private String status = "PUBLISHED"; // DRAFT, PUBLISHED, EXPIRED, ARCHIVED

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;
}
