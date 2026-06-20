package com.hpcl.sems.service;

import com.hpcl.sems.dto.AssignmentRequest;
import com.hpcl.sems.entity.Equipment;
import com.hpcl.sems.entity.EquipmentAssignment;
import com.hpcl.sems.exception.ResourceNotFoundException;
import com.hpcl.sems.repository.EquipmentAssignmentRepository;
import com.hpcl.sems.repository.EquipmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
public class AssignmentService {
    private final EquipmentAssignmentRepository assignmentRepository;
    private final EquipmentRepository equipmentRepository;
    private final AuditLogService auditLogService;

    public AssignmentService(EquipmentAssignmentRepository assignmentRepository, EquipmentRepository equipmentRepository, AuditLogService auditLogService) {
        this.assignmentRepository = assignmentRepository;
        this.equipmentRepository = equipmentRepository;
        this.auditLogService = auditLogService;
    }

    public java.util.List<EquipmentAssignment> list() {
        return assignmentRepository.findAll();
    }

    @Transactional
    public EquipmentAssignment assign(AssignmentRequest request) {
        Equipment equipment = equipmentRepository.findById(request.equipmentId())
            .orElseThrow(() -> new ResourceNotFoundException("Equipment not found"));
        equipment.setStatus("Assigned");
        EquipmentAssignment assignment = EquipmentAssignment.builder()
            .assignmentId("ASN-" + System.currentTimeMillis())
            .employeeId(request.employeeId())
            .employeeName(request.employeeName())
            .equipment(equipment)
            .issueDate(request.issueDate() == null ? LocalDate.now() : request.issueDate())
            .expectedReturnDate(request.expectedReturnDate())
            .status("Issued")
            .digitalSignature(request.digitalSignature())
            .remarks(request.remarks())
            .build();
        EquipmentAssignment saved = assignmentRepository.save(assignment);
        auditLogService.record("Assigned equipment", "EquipmentAssignment", saved.getAssignmentId(), equipment.getStatus(), saved.getEmployeeName());
        return saved;
    }

    @Transactional
    public EquipmentAssignment returnEquipment(Long id) {
        EquipmentAssignment assignment = assignmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Assignment not found"));
        assignment.setActualReturnDate(LocalDate.now());
        assignment.setStatus("Returned");
        assignment.getEquipment().setStatus("Available");
        EquipmentAssignment saved = assignmentRepository.save(assignment);
        auditLogService.record("Returned equipment", "EquipmentAssignment", saved.getAssignmentId(), "Issued", "Returned");
        return saved;
    }
}
