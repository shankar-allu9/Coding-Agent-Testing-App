package com.shankar.usermanagement.enums;

/**
 * Status of bank accounts in SmartPay.
 */
public enum AccountStatus {
    ACTIVE("Active", "Account is active and operational"),
    INACTIVE("Inactive", "Account is inactive"),
    FROZEN("Frozen", "Account is frozen due to suspicious activity"),
    DORMANT("Dormant", "Account is dormant due to no transactions"),
    CLOSED("Closed", "Account has been closed"),
    PENDING_VERIFICATION("Pending Verification", "Account is pending KYC verification"),
    SUSPENDED("Suspended", "Account is temporarily suspended");

    private final String displayName;
    private final String description;

    AccountStatus(String displayName, String description) {
        this.displayName = displayName;
        this.description = description;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getDescription() {
        return description;
    }
}
