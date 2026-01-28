package com.shankar.usermanagement.dto;

import com.shankar.usermanagement.enums.PaymentMode;
import com.shankar.usermanagement.enums.TransactionStatus;
import com.shankar.usermanagement.enums.TransactionType;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Response DTO for transaction history.
 */
public record TransactionResponse(
    String referenceNumber,
    TransactionType transactionType,
    PaymentMode paymentMode,
    TransactionStatus status,
    BigDecimal amount,
    BigDecimal fee,
    BigDecimal totalAmount,
    String currency,
    String sourceAccount,
    String destinationAccount,
    String beneficiaryName,
    String description,
    LocalDateTime transactionDate,
    LocalDateTime completedAt,
    String utrNumber,
    BigDecimal balanceAfterTransaction,
    String channel
) {
    public static TransactionResponse from(com.shankar.usermanagement.entity.Transaction txn) {
        return new TransactionResponse(
            txn.getReferenceNumber(),
            txn.getTransactionType(),
            txn.getPaymentMode(),
            txn.getStatus(),
            txn.getAmount(),
            txn.getTransactionFee(),
            txn.getTotalAmount(),
            txn.getCurrency(),
            txn.getSourceAccount() != null ? maskAccount(txn.getSourceAccount().getAccountNumber()) : null,
            txn.getMaskedDestinationAccount(),
            txn.getBeneficiaryName(),
            txn.getDescription(),
            txn.getTransactionDate(),
            txn.getCompletedAt(),
            txn.getUtrNumber(),
            txn.getBalanceAfterTransaction(),
            txn.getChannel()
        );
    }

    private static String maskAccount(String accountNumber) {
        if (accountNumber != null && accountNumber.length() > 4) {
            return "****" + accountNumber.substring(accountNumber.length() - 4);
        }
        return accountNumber;
    }
}
