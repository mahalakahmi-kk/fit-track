package com.fitgenie.backend.dto;

import lombok.Data;
import lombok.AllArgsConstructor;

@Data
@AllArgsConstructor
public class SessionStartResponse {
    private Long sessionId;
    private String message;
}
