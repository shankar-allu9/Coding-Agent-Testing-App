package com.shankar.usermanagement.dto;

import com.shankar.usermanagement.enums.AccountStatus;
import com.shankar.usermanagement.enums.AccountType;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Response DTO for account information.
 */
public record AccountResponse(
    String accountNumber,
    AccountType accountType,
    AccountStatus status,
    BigDecimal balance,
    BigDecimal availableBalance,
    BigDecimal dailyTransferLimit,
    BigDecimal dailyTransferUsed,
    BigDecimal remainingDailyLimit,
    String ifscCode,
    String branchName,
    LocalDate openingDate,
    LocalDate lastTransactionDate,
    boolean enabledForOnline,
    boolean enabledForNeft,
    boolean enabledForRtgs,
    boolean enabledForUpi,
    String customerName,
    String customerId
) {
    public static AccountResponse from(com.shankar.usermanagement.entity.Account account) {
        return new AccountResponse(
            maskAccountNumber(account.getAccountNumber()),
            account.getAccountType(),
            account.getStatus(),
            account.getBalance(),
            account.getAvailableBalance(),
            account.getDailyTransferLimit(),
            account.getDailyTransferUsed(),
            account.getDailyTransferLimit().subtract(account.getDailyTransferUsed()),
            account.getIfscCode(),
            account.getBranchName(),
            account.getOpeningDate(),
            account.getLastTransactionDate(),
            account.isEnabledForOnline(),
            account.isEnabledForNeft(),
            account.isEnabledForRtgs(),
            account.isEnabledForUpi(),
            account.getCustomer().getFullName(),
            account.getCustomer().getCustomerId()
        );
    }

    public static AccountResponse fromFull(com.shankar.usermanagement.entity.Account account) {
        return new AccountResponse(
            account.getAccountNumber(),
            account.getAccountType(),
            account.getStatus(),
            account.getBalance(),
            account.getAvailableBalance(),
            account.getDailyTransferLimit(),
            account.getDailyTransferUsed(),
            account.getDailyTransferLimit().subtract(account.getDailyTransferUsed()),
            account.getIfscCode(),
            account.getBranchName(),
            account.getOpeningDate(),
            account.getLastTransactionDate(),
            account.isEnabledForOnline(),
            account.isEnabledForNeft(),
            account.isEnabledForRtgs(),
            account.isEnabledForUpi(),
            account.getCustomer().getFullName(),
            account.getCustomer().getCustomerId()
        );
    }

    private static String maskAccountNumber(String accountNumber) {
        if (accountNumber != null && accountNumber.length() > 4) {
            return "****" + accountNumber.substring(accountNumber.length() - 4);
        }
        return accountNumber;
    }
}
