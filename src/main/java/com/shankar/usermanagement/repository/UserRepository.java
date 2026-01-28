package com.shankar.usermanagement.repository;

import com.shankar.usermanagement.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Repository for User entity operations.
 * 
 * Spring Data JPA provides standard CRUD operations.
 * Add custom query methods as needed.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Find user by email address.
     * 
     * @param email the email to search for
     * @return Optional containing user if found
     */
    Optional<User> findByEmail(String email);

    /**
     * Check if email already exists in the system.
     * 
     * @param email the email to check
     * @return true if email exists
     */
    boolean existsByEmail(String email);
}
