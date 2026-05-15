package com.fitgenie.backend.controller;

import com.fitgenie.backend.entity.CalorieLog;
import com.fitgenie.backend.repository.CalorieLogRepository;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/calories")
@CrossOrigin(origins = "*")
public class CalorieLogController {

    private final CalorieLogRepository calorieLogRepository;

    public CalorieLogController(CalorieLogRepository calorieLogRepository) {
        this.calorieLogRepository = calorieLogRepository;
    }

    @PostMapping("/add")
    public CalorieLog addCalorieLog(@RequestBody CalorieLog calorieLog) {
        if (calorieLog.getConsumeDate() == null) {
            calorieLog.setConsumeDate(LocalDate.now());
        }
        if (calorieLog.getConsumeTime() == null) {
            calorieLog.setConsumeTime(java.time.LocalTime.now());
        }
        return calorieLogRepository.save(calorieLog);
    }

    @GetMapping("/today")
    public Map<String, Object> getCaloriesToday(@RequestParam String email) {
        LocalDate today = LocalDate.now();
        List<CalorieLog> logs = calorieLogRepository.findByUserEmailAndConsumeDate(email, today);
        
        int totalCalories = logs.stream().mapToInt(CalorieLog::getCalories).sum();
        
        Map<String, Object> response = new HashMap<>();
        response.put("logs", logs);
        response.put("totalCalories", totalCalories);
        return response;
    }

    @GetMapping("/week")
    public Map<String, Object> getCaloriesThisWeek(@RequestParam String email) {
        LocalDate today = LocalDate.now();
        LocalDate startOfWeek = today.minusDays(today.getDayOfWeek().getValue() - 1); // Monday
        List<CalorieLog> logs = calorieLogRepository.findByUserEmailAndConsumeDateBetween(email, startOfWeek, today);
        
        int totalCalories = logs.stream().mapToInt(CalorieLog::getCalories).sum();
        
        Map<String, Object> response = new HashMap<>();
        response.put("logs", logs);
        response.put("totalCalories", totalCalories);
        return response;
    }
}
