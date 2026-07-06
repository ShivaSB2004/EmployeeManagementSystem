package com.employeemanagement.controller;

import com.employeemanagement.dto.ApiResponse;
import com.employeemanagement.dto.EmployeeRequest;
import com.employeemanagement.dto.EmployeeResponse;
import com.employeemanagement.entity.EmployeeStatus;
import com.employeemanagement.service.EmployeeService;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import jakarta.validation.ConstraintViolationException;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.isNull;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class EmployeeControllerTest {

    @Mock
    private EmployeeService employeeService;

    private EmployeeController controller;

    @BeforeEach
    void setUp() {
        ObjectMapper objectMapper = new ObjectMapper().registerModule(new JavaTimeModule());
        Validator validator = Validation.buildDefaultValidatorFactory().getValidator();
        controller = new EmployeeController(employeeService, objectMapper, validator);
    }

    @Test
    void createEmployeeRejectsInvalidMultipartJson() {
        String invalidEmployeeJson = """
                {
                  "employeeCode": "",
                  "email": "not-an-email",
                  "salary": -1
                }
                """;

        assertThrows(ConstraintViolationException.class,
                () -> controller.createEmployee(invalidEmployeeJson, null));
        verifyNoInteractions(employeeService);
    }

    @Test
    void createEmployeePassesValidatedRequestToService() throws Exception {
        String employeeJson = """
                {
                  "employeeCode": "EMP001",
                  "firstName": "John",
                  "lastName": "Doe",
                  "email": "john.doe@example.com",
                  "designation": "Developer",
                  "salary": 50000,
                  "departmentId": 1,
                  "status": "ACTIVE"
                }
                """;
        EmployeeResponse createdEmployee = EmployeeResponse.builder()
                .id(10L)
                .employeeCode("EMP001")
                .firstName("John")
                .lastName("Doe")
                .email("john.doe@example.com")
                .status(EmployeeStatus.ACTIVE)
                .build();
        when(employeeService.createEmployee(org.mockito.ArgumentMatchers.any(EmployeeRequest.class), isNull()))
                .thenReturn(createdEmployee);

        ResponseEntity<ApiResponse<EmployeeResponse>> response = controller.createEmployee(employeeJson, null);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertEquals(createdEmployee, response.getBody().getData());

        ArgumentCaptor<EmployeeRequest> requestCaptor = ArgumentCaptor.forClass(EmployeeRequest.class);
        verify(employeeService).createEmployee(requestCaptor.capture(), isNull());
        EmployeeRequest request = requestCaptor.getValue();
        assertEquals("EMP001", request.getEmployeeCode());
        assertEquals(new BigDecimal("50000"), request.getSalary());
        assertEquals(1L, request.getDepartmentId());
    }
}
