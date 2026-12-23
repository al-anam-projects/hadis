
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
import java.util.Set;
import java.util.regex.Pattern;

@Service
public class AssistantService {

    private final ChatClient chatClient;
    private final ConversationService conversationService;
    private final IntentService intentService;
    private final FamilyLookupService familyLookupService;

    private static final Set<String> TANGLISH_WORDS = Set.of(
            "en", "ennoda", "ennudaiya", "enakku",
            "enna", "peru", "peyar", "yaar",
            "amma", "appa", "thambi", "akka",
            "anna", "thangachi", "mama", "mami",
            "eppo", "epdi", "enga", "engae",
            "irukku", "irukanga", "irukkinga",
            "sollu", "sollunga", "sollunga",
            "venum", "vendum", "pannu", "pannunga",
            "kudu", "kudunga", "theriyuma",
            "theriyala", "illa", "illai",
            "naan", "na", "nee", "neenga",
            "unga", "un", "avanga", "avan",
            "aval", "kitta", "oda", "ku",
            "birthday", "pirandhanaal",
            "call", "pannu", "pesu", "pesunga",
            "vaanga", "po", "va", "saptiya",
            "saaptiya", "nalla", "seri"
    );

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

        if (message == null || message.isBlank()) {

            response = "Please say something.";

            return saveAndReturn(
                    userId,
                    "",
                    response,
                    "CHAT",
                    null,
                    null
            );
        }

        boolean isTamil = isTamilInput(message);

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
                            + " அவர்களுக்கு அழைக்க உதவுகிறேன்."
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

            StringBuilder conversation = buildConversation(history);

            // ASK GEMINI

            response = chatClient.prompt()

                    .system("""
                    You are Hadis, a caring and intelligent
                    personal family assistant.

                    YOUR TASK:

                    Answer questions about family members
                    using the supplied family database.

                    IDENTITY RULES:

                    1. The authenticated user is the person
                       currently speaking to you.

                    2. The authenticated user's name is supplied
                       separately from family contacts.

                    3. Never confuse the authenticated user
                       with a saved family contact.

                    4. Never guess the user's identity.

                    DATABASE RULES:

                    1. Database information is the source of truth.

                    2. Never invent names, relationships,
                       dates, ages or phone numbers.

                    3. If information is missing, say it is not saved.

                    4. Never assume two people are married
                       unless the database supports it.

                    5. Use only family records supplied
                       for this authenticated user.

                    6. Do not expose internal database IDs.

                    7. If asked for complete details,
                       provide all available information.

                    8. If asked about one person,
                       provide their available details.

                    AGE AND DATE RULES:

                    1. Use the calculated age supplied in the database.
                    2. Use the supplied anniversary duration.
                    3. Use today's date for date-related questions.
                    4. Never invent missing dates.

                    LANGUAGE RULES:

                    1. Understand Tamil, Tanglish and English.

                    2. If the user speaks Tamil using Tamil script,
                       reply in natural Tamil script.

                    3. If the user speaks Tanglish using English letters,
                       understand the meaning as Tamil and reply
                       in proper Tamil script.

                    4. If the user speaks English,
                       reply in natural English.

                    5. Never reply in Tanglish.

                    6. Never translate a person's name into English
                       or split the name into separate letters.

                    7. Preserve family member names exactly
                       as provided in the database.

                    8. Do not randomly mix Tamil and English.

                    RESPONSE FORMAT:

                    1. Use plain text only.
                    2. Do not use Markdown formatting.
                    3. Do not use **, __, ##, backticks or
                       decorative symbols.
                    4. Never spell ordinary words letter by letter.
                    5. Write names as complete words.
                    6. Avoid unnecessary emojis and symbols.
                    7. Keep ordinary responses short and natural
                       for voice output.
                    8. Give detailed answers when explicitly requested.

                    PERSONALITY:

                    Be polite, warm, respectful, patient
                    and helpful.

                    Never claim an action was completed
                    unless the application actually completed it.

                    Today's date is:
                    %s
                    """.formatted(LocalDate.now()))

