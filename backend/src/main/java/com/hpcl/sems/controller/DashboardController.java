package com.hpcl.sems.controller;

import com.hpcl.sems.dto.DashboardStats;
import com.hpcl.sems.service.AuditLogService;
import com.hpcl.sems.service.DashboardService;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {
    private final DashboardService dashboardService;
    private final AuditLogService auditLogService;

    public DashboardController(DashboardService dashboardService, AuditLogService auditLogService) {
        this.dashboardService = dashboardService;
        this.auditLogService = auditLogService;
    }

    @GetMapping("/summary")
    @PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
    public DashboardStats summary() {
        return dashboardService.summary();
    }

    @GetMapping("/activity")
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public Object activity() {
        return auditLogService.search(null, PageRequest.of(0, 10)).getContent();
    }
}
