package com.shankar.usermanagement.enums;

/**
 * Payment modes supported by SmartPay.
 */
public enum PaymentMode {
    IMPS("IMPS", "Immediate Payment Service", true, 200000.00, 0.0),
    NEFT("NEFT", "National Electronic Funds Transfer", false, 10000000.00, 2.50),
    RTGS("RTGS", "Real Time Gross Settlement", true, 100000000.00, 25.00),
    UPI("UPI", "Unified Payments Interface", true, 100000.00, 0.0),
    INTERNAL("Internal", "Within Bank Transfer", true, 50000000.00, 0.0),
    SWIFT("SWIFT", "International Wire Transfer", false, 100000000.00, 500.00),
    CHEQUE("Cheque", "Cheque Payment", false, 10000000.00, 5.00);

    private final String code;
    private final String displayName;
    private final boolean instant;
    private final double maxLimit;
    private final double transactionFee;

    PaymentMode(String code, String displayName, boolean instant, double maxLimit, double transactionFee) {
        this.code = code;
        this.displayName = displayName;
        this.instant = instant;
        this.maxLimit = maxLimit;
        this.transactionFee = transactionFee;
    }

    public String getCode() {
        return code;
    }

    public String getDisplayName() {
        return displayName;
    }

    public boolean isInstant() {
        return instant;
    }

    public double getMaxLimit() {
        return maxLimit;
    }

    public double getTransactionFee() {
        return transactionFee;
    }
}
