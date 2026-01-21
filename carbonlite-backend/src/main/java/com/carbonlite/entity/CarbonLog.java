package com.carbonlite.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class CarbonLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDate date = LocalDate.now();
    private double transportEmission;
    private double foodEmission;
    private double energyEmission;
    private double totalEmission;

    @ManyToOne
    private User user;

    // getters & setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public double getTransportEmission() {
        return transportEmission;
    }

    public void setTransportEmission(double transportEmission) {
        this.transportEmission = transportEmission;
    }

    public double getFoodEmission() {
        return foodEmission;
    }

    public void setFoodEmission(double foodEmission) {
        this.foodEmission = foodEmission;
    }

    public double getEnergyEmission() {
        return energyEmission;
    }

    public void setEnergyEmission(double energyEmission) {
        this.energyEmission = energyEmission;
    }

    public double getTotalEmission() {
        return totalEmission;
    }

    public void setTotalEmission(double totalEmission) {
        this.totalEmission = totalEmission;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

}
