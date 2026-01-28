package com.shankar.usermanagement.dto;

import com.shankar.usermanagement.enums.BillCategory;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;

/**
 * Request DTO for bill payment operations.
 */
public record BillPaymentRequest(
    @NotNull(message = "Source account number is required")
    String sourceAccountNumber,

    @NotNull(message = "Bill category is required")
    BillCategory billCategory,

    @NotNull(message = "Biller name is required")
    @Size(max = 100, message = "Biller name too long")
    String billerName,

    @NotNull(message = "Consumer number is required")
    @Size(min = 5, max = 50, message = "Invalid consumer number")
    String consumerNumber,

    @Size(max = 100, message = "Consumer name too long")
    String consumerName,

    @NotNull(message = "Bill amount is required")
    @DecimalMin(value = "1.00", message = "Minimum bill amount is 1.00")
    @DecimalMax(value = "1000000.00", message = "Maximum bill amount is 1000000.00")
    BigDecimal billAmount,

    @Size(max = 200, message = "Remarks too long")
    String remarks,

    @NotNull(message = "Transaction PIN is required")
    String transactionPin,

    boolean setupAutoPay,

    Integer autoPayDay
) {}