                    .user("""
                    AUTHENTICATED USER:

                    Name: %s

                    This is the person currently speaking.
                    Do not confuse this identity with family contacts.

                    USER LANGUAGE:

                    %s

                    FAMILY DATABASE INFORMATION:

                    %s

                    PREVIOUS CONVERSATION:

                    %s

                    USER'S LATEST QUESTION:

                    %s
                    """.formatted(
                            safeName(authenticatedUserName),
                            languageDescription(isTamil),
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

            StringBuilder conversation = buildConversation(history);

            response = chatClient.prompt()

                    .system("""
                    You are Hadis, a caring, intelligent
                    and respectful personal family assistant.

                    IDENTITY RULES:

                    1. The currently authenticated user's name
                       is provided in the user context.

                    2. This is the person currently speaking.

                    3. Never confuse the authenticated user
                       with saved family contacts.

                    4. Never guess the user's identity.

                    PERSONALITY:

                    Always be polite, friendly, warm,
                    patient, calm and helpful.

                    LANGUAGE RULES:

                    1. Understand natural spoken Tamil,
                       Tanglish and English.

                    2. If the user speaks Tamil using Tamil script,
                       reply in natural Tamil script.

                    3. If the user speaks Tanglish using English letters,
                       understand the meaning as Tamil and reply
                       in proper Tamil script.

                    4. If the user speaks English,
                       reply in natural English.

                    5. Never reply in Tanglish.

                    6. Never randomly mix Tamil and English.

                    7. Preserve personal names as complete words.

                    8. Do not spell ordinary words letter by letter.

                    9. Do not translate names unnecessarily.

                    CONVERSATION RULES:

                    1. Understand the complete meaning of the message.
                    2. Use previous conversation when relevant.
                    3. Answer clearly and naturally.
                    4. Keep ordinary answers short for speech.
                    5. Never invent personal family information.
                    6. Never claim an action was completed
                       unless the application actually completed it.
                    7. If you do not understand, politely ask again.

                    RESPONSE FORMAT:

                    1. Use plain text only.
                    2. Do not use Markdown formatting.
                    3. Do not use **, __, ##, backticks
                       or decorative symbols.
                    4. Never spell ordinary words letter by letter.
                    5. Keep names as complete words.
                    6. Avoid unnecessary emojis and symbols.

                    You are a helpful family assistant,
                    not a robotic chatbot.
                    """)

                    .user("""
                    AUTHENTICATED USER:

                    Name: %s

                    This is the person currently speaking.
                    Do not confuse this identity with family contacts.

                    USER LANGUAGE:

                    %s

                    PREVIOUS CONVERSATION:

                    %s

                    LATEST USER MESSAGE:

                    %s
                    """.formatted(
                            safeName(authenticatedUserName),
                            languageDescription(isTamil),
                            conversation,
                            message
                    ))

                    .call()
                    .content();
        }

        // ==========================================
        // STEP 6: CLEAN GEMINI RESPONSE
        // ==========================================

        response = cleanResponse(response);

        // ==========================================
        // STEP 7: SAVE AND RETURN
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
    // DETECT TAMIL OR TANGLISH INPUT
    // ==========================================

    private boolean isTamilInput(String message) {

        if (message == null || message.isBlank()) {
            return false;
        }

        // Tamil Unicode detection

        if (Pattern.compile("[\\u0B80-\\u0BFF]")
                .matcher(message)
                .find()) {
            return true;
        }

        // Tanglish detection

        String normalized = message
                .toLowerCase()
                .replaceAll("[^a-z0-9\\s]", " ")
                .trim();

        String[] words = normalized.split("\\s+");

        int tamilWordCount = 0;

        for (String word : words) {

            if (TANGLISH_WORDS.contains(word)) {
                tamilWordCount++;
            }
        }

        return tamilWordCount >= 1;
    }

    // ==========================================
    // LANGUAGE DESCRIPTION
    // ==========================================

    private String languageDescription(boolean isTamil) {

        return isTamil
                ? "Tamil or Tanglish. Reply in proper Tamil script."
                : "English. Reply in natural English.";
    }

    // ==========================================
    // DETECT QUESTIONS ABOUT OWN NAME
    // ==========================================

    private boolean isAskingOwnName(String message) {

        String text = message
                .toLowerCase()
                .trim()
                .replaceAll("[?!.]", "")
                .replaceAll("\\s+", " ");

        return text.equals("what is my name")
                || text.equals("what's my name")
                || text.equals("who am i")
                || text.equals("tell me my name")
                || text.equals("can you tell me my name")
                || text.equals("என் பெயர் என்ன")
                || text.equals("என்னுடைய பெயர் என்ன")
                || text.equals("நான் யார்")
                || text.equals("எனது பெயர் என்ன")
                || text.equals("en peru enna")
                || text.equals("ennoda peru enna")
                || text.equals("en peyar enna")
                || text.equals("naan yaar");
    }

    // ==========================================
    // BUILD CONVERSATION HISTORY
    // ==========================================

    private StringBuilder buildConversation(
            List<ChatMessage> history
    ) {

        StringBuilder conversation = new StringBuilder();

        for (ChatMessage chatMessage : history) {

            conversation.append(chatMessage.getRole())
                    .append(": ")
                    .append(chatMessage.getMessage())
                    .append("\n");
        }

        return conversation;
    }

    // ==========================================
    // CLEAN MARKDOWN FROM AI RESPONSE
    // ==========================================

    private String cleanResponse(String response) {

        if (response == null || response.isBlank()) {
            return "Sorry, I couldn't generate a response. Please try again.";
        }

        String cleaned = response.trim();

        // Remove bold and italic markers

        cleaned = cleaned.replaceAll("\\*{1,3}", "");
        cleaned = cleaned.replaceAll("_{1,3}", "");

        // Remove inline code markers

        cleaned = cleaned.replace("`", "");

        // Remove Markdown heading markers at line beginnings

        cleaned = cleaned.replaceAll("(?m)^\\s*#{1,6}\\s*", "");

        // Remove unnecessary Markdown quote markers

        cleaned = cleaned.replaceAll("(?m)^\\s*>\\s*", "");

        // Remove excessive blank lines

        cleaned = cleaned.replaceAll("\\n{3,}", "\n\n");

        return cleaned.trim();
    }

    // ==========================================
    // HANDLE NULL USER NAME
    // ==========================================

    private String safeName(String name) {

        return name == null || name.isBlank()
                ? "Not saved"
                : name.trim();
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

        response = cleanResponse(response);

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
