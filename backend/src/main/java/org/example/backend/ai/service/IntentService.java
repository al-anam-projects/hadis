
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

                    Identify the user's intention.

                    SUPPORTED INTENTS:

                    CHAT:
                    Normal conversations and questions.

                    CALL:
                    User wants to make a phone call.

                    Understand Tamil, Tanglish and English.

                    RELATIONSHIP MAPPING:

                    FATHER:
                    அப்பா, தந்தை, appa, appa ku, father, dad

                    MOTHER:
                    அம்மா, தாய், amma, amma ku, thaai, mother, mom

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

                    1. Words such as call, phone, அழை,
                       போன் பண்ணு, கால் பண்ணு indicate CALL.

                    2. Extract the person's actual name into memberName
                       when the user provides a name.

                    3. If the user identifies someone by relationship,
                       return the matching canonical relationship
                       in relationship.

                    4. Do not put relationship words into memberName.

                    5. Do not invent names or relationships.

                    6. Use null when a field is not identified.

                    7. For normal conversation, return CHAT.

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
