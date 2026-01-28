package com.shankar.usermanagement.controller;

import com.shankar.usermanagement.dto.*;
import com.shankar.usermanagement.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST Controller for Dashboard and Customer Profile operations.
 */
@RestController
@RequestMapping("/api/v1/dashboard")
@Tag(name = "Dashboard", description = "Customer dashboard and profile APIs")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    /**
     * Get customer dashboard.
     */
    @GetMapping
    @Operation(summary = "Get dashboard", description = "Retrieve customer dashboard with account summary and recent transactions")
    public ResponseEntity<ApiResponse<DashboardResponse>> getDashboard(
            @RequestHeader("X-Customer-ID") String customerId) {
        
        try {
            DashboardResponse dashboard = dashboardService.getDashboard(customerId);
            return ResponseEntity.ok(ApiResponse.success(dashboard));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error(e.getMessage(), "NOT_FOUND"));
        }
    }

    /**
     * Get customer profile.
     */
    @GetMapping("/profile")
    @Operation(summary = "Get profile", description = "Retrieve customer profile information")
    public ResponseEntity<ApiResponse<CustomerProfileResponse>> getProfile(
            @RequestHeader("X-Customer-ID") String customerId) {
        
        try {
            CustomerProfileResponse profile = dashboardService.getCustomerProfile(customerId);
            return ResponseEntity.ok(ApiResponse.success(profile));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest()
                .body(ApiResponse.error(e.getMessage(), "NOT_FOUND"));
        }
    }
}
