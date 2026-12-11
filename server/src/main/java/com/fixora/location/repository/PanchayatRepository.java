package com.fixora.location.repository;

import com.fixora.location.entity.Panchayat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface PanchayatRepository extends JpaRepository<Panchayat, UUID> {
    Optional<Panchayat> findByNameIgnoreCase(String name);
    List<Panchayat> findByMandalId(UUID mandalId);
}
