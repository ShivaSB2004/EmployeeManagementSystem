package com.employeemanagement.serviceImpl;

import com.employeemanagement.dto.EmployeeRequest;
import com.employeemanagement.dto.EmployeeResponse;
import com.employeemanagement.dto.ProfileUpdateRequest;
import com.employeemanagement.entity.Department;
import com.employeemanagement.entity.Employee;
import com.employeemanagement.entity.EmployeeStatus;
import com.employeemanagement.entity.User;
import com.employeemanagement.exception.DuplicateResourceException;
import com.employeemanagement.exception.ResourceNotFoundException;
import com.employeemanagement.mapper.EmployeeMapper;
import com.employeemanagement.repository.DepartmentRepository;
import com.employeemanagement.repository.EmployeeRepository;
import com.employeemanagement.repository.UserRepository;
import com.employeemanagement.service.EmployeeService;
import com.employeemanagement.util.FileUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;
    private final UserRepository userRepository;
    private final EmployeeMapper employeeMapper;
    private final FileUtil fileUtil;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public List<EmployeeResponse> getAllEmployees() {
        return employeeRepository.findAll().stream()
                .map(employeeMapper::toResponse)
                .toList();
    }

    @Override
    public Page<EmployeeResponse> getEmployeesPaginated(String keyword, EmployeeStatus status, Long departmentId, Pageable pageable) {
        return employeeRepository.findWithFilters(keyword, status, departmentId, pageable)
                .map(employeeMapper::toResponse);
    }

    @Override
    public EmployeeResponse getEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
        return employeeMapper.toResponse(employee);
    }

    @Override
    public EmployeeResponse getEmployeeByUserId(Long userId) {
        Employee employee = employeeRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Employee profile not found"));
        return employeeMapper.toResponse(employee);
    }

    @Override
    @Transactional
    public EmployeeResponse createEmployee(EmployeeRequest request, MultipartFile profileImage) {
        validateUniqueFields(request.getEmployeeCode(), request.getEmail(), null);

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + request.getDepartmentId()));

        Employee employee = employeeMapper.toEntity(request, department);

        if (profileImage != null && !profileImage.isEmpty()) {
            try {
                String filename = fileUtil.saveProfileImage(profileImage, uploadDir);
                employee.setProfileImage(filename);
            } catch (IOException e) {
                throw new RuntimeException("Failed to upload profile image", e);
            }
        }

        Employee saved = employeeRepository.save(employee);
        return employeeMapper.toResponse(saved);
    }

    @Override
    @Transactional
    public EmployeeResponse updateEmployee(Long id, EmployeeRequest request, MultipartFile profileImage) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));

        validateUniqueFields(request.getEmployeeCode(), request.getEmail(), id);

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + request.getDepartmentId()));

        employeeMapper.updateEntity(employee, request, department);

        if (profileImage != null && !profileImage.isEmpty()) {
            try {
                if (employee.getProfileImage() != null) {
                    fileUtil.deleteFile(employee.getProfileImage(), uploadDir);
                }
                String filename = fileUtil.saveProfileImage(profileImage, uploadDir);
                employee.setProfileImage(filename);
            } catch (IOException e) {
                throw new RuntimeException("Failed to upload profile image", e);
            }
        }

        Employee updated = employeeRepository.save(employee);
        return employeeMapper.toResponse(updated);
    }

    @Override
    @Transactional
    public void deleteEmployee(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));

        if (employee.getProfileImage() != null) {
            try {
                fileUtil.deleteFile(employee.getProfileImage(), uploadDir);
            } catch (IOException ignored) {
            }
        }

        employeeRepository.delete(employee);
    }

    @Override
    public Page<EmployeeResponse> searchEmployees(String keyword, Pageable pageable) {
        return employeeRepository.searchEmployees(keyword, pageable)
                .map(employeeMapper::toResponse);
    }

    @Override
    public byte[] exportEmployeesToExcel() {
        List<Employee> employees = employeeRepository.findAll();
        List<String[]> rows = new ArrayList<>();

        for (Employee e : employees) {
            rows.add(new String[]{
                    String.valueOf(e.getId()),
                    e.getEmployeeCode(),
                    e.getFirstName(),
                    e.getLastName(),
                    e.getGender() != null ? e.getGender().name() : "",
                    e.getEmail(),
                    e.getPhone(),
                    e.getDateOfBirth() != null ? e.getDateOfBirth().toString() : "",
                    e.getAddress(),
                    e.getCity(),
                    e.getState(),
                    e.getCountry(),
                    e.getPincode(),
                    e.getJoiningDate() != null ? e.getJoiningDate().toString() : "",
                    e.getDesignation(),
                    e.getSalary() != null ? e.getSalary().toString() : "",
                    e.getDepartment() != null ? e.getDepartment().getDepartmentName() : "",
                    e.getStatus() != null ? e.getStatus().name() : ""
            });
        }

        try {
            return fileUtil.exportEmployeesToExcel(rows);
        } catch (IOException e) {
            throw new RuntimeException("Failed to export employees", e);
        }
    }

    @Override
    @Transactional
    public EmployeeResponse toggleStatus(Long id) {
        Employee employee = employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));

        employee.setStatus(employee.getStatus() == EmployeeStatus.ACTIVE
                ? EmployeeStatus.INACTIVE
                : EmployeeStatus.ACTIVE);

        return employeeMapper.toResponse(employeeRepository.save(employee));
    }

    @Override
    public EmployeeResponse getMyProfile(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return employeeRepository.findByUserId(user.getId())
                .map(employeeMapper::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Employee profile not found"));
    }

    @Override
    @Transactional
    public EmployeeResponse updateProfile(String username, ProfileUpdateRequest request, MultipartFile profileImage) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Employee employee = employeeRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Employee profile not found"));

        if (request.getEmail() != null && !request.getEmail().equals(employee.getEmail())) {
            employeeRepository.findByEmail(request.getEmail()).ifPresent(existing -> {
                if (!existing.getId().equals(employee.getId())) {
                    throw new DuplicateResourceException("Email already exists");
                }
            });
        }

        if (request.getFirstName() != null) employee.setFirstName(request.getFirstName());
        if (request.getLastName() != null) employee.setLastName(request.getLastName());
        if (request.getGender() != null) employee.setGender(request.getGender());
        if (request.getEmail() != null) employee.setEmail(request.getEmail());
        if (request.getPhone() != null) employee.setPhone(request.getPhone());
        if (request.getDateOfBirth() != null) employee.setDateOfBirth(request.getDateOfBirth());
        if (request.getAddress() != null) employee.setAddress(request.getAddress());
        if (request.getCity() != null) employee.setCity(request.getCity());
        if (request.getState() != null) employee.setState(request.getState());
        if (request.getCountry() != null) employee.setCountry(request.getCountry());
        if (request.getPincode() != null) employee.setPincode(request.getPincode());

        if (profileImage != null && !profileImage.isEmpty()) {
            try {
                if (employee.getProfileImage() != null) {
                    fileUtil.deleteFile(employee.getProfileImage(), uploadDir);
                }
                String filename = fileUtil.saveProfileImage(profileImage, uploadDir);
                employee.setProfileImage(filename);
            } catch (IOException e) {
                throw new RuntimeException("Failed to upload profile image", e);
            }
        }

        return employeeMapper.toResponse(employeeRepository.save(employee));
    }

    private void validateUniqueFields(String employeeCode, String email, Long excludeId) {
        employeeRepository.findByEmployeeCode(employeeCode).ifPresent(existing -> {
            if (excludeId == null || !existing.getId().equals(excludeId)) {
                throw new DuplicateResourceException("Employee code already exists");
            }
        });

        employeeRepository.findByEmail(email).ifPresent(existing -> {
            if (excludeId == null || !existing.getId().equals(excludeId)) {
                throw new DuplicateResourceException("Email already exists");
            }
        });
    }
}
