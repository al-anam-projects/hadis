package org.example.backend.register.service;


import org.example.backend.register.dto.RegisterRequestDTO;
import org.example.backend.register.entity.Users;
import org.example.backend.register.repository.UserRepo;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class RegisterService {

    private UserRepo userRepo;
    private PasswordEncoder passwordEncoder;

    public RegisterService(UserRepo userRepo, PasswordEncoder passwordEncoder){

        this.userRepo=userRepo;
        this.passwordEncoder=passwordEncoder;
    }



    // register user
    public Users registerUser(RegisterRequestDTO requestDTO){

        Users user = new Users();

        user.setFullName(requestDTO.getFullName());
        user.setEmail(requestDTO.getEmail());
        user.setPassword(passwordEncoder.encode(requestDTO.getPassword()));
        user.setPhoneNumber(requestDTO.getPhoneNumber());
        user.setPinNumber(passwordEncoder.encode(requestDTO.getPinNumber()));
        user.setRole(requestDTO.getRole());

        Users newUser = userRepo.save(user);
        return newUser;

    }



}
