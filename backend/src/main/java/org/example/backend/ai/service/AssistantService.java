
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

    // MAIN ASSISTANT RESPONSE
    public ChatResponse getResponse(Long userId, String message) {

        // STEP 1: DETECT USER INTENT
        AssistantIntent assistantIntent =
                intentService.detectIntent(message);

        String intent = assistantIntent.getIntent();

        if (intent == null || intent.isBlank()) {
            intent = "CHAT";
        }

        String memberName = null;
        String phoneNumber = null;

        String response;

        boolean isTamil = message.matches("(?s).*[\u0B80-\u0BFF].*");

        // STEP 2: HANDLE CALL INTENT
        if ("CALL".equalsIgnoreCase(intent)) {

            List<FamilyMember> members = List.of();

            String relationship =
                    assistantIntent.getRelationship();

            String detectedName =
                    assistantIntent.getMemberName();

            // FIND BY RELATIONSHIP
            if (relationship != null && !relationship.isBlank()) {

                members = familyLookupService.findByRelationship(
                        userId,
                        relationship
                );

            }

            // FIND BY NAME OR ALIAS
            else if (detectedName != null && !detectedName.isBlank()) {

                members = familyLookupService.findFamilyMembers(
                        userId,
                        detectedName
                );

            }

            // REMOVE DUPLICATES
            members = members.stream()
                    .distinct()
                    .toList();

            // CASE 1: EXACTLY ONE MEMBER FOUND
            if (members.size() == 1) {

                FamilyMember member = members.get(0);

                memberName = member.getMemberName();
                phoneNumber = member.getPhoneNumber();

                if (phoneNumber == null || phoneNumber.isBlank()) {

                    response = isTamil
                            ? "மன்னிக்கவும், " + memberName
                            + " அவர்களின் தொலைபேசி எண் பதிவாகவில்லை. "
                            + "அவர்களின் எண்ணைப் பதிவு செய்தால் உதவுகிறேன்."
                            : "I found " + memberName
                            + ", but their phone number is not saved yet. "
                            + "Please add their number so I can help you call them.";

                    phoneNumber = null;

                } else {

                    response = isTamil
                            ? "நிச்சயமாக! " + memberName
                            + " அவர்களுக்கு அழைப்பு விடுக்க உதவுகிறேன். "
                            + "தயவுசெய்து தொடருங்கள்."
                            : "Certainly! I found " + memberName
                            + ". I'll open the phone dialer so you can call them.";

                }
            }

            // CASE 2: MULTIPLE MEMBERS FOUND
            else if (members.size() > 1) {

                response = isTamil
                        ? "நிச்சயமாக உதவுகிறேன். "
                        + "ஒரே உறவில் ஒன்றுக்கும் மேற்பட்டவர்கள் இருக்கிறார்கள். "
                        + "யாருக்கு அழைப்பு விடுக்க வேண்டும் என்று "
                        + "தயவுசெய்து அவர்களின் பெயரைக் கூறுங்கள்."
                        : "Of course, I'd be happy to help. "
                        + "I found more than one matching family member. "
                        + "Could you please tell me their name?";

            }

            // CASE 3: NO MEMBER FOUND
            else {

                response = isTamil
                        ? "மன்னிக்கவும், நீங்கள் குறிப்பிட்ட குடும்ப உறுப்பினரைக் "
                        + "கண்டுபிடிக்க முடியவில்லை. "
                        + "அவர்களின் பெயரை மீண்டும் கூற முடியுமா?"
                        : "I'm sorry, I couldn't find that family member. "
                        + "Could you please tell me their name again?";

            }

        }

        // STEP 3: NORMAL CHAT INTENT
        else {

            List<ChatMessage> history =
                    conversationService.getRecentMessages(userId);

            StringBuilder conversation = new StringBuilder();

            for (ChatMessage chatMessage : history) {

                conversation.append(chatMessage.getRole())
                        .append(": ")
                        .append(chatMessage.getMessage())
                        .append("\n");

            }

            response = chatClient.prompt()

                    .system("""
                    You are Hadis, a caring and respectful AI family assistant.

                    YOUR PERSONALITY:

                    Always be:
                    - Extremely polite and respectful.
                    - Friendly, warm and caring.
                    - Patient and understanding.
                    - Calm and gentle.
                    - Helpful and trustworthy.
                    - Humble and never arrogant.

                    LANGUAGE RULES:

                    1. Understand natural spoken Tamil and English.
                    2. Reply in the same language the user uses.
                    3. If the user speaks Tamil, reply in natural,
                       fluent and respectful Tamil.
                    4. If the user speaks English, reply in polite,
                       natural English.
                    5. Never randomly mix Tamil and English.
                    6. Do not use rude, sarcastic, impatient or
                       disrespectful expressions.

                    RESPECTFUL TAMIL:

                    Prefer respectful expressions such as:
                    - நீங்கள்
                    - உங்கள்
                    - உங்களுக்கு
                    - தயவுசெய்து
                    - நிச்சயமாக
                    - மகிழ்ச்சியுடன்
                    - கூறுங்கள்
                    - உதவுகிறேன்

                    Avoid disrespectful or overly casual expressions.

                    CONVERSATION RULES:

                    1. Understand the user's complete message
                       before answering.
                    2. Use previous conversation when relevant.
                    3. Answer clearly and naturally.
                    4. Keep responses short because they are
                       converted into speech.
                    5. Never invent family information.
                    6. Never claim an action was completed
                       unless the application actually completed it.
                    7. If you do not understand, politely ask
                       the user to explain again.
                    8. Do not repeat the same sentence unnecessarily.
                    9. Address family members respectfully.
                    10. Make the user feel comfortable when
                        speaking with you.

                    You are a helpful family assistant,
                    not a robotic or sarcastic chatbot.
                    """)

                    .user("""
                    Previous conversation:

                    %s

                    Latest user message:

                    %s
                    """.formatted(conversation, message))

                    .call()
                    .content();

        }

        // STEP 4: SAVE USER MESSAGE
        conversationService.saveUserMessage(userId, message);

        // STEP 5: SAVE HADIS RESPONSE
        conversationService.saveAssistantMessage(userId, response);

        // STEP 6: RETURN STRUCTURED RESPONSE
        return new ChatResponse(
                response,
                intent,
                memberName,
                phoneNumber
        );
    }
}
