package com.hpcl.sems.repository;

import com.hpcl.sems.entity.MaintenanceRequestEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MaintenanceRequestRepository extends JpaRepository<MaintenanceRequestEntity, Long> {
    List<MaintenanceRequestEntity> findByEquipmentIdOrderByRaisedDateDesc(Long equipmentId);

    long countByStatus(String status);
}
