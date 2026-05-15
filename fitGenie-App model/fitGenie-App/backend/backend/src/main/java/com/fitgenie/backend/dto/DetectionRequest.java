package com.fitgenie.backend.dto;

import lombok.Data;

@Data
public class DetectionRequest {
    private Long sessionId;
    private String exerciseName;
    private double confidence;
}
