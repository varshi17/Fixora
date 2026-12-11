package com.fixora.announcement.repository;

import com.fixora.announcement.entity.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface AnnouncementRepository extends JpaRepository<Announcement, UUID> {
    List<Announcement> findByStatusOrderByPublishDateDesc(String status);
    List<Announcement> findAllByOrderByPublishDateDesc();
}
