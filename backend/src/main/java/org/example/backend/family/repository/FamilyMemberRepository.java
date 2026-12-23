
package org.example.backend.family.repository;

import org.example.backend.family.entity.FamilyMember;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FamilyMemberRepository
        extends JpaRepository<FamilyMember, Long> {

    // GET ALL FAMILY MEMBERS
    List<FamilyMember> findByOwnerUserId(Long ownerUserId);

    // COUNT FAMILY MEMBERS
    long countByOwnerUserId(Long ownerUserId);

    // FIND MEMBER BY ID AND OWNER
    Optional<FamilyMember> findByIdAndOwnerUserId(
            Long id,
            Long ownerUserId
    );

    // SEARCH BY MEMBER NAME
    List<FamilyMember> findByOwnerUserIdAndMemberNameContainingIgnoreCase(
            Long ownerUserId,
            String memberName
    );

    // SEARCH BY ALIAS
    List<FamilyMember> findByOwnerUserIdAndAliasesContainingIgnoreCase(
            Long ownerUserId,
            String alias
    );

    // SEARCH BY PHONE NUMBER
    List<FamilyMember> findByOwnerUserIdAndPhoneNumberContaining(
            Long ownerUserId,
            String phoneNumber
    );

    // SEARCH BY WHATSAPP NUMBER
    List<FamilyMember> findByOwnerUserIdAndWhatsappNumberContaining(
            Long ownerUserId,
            String whatsappNumber
    );
}
