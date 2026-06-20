package com.hpcl.sems.service;

import com.hpcl.sems.dto.DamageReportRequest;
import com.hpcl.sems.entity.DamageReport;
import com.hpcl.sems.entity.Equipment;
import com.hpcl.sems.exception.ResourceNotFoundException;
import com.hpcl.sems.repository.DamageReportRepository;
import com.hpcl.sems.repository.EquipmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class DamageReportService {
    private final DamageReportRepository damageReportRepository;
    private final EquipmentRepository equipmentRepository;
    private final StorageService storageService;
    private final AuditLogService auditLogService;

    public DamageReportService(
        DamageReportRepository damageReportRepository,
        EquipmentRepository equipmentRepository,
        StorageService storageService,
        AuditLogService auditLogService
    ) {
        this.damageReportRepository = damageReportRepository;
        this.equipmentRepository = equipmentRepository;
        this.storageService = storageService;
        this.auditLogService = auditLogService;
    }

    public List<DamageReport> list() {
        return damageReportRepository.findAll();
    }

    @Transactional
    public DamageReport create(DamageReportRequest request) {
        Equipment equipment = equipmentRepository.findById(request.equipmentId())
            .orElseThrow(() -> new ResourceNotFoundException("Equipment not found"));
        equipment.setStatus("Damaged");
        DamageReport report = DamageReport.builder()
            .reportId("DMG-" + System.currentTimeMillis())
            .equipment(equipment)
            .reportedBy(request.reportedBy())
            .damageDescription(request.damageDescription())
            .imagePath(request.imagePath())
            .severity(request.severity())
            .status("Open")
            .resolutionNotes(request.resolutionNotes())
            .reportedAt(LocalDateTime.now())
            .build();
        DamageReport saved = damageReportRepository.save(report);
        auditLogService.record("Reported damage", "DamageReport", saved.getReportId(), null, request.damageDescription());
        return saved;
    }

    @Transactional
    public DamageReport uploadImage(Long id, MultipartFile file) {
        DamageReport report = damageReportRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Damage report not found"));
        report.setImagePath(storageService.store(file, "damage"));
        return damageReportRepository.save(report);
    }

    @Transactional
    public DamageReport resolve(Long id, String notes) {
        DamageReport report = damageReportRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Damage report not found"));
        report.setStatus("Resolved");
        report.setResolutionNotes(notes);
        DamageReport saved = damageReportRepository.save(report);
        auditLogService.record("Resolved damage report", "DamageReport", saved.getReportId(), "Open", "Resolved");
        return saved;
    }
}
