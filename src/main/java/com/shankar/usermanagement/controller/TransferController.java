package com.shankar.usermanagement.controller;

import com.shankar.usermanagement.dto.*;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.entity.Transaction;
import com.shankar.usermanagement.service.CustomerService;
import com.shankar.usermanagement.service.TransactionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for Fund Transfer operations.
 */
@RestController
@RequestMapping("/api/v1/transfer")
@Tag(name = "Fund Transfer", description = "Money transfer APIs - IMPS, NEFT, RTGS, UPI")
public class TransferController {

    private final TransactionService transactionService;
    private final CustomerService customerService;

    public TransferController(TransactionService transactionService, CustomerService customerService) {
        this.transactionService = transactionService;
        this.customerService = customerService;
    }

    /**
     * Transfer funds to another account.
     */
    @PostMapping
    @Operation(summary = "Transfer funds", description = "Transfer money using IMPS/NEFT/RTGS/UPI")
    public ResponseEntity<ApiResponse<FundTransferResponse>> transferFunds(
            @RequestHeader("X-Customer-ID") String customerId,
            @Valid @RequestBody FundTransferRequest request) {
        
        Customer customer = customerService.getCustomerById(customerId)
            .orElse(null);
        
        if (customer == null) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error("Customer not found", "CUSTOMER_NOT_FOUND"));
        }

        FundTransferResponse response = transactionService.transferFunds(request, customer);
        
        if (response.status() == com.shankar.usermanagement.enums.TransactionStatus.FAILED) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error(response.message(), "TRANSFER_FAILED"));
        }

        return ResponseEntity.ok(ApiResponse.success("Transfer successful", response));
    }

    /**
     * Get transaction by reference number.
     */
    @GetMapping("/{referenceNumber}")
    @Operation(summary = "Get transaction status", description = "Check status of a transfer by reference number")
    public ResponseEntity<ApiResponse<TransactionResponse>> getTransactionStatus(
            @PathVariable String referenceNumber) {
        
        return transactionService.getTransactionByReference(referenceNumber)
            .map(txn -> ResponseEntity.ok(ApiResponse.success(TransactionResponse.from(txn))))
            .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Get transaction history for an account.
     */
    @GetMapping("/history/{accountNumber}")
    @Operation(summary = "Get transaction history", description = "Retrieve transaction history for an account")
    public ResponseEntity<ApiResponse<Page<TransactionResponse>>> getTransactionHistory(
            @PathVariable String accountNumber,
            @Parameter(description = "Page number (0-based)") @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Page size") @RequestParam(defaultValue = "10") int size) {
        
        Page<Transaction> transactions = transactionService.getTransactionHistory(accountNumber, page, size);
        Page<TransactionResponse> response = transactions.map(TransactionResponse::from);
        
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    /**
     * Get all transactions for a customer.
     */
    @GetMapping("/customer/{customerId}")
    @Operation(summary = "Get customer transactions", description = "Retrieve all transactions for a customer")
    public ResponseEntity<ApiResponse<Page<TransactionResponse>>> getCustomerTransactions(
            @PathVariable String customerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Page<Transaction> transactions = transactionService.getCustomerTransactions(customerId, page, size);
        Page<TransactionResponse> response = transactions.map(TransactionResponse::from);
        
        return ResponseEntity.ok(ApiResponse.success(response));
    }
}
