package com.hpcl.sems.dto;

import java.util.Map;

public record DashboardStats(
    long totalEquipment,
    long availableEquipment,
    long assignedEquipment,
    long underMaintenance,
    long damagedEquipment,
    long expiringEquipment,
    Map<String, Long> statusDistribution,
    Map<String, Long> categoryDistribution
) {
}
