package com.shankar.usermanagement.entity;

import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;

/**
 * Customer entity representing a bank customer in SmartPay.
 * Extends basic user information with banking-specific details.
 */
@Entity
@Table(name = "customers", indexes = {
    @Index(name = "idx_customer_id", columnList = "customerId", unique = true),
    @Index(name = "idx_customer_mobile", columnList = "mobileNumber", unique = true),
    @Index(name = "idx_customer_email", columnList = "email", unique = true),
    @Index(name = "idx_customer_pan", columnList = "panNumber", unique = true)
})
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 12)
    private String customerId;

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false, unique = true, length = 15)
    private String mobileNumber;

    @Column(nullable = false)
    private String passwordHash;

    @Column(nullable = false)
    private LocalDate dateOfBirth;

    @Column(length = 10)
    private String gender;

    @Column(length = 10, unique = true)
    private String panNumber;

    @Column(length = 12, unique = true)
    private String aadhaarNumber;

    @Column(length = 500)
    private String address;

    @Column(length = 100)
    private String city;

    @Column(length = 100)
    private String state;

    @Column(length = 10)
    private String pincode;

    @Column(length = 100)
    private String country = "India";

    @Column(length = 100)
    private String occupation;

    @Column(length = 50)
    private String incomeRange;

    @Column(length = 4)
    private String transactionPin;

    @Column(nullable = false)
    private boolean kycVerified = false;

    @Column(nullable = false)
    private boolean mobileVerified = false;

    @Column(nullable = false)
    private boolean emailVerified = false;

    @Column(nullable = false)
    private boolean twoFactorEnabled = false;

    @Column(length = 10)
    private String preferredLanguage = "en";

    @Column(nullable = false)
    private Instant createdAt;

    @Column
    private Instant updatedAt;

    @Column
    private Instant lastLoginAt;

    @Column(nullable = false)
    private boolean active = true;

    // Default constructor for JPA
    protected Customer() {}

    private Customer(Builder builder) {
        this.customerId = builder.customerId;
        this.firstName = builder.firstName;
        this.lastName = builder.lastName;
        this.email = builder.email;
        this.mobileNumber = builder.mobileNumber;
        this.passwordHash = builder.passwordHash;
        this.dateOfBirth = builder.dateOfBirth;
        this.gender = builder.gender;
        this.panNumber = builder.panNumber;
        this.aadhaarNumber = builder.aadhaarNumber;
        this.address = builder.address;
        this.city = builder.city;
        this.state = builder.state;
        this.pincode = builder.pincode;
        this.occupation = builder.occupation;
        this.incomeRange = builder.incomeRange;
        this.transactionPin = builder.transactionPin;
        this.createdAt = Instant.now();
        this.active = true;
    }

    // Getters
    public Long getId() { return id; }
    public String getCustomerId() { return customerId; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getFullName() { return firstName + " " + lastName; }
    public String getEmail() { return email; }
    public String getMobileNumber() { return mobileNumber; }
    public String getPasswordHash() { return passwordHash; }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public String getGender() { return gender; }
    public String getPanNumber() { return panNumber; }
    public String getAadhaarNumber() { return aadhaarNumber; }
    public String getAddress() { return address; }
    public String getCity() { return city; }
    public String getState() { return state; }
    public String getPincode() { return pincode; }
    public String getCountry() { return country; }
    public String getOccupation() { return occupation; }
    public String getIncomeRange() { return incomeRange; }
    public String getTransactionPin() { return transactionPin; }
    public boolean isKycVerified() { return kycVerified; }
    public boolean isMobileVerified() { return mobileVerified; }
    public boolean isEmailVerified() { return emailVerified; }
    public boolean isTwoFactorEnabled() { return twoFactorEnabled; }
    public String getPreferredLanguage() { return preferredLanguage; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public Instant getLastLoginAt() { return lastLoginAt; }
    public boolean isActive() { return active; }

    // Setters
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public void setEmail(String email) { this.email = email; }
    public void setMobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    public void setAddress(String address) { this.address = address; }
    public void setCity(String city) { this.city = city; }
    public void setState(String state) { this.state = state; }
    public void setPincode(String pincode) { this.pincode = pincode; }
    public void setOccupation(String occupation) { this.occupation = occupation; }
    public void setIncomeRange(String incomeRange) { this.incomeRange = incomeRange; }
    public void setTransactionPin(String transactionPin) { this.transactionPin = transactionPin; }
    public void setKycVerified(boolean kycVerified) { this.kycVerified = kycVerified; }
    public void setMobileVerified(boolean mobileVerified) { this.mobileVerified = mobileVerified; }
    public void setEmailVerified(boolean emailVerified) { this.emailVerified = emailVerified; }
    public void setTwoFactorEnabled(boolean twoFactorEnabled) { this.twoFactorEnabled = twoFactorEnabled; }
    public void setPreferredLanguage(String preferredLanguage) { this.preferredLanguage = preferredLanguage; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
    public void setLastLoginAt(Instant lastLoginAt) { this.lastLoginAt = lastLoginAt; }
    public void setActive(boolean active) { this.active = active; }

    public String getMaskedPan() {
        if (panNumber != null && panNumber.length() == 10) {
            return panNumber.substring(0, 4) + "****" + panNumber.substring(8);
        }
        return null;
    }

    public String getMaskedAadhaar() {
        if (aadhaarNumber != null && aadhaarNumber.length() == 12) {
            return "****" + "****" + aadhaarNumber.substring(8);
        }
        return null;
    }

    /**
     * Builder for creating Customer instances.
     */
    public static class Builder {
        private String customerId;
        private String firstName;
        private String lastName;
        private String email;
        private String mobileNumber;
        private String passwordHash;
        private LocalDate dateOfBirth;
        private String gender;
        private String panNumber;
        private String aadhaarNumber;
        private String address;
        private String city;
        private String state;
        private String pincode;
        private String occupation;
        private String incomeRange;
        private String transactionPin;

        public Builder customerId(String customerId) { this.customerId = customerId; return this; }
        public Builder firstName(String firstName) { this.firstName = firstName; return this; }
        public Builder lastName(String lastName) { this.lastName = lastName; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Builder mobileNumber(String mobileNumber) { this.mobileNumber = mobileNumber; return this; }
        public Builder passwordHash(String passwordHash) { this.passwordHash = passwordHash; return this; }
        public Builder dateOfBirth(LocalDate dateOfBirth) { this.dateOfBirth = dateOfBirth; return this; }
        public Builder gender(String gender) { this.gender = gender; return this; }
        public Builder panNumber(String panNumber) { this.panNumber = panNumber; return this; }
        public Builder aadhaarNumber(String aadhaarNumber) { this.aadhaarNumber = aadhaarNumber; return this; }
        public Builder address(String address) { this.address = address; return this; }
        public Builder city(String city) { this.city = city; return this; }
        public Builder state(String state) { this.state = state; return this; }
        public Builder pincode(String pincode) { this.pincode = pincode; return this; }
        public Builder occupation(String occupation) { this.occupation = occupation; return this; }
        public Builder incomeRange(String incomeRange) { this.incomeRange = incomeRange; return this; }
        public Builder transactionPin(String transactionPin) { this.transactionPin = transactionPin; return this; }

        public Customer build() {
            if (customerId == null || customerId.isBlank()) {
                throw new IllegalArgumentException("Customer ID is required");
            }
            if (email == null || email.isBlank()) {
                throw new IllegalArgumentException("Email is required");
            }
            if (mobileNumber == null || mobileNumber.isBlank()) {
                throw new IllegalArgumentException("Mobile number is required");
            }
            return new Customer(this);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
