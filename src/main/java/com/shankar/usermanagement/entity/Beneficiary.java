package com.shankar.usermanagement.entity;

import jakarta.persistence.*;
import java.time.Instant;

/**
 * Beneficiary entity representing saved beneficiaries for fund transfers.
 * Customers can save frequently used beneficiaries for quick payments.
 */
@Entity
@Table(name = "beneficiaries", indexes = {
    @Index(name = "idx_beneficiary_customer", columnList = "customer_id"),
    @Index(name = "idx_beneficiary_account", columnList = "accountNumber")
})
public class Beneficiary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(nullable = false, length = 100)
    private String beneficiaryName;

    @Column(length = 100)
    private String nickName;

    @Column(nullable = false, length = 20)
    private String accountNumber;

    @Column(nullable = false, length = 11)
    private String ifscCode;

    @Column(nullable = false, length = 100)
    private String bankName;

    @Column(length = 100)
    private String branchName;

    @Column(length = 15)
    private String mobileNumber;

    @Column(length = 100)
    private String email;

    @Column(nullable = false)
    private boolean verified = false;

    @Column(nullable = false)
    private boolean neftEnabled = true;

    @Column(nullable = false)
    private boolean impsEnabled = true;

    @Column(nullable = false)
    private boolean rtgsEnabled = true;

    @Column(nullable = false)
    private Instant createdAt;

    @Column
    private Instant verifiedAt;

    @Column(nullable = false)
    private boolean active = true;

    // Default constructor for JPA
    protected Beneficiary() {}

    private Beneficiary(Builder builder) {
        this.customer = builder.customer;
        this.beneficiaryName = builder.beneficiaryName;
        this.nickName = builder.nickName;
        this.accountNumber = builder.accountNumber;
        this.ifscCode = builder.ifscCode;
        this.bankName = builder.bankName;
        this.branchName = builder.branchName;
        this.mobileNumber = builder.mobileNumber;
        this.email = builder.email;
        this.createdAt = Instant.now();
        this.active = true;
    }

    // Getters
    public Long getId() { return id; }
    public Customer getCustomer() { return customer; }
    public String getBeneficiaryName() { return beneficiaryName; }
    public String getNickName() { return nickName; }
    public String getAccountNumber() { return accountNumber; }
    public String getIfscCode() { return ifscCode; }
    public String getBankName() { return bankName; }
    public String getBranchName() { return branchName; }
    public String getMobileNumber() { return mobileNumber; }
    public String getEmail() { return email; }
    public boolean isVerified() { return verified; }
    public boolean isNeftEnabled() { return neftEnabled; }
    public boolean isImpsEnabled() { return impsEnabled; }
    public boolean isRtgsEnabled() { return rtgsEnabled; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getVerifiedAt() { return verifiedAt; }
    public boolean isActive() { return active; }

    // Setters
    public void setBeneficiaryName(String beneficiaryName) { this.beneficiaryName = beneficiaryName; }
    public void setNickName(String nickName) { this.nickName = nickName; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }
    public void setEmail(String email) { this.email = email; }
    public void setVerified(boolean verified) { 
        this.verified = verified; 
        if (verified) {
            this.verifiedAt = Instant.now();
        }
    }
    public void setNeftEnabled(boolean neftEnabled) { this.neftEnabled = neftEnabled; }
    public void setImpsEnabled(boolean impsEnabled) { this.impsEnabled = impsEnabled; }
    public void setRtgsEnabled(boolean rtgsEnabled) { this.rtgsEnabled = rtgsEnabled; }
    public void setActive(boolean active) { this.active = active; }

    public String getMaskedAccountNumber() {
        if (accountNumber != null && accountNumber.length() > 4) {
            return "****" + accountNumber.substring(accountNumber.length() - 4);
        }
        return accountNumber;
    }

    public String getDisplayName() {
        return nickName != null && !nickName.isBlank() ? nickName : beneficiaryName;
    }

    /**
     * Builder for creating Beneficiary instances.
     */
    public static class Builder {
        private Customer customer;
        private String beneficiaryName;
        private String nickName;
        private String accountNumber;
        private String ifscCode;
        private String bankName;
        private String branchName;
        private String mobileNumber;
        private String email;

        public Builder customer(Customer customer) { this.customer = customer; return this; }
        public Builder beneficiaryName(String beneficiaryName) { this.beneficiaryName = beneficiaryName; return this; }
        public Builder nickName(String nickName) { this.nickName = nickName; return this; }
        public Builder accountNumber(String accountNumber) { this.accountNumber = accountNumber; return this; }
        public Builder ifscCode(String ifscCode) { this.ifscCode = ifscCode; return this; }
        public Builder bankName(String bankName) { this.bankName = bankName; return this; }
        public Builder branchName(String branchName) { this.branchName = branchName; return this; }
        public Builder mobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; return this; }
        public Builder email(String email) { this.email = email; return this; }

        public Beneficiary build() {
            if (customer == null) {
                throw new IllegalArgumentException("Customer is required");
            }
            if (beneficiaryName == null || beneficiaryName.isBlank()) {
                throw new IllegalArgumentException("Beneficiary name is required");
            }
            if (accountNumber == null || accountNumber.isBlank()) {
                throw new IllegalArgumentException("Account number is required");
            }
            if (ifscCode == null || ifscCode.isBlank()) {
                throw new IllegalArgumentException("IFSC code is required");
            }
            return new Beneficiary(this);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
