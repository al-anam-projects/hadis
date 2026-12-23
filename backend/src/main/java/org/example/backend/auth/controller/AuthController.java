package org.example.backend.auth.controller;

import org.example.backend.auth.CustomUserDetails;
import org.example.backend.auth.dto.AuthRequestDTO;
import org.example.backend.auth.dto.AuthResponseDTO;
import org.example.backend.auth.util.JwtUtils;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/hadis/user")
@CrossOrigin(origins = {
        "http://localhost:8081",
        "http://127.0.0.1:8081"
})
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    public AuthController(
            AuthenticationManager authenticationManager,
            JwtUtils jwtUtils
    ) {
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
    }

    // LOGIN CONTROLLER

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> generateToken(
            @RequestBody AuthRequestDTO authRequestDTO
    ) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                authRequestDTO.getUsername(),
                                authRequestDTO.getPassword()
                        )
                );

        CustomUserDetails user =
                (CustomUserDetails) authentication.getPrincipal();

        Long id = user.getId();

        String token = jwtUtils.generateToken(id);

        String role = user.getAuthorities()
                .iterator()
                .next()
                .getAuthority()
                .replace("ROLE_", "");

        AuthResponseDTO response =
                new AuthResponseDTO(token, role);

        return ResponseEntity.ok(response);
    }

    // JWT TESTING

    @PreAuthorize("isAuthenticated()")
    @GetMapping("/test")
    public String tests() {

        return "Successfully working JWT";
    }
}