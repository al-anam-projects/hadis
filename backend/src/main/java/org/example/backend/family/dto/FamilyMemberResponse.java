
package org.example.backend.family.dto;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import org.example.backend.family.entity.RelationshipType;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class FamilyMemberResponse {

    private Long id;

    // MEMBER NAME
    private String memberName;

    // RELATIONSHIP
    private RelationshipType relationship;

    // ALIASES / NICKNAMES
    private String aliases;

    // PHONE NUMBER
    private String phoneNumber;

    // WHATSAPP NUMBER
    private String whatsappNumber;

    // DATE OF BIRTH
    private LocalDate dateOfBirth;

    // ANNIVERSARY DATE
    private LocalDate anniversaryDate;

    // NOTES
    private String notes;

    // CREATED DATE
    private LocalDateTime createdAt;

    // UPDATED DATE
    private LocalDateTime updatedAt;
}
