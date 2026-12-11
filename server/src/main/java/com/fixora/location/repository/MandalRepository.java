package com.fixora.location.repository;

import com.fixora.location.entity.Mandal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MandalRepository extends JpaRepository<Mandal, UUID> {
    List<Mandal> findByDistrictId(UUID districtId);
}
