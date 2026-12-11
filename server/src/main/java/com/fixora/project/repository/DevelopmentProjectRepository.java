package com.fixora.project.repository;

import com.fixora.project.entity.DevelopmentProject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface DevelopmentProjectRepository extends JpaRepository<DevelopmentProject, UUID> {
    Optional<DevelopmentProject> findByProjectCode(String projectCode);
    List<DevelopmentProject> findByStatusIgnoreCase(String status);
    List<DevelopmentProject> findAllByOrderByCreatedAtDesc();
}
