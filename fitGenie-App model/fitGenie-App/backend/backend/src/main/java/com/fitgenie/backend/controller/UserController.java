package com.fitgenie.backend.controller;

import com.fitgenie.backend.model.User;
import com.fitgenie.backend.repository.UserRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Register user
    @PostMapping("/register")
    public String register(@RequestBody User user) {

        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return "Email already exists";
        }

        userRepository.save(user);
        return "User registered successfully";
    }

    // Login user
    @PostMapping("/login")
    public String login(@RequestBody User user) {

        Optional<User> existing = userRepository.findByEmail(user.getEmail());

        if (existing.isEmpty()) {
            return "User not found";
        }

        if (!existing.get().getPassword().equals(user.getPassword())) {
            return "Invalid password";
        }

        return "Login success";
    }

    // Google Login / Registration
    @PostMapping("/google-login")
    public User googleLogin(@RequestBody User googleUser) {
        Optional<User> existing = userRepository.findByEmail(googleUser.getEmail());
        
        if (existing.isPresent()) {
            return existing.get();
        }

        // It's a new Google user, save to DB
        if (googleUser.getPassword() == null) {
            googleUser.setPassword(""); // Not using password for OAuth
        }
        if (googleUser.getGender() == null) {
            googleUser.setGender("Not Specified");
        }
        
        return userRepository.save(googleUser);
    }

    // Get user profile including physical stats
    @GetMapping("/profile")
    public User getProfile(@RequestParam String email) {
        Optional<User> userStr = userRepository.findByEmail(email);
        if (userStr.isPresent()) {
            return userStr.get();
        }
        return null;
    }

    // Update user vitals and auto-calculate BMI
    @PutMapping("/update-vitals")
    public User updateVitals(@RequestBody User vitalsUpdate) {
        Optional<User> existingOpt = userRepository.findByEmail(vitalsUpdate.getEmail());
        if (existingOpt.isPresent()) {
            User existing = existingOpt.get();
            if (vitalsUpdate.getHeight() != null) existing.setHeight(vitalsUpdate.getHeight());
            if (vitalsUpdate.getWeight() != null) existing.setWeight(vitalsUpdate.getWeight());
            if (vitalsUpdate.getBmi() != null) existing.setBmi(vitalsUpdate.getBmi());
            
            return userRepository.save(existing);
        }
        return null;
    }
}