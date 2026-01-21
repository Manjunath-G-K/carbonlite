package com.carbonlite.controller;

import com.carbonlite.entity.Survey;
import com.carbonlite.service.SurveyService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/survey")
@CrossOrigin
public class SurveyController {

    private final SurveyService surveyService;

    public SurveyController(SurveyService surveyService) {
        this.surveyService = surveyService;
    }

    @PostMapping("/{userId}")
    public Survey submitSurvey(@PathVariable Long userId,
                               @RequestBody Survey survey) {
        return surveyService.saveSurvey(userId, survey);
    }
}
