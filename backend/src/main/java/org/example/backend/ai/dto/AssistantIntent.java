
package org.example.backend.ai.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AssistantIntent {

    private String intent;

    private String memberName;

    private String relationship;
}
