package com.fixora.publicportal;

import com.fixora.announcement.repository.AnnouncementRepository;
import com.fixora.common.enums.IssueStatus;
import com.fixora.common.enums.Priority;
import com.fixora.common.enums.Role;
import com.fixora.department.repository.DepartmentRepository;
import com.fixora.issue.entity.Issue;
import com.fixora.issue.repository.IssueRepository;
import com.fixora.location.repository.PanchayatRepository;
import com.fixora.publicportal.controller.PublicController;
import com.fixora.user.entity.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.ResponseEntity;

import java.time.Instant;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PublicPrivacyTest {

    @Mock
    private IssueRepository issueRepository;
    @Mock
    private DepartmentRepository departmentRepository;
    @Mock
    private PanchayatRepository panchayatRepository;
    @Mock
    private AnnouncementRepository announcementRepository;

    @InjectMocks
    private PublicController publicController;

    private Issue mockPrivateIssue;

    @BeforeEach
    void setUp() {
        User citizenWithPii = User.builder()
                .id(UUID.randomUUID())
                .fullName("Kuldeep Singh")
                .email("kuldeep.singh@gmail.com")
                .phone("+91 98140 99887")
                .passwordHash("secretBcryptHash")
                .role(Role.ROLE_CITIZEN)
                .build();

        mockPrivateIssue = Issue.builder()
                .id(UUID.randomUUID())
                .complaintNumber("FIX-2026-9912")
                .citizen(citizenWithPii)
                .title("Foul drainage blockage near School")
                .categoryKey("Drainage")
                .status(IssueStatus.RESOLVED)
                .priority(Priority.HIGH)
                .latitude(30.8950)
                .longitude(75.8300)
                .ward("Ward 12")
                .mandal("Ludhiana West")
                .photoUrl("https://example.com/p1.jpg")
                .reportedAt(Instant.now())
                .updatedAt(Instant.now())
                .resolvedAt(Instant.now())
                .confirmationsCount(5)
                .build();
    }

    @Test
    @DisplayName("Public Map Feed - Strictly strips citizen PII (no email, phone, password)")
    void getPublicMapIssues_StripsCitizenPii() {
        when(issueRepository.findAll()).thenReturn(List.of(mockPrivateIssue));

        ResponseEntity<List<Map<String, Object>>> response = publicController.getPublicMapIssues();

        assertNotNull(response.getBody());
        assertEquals(1, response.getBody().size());

        Map<String, Object> publicIssue = response.getBody().get(0);
        assertEquals("FIX-2026-9912", publicIssue.get("id"));

        // Verify citizen personal details are sanitized
        @SuppressWarnings("unchecked")
        Map<String, Object> reporter = (Map<String, Object>) publicIssue.get("reportedBy");
        assertNotNull(reporter);
        assertEquals("Verified Resident", reporter.get("name"));
        assertEquals(true, reporter.get("isAnonymous"));

        assertNull(publicIssue.get("email"));
        assertNull(publicIssue.get("phone"));
        assertNull(publicIssue.get("passwordHash"));
        assertNull(reporter.get("email"));
        assertNull(reporter.get("phone"));
    }

    @Test
    @DisplayName("Public Summary - Aggregates counts and returns sanitized recent resolutions")
    void getPublicSummary_SanitizesResolutions() {
        when(issueRepository.findAll()).thenReturn(List.of(mockPrivateIssue));
        when(departmentRepository.findAll()).thenReturn(Collections.emptyList());
        when(panchayatRepository.count()).thenReturn(1L);
        when(announcementRepository.findAllByOrderByPublishDateDesc()).thenReturn(Collections.emptyList());

        ResponseEntity<Map<String, Object>> response = publicController.getPublicSummary();

        assertNotNull(response.getBody());
        assertTrue(response.getBody().containsKey("kpis"));
        assertTrue(response.getBody().containsKey("recentlyResolved"));

        @SuppressWarnings("unchecked")
        List<Map<String, Object>> resolved = (List<Map<String, Object>>) response.getBody().get("recentlyResolved");
        assertEquals(1, resolved.size());

        @SuppressWarnings("unchecked")
        Map<String, Object> reporter = (Map<String, Object>) resolved.get(0).get("reportedBy");
        assertEquals("Verified Citizen Resident", reporter.get("name"));
        assertEquals(true, reporter.get("isAnonymous"));
        assertNull(reporter.get("email"));
    }
}
