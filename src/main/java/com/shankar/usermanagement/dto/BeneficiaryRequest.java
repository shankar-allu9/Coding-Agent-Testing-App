package com.shankar.usermanagement.dto;

import jakarta.validation.constraints.*;

/**
 * Request DTO for adding a new beneficiary.
 */
public record BeneficiaryRequest(
    @NotNull(message = "Beneficiary name is required")
    @Size(min = 2, max = 100, message = "Beneficiary name must be 2-100 characters")
    String beneficiaryName,

    @Size(max = 100, message = "Nickname too long")
    String nickName,

    @NotNull(message = "Account number is required")
    @Size(min = 9, max = 20, message = "Invalid account number")
    String accountNumber,

    @NotNull(message = "IFSC code is required")
    @Pattern(regexp = "^[A-Z]{4}0[A-Z0-9]{6}$", message = "Invalid IFSC code format")
    String ifscCode,

    @NotNull(message = "Bank name is required")
    @Size(max = 100, message = "Bank name too long")
    String bankName,

    @Size(max = 100, message = "Branch name too long")
    String branchName,

    @Pattern(regexp = "^[0-9]{10}$", message = "Invalid mobile number")
    String mobileNumber,

    @Email(message = "Invalid email format")
    String email,

    @NotNull(message = "Transaction PIN is required")
    String transactionPin
) {}
