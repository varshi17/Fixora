package com.fixora.worker.repository;

import com.fixora.worker.entity.Worker;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface WorkerRepository extends JpaRepository<Worker, UUID> {
    Optional<Worker> findByEmployeeCode(String employeeCode);
    Optional<Worker> findByUserId(UUID userId);
    List<Worker> findByDeptCodeIgnoreCase(String deptCode);
    List<Worker> findByDepartmentId(UUID departmentId);
}
