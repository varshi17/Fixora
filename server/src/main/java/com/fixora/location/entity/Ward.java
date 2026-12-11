package com.fixora.location.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "wards")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Ward {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "panchayat_id", nullable = false)
    private Panchayat panchayat;

    @Column(name = "ward_number", nullable = false, length = 20)
    private String wardNumber;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "councilor_name", length = 100)
    private String councilorName;

    @Builder.Default
    private Integer population = 5000;

    @Column(name = "critical_level", length = 20)
    @Builder.Default
    private String criticalLevel = "Low";

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;
}
