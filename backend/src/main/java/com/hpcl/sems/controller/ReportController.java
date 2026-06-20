package com.hpcl.sems.controller;

import com.hpcl.sems.entity.ReportHistory;
import com.hpcl.sems.service.ReportExportService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/reports")
@PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
public class ReportController {
    private final ReportExportService reportExportService;

    public ReportController(ReportExportService reportExportService) {
        this.reportExportService = reportExportService;
    }

    @GetMapping("/export/{type}")
    public ResponseEntity<byte[]> export(@PathVariable String type, @RequestParam(defaultValue = "pdf") String format) {
        return reportExportService.export(type, format);
    }

    @GetMapping("/history")
    @PreAuthorize("hasRole('ADMIN')")
    public List<ReportHistory> history() {
        return reportExportService.history();
    }
}
