package com.shankar.usermanagement.controller;

import com.shankar.usermanagement.dto.*;
import com.shankar.usermanagement.entity.Beneficiary;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.service.BeneficiaryService;
import com.shankar.usermanagement.service.CustomerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * REST Controller for Beneficiary management.
 */
@RestController
@RequestMapping("/api/v1/beneficiaries")
@Tag(name = "Beneficiaries", description = "Beneficiary management APIs")
public class BeneficiaryController {

    private final BeneficiaryService beneficiaryService;
    private final CustomerService customerService;

    public BeneficiaryController(BeneficiaryService beneficiaryService, CustomerService customerService) {
        this.beneficiaryService = beneficiaryService;
        this.customerService = customerService;
    }

    /**
     * Get all beneficiaries for a customer.
     */
    @GetMapping("/customer/{customerId}")
    @Operation(summary = "Get beneficiaries", description = "Retrieve all beneficiaries for a customer")
    public ResponseEntity<ApiResponse<List<BeneficiaryResponse>>> getBeneficiaries(
            @PathVariable String customerId) {
        
        List<BeneficiaryResponse> beneficiaries = beneficiaryService.getBeneficiaries(customerId)
            .stream()
            .map(BeneficiaryResponse::from)
            .collect(Collectors.toList());

        return ResponseEntity.ok(ApiResponse.success(beneficiaries));
    }

    /**
     * Add a new beneficiary.
     */
    @PostMapping
    @Operation(summary = "Add beneficiary", description = "Add a new beneficiary for fund transfers")
    public ResponseEntity<ApiResponse<BeneficiaryResponse>> addBeneficiary(
            @RequestHeader("X-Customer-ID") String customerId,
            @Valid @RequestBody BeneficiaryRequest request) {
        
        Customer customer = customerService.getCustomerById(customerId)
            .orElse(null);
        
        if (customer == null) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error("Customer not found", "CUSTOMER_NOT_FOUND"));
        }

        // Validate PIN
        if (!customerService.verifyTransactionPin(customer, request.transactionPin())) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error("Invalid transaction PIN", "INVALID_PIN"));
        }

        try {
            Beneficiary beneficiary = beneficiaryService.addBeneficiary(customer, request);
            return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Beneficiary added successfully", BeneficiaryResponse.from(beneficiary)));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error(e.getMessage(), "VALIDATION_ERROR"));
        }
    }

    /**
     * Get beneficiary by ID.
     */
    @GetMapping("/{beneficiaryId}")
    @Operation(summary = "Get beneficiary", description = "Get beneficiary details by ID")
    public ResponseEntity<ApiResponse<BeneficiaryResponse>> getBeneficiary(
            @PathVariable Long beneficiaryId) {
        
        return beneficiaryService.getBeneficiaryById(beneficiaryId)
            .map(b -> ResponseEntity.ok(ApiResponse.success(BeneficiaryResponse.from(b))))
            .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Delete a beneficiary.
     */
    @DeleteMapping("/{beneficiaryId}")
    @Operation(summary = "Delete beneficiary", description = "Remove a beneficiary")
    public ResponseEntity<ApiResponse<Void>> deleteBeneficiary(
            @RequestHeader("X-Customer-ID") String customerId,
            @PathVariable Long beneficiaryId) {
        
        Customer customer = customerService.getCustomerById(customerId)
            .orElse(null);
        
        if (customer == null) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error("Customer not found", "CUSTOMER_NOT_FOUND"));
        }

        Beneficiary beneficiary = beneficiaryService.getBeneficiaryById(beneficiaryId, customer)
            .orElse(null);
        
        if (beneficiary == null) {
            return ResponseEntity.notFound().build();
        }

        beneficiaryService.deleteBeneficiary(beneficiary);
        return ResponseEntity.ok(ApiResponse.success("Beneficiary deleted", null));
    }

    /**
     * Search beneficiaries by name.
     */
    @GetMapping("/search")
    @Operation(summary = "Search beneficiaries", description = "Search beneficiaries by name")
    public ResponseEntity<ApiResponse<List<BeneficiaryResponse>>> searchBeneficiaries(
            @RequestHeader("X-Customer-ID") String customerId,
            @RequestParam String query) {
        
        List<BeneficiaryResponse> beneficiaries = beneficiaryService.searchBeneficiaries(customerId, query)
            .stream()
            .map(BeneficiaryResponse::from)
            .collect(Collectors.toList());

        return ResponseEntity.ok(ApiResponse.success(beneficiaries));
    }
}
