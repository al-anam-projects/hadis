
package org.example.backend.register.repository;

import java.util.List;
import java.util.Optional;

import org.example.backend.register.entity.Users;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepo extends JpaRepository<Users, Long> {

    // Find active user by email
    Optional<Users> findByEmailOrPhoneNumberAndDeletedAtIsNull(String email,String phoneNumber);

    // Find all inactive users
    List<Users> findByDeletedAtIsNotNull();

    // Find active user by phone number
    Optional<Users> findByPhoneNumberAndDeletedAtIsNull(String phoneNumber);

    Optional<Users> findByIdAndDeletedAtIsNull(Long id);
}
