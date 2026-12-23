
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
import java.time.LocalDateTime;
import java.time.Period;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Pattern;

@Service
public class AssistantService {

    private final ChatClient chatClient;
    private final ConversationService conversationService;
    private final IntentService intentService;
    private final FamilyLookupService familyLookupService;

    // ==========================================
    // INDIA TIMEZONE
    // ==========================================

    private static final ZoneId INDIA_ZONE =
            ZoneId.of("Asia/Kolkata");

    private static final DateTimeFormatter ENGLISH_DATE_FORMAT =
            DateTimeFormatter.ofPattern(
                    "EEEE, dd MMMM yyyy",
                    Locale.ENGLISH
            );

    private static final DateTimeFormatter TAMIL_DATE_FORMAT =
            DateTimeFormatter.ofPattern(
                    "EEEE, dd MMMM yyyy",
                    Locale.forLanguageTag("ta-IN")
            );

    private static final DateTimeFormatter TIME_FORMAT =
            DateTimeFormatter.ofPattern("hh:mm a");

    // ==========================================
    // TANGLISH WORDS
    // ==========================================

    private static final Set<String> TANGLISH_WORDS = Set.of(
            "en", "ennoda", "ennudaiya", "enakku",
            "enna", "peru", "peyar", "yaar",
            "amma", "appa", "thambi", "akka",
            "anna", "thangachi", "mama", "mami",
            "eppo", "epdi", "enga", "engae",
            "irukku", "irukanga", "irukkinga",
            "sollu", "sollunga",
            "venum", "vendum", "pannu", "pannunga",
            "kudu", "kudunga", "theriyuma",
            "theriyala", "illa", "illai",
            "naan", "na", "nee", "neenga",
            "unga", "un", "avanga", "avan",
            "aval", "kitta", "oda", "ku",
            "birthday", "pirandhanaal",
            "call", "pesu", "pesunga",
            "vaanga", "po", "va", "saptiya",
            "saaptiya", "nalla", "seri",
            "indru", "netru", "naalai",
            "innaiku", "inniku", "naalaiku",
            "nethu", "ippo", "mani",
            "thethi", "kilamai"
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
        String intent = "CHAT";

        if (message == null || message.isBlank()) {

            return saveAndReturn(
                    userId,
                    "",
                    "Please say something.",
                    "CHAT",
                    null,
                    null
            );
        }

        boolean isTamil = isTamilInput(message);

        // ==========================================
        // STEP 1: DATE AND TIME QUESTIONS
        // ==========================================

        if (isDateTimeQuestion(message)) {

            response = getDateTimeResponse(message, isTamil);

            return saveAndReturn(
                    userId,
                    message,
                    response,
                    "DATE_TIME",
                    null,
                    null
            );
        }

        // ==========================================
        // STEP 2: CURRENT USER NAME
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
        // STEP 3: DETECT INTENT
        // ==========================================

        AssistantIntent assistantIntent =
                intentService.detectIntent(message);

        if (assistantIntent != null
                && assistantIntent.getIntent() != null
                && !assistantIntent.getIntent().isBlank()) {

            intent = assistantIntent.getIntent()
                    .trim()
                    .toUpperCase();
        }

        if (assistantIntent == null) {
            intent = "CHAT";
        }

        // ==========================================
        // STEP 4: HANDLE CALL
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
        // STEP 5: HANDLE FAMILY QUERY
        // ==========================================

        else if ("FAMILY_QUERY".equals(intent)) {

            String detectedName =
                    assistantIntent.getMemberName();

            String relationship =
                    assistantIntent.getRelationship();

            List<FamilyMember> members;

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

            String familyContext = buildFamilyContext(
                    userId,
                    members
            );

            List<ChatMessage> history =
                    conversationService.getRecentMessages(userId);

            StringBuilder conversation = buildConversation(history);

            response = chatClient.prompt()

                    .system("""
                    You are Hadis, a caring and intelligent
                    personal family assistant.

                    Answer questions about family members
                    using the supplied family database.

                    IDENTITY RULES:

                    1. The authenticated user is the person
                       currently speaking to you.
                    2. Never confuse the authenticated user
                       with a saved family contact.
                    3. Never guess the user's identity.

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
                    3. The current India date is supplied below.
                    4. Never invent missing dates.

                    LANGUAGE RULES:

                    1. Understand Tamil, Tanglish and English.
                    2. Tamil input must receive Tamil-script output.
                    3. Tanglish input must receive Tamil-script output.
                    4. English input must receive English output.
                    5. Never reply in Tanglish.
                    6. Preserve names exactly as supplied.
                    7. Do not randomly mix Tamil and English.

                    RESPONSE FORMAT:

                    1. Use plain text only.
                    2. Do not use Markdown formatting.
                    3. Never spell ordinary words letter by letter.
                    4. Write names as complete words.
                    5. Avoid unnecessary emojis and symbols.
                    6. Keep ordinary responses short and natural
                       for voice output.
                    7. Give detailed answers when explicitly requested.

                    PERSONALITY:

                    Be polite, warm, respectful, patient and helpful.

                    Never claim an action was completed
                    unless the application actually completed it.

                    Current date and time in India:
                    %s
                    """.formatted(getCurrentDateTimeContext()))

                    .user("""
                    AUTHENTICATED USER:

                    Name: %s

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
        // STEP 6: NORMAL CHAT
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

                    1. The authenticated user's name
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
                    2. Tamil input must receive Tamil-script output.
                    3. Tanglish input must receive Tamil-script output.
                    4. English input must receive English output.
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

                    DATE AND TIME RULES:

                    1. The current India date and time are supplied
                       in the user context.
                    2. Never guess the current date or time.
                    3. Never invent a weekday.
                    4. For exact date and time questions,
                       use the supplied date and time.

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

                    USER LANGUAGE:

                    %s

                    CURRENT INDIA DATE AND TIME:

                    %s

                    PREVIOUS CONVERSATION:

                    %s

                    LATEST USER MESSAGE:

                    %s
                    """.formatted(
                            safeName(authenticatedUserName),
                            languageDescription(isTamil),
                            getCurrentDateTimeContext(),
                            conversation,
                            message
                    ))

                    .call()
                    .content();
        }

        // ==========================================
        // STEP 7: CLEAN GEMINI RESPONSE
        // ==========================================

        response = cleanResponse(response);

        // ==========================================
        // STEP 8: SAVE AND RETURN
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
    // GET CURRENT INDIA DATE AND TIME
    // ==========================================

    private LocalDateTime getIndiaDateTime() {

        return LocalDateTime.now(INDIA_ZONE);
    }

    private LocalDate getIndiaDate() {

        return LocalDate.now(INDIA_ZONE);
    }

    private String getCurrentDateTimeContext() {

        LocalDateTime now = getIndiaDateTime();

        return now.format(
                DateTimeFormatter.ofPattern(
                        "EEEE, dd MMMM yyyy, hh:mm a",
                        Locale.ENGLISH
                )
        ) + " (Asia/Kolkata)";
    }

    // ==========================================
    // DETECT DATE AND TIME QUESTIONS
    // ==========================================

    private boolean isDateTimeQuestion(String message) {

        String text = normalize(message);

        return text.contains("today")
                || text.contains("tomorrow")
                || text.contains("yesterday")
                || text.contains("current time")
                || text.contains("what time")
                || text.contains("time now")
                || text.contains("date today")
                || text.contains("today date")
                || text.contains("what is the date")
                || text.contains("what's the date")
                || text.contains("which day")
                || text.contains("what day")
                || text.contains("innaiku")
                || text.contains("inniku")
                || text.contains("naalaiku")
                || text.contains("nethu")
                || text.contains("ippo mani")
                || text.contains("mani enna")
                || text.contains("indru")
                || text.contains("naalai")
                || text.contains("netru")
                || text.contains("இன்று")
                || text.contains("நாளை")
                || text.contains("நேற்று")
                || text.contains("தேதி")
                || text.contains("கிழமை")
                || text.contains("நேரம்");
    }

    // ==========================================
    // BUILD DATE AND TIME RESPONSE
    // ==========================================

    private String getDateTimeResponse(
            String message,
            boolean isTamil
    ) {

        String text = normalize(message);

        LocalDate today = getIndiaDate();
        LocalDateTime now = getIndiaDateTime();

        boolean asksTime =
                text.contains("time")
                        || text.contains("mani")
                        || text.contains("நேரம்");

        boolean asksTomorrow =
                text.contains("tomorrow")
                        || text.contains("naalaiku")
                        || text.contains("naalai")
                        || text.contains("நாளை");

        boolean asksYesterday =
                text.contains("yesterday")
                        || text.contains("nethu")
                        || text.contains("netru")
                        || text.contains("நேற்று");

        if (asksTime) {

            String currentTime = now.format(TIME_FORMAT);

            return isTamil
                    ? "இப்போது நேரம் " + currentTime + "."
                    : "The current time is " + currentTime + ".";
        }

        LocalDate requestedDate;

        if (asksTomorrow) {
            requestedDate = today.plusDays(1);
        } else if (asksYesterday) {
            requestedDate = today.minusDays(1);
        } else {
            requestedDate = today;
        }

        Locale locale = isTamil
                ? Locale.forLanguageTag("ta-IN")
                : Locale.ENGLISH;

        DateTimeFormatter formatter = isTamil
                ? TAMIL_DATE_FORMAT
                : ENGLISH_DATE_FORMAT;

        String formattedDate = requestedDate.format(formatter);

        if (isTamil) {

            if (asksTomorrow) {
                return "நாளை " + formattedDate + ".";
            }

            if (asksYesterday) {
                return "நேற்று " + formattedDate + ".";
            }

            return "இன்று " + formattedDate + ".";
        }

        if (asksTomorrow) {
            return "Tomorrow is " + formattedDate + ".";
        }

        if (asksYesterday) {
            return "Yesterday was " + formattedDate + ".";
        }

        return "Today is " + formattedDate + ".";
    }

    // ==========================================
    // NORMALIZE TEXT
    // ==========================================

    private String normalize(String message) {

        if (message == null) {
            return "";
        }

        return message
                .toLowerCase(Locale.ROOT)
                .replaceAll("[?!.,]", " ")
                .replaceAll("\\s+", " ")
                .trim();
    }

    // ==========================================
    // DETECT TAMIL OR TANGLISH INPUT
    // ==========================================

    private boolean isTamilInput(String message) {

        if (message == null || message.isBlank()) {
            return false;
        }

        if (Pattern.compile("[\\u0B80-\\u0BFF]")
                .matcher(message)
                .find()) {
            return true;
        }

        String normalized = message
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9\\s]", " ")
                .trim();

        if (normalized.isBlank()) {
            return false;
        }

        String[] words = normalized.split("\\s+");

        int tamilWordCount = 0;

        for (String word : words) {

            if (TANGLISH_WORDS.contains(word)) {
                tamilWordCount++;
            }
        }

        // One-word Tamil input is also accepted.
        if (words.length == 1 && tamilWordCount == 1) {
            return true;
        }

        return tamilWordCount >= 2;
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

        String text = normalize(message);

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

        if (history == null) {
            return conversation;
        }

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

        cleaned = cleaned.replaceAll("\\*{1,3}", "");
        cleaned = cleaned.replaceAll("_{1,3}", "");
        cleaned = cleaned.replace("`", "");

        cleaned = cleaned.replaceAll(
                "(?m)^\\s*#{1,6}\\s*",
                ""
        );

        cleaned = cleaned.replaceAll(
                "(?m)^\\s*>\\s*",
                ""
        );

        cleaned = cleaned.replaceAll(
                "\\n{3,}",
                "\n\n"
        );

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
    // BUILD FAMILY DATABASE CONTEXT
    // ==========================================

    private String buildFamilyContext(
            Long userId,
            List<FamilyMember> members
    ) {

        StringBuilder context = new StringBuilder();

        // Always use India date for age calculations.
        LocalDate today = getIndiaDate();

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
