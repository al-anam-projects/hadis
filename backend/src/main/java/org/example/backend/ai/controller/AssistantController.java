package org.example.backend.ai.controller;

import org.example.backend.ai.dto.ChatResponse;
import org.example.backend.ai.dto.ChatRequest;
import org.example.backend.ai.service.AssistantService;
import org.example.backend.auth.CustomUserDetails;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/v1/hadis/ai")
@CrossOrigin(origins = {
        "http://localhost:8081",
        "http://127.0.0.1:8081"
})
public class AssistantController {

    private final AssistantService assistantService;

    public AssistantController(AssistantService assistantService) {
        this.assistantService = assistantService;
    }

    @PostMapping("/chat")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<ChatResponse> chat(
            @Valid @RequestBody ChatRequest chatRequest,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {

        Long userId = userDetails.getId();

        // Get the actual logged-in account name
        String authenticatedUserName = userDetails.getFullName();

        ChatResponse response = assistantService.getResponse(
                userId,
                authenticatedUserName,
                chatRequest.getMessage()
        );

        return ResponseEntity.ok(response);
    }
}