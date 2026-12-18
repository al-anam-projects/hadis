package org.example.backend.auth.controller;

import org.example.backend.auth.dto.PinAuthRequestDTO;
import org.example.backend.auth.service.PinAuthService;
import org.example.backend.auth.util.JwtUtils;
import org.example.backend.register.entity.Users;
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

    //------------------- PIN login and generate token -----------

    @PostMapping("/pin-auth")
    public String generateToken(
            @RequestBody PinAuthRequestDTO pinAuthRequestDTO) {

        // 1. Authenticate phone number and PIN
        Users user = pinAuthService.authenticateWithPin(pinAuthRequestDTO);

        // 2. Extract user ID
        Long id = user.getId();

        // 3. Generate JWT
        return jwtUtils.generateToken(id);
    }
}