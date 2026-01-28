package com.shankar.usermanagement.entity;

import com.shankar.usermanagement.enums.PaymentMode;
import com.shankar.usermanagement.enums.TransactionStatus;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Scheduled Payment entity for future-dated and recurring transfers.
 */
@Entity
@Table(name = "scheduled_payments", indexes = {
    @Index(name = "idx_scheduled_customer", columnList = "customer_id"),
    @Index(name = "idx_scheduled_date", columnList = "scheduledDate"),
    @Index(name = "idx_scheduled_status", columnList = "status")
})
public class ScheduledPayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 30)
    private String scheduleReferenceNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "source_account_id", nullable = false)
    private Account sourceAccount;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "beneficiary_id")
    private Beneficiary beneficiary;

    @Column(length = 20)
    private String destinationAccountNumber;

    @Column(length = 11)
    private String destinationIfscCode;

    @Column(length = 100)
    private String beneficiaryName;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private PaymentMode paymentMode;

    @Column(nullable = false)
    private LocalDate scheduledDate;

    @Column
    private LocalDateTime executedAt;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TransactionStatus status = TransactionStatus.SCHEDULED;

    @Column(length = 500)
    private String remarks;

    @Column(nullable = false)
    private boolean isRecurring = false;

    @Column(length = 20)
    private String recurringFrequency; // DAILY, WEEKLY, MONTHLY, QUARTERLY

    @Column
    private LocalDate recurringEndDate;

    @Column
    private Integer recurringCount;

    @Column
    private Integer executedCount = 0;

    @Column(nullable = false)
    private Instant createdAt;

    @Column
    private Instant updatedAt;

    @Column(length = 30)
    private String lastTransactionRef;

    @Column(length = 200)
    private String failureReason;

    // Default constructor for JPA
    protected ScheduledPayment() {}

    private ScheduledPayment(Builder builder) {
        this.scheduleReferenceNumber = builder.scheduleReferenceNumber;
        this.customer = builder.customer;
        this.sourceAccount = builder.sourceAccount;
        this.beneficiary = builder.beneficiary;
        this.destinationAccountNumber = builder.destinationAccountNumber;
        this.destinationIfscCode = builder.destinationIfscCode;
        this.beneficiaryName = builder.beneficiaryName;
        this.amount = builder.amount;
        this.paymentMode = builder.paymentMode;
        this.scheduledDate = builder.scheduledDate;
        this.remarks = builder.remarks;
        this.isRecurring = builder.isRecurring;
        this.recurringFrequency = builder.recurringFrequency;
        this.recurringEndDate = builder.recurringEndDate;
        this.recurringCount = builder.recurringCount;
        this.createdAt = Instant.now();
        this.status = TransactionStatus.SCHEDULED;
    }

    // Getters
    public Long getId() { return id; }
    public String getScheduleReferenceNumber() { return scheduleReferenceNumber; }
    public Customer getCustomer() { return customer; }
    public Account getSourceAccount() { return sourceAccount; }
    public Beneficiary getBeneficiary() { return beneficiary; }
    public String getDestinationAccountNumber() { return destinationAccountNumber; }
    public String getDestinationIfscCode() { return destinationIfscCode; }
    public String getBeneficiaryName() { return beneficiaryName; }
    public BigDecimal getAmount() { return amount; }
    public PaymentMode getPaymentMode() { return paymentMode; }
    public LocalDate getScheduledDate() { return scheduledDate; }
    public LocalDateTime getExecutedAt() { return executedAt; }
    public TransactionStatus getStatus() { return status; }
    public String getRemarks() { return remarks; }
    public boolean isRecurring() { return isRecurring; }
    public String getRecurringFrequency() { return recurringFrequency; }
    public LocalDate getRecurringEndDate() { return recurringEndDate; }
    public Integer getRecurringCount() { return recurringCount; }
    public Integer getExecutedCount() { return executedCount; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }
    public String getLastTransactionRef() { return lastTransactionRef; }
    public String getFailureReason() { return failureReason; }

    // Setters
    public void setStatus(TransactionStatus status) { 
        this.status = status;
        this.updatedAt = Instant.now();
    }
    public void setExecutedAt(LocalDateTime executedAt) { this.executedAt = executedAt; }
    public void setExecutedCount(Integer executedCount) { this.executedCount = executedCount; }
    public void setLastTransactionRef(String lastTransactionRef) { this.lastTransactionRef = lastTransactionRef; }
    public void setFailureReason(String failureReason) { this.failureReason = failureReason; }
    public void setScheduledDate(LocalDate scheduledDate) { this.scheduledDate = scheduledDate; }

    public void markExecuted(String transactionRef) {
        this.executedAt = LocalDateTime.now();
        this.executedCount++;
        this.lastTransactionRef = transactionRef;
        this.updatedAt = Instant.now();
        
        if (!isRecurring || (recurringCount != null && executedCount >= recurringCount) ||
            (recurringEndDate != null && LocalDate.now().isAfter(recurringEndDate))) {
            this.status = TransactionStatus.SUCCESS;
        }
    }

    public void cancel() {
        this.status = TransactionStatus.CANCELLED;
        this.updatedAt = Instant.now();
    }

    /**
     * Builder for creating ScheduledPayment instances.
     */
    public static class Builder {
        private String scheduleReferenceNumber;
        private Customer customer;
        private Account sourceAccount;
        private Beneficiary beneficiary;
        private String destinationAccountNumber;
        private String destinationIfscCode;
        private String beneficiaryName;
        private BigDecimal amount;
        private PaymentMode paymentMode;
        private LocalDate scheduledDate;
        private String remarks;
        private boolean isRecurring;
        private String recurringFrequency;
        private LocalDate recurringEndDate;
        private Integer recurringCount;

        public Builder scheduleReferenceNumber(String ref) { this.scheduleReferenceNumber = ref; return this; }
        public Builder customer(Customer customer) { this.customer = customer; return this; }
        public Builder sourceAccount(Account sourceAccount) { this.sourceAccount = sourceAccount; return this; }
        public Builder beneficiary(Beneficiary beneficiary) { this.beneficiary = beneficiary; return this; }
        public Builder destinationAccountNumber(String destinationAccountNumber) { this.destinationAccountNumber = destinationAccountNumber; return this; }
        public Builder destinationIfscCode(String destinationIfscCode) { this.destinationIfscCode = destinationIfscCode; return this; }
        public Builder beneficiaryName(String beneficiaryName) { this.beneficiaryName = beneficiaryName; return this; }
        public Builder amount(BigDecimal amount) { this.amount = amount; return this; }
        public Builder paymentMode(PaymentMode paymentMode) { this.paymentMode = paymentMode; return this; }
        public Builder scheduledDate(LocalDate scheduledDate) { this.scheduledDate = scheduledDate; return this; }
        public Builder remarks(String remarks) { this.remarks = remarks; return this; }
        public Builder isRecurring(boolean isRecurring) { this.isRecurring = isRecurring; return this; }
        public Builder recurringFrequency(String recurringFrequency) { this.recurringFrequency = recurringFrequency; return this; }
        public Builder recurringEndDate(LocalDate recurringEndDate) { this.recurringEndDate = recurringEndDate; return this; }
        public Builder recurringCount(Integer recurringCount) { this.recurringCount = recurringCount; return this; }

        public ScheduledPayment build() {
            if (scheduleReferenceNumber == null) {
                throw new IllegalArgumentException("Schedule reference number is required");
            }
            if (customer == null || sourceAccount == null) {
                throw new IllegalArgumentException("Customer and source account are required");
            }
            if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
                throw new IllegalArgumentException("Valid amount is required");
            }
            if (scheduledDate == null) {
                throw new IllegalArgumentException("Scheduled date is required");
            }
            return new ScheduledPayment(this);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
