package com.hpcl.sems.controller;

import com.hpcl.sems.dto.ApiMessage;
import com.hpcl.sems.dto.EquipmentRequest;
import com.hpcl.sems.dto.EquipmentResponse;
import com.hpcl.sems.repository.DamageReportRepository;
import com.hpcl.sems.repository.EquipmentAssignmentRepository;
import com.hpcl.sems.repository.MaintenanceRequestRepository;
import com.hpcl.sems.service.EquipmentService;
import com.hpcl.sems.service.QrCodeService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/equipment")
public class EquipmentController {
    private final EquipmentService equipmentService;
    private final QrCodeService qrCodeService;
    private final EquipmentAssignmentRepository assignmentRepository;
    private final MaintenanceRequestRepository maintenanceRepository;
    private final DamageReportRepository damageReportRepository;

    public EquipmentController(
        EquipmentService equipmentService,
        QrCodeService qrCodeService,
        EquipmentAssignmentRepository assignmentRepository,
        MaintenanceRequestRepository maintenanceRepository,
        DamageReportRepository damageReportRepository
    ) {
        this.equipmentService = equipmentService;
        this.qrCodeService = qrCodeService;
        this.assignmentRepository = assignmentRepository;
        this.maintenanceRepository = maintenanceRepository;
        this.damageReportRepository = damageReportRepository;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
    public Page<EquipmentResponse> search(
        @RequestParam(required = false) String keyword,
        @RequestParam(required = false) Long categoryId,
        @RequestParam(required = false) String status,
        @RequestParam(required = false) Long departmentId,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
        @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate,
        Pageable pageable
    ) {
        return equipmentService.search(keyword, categoryId, status, departmentId, fromDate, toDate, pageable);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
    public EquipmentResponse get(@PathVariable Long id) {
        return equipmentService.get(id);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public EquipmentResponse create(@Valid @RequestBody EquipmentRequest request) {
        return equipmentService.create(request);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public EquipmentResponse update(@PathVariable Long id, @Valid @RequestBody EquipmentRequest request) {
        return equipmentService.update(id, request);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ApiMessage delete(@PathVariable Long id) {
        equipmentService.delete(id);
        return new ApiMessage("Equipment deleted");
    }

    @PostMapping("/{id}/image")
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public EquipmentResponse uploadImage(@PathVariable Long id, @RequestParam MultipartFile file) {
        return equipmentService.uploadImage(id, file);
    }

    @GetMapping(value = "/{id}/qr", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> qr(@PathVariable Long id) {
        EquipmentResponse equipment = equipmentService.get(id);
        return ResponseEntity.ok(qrCodeService.equipmentQr(equipment.equipmentId()));
    }

    @GetMapping("/{id}/history")
    @PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
    public Map<String, Object> history(@PathVariable Long id) {
        return Map.of(
            "assignments", assignmentRepository.findByEquipmentIdOrderByIssueDateDesc(id),
            "maintenance", maintenanceRepository.findByEquipmentIdOrderByRaisedDateDesc(id),
            "damages", damageReportRepository.findByEquipmentIdOrderByReportedAtDesc(id)
        );
    }
}
