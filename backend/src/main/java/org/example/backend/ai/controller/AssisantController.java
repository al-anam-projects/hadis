package org.example.backend.ai.controller;


import org.example.backend.ai.dto.ChatRequest;
import org.example.backend.ai.dto.ChatResponse;
import org.example.backend.ai.service.AssistantService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/ai")
public class AssisantController {

    private AssistantService assistantService;

    public AssisantController(AssistantService assistantService){

        this.assistantService=assistantService;
    }

    //---------------- normal response -------------

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(
            @RequestBody ChatRequest chatRequest
            ){

        String response = assistantService.getResponse(chatRequest.getMessage());

        return ResponseEntity.ok(new ChatResponse(response));

    }
}
