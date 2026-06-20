package com.hpcl.sems.service;

import com.hpcl.sems.entity.AuditLog;
import com.hpcl.sems.repository.AuditLogRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.time.LocalDateTime;

@Service
public class AuditLogService {
    private final AuditLogRepository auditLogRepository;

    public AuditLogService(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    public void record(String action, String entityName, String entityId, String oldValue, String newValue) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String user = authentication == null ? "system" : authentication.getName();
        auditLogRepository.save(AuditLog.builder()
            .userName(user)
            .action(action)
            .entityName(entityName)
            .entityId(entityId)
            .oldValue(oldValue)
            .newValue(newValue)
            .ipAddress(clientIp())
            .timestamp(LocalDateTime.now())
            .build());
    }

    public Page<AuditLog> search(String keyword, Pageable pageable) {
        return auditLogRepository.search(keyword, pageable);
    }

    private String clientIp() {
        if (RequestContextHolder.getRequestAttributes() instanceof ServletRequestAttributes attributes) {
            HttpServletRequest request = attributes.getRequest();
            String forwarded = request.getHeader("X-Forwarded-For");
            if (forwarded != null && !forwarded.isBlank()) {
                return forwarded.split(",")[0].trim();
            }
            return request.getRemoteAddr();
        }
        return "system";
    }
}
