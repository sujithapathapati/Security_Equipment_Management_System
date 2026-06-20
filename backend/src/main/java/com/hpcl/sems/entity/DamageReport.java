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

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(
    name = "damage_reports",
    indexes = {
        @Index(name = "idx_damage_status", columnList = "status"),
        @Index(name = "idx_damage_severity", columnList = "severity"),
        @Index(name = "idx_damage_equipment", columnList = "equipment_id")
    }
)
public class DamageReport extends BaseAuditable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 60)
    private String reportId;

    @ManyToOne
    @JoinColumn(name = "equipment_id", nullable = false)
    private Equipment equipment;

    @Column(nullable = false, length = 140)
    private String reportedBy;

    @Column(nullable = false, length = 1000)
    private String damageDescription;

    private String imagePath;

    @Column(nullable = false, length = 30)
    private String severity;

    @Column(nullable = false, length = 40)
    private String status;

    @Column(length = 600)
    private String resolutionNotes;

    private LocalDateTime reportedAt;
}
