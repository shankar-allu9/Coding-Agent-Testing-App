package com.shankar.usermanagement.dto;

import com.shankar.usermanagement.enums.TransactionStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Response DTO for fund transfer operations.
 */
public record FundTransferResponse(
    String referenceNumber,
    String utrNumber,
    TransactionStatus status,
    BigDecimal amount,
    BigDecimal fee,
    BigDecimal totalDebited,
    String sourceAccount,
    String destinationAccount,
    String beneficiaryName,
    String paymentMode,
    LocalDateTime transactionDate,
    BigDecimal balanceAfterTransaction,
    String message
) {
    public static FundTransferResponse success(String referenceNumber, String utrNumber, 
            BigDecimal amount, BigDecimal fee, String sourceAccount, String destinationAccount,
            String beneficiaryName, String paymentMode, BigDecimal balanceAfter) {
        return new FundTransferResponse(
            referenceNumber, utrNumber, TransactionStatus.SUCCESS,
            amount, fee, amount.add(fee),
            maskAccount(sourceAccount), maskAccount(destinationAccount),
            beneficiaryName, paymentMode,
            LocalDateTime.now(), balanceAfter,
            "Fund transfer successful"
        );
    }

    public static FundTransferResponse pending(String referenceNumber, BigDecimal amount, 
            String sourceAccount, String destinationAccount, String paymentMode) {
        return new FundTransferResponse(
            referenceNumber, null, TransactionStatus.PROCESSING,
            amount, BigDecimal.ZERO, amount,
            maskAccount(sourceAccount), maskAccount(destinationAccount),
            null, paymentMode,
            LocalDateTime.now(), null,
            "Transaction is being processed"
        );
    }

    public static FundTransferResponse failed(String referenceNumber, String reason) {
        return new FundTransferResponse(
            referenceNumber, null, TransactionStatus.FAILED,
            null, null, null, null, null, null, null,
            LocalDateTime.now(), null, reason
        );
    }

    private static String maskAccount(String accountNumber) {
        if (accountNumber != null && accountNumber.length() > 4) {
            return "****" + accountNumber.substring(accountNumber.length() - 4);
        }
        return accountNumber;
    }
}
