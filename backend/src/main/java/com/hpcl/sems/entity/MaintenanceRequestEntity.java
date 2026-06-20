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

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
    name = "maintenance_requests",
    indexes = {
        @Index(name = "idx_maintenance_status", columnList = "status"),
        @Index(name = "idx_maintenance_priority", columnList = "priority"),
        @Index(name = "idx_maintenance_equipment", columnList = "equipment_id")
    }
)
public class MaintenanceRequestEntity extends BaseAuditable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 60)
    private String requestId;

    @ManyToOne
    @JoinColumn(name = "equipment_id", nullable = false)
    private Equipment equipment;

    @Column(nullable = false, length = 1000)
    private String issueDescription;

    @Column(nullable = false, length = 30)
    private String priority;

    private LocalDate raisedDate;

    private LocalDate completionDate;

    @ManyToOne
    @JoinColumn(name = "vendor_id")
    private Vendor vendor;

    private BigDecimal cost;

    @Column(nullable = false, length = 40)
    private String status;

    @Column(length = 500)
    private String remarks;
}
