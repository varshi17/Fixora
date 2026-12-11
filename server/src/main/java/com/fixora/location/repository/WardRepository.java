package com.fixora.location.repository;

import com.fixora.location.entity.Ward;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface WardRepository extends JpaRepository<Ward, UUID> {
    List<Ward> findByPanchayatId(UUID panchayatId);
    Optional<Ward> findByNameIgnoreCase(String name);
}
