
package org.example.backend.family.repository;

import org.example.backend.family.entity.FamilyRelationship;
import org.example.backend.family.entity.RelationshipType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FamilyRelationshipRepository
        extends JpaRepository<FamilyRelationship, Long> {

    List<FamilyRelationship>
    findByFamilyMemberOwnerUserIdAndRelationship(
            Long ownerUserId,
            RelationshipType relationship
    );

    Optional<FamilyRelationship>
    findByFamilyMemberIdAndFamilyMemberOwnerUserId(
            Long familyMemberId,
            Long ownerUserId
    );
}
