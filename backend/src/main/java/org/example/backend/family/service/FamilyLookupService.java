
package org.example.backend.family.service;

import lombok.RequiredArgsConstructor;

import org.example.backend.family.entity.FamilyMember;
import org.example.backend.family.entity.FamilyRelationship;
import org.example.backend.family.entity.RelationshipType;

import org.example.backend.family.repository.FamilyMemberRepository;
import org.example.backend.family.repository.FamilyRelationshipRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.Period;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class FamilyLookupService {

    private final FamilyMemberRepository familyMemberRepository;

    private final FamilyRelationshipRepository familyRelationshipRepository;

    // ==========================================
    // 1. GET ALL FAMILY MEMBERS
    // ==========================================

    public List<FamilyMember> getAllFamilyMembers(Long ownerUserId) {

        return familyMemberRepository.findByOwnerUserId(ownerUserId);
    }

    // ==========================================
    // 2. GET TOTAL FAMILY MEMBER COUNT
    // ==========================================

    public long getFamilyMemberCount(Long ownerUserId) {

        return familyMemberRepository.countByOwnerUserId(ownerUserId);
    }

    // ==========================================
    // 3. GET COMPLETE FAMILY DETAILS
    // ==========================================

    public List<FamilyMember> getCompleteFamilyDetails(Long ownerUserId) {

        return familyMemberRepository.findByOwnerUserId(ownerUserId);
    }

    // ==========================================
    // 4. GET ONE MEMBER BY ID
    // ==========================================

    public Optional<FamilyMember> getMemberById(
            Long ownerUserId,
            Long memberId
    ) {

        return familyMemberRepository
                .findByIdAndOwnerUserId(memberId, ownerUserId);
    }

    // ==========================================
    // 5. SEARCH BY NAME OR ALIAS
    // ==========================================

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
                                ownerUserId, search
                        );

        List<FamilyMember> aliasMatches =
                familyMemberRepository
                        .findByOwnerUserIdAndAliasesContainingIgnoreCase(
                                ownerUserId, search
                        );

        Map<Long, FamilyMember> uniqueMembers = new LinkedHashMap<>();

        for (FamilyMember member : nameMatches) {
            uniqueMembers.put(member.getId(), member);
        }

        for (FamilyMember member : aliasMatches) {
            uniqueMembers.putIfAbsent(member.getId(), member);
        }

        return List.copyOf(uniqueMembers.values());
    }

    // ==========================================
    // 6. FIND ONE MEMBER BY NAME OR ALIAS
    // ==========================================

    public Optional<FamilyMember> findOneFamilyMember(
            Long ownerUserId,
            String keyword
    ) {

        List<FamilyMember> members =
                findFamilyMembers(ownerUserId, keyword);

        if (members.size() == 1) {
            return Optional.of(members.get(0));
        }

        return Optional.empty();
    }

    // ==========================================
    // 7. SEARCH BY PHONE NUMBER
    // ==========================================

    public List<FamilyMember> findByPhoneNumber(
            Long ownerUserId,
            String phoneNumber
    ) {

        if (phoneNumber == null || phoneNumber.isBlank()) {
            return List.of();
        }

        return familyMemberRepository
                .findByOwnerUserIdAndPhoneNumberContaining(
                        ownerUserId,
                        phoneNumber.trim()
                );
    }

    // ==========================================
    // 8. SEARCH BY WHATSAPP NUMBER
    // ==========================================

    public List<FamilyMember> findByWhatsappNumber(
            Long ownerUserId,
            String whatsappNumber
    ) {

        if (whatsappNumber == null || whatsappNumber.isBlank()) {
            return List.of();
        }

        return familyMemberRepository
                .findByOwnerUserIdAndWhatsappNumberContaining(
                        ownerUserId,
                        whatsappNumber.trim()
                );
    }

    // ==========================================
    // 9. SEARCH BY RELATIONSHIP
    // ==========================================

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

    // ==========================================
    // 10. GET MEMBER RELATIONSHIP
    // ==========================================

    public Optional<RelationshipType> getMemberRelationship(
            Long ownerUserId,
            Long memberId
    ) {

        return familyRelationshipRepository
                .findByFamilyMemberIdAndFamilyMemberOwnerUserId(
                        memberId,
                        ownerUserId
                )
                .map(FamilyRelationship::getRelationship);
    }

    // ==========================================
    // 11. GET MEMBER AGE
    // ==========================================

    public Optional<Integer> getMemberAge(
            Long ownerUserId,
            Long memberId
    ) {

        return getMemberById(ownerUserId, memberId)
                .filter(member -> member.getDateOfBirth() != null)
                .map(member -> Period.between(
                        member.getDateOfBirth(),
                        LocalDate.now()
                ).getYears());
    }

    // ==========================================
    // 12. GET MARRIAGE DURATION
    // ==========================================

    public Optional<Period> getMarriageDuration(
            Long ownerUserId,
            Long memberId
    ) {

        return getMemberById(ownerUserId, memberId)
                .filter(member -> member.getAnniversaryDate() != null)
                .map(member -> Period.between(
                        member.getAnniversaryDate(),
                        LocalDate.now()
                ));
    }

    // ==========================================
    // 13. GET UPCOMING BIRTHDAYS
    // ==========================================

    public List<FamilyMember> findUpcomingBirthdays(
            Long ownerUserId,
            int days
    ) {

        return findUpcomingDates(
                getAllFamilyMembers(ownerUserId),
                days,
                true
        );
    }

    // ==========================================
    // 14. GET UPCOMING ANNIVERSARIES
    // ==========================================

    public List<FamilyMember> findUpcomingAnniversaries(
            Long ownerUserId,
            int days
    ) {

        return findUpcomingDates(
                getAllFamilyMembers(ownerUserId),
                days,
                false
        );
    }

    // ==========================================
    // 15. GET BIRTHDAYS TODAY
    // ==========================================

    public List<FamilyMember> findBirthdaysToday(Long ownerUserId) {

        LocalDate today = LocalDate.now();

        return getAllFamilyMembers(ownerUserId)
                .stream()
                .filter(member -> member.getDateOfBirth() != null)
                .filter(member -> isSameMonthAndDay(
                        member.getDateOfBirth(), today
                ))
                .toList();
    }

    // ==========================================
    // 16. GET ANNIVERSARIES TODAY
    // ==========================================

    public List<FamilyMember> findAnniversariesToday(Long ownerUserId) {

        LocalDate today = LocalDate.now();

        return getAllFamilyMembers(ownerUserId)
                .stream()
                .filter(member -> member.getAnniversaryDate() != null)
                .filter(member -> isSameMonthAndDay(
                        member.getAnniversaryDate(), today
                ))
                .toList();
    }

    // ==========================================
    // 17. GET UPCOMING DATE LIST
    // ==========================================

    private List<FamilyMember> findUpcomingDates(
            List<FamilyMember> members,
            int days,
            boolean birthday
    ) {

        if (days < 0) {
            return List.of();
        }

        LocalDate today = LocalDate.now();

        return members.stream()
                .filter(member -> {

                    LocalDate savedDate = birthday
                            ? member.getDateOfBirth()
                            : member.getAnniversaryDate();

                    return savedDate != null
                            && getNextOccurrence(savedDate, today)
                            .isAfter(today)
                            && !getNextOccurrence(savedDate, today)
                            .isAfter(today.plusDays(days));
                })
                .sorted(Comparator.comparing(member ->

                        getNextOccurrence(
                                birthday
                                        ? member.getDateOfBirth()
                                        : member.getAnniversaryDate(),
                                today
                        )
                ))
                .toList();
    }

    // ==========================================
    // 18. GET NEXT BIRTHDAY / ANNIVERSARY DATE
    // ==========================================

    public LocalDate getNextOccurrence(
            LocalDate savedDate,
            LocalDate today
    ) {

        LocalDate nextDate;

        try {
            nextDate = savedDate.withYear(today.getYear());
        } catch (java.time.DateTimeException e) {
            // Handles February 29 in non-leap years.
            nextDate = savedDate.withDayOfMonth(28)
                    .withYear(today.getYear());
        }

        if (nextDate.isBefore(today)) {
            try {
                nextDate = nextDate.plusYears(1);
            } catch (java.time.DateTimeException e) {
                nextDate = LocalDate.of(
                        today.getYear() + 1,
                        2,
                        28
                );
            }
        }

        return nextDate;
    }

    // ==========================================
    // 19. CALCULATE AGE FROM DATE OF BIRTH
    // ==========================================

    public Optional<Period> getExactAge(
            Long ownerUserId,
            Long memberId
    ) {

        return getMemberById(ownerUserId, memberId)
                .filter(member -> member.getDateOfBirth() != null)
                .map(member -> Period.between(
                        member.getDateOfBirth(),
                        LocalDate.now()
                ));
    }

    // ==========================================
    // 20. GET ALL MEMBERS WITH BIRTHDAYS
    // ==========================================

    public List<FamilyMember> getMembersWithBirthdays(Long ownerUserId) {

        return getAllFamilyMembers(ownerUserId)
                .stream()
                .filter(member -> member.getDateOfBirth() != null)
                .toList();
    }

    // ==========================================
    // 21. GET ALL MEMBERS WITH ANNIVERSARIES
    // ==========================================

    public List<FamilyMember> getMembersWithAnniversaries(
            Long ownerUserId
    ) {

        return getAllFamilyMembers(ownerUserId)
                .stream()
                .filter(member -> member.getAnniversaryDate() != null)
                .toList();
    }

    // ==========================================
    // 22. GROUP MEMBERS BY RELATIONSHIP
    // ==========================================

    public Map<RelationshipType, List<FamilyMember>>
    getFamilyGroupedByRelationship(Long ownerUserId) {

        Map<RelationshipType, List<FamilyMember>> grouped =
                new LinkedHashMap<>();

        List<FamilyRelationship> relationships =
                familyRelationshipRepository
                        .findAll();

        for (FamilyRelationship relationship : relationships) {

            FamilyMember member = relationship.getFamilyMember();

            if (!member.getOwnerUserId().equals(ownerUserId)) {
                continue;
            }

            grouped.computeIfAbsent(
                    relationship.getRelationship(),
                    key -> new ArrayList<>()
            ).add(member);
        }

        return grouped;
    }

    // ==========================================
    // 23. DATE COMPARISON
    // ==========================================

    private boolean isSameMonthAndDay(
            LocalDate savedDate,
            LocalDate today
    ) {

        return savedDate.getMonthValue() == today.getMonthValue()
                && savedDate.getDayOfMonth() == today.getDayOfMonth();
    }
}
