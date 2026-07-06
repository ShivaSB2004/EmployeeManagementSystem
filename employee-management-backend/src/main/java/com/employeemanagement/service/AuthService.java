package com.employeemanagement.service;

import com.employeemanagement.dto.AuthResponse;
import com.employeemanagement.dto.ChangePasswordRequest;
import com.employeemanagement.dto.LoginRequest;
import com.employeemanagement.dto.RegisterRequest;

public interface AuthService {
    AuthResponse login(LoginRequest request);
    AuthResponse register(RegisterRequest request);
    void changePassword(String username, ChangePasswordRequest request);
    void logout();
}
