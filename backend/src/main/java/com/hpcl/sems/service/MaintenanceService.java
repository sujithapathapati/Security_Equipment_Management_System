package com.hpcl.sems.service;

import com.hpcl.sems.dto.MaintenanceRequestDto;
import com.hpcl.sems.entity.Equipment;
import com.hpcl.sems.entity.MaintenanceRequestEntity;
import com.hpcl.sems.entity.Vendor;
import com.hpcl.sems.exception.ResourceNotFoundException;
import com.hpcl.sems.repository.EquipmentRepository;
import com.hpcl.sems.repository.MaintenanceRequestRepository;
import com.hpcl.sems.repository.VendorRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class MaintenanceService {
    private final MaintenanceRequestRepository maintenanceRepository;
    private final EquipmentRepository equipmentRepository;
    private final VendorRepository vendorRepository;
    private final AuditLogService auditLogService;

    public MaintenanceService(
        MaintenanceRequestRepository maintenanceRepository,
        EquipmentRepository equipmentRepository,
        VendorRepository vendorRepository,
        AuditLogService auditLogService
    ) {
        this.maintenanceRepository = maintenanceRepository;
        this.equipmentRepository = equipmentRepository;
        this.vendorRepository = vendorRepository;
        this.auditLogService = auditLogService;
    }

    public List<MaintenanceRequestEntity> list() {
        return maintenanceRepository.findAll();
    }

    @Transactional
    public MaintenanceRequestEntity raise(MaintenanceRequestDto request) {
        Equipment equipment = equipmentRepository.findById(request.equipmentId())
            .orElseThrow(() -> new ResourceNotFoundException("Equipment not found"));
        Vendor vendor = request.vendorId() == null ? null : vendorRepository.findById(request.vendorId())
            .orElseThrow(() -> new ResourceNotFoundException("Vendor not found"));
        equipment.setStatus("Maintenance");
        MaintenanceRequestEntity entity = MaintenanceRequestEntity.builder()
            .requestId("MNT-" + System.currentTimeMillis())
            .equipment(equipment)
            .issueDescription(request.issueDescription())
            .priority(request.priority())
            .raisedDate(request.raisedDate() == null ? LocalDate.now() : request.raisedDate())
            .completionDate(request.completionDate())
            .vendor(vendor)
            .cost(request.cost())
            .status("Pending")
            .remarks(request.remarks())
            .build();
        MaintenanceRequestEntity saved = maintenanceRepository.save(entity);
        auditLogService.record("Raised maintenance request", "Maintenance", saved.getRequestId(), null, request.issueDescription());
        return saved;
    }

    @Transactional
    public MaintenanceRequestEntity setStatus(Long id, String status) {
        MaintenanceRequestEntity entity = maintenanceRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Maintenance request not found"));
        String oldValue = entity.getStatus();
        entity.setStatus(status);
        if ("Completed".equals(status)) {
            entity.setCompletionDate(LocalDate.now());
            entity.getEquipment().setStatus("Available");
        }
        MaintenanceRequestEntity saved = maintenanceRepository.save(entity);
        auditLogService.record("Updated maintenance status", "Maintenance", saved.getRequestId(), oldValue, status);
        return saved;
    }
}
