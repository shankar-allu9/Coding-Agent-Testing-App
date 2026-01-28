package com.shankar.usermanagement.dto;

import com.shankar.usermanagement.enums.PaymentMode;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

/**
 * Request DTO for fund transfer operations.
 */
public record FundTransferRequest(
    @NotNull(message = "Source account number is required")
    @Size(min = 10, max = 16, message = "Invalid source account number")
    String sourceAccountNumber,

    @NotNull(message = "Destination account number is required")
    @Size(min = 10, max = 20, message = "Invalid destination account number")
    String destinationAccountNumber,

    @Size(max = 11, message = "Invalid IFSC code")
    String destinationIfscCode,

    @NotNull(message = "Amount is required")
    @DecimalMin(value = "1.00", message = "Minimum transfer amount is 1.00")
    @DecimalMax(value = "10000000.00", message = "Maximum transfer amount is 10000000.00")
    BigDecimal amount,

    @NotNull(message = "Payment mode is required")
    PaymentMode paymentMode,

    @Size(max = 100, message = "Beneficiary name too long")
    String beneficiaryName,

    @Size(max = 500, message = "Remarks too long")
    String remarks,

    @NotNull(message = "Transaction PIN is required")
    @Size(min = 4, max = 6, message = "Invalid transaction PIN")
    String transactionPin
) {}
