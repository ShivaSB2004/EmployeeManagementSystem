package com.employeemanagement.repository;

import com.employeemanagement.entity.Employee;
import com.employeemanagement.entity.EmployeeStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    Optional<Employee> findByEmployeeCode(String employeeCode);
    Optional<Employee> findByEmail(String email);
    Optional<Employee> findByUserId(Long userId);
    boolean existsByEmployeeCode(String employeeCode);
    boolean existsByEmail(String email);
    long countByStatus(EmployeeStatus status);
    long countByJoiningDate(LocalDate joiningDate);

    @Query("SELECT COUNT(e) FROM Employee e WHERE YEAR(e.joiningDate) = :year AND MONTH(e.joiningDate) = :month")
    long countByJoiningMonth(@Param("year") int year, @Param("month") int month);

    @Query("SELECT e.department.departmentName, COUNT(e) FROM Employee e GROUP BY e.department.departmentName")
    List<Object[]> countEmployeesByDepartment();

    @Query("SELECT e.gender, COUNT(e) FROM Employee e GROUP BY e.gender")
    List<Object[]> countEmployeesByGender();

    @Query("SELECT MONTH(e.joiningDate), COUNT(e) FROM Employee e WHERE YEAR(e.joiningDate) = :year GROUP BY MONTH(e.joiningDate)")
    List<Object[]> countMonthlyHiring(@Param("year") int year);

    @Query("SELECT e FROM Employee e WHERE " +
           "LOWER(CONCAT(e.firstName, ' ', e.lastName)) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.employeeCode) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.email) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.phone) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.designation) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.department.departmentName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Employee> searchEmployees(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT e FROM Employee e WHERE " +
           "(:keyword IS NULL OR :keyword = '' OR " +
           "LOWER(CONCAT(e.firstName, ' ', e.lastName)) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.employeeCode) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.email) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.phone) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.designation) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.department.departmentName) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "(:status IS NULL OR e.status = :status) AND " +
           "(:departmentId IS NULL OR e.department.id = :departmentId)")
    Page<Employee> findWithFilters(
            @Param("keyword") String keyword,
            @Param("status") EmployeeStatus status,
            @Param("departmentId") Long departmentId,
            Pageable pageable);
}
