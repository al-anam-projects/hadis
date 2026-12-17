package org.example.backend.auth.controller;


import org.example.backend.auth.CustomUserDetails;
import org.example.backend.auth.dto.AuthRequestDTO;
import org.example.backend.auth.util.JwtUtils;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/hadis/user")
@CrossOrigin(origins = {
        "http://localhost:8081",
        "http://127.0.0.1:8081"
})
public class AuthController {

    private AuthenticationManager authenticationManager;
    private JwtUtils jwtUtils;

    public AuthController(AuthenticationManager authenticationManager, JwtUtils jwtUtils){

        this.authenticationManager=authenticationManager;
        this.jwtUtils=jwtUtils;
    }



    //------------- login controller ---------------------
    @PostMapping("/login")
    public String generateToken(@RequestBody AuthRequestDTO authRequestDTO){

        try {
            Authentication authentication = authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(authRequestDTO.getUsername(),authRequestDTO.getPassword()));

            CustomUserDetails customUserDetails = (CustomUserDetails) authentication.getPrincipal();

            Long id = customUserDetails.getId();

            String token = jwtUtils.generateToken(id);

            return token;
        }
        catch (Exception e){
            throw  e;
        }


    }


    //------------- testing controller ---------------------
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/test")
    public String tests(){

        return "Succesfully woeking jwt";
    }
}
