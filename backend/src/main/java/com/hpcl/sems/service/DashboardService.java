package com.hpcl.sems.service;

import com.hpcl.sems.dto.DashboardStats;
import com.hpcl.sems.entity.Equipment;
import com.hpcl.sems.repository.EquipmentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {
    private final EquipmentRepository equipmentRepository;

    public DashboardService(EquipmentRepository equipmentRepository) {
        this.equipmentRepository = equipmentRepository;
    }

    public DashboardStats summary() {
        var equipment = equipmentRepository.findAll();
        long total = equipment.stream().mapToLong(item -> safeQuantity(item.getQuantity())).sum();
        Map<String, Long> statusDistribution = equipment.stream()
            .collect(Collectors.groupingBy(Equipment::getStatus, LinkedHashMap::new, Collectors.summingLong(item -> safeQuantity(item.getQuantity()))));
        Map<String, Long> categoryDistribution = equipment.stream()
            .filter(item -> item.getCategory() != null)
            .collect(Collectors.groupingBy(item -> item.getCategory().getName(), LinkedHashMap::new, Collectors.summingLong(item -> safeQuantity(item.getQuantity()))));
        LocalDate threshold = LocalDate.now().plusDays(30);
        long expiring = equipment.stream()
            .filter(item -> item.getWarrantyExpiry() != null && !item.getWarrantyExpiry().isAfter(threshold))
            .count();
        return new DashboardStats(
            total,
            statusDistribution.getOrDefault("Available", 0L),
            statusDistribution.getOrDefault("Assigned", 0L),
            statusDistribution.getOrDefault("Maintenance", 0L),
            statusDistribution.getOrDefault("Damaged", 0L),
            expiring,
            statusDistribution,
            categoryDistribution
        );
    }

    private long safeQuantity(Integer quantity) {
        return quantity == null ? 0 : quantity;
    }
}
