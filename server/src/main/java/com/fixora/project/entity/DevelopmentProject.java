package com.fixora.project.entity;

import com.fixora.department.entity.Department;
import com.fixora.location.entity.Panchayat;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Entity
@Table(name = "development_projects")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DevelopmentProject {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "project_code", nullable = false, unique = true, length = 50)
    private String projectCode; // e.g. PRJ-2026-01

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "panchayat_id")
    private Panchayat panchayat;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, length = 100)
    private String category; // STREETLIGHT, DRAINAGE, WATER_SUPPLY, ROADS, SANITATION, COMMUNITY_INFRA

    @Column(name = "ward_name", length = 150)
    private String ward;

    @Column(name = "budget_lakhs", nullable = false)
    @Builder.Default
    private BigDecimal budgetLakhs = BigDecimal.ZERO;

    @Column(name = "progress_percentage", nullable = false)
    @Builder.Default
    private Integer progressPercentage = 0;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "expected_end_date")
    private LocalDate expectedEndDate;

    @Column(name = "in_charge", length = 150)
    private String inCharge;

    @Column(length = 150)
    private String contractor;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "photo_url", length = 500)
    private String photo;

    private Double latitude;
    private Double longitude;

    @Column(nullable = false, length = 50)
    @Builder.Default
    private String status = "PROPOSED"; // PROPOSED, APPROVED, IN_PROGRESS, COMPLETED

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;
}
