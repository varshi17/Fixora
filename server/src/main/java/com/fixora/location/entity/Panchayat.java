package com.fixora.location.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "panchayats")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Panchayat {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "mandal_id", nullable = false)
    private Mandal mandal;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(nullable = false, length = 50)
    @Builder.Default
    private String type = "Grama Panchayat"; // Grama Panchayat, Municipality, Municipal Corporation

    @Column(name = "total_wards", nullable = false)
    @Builder.Default
    private Integer totalWards = 8;

    @Column(nullable = false)
    @Builder.Default
    private Integer population = 14200;

    @Column(name = "president_name", length = 100)
    private String presidentName;

    @Column(name = "secretary_name", length = 100)
    private String secretaryName;

    @Column(nullable = false, length = 30)
    @Builder.Default
    private String status = "ACTIVE";

    @OneToMany(mappedBy = "panchayat", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Ward> wards = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;
}
