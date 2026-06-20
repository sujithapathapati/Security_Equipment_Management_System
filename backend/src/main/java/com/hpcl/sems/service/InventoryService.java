package com.hpcl.sems.service;

import com.hpcl.sems.dto.StockAdjustmentRequest;
import com.hpcl.sems.entity.Equipment;
import com.hpcl.sems.exception.BadRequestException;
import com.hpcl.sems.exception.ResourceNotFoundException;
import com.hpcl.sems.repository.EquipmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class InventoryService {
    private final EquipmentRepository equipmentRepository;
    private final AuditLogService auditLogService;

    public InventoryService(EquipmentRepository equipmentRepository, AuditLogService auditLogService) {
        this.equipmentRepository = equipmentRepository;
        this.auditLogService = auditLogService;
    }

    public Map<String, Long> summary() {
        var equipment = equipmentRepository.findAll();
        Map<String, Long> values = new LinkedHashMap<>();
        values.put("currentStock", equipment.stream().mapToLong(item -> item.getQuantity() == null ? 0 : item.getQuantity()).sum());
        values.put("availableStock", equipment.stream().filter(item -> "Available".equals(item.getStatus())).mapToLong(item -> item.getQuantity() == null ? 0 : item.getQuantity()).sum());
        values.put("reservedStock", equipment.stream().filter(item -> "Assigned".equals(item.getStatus())).mapToLong(item -> item.getQuantity() == null ? 0 : item.getQuantity()).sum());
        values.put("damagedStock", equipment.stream().filter(item -> "Damaged".equals(item.getStatus())).mapToLong(item -> item.getQuantity() == null ? 0 : item.getQuantity()).sum());
        values.put("lowStockItems", equipment.stream().filter(item -> item.getQuantity() != null && item.getMinStockLevel() != null && item.getQuantity() > 0 && item.getQuantity() < item.getMinStockLevel()).count());
        values.put("outOfStockItems", equipment.stream().filter(item -> item.getQuantity() != null && item.getQuantity() == 0).count());
        return values;
    }

    @Transactional
    public Equipment adjustStock(Long equipmentId, StockAdjustmentRequest request) {
        Equipment equipment = equipmentRepository.findById(equipmentId)
            .orElseThrow(() -> new ResourceNotFoundException("Equipment not found"));
        int oldQuantity = equipment.getQuantity() == null ? 0 : equipment.getQuantity();
        int newQuantity = oldQuantity + request.quantityDelta();
        if (newQuantity < 0) {
            throw new BadRequestException("Stock cannot be negative");
        }
        equipment.setQuantity(newQuantity);
        Equipment saved = equipmentRepository.save(equipment);
        auditLogService.record("Updated stock", "Equipment", saved.getEquipmentId(), String.valueOf(oldQuantity), String.valueOf(newQuantity));
        return saved;
    }
}
