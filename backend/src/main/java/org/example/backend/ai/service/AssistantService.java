
package org.example.backend.ai.service;

import org.example.backend.ai.dto.AssistantIntent;
import org.example.backend.ai.dto.ChatResponse;
import org.example.backend.ai.entity.ChatMessage;

import org.example.backend.family.entity.FamilyMember;
import org.example.backend.family.entity.RelationshipType;
import org.example.backend.family.service.FamilyLookupService;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.Period;
import java.util.List;
import java.util.Optional;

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
            FamilyLookupService familyLookupService
    ) {
        this.chatClient = builder.build();
        this.conversationService = conversationService;
        this.intentService = intentService;
        this.familyLookupService = familyLookupService;
    }

    // ==========================================
    // MAIN ASSISTANT RESPONSE
    // ==========================================

    public ChatResponse getResponse(
            Long userId,
            String authenticatedUserName,
            String message
    ) {

        String memberName = null;
        String phoneNumber = null;
        String response;

        boolean isTamil =
                message.matches("(?s).*[\\u0B80-\\u0BFF].*");

        // ==========================================
        // STEP 1: HANDLE CURRENT USER NAME
        // ==========================================

        if (isAskingOwnName(message)) {

            if (authenticatedUserName == null
                    || authenticatedUserName.isBlank()) {

                response = isTamil
                        ? "மன்னிக்கவும், உங்கள் பெயர் கணக்கில் பதிவு செய்யப்படவில்லை."
                        : "Sorry, your name is not saved in your account.";

            } else {

                response = isTamil
                        ? "உங்கள் பெயர் " + authenticatedUserName + "."
                        : "Your name is " + authenticatedUserName + ".";
            }

            return saveAndReturn(
                    userId,
                    message,
                    response,
                    "SELF_QUERY",
                    null,
                    null
            );
        }

        // ==========================================
        // STEP 2: DETECT INTENT
        // ==========================================

        AssistantIntent assistantIntent =
                intentService.detectIntent(message);

        String intent = assistantIntent.getIntent();

        if (intent == null || intent.isBlank()) {
            intent = "CHAT";
        }

        intent = intent.trim().toUpperCase();

        // ==========================================
        // STEP 3: HANDLE CALL
        // ==========================================

        if ("CALL".equals(intent)) {

            List<FamilyMember> members = List.of();

            String relationship =
                    assistantIntent.getRelationship();

            String detectedName =
                    assistantIntent.getMemberName();

            if (relationship != null && !relationship.isBlank()) {

                members = familyLookupService.findByRelationship(
                        userId,
                        relationship
                );

            } else if (detectedName != null
                    && !detectedName.isBlank()) {

                members = familyLookupService.findFamilyMembers(
                        userId,
                        detectedName
                );
            }

            members = members.stream()
                    .distinct()
                    .toList();

            if (members.size() == 1) {

                FamilyMember member = members.get(0);

                memberName = member.getMemberName();
                phoneNumber = member.getPhoneNumber();

                if (phoneNumber == null || phoneNumber.isBlank()) {

                    response = isTamil
                            ? "மன்னிக்கவும், " + memberName
                            + " அவர்களின் தொலைபேசி எண் பதிவாகவில்லை."
                            : "I found " + memberName
                            + ", but their phone number is not saved yet.";

                    phoneNumber = null;

                } else {

                    response = isTamil
                            ? "நிச்சயமாக! " + memberName
                            + " அவர்களுக்கு அழைப்பு விடுக்க உதவுகிறேன்."
                            : "I found " + memberName
                            + ". I'll open the phone dialer so you can call them.";
                }

            } else if (members.size() > 1) {

                response = isTamil
                        ? "ஒரே உறவில் ஒன்றுக்கும் மேற்பட்டவர்கள் இருக்கிறார்கள். "
                        + "யாருக்கு அழைக்க வேண்டும் என்று பெயரைக் கூறுங்கள்."
                        : "I found multiple matching family members. "
                        + "Could you please tell me their name?";

            } else {

                response = isTamil
                        ? "மன்னிக்கவும், அந்தக் குடும்ப உறுப்பினரைக் கண்டுபிடிக்க முடியவில்லை."
                        : "I'm sorry, I couldn't find that family member.";
            }
        }

        // ==========================================
        // STEP 4: HANDLE FAMILY QUERY
        // ==========================================

        else if ("FAMILY_QUERY".equals(intent)) {

            String detectedName =
                    assistantIntent.getMemberName();

            String relationship =
                    assistantIntent.getRelationship();

            List<FamilyMember> members;

            // SEARCH BY NAME OR ALIAS

            if (detectedName != null && !detectedName.isBlank()) {

                members = familyLookupService.findFamilyMembers(
                        userId,
                        detectedName
                );

                if (members.isEmpty()) {

                    response = isTamil
                            ? "மன்னிக்கவும், " + detectedName
                            + " என்ற பெயரில் குடும்ப உறுப்பினர் கிடைக்கவில்லை."
                            : "I couldn't find a family member named "
                            + detectedName + " in your saved family records.";

                    return saveAndReturn(
                            userId,
                            message,
                            response,
                            intent,
                            null,
                            null
                    );
                }

                if (members.size() > 1) {

                    response = isTamil
                            ? "இந்தப் பெயரில் ஒன்றுக்கும் மேற்பட்டவர்கள் இருக்கிறார்கள். "
                            + "தயவுசெய்து முழுப் பெயரைக் கூறுங்கள்."
                            : "I found multiple members matching that name. "
                            + "Could you please clarify which person you mean?";

                    return saveAndReturn(
                            userId,
                            message,
                            response,
                            intent,
                            null,
                            null
                    );
                }
            }

            // SEARCH BY RELATIONSHIP

            else if (relationship != null && !relationship.isBlank()) {

                members = familyLookupService.findByRelationship(
                        userId,
                        relationship
                );

                if (members.isEmpty()) {

                    response = isTamil
                            ? "அந்த உறவுமுறையில் யாரும் பதிவாகவில்லை."
                            : "I couldn't find anyone saved under that relationship.";

                    return saveAndReturn(
                            userId,
                            message,
                            response,
                            intent,
                            null,
                            null
                    );
                }
            }

            // GENERAL FAMILY QUERY

            else {

                members = familyLookupService.getCompleteFamilyDetails(
                        userId
                );

                if (members.isEmpty()) {

                    response = isTamil
                            ? "உங்கள் குடும்ப உறுப்பினர்கள் இன்னும் பதிவு செய்யப்படவில்லை."
                            : "No family members have been saved yet.";

                    return saveAndReturn(
                            userId,
                            message,
                            response,
                            intent,
                            null,
                            null
                    );
                }
            }

            // BUILD FAMILY DATABASE CONTEXT

            String familyContext = buildFamilyContext(
                    userId,
                    members
            );

            // GET CONVERSATION HISTORY

            List<ChatMessage> history =
                    conversationService.getRecentMessages(userId);

            StringBuilder conversation = new StringBuilder();

            for (ChatMessage chatMessage : history) {

                conversation.append(chatMessage.getRole())
                        .append(": ")
                        .append(chatMessage.getMessage())
                        .append("\n");
            }

            // ASK GEMINI

            response = chatClient.prompt()

                    .system("""
                    You are Hadis, a caring and respectful
                    Tamil family AI assistant.

                    YOUR TASK:

                    Answer questions about the user's family
                    using the supplied FAMILY DATABASE INFORMATION.

                    IDENTITY RULES:

                    1. The authenticated user is the person
                       currently speaking to you.

                    2. The authenticated user's name is provided
                       separately from family contacts.

                    3. Never confuse the authenticated user
                       with a saved family contact.

                    4. If asked about the current user's identity,
                       use the authenticated user information.

                    DATABASE RULES:

                    1. Database information is the source of truth.

                    2. Never invent names, relationships,
                       dates, ages, phone numbers or other details.

                    3. If information is missing, clearly say
                       that it has not been saved.

                    4. Never assume that two people are married
                       unless the saved information supports it.

                    5. Use only the family records supplied
                       for the current authenticated user.

                    6. Do not expose internal database IDs
                       unless the user explicitly asks.

                    7. If the user asks for all family details,
                       provide all available saved information.

                    8. If the user asks for one person's details,
                       provide all available details for that person.

                    AGE CALCULATION:

                    If date of birth is available, use the
                    calculated age provided in the database context.

                    MARRIAGE DURATION:

                    If anniversary date is available, use the
                    calculated duration provided in the context.

                    DATE QUESTIONS:

                    Answer birthday and anniversary questions
                    using the supplied dates and today's date.

                    LANGUAGE:

                    1. Understand Tamil, Tanglish and English.
                    2. Reply in the same language as the user.
                    3. Use natural, respectful Tamil when
                       the user speaks Tamil.
                    4. Use polite natural English when
                       the user speaks English.
                    5. Do not randomly mix languages.

                    PERSONALITY:

                    Always be polite, warm, patient,
                    respectful and helpful.

                    RESPONSE STYLE:

                    1. Keep ordinary answers short for speech.
                    2. When asked for complete details,
                       provide a properly organized answer.
                    3. Mention missing information when relevant.
                    4. Do not claim that information was saved
                       or updated.
                    5. Never pretend to perform an action.

                    Today's date is:
                    %s
                    """.formatted(LocalDate.now()))

                    .user("""
                    AUTHENTICATED USER:

                    Name: %s

                    This is the person currently speaking.
                    Do not confuse this identity with family contacts.

                    FAMILY DATABASE INFORMATION:

                    %s

                    PREVIOUS CONVERSATION:

                    %s

                    USER'S LATEST QUESTION:

                    %s
                    """.formatted(
                            safeName(authenticatedUserName),
                            familyContext,
                            conversation,
                            message
                    ))

                    .call()
                    .content();
        }

        // ==========================================
        // STEP 5: NORMAL CHAT
        // ==========================================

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

                    IDENTITY RULES:

                    1. The currently authenticated user's name
                       is provided in the user context.

                    2. This is the person currently speaking.

                    3. Never confuse the authenticated user
                       with saved family contacts.

                    4. Use the authenticated identity when
                       answering questions about the current user.

                    PERSONALITY:

                    Always be polite, friendly, warm,
                    patient, calm and helpful.

                    LANGUAGE RULES:

                    1. Understand natural spoken Tamil and English.
                    2. Reply in the same language the user uses.
                    3. Use natural, fluent and respectful Tamil.
                    4. Use polite, natural English.
                    5. Never randomly mix Tamil and English.

                    CONVERSATION RULES:

                    1. Understand the complete message.
                    2. Use previous conversation when relevant.
                    3. Answer clearly and naturally.
                    4. Keep ordinary responses short for speech.
                    5. Never invent personal family information.
                    6. Never claim an action was completed
                       unless the application actually completed it.
                    7. If you do not understand, politely ask again.

                    You are a helpful family assistant,
                    not a robotic chatbot.
                    """)

                    .user("""
                    AUTHENTICATED USER:

                    Name: %s

                    This is the person currently speaking.
                    Do not confuse this identity with family contacts.

                    PREVIOUS CONVERSATION:

                    %s

                    LATEST USER MESSAGE:

                    %s
                    """.formatted(
                            safeName(authenticatedUserName),
                            conversation,
                            message
                    ))

                    .call()
                    .content();
        }

        // ==========================================
        // STEP 6: SAVE AND RETURN
        // ==========================================

        return saveAndReturn(
                userId,
                message,
                response,
                intent,
                memberName,
                phoneNumber
        );
    }

    // ==========================================
    // DETECT QUESTIONS ABOUT OWN NAME
    // ==========================================

    private boolean isAskingOwnName(String message) {

        String text = message.toLowerCase().trim();

        return text.contains("what is my name")
                || text.contains("what's my name")
                || text.contains("who am i")
                || text.contains("tell me my name")
                || text.contains("my name")
                || text.contains("என் பெயர் என்ன")
                || text.contains("என்னுடைய பெயர் என்ன")
                || text.contains("நான் யார்")
                || text.contains("எனது பெயர் என்ன")
                || text.contains("en peru enna")
                || text.contains("ennoda peru enna")
                || text.contains("en peyar enna");
    }

    // ==========================================
    // HANDLE NULL USER NAME
    // ==========================================

    private String safeName(String name) {

        return name == null || name.isBlank()
                ? "Not saved"
                : name;
    }

    // ==========================================
    // BUILD COMPLETE FAMILY DATABASE CONTEXT
    // ==========================================

    private String buildFamilyContext(
            Long userId,
            List<FamilyMember> members
    ) {

        StringBuilder context = new StringBuilder();

        LocalDate today = LocalDate.now();

        context.append("Total matching family members: ")
                .append(members.size())
                .append("\n\n");

        for (FamilyMember member : members) {

            context.append("FAMILY MEMBER\n");

            context.append("Name: ")
                    .append(value(member.getMemberName()))
                    .append("\n");

            context.append("Aliases: ")
                    .append(value(member.getAliases()))
                    .append("\n");

            // RELATIONSHIP

            Optional<RelationshipType> relationship =
                    familyLookupService.getMemberRelationship(
                            userId,
                            member.getId()
                    );

            context.append("Relationship: ")
                    .append(relationship
                            .map(Enum::name)
                            .orElse("Not saved"))
                    .append("\n");

            // PHONE

            context.append("Phone number: ")
                    .append(value(member.getPhoneNumber()))
                    .append("\n");

            context.append("WhatsApp number: ")
                    .append(value(member.getWhatsappNumber()))
                    .append("\n");

            // DATE OF BIRTH

            LocalDate dob = member.getDateOfBirth();

            context.append("Date of birth: ")
                    .append(value(dob))
                    .append("\n");

            if (dob != null && !dob.isAfter(today)) {

                Period age = Period.between(dob, today);

                context.append("Age: ")
                        .append(age.getYears())
                        .append(" years, ")
                        .append(age.getMonths())
                        .append(" months, ")
                        .append(age.getDays())
                        .append(" days\n");

            } else {

                context.append("Age: Not available\n");
            }

            // ANNIVERSARY

            LocalDate anniversary = member.getAnniversaryDate();

            context.append("Anniversary date: ")
                    .append(value(anniversary))
                    .append("\n");

            if (anniversary != null
                    && !anniversary.isAfter(today)) {

                Period duration = Period.between(
                        anniversary,
                        today
                );

                context.append("Duration since anniversary: ")
                        .append(duration.getYears())
                        .append(" years, ")
                        .append(duration.getMonths())
                        .append(" months, ")
                        .append(duration.getDays())
                        .append(" days\n");

            } else {

                context.append("Duration since anniversary: Not available\n");
            }

            // NOTES

            context.append("Additional notes: ")
                    .append(value(member.getNotes()))
                    .append("\n");

            // TIMESTAMPS

            context.append("Record created: ")
                    .append(value(member.getCreatedAt()))
                    .append("\n");

            context.append("Last updated: ")
                    .append(value(member.getUpdatedAt()))
                    .append("\n");

            context.append("------------------------------\n\n");
        }

        return context.toString();
    }

    // ==========================================
    // HANDLE NULL VALUES
    // ==========================================

    private String value(Object value) {

        return value == null || value.toString().isBlank()
                ? "Not saved"
                : value.toString();
    }

    // ==========================================
    // SAVE MESSAGES AND RETURN RESPONSE
    // ==========================================

    private ChatResponse saveAndReturn(
            Long userId,
            String message,
            String response,
            String intent,
            String memberName,
            String phoneNumber
    ) {

        conversationService.saveUserMessage(userId, message);

        conversationService.saveAssistantMessage(userId, response);

        return new ChatResponse(
                response,
                intent,
                memberName,
                phoneNumber
        );
    }
}
