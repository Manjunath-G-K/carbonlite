package com.carbonlite.service;

import com.carbonlite.entity.Goal;
import com.carbonlite.entity.User;
import com.carbonlite.repository.GoalRepository;
import com.carbonlite.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
@Service
public class GoalService {

    private final GoalRepository goalRepository;

    public GoalService(GoalRepository goalRepository) {
        this.goalRepository = goalRepository;
    }

    public Goal createGoal(Long userId, double targetEmission) {
        Goal goal = new Goal();
        goal.setTargetEmission(targetEmission);
        goal.setCurrentEmission(0);
        goal.setStatus("ACTIVE");

        User user = new User();
        user.setId(userId);
        goal.setUser(user);

        return goalRepository.save(goal);
    }

    public List<Goal> getUserGoals(Long userId) {
        return goalRepository.findByUserId(userId);
    }

    public void updateGoalProgress(Long userId, double newEmission) {
        List<Goal> goals = goalRepository.findByUserId(userId);

        for (Goal goal : goals) {
            double updated = goal.getCurrentEmission() + newEmission;
            goal.setCurrentEmission(updated);

            if (updated <= goal.getTargetEmission()) {
                goal.setStatus("ACHIEVED");
            }

            goalRepository.save(goal);
        }
    }
}
