package org.example.backend.config;


import org.example.backend.auth.filter.JwtFilter;
import org.example.backend.auth.service.UserDetailService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.ProviderManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {

    private UserDetailService userDetailService;
    private JwtFilter jwtFilter;

    public SecurityConfig(UserDetailService userDetailService,JwtFilter jwtFilter){

        this.userDetailService=userDetailService;
        this.jwtFilter = jwtFilter;
    }


    //------- password enoder ----------------
    @Bean
    public PasswordEncoder passwordEncoder(){

        return new BCryptPasswordEncoder();
    }

    // ------------ security config----------------
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http){

             http.csrf(AbstractHttpConfigurer::disable)
                .authorizeHttpRequests(auth->
                        auth.requestMatchers("/api/v1/hadis/user/login","/api/v1/hadis/user/pin-auth","/api/ai/chat").permitAll()
                                .anyRequest().authenticated()

                )
                .sessionManagement(
                        session->session.sessionCreationPolicy(SessionCreationPolicy.STATELESS));

             http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);


             return http.build();

    }

   @Bean
   public AuthenticationManager authenticationManager(){

        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userDetailService);
        provider.setPasswordEncoder(passwordEncoder());

        return new ProviderManager(provider);
   }

}
