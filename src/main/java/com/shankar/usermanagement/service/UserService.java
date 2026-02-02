package com.shankar.usermanagement.service;

import com.shankar.usermanagement.dto.UserRegistrationRequest;
import com.shankar.usermanagement.entity.User;
import com.shankar.usermanagement.exception.EmailAlreadyExistsException;
import com.shankar.usermanagement.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for User operations.
 * 
 * Contains business logic for user management including registration.
 */
@Service
@Transactional
public class UserService {

    private static final Logger log = LoggerFactory.getLogger(UserService.class);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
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

    /**
     * Register a new user.
     * 
     * SCRUM-6 Implementation:
     * 1. Validate email uniqueness
     * 2. Hash password with BCrypt
     * 3. Create and save user
     * 
     * @param request the registration request containing user details
     * @return the created User entity
     * @throws EmailAlreadyExistsException if email is already registered
     */
    public User registerUser(UserRegistrationRequest request) {
        log.info("Registering new user with email: {}", request.email());

        // Validate email uniqueness per SCRUM-6 requirement #2
        if (emailExists(request.email())) {
            log.warn("Registration failed: email already exists - {}", request.email());
            throw new EmailAlreadyExistsException(request.email());
        }

        // Hash password with BCrypt per SCRUM-6 requirement #3
        String hashedPassword = passwordEncoder.encode(request.password());

        // Build user entity
        User user = User.builder()
                .email(request.email())
                .passwordHash(hashedPassword)
                .firstName(request.firstName())
                .lastName(request.lastName())
                .build();

        User savedUser = userRepository.save(user);
        log.info("User registered successfully with id: {}", savedUser.getId());

        return savedUser;
    }
}
