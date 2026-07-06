-- Sample Data for Employee Management System
USE employee_management;

-- Departments
INSERT INTO departments (department_name, department_code, manager_name, location) VALUES
('Human Resources', 'HR', 'Sarah Johnson', 'Building A, Floor 2'),
('Engineering', 'ENG', 'Michael Chen', 'Building B, Floor 3'),
('Finance', 'FIN', 'Emily Davis', 'Building A, Floor 1'),
('Marketing', 'MKT', 'James Wilson', 'Building C, Floor 1'),
('Operations', 'OPS', 'Lisa Anderson', 'Building B, Floor 1');

-- Users (passwords are BCrypt encoded 'admin123' and 'employee123')
INSERT INTO users (username, password, role) VALUES
('admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'ADMIN'),
('john.doe', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'EMPLOYEE'),
('jane.smith', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'EMPLOYEE'),
('robert.brown', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'EMPLOYEE'),
('alice.johnson', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iKTVKIUi', 'EMPLOYEE');

-- Employees
INSERT INTO employees (employee_code, first_name, last_name, gender, email, phone, date_of_birth, address, city, state, country, pincode, joining_date, designation, salary, department_id, status, user_id) VALUES
('EMP001', 'John', 'Doe', 'MALE', 'john.doe@company.com', '9876543210', '1990-05-15', '123 Main Street', 'New York', 'NY', 'USA', '10001', '2023-01-15', 'Software Engineer', 75000.00, 2, 'ACTIVE', 2),
('EMP002', 'Jane', 'Smith', 'FEMALE', 'jane.smith@company.com', '9876543211', '1988-08-22', '456 Oak Avenue', 'Los Angeles', 'CA', 'USA', '90001', '2023-03-20', 'HR Manager', 65000.00, 1, 'ACTIVE', 3),
('EMP003', 'Robert', 'Brown', 'MALE', 'robert.brown@company.com', '9876543212', '1992-11-10', '789 Pine Road', 'Chicago', 'IL', 'USA', '60601', '2023-06-01', 'Financial Analyst', 70000.00, 3, 'ACTIVE', 4),
('EMP004', 'Alice', 'Johnson', 'FEMALE', 'alice.johnson@company.com', '9876543213', '1995-02-28', '321 Elm Street', 'Houston', 'TX', 'USA', '77001', '2024-01-10', 'Marketing Specialist', 55000.00, 4, 'ACTIVE', 5),
('EMP005', 'David', 'Wilson', 'MALE', 'david.wilson@company.com', '9876543214', '1987-07-04', '654 Maple Drive', 'Phoenix', 'AZ', 'USA', '85001', '2024-02-15', 'DevOps Engineer', 85000.00, 2, 'ACTIVE', NULL),
('EMP006', 'Emily', 'Davis', 'FEMALE', 'emily.davis@company.com', '9876543215', '1993-12-18', '987 Cedar Lane', 'Philadelphia', 'PA', 'USA', '19101', '2024-03-01', 'Operations Manager', 72000.00, 5, 'ACTIVE', NULL),
('EMP007', 'Michael', 'Taylor', 'MALE', 'michael.taylor@company.com', '9876543216', '1991-04-25', '147 Birch Court', 'San Antonio', 'TX', 'USA', '78201', '2024-04-10', 'Senior Developer', 95000.00, 2, 'ACTIVE', NULL),
('EMP008', 'Sarah', 'Martinez', 'FEMALE', 'sarah.martinez@company.com', '9876543217', '1989-09-30', '258 Willow Way', 'San Diego', 'CA', 'USA', '92101', '2024-05-20', 'Accountant', 60000.00, 3, 'INACTIVE', NULL);
