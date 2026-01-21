package com.carbonlite.service;

import com.carbonlite.entity.Badge;
import com.carbonlite.entity.User;
import com.carbonlite.repository.BadgeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BadgeService {

    private final BadgeRepository badgeRepository;

    public BadgeService(BadgeRepository badgeRepository) {
        this.badgeRepository = badgeRepository;
    }


    public void evaluateAndAward(User user, double totalEmission) {

        awardOnce(user, "Green Starter", "First survey submitted");

        if (totalEmission < 500) {
            awardOnce(user, "Eco Saver", "Emission below 500 kg");
        }

        if (totalEmission < 300) {
            awardOnce(user, "Carbon Champion", "Emission below 300 kg");
        }
    }


    public List<Badge> getUserBadges(Long userId) {
        return badgeRepository.findByUserId(userId);
    }


    private void awardOnce(User user, String name, String desc) {
        boolean exists =
                badgeRepository.existsByUserIdAndBadgeName(user.getId(), name);

        if (!exists) {
            Badge badge = new Badge();
            badge.setUser(user);
            badge.setBadgeName(name);
            badge.setDescription(desc);
            badgeRepository.save(badge);
        }
    }
}
