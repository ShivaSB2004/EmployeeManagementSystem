package com.employeemanagement.service;

import com.employeemanagement.dto.DepartmentRequest;
import com.employeemanagement.dto.DepartmentResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

public interface DepartmentService {
    List<DepartmentResponse> getAllDepartments();
    Page<DepartmentResponse> getDepartmentsPaginated(Pageable pageable);
    DepartmentResponse getDepartmentById(Long id);
    DepartmentResponse createDepartment(DepartmentRequest request);
    DepartmentResponse updateDepartment(Long id, DepartmentRequest request);
    void deleteDepartment(Long id);
    List<DepartmentResponse> searchDepartments(String keyword);
}
