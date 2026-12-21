
package org.example.backend.ai.controller;

import jakarta.validation.Valid;

import org.example.backend.ai.dto.ChatRequest;
import org.example.backend.ai.dto.ChatResponse;
import org.example.backend.ai.service.AssistantService;
import org.example.backend.auth.CustomUserDetails;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = {
        "http://localhost:8081",
        "http://127.0.0.1:8081"
})
public class AssistantController {

    private final AssistantService assistantService;

    public AssistantController(AssistantService assistantService) {
        this.assistantService = assistantService;
    }

    @PreAuthorize("isAuthenticated()")
    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(

            @Valid @RequestBody ChatRequest chatRequest,

            @AuthenticationPrincipal CustomUserDetails userDetails

    ) {

        Long userId = userDetails.getId();

        ChatResponse response = assistantService.getResponse(
                userId,
                chatRequest.getMessage()
        );

        return ResponseEntity.ok(response);
    }
}
