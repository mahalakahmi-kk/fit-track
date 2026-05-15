package com.fitgenie.backend.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fitgenie.backend.entity.BMIRecord;
import com.fitgenie.backend.repository.BMIRecordRepository;
@RestController
@RequestMapping("/api/bmi")
@CrossOrigin(origins = "*")
public class BMIController {

    private final BMIRecordRepository repo;

    public BMIController(BMIRecordRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/save")
    public BMIRecord save(@RequestBody BMIRecord record) {
        return repo.save(record);
    }

    @GetMapping("/all")
    public java.util.List<BMIRecord> getAll() {
        return repo.findAll();
    }
}