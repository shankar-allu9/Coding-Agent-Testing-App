package com.shankar.usermanagement.dto;

import com.shankar.usermanagement.enums.PaymentMode;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Request DTO for scheduling a future payment.
 */
public record SchedulePaymentRequest(
    @NotNull(message = "Source account number is required")
    String sourceAccountNumber,

    Long beneficiaryId,

    String destinationAccountNumber,

    String destinationIfscCode,

    String beneficiaryName,

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "1.00", message = "Minimum amount is 1.00")
    BigDecimal amount,

    @NotNull(message = "Payment mode is required")
    PaymentMode paymentMode,

    @NotNull(message = "Scheduled date is required")
    @FutureOrPresent(message = "Scheduled date must be today or in future")
    LocalDate scheduledDate,

    @Size(max = 500)
    String remarks,

    boolean isRecurring,

    String recurringFrequency, // WEEKLY, MONTHLY, QUARTERLY

    LocalDate recurringEndDate,

    Integer recurringCount,

    @NotNull(message = "Transaction PIN is required")
    String transactionPin
) {}
