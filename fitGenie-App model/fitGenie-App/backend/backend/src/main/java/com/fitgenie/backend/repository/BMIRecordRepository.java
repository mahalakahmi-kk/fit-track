package com.fitgenie.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fitgenie.backend.entity.BMIRecord;

public interface BMIRecordRepository extends JpaRepository<BMIRecord, Long> {
}