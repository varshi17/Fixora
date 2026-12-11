package com.fixora.issue.entity;

import com.fixora.category.entity.IssueCategory;
import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Priority;
import com.fixora.department.entity.Department;
import com.fixora.location.entity.Panchayat;
import com.fixora.location.entity.Ward;
import com.fixora.user.entity.User;
import com.fixora.worker.entity.Worker;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "issues")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Issue {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(name = "complaint_number", nullable = false, unique = true, length = 50)
    private String complaintNumber; // e.g. FIX-2026-1082

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "citizen_id")
    private User citizen;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private IssueCategory categoryEntity;

    @Column(name = "category_key", nullable = false, length = 100)
    private String categoryKey;

    @Column(length = 150)
    private String subcategory;

    @Column(name = "custom_other_text", length = 255)
    private String customOtherText;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    @Builder.Default
    private IssueStatus status = IssueStatus.PENDING;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    @Builder.Default
    private Priority priority = Priority.MEDIUM;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;

    @Column(name = "dept_code", length = 50)
    private String deptCode;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "panchayat_id")
    private Panchayat panchayat;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ward_id")
    private Ward wardEntity;

    @Column(name = "ward_name", length = 150)
    private String ward;

    @Column(name = "mandal_name", length = 150)
    private String mandal;

    @Column(nullable = false)
    private Double latitude;

    @Column(nullable = false)
    private Double longitude;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String address;

    @Column(length = 255)
    private String landmark;

    @Column(name = "location_instructions", columnDefinition = "TEXT")
    private String locationInstructions;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

    @Column(name = "additional_photos", columnDefinition = "TEXT")
    private String additionalPhotosJson;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "assigned_worker_id")
    private Worker assignedWorker;

    @Column(name = "assigned_worker_name", length = 150)
    private String assignedWorkerName;

    @Column(name = "confirmations_count", nullable = false)
    @Builder.Default
    private Integer confirmationsCount = 1;

    @Column(name = "ai_confidence")
    @Builder.Default
    private BigDecimal aiConfidence = new BigDecimal("0.95");

    @Column(name = "ai_priority", length = 30)
    @Builder.Default
    private String aiPriority = "MEDIUM";

    @Column(name = "ai_risk_assessment", columnDefinition = "TEXT")
    private String aiRiskAssessment;

    @Column(name = "resolution_proof_url", length = 500)
    private String resolutionProofUrl;

    @Column(name = "resolution_remarks", columnDefinition = "TEXT")
    private String resolutionRemarks;

    @Column(name = "resolution_officer_name", length = 150)
    private String resolutionOfficerName;

    @Column(name = "resolved_at")
    private Instant resolvedAt;

    @CreationTimestamp
    @Column(name = "reported_at", updatable = false)
    private Instant reportedAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;

    @OneToMany(mappedBy = "issue", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("createdAt ASC")
    @Builder.Default
    private List<IssueHistory> history = new ArrayList<>();
}
