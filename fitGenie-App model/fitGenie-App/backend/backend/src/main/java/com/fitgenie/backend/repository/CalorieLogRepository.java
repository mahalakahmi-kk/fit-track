package com.fitgenie.backend.repository;

import com.fitgenie.backend.entity.CalorieLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface CalorieLogRepository extends JpaRepository<CalorieLog, Long> {
    List<CalorieLog> findByUserEmail(String userEmail);
    List<CalorieLog> findByUserEmailAndConsumeDate(String userEmail, LocalDate consumeDate);
    List<CalorieLog> findByUserEmailAndConsumeDateBetween(String userEmail, LocalDate startDate, LocalDate endDate);
}
