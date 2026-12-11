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
@Table(name = "mandals")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Mandal {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "district_id", nullable = false)
    private District district;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(length = 100)
    private String tehsildar;

    @OneToMany(mappedBy = "mandal", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Panchayat> panchayats = new ArrayList<>();

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private Instant createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;
}
