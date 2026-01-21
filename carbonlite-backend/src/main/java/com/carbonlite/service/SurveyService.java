package com.carbonlite.service;

import com.carbonlite.entity.CarbonLog;
import com.carbonlite.entity.Survey;
import com.carbonlite.entity.User;
import com.carbonlite.repository.CarbonLogRepository;
import com.carbonlite.repository.SurveyRepository;
import com.carbonlite.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class SurveyService {

    private final SurveyRepository surveyRepository;
    private final UserRepository userRepository;
    private final CarbonLogRepository carbonLogRepository;
    private final BadgeService badgeService;
    private final GoalService goalService;

    public SurveyService(
            SurveyRepository surveyRepository,
            UserRepository userRepository,
            CarbonLogRepository carbonLogRepository,
            BadgeService badgeService,
            GoalService goalService
    ) {
        this.surveyRepository = surveyRepository;
        this.userRepository = userRepository;
        this.carbonLogRepository = carbonLogRepository;
        this.badgeService = badgeService;
        this.goalService = goalService;
    }

    public Survey saveSurvey(Long userId, Survey survey) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        survey.setUser(user);
        survey.setCreatedAt(LocalDateTime.now());
        Survey savedSurvey = surveyRepository.save(survey);

        CarbonLog log = new CarbonLog();
        log.setUser(user);

        double transport = calculateTransportEmission(survey.getTransportMode());
        double food = calculateFoodEmission(survey.getDietType());
        double energy = survey.getEnergyUsage();

        log.setTransportEmission(transport);
        log.setFoodEmission(food);
        log.setEnergyEmission(energy);
        log.setTotalEmission(transport + food + energy);

        carbonLogRepository.save(log);

        goalService.updateGoalProgress(user.getId(), log.getTotalEmission());
        badgeService.evaluateAndAward(user, log.getTotalEmission());

        return savedSurvey;
    }

    private double calculateTransportEmission(String mode) {
        if (mode == null) return 2.0;

        return switch (mode.toLowerCase()) {
            case "car" -> 5.0;
            case "bike" -> 0.5;
            case "bus" -> 2.0;
            default -> 2.0;
        };
    }

    private double calculateFoodEmission(String diet) {
        if (diet == null) return 2.0;
        return diet.equalsIgnoreCase("non-veg") ? 4.0 : 2.0;
    }
}
