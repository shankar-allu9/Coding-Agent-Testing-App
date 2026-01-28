package com.shankar.usermanagement.dto;

import com.shankar.usermanagement.enums.BillCategory;
import com.shankar.usermanagement.enums.TransactionStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;

/**
 * Response DTO for bill payment operations.
 */
public record BillPaymentResponse(
    String paymentReferenceNumber,
    String billerReferenceNumber,
    TransactionStatus status,
    BillCategory billCategory,
    String billerName,
    String consumerNumber,
    BigDecimal billAmount,
    BigDecimal convenienceFee,
    BigDecimal totalAmount,
    LocalDateTime paymentDate,
    String message,
    boolean autoPayEnabled
) {
    public static BillPaymentResponse success(String paymentRef, String billerRef, 
            BillCategory category, String billerName, String consumerNumber,
            BigDecimal billAmount, BigDecimal fee) {
        return new BillPaymentResponse(
            paymentRef, billerRef, TransactionStatus.SUCCESS,
            category, billerName, consumerNumber,
            billAmount, fee, billAmount.add(fee),
            LocalDateTime.now(),
            "Bill payment successful",
            false
        );
    }

    public static BillPaymentResponse failed(String paymentRef, String reason) {
        return new BillPaymentResponse(
            paymentRef, null, TransactionStatus.FAILED,
            null, null, null, null, null, null,
            LocalDateTime.now(), reason, false
        );
    }
}
