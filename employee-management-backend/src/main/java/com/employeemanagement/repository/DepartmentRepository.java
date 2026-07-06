package com.employeemanagement.repository;

import com.employeemanagement.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DepartmentRepository extends JpaRepository<Department, Long> {
    Optional<Department> findByDepartmentCode(String departmentCode);
    boolean existsByDepartmentCode(String departmentCode);
    boolean existsByDepartmentName(String departmentName);

    @Query("SELECT d FROM Department d WHERE " +
           "LOWER(d.departmentName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(d.departmentCode) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(d.managerName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(d.location) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Department> searchDepartments(String keyword);
}
