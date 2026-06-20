package com.hpcl.sems.dto;

import com.hpcl.sems.entity.Equipment;

import java.time.LocalDate;

public record EquipmentResponse(
    Long id,
    String equipmentId,
    String name,
    Long categoryId,
    String category,
    String brand,
    String serialNumber,
    LocalDate purchaseDate,
    LocalDate warrantyExpiry,
    String status,
    String location,
    Long departmentId,
    String department,
    Integer quantity,
    Integer minStockLevel,
    String imagePath,
    String remarks
) {
    public static EquipmentResponse from(Equipment equipment) {
        return new EquipmentResponse(
            equipment.getId(),
            equipment.getEquipmentId(),
            equipment.getName(),
            equipment.getCategory() == null ? null : equipment.getCategory().getId(),
            equipment.getCategory() == null ? null : equipment.getCategory().getName(),
            equipment.getBrand(),
            equipment.getSerialNumber(),
            equipment.getPurchaseDate(),
            equipment.getWarrantyExpiry(),
            equipment.getStatus(),
            equipment.getLocation(),
            equipment.getDepartment() == null ? null : equipment.getDepartment().getId(),
            equipment.getDepartment() == null ? null : equipment.getDepartment().getName(),
            equipment.getQuantity(),
            equipment.getMinStockLevel(),
            equipment.getImagePath(),
            equipment.getRemarks()
        );
    }
}
