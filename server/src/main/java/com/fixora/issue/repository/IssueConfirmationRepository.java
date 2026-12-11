package com.fixora.issue.repository;

import com.fixora.issue.entity.IssueConfirmation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface IssueConfirmationRepository extends JpaRepository<IssueConfirmation, UUID> {
    Optional<IssueConfirmation> findByIssueIdAndUserId(UUID issueId, UUID userId);
    boolean existsByIssueIdAndUserId(UUID issueId, UUID userId);
    long countByIssueId(UUID issueId);
}
