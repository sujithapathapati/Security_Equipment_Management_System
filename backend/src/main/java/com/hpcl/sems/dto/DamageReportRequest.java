package com.hpcl.sems.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record DamageReportRequest(
    @NotNull Long equipmentId,
    @NotBlank String reportedBy,
    @NotBlank String damageDescription,
    String imagePath,
    @NotBlank String severity,
    String resolutionNotes
) {
}
