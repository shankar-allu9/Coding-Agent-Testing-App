package com.shankar.usermanagement.controller;

import com.shankar.usermanagement.dto.*;
import com.shankar.usermanagement.entity.BillPayment;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.enums.BillCategory;
import com.shankar.usermanagement.enums.TransactionStatus;
import com.shankar.usermanagement.service.BillPaymentService;
import com.shankar.usermanagement.service.CustomerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

/**
 * REST Controller for Bill Payment operations.
 */
@RestController
@RequestMapping("/api/v1/bills")
@Tag(name = "Bill Payments", description = "Utility and service bill payment APIs")
public class BillPaymentController {

    private final BillPaymentService billPaymentService;
    private final CustomerService customerService;

    public BillPaymentController(BillPaymentService billPaymentService, CustomerService customerService) {
        this.billPaymentService = billPaymentService;
        this.customerService = customerService;
    }

    /**
     * Pay a bill.
     */
    @PostMapping("/pay")
    @Operation(summary = "Pay bill", description = "Pay utility or service bills")
    public ResponseEntity<ApiResponse<BillPaymentResponse>> payBill(
            @RequestHeader("X-Customer-ID") String customerId,
            @Valid @RequestBody BillPaymentRequest request) {
        
        Customer customer = customerService.getCustomerById(customerId)
            .orElse(null);
        
        if (customer == null) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error("Customer not found", "CUSTOMER_NOT_FOUND"));
        }

        BillPaymentResponse response = billPaymentService.payBill(request, customer);
        
        if (response.status() == TransactionStatus.FAILED) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error(response.message(), "PAYMENT_FAILED"));
        }

        return ResponseEntity.ok(ApiResponse.success("Bill payment successful", response));
    }

    /**
     * Get bill payment history.
     */
    @GetMapping("/history")
    @Operation(summary = "Get payment history", description = "Retrieve bill payment history")
    public ResponseEntity<ApiResponse<Page<BillPaymentHistoryResponse>>> getPaymentHistory(
            @RequestHeader("X-Customer-ID") String customerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Page<BillPayment> payments = billPaymentService.getBillPaymentHistory(customerId, page, size);
        Page<BillPaymentHistoryResponse> response = payments.map(this::toBillPaymentHistoryResponse);
        
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    /**
     * Get supported bill categories.
     */
    @GetMapping("/categories")
    @Operation(summary = "Get bill categories", description = "Get list of supported bill categories")
    public ResponseEntity<ApiResponse<List<BillCategoryInfo>>> getBillCategories() {
        List<BillCategoryInfo> categories = Arrays.stream(BillCategory.values())
            .map(c -> new BillCategoryInfo(c.name(), c.getDisplayName(), c.getCode()))
            .collect(Collectors.toList());
        
        return ResponseEntity.ok(ApiResponse.success(categories));
    }

    /**
     * Get sample billers (for demo).
     */
    @GetMapping("/billers/{category}")
    @Operation(summary = "Get billers", description = "Get list of billers for a category")
    public ResponseEntity<ApiResponse<List<BillerInfo>>> getBillers(@PathVariable String category) {
        List<BillerInfo> billers = getSampleBillers(category);
        return ResponseEntity.ok(ApiResponse.success(billers));
    }

    private List<BillerInfo> getSampleBillers(String category) {
        return switch (category.toUpperCase()) {
            case "ELECTRICITY" -> List.of(
                new BillerInfo("TATA Power", "TATAP", true),
                new BillerInfo("Adani Electricity", "ADANI", true),
                new BillerInfo("BSES Rajdhani", "BSESR", true),
                new BillerInfo("MSEDCL", "MSEDCL", true)
            );
            case "MOBILE_POSTPAID" -> List.of(
                new BillerInfo("Jio Postpaid", "JIO", true),
                new BillerInfo("Airtel Postpaid", "AIRTEL", true),
                new BillerInfo("Vi Postpaid", "VI", true),
                new BillerInfo("BSNL Postpaid", "BSNL", true)
            );
            case "DTH" -> List.of(
                new BillerInfo("Tata Play", "TATASKY", true),
                new BillerInfo("Airtel Digital TV", "AIRTELDTH", true),
                new BillerInfo("Dish TV", "DISHTV", true),
                new BillerInfo("Sun Direct", "SUNDIRECT", true)
            );
            case "GAS" -> List.of(
                new BillerInfo("Mahanagar Gas", "MGL", true),
                new BillerInfo("Indraprastha Gas", "IGL", true),
                new BillerInfo("Gujarat Gas", "GGAS", true)
            );
            case "BROADBAND" -> List.of(
                new BillerInfo("Jio Fiber", "JIOFIBER", true),
                new BillerInfo("Airtel Xstream", "AIRTELBB", true),
                new BillerInfo("ACT Fibernet", "ACT", true),
                new BillerInfo("BSNL Broadband", "BSNLBB", true)
            );
            default -> List.of(
                new BillerInfo("Sample Biller 1", "SAMPLE1", true),
                new BillerInfo("Sample Biller 2", "SAMPLE2", true)
            );
        };
    }

    private BillPaymentHistoryResponse toBillPaymentHistoryResponse(BillPayment bp) {
        return new BillPaymentHistoryResponse(
            bp.getPaymentReferenceNumber(),
            bp.getBillCategory().getDisplayName(),
            bp.getBillerName(),
            bp.getConsumerNumber(),
            bp.getBillAmount(),
            bp.getConvenienceFee(),
            bp.getTotalAmount(),
            bp.getStatus().getDisplayName(),
            bp.getPaymentDate(),
            bp.getBillerReferenceNumber()
        );
    }

    public record BillCategoryInfo(String code, String displayName, String shortCode) {}
    public record BillerInfo(String name, String code, boolean active) {}
    public record BillPaymentHistoryResponse(
        String referenceNumber,
        String category,
        String billerName,
        String consumerNumber,
        java.math.BigDecimal billAmount,
        java.math.BigDecimal fee,
        java.math.BigDecimal totalAmount,
        String status,
        java.time.LocalDateTime paymentDate,
        String billerReferenceNumber
    ) {}
}
