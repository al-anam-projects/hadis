package org.example.backend.register.controller;


import org.example.backend.register.dto.RegisterRequestDTO;
import org.example.backend.register.entity.Users;
import org.example.backend.register.service.RegisterService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/hadis")
public class RegisterController {

    private RegisterService registerService;

    public RegisterController(RegisterService registerService){

        this.registerService=registerService;

    }


    //------------- register the new user ---------------
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping("/register")
    public ResponseEntity<Users> registerNewUser(@RequestBody RegisterRequestDTO requestDTO){

        Users user = registerService.registerUser(requestDTO);

        return  ResponseEntity.status(HttpStatus.CREATED).body(user);

    }


}
