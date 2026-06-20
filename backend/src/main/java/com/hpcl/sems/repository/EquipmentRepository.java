package com.hpcl.sems.repository;

import com.hpcl.sems.entity.Equipment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.Optional;

public interface EquipmentRepository extends JpaRepository<Equipment, Long> {
    Optional<Equipment> findByEquipmentId(String equipmentId);

    long countByStatus(String status);

    @Query("""
        select coalesce(sum(e.quantity), 0)
        from Equipment e
        where e.status = :status
    """)
    long sumQuantityByStatus(@Param("status") String status);

    @Query("""
        select e
        from Equipment e
        where (:keyword is null or lower(concat(e.equipmentId, ' ', e.name, ' ', coalesce(e.brand, ''), ' ', coalesce(e.serialNumber, ''))) like lower(concat('%', :keyword, '%')))
          and (:categoryId is null or e.category.id = :categoryId)
          and (:status is null or e.status = :status)
          and (:departmentId is null or e.department.id = :departmentId)
          and (:fromDate is null or e.purchaseDate >= :fromDate)
          and (:toDate is null or e.purchaseDate <= :toDate)
    """)
    Page<Equipment> search(
        @Param("keyword") String keyword,
        @Param("categoryId") Long categoryId,
        @Param("status") String status,
        @Param("departmentId") Long departmentId,
        @Param("fromDate") LocalDate fromDate,
        @Param("toDate") LocalDate toDate,
        Pageable pageable
    );
}
