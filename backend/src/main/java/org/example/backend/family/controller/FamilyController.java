
package org.example.backend.family.controller;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import org.example.backend.auth.CustomUserDetails;

import org.example.backend.family.dto.FamilyMemberRequest;
import org.example.backend.family.dto.FamilyMemberResponse;

import org.example.backend.family.entity.RelationshipType;
import org.example.backend.family.service.FamilyService;

import java.util.List;

@RestController
@RequestMapping("/api/v1/hadis/family")
@RequiredArgsConstructor
@CrossOrigin(origins = {
        "http://localhost:8081",
        "http://127.0.0.1:8081"
})
public class FamilyController {

    private final FamilyService familyService;

    // ADD FAMILY MEMBER
    @PreAuthorize("isAuthenticated()")
    @PostMapping
    public ResponseEntity<FamilyMemberResponse> addFamilyMember(
            @Valid @RequestBody FamilyMemberRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {

        FamilyMemberResponse response =
                familyService.addFamilyMember(
                        userDetails.getId(),
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // GET ALL FAMILY MEMBERS
    @PreAuthorize("isAuthenticated()")
    @GetMapping
    public ResponseEntity<List<FamilyMemberResponse>> getFamilyMembers(
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {

        List<FamilyMemberResponse> response =
                familyService.getFamilyMembers(
                        userDetails.getId()
                );

        return ResponseEntity.ok(response);
    }

    // GET FAMILY MEMBERS BY RELATIONSHIP
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/relationship/{relationship}")
    public ResponseEntity<List<FamilyMemberResponse>>
    getFamilyMembersByRelationship(
            @PathVariable("relationship") RelationshipType relationship,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {

        List<FamilyMemberResponse> response =
                familyService.getFamilyMembersByRelationship(
                        userDetails.getId(),
                        relationship
                );

        return ResponseEntity.ok(response);
    }

    // SEARCH FAMILY MEMBERS
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/search")
    public ResponseEntity<List<FamilyMemberResponse>> searchFamilyMembers(
            @RequestParam("keyword") String keyword,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {

        List<FamilyMemberResponse> response =
                familyService.searchFamilyMembers(
                        userDetails.getId(),
                        keyword
                );

        return ResponseEntity.ok(response);
    }

    // UPDATE FAMILY MEMBER
    @PreAuthorize("isAuthenticated()")
    @PutMapping("/{memberId}")
    public ResponseEntity<FamilyMemberResponse> updateFamilyMember(
            @PathVariable("memberId") Long memberId,
            @Valid @RequestBody FamilyMemberRequest request,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {

        FamilyMemberResponse response =
                familyService.updateFamilyMember(
                        memberId,
                        userDetails.getId(),
                        request
                );

        return ResponseEntity.ok(response);
    }

    // DELETE FAMILY MEMBER
    @PreAuthorize("isAuthenticated()")
    @DeleteMapping("/{memberId}")
    public ResponseEntity<String> deleteFamilyMember(
            @PathVariable("memberId") Long memberId,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {

        familyService.deleteFamilyMember(
                memberId,
                userDetails.getId()
        );

        return ResponseEntity.ok(
                "Family member deleted successfully"
        );
    }
}
