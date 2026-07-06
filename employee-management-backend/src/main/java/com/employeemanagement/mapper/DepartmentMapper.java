package com.employeemanagement.mapper;

import com.employeemanagement.dto.DepartmentRequest;
import com.employeemanagement.dto.DepartmentResponse;
import com.employeemanagement.entity.Department;
import org.springframework.stereotype.Component;

@Component
public class DepartmentMapper {

    public DepartmentResponse toResponse(Department department) {
        if (department == null) return null;

        long employeeCount = department.getEmployees() != null ? department.getEmployees().size() : 0;

        return DepartmentResponse.builder()
                .id(department.getId())
                .departmentName(department.getDepartmentName())
                .departmentCode(department.getDepartmentCode())
                .managerName(department.getManagerName())
                .location(department.getLocation())
                .employeeCount(employeeCount)
                .build();
    }

    public DepartmentResponse toResponse(Department department, long employeeCount) {
        if (department == null) return null;

        return DepartmentResponse.builder()
                .id(department.getId())
                .departmentName(department.getDepartmentName())
                .departmentCode(department.getDepartmentCode())
                .managerName(department.getManagerName())
                .location(department.getLocation())
                .employeeCount(employeeCount)
                .build();
    }

    public Department toEntity(DepartmentRequest request) {
        return Department.builder()
                .departmentName(request.getDepartmentName())
                .departmentCode(request.getDepartmentCode())
                .managerName(request.getManagerName())
                .location(request.getLocation())
                .build();
    }

    public void updateEntity(Department department, DepartmentRequest request) {
        department.setDepartmentName(request.getDepartmentName());
        department.setDepartmentCode(request.getDepartmentCode());
        department.setManagerName(request.getManagerName());
        department.setLocation(request.getLocation());
    }
}
