package com.shankar.usermanagement.enums;

/**
 * Status of transactions in the SmartPay system.
 */
public enum TransactionStatus {
    PENDING("Pending", "Transaction is being processed"),
    PROCESSING("Processing", "Transaction is in progress"),
    SUCCESS("Success", "Transaction completed successfully"),
    FAILED("Failed", "Transaction failed"),
    CANCELLED("Cancelled", "Transaction was cancelled"),
    REVERSED("Reversed", "Transaction was reversed"),
    ON_HOLD("On Hold", "Transaction is on hold for verification"),
    SCHEDULED("Scheduled", "Transaction is scheduled for future execution");

    private final String displayName;
    private final String description;

    TransactionStatus(String displayName, String description) {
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
