package com.fixora.citizen.repository;

import com.fixora.citizen.entity.Citizen;
import com.fixora.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CitizenRepository extends JpaRepository<Citizen, UUID> {

    Optional<Citizen> findByUser(User user);

    Optional<Citizen> findByUserId(UUID userId);

    @Query("SELECT c FROM Citizen c ORDER BY c.civicPoints DESC")
    List<Citizen> findTopByOrderByCivicPointsDesc();
}
