package com.hpcl.sems.controller;

import com.hpcl.sems.dto.StockAdjustmentRequest;
import com.hpcl.sems.entity.Equipment;
import com.hpcl.sems.service.InventoryService;
import jakarta.validation.Valid;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/inventory")
@PreAuthorize("hasAnyRole('ADMIN','SECURITY_OFFICER','STORE_MANAGER')")
public class InventoryController {
    private final InventoryService inventoryService;

    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @GetMapping("/summary")
    public Map<String, Long> summary() {
        return inventoryService.summary();
    }

    @PutMapping("/{equipmentId}/stock")
    @PreAuthorize("hasAnyRole('ADMIN','STORE_MANAGER')")
    public Equipment adjustStock(@PathVariable Long equipmentId, @Valid @RequestBody StockAdjustmentRequest request) {
        return inventoryService.adjustStock(equipmentId, request);
    }
}
