package com.fitgenie.backend.controller;

import com.fitgenie.backend.dto.DetectionRequest;
import com.fitgenie.backend.dto.ExerciseDto;
import com.fitgenie.backend.dto.MuscleDto;
import com.fitgenie.backend.dto.SessionStartResponse;
import com.fitgenie.backend.service.WorkoutDetectorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/workouts")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class WorkoutDetectorController {

    private final WorkoutDetectorService service;

    @GetMapping("/exercises")
    public ResponseEntity<List<ExerciseDto>> getExercises() {
        return ResponseEntity.ok(service.getAllExercises());
    }

    @GetMapping("/exercises/{id}/muscles")
    public ResponseEntity<List<MuscleDto>> getMusclesForExercise(@PathVariable Long id) {
        return ResponseEntity.ok(service.getMusclesForExercise(id));
    }

    @PostMapping("/session")
    public ResponseEntity<SessionStartResponse> startSession(@RequestParam(required = false) String userId) {
        Long sessionId = service.startSession(userId);
        return ResponseEntity.ok(new SessionStartResponse(sessionId, "Session started successfully"));
    }

    @PostMapping("/detection")
    public ResponseEntity<Void> recordDetection(@RequestBody DetectionRequest request) {
        service.recordDetection(request);
        return ResponseEntity.ok().build();
    }
}
