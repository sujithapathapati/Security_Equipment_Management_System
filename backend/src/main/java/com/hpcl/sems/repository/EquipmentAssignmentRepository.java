package com.hpcl.sems.repository;

import com.hpcl.sems.entity.EquipmentAssignment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface EquipmentAssignmentRepository extends JpaRepository<EquipmentAssignment, Long> {
    List<EquipmentAssignment> findByEquipmentIdOrderByIssueDateDesc(Long equipmentId);

    long countByStatus(String status);
}
