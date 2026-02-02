package com.shankar.usermanagement.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.shankar.usermanagement.dto.UserRegistrationRequest;
import com.shankar.usermanagement.entity.User;
import com.shankar.usermanagement.exception.EmailAlreadyExistsException;
import com.shankar.usermanagement.service.UserService;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import com.shankar.usermanagement.config.SecurityConfig;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

/**
 * Controller tests for User Registration endpoint.
 * 
 * Tests SCRUM-6 API requirements:
 * - POST /api/v1/users/register
 * - Request/Response validation
 * - Error handling
 */
@WebMvcTest(UserController.class)
@Import(SecurityConfig.class)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private UserService userService;

    @Nested
    @DisplayName("POST /api/v1/users/register")
    class RegisterEndpointTests {

        @Test
        @DisplayName("Should return 201 Created for valid registration")
        void shouldReturnCreatedForValidRegistration() throws Exception {
            // Given
            UserRegistrationRequest request = new UserRegistrationRequest(
                    "newuser@example.com",
                    "securePassword123",
                    "John",
                    "Doe"
            );

            User mockUser = User.builder()
                    .email(request.email())
                    .passwordHash("hashedPassword")
                    .firstName(request.firstName())
                    .lastName(request.lastName())
                    .build();

            when(userService.registerUser(any(UserRegistrationRequest.class))).thenReturn(mockUser);

            // When/Then
            mockMvc.perform(post("/api/v1/users/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.success").value(true))
                    .andExpect(jsonPath("$.message").value("User registered successfully"))
                    .andExpect(jsonPath("$.data.email").value(request.email()))
                    .andExpect(jsonPath("$.data.firstName").value(request.firstName()))
                    .andExpect(jsonPath("$.data.lastName").value(request.lastName()));
        }

        @Test
        @DisplayName("Should not expose password hash in response")
        void shouldNotExposePasswordHashInResponse() throws Exception {
            // Given
            UserRegistrationRequest request = new UserRegistrationRequest(
                    "secure@example.com",
                    "myPassword123",
                    "Test",
                    "User"
            );

            User mockUser = User.builder()
                    .email(request.email())
                    .passwordHash("$2a$10$secretHash")
                    .firstName(request.firstName())
                    .lastName(request.lastName())
                    .build();

            when(userService.registerUser(any())).thenReturn(mockUser);

            // When/Then
            mockMvc.perform(post("/api/v1/users/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.data.passwordHash").doesNotExist())
                    .andExpect(jsonPath("$.data.password").doesNotExist());
        }

        @Test
        @DisplayName("Should return 409 Conflict when email exists")
        void shouldReturnConflictWhenEmailExists() throws Exception {
            // Given
            String existingEmail = "existing@example.com";
            UserRegistrationRequest request = new UserRegistrationRequest(
                    existingEmail,
                    "password123",
                    "Test",
                    "User"
            );

            when(userService.registerUser(any())).thenThrow(new EmailAlreadyExistsException(existingEmail));

            // When/Then
            mockMvc.perform(post("/api/v1/users/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(objectMapper.writeValueAsString(request)))
                    .andExpect(status().isConflict())
                    .andExpect(jsonPath("$.success").value(false))
                    .andExpect(jsonPath("$.errorCode").value("EMAIL_ALREADY_EXISTS"));
        }

        @Test
        @DisplayName("Should return 400 Bad Request for invalid email format")
        void shouldReturnBadRequestForInvalidEmail() throws Exception {
            // Given
            String invalidRequest = """
                {
                    "email": "not-an-email",
                    "password": "password123",
                    "firstName": "John",
                    "lastName": "Doe"
                }
                """;

            // When/Then
            mockMvc.perform(post("/api/v1/users/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(invalidRequest))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$.success").value(false))
                    .andExpect(jsonPath("$.errorCode").value("VALIDATION_ERROR"));
        }

        @Test
        @DisplayName("Should return 400 Bad Request for missing required fields")
        void shouldReturnBadRequestForMissingFields() throws Exception {
            // Given - missing email
            String invalidRequest = """
                {
                    "password": "password123",
                    "firstName": "John",
                    "lastName": "Doe"
                }
                """;

            // When/Then
            mockMvc.perform(post("/api/v1/users/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(invalidRequest))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$.success").value(false));
        }

        @Test
        @DisplayName("Should return 400 Bad Request for short password")
        void shouldReturnBadRequestForShortPassword() throws Exception {
            // Given - password less than 8 characters
            String invalidRequest = """
                {
                    "email": "user@example.com",
                    "password": "short",
                    "firstName": "John",
                    "lastName": "Doe"
                }
                """;

            // When/Then
            mockMvc.perform(post("/api/v1/users/register")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(invalidRequest))
                    .andExpect(status().isBadRequest())
                    .andExpect(jsonPath("$.success").value(false))
                    .andExpect(jsonPath("$.errorCode").value("VALIDATION_ERROR"));
        }
    }
}
