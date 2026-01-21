package com.carbonlite.controller;

import com.carbonlite.entity.Badge;
import com.carbonlite.service.BadgeService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/badges")
@CrossOrigin
public class BadgeController {

    private final BadgeService badgeService;

    public BadgeController(BadgeService badgeService) {
        this.badgeService = badgeService;
    }

    @GetMapping("/{userId}")
    public List<Badge> getBadges(@PathVariable Long userId) {
        return badgeService.getUserBadges(userId);
    }
}
