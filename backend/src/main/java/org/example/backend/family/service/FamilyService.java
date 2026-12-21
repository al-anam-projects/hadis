
package org.example.backend.family.service;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.example.backend.family.dto.FamilyMemberRequest;
import org.example.backend.family.dto.FamilyMemberResponse;

import org.example.backend.family.entity.FamilyMember;
import org.example.backend.family.entity.FamilyRelationship;
import org.example.backend.family.entity.RelationshipType;

import org.example.backend.family.repository.FamilyMemberRepository;
import org.example.backend.family.repository.FamilyRelationshipRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FamilyService {

    private final FamilyMemberRepository familyMemberRepository;
    private final FamilyRelationshipRepository familyRelationshipRepository;

    // ADD FAMILY MEMBER
    @Transactional
    public FamilyMemberResponse addFamilyMember(
            Long ownerUserId,
            FamilyMemberRequest request
    ) {

        FamilyMember member = new FamilyMember();

        member.setOwnerUserId(ownerUserId);
        member.setMemberName(request.getMemberName());
        member.setAliases(request.getAliases());
        member.setPhoneNumber(request.getPhoneNumber());
        member.setWhatsappNumber(request.getWhatsappNumber());
        member.setDateOfBirth(request.getDateOfBirth());
        member.setAnniversaryDate(request.getAnniversaryDate());
        member.setNotes(request.getNotes());

        FamilyRelationship relationship = new FamilyRelationship();
        relationship.setFamilyMember(member);
        relationship.setRelationship(request.getRelationship());

        member.setFamilyRelationship(relationship);

        FamilyMember savedMember = familyMemberRepository.save(member);

        return mapToResponse(savedMember);
    }

    // GET ALL FAMILY MEMBERS
    @Transactional(readOnly = true)
    public List<FamilyMemberResponse> getFamilyMembers(Long ownerUserId) {

        return familyMemberRepository.findByOwnerUserId(ownerUserId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // GET FAMILY MEMBERS BY RELATIONSHIP
    @Transactional(readOnly = true)
    public List<FamilyMemberResponse> getFamilyMembersByRelationship(
            Long ownerUserId,
            RelationshipType relationship
    ) {

        List<FamilyRelationship> relationships =
                familyRelationshipRepository
                        .findByFamilyMemberOwnerUserIdAndRelationship(
                                ownerUserId,
                                relationship
                        );

        return relationships.stream()
                .map(FamilyRelationship::getFamilyMember)
                .map(this::mapToResponse)
                .toList();
    }

    // SEARCH FAMILY MEMBERS
    @Transactional(readOnly = true)
    public List<FamilyMemberResponse> searchFamilyMembers(
            Long ownerUserId,
            String keyword
    ) {

        if (keyword == null || keyword.isBlank()) {
            return List.of();
        }

        String search = keyword.trim();

        List<FamilyMember> members = familyMemberRepository
                .findByOwnerUserIdAndMemberNameContainingIgnoreCase(
                        ownerUserId, search
                );

        List<FamilyMember> aliasMatches = familyMemberRepository
                .findByOwnerUserIdAndAliasesContainingIgnoreCase(
                        ownerUserId, search
                );

        List<FamilyMember> phoneMatches = familyMemberRepository
                .findByOwnerUserIdAndPhoneNumberContaining(
                        ownerUserId, search
                );

        List<FamilyMember> whatsappMatches = familyMemberRepository
                .findByOwnerUserIdAndWhatsappNumberContaining(
                        ownerUserId, search
                );

        return java.util.stream.Stream.of(
                        members,
                        aliasMatches,
                        phoneMatches,
                        whatsappMatches
                )
                .flatMap(List::stream)
                .distinct()
                .map(this::mapToResponse)
                .toList();
    }

    // UPDATE FAMILY MEMBER
    @Transactional
    public FamilyMemberResponse updateFamilyMember(
            Long memberId,
            Long ownerUserId,
            FamilyMemberRequest request
    ) {

        FamilyMember member =
                familyMemberRepository
                        .findByIdAndOwnerUserId(memberId, ownerUserId)
                        .orElseThrow(() ->
                                new RuntimeException("Family member not found")
                        );

        member.setMemberName(request.getMemberName());
        member.setAliases(request.getAliases());
        member.setPhoneNumber(request.getPhoneNumber());
        member.setWhatsappNumber(request.getWhatsappNumber());
        member.setDateOfBirth(request.getDateOfBirth());
        member.setAnniversaryDate(request.getAnniversaryDate());
        member.setNotes(request.getNotes());

        FamilyRelationship relationship = member.getFamilyRelationship();

        if (relationship == null) {
            relationship = new FamilyRelationship();
            relationship.setFamilyMember(member);
            member.setFamilyRelationship(relationship);
        }

        relationship.setRelationship(request.getRelationship());

        FamilyMember savedMember = familyMemberRepository.save(member);

        return mapToResponse(savedMember);
    }

    // DELETE FAMILY MEMBER
    @Transactional
    public void deleteFamilyMember(
            Long memberId,
            Long ownerUserId
    ) {

        FamilyMember member =
                familyMemberRepository
                        .findByIdAndOwnerUserId(memberId, ownerUserId)
                        .orElseThrow(() ->
                                new RuntimeException("Family member not found")
                        );

        familyMemberRepository.delete(member);
    }

    // CONVERT ENTITY TO RESPONSE DTO
    private FamilyMemberResponse mapToResponse(FamilyMember member) {

        RelationshipType relationship = null;

        if (member.getFamilyRelationship() != null) {
            relationship =
                    member.getFamilyRelationship().getRelationship();
        }

        return new FamilyMemberResponse(
                member.getId(),
                member.getMemberName(),
                relationship,
                member.getAliases(),
                member.getPhoneNumber(),
                member.getWhatsappNumber(),
                member.getDateOfBirth(),
                member.getAnniversaryDate(),
                member.getNotes(),
                member.getCreatedAt(),
                member.getUpdatedAt()
        );
    }
}
