package com.fixora.issue.repository;

import com.fixora.common.enums.IssueStatus;
import com.fixora.issue.entity.Issue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface IssueRepository extends JpaRepository<Issue, UUID>, JpaSpecificationExecutor<Issue> {

    Optional<Issue> findByComplaintNumber(String complaintNumber);

    List<Issue> findByCitizenIdOrderByReportedAtDesc(UUID citizenId);

    long countByCitizenId(UUID citizenId);

    long countByCitizenIdAndStatus(UUID citizenId, IssueStatus status);

    @Query("SELECT COUNT(i) FROM Issue i WHERE i.citizen.id = :citizenId AND i.status IN ('IN_PROGRESS', 'ASSIGNED')")
    long countCitizenInProgress(@Param("citizenId") UUID citizenId);

    @Query("SELECT i.categoryKey, COUNT(i) FROM Issue i WHERE i.citizen.id = :citizenId GROUP BY i.categoryKey")
    List<Object[]> countCitizenCategoryDistribution(@Param("citizenId") UUID citizenId);

    @Query("SELECT i.categoryKey, COUNT(i) FROM Issue i GROUP BY i.categoryKey")
    List<Object[]> countGlobalCategoryDistribution();

    @Query("SELECT i.deptCode, COUNT(i), SUM(CASE WHEN i.status = 'RESOLVED' THEN 1 ELSE 0 END) FROM Issue i WHERE i.deptCode IS NOT NULL GROUP BY i.deptCode")
    List<Object[]> getDepartmentPerformanceAggregates();

    @Query("SELECT i.ward, COUNT(i), SUM(CASE WHEN i.status = 'RESOLVED' THEN 1 ELSE 0 END) FROM Issue i WHERE i.ward IS NOT NULL GROUP BY i.ward")
    List<Object[]> getWardHotspotsAggregates();

    @Query("SELECT i FROM Issue i WHERE i.categoryKey = :category AND i.status NOT IN ('RESOLVED', 'REJECTED') ORDER BY i.reportedAt DESC")
    List<Issue> findSimilarActive(@Param("category") String category);

    @Query(value = "SELECT * FROM issues WHERE (6371 * acos(cos(radians(:lat)) * cos(radians(latitude)) * cos(radians(longitude) - radians(:lng)) + sin(radians(:lat)) * sin(radians(latitude)))) <= :radiusKm ORDER BY reported_at DESC", nativeQuery = true)
    List<Issue> findNearbyWithinRadius(@Param("lat") double lat, @Param("lng") double lng, @Param("radiusKm") double radiusKm);
}
