package com.fixora.assignment.repository;

import com.fixora.assignment.entity.IssueAssignment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface IssueAssignmentRepository extends JpaRepository<IssueAssignment, UUID> {
    List<IssueAssignment> findByIssueId(UUID issueId);
    List<IssueAssignment> findByWorkerId(UUID workerId);
    List<IssueAssignment> findByWorkerIdOrderByAssignedAtDesc(UUID workerId);
    Optional<IssueAssignment> findFirstByIssueIdOrderByAssignedAtDesc(UUID issueId);
    Optional<IssueAssignment> findByIssueIdAndWorkerId(UUID issueId, UUID workerId);
}
