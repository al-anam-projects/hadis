package org.example.backend.auth.controller;

import org.example.backend.auth.dto.PinAuthRequestDTO;
import org.example.backend.auth.dto.AuthResponseDTO;
import org.example.backend.auth.service.PinAuthService;
import org.example.backend.auth.util.JwtUtils;
import org.example.backend.register.entity.Users;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/hadis/user")
@CrossOrigin(origins = {
        "http://localhost:8081",
        "http://127.0.0.1:8081"
})
public class PinAuthController {

    private final PinAuthService pinAuthService;
    private final JwtUtils jwtUtils;

    public PinAuthController(
            PinAuthService pinAuthService,
            JwtUtils jwtUtils) {

        this.pinAuthService = pinAuthService;
        this.jwtUtils = jwtUtils;
    }

    @PostMapping("/pin-auth")
    public ResponseEntity<AuthResponseDTO> generateToken(
            @RequestBody PinAuthRequestDTO pinAuthRequestDTO) {

        // Authenticate phone and PIN
        Users user = pinAuthService.authenticateWithPin(pinAuthRequestDTO);

        // Generate JWT
        String token = jwtUtils.generateToken(user.getId());

        // Get role from database
        String role = user.getRole().name();

        // Return JWT and role
        return ResponseEntity.ok(
                new AuthResponseDTO(token, role)
        );
    }
}