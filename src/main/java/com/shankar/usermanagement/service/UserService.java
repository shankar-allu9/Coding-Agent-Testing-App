package com.shankar.usermanagement.service;

import com.shankar.usermanagement.entity.User;
import com.shankar.usermanagement.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for User operations.
 * 
 * Contains business logic for user management.
 * TODO: Add more methods as per CRQ requirements.
 */
@Service
@Transactional
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Get all users.
     * 
     * @return list of all users
     */
    @Transactional(readOnly = true)
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    /**
     * Find user by ID.
     * 
     * @param id the user ID
     * @return Optional containing user if found
     */
    @Transactional(readOnly = true)
    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    /**
     * Find user by email.
     * 
     * @param email the email address
     * @return Optional containing user if found
     */
    @Transactional(readOnly = true)
    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    /**
     * Check if email is already registered.
     * 
     * @param email the email to check
     * @return true if email exists
     */
    @Transactional(readOnly = true)
    public boolean emailExists(String email) {
        return userRepository.existsByEmail(email);
    }

    /**
     * Save a user (create or update).
     * 
     * @param user the user to save
     * @return the saved user
     */
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    /**
     * Delete a user by ID.
     * 
     * @param id the user ID to delete
     */
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    // TODO: Add registration, authentication, and other methods
    // These will be implemented based on Jira CRQ requirements
}
