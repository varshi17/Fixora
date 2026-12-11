package com.fixora.user.repository;

import com.fixora.common.enums.Role;
import com.fixora.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {

    Optional<User> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    List<User> findByRole(Role role);

    List<User> findByRoleIn(List<Role> roles);

    @Query("SELECT COUNT(u) FROM User u WHERE u.role = 'ROLE_CITIZEN'")
    long countCitizens();

    @Query("SELECT COUNT(u) FROM User u WHERE u.role IN ('ROLE_PANCHAYAT_OFFICIAL', 'ROLE_PANCHAYAT_ADMIN', 'ROLE_DEPARTMENT_OFFICIAL')")
    long countOfficials();
}
