package com.campusplanner.controller;

import com.campusplanner.model.User;
import com.campusplanner.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

/**
 * REST Controller for user authentication (simulated login/logout).
 * Provides endpoints for the login flow and user lookup.
 */
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UserRepository userRepository;

    @Autowired
    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * POST /api/auth/login
     * Simulates user authentication by looking up a user by email.
     * 
     * @param body JSON body with "email" field
     * @return the User object if found, or 401 Unauthorized
     */
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        String email = body.get("email");
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Email is required"));
        }

        return userRepository.findByEmail(email.trim().toLowerCase())
            .map(user -> ResponseEntity.ok(user))
            .orElse(ResponseEntity.status(401)
                .body(null));
    }

    /**
     * GET /api/auth/users
     * Returns all registered users (for admin reference).
     */
    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }
}
