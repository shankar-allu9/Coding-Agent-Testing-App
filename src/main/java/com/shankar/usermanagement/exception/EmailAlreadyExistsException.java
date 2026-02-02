package com.shankar.usermanagement.exception;

/**
 * Exception thrown when attempting to register with an email that already exists.
 * 
 * Per SCRUM-6 requirement: Validate email uniqueness.
 */
public class EmailAlreadyExistsException extends RuntimeException {

    private final String email;

    public EmailAlreadyExistsException(String email) {
        super("Email already registered: " + email);
        this.email = email;
    }

    public String getEmail() {
        return email;
    }
}
