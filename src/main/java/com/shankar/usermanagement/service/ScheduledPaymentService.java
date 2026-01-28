package com.shankar.usermanagement.service;

import com.shankar.usermanagement.dto.SchedulePaymentRequest;
import com.shankar.usermanagement.entity.*;
import com.shankar.usermanagement.enums.TransactionStatus;
import com.shankar.usermanagement.repository.ScheduledPaymentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Random;

/**
 * Service for Scheduled Payment operations.
 */
@Service
@Transactional
public class ScheduledPaymentService {

    private final ScheduledPaymentRepository scheduledPaymentRepository;
    private final CustomerService customerService;
    private final BeneficiaryService beneficiaryService;
    private final AccountService accountService;
    private final Random random = new Random();

    public ScheduledPaymentService(ScheduledPaymentRepository scheduledPaymentRepository,
                                   CustomerService customerService,
                                   BeneficiaryService beneficiaryService,
                                   AccountService accountService) {
        this.scheduledPaymentRepository = scheduledPaymentRepository;
        this.customerService = customerService;
        this.beneficiaryService = beneficiaryService;
        this.accountService = accountService;
    }

    public ScheduledPayment createScheduledPayment(SchedulePaymentRequest request, Customer customer) {
        // Validate PIN
        if (!customerService.verifyTransactionPin(customer, request.transactionPin())) {
            throw new IllegalArgumentException("Invalid transaction PIN");
        }

        // Get source account
        Account sourceAccount = accountService.getAccountByNumber(request.sourceAccountNumber())
            .orElseThrow(() -> new IllegalArgumentException("Source account not found"));

        // Verify ownership
        if (!sourceAccount.getCustomer().getCustomerId().equals(customer.getCustomerId())) {
            throw new IllegalArgumentException("Unauthorized access to account");
        }

        // Get beneficiary if provided
        Beneficiary beneficiary = null;
        String destAccNum = request.destinationAccountNumber();
        String destIfsc = request.destinationIfscCode();
        String benefName = request.beneficiaryName();

        if (request.beneficiaryId() != null) {
            beneficiary = beneficiaryService.getBeneficiaryById(request.beneficiaryId(), customer)
                .orElseThrow(() -> new IllegalArgumentException("Beneficiary not found"));
            destAccNum = beneficiary.getAccountNumber();
            destIfsc = beneficiary.getIfscCode();
            benefName = beneficiary.getBeneficiaryName();
        }

        // Generate reference
        String scheduleRef = generateScheduleReference();

        ScheduledPayment payment = ScheduledPayment.builder()
            .scheduleReferenceNumber(scheduleRef)
            .customer(customer)
            .sourceAccount(sourceAccount)
            .beneficiary(beneficiary)
            .destinationAccountNumber(destAccNum)
            .destinationIfscCode(destIfsc)
            .beneficiaryName(benefName)
            .amount(request.amount())
            .paymentMode(request.paymentMode())
            .scheduledDate(request.scheduledDate())
            .remarks(request.remarks())
            .isRecurring(request.isRecurring())
            .recurringFrequency(request.recurringFrequency())
            .recurringEndDate(request.recurringEndDate())
            .recurringCount(request.recurringCount())
            .build();

        return scheduledPaymentRepository.save(payment);
    }

    @Transactional(readOnly = true)
    public List<ScheduledPayment> getScheduledPayments(String customerId) {
        return scheduledPaymentRepository.findActiveScheduledPayments(customerId);
    }

    @Transactional(readOnly = true)
    public Optional<ScheduledPayment> getScheduledPaymentByReference(String reference) {
        return scheduledPaymentRepository.findByScheduleReferenceNumber(reference);
    }

    @Transactional(readOnly = true)
    public int getScheduledPaymentCount(String customerId) {
        return scheduledPaymentRepository.countScheduledPayments(customerId);
    }

    public void cancelScheduledPayment(ScheduledPayment payment) {
        payment.cancel();
        scheduledPaymentRepository.save(payment);
    }

    @Transactional(readOnly = true)
    public List<ScheduledPayment> getPaymentsDueToday() {
        return scheduledPaymentRepository.findPaymentsDueOn(LocalDate.now());
    }

    @Transactional(readOnly = true)
    public List<ScheduledPayment> getPendingPayments() {
        return scheduledPaymentRepository.findPendingPayments(LocalDate.now());
    }

    private String generateScheduleReference() {
        String ref;
        do {
            ref = "SCH" + System.currentTimeMillis() + String.format("%04d", random.nextInt(10000));
        } while (scheduledPaymentRepository.existsByScheduleReferenceNumber(ref));
        return ref;
    }
}
