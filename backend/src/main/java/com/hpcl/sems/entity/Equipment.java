package com.hpcl.sems.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
    name = "equipment",
    indexes = {
        @Index(name = "idx_equipment_code", columnList = "equipment_code"),
        @Index(name = "idx_equipment_status", columnList = "status"),
        @Index(name = "idx_equipment_category", columnList = "category_id"),
        @Index(name = "idx_equipment_department", columnList = "department_id")
    }
)
public class Equipment extends BaseAuditable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "equipment_code", nullable = false, unique = true, length = 60)
    private String equipmentId;

    @Column(nullable = false, length = 160)
    private String name;

    @ManyToOne
    @JoinColumn(name = "category_id", nullable = false)
    private EquipmentCategory category;

    @Column(length = 120)
    private String brand;

    @Column(unique = true, length = 120)
    private String serialNumber;

    private LocalDate purchaseDate;

    private LocalDate warrantyExpiry;

    @Column(nullable = false, length = 40)
    private String status;

    @Column(length = 140)
    private String location;

    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;

    @Column(nullable = false)
    private Integer quantity;

    private Integer minStockLevel;

    private String imagePath;

    @Column(length = 500)
    private String remarks;
}
