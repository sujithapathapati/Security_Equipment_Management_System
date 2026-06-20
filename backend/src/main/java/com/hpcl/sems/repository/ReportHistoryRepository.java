package com.hpcl.sems.repository;

import com.hpcl.sems.entity.ReportHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReportHistoryRepository extends JpaRepository<ReportHistory, Long> {
    List<ReportHistory> findTop50ByOrderByGeneratedAtDesc();
}
