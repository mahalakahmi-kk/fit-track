package com.fitgenie.backend.service;

import com.fitgenie.backend.dto.DetectionRequest;
import com.fitgenie.backend.dto.ExerciseDto;
import com.fitgenie.backend.dto.MuscleDto;
import com.fitgenie.backend.entity.DetectionEvent;
import com.fitgenie.backend.entity.Exercise;
import com.fitgenie.backend.entity.MuscleGroup;
import com.fitgenie.backend.entity.WorkoutSession;
import com.fitgenie.backend.repository.DetectionEventRepository;
import com.fitgenie.backend.repository.ExerciseRepository;
import com.fitgenie.backend.repository.MuscleGroupRepository;
import com.fitgenie.backend.repository.WorkoutSessionRepository;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class WorkoutDetectorService {
    private final ExerciseRepository exerciseRepository;
    private final MuscleGroupRepository muscleGroupRepository;
    private final WorkoutSessionRepository sessionRepository;
    private final DetectionEventRepository detectionEventRepository;

    @PostConstruct
    public void seedData() {
        if (exerciseRepository.count() == 0) {
            MuscleGroup chest = saveMuscle("Chest");
            MuscleGroup triceps = saveMuscle("Triceps");
            MuscleGroup quads = saveMuscle("Quadriceps");
            MuscleGroup glutes = saveMuscle("Glutes");
            MuscleGroup lats = saveMuscle("Lats");
            MuscleGroup biceps = saveMuscle("Biceps");
            MuscleGroup hamstrings = saveMuscle("Hamstrings");

            saveExercise("Push-up", "Standard bodyweight push-up", Set.of(chest, triceps));
            saveExercise("Squat", "Standard bodyweight squat", Set.of(quads, glutes));
            saveExercise("Deadlift", "Barbell deadlift", Set.of(glutes, hamstrings, lats));
            saveExercise("Pull-up", "Standard pull-up", Set.of(lats, biceps));
            saveExercise("Lunge", "Bodyweight lunge", Set.of(quads, glutes));
        }
    }

    private MuscleGroup saveMuscle(String name) {
        return muscleGroupRepository.save(new MuscleGroup(null, name));
    }

    private void saveExercise(String name, String desc, Set<MuscleGroup> muscles) {
        Exercise ex = new Exercise();
        ex.setName(name);
        ex.setDescription(desc);
        ex.setTargetMuscles(muscles);
        exerciseRepository.save(ex);
    }

    public List<ExerciseDto> getAllExercises() {
        return exerciseRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public List<MuscleDto> getMusclesForExercise(Long exerciseId) {
        return exerciseRepository.findById(exerciseId)
                .map(Exercise::getTargetMuscles)
                .map(muscles -> muscles.stream().map(this::mapToDto).collect(Collectors.toList()))
                .orElse(List.of());
    }

    public Long startSession(String userId) {
        WorkoutSession session = new WorkoutSession();
        session.setUserId(userId);
        session.setStartTime(LocalDateTime.now());
        session = sessionRepository.save(session);
        return session.getId();
    }

    public void recordDetection(DetectionRequest request) {
        WorkoutSession session = sessionRepository.findById(request.getSessionId())
                .orElseThrow(() -> new IllegalArgumentException("Invalid session ID"));

        DetectionEvent event = new DetectionEvent();
        event.setSession(session);
        event.setExerciseName(request.getExerciseName());
        event.setConfidence(request.getConfidence());
        event.setTimestamp(LocalDateTime.now());
        detectionEventRepository.save(event);
    }

    private ExerciseDto mapToDto(Exercise ex) {
        ExerciseDto dto = new ExerciseDto();
        dto.setId(ex.getId());
        dto.setName(ex.getName());
        dto.setDescription(ex.getDescription());
        dto.setTargetMuscles(ex.getTargetMuscles().stream().map(this::mapToDto).collect(Collectors.toList()));
        return dto;
    }

    private MuscleDto mapToDto(MuscleGroup m) {
        MuscleDto dto = new MuscleDto();
        dto.setId(m.getId());
        dto.setName(m.getName());
        return dto;
    }
}
