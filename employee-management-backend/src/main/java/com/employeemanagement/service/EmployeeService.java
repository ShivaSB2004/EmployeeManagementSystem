package com.employeemanagement.service;

import com.employeemanagement.dto.DashboardResponse;
import com.employeemanagement.dto.EmployeeRequest;
import com.employeemanagement.dto.EmployeeResponse;
import com.employeemanagement.dto.ProfileUpdateRequest;
import com.employeemanagement.entity.EmployeeStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface EmployeeService {
    List<EmployeeResponse> getAllEmployees();
    Page<EmployeeResponse> getEmployeesPaginated(String keyword, EmployeeStatus status, Long departmentId, Pageable pageable);
    EmployeeResponse getEmployeeById(Long id);
    EmployeeResponse getEmployeeByUserId(Long userId);
    EmployeeResponse createEmployee(EmployeeRequest request, MultipartFile profileImage);
    EmployeeResponse updateEmployee(Long id, EmployeeRequest request, MultipartFile profileImage);
    void deleteEmployee(Long id);
    Page<EmployeeResponse> searchEmployees(String keyword, Pageable pageable);
    byte[] exportEmployeesToExcel();
    EmployeeResponse toggleStatus(Long id);
    EmployeeResponse updateProfile(String username, ProfileUpdateRequest request, MultipartFile profileImage);
    EmployeeResponse getMyProfile(String username);
}
