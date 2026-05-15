package com.fitgenie.backend.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalTime;

import com.fasterxml.jackson.annotation.JsonFormat;

@Entity
@Table(name = "calorie_logs")
public class CalorieLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userEmail;

    private String foodName;

    private int calories;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate consumeDate;

    private LocalTime consumeTime;

    // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public String getFoodName() {
        return foodName;
    }

    public void setFoodName(String foodName) {
        this.foodName = foodName;
    }

    public int getCalories() {
        return calories;
    }

    public void setCalories(int calories) {
        this.calories = calories;
    }

    public LocalDate getConsumeDate() {
        return consumeDate;
    }

    public void setConsumeDate(LocalDate consumeDate) {
        this.consumeDate = consumeDate;
    }

    public LocalTime getConsumeTime() {
        return consumeTime;
    }

    public void setConsumeTime(LocalTime consumeTime) {
        this.consumeTime = consumeTime;
    }
}
