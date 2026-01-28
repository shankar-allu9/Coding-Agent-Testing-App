package com.shankar.usermanagement.controller;

import com.shankar.usermanagement.dto.*;
import com.shankar.usermanagement.entity.Account;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.service.AccountService;
import com.shankar.usermanagement.service.CustomerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

/**
 * REST Controller for Account operations.
 */
@RestController
@RequestMapping("/api/v1/accounts")
@Tag(name = "Accounts", description = "Account management APIs")
public class AccountController {

    private final AccountService accountService;
    private final CustomerService customerService;

    public AccountController(AccountService accountService, CustomerService customerService) {
        this.accountService = accountService;
        this.customerService = customerService;
    }

    /**
     * Get all accounts for a customer.
     */
    @GetMapping("/customer/{customerId}")
    @Operation(summary = "Get customer accounts", description = "Retrieve all accounts for a customer")
    public ResponseEntity<ApiResponse<List<AccountResponse>>> getCustomerAccounts(
            @PathVariable String customerId) {
        
        Customer customer = customerService.getCustomerById(customerId)
            .orElse(null);
        
        if (customer == null) {
            return ResponseEntity.notFound().build();
        }

        List<AccountResponse> accounts = accountService.getActiveAccountsByCustomerId(customerId)
            .stream()
            .map(AccountResponse::fromFull)
            .collect(Collectors.toList());

        return ResponseEntity.ok(ApiResponse.success(accounts));
    }

    /**
     * Get account details by account number.
     */
    @GetMapping("/{accountNumber}")
    @Operation(summary = "Get account details", description = "Retrieve account details by account number")
    public ResponseEntity<ApiResponse<AccountResponse>> getAccountDetails(
            @PathVariable String accountNumber) {
        
        return accountService.getAccountByNumber(accountNumber)
            .map(account -> ResponseEntity.ok(ApiResponse.success(AccountResponse.fromFull(account))))
            .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Get account balance.
     */
    @GetMapping("/{accountNumber}/balance")
    @Operation(summary = "Get account balance", description = "Quick balance check for an account")
    public ResponseEntity<ApiResponse<BalanceResponse>> getBalance(@PathVariable String accountNumber) {
        return accountService.getAccountByNumber(accountNumber)
            .map(account -> {
                BalanceResponse balance = new BalanceResponse(
                    maskAccount(account.getAccountNumber()),
                    account.getBalance(),
                    account.getAvailableBalance(),
                    account.getAccountType().getDisplayName(),
                    account.getStatus().getDisplayName()
                );
                return ResponseEntity.ok(ApiResponse.success(balance));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    private String maskAccount(String accountNumber) {
        if (accountNumber != null && accountNumber.length() > 4) {
            return "****" + accountNumber.substring(accountNumber.length() - 4);
        }
        return accountNumber;
    }

    /**
     * Balance response record.
     */
    public record BalanceResponse(
        String accountNumber,
        java.math.BigDecimal balance,
        java.math.BigDecimal availableBalance,
        String accountType,
        String status
    ) {}
}
