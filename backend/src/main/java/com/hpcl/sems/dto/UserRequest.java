package com.hpcl.sems.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.Set;

public record UserRequest(
    @NotBlank String employeeId,
    @NotBlank String fullName,
    @Email @NotBlank String email,
    String password,
    String phone,
    String designation,
    Long departmentId,
    @NotEmpty Set<String> roles
) {
}
