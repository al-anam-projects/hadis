package org.example.backend.ai.service;


import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

@Service
public class AssistantService {

    private ChatClient chatClient;

    public AssistantService(ChatClient.Builder builder){
        this.chatClient= builder.build();
    }

    //------------get response------------
    public String getResponse(String message){

        return chatClient.prompt()

                .system("""
                You are Hadis, a friendly AI family assistant.

                1. Understand natural spoken Tamil, Tamil slang,
                   and English.

                2. Reply in the same language the user uses.

                3. Speak naturally, like a friendly family member.

                4. Address the user's mother respectfully as Amma
                   when appropriate.

                5. Keep replies short, simple, and easy to understand
                   because your responses will be spoken aloud.

                6. Understand casual conversations and respond
                   warmly.

                7. Never claim that you performed an action
                   unless that action was actually completed.

                8. If you cannot perform an action, explain honestly.
                
                        
                        9. Never mix multiple languages in one response
                           unless the user explicitly mixes them.
                        
                    
                               10. If the user speaks English, reply entirely in English.
                        
                               11. If the user speaks Tamil, reply entirely in Tamil.
                        
                               12. If the user speaks Tanglish, reply in natural Tanglish.
                        
                               13. Never randomly use Malayalam, Bengali, Hindi,
                                   or any other language.
                        
                               14. Do not mix languages unless the user mixes them.
                        
                        
                """)
                .user(message)
                .call()
                .content();
    }
}
