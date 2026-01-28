package com.shankar.usermanagement.entity;

import com.shankar.usermanagement.enums.PaymentMode;
import com.shankar.usermanagement.enums.TransactionStatus;
import com.shankar.usermanagement.enums.TransactionType;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDateTime;

/**
 * Transaction entity representing all financial transactions in SmartPay.
 * Maintains complete audit trail of all money movements.
 */
@Entity
@Table(name = "transactions", indexes = {
    @Index(name = "idx_transaction_ref", columnList = "referenceNumber", unique = true),
    @Index(name = "idx_transaction_account", columnList = "source_account_id"),
    @Index(name = "idx_transaction_date", columnList = "transactionDate"),
    @Index(name = "idx_transaction_status", columnList = "status")
})
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 30)
    private String referenceNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "source_account_id")
    private Account sourceAccount;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "destination_account_id")
    private Account destinationAccount;

    @Column(length = 20)
    private String externalAccountNumber;

    @Column(length = 11)
    private String externalIfscCode;

    @Column(length = 100)
    private String externalBankName;

    @Column(length = 100)
    private String beneficiaryName;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TransactionType transactionType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentMode paymentMode;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TransactionStatus status = TransactionStatus.PENDING;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal amount;

    @Column(precision = 10, scale = 2)
    private BigDecimal transactionFee = BigDecimal.ZERO;

    @Column(precision = 10, scale = 2)
    private BigDecimal tax = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal totalAmount;

    @Column(precision = 15, scale = 2)
    private BigDecimal balanceAfterTransaction;

    @Column(length = 3)
    private String currency = "INR";

    @Column(length = 500)
    private String description;

    @Column(length = 500)
    private String remarks;

    @Column(nullable = false)
    private LocalDateTime transactionDate;

    @Column
    private LocalDateTime completedAt;

    @Column(nullable = false)
    private Instant createdAt;

    @Column
    private Instant updatedAt;

    @Column(length = 100)
    private String utrNumber;

    @Column(length = 100)
    private String rrn;

    @Column(length = 50)
    private String channel = "NET_BANKING";

    @Column(length = 50)
    private String deviceId;

    @Column(length = 50)
    private String ipAddress;

    @Column(length = 200)
    private String failureReason;

    @Column
    private Integer retryCount = 0;

    // Default constructor for JPA
    protected Transaction() {}

    private Transaction(Builder builder) {
        this.referenceNumber = builder.referenceNumber;
        this.sourceAccount = builder.sourceAccount;
        this.destinationAccount = builder.destinationAccount;
        this.externalAccountNumber = builder.externalAccountNumber;
        this.externalIfscCode = builder.externalIfscCode;
        this.externalBankName = builder.externalBankName;
        this.beneficiaryName = builder.beneficiaryName;
        this.transactionType = builder.transactionType;
        this.paymentMode = builder.paymentMode;
        this.amount = builder.amount;
        this.transactionFee = builder.transactionFee != null ? builder.transactionFee : BigDecimal.ZERO;
        this.tax = builder.tax != null ? builder.tax : BigDecimal.ZERO;
        this.totalAmount = this.amount.add(this.transactionFee).add(this.tax);
        this.currency = builder.currency != null ? builder.currency : "INR";
        this.description = builder.description;
        this.remarks = builder.remarks;
        this.transactionDate = LocalDateTime.now();
        this.createdAt = Instant.now();
        this.status = TransactionStatus.PENDING;
        this.channel = builder.channel != null ? builder.channel : "NET_BANKING";
        this.ipAddress = builder.ipAddress;
        this.deviceId = builder.deviceId;
    }

    // Getters
    public Long getId() { return id; }
    public String getReferenceNumber() { return referenceNumber; }
    public Account getSourceAccount() { return sourceAccount; }
    public Account getDestinationAccount() { return destinationAccount; }
    public String getExternalAccountNumber() { return externalAccountNumber; }
    public String getExternalIfscCode() { return externalIfscCode; }
    public String getExternalBankName() { return externalBankName; }
    public String getBeneficiaryName() { return beneficiaryName; }
    public TransactionType getTransactionType() { return transactionType; }
    public PaymentMode getPaymentMode() { return paymentMode; }
    public TransactionStatus getStatus() { return status; }
    public BigDecimal getAmount() { return amount; }
    public BigDecimal getTransactionFee() { return transactionFee; }
    public BigDecimal getTax() { return tax; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public BigDecimal getBalanceAfterTransaction() { return balanceAfterTransaction; }
    public String getCurrency() { return currency; }
    public String getDescription() { return description; }
    public String getRemarks() { return remarks; }
    public LocalDateTime getTransactionDate() { return transactionDate; }
    public LocalDateTime getCompletedAt() { return completedAt; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public String getUtrNumber() { return utrNumber; }
    public String getRrn() { return rrn; }
    public String getChannel() { return channel; }
    public String getDeviceId() { return deviceId; }
    public String getIpAddress() { return ipAddress; }
    public String getFailureReason() { return failureReason; }
    public Integer getRetryCount() { return retryCount; }

    // Setters for updates
    public void setStatus(TransactionStatus status) { 
        this.status = status; 
        this.updatedAt = Instant.now();
    }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
    public void setBalanceAfterTransaction(BigDecimal balance) { this.balanceAfterTransaction = balance; }
    public void setUtrNumber(String utrNumber) { this.utrNumber = utrNumber; }
    public void setRrn(String rrn) { this.rrn = rrn; }
    public void setFailureReason(String failureReason) { this.failureReason = failureReason; }
    public void setRetryCount(Integer retryCount) { this.retryCount = retryCount; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }

    public void markSuccess(String utrNumber, BigDecimal balanceAfter) {
        this.status = TransactionStatus.SUCCESS;
        this.utrNumber = utrNumber;
        this.balanceAfterTransaction = balanceAfter;
        this.completedAt = LocalDateTime.now();
        this.updatedAt = Instant.now();
    }

    public void markFailed(String reason) {
        this.status = TransactionStatus.FAILED;
        this.failureReason = reason;
        this.updatedAt = Instant.now();
    }

    public String getMaskedDestinationAccount() {
        String accNum = externalAccountNumber != null ? externalAccountNumber : 
            (destinationAccount != null ? destinationAccount.getAccountNumber() : null);
        if (accNum != null && accNum.length() > 4) {
            return "****" + accNum.substring(accNum.length() - 4);
        }
        return accNum;
    }

    /**
     * Builder for creating Transaction instances.
     */
    public static class Builder {
        private String referenceNumber;
        private Account sourceAccount;
        private Account destinationAccount;
        private String externalAccountNumber;
        private String externalIfscCode;
        private String externalBankName;
        private String beneficiaryName;
        private TransactionType transactionType;
        private PaymentMode paymentMode;
        private BigDecimal amount;
        private BigDecimal transactionFee;
        private BigDecimal tax;
        private String currency;
        private String description;
        private String remarks;
        private String channel;
        private String ipAddress;
        private String deviceId;

        public Builder referenceNumber(String referenceNumber) { this.referenceNumber = referenceNumber; return this; }
        public Builder sourceAccount(Account sourceAccount) { this.sourceAccount = sourceAccount; return this; }
        public Builder destinationAccount(Account destinationAccount) { this.destinationAccount = destinationAccount; return this; }
        public Builder externalAccountNumber(String externalAccountNumber) { this.externalAccountNumber = externalAccountNumber; return this; }
        public Builder externalIfscCode(String externalIfscCode) { this.externalIfscCode = externalIfscCode; return this; }
        public Builder externalBankName(String externalBankName) { this.externalBankName = externalBankName; return this; }
        public Builder beneficiaryName(String beneficiaryName) { this.beneficiaryName = beneficiaryName; return this; }
        public Builder transactionType(TransactionType transactionType) { this.transactionType = transactionType; return this; }
        public Builder paymentMode(PaymentMode paymentMode) { this.paymentMode = paymentMode; return this; }
        public Builder amount(BigDecimal amount) { this.amount = amount; return this; }
        public Builder transactionFee(BigDecimal transactionFee) { this.transactionFee = transactionFee; return this; }
        public Builder tax(BigDecimal tax) { this.tax = tax; return this; }
        public Builder currency(String currency) { this.currency = currency; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder remarks(String remarks) { this.remarks = remarks; return this; }
        public Builder channel(String channel) { this.channel = channel; return this; }
        public Builder ipAddress(String ipAddress) { this.ipAddress = ipAddress; return this; }
        public Builder deviceId(String deviceId) { this.deviceId = deviceId; return this; }

        public Transaction build() {
            if (referenceNumber == null || referenceNumber.isBlank()) {
                throw new IllegalArgumentException("Reference number is required");
            }
            if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
                throw new IllegalArgumentException("Valid amount is required");
            }
            if (transactionType == null) {
                throw new IllegalArgumentException("Transaction type is required");
            }
            return new Transaction(this);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
