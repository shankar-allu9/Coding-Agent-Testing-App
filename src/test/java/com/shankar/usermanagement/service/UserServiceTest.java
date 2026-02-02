package com.shankar.usermanagement.service;

import com.shankar.usermanagement.dto.UserRegistrationRequest;
import com.shankar.usermanagement.entity.User;
import com.shankar.usermanagement.exception.EmailAlreadyExistsException;
import com.shankar.usermanagement.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

/**
 * Unit tests for UserService.
 * 
 * Tests SCRUM-6 requirements:
 * 1. Accept email, password, firstName, lastName
 * 2. Validate email uniqueness
 * 3. Hash password with BCrypt
 * 4. Return user without password
 */
@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    private UserService userService;

    @BeforeEach
    void setUp() {
        userService = new UserService(userRepository, passwordEncoder);
    }

    @Nested
    @DisplayName("User Registration Tests")
    class RegisterUserTests {

        @Test
        @DisplayName("Should register user successfully with valid data")
        void shouldRegisterUserSuccessfully() {
            // Given
            UserRegistrationRequest request = new UserRegistrationRequest(
                    "test@example.com",
                    "securePassword123",
                    "John",
                    "Doe"
            );

            String hashedPassword = "$2a$10$hashedpassword";
            when(userRepository.existsByEmail(request.email())).thenReturn(false);
            when(passwordEncoder.encode(request.password())).thenReturn(hashedPassword);
            when(userRepository.save(any(User.class))).thenAnswer(invocation -> {
                User user = invocation.getArgument(0);
                // Simulate ID assignment
                return user;
            });

            // When
            User result = userService.registerUser(request);

            // Then
            assertThat(result).isNotNull();
            assertThat(result.getEmail()).isEqualTo(request.email());
            assertThat(result.getFirstName()).isEqualTo(request.firstName());
            assertThat(result.getLastName()).isEqualTo(request.lastName());
            assertThat(result.getPasswordHash()).isEqualTo(hashedPassword);
            assertThat(result.isActive()).isTrue();

            verify(userRepository).existsByEmail(request.email());
            verify(passwordEncoder).encode(request.password());
            verify(userRepository).save(any(User.class));
        }

        @Test
        @DisplayName("Should hash password with BCrypt encoder")
        void shouldHashPasswordWithBCrypt() {
            // Given
            String rawPassword = "mySecurePassword";
            String hashedPassword = "$2a$10$encodedPassword";
            UserRegistrationRequest request = new UserRegistrationRequest(
                    "user@example.com",
                    rawPassword,
                    "Jane",
                    "Smith"
            );

            when(userRepository.existsByEmail(anyString())).thenReturn(false);
            when(passwordEncoder.encode(rawPassword)).thenReturn(hashedPassword);
            when(userRepository.save(any(User.class))).thenAnswer(i -> i.getArgument(0));

            // When
            User result = userService.registerUser(request);

            // Then
            ArgumentCaptor<String> passwordCaptor = ArgumentCaptor.forClass(String.class);
            verify(passwordEncoder).encode(passwordCaptor.capture());
            assertThat(passwordCaptor.getValue()).isEqualTo(rawPassword);
            assertThat(result.getPasswordHash()).isEqualTo(hashedPassword);
            assertThat(result.getPasswordHash()).isNotEqualTo(rawPassword);
        }

        @Test
        @DisplayName("Should throw exception when email already exists")
        void shouldThrowExceptionWhenEmailExists() {
            // Given
            String existingEmail = "existing@example.com";
            UserRegistrationRequest request = new UserRegistrationRequest(
                    existingEmail,
                    "password123",
                    "Test",
                    "User"
            );

            when(userRepository.existsByEmail(existingEmail)).thenReturn(true);

            // When/Then
            assertThatThrownBy(() -> userService.registerUser(request))
                    .isInstanceOf(EmailAlreadyExistsException.class)
                    .hasMessageContaining(existingEmail);

            verify(userRepository).existsByEmail(existingEmail);
            verify(userRepository, never()).save(any());
            verify(passwordEncoder, never()).encode(anyString());
        }

        @Test
        @DisplayName("Should save user with all required fields")
        void shouldSaveUserWithAllFields() {
            // Given
            UserRegistrationRequest request = new UserRegistrationRequest(
                    "complete@example.com",
                    "password123",
                    "FirstName",
                    "LastName"
            );

            when(userRepository.existsByEmail(anyString())).thenReturn(false);
            when(passwordEncoder.encode(anyString())).thenReturn("hashed");
            when(userRepository.save(any(User.class))).thenAnswer(i -> i.getArgument(0));

            // When
            userService.registerUser(request);

            // Then
            ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
            verify(userRepository).save(userCaptor.capture());
            
            User savedUser = userCaptor.getValue();
            assertThat(savedUser.getEmail()).isEqualTo(request.email());
            assertThat(savedUser.getFirstName()).isEqualTo(request.firstName());
            assertThat(savedUser.getLastName()).isEqualTo(request.lastName());
            assertThat(savedUser.getPasswordHash()).isEqualTo("hashed");
            assertThat(savedUser.isActive()).isTrue();
            assertThat(savedUser.getCreatedAt()).isNotNull();
        }
    }
}
