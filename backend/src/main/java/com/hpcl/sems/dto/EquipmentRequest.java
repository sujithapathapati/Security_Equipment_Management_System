package com.hpcl.sems.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record EquipmentRequest(
    @NotBlank String equipmentId,
    @NotBlank String name,
    @NotNull Long categoryId,
    String brand,
    String serialNumber,
    LocalDate purchaseDate,
    LocalDate warrantyExpiry,
    @NotBlank String status,
    String location,
    Long departmentId,
    @Min(0) Integer quantity,
    @Min(0) Integer minStockLevel,
    String imagePath,
    String remarks
) {
}
