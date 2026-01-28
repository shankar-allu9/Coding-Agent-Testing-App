package com.shankar.usermanagement.dto;

import java.time.LocalDate;

/**
 * Response DTO for customer profile information.
 */
public record CustomerProfileResponse(
    String customerId,
    String firstName,
    String lastName,
    String fullName,
    String email,
    String mobileNumber,
    LocalDate dateOfBirth,
    String gender,
    String maskedPan,
    String maskedAadhaar,
    String address,
    String city,
    String state,
    String pincode,
    String country,
    String occupation,
    String incomeRange,
    boolean kycVerified,
    boolean mobileVerified,
    boolean emailVerified,
    boolean twoFactorEnabled,
    String preferredLanguage,
    java.time.Instant lastLoginAt,
    int totalAccounts
) {
    public static CustomerProfileResponse from(com.shankar.usermanagement.entity.Customer customer, int accountCount) {
        return new CustomerProfileResponse(
            customer.getCustomerId(),
            customer.getFirstName(),
            customer.getLastName(),
            customer.getFullName(),
            maskEmail(customer.getEmail()),
            maskMobile(customer.getMobileNumber()),
            customer.getDateOfBirth(),
            customer.getGender(),
            customer.getMaskedPan(),
            customer.getMaskedAadhaar(),
            customer.getAddress(),
            customer.getCity(),
            customer.getState(),
            customer.getPincode(),
            customer.getCountry(),
            customer.getOccupation(),
            customer.getIncomeRange(),
            customer.isKycVerified(),
            customer.isMobileVerified(),
            customer.isEmailVerified(),
            customer.isTwoFactorEnabled(),
            customer.getPreferredLanguage(),
            customer.getLastLoginAt(),
            accountCount
        );
    }

    private static String maskEmail(String email) {
        if (email != null && email.contains("@")) {
            int atIndex = email.indexOf("@");
            if (atIndex > 2) {
                return email.substring(0, 2) + "****" + email.substring(atIndex);
            }
        }
        return email;
    }

    private static String maskMobile(String mobile) {
        if (mobile != null && mobile.length() >= 10) {
            return "******" + mobile.substring(mobile.length() - 4);
        }
        return mobile;
    }
}
