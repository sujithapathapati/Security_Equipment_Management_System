package com.hpcl.sems.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record AssignmentRequest(
    @NotBlank String employeeId,
    @NotBlank String employeeName,
    @NotNull Long equipmentId,
    LocalDate issueDate,
    LocalDate expectedReturnDate,
    String digitalSignature,
    String remarks
) {
}
