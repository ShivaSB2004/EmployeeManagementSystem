package com.employeemanagement.serviceImpl;

import com.employeemanagement.dto.DashboardResponse;
import com.employeemanagement.entity.Employee;
import com.employeemanagement.entity.EmployeeStatus;
import com.employeemanagement.repository.DepartmentRepository;
import com.employeemanagement.repository.EmployeeRepository;
import com.employeemanagement.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    private static final String[] MONTH_NAMES = {
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    };

    @Override
    public DashboardResponse getDashboardStats() {
        LocalDate today = LocalDate.now();
        int year = today.getYear();
        int month = today.getMonthValue();

        long total = employeeRepository.count();
        long active = employeeRepository.countByStatus(EmployeeStatus.ACTIVE);
        long inactive = employeeRepository.countByStatus(EmployeeStatus.INACTIVE);
        long departments = departmentRepository.count();
        long todayJoiners = employeeRepository.countByJoiningDate(today);
        long monthlyHiring = employeeRepository.countByJoiningMonth(year, month);

        List<Map<String, Object>> employeesPerDept = new ArrayList<>();
        for (Object[] row : employeeRepository.countEmployeesByDepartment()) {
            Map<String, Object> item = new HashMap<>();
            item.put("name", row[0] != null ? row[0].toString() : "Unassigned");
            item.put("count", row[1]);
            employeesPerDept.add(item);
        }

        List<Map<String, Object>> monthlyHiringList = new ArrayList<>();
        Map<Integer, Long> monthCounts = new HashMap<>();
        for (Object[] row : employeeRepository.countMonthlyHiring(year)) {
            monthCounts.put((Integer) row[0], (Long) row[1]);
        }
        for (int i = 1; i <= 12; i++) {
            Map<String, Object> item = new HashMap<>();
            item.put("month", MONTH_NAMES[i - 1]);
            item.put("count", monthCounts.getOrDefault(i, 0L));
            monthlyHiringList.add(item);
        }

        List<Map<String, Object>> genderDist = new ArrayList<>();
        for (Object[] row : employeeRepository.countEmployeesByGender()) {
            Map<String, Object> item = new HashMap<>();
            item.put("gender", row[0] != null ? row[0].toString() : "Unknown");
            item.put("count", row[1]);
            genderDist.add(item);
        }

        List<Map<String, Object>> salaryDist = buildSalaryDistribution();

        return DashboardResponse.builder()
                .totalEmployees(total)
                .activeEmployees(active)
                .inactiveEmployees(inactive)
                .totalDepartments(departments)
                .todayNewJoiners(todayJoiners)
                .monthlyHiringCount(monthlyHiring)
                .employeesPerDepartment(employeesPerDept)
                .monthlyHiring(monthlyHiringList)
                .genderDistribution(genderDist)
                .salaryDistribution(salaryDist)
                .build();
    }

    private List<Map<String, Object>> buildSalaryDistribution() {
        List<Employee> employees = employeeRepository.findAll();
        long below30k = 0, between30k50k = 0, between50k80k = 0, above80k = 0;

        for (Employee e : employees) {
            BigDecimal salary = e.getSalary();
            if (salary == null) continue;
            double val = salary.doubleValue();
            if (val < 30000) below30k++;
            else if (val < 50000) between30k50k++;
            else if (val < 80000) between50k80k++;
            else above80k++;
        }

        return List.of(
                Map.of("range", "< 30K", "count", below30k),
                Map.of("range", "30K - 50K", "count", between30k50k),
                Map.of("range", "50K - 80K", "count", between50k80k),
                Map.of("range", "> 80K", "count", above80k)
        );
    }
}
