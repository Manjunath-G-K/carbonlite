package com.carbonlite.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity
public class Goal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private double targetEmission;
    private double currentEmission;
    private String status; // ACTIVE / ACHIEVED

    @ManyToOne
    private User user;

    private LocalDateTime createdAt = LocalDateTime.now();

    // getters & setters
    public double getTargetEmission() {
        return targetEmission;
    }

    public void setTargetEmission(double targetEmission) {
        this.targetEmission = targetEmission;
    }

    public double getCurrentEmission() {
        return currentEmission;
    }

    public void setCurrentEmission(double currentEmission) {
        this.currentEmission = currentEmission;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

}
