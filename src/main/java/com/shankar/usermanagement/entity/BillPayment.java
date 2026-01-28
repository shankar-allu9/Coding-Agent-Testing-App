package com.shankar.usermanagement.entity;

import com.shankar.usermanagement.enums.BillCategory;
import com.shankar.usermanagement.enums.TransactionStatus;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Bill Payment entity for managing utility and service bill payments.
 */
@Entity
@Table(name = "bill_payments", indexes = {
    @Index(name = "idx_billpay_customer", columnList = "customer_id"),
    @Index(name = "idx_billpay_status", columnList = "status"),
    @Index(name = "idx_billpay_date", columnList = "paymentDate")
})
public class BillPayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 30)
    private String paymentReferenceNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "account_id", nullable = false)
    private Account sourceAccount;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private BillCategory billCategory;

    @Column(nullable = false, length = 100)
    private String billerName;

    @Column(nullable = false, length = 50)
    private String consumerNumber;

    @Column(length = 100)
    private String consumerName;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal billAmount;

    @Column(precision = 10, scale = 2)
    private BigDecimal convenienceFee = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal totalAmount;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TransactionStatus status = TransactionStatus.PENDING;

    @Column
    private LocalDate billDate;

    @Column
    private LocalDate dueDate;

    @Column(nullable = false)
    private LocalDateTime paymentDate;

    @Column
    private LocalDateTime completedAt;

    @Column(nullable = false)
    private Instant createdAt;

    @Column(length = 100)
    private String billerReferenceNumber;

    @Column(length = 200)
    private String remarks;

    @Column(length = 200)
    private String failureReason;

    @Column(nullable = false)
    private boolean isRecurring = false;

    @Column
    private Integer recurringDay;

    // Default constructor for JPA
    protected BillPayment() {}

    private BillPayment(Builder builder) {
        this.paymentReferenceNumber = builder.paymentReferenceNumber;
        this.customer = builder.customer;
        this.sourceAccount = builder.sourceAccount;
        this.billCategory = builder.billCategory;
        this.billerName = builder.billerName;
        this.consumerNumber = builder.consumerNumber;
        this.consumerName = builder.consumerName;
        this.billAmount = builder.billAmount;
        this.convenienceFee = builder.convenienceFee != null ? builder.convenienceFee : BigDecimal.ZERO;
        this.totalAmount = this.billAmount.add(this.convenienceFee);
        this.billDate = builder.billDate;
        this.dueDate = builder.dueDate;
        this.paymentDate = LocalDateTime.now();
        this.createdAt = Instant.now();
        this.remarks = builder.remarks;
        this.isRecurring = builder.isRecurring;
        this.recurringDay = builder.recurringDay;
    }

    // Getters
    public Long getId() { return id; }
    public String getPaymentReferenceNumber() { return paymentReferenceNumber; }
    public Customer getCustomer() { return customer; }
    public Account getSourceAccount() { return sourceAccount; }
    public BillCategory getBillCategory() { return billCategory; }
    public String getBillerName() { return billerName; }
    public String getConsumerNumber() { return consumerNumber; }
    public String getConsumerName() { return consumerName; }
    public BigDecimal getBillAmount() { return billAmount; }
    public BigDecimal getConvenienceFee() { return convenienceFee; }
    public BigDecimal getTotalAmount() { return totalAmount; }
    public TransactionStatus getStatus() { return status; }
    public LocalDate getBillDate() { return billDate; }
    public LocalDate getDueDate() { return dueDate; }
    public LocalDateTime getPaymentDate() { return paymentDate; }
    public LocalDateTime getCompletedAt() { return completedAt; }
    public Instant getCreatedAt() { return createdAt; }
    public String getBillerReferenceNumber() { return billerReferenceNumber; }
    public String getRemarks() { return remarks; }
    public String getFailureReason() { return failureReason; }
    public boolean isRecurring() { return isRecurring; }
    public Integer getRecurringDay() { return recurringDay; }

    // Setters
    public void setStatus(TransactionStatus status) { this.status = status; }
    public void setCompletedAt(LocalDateTime completedAt) { this.completedAt = completedAt; }
    public void setBillerReferenceNumber(String billerReferenceNumber) { this.billerReferenceNumber = billerReferenceNumber; }
    public void setFailureReason(String failureReason) { this.failureReason = failureReason; }

    public void markSuccess(String billerRef) {
        this.status = TransactionStatus.SUCCESS;
        this.billerReferenceNumber = billerRef;
        this.completedAt = LocalDateTime.now();
    }

    public void markFailed(String reason) {
        this.status = TransactionStatus.FAILED;
        this.failureReason = reason;
    }

    /**
     * Builder for creating BillPayment instances.
     */
    public static class Builder {
        private String paymentReferenceNumber;
        private Customer customer;
        private Account sourceAccount;
        private BillCategory billCategory;
        private String billerName;
        private String consumerNumber;
        private String consumerName;
        private BigDecimal billAmount;
        private BigDecimal convenienceFee;
        private LocalDate billDate;
        private LocalDate dueDate;
        private String remarks;
        private boolean isRecurring;
        private Integer recurringDay;

        public Builder paymentReferenceNumber(String ref) { this.paymentReferenceNumber = ref; return this; }
        public Builder customer(Customer customer) { this.customer = customer; return this; }
        public Builder sourceAccount(Account sourceAccount) { this.sourceAccount = sourceAccount; return this; }
        public Builder billCategory(BillCategory billCategory) { this.billCategory = billCategory; return this; }
        public Builder billerName(String billerName) { this.billerName = billerName; return this; }
        public Builder consumerNumber(String consumerNumber) { this.consumerNumber = consumerNumber; return this; }
        public Builder consumerName(String consumerName) { this.consumerName = consumerName; return this; }
        public Builder billAmount(BigDecimal billAmount) { this.billAmount = billAmount; return this; }
        public Builder convenienceFee(BigDecimal convenienceFee) { this.convenienceFee = convenienceFee; return this; }
        public Builder billDate(LocalDate billDate) { this.billDate = billDate; return this; }
        public Builder dueDate(LocalDate dueDate) { this.dueDate = dueDate; return this; }
        public Builder remarks(String remarks) { this.remarks = remarks; return this; }
        public Builder isRecurring(boolean isRecurring) { this.isRecurring = isRecurring; return this; }
        public Builder recurringDay(Integer recurringDay) { this.recurringDay = recurringDay; return this; }

        public BillPayment build() {
            if (paymentReferenceNumber == null) {
                throw new IllegalArgumentException("Payment reference number is required");
            }
            if (customer == null) {
                throw new IllegalArgumentException("Customer is required");
            }
            if (sourceAccount == null) {
                throw new IllegalArgumentException("Source account is required");
            }
            if (billAmount == null || billAmount.compareTo(BigDecimal.ZERO) <= 0) {
                throw new IllegalArgumentException("Valid bill amount is required");
            }
            return new BillPayment(this);
        }
    }

    public static Builder builder() {
        return new Builder();
    }
}
