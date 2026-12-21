
package org.example.backend.ai.service;

import org.example.backend.ai.dto.AssistantIntent;
import org.example.backend.ai.dto.ChatResponse;
import org.example.backend.ai.entity.ChatMessage;

import org.example.backend.family.entity.FamilyMember;
import org.example.backend.family.service.FamilyLookupService;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssistantService {

    private final ChatClient chatClient;
    private final ConversationService conversationService;
    private final IntentService intentService;
    private final FamilyLookupService familyLookupService;

    public AssistantService(
            ChatClient.Builder builder,
            ConversationService conversationService,
            IntentService intentService,
            FamilyLookupService familyLookupService) {

        this.chatClient = builder.build();
        this.conversationService = conversationService;
        this.intentService = intentService;
        this.familyLookupService = familyLookupService;
    }

    public ChatResponse getResponse(Long userId, String message) {

        AssistantIntent assistantIntent =
                intentService.detectIntent(message);

        String intent = assistantIntent.getIntent();
        String memberName = null;
        String phoneNumber = null;

        if ("CALL".equalsIgnoreCase(intent)) {

            List<FamilyMember> members = List.of();

            String relationship = assistantIntent.getRelationship();
            String detectedName = assistantIntent.getMemberName();

            if (relationship != null && !relationship.isBlank()) {

                members = familyLookupService.findByRelationship(
                        userId, relationship
                );

            } else if (detectedName != null && !detectedName.isBlank()) {

                members = familyLookupService.findFamilyMembers(
                        userId, detectedName
                );
            }

            if (members.size() == 1) {

                FamilyMember member = members.get(0);

                memberName = member.getMemberName();
                phoneNumber = member.getPhoneNumber();

            } else if (members.size() > 1) {

                System.out.println(
                        "Multiple matching family members found."
                );
            }
        }

        conversationService.saveUserMessage(userId, message);

        List<ChatMessage> history =
                conversationService.getRecentMessages(userId);

        StringBuilder conversation = new StringBuilder();

        for (ChatMessage chatMessage : history) {
            conversation.append(chatMessage.getRole())
                    .append(": ")
                    .append(chatMessage.getMessage())
                    .append("\n");
        }

        String response = chatClient.prompt()
                .system("""
                You are Hadis, a friendly AI family assistant.

                Understand natural spoken Tamil and English.
                Reply in the same language the user uses.
                Speak naturally and warmly.
                Keep replies short because they will be spoken aloud.
                Never claim that you performed an action unless it
                was actually completed.
                Never randomly mix languages.
                Use previous conversation to understand follow-up questions.
                """)
                .user("""
                Previous conversation:

                %s

                Latest user message:

                %s
                """.formatted(conversation, message))
                .call()
                .content();

        conversationService.saveAssistantMessage(userId, response);

        return new ChatResponse(
                response,
                intent,
                memberName,
                phoneNumber
        );
    }
}
