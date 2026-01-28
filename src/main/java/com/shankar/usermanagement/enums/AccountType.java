package com.shankar.usermanagement.enums;

/**
 * Types of bank accounts supported by SmartPay.
 */
public enum AccountType {
    SAVINGS("Savings Account", "SA", 0.04),
    CURRENT("Current Account", "CA", 0.0),
    SALARY("Salary Account", "SL", 0.035),
    FIXED_DEPOSIT("Fixed Deposit", "FD", 0.07),
    RECURRING_DEPOSIT("Recurring Deposit", "RD", 0.065),
    NRI("NRI Account", "NR", 0.055),
    BUSINESS("Business Account", "BA", 0.02);

    private final String displayName;
    private final String code;
    private final double interestRate;

    AccountType(String displayName, String code, double interestRate) {
        this.displayName = displayName;
        this.code = code;
        this.interestRate = interestRate;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getCode() {
        return code;
    }

    public double getInterestRate() {
        return interestRate;
    }
}
