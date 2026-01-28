package com.shankar.usermanagement.service;

import com.shankar.usermanagement.dto.BillPaymentRequest;
import com.shankar.usermanagement.dto.BillPaymentResponse;
import com.shankar.usermanagement.entity.Account;
import com.shankar.usermanagement.entity.BillPayment;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.entity.Transaction;
import com.shankar.usermanagement.enums.AccountStatus;
import com.shankar.usermanagement.enums.PaymentMode;
import com.shankar.usermanagement.enums.TransactionType;
import com.shankar.usermanagement.repository.AccountRepository;
import com.shankar.usermanagement.repository.BillPaymentRepository;
import com.shankar.usermanagement.repository.TransactionRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.Optional;
import java.util.Random;

/**
 * Service for Bill Payment operations.
 */
@Service
@Transactional
public class BillPaymentService {

    private final BillPaymentRepository billPaymentRepository;
    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;
    private final CustomerService customerService;
    private final Random random = new Random();

    public BillPaymentService(BillPaymentRepository billPaymentRepository,
                               AccountRepository accountRepository,
                               TransactionRepository transactionRepository,
                               CustomerService customerService) {
        this.billPaymentRepository = billPaymentRepository;
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
        this.customerService = customerService;
    }

    public BillPaymentResponse payBill(BillPaymentRequest request, Customer customer) {
        // Validate transaction PIN
        if (!customerService.verifyTransactionPin(customer, request.transactionPin())) {
            return BillPaymentResponse.failed(null, "Invalid transaction PIN");
        }

        // Get source account
        Optional<Account> accountOpt = accountRepository.findByAccountNumber(request.sourceAccountNumber());
        if (accountOpt.isEmpty()) {
            return BillPaymentResponse.failed(null, "Account not found");
        }

        Account account = accountOpt.get();

        // Verify account ownership
        if (!account.getCustomer().getCustomerId().equals(customer.getCustomerId())) {
            return BillPaymentResponse.failed(null, "Unauthorized access to account");
        }

        // Check account status
        if (account.getStatus() != AccountStatus.ACTIVE) {
            return BillPaymentResponse.failed(null, "Account is not active");
        }

        // Calculate total
        BigDecimal convenienceFee = getConvenienceFee(request.billCategory());
        BigDecimal totalAmount = request.billAmount().add(convenienceFee);

        // Check balance
        if (!account.hasSufficientBalance(totalAmount)) {
            return BillPaymentResponse.failed(null, "Insufficient balance");
        }

        // Generate reference
        String paymentRef = generatePaymentReference();

        // Create bill payment record
        BillPayment billPayment = BillPayment.builder()
            .paymentReferenceNumber(paymentRef)
            .customer(customer)
            .sourceAccount(account)
            .billCategory(request.billCategory())
            .billerName(request.billerName())
            .consumerNumber(request.consumerNumber())
            .consumerName(request.consumerName())
            .billAmount(request.billAmount())
            .convenienceFee(convenienceFee)
            .remarks(request.remarks())
            .isRecurring(request.setupAutoPay())
            .recurringDay(request.autoPayDay())
            .build();

        // Debit account
        account.debit(totalAmount);
        accountRepository.save(account);

        // Create transaction record
        String txnRef = "TXN" + System.currentTimeMillis() + random.nextInt(10000);
        Transaction transaction = Transaction.builder()
            .referenceNumber(txnRef)
            .sourceAccount(account)
            .transactionType(TransactionType.BILL_PAYMENT)
            .paymentMode(PaymentMode.INTERNAL)
            .amount(request.billAmount())
            .transactionFee(convenienceFee)
            .description(request.billCategory().getDisplayName() + " - " + request.billerName())
            .remarks("Consumer: " + request.consumerNumber())
            .build();

        String utr = "UTR" + System.currentTimeMillis();
        transaction.markSuccess(utr, account.getBalance());
        transactionRepository.save(transaction);

        // Mark bill payment success
        String billerRef = "BREF" + System.currentTimeMillis();
        billPayment.markSuccess(billerRef);
        billPaymentRepository.save(billPayment);

        return BillPaymentResponse.success(
            paymentRef,
            billerRef,
            request.billCategory(),
            request.billerName(),
            request.consumerNumber(),
            request.billAmount(),
            convenienceFee
        );
    }

    @Transactional(readOnly = true)
    public Page<BillPayment> getBillPaymentHistory(String customerId, int page, int size) {
        return billPaymentRepository.findByCustomerId(customerId, PageRequest.of(page, size));
    }

    @Transactional(readOnly = true)
    public Optional<BillPayment> getBillPaymentByReference(String referenceNumber) {
        return billPaymentRepository.findByPaymentReferenceNumber(referenceNumber);
    }

    @Transactional(readOnly = true)
    public int getBillsPaidThisMonth(String customerId) {
        LocalDateTime startOfMonth = YearMonth.now().atDay(1).atStartOfDay();
        return billPaymentRepository.countBillsPaidThisMonth(customerId, startOfMonth);
    }

    private BigDecimal getConvenienceFee(com.shankar.usermanagement.enums.BillCategory category) {
        return switch (category) {
            case CREDIT_CARD, LOAN_EMI -> new BigDecimal("15.00");
            case INSURANCE -> new BigDecimal("10.00");
            case ELECTRICITY, GAS, WATER -> new BigDecimal("5.00");
            case MOBILE_POSTPAID, DTH, BROADBAND -> new BigDecimal("0.00");
            default -> new BigDecimal("5.00");
        };
    }

    private String generatePaymentReference() {
        String ref;
        do {
            ref = "BILL" + System.currentTimeMillis() + String.format("%04d", random.nextInt(10000));
        } while (billPaymentRepository.existsByPaymentReferenceNumber(ref));
        return ref;
    }
}
