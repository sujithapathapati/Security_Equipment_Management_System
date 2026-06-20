package com.hpcl.sems.controller;

import com.hpcl.sems.dto.ApiMessage;
import com.hpcl.sems.dto.DamageReportRequest;
import com.hpcl.sems.entity.DamageReport;
import com.hpcl.sems.service.DamageReportService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/damage-reports")
@PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
public class DamageReportController {
    private final DamageReportService damageReportService;

    public DamageReportController(DamageReportService damageReportService) {
        this.damageReportService = damageReportService;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public List<DamageReport> list() {
        return damageReportService.list();
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER')")
    public DamageReport create(@Valid @RequestBody DamageReportRequest request) {
        return damageReportService.create(request);
    }

    @PostMapping("/{id}/image")
    @PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER')")
    public DamageReport uploadImage(@PathVariable Long id, @RequestParam MultipartFile file) {
        return damageReportService.uploadImage(id, file);
    }

    @PutMapping("/{id}/resolve")
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public DamageReport resolve(@PathVariable Long id, @RequestBody(required = false) ApiMessage notes) {
        return damageReportService.resolve(id, notes == null ? "Resolved" : notes.message());
    }
}
