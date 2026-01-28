package com.shankar.usermanagement.enums;

/**
 * Types of transactions in the SmartPay system.
 */
public enum TransactionType {
    CREDIT("Credit", "CR"),
    DEBIT("Debit", "DR"),
    TRANSFER("Fund Transfer", "TF"),
    BILL_PAYMENT("Bill Payment", "BP"),
    QR_PAYMENT("QR Payment", "QR"),
    MOBILE_RECHARGE("Mobile Recharge", "MR"),
    ATM_WITHDRAWAL("ATM Withdrawal", "ATM"),
    DEPOSIT("Deposit", "DEP"),
    INTEREST_CREDIT("Interest Credit", "INT"),
    REFUND("Refund", "REF"),
    REVERSAL("Reversal", "REV"),
    CASHBACK("Cashback", "CB");

    private final String displayName;
    private final String code;

    TransactionType(String displayName, String code) {
        this.displayName = displayName;
        this.code = code;
    }

    public String getDisplayName() {
        return displayName;
    }

    public String getCode() {
        return code;
    }
}
