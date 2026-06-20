package com.hpcl.sems.repository;

import com.hpcl.sems.entity.DamageReport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DamageReportRepository extends JpaRepository<DamageReport, Long> {
    List<DamageReport> findByEquipmentIdOrderByReportedAtDesc(Long equipmentId);

    long countByStatus(String status);
}
