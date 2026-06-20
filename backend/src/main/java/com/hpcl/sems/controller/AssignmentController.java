package com.hpcl.sems.controller;

import com.hpcl.sems.dto.AssignmentRequest;
import com.hpcl.sems.entity.EquipmentAssignment;
import com.hpcl.sems.service.AssignmentService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/assignments")
@PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
public class AssignmentController {
    private final AssignmentService assignmentService;

    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @GetMapping
    public List<EquipmentAssignment> list() {
        return assignmentService.list();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public EquipmentAssignment assign(@Valid @RequestBody AssignmentRequest request) {
        return assignmentService.assign(request);
    }

    @PutMapping("/{id}/return")
    @PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER')")
    public EquipmentAssignment returnEquipment(@PathVariable Long id) {
        return assignmentService.returnEquipment(id);
    }
}
