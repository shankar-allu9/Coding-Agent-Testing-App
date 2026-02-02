package com.shankar.usermanagement.dto;

import com.shankar.usermanagement.entity.User;

import java.time.Instant;

/**
 * Response DTO for user data.
 * 
 * Returns user information WITHOUT password hash per SCRUM-6 requirements.
 * Uses record for immutability and clean API.
 */
public record UserResponse(
    Long id,
    String email,
    String firstName,
    String lastName,
    Instant createdAt,
    boolean active
) {
    /**
     * Factory method to create UserResponse from User entity.
     * Excludes sensitive data (password hash).
     * 
     * @param user the User entity
     * @return UserResponse without sensitive fields
     */
    public static UserResponse fromEntity(User user) {
        return new UserResponse(
            user.getId(),
            user.getEmail(),
            user.getFirstName(),
            user.getLastName(),
            user.getCreatedAt(),
            user.isActive()
        );
    }
}
