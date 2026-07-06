package com.employeemanagement.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Map;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {
    private long totalEmployees;
    private long activeEmployees;
    private long inactiveEmployees;
    private long totalDepartments;
    private long todayNewJoiners;
    private long monthlyHiringCount;
    private List<Map<String, Object>> employeesPerDepartment;
    private List<Map<String, Object>> monthlyHiring;
    private List<Map<String, Object>> genderDistribution;
    private List<Map<String, Object>> salaryDistribution;
}
