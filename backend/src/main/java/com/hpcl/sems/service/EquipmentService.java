package com.hpcl.sems.service;

import com.hpcl.sems.dto.EquipmentRequest;
import com.hpcl.sems.dto.EquipmentResponse;
import com.hpcl.sems.entity.Department;
import com.hpcl.sems.entity.Equipment;
import com.hpcl.sems.entity.EquipmentCategory;
import com.hpcl.sems.exception.ResourceNotFoundException;
import com.hpcl.sems.repository.DepartmentRepository;
import com.hpcl.sems.repository.EquipmentCategoryRepository;
import com.hpcl.sems.repository.EquipmentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@Service
public class EquipmentService {
    private final EquipmentRepository equipmentRepository;
    private final EquipmentCategoryRepository categoryRepository;
    private final DepartmentRepository departmentRepository;
    private final StorageService storageService;
    private final AuditLogService auditLogService;

    public EquipmentService(
        EquipmentRepository equipmentRepository,
        EquipmentCategoryRepository categoryRepository,
        DepartmentRepository departmentRepository,
        StorageService storageService,
        AuditLogService auditLogService
    ) {
        this.equipmentRepository = equipmentRepository;
        this.categoryRepository = categoryRepository;
        this.departmentRepository = departmentRepository;
        this.storageService = storageService;
        this.auditLogService = auditLogService;
    }

    public Page<EquipmentResponse> search(String keyword, Long categoryId, String status, Long departmentId, LocalDate fromDate, LocalDate toDate, Pageable pageable) {
        return equipmentRepository.search(emptyToNull(keyword), categoryId, emptyToNull(status), departmentId, fromDate, toDate, pageable)
            .map(EquipmentResponse::from);
    }

    public EquipmentResponse get(Long id) {
        return EquipmentResponse.from(findEntity(id));
    }

    @Transactional
    public EquipmentResponse create(EquipmentRequest request) {
        Equipment equipment = new Equipment();
        apply(equipment, request);
        Equipment saved = equipmentRepository.save(equipment);
        auditLogService.record("Created equipment", "Equipment", saved.getEquipmentId(), null, saved.getName());
        return EquipmentResponse.from(saved);
    }

    @Transactional
    public EquipmentResponse update(Long id, EquipmentRequest request) {
        Equipment equipment = findEntity(id);
        String oldValue = equipment.getStatus();
        apply(equipment, request);
        Equipment saved = equipmentRepository.save(equipment);
        auditLogService.record("Updated equipment", "Equipment", saved.getEquipmentId(), oldValue, saved.getStatus());
        return EquipmentResponse.from(saved);
    }

    @Transactional
    public void delete(Long id) {
        Equipment equipment = findEntity(id);
        equipmentRepository.delete(equipment);
        auditLogService.record("Deleted equipment", "Equipment", equipment.getEquipmentId(), equipment.getName(), null);
    }

    @Transactional
    public EquipmentResponse uploadImage(Long id, MultipartFile file) {
        Equipment equipment = findEntity(id);
        equipment.setImagePath(storageService.store(file, "equipment"));
        Equipment saved = equipmentRepository.save(equipment);
        auditLogService.record("Uploaded equipment image", "Equipment", saved.getEquipmentId(), null, saved.getImagePath());
        return EquipmentResponse.from(saved);
    }

    public Equipment findEntity(Long id) {
        return equipmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Equipment not found"));
    }

    private void apply(Equipment equipment, EquipmentRequest request) {
        EquipmentCategory category = categoryRepository.findById(request.categoryId())
            .orElseThrow(() -> new ResourceNotFoundException("Category not found"));
        Department department = request.departmentId() == null ? null : departmentRepository.findById(request.departmentId())
            .orElseThrow(() -> new ResourceNotFoundException("Department not found"));
        equipment.setEquipmentId(request.equipmentId());
        equipment.setName(request.name());
        equipment.setCategory(category);
        equipment.setBrand(request.brand());
        equipment.setSerialNumber(request.serialNumber());
        equipment.setPurchaseDate(request.purchaseDate());
        equipment.setWarrantyExpiry(request.warrantyExpiry());
        equipment.setStatus(request.status());
        equipment.setLocation(request.location());
        equipment.setDepartment(department);
        equipment.setQuantity(request.quantity() == null ? 0 : request.quantity());
        equipment.setMinStockLevel(request.minStockLevel() == null ? category.getMinStockLevel() : request.minStockLevel());
        equipment.setImagePath(request.imagePath());
        equipment.setRemarks(request.remarks());
    }

    private String emptyToNull(String value) {
        return value == null || value.isBlank() ? null : value;
    }
}
