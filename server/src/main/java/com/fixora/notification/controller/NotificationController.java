package com.fixora.notification.controller;

import com.fixora.notification.entity.Notification;
import com.fixora.notification.repository.NotificationRepository;
import com.fixora.security.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/notifications")
@RequiredArgsConstructor
@Tag(name = "Notifications", description = "Endpoints for managing persistent, user-scoped notifications and alerts")
public class NotificationController {

    private final NotificationRepository notificationRepository;

    @GetMapping
    @Operation(summary = "Get all notifications for authenticated user")
    public ResponseEntity<List<Notification>> getNotifications() {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        return ResponseEntity.ok(notificationRepository.findByRecipientIdOrderByCreatedAtDesc(currentUserId));
    }

    @GetMapping("/unread-count")
    @Operation(summary = "Get count of unread notifications for current user")
    public ResponseEntity<Map<String, Long>> getUnreadCount() {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        long unread = notificationRepository.countByRecipientIdAndIsReadFalse(currentUserId);
        return ResponseEntity.ok(Map.of("unreadCount", unread));
    }

    @PatchMapping("/{id}/read")
    @Operation(summary = "Mark single notification as read")
    public ResponseEntity<List<Notification>> markAsRead(@PathVariable String id) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        try {
            notificationRepository.findById(UUID.fromString(id)).ifPresent(n -> {
                if (n.getRecipient().getId().equals(currentUserId)) {
                    n.setIsRead(true);
                    notificationRepository.save(n);
                }
            });
        } catch (Exception ignored) {}
        return ResponseEntity.ok(notificationRepository.findByRecipientIdOrderByCreatedAtDesc(currentUserId));
    }

    @PatchMapping("/read-all")
    @Transactional
    @Operation(summary = "Mark all notifications as read for current user")
    public ResponseEntity<List<Notification>> markAllAsRead() {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        notificationRepository.markAllAsRead(currentUserId);
        return ResponseEntity.ok(notificationRepository.findByRecipientIdOrderByCreatedAtDesc(currentUserId));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete notification")
    public ResponseEntity<Map<String, Object>> deleteNotification(@PathVariable String id) {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        try {
            notificationRepository.findById(UUID.fromString(id)).ifPresent(n -> {
                if (n.getRecipient().getId().equals(currentUserId)) {
                    notificationRepository.delete(n);
                }
            });
        } catch (Exception ignored) {}
        return ResponseEntity.ok(Map.of("success", true, "id", id));
    }
}
