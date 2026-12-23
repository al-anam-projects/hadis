
package org.example.backend.ai.service;

import org.example.backend.ai.entity.ChatMessage;
import org.example.backend.ai.repository.ChatMessageRepository;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Service
public class ConversationService {

    private final ChatMessageRepository chatMessageRepository;

    public ConversationService(ChatMessageRepository chatMessageRepository) {
        this.chatMessageRepository = chatMessageRepository;
    }

    // Save the user's message
    public void saveUserMessage(Long userId, String message) {

        ChatMessage chatMessage = new ChatMessage();

        chatMessage.setUserId(userId);
        chatMessage.setMessage(message);
        chatMessage.setRole("USER");

        chatMessageRepository.save(chatMessage);
    }

    // Save Hadis's response
    public void saveAssistantMessage(Long userId, String response) {

        ChatMessage chatMessage = new ChatMessage();

        chatMessage.setUserId(userId);
        chatMessage.setMessage(response);
        chatMessage.setRole("ASSISTANT");

        chatMessageRepository.save(chatMessage);
    }

    // Retrieve the latest 20 messages
    public List<ChatMessage> getRecentMessages(Long userId) {

        List<ChatMessage> messages =
                chatMessageRepository
                        .findTop1000ByUserIdOrderByCreatedAtDesc(userId);

        Collections.reverse(messages);

        return messages;
    }
}
