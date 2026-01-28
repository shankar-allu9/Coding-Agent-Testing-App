package com.shankar.usermanagement.controller;

import com.shankar.usermanagement.dto.*;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.entity.ScheduledPayment;
import com.shankar.usermanagement.service.CustomerService;
import com.shankar.usermanagement.service.ScheduledPaymentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * REST Controller for Scheduled Payment operations.
 */
@RestController
@RequestMapping("/api/v1/scheduled-payments")
@Tag(name = "Scheduled Payments", description = "Future-dated and recurring payment APIs")
public class ScheduledPaymentController {

    private final ScheduledPaymentService scheduledPaymentService;
    private final CustomerService customerService;

    public ScheduledPaymentController(ScheduledPaymentService scheduledPaymentService, 
                                       CustomerService customerService) {
        this.scheduledPaymentService = scheduledPaymentService;
        this.customerService = customerService;
    }

    /**
     * Create a scheduled payment.
     */
    @PostMapping
    @Operation(summary = "Schedule payment", description = "Create a future-dated or recurring payment")
    public ResponseEntity<ApiResponse<ScheduledPaymentResponse>> createScheduledPayment(
            @RequestHeader("X-Customer-ID") String customerId,
            @Valid @RequestBody SchedulePaymentRequest request) {
        
        Customer customer = customerService.getCustomerById(customerId)
            .orElse(null);
        
        if (customer == null) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error("Customer not found", "CUSTOMER_NOT_FOUND"));
        }

        try {
            ScheduledPayment payment = scheduledPaymentService.createScheduledPayment(request, customer);
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Payment scheduled successfully", toResponse(payment)));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error(e.getMessage(), "VALIDATION_ERROR"));
        }
    }

    /**
     * Get scheduled payments for a customer.
     */
    @GetMapping
    @Operation(summary = "Get scheduled payments", description = "Retrieve all scheduled payments")
    public ResponseEntity<ApiResponse<List<ScheduledPaymentResponse>>> getScheduledPayments(
            @RequestHeader("X-Customer-ID") String customerId) {
        
        List<ScheduledPaymentResponse> payments = scheduledPaymentService.getScheduledPayments(customerId)
            .stream()
            .map(this::toResponse)
            .collect(Collectors.toList());

        return ResponseEntity.ok(ApiResponse.success(payments));
    }

    /**
     * Get scheduled payment details.
     */
    @GetMapping("/{referenceNumber}")
    @Operation(summary = "Get scheduled payment", description = "Get scheduled payment details")
    public ResponseEntity<ApiResponse<ScheduledPaymentResponse>> getScheduledPayment(
            @PathVariable String referenceNumber) {
        
        return scheduledPaymentService.getScheduledPaymentByReference(referenceNumber)
            .map(p -> ResponseEntity.ok(ApiResponse.success(toResponse(p))))
            .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Cancel a scheduled payment.
     */
    @DeleteMapping("/{referenceNumber}")
    @Operation(summary = "Cancel scheduled payment", description = "Cancel a scheduled payment")
    public ResponseEntity<ApiResponse<Void>> cancelScheduledPayment(
            @RequestHeader("X-Customer-ID") String customerId,
            @PathVariable String referenceNumber) {
        
        ScheduledPayment payment = scheduledPaymentService.getScheduledPaymentByReference(referenceNumber)
            .orElse(null);
        
        if (payment == null) {
            return ResponseEntity.notFound().build();
        }

        // Verify ownership
        if (!payment.getCustomer().getCustomerId().equals(customerId)) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN)
                .body(ApiResponse.error("Unauthorized", "FORBIDDEN"));
        }

        scheduledPaymentService.cancelScheduledPayment(payment);
        return ResponseEntity.ok(ApiResponse.success("Scheduled payment cancelled", null));
    }

    private ScheduledPaymentResponse toResponse(ScheduledPayment payment) {
        return new ScheduledPaymentResponse(
            payment.getScheduleReferenceNumber(),
            maskAccount(payment.getSourceAccount().getAccountNumber()),
            payment.getDestinationAccountNumber() != null ? 
                maskAccount(payment.getDestinationAccountNumber()) : null,
            payment.getBeneficiaryName(),
            payment.getAmount(),
            payment.getPaymentMode().getDisplayName(),
            payment.getScheduledDate(),
            payment.getStatus().getDisplayName(),
            payment.isRecurring(),
            payment.getRecurringFrequency(),
            payment.getRecurringEndDate(),
            payment.getExecutedCount(),
            payment.getRemarks()
        );
    }

    private String maskAccount(String accountNumber) {
        if (accountNumber != null && accountNumber.length() > 4) {
            return "****" + accountNumber.substring(accountNumber.length() - 4);
        }
        return accountNumber;
    }

    public record ScheduledPaymentResponse(
        String referenceNumber,
        String sourceAccount,
        String destinationAccount,
        String beneficiaryName,
        java.math.BigDecimal amount,
        String paymentMode,
        java.time.LocalDate scheduledDate,
        String status,
        boolean isRecurring,
        String recurringFrequency,
        java.time.LocalDate recurringEndDate,
        Integer executedCount,
        String remarks
    ) {}
}
