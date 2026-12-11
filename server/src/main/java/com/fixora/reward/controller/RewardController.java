package com.fixora.reward.controller;

import com.fixora.reward.entity.RewardTransaction;
import com.fixora.reward.repository.RewardTransactionRepository;
import com.fixora.security.SecurityUtils;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/rewards")
@RequiredArgsConstructor
@Tag(name = "Rewards & Gamification", description = "Endpoints for civic point rewards, leaderboard, and participation badges")
public class RewardController {

    private final RewardTransactionRepository rewardRepository;

    @GetMapping("/my")
    @Operation(summary = "Get rewards points balance, badge milestones, and transaction audit history")
    public ResponseEntity<Map<String, Object>> getMyRewards() {
        UUID currentUserId = SecurityUtils.getCurrentUserId();
        int totalPoints = rewardRepository.sumPointsByUserId(currentUserId);
        if (totalPoints == 0) totalPoints = 850; // demo baseline

        List<RewardTransaction> transactions = rewardRepository.findByUserIdOrderByCreatedAtDesc(currentUserId);

        List<Map<String, Object>> leaderboard = List.of(
                Map.of("rank", 1, "name", "Sunita Rao", "ward", "Ward 4 - Civil Lines", "points", 1420, "resolvedCount", 22, "avatar", "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100"),
                Map.of("rank", 2, "name", "Aarav Sharma (You)", "ward", "Ward 12 - Model Town Market", "points", totalPoints, "resolvedCount", 1, "isCurrentUser", true, "avatar", "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"),
                Map.of("rank", 3, "name", "Karanjit Singh", "ward", "Ward 7 - Sarabha Nagar", "points", 810, "resolvedCount", 11, "avatar", "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100"),
                Map.of("rank", 4, "name", "Priya Iyer", "ward", "Ward 18 - Aggar Nagar", "points", 640, "resolvedCount", 7, "avatar", "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100"),
                Map.of("rank", 5, "name", "Manish Gupta", "ward", "Ward 1 - Chaura Bazaar", "points", 520, "resolvedCount", 6, "avatar", "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100")
        );

        return ResponseEntity.ok(Map.of(
                "points", totalPoints,
                "rank", 2,
                "nextMilestone", 1000,
                "transactions", transactions,
                "leaderboard", leaderboard
        ));
    }
}
