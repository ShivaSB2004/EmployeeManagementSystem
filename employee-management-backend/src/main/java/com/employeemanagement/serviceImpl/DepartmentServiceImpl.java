package com.employeemanagement.serviceImpl;

import com.employeemanagement.dto.DepartmentRequest;
import com.employeemanagement.dto.DepartmentResponse;
import com.employeemanagement.entity.Department;
import com.employeemanagement.exception.DuplicateResourceException;
import com.employeemanagement.exception.ResourceNotFoundException;
import com.employeemanagement.mapper.DepartmentMapper;
import com.employeemanagement.repository.DepartmentRepository;
import com.employeemanagement.repository.EmployeeRepository;
import com.employeemanagement.service.DepartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;
    private final DepartmentMapper departmentMapper;

    @Override
    public List<DepartmentResponse> getAllDepartments() {
        return departmentRepository.findAll().stream()
                .map(dept -> {
                    long count = employeeRepository.findWithFilters(null, null, dept.getId(), Pageable.unpaged()).getTotalElements();
                    return departmentMapper.toResponse(dept, count);
                })
                .toList();
    }

    @Override
    public Page<DepartmentResponse> getDepartmentsPaginated(Pageable pageable) {
        return departmentRepository.findAll(pageable)
                .map(dept -> {
                    long count = employeeRepository.findWithFilters(null, null, dept.getId(), Pageable.unpaged()).getTotalElements();
                    return departmentMapper.toResponse(dept, count);
                });
    }

    @Override
    public DepartmentResponse getDepartmentById(Long id) {
        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
        long count = employeeRepository.findWithFilters(null, null, id, Pageable.unpaged()).getTotalElements();
        return departmentMapper.toResponse(department, count);
    }

    @Override
    @Transactional
    public DepartmentResponse createDepartment(DepartmentRequest request) {
        if (departmentRepository.existsByDepartmentCode(request.getDepartmentCode())) {
            throw new DuplicateResourceException("Department code already exists");
        }
        if (departmentRepository.existsByDepartmentName(request.getDepartmentName())) {
            throw new DuplicateResourceException("Department name already exists");
        }

        Department department = departmentMapper.toEntity(request);
        Department saved = departmentRepository.save(department);
        return departmentMapper.toResponse(saved, 0);
    }

    @Override
    @Transactional
    public DepartmentResponse updateDepartment(Long id, DepartmentRequest request) {
        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));

        if (!department.getDepartmentCode().equals(request.getDepartmentCode())
                && departmentRepository.existsByDepartmentCode(request.getDepartmentCode())) {
            throw new DuplicateResourceException("Department code already exists");
        }

        departmentMapper.updateEntity(department, request);
        Department updated = departmentRepository.save(department);
        long count = employeeRepository.findWithFilters(null, null, id, Pageable.unpaged()).getTotalElements();
        return departmentMapper.toResponse(updated, count);
    }

    @Override
    @Transactional
    public void deleteDepartment(Long id) {
        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));

        long count = employeeRepository.findWithFilters(null, null, id, Pageable.unpaged()).getTotalElements();
        if (count > 0) {
            throw new DuplicateResourceException("Cannot delete department with assigned employees");
        }

        departmentRepository.delete(department);
    }

    @Override
    public List<DepartmentResponse> searchDepartments(String keyword) {
        return departmentRepository.searchDepartments(keyword).stream()
                .map(dept -> {
                    long count = employeeRepository.findWithFilters(null, null, dept.getId(), Pageable.unpaged()).getTotalElements();
                    return departmentMapper.toResponse(dept, count);
                })
                .toList();
    }
}
