package com.hpcl.sems.repository;

import com.hpcl.sems.entity.AuditLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {
    @Query("""
        select a
        from AuditLog a
        where (:keyword is null or lower(concat(a.userName, ' ', a.action, ' ', coalesce(a.ipAddress, ''))) like lower(concat('%', :keyword, '%')))
        order by a.timestamp desc
    """)
    Page<AuditLog> search(@Param("keyword") String keyword, Pageable pageable);
}
