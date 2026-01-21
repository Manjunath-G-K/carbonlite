package com.carbonlite.controller;

import com.carbonlite.entity.Goal;
import com.carbonlite.service.GoalService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/goals")
@CrossOrigin
public class GoalController {

    private final GoalService goalService;

    public GoalController(GoalService goalService) {
        this.goalService = goalService;
    }

    @PostMapping("/{userId}")
    public Goal createGoal(@PathVariable Long userId,
                           @RequestBody Map<String, Double> body) {
        return goalService.createGoal(userId, body.get("targetEmission"));
    }

    @GetMapping("/{userId}")
    public List<Goal> getGoals(@PathVariable Long userId) {
        return goalService.getUserGoals(userId);
    }
}

