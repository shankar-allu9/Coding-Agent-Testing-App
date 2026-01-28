package com.shankar.usermanagement.dto;

import java.time.Instant;

/**
 * Response DTO for beneficiary information.
 */
public record BeneficiaryResponse(
    Long id,
    String beneficiaryName,
    String nickName,
    String maskedAccountNumber,
    String ifscCode,
    String bankName,
    String branchName,
    String mobileNumber,
    boolean verified,
    boolean neftEnabled,
    boolean impsEnabled,
    boolean rtgsEnabled,
    Instant createdAt,
    boolean active
) {
    public static BeneficiaryResponse from(com.shankar.usermanagement.entity.Beneficiary beneficiary) {
        return new BeneficiaryResponse(
            beneficiary.getId(),
            beneficiary.getBeneficiaryName(),
            beneficiary.getNickName(),
            beneficiary.getMaskedAccountNumber(),
            beneficiary.getIfscCode(),
            beneficiary.getBankName(),
            beneficiary.getBranchName(),
            beneficiary.getMobileNumber(),
            beneficiary.isVerified(),
            beneficiary.isNeftEnabled(),
            beneficiary.isImpsEnabled(),
            beneficiary.isRtgsEnabled(),
            beneficiary.getCreatedAt(),
            beneficiary.isActive()
        );
    }
}
