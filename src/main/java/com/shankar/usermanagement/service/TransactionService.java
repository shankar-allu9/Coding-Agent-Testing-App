package com.shankar.usermanagement.service;

import com.shankar.usermanagement.dto.FundTransferRequest;
import com.shankar.usermanagement.dto.FundTransferResponse;
import com.shankar.usermanagement.entity.Account;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.entity.Transaction;
import com.shankar.usermanagement.enums.AccountStatus;
import com.shankar.usermanagement.enums.PaymentMode;
import com.shankar.usermanagement.enums.TransactionStatus;
import com.shankar.usermanagement.enums.TransactionType;
import com.shankar.usermanagement.repository.AccountRepository;
import com.shankar.usermanagement.repository.TransactionRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.List;
import java.util.Optional;
import java.util.Random;

/**
 * Service for fund transfer and transaction operations.
 */
@Service
@Transactional
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final AccountRepository accountRepository;
    private final CustomerService customerService;
    private final Random random = new Random();

    public TransactionService(TransactionRepository transactionRepository,
                              AccountRepository accountRepository,
                              CustomerService customerService) {
        this.transactionRepository = transactionRepository;
        this.accountRepository = accountRepository;
        this.customerService = customerService;
    }

    public FundTransferResponse transferFunds(FundTransferRequest request, Customer customer) {
        // Validate transaction PIN
        if (!customerService.verifyTransactionPin(customer, request.transactionPin())) {
            return FundTransferResponse.failed(null, "Invalid transaction PIN");
        }

        // Get source account
        Optional<Account> sourceOpt = accountRepository.findByAccountNumber(request.sourceAccountNumber());
        if (sourceOpt.isEmpty()) {
            return FundTransferResponse.failed(null, "Source account not found");
        }
        
        Account sourceAccount = sourceOpt.get();
        
        // Verify account belongs to customer
        if (!sourceAccount.getCustomer().getCustomerId().equals(customer.getCustomerId())) {
            return FundTransferResponse.failed(null, "Unauthorized access to account");
        }

        // Check account status
        if (sourceAccount.getStatus() != AccountStatus.ACTIVE) {
            return FundTransferResponse.failed(null, "Source account is not active");
        }

        // Check payment mode enabled
        if (!isPaymentModeEnabled(sourceAccount, request.paymentMode())) {
            return FundTransferResponse.failed(null, 
                "Payment mode " + request.paymentMode().getDisplayName() + " is not enabled for this account");
        }

        // Calculate fee
        BigDecimal fee = BigDecimal.valueOf(request.paymentMode().getTransactionFee());
        BigDecimal totalDebit = request.amount().add(fee);

        // Check balance
        if (!sourceAccount.hasSufficientBalance(totalDebit)) {
            return FundTransferResponse.failed(null, "Insufficient balance");
        }

        // Check daily limit
        if (!sourceAccount.hasRemainingDailyLimit(request.amount())) {
            return FundTransferResponse.failed(null, "Daily transfer limit exceeded");
        }

        // Check payment mode limit
        if (request.amount().compareTo(BigDecimal.valueOf(request.paymentMode().getMaxLimit())) > 0) {
            return FundTransferResponse.failed(null, 
                "Amount exceeds " + request.paymentMode().getDisplayName() + " limit");
        }

        // Generate reference number
        String referenceNumber = generateReferenceNumber();

        // Check if internal transfer
        Account destinationAccount = null;
        boolean isInternalTransfer = request.paymentMode() == PaymentMode.INTERNAL ||
            (request.destinationIfscCode() != null && request.destinationIfscCode().startsWith("SMPY"));

        if (isInternalTransfer) {
            Optional<Account> destOpt = accountRepository.findByAccountNumber(request.destinationAccountNumber());
            if (destOpt.isPresent()) {
                destinationAccount = destOpt.get();
            }
        }

        // Create transaction
        Transaction transaction = Transaction.builder()
            .referenceNumber(referenceNumber)
            .sourceAccount(sourceAccount)
            .destinationAccount(destinationAccount)
            .externalAccountNumber(destinationAccount == null ? request.destinationAccountNumber() : null)
            .externalIfscCode(destinationAccount == null ? request.destinationIfscCode() : null)
            .externalBankName(destinationAccount == null ? getBankNameFromIfsc(request.destinationIfscCode()) : null)
            .beneficiaryName(request.beneficiaryName())
            .transactionType(TransactionType.TRANSFER)
            .paymentMode(request.paymentMode())
            .amount(request.amount())
            .transactionFee(fee)
            .description("Fund transfer to " + request.destinationAccountNumber())
            .remarks(request.remarks())
            .build();

        // Debit source account
        sourceAccount.debit(totalDebit);
        accountRepository.save(sourceAccount);

        // Credit destination if internal
        if (destinationAccount != null) {
            destinationAccount.credit(request.amount());
            accountRepository.save(destinationAccount);
        }

        // Mark transaction success
        String utrNumber = generateUtrNumber();
        transaction.markSuccess(utrNumber, sourceAccount.getBalance());
        transactionRepository.save(transaction);

        return FundTransferResponse.success(
            referenceNumber,
            utrNumber,
            request.amount(),
            fee,
            sourceAccount.getAccountNumber(),
            request.destinationAccountNumber(),
            request.beneficiaryName(),
            request.paymentMode().getDisplayName(),
            sourceAccount.getBalance()
        );
    }

    @Transactional(readOnly = true)
    public Optional<Transaction> getTransactionByReference(String referenceNumber) {
        return transactionRepository.findByReferenceNumber(referenceNumber);
    }

    @Transactional(readOnly = true)
    public Page<Transaction> getTransactionHistory(String accountNumber, int page, int size) {
        return transactionRepository.findByAccountNumber(accountNumber, PageRequest.of(page, size));
    }

    @Transactional(readOnly = true)
    public Page<Transaction> getCustomerTransactions(String customerId, int page, int size) {
        return transactionRepository.findByCustomerId(customerId, PageRequest.of(page, size));
    }

    @Transactional(readOnly = true)
    public List<Transaction> getRecentTransactions(String customerId, int limit) {
        return transactionRepository.findRecentByCustomer(customerId, PageRequest.of(0, limit));
    }

    @Transactional(readOnly = true)
    public BigDecimal getTodayDebits(Account account) {
        LocalDateTime startOfDay = LocalDateTime.now().toLocalDate().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);
        BigDecimal debits = transactionRepository.getTodayDebitsByAccount(account, startOfDay, endOfDay);
        return debits != null ? debits : BigDecimal.ZERO;
    }

    @Transactional(readOnly = true)
    public BigDecimal getTodayCredits(Account account) {
        LocalDateTime startOfDay = LocalDateTime.now().toLocalDate().atStartOfDay();
        LocalDateTime endOfDay = startOfDay.plusDays(1);
        BigDecimal credits = transactionRepository.getTodayCreditsByAccount(account, startOfDay, endOfDay);
        return credits != null ? credits : BigDecimal.ZERO;
    }

    @Transactional(readOnly = true)
    public BigDecimal getMonthlySpending(String customerId) {
        LocalDateTime startOfMonth = YearMonth.now().atDay(1).atStartOfDay();
        BigDecimal spending = transactionRepository.getMonthlySpendingByCustomer(customerId, startOfMonth);
        return spending != null ? spending : BigDecimal.ZERO;
    }

    @Transactional(readOnly = true)
    public int getPendingTransactionCount(String customerId) {
        return transactionRepository.countPendingTransactionsByCustomer(customerId);
    }

    private boolean isPaymentModeEnabled(Account account, PaymentMode mode) {
        return switch (mode) {
            case NEFT -> account.isEnabledForNeft();
            case RTGS -> account.isEnabledForRtgs();
            case UPI -> account.isEnabledForUpi();
            case IMPS, INTERNAL -> account.isEnabledForOnline();
            default -> true;
        };
    }

    private String generateReferenceNumber() {
        String ref;
        do {
            ref = "TXN" + System.currentTimeMillis() + String.format("%04d", random.nextInt(10000));
        } while (transactionRepository.existsByReferenceNumber(ref));
        return ref;
    }

    private String generateUtrNumber() {
        return "UTR" + System.currentTimeMillis() + String.format("%06d", random.nextInt(1000000));
    }

    private String getBankNameFromIfsc(String ifscCode) {
        if (ifscCode == null) return null;
        String prefix = ifscCode.substring(0, 4).toUpperCase();
        return switch (prefix) {
            case "SMPY" -> "SmartPay Bank";
            case "HDFC" -> "HDFC Bank";
            case "ICIC" -> "ICICI Bank";
            case "SBIN" -> "State Bank of India";
            case "AXIS" -> "Axis Bank";
            case "KKBK" -> "Kotak Mahindra Bank";
            case "PUNB" -> "Punjab National Bank";
            case "BARB" -> "Bank of Baroda";
            case "CNRB" -> "Canara Bank";
            case "UTIB" -> "Axis Bank";
            default -> "Unknown Bank";
        };
    }
}
