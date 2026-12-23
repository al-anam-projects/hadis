package org.example.backend.auth.service;

import org.example.backend.auth.dto.PinAuthRequestDTO;
import org.example.backend.register.entity.Users;
import org.example.backend.register.repository.UserRepo;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class PinAuthService {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    public PinAuthService(
            UserRepo userRepo,
            PasswordEncoder passwordEncoder) {

        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    public Users authenticateWithPin(
            PinAuthRequestDTO pinAuthRequestDTO) {

        String phone = pinAuthRequestDTO.getPhone().trim();
        String pin = pinAuthRequestDTO.getPin().trim();

        // Find user using phone number
        Users user = userRepo
                .findByPhoneNumberAndDeletedAtIsNull(phone)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        // Get encoded PIN from database
        String encodedPin = user.getPinNumber();

        // Verify PIN
        if (encodedPin == null ||
                !passwordEncoder.matches(pin, encodedPin)) {

            throw new RuntimeException("Invalid PIN Number");
        }

        return user;
    }
}