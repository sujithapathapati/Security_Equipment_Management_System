package com.hpcl.sems.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.time.LocalDate;

public record MaintenanceRequestDto(
    @NotNull Long equipmentId,
    @NotBlank String issueDescription,
    @NotBlank String priority,
    LocalDate raisedDate,
    LocalDate completionDate,
    Long vendorId,
    BigDecimal cost,
    String remarks
) {
}
