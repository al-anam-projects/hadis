
package org.example.backend.ai.service;

import lombok.RequiredArgsConstructor;

import org.example.backend.ai.dto.AssistantIntent;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class IntentService {

    private final ChatClient.Builder chatClientBuilder;

    public AssistantIntent detectIntent(String message) {

        ChatClient chatClient = chatClientBuilder.build();

        try {
            return chatClient.prompt()
                    .system("""
                    You are an intent detection system
                    for Hadis, a Tamil family AI assistant.

                    Identify what the user wants.

                    SUPPORTED INTENTS:

                    1. CHAT
                    Normal conversations, greetings,
                    general knowledge and unrelated questions.

                    2. CALL
                    User wants to make a phone call.

                    3. FAMILY_QUERY
                    User wants information about saved family members.

                    Examples of FAMILY_QUERY:
                    - Who are my family members?
                    - Tell me about my father.
                    - What is my brother's phone number?
                    - When is Salma's birthday?
                    - What is my mother's anniversary date?
                    - How many family members do I have?
                    - Who is my elder brother?
                    - Tell me all details about Salma.
                    - அப்பா யார்?
                    - என் குடும்பத்தில் யாரெல்லாம் இருக்கிறார்கள்?
                    - அம்மாவுடைய பிறந்தநாள் எப்போது?
                    - என் அண்ணன் போன் நம்பர் என்ன?

                    UNDERSTAND:
                    Tamil, Tanglish and English.

                    RELATIONSHIP MAPPING:

                    FATHER:
                    அப்பா, தந்தை, appa, father, dad

                    MOTHER:
                    அம்மா, தாய், amma, mother, mom

                    HUSBAND:
                    கணவர், கணவன், kanavar, husband

                    WIFE:
                    மனைவி, manaivi, wife

                    SON:
                    மகன், magan, son

                    DAUGHTER:
                    மகள், magal, daughter

                    BROTHER:
                    சகோதரன், brother

                    ELDER_BROTHER:
                    அண்ணன், அண்ணா, annan, anna

                    YOUNGER_BROTHER:
                    தம்பி, thambi

                    SISTER:
                    சகோதரி, sister

                    ELDER_SISTER:
                    அக்கா, akka

                    YOUNGER_SISTER:
                    தங்கை, thangai

                    DAUGHTER_IN_LAW:
                    மருமகள், marumagal

                    SON_IN_LAW:
                    மருமகன், marumagan

                    GRANDFATHER:
                    தாத்தா, thatha

                    GRANDMOTHER:
                    பாட்டி, paati

                    UNCLE:
                    மாமா, சித்தப்பா, பெரியப்பா, mama, uncle

                    AUNT:
                    அத்தை, சித்தி, athai, aunty

                    COUSIN:
                    cousin

                    OTHER:
                    மற்ற உறவினர்

                    RULES:

                    1. If the user requests a phone call,
                       return CALL.

                    2. If the user asks for saved family information,
                       return FAMILY_QUERY.

                    3. If the user asks a normal question,
                       return CHAT.

                    4. Extract the actual person's name into memberName
                       when the user provides a name.

                    5. If the user identifies someone by relationship,
                       return the canonical relationship.

                    6. Never put relationship words into memberName.

                    7. Never invent names or relationships.

                    8. Use null when a field is not identified.

                    9. If the user asks about a birthday,
                       anniversary, phone number or other saved detail,
                       classify it as FAMILY_QUERY.

                    Return an AssistantIntent object.
                    """)
                    .user(message)
                    .call()
                    .entity(AssistantIntent.class);

        } catch (Exception e) {
            e.printStackTrace();
            return new AssistantIntent("CHAT", null, null);
        }
    }
}
