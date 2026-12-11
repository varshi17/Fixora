package com.fixora.category.repository;

import com.fixora.category.entity.IssueCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface IssueCategoryRepository extends JpaRepository<IssueCategory, UUID> {
    Optional<IssueCategory> findByKeyIgnoreCase(String key);
    List<IssueCategory> findByParentCategoryIsNullAndActiveTrue();
    List<IssueCategory> findByActiveTrue();
}
