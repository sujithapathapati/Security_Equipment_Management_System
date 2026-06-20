package com.hpcl.sems.controller;

import com.hpcl.sems.dto.MaintenanceRequestDto;
import com.hpcl.sems.entity.MaintenanceRequestEntity;
import com.hpcl.sems.service.MaintenanceService;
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
@RequestMapping("/maintenance")
@PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
public class MaintenanceController {
    private final MaintenanceService maintenanceService;

    public MaintenanceController(MaintenanceService maintenanceService) {
        this.maintenanceService = maintenanceService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public List<MaintenanceRequestEntity> list() {
        return maintenanceService.list();
    }

    @PostMapping
    public MaintenanceRequestEntity raise(@Valid @RequestBody MaintenanceRequestDto request) {
        return maintenanceService.raise(request);
    }

    @PutMapping("/{id}/approve")
    @PreAuthorize("hasRole('ADMIN')")
    public MaintenanceRequestEntity approve(@PathVariable Long id) {
        return maintenanceService.setStatus(id, "Approved");
    }

    @PutMapping("/{id}/reject")
    @PreAuthorize("hasRole('ADMIN')")
    public MaintenanceRequestEntity reject(@PathVariable Long id) {
        return maintenanceService.setStatus(id, "Rejected");
    }

    @PutMapping("/{id}/complete")
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public MaintenanceRequestEntity complete(@PathVariable Long id) {
        return maintenanceService.setStatus(id, "Completed");
    }
}
