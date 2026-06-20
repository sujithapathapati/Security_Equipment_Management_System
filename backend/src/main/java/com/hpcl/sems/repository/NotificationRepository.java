package com.hpcl.sems.repository;

import com.hpcl.sems.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUserEmailOrUserIsNullOrderByCreatedAtDesc(String email);
}
