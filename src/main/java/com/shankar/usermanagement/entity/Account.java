package com.shankar.usermanagement.entity;

import com.shankar.usermanagement.enums.AccountStatus;
import com.shankar.usermanagement.enums.AccountType;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

/**
 * Bank Account entity representing a customer's bank account.
 * Supports multiple account types with different features.
 */
@Entity
@Table(name = "accounts", indexes = {
    @Index(name = "idx_account_number", columnList = "accountNumber", unique = true),
    @Index(name = "idx_customer_id", columnList = "customer_id")
})
public class Account {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 16)
    private String accountNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AccountType accountType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AccountStatus status = AccountStatus.ACTIVE;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal balance = BigDecimal.ZERO;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal availableBalance = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal minimumBalance = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal dailyTransferLimit = new BigDecimal("500000.00");

    @Column(precision = 15, scale = 2)
    private BigDecimal dailyTransferUsed = BigDecimal.ZERO;

    @Column(length = 11)
    private String ifscCode;

    @Column(length = 100)
    private String branchName;

    @Column(length = 200)
    private String branchAddress;

    @Column(nullable = false)
    private LocalDate openingDate;

    @Column
    private LocalDate lastTransactionDate;

    @Column(nullable = false)
    private Instant createdAt;

    @Column
    private Instant updatedAt;

    @Column(nullable = false)
    private boolean enabledForOnline = true;

    @Column(nullable = false)
    private boolean enabledForNeft = true;

    @Column(nullable = false)
    private boolean enabledForRtgs = true;

    @Column(nullable = false)
    private boolean enabledForUpi = true;

    // Default constructor for JPA
    protected Account() {}

    private Account(Builder builder) {
        this.accountNumber = builder.accountNumber;
        this.customer = builder.customer;
        this.accountType = builder.accountType;
        this.balance = builder.balance;
        this.availableBalance = builder.balance;
        this.minimumBalance = builder.minimumBalance;
        this.dailyTransferLimit = builder.dailyTransferLimit;
        this.ifscCode = builder.ifscCode;
        this.branchName = builder.branchName;
        this.branchAddress = builder.branchAddress;
        this.openingDate = LocalDate.now();
        this.createdAt = Instant.now();
        this.status = AccountStatus.ACTIVE;
    }

    // Getters
    public Long getId() { return id; }
    public String getAccountNumber() { return accountNumber; }
    public Customer getCustomer() { return customer; }
    public AccountType getAccountType() { return accountType; }
    public AccountStatus getStatus() { return status; }
    public BigDecimal getBalance() { return balance; }
    public BigDecimal getAvailableBalance() { return availableBalance; }
    public BigDecimal getMinimumBalance() { return minimumBalance; }
    public BigDecimal getDailyTransferLimit() { return dailyTransferLimit; }
    public BigDecimal getDailyTransferUsed() { return dailyTransferUsed; }
    public String getIfscCode() { return ifscCode; }
    public String getBranchName() { return branchName; }
    public String getBranchAddress() { return branchAddress; }
    public LocalDate getOpeningDate() { return openingDate; }
    public LocalDate getLastTransactionDate() { return lastTransactionDate; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public boolean isEnabledForOnline() { return enabledForOnline; }
    public boolean isEnabledForNeft() { return enabledForNeft; }
    public boolean isEnabledForRtgs() { return enabledForRtgs; }
    public boolean isEnabledForUpi() { return enabledForUpi; }

    // Setters for updates
    public void setStatus(AccountStatus status) { 
        this.status = status; 
        this.updatedAt = Instant.now();
    }
    public void setBalance(BigDecimal balance) { this.balance = balance; }
    public void setAvailableBalance(BigDecimal availableBalance) { this.availableBalance = availableBalance; }
    public void setDailyTransferUsed(BigDecimal dailyTransferUsed) { this.dailyTransferUsed = dailyTransferUsed; }
    public void setDailyTransferLimit(BigDecimal dailyTransferLimit) { this.dailyTransferLimit = dailyTransferLimit; }
    public void setLastTransactionDate(LocalDate lastTransactionDate) { this.lastTransactionDate = lastTransactionDate; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public void setEnabledForOnline(boolean enabled) { this.enabledForOnline = enabled; }
    public void setEnabledForNeft(boolean enabled) { this.enabledForNeft = enabled; }
    public void setEnabledForRtgs(boolean enabled) { this.enabledForRtgs = enabled; }
    public void setEnabledForUpi(boolean enabled) { this.enabledForUpi = enabled; }

    // Business methods
    public void credit(BigDecimal amount) {
        this.balance = this.balance.add(amount);
        this.availableBalance = this.availableBalance.add(amount);
        this.lastTransactionDate = LocalDate.now();
        this.updatedAt = Instant.now();
    }

    public void debit(BigDecimal amount) {
        this.balance = this.balance.subtract(amount);
        this.availableBalance = this.availableBalance.subtract(amount);
        this.dailyTransferUsed = this.dailyTransferUsed.add(amount);
        this.lastTransactionDate = LocalDate.now();
        this.updatedAt = Instant.now();
    }

    public boolean hasSufficientBalance(BigDecimal amount) {
        return this.availableBalance.compareTo(amount.add(this.minimumBalance)) >= 0;
    }

    public boolean hasRemainingDailyLimit(BigDecimal amount) {
        return this.dailyTransferLimit.subtract(this.dailyTransferUsed).compareTo(amount) >= 0;
    }

    public void resetDailyLimit() {
        this.dailyTransferUsed = BigDecimal.ZERO;
    }

    /**
     * Builder for creating Account instances.
     */
    public static class Builder {
        private String accountNumber;
        private Customer customer;
        private AccountType accountType = AccountType.SAVINGS;
        private BigDecimal balance = BigDecimal.ZERO;
        private BigDecimal minimumBalance = new BigDecimal("1000.00");
        private BigDecimal dailyTransferLimit = new BigDecimal("500000.00");
        private String ifscCode;
        private String branchName;
        private String branchAddress;

        public Builder accountNumber(String accountNumber) {
            this.accountNumber = accountNumber;
            return this;
        }

        public Builder customer(Customer customer) {
            this.customer = customer;
            return this;
        }

        public Builder accountType(AccountType accountType) {
            this.accountType = accountType;
            return this;
        }

        public Builder balance(BigDecimal balance) {
            this.balance = balance;
            return this;
        }

        public Builder minimumBalance(BigDecimal minimumBalance) {
            this.minimumBalance = minimumBalance;
            return this;
        }

        public Builder dailyTransferLimit(BigDecimal dailyTransferLimit) {
            this.dailyTransferLimit = dailyTransferLimit;
            return this;
        }

        public Builder ifscCode(String ifscCode) {
            this.ifscCode = ifscCode;
            return this;
        }

        public Builder branchName(String branchName) {
            this.branchName = branchName;
            return this;
        }

        public Builder branchAddress(String branchAddress) {
            this.branchAddress = branchAddress;
            return this;
        }

        public Account build() {
            if (accountNumber == null || accountNumber.isBlank()) {
                throw new IllegalArgumentException("Account number is required");
            }
            if (customer == null) {
                throw new IllegalArgumentException("Customer is required");
            }
            return new Account(this);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
