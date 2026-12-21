
package org.example.backend.family.service;

import lombok.RequiredArgsConstructor;

import org.example.backend.family.entity.FamilyMember;
import org.example.backend.family.entity.FamilyRelationship;
import org.example.backend.family.entity.RelationshipType;

import org.example.backend.family.repository.FamilyMemberRepository;
import org.example.backend.family.repository.FamilyRelationshipRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class FamilyLookupService {

    private final FamilyMemberRepository familyMemberRepository;

    private final FamilyRelationshipRepository familyRelationshipRepository;

    // SEARCH BY NAME OR ALIAS
    @Transactional(readOnly = true)
    public List<FamilyMember> findFamilyMembers(
            Long ownerUserId,
            String keyword
    ) {

        if (keyword == null || keyword.isBlank()) {
            return List.of();
        }

        String search = keyword.trim();

        List<FamilyMember> nameMatches =
                familyMemberRepository
                        .findByOwnerUserIdAndMemberNameContainingIgnoreCase(
                                ownerUserId,
                                search
                        );

        List<FamilyMember> aliasMatches =
                familyMemberRepository
                        .findByOwnerUserIdAndAliasesContainingIgnoreCase(
                                ownerUserId,
                                search
                        );

        Map<Long, FamilyMember> uniqueMembers =
                new LinkedHashMap<>();

        for (FamilyMember member : nameMatches) {
            uniqueMembers.put(member.getId(), member);
        }

        for (FamilyMember member : aliasMatches) {
            uniqueMembers.putIfAbsent(member.getId(), member);
        }

        return List.copyOf(uniqueMembers.values());
    }

    // SEARCH BY FAMILY RELATIONSHIP
    @Transactional(readOnly = true)
    public List<FamilyMember> findByRelationship(
            Long ownerUserId,
            String relationship
    ) {

        if (relationship == null || relationship.isBlank()) {
            return List.of();
        }

        try {
            RelationshipType relationshipType =
                    RelationshipType.valueOf(
                            relationship.trim().toUpperCase()
                    );

            List<FamilyRelationship> relationships =
                    familyRelationshipRepository
                            .findByFamilyMemberOwnerUserIdAndRelationship(
                                    ownerUserId,
                                    relationshipType
                            );

            return relationships.stream()
                    .map(FamilyRelationship::getFamilyMember)
                    .toList();

        } catch (IllegalArgumentException e) {
            return List.of();
        }
    }
}
