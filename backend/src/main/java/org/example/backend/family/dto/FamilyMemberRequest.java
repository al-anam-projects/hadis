
package org.example.backend.family.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;

import org.example.backend.family.entity.RelationshipType;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
public class FamilyMemberRequest {

    // MEMBER NAME
    @NotBlank(message = "Member name is required")
    @Size(max = 100, message = "Member name cannot exceed 100 characters")
    private String memberName;

    // RELATIONSHIP
    @NotNull(message = "Relationship is required")
    private RelationshipType relationship;

    // ALIASES / NICKNAMES
    @Size(max = 255, message = "Aliases cannot exceed 255 characters")
    private String aliases;

    // PHONE NUMBER
    @Size(max = 20, message = "Phone number cannot exceed 20 characters")
    private String phoneNumber;

    // WHATSAPP NUMBER
    @Size(max = 20, message = "WhatsApp number cannot exceed 20 characters")
    private String whatsappNumber;

    // DATE OF BIRTH
    private LocalDate dateOfBirth;

    // ANNIVERSARY DATE
    private LocalDate anniversaryDate;

    // NOTES
    private String notes;
}
