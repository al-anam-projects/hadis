
package org.example.backend.family.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "family_members")
@Getter
@Setter
@NoArgsConstructor
public class FamilyMember {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // FAMILY OWNER
    @Column(nullable = false)
    private Long ownerUserId;

    // MEMBER NAME
    @Column(nullable = false, length = 100)
    private String memberName;

    // OTHER NAMES / NICKNAMES
    @Column(length = 255)
    private String aliases;

    // PHONE NUMBER
    @Column(length = 20)
    private String phoneNumber;

    // WHATSAPP NUMBER
    @Column(length = 20)
    private String whatsappNumber;

    // DATE OF BIRTH
    private LocalDate dateOfBirth;

    // WEDDING ANNIVERSARY
    private LocalDate anniversaryDate;

    // IMPORTANT INFORMATION
    @Column(columnDefinition = "TEXT")
    private String notes;

    // FAMILY RELATIONSHIP
    @OneToOne(
            mappedBy = "familyMember",
            fetch = FetchType.LAZY,
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private FamilyRelationship familyRelationship;

    // CREATED DATE
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    // UPDATED DATE
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;
}
