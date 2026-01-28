package com.shankar.usermanagement.service;

import com.shankar.usermanagement.dto.*;
import com.shankar.usermanagement.entity.Account;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.entity.Transaction;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Service for Dashboard and summary operations.
 */
@Service
@Transactional(readOnly = true)
public class DashboardService {

    private final CustomerService customerService;
    private final AccountService accountService;
    private final TransactionService transactionService;
    private final BillPaymentService billPaymentService;
    private final ScheduledPaymentService scheduledPaymentService;

    public DashboardService(CustomerService customerService,
                            AccountService accountService,
                            TransactionService transactionService,
                            BillPaymentService billPaymentService,
                            ScheduledPaymentService scheduledPaymentService) {
        this.customerService = customerService;
        this.accountService = accountService;
        this.transactionService = transactionService;
        this.billPaymentService = billPaymentService;
        this.scheduledPaymentService = scheduledPaymentService;
    }

    public DashboardResponse getDashboard(String customerId) {
        Customer customer = customerService.getCustomerById(customerId)
            .orElseThrow(() -> new IllegalArgumentException("Customer not found"));

        List<Account> accounts = accountService.getActiveAccountsByCustomerId(customerId);
        BigDecimal totalBalance = accounts.stream()
            .map(Account::getBalance)
            .reduce(BigDecimal.ZERO, BigDecimal::add);

        // Get recent transactions
        List<Transaction> recentTxns = transactionService.getRecentTransactions(customerId, 5);

        // Calculate stats
        BigDecimal todayDebits = BigDecimal.ZERO;
        BigDecimal todayCredits = BigDecimal.ZERO;
        BigDecimal remainingDailyLimit = BigDecimal.ZERO;

        for (Account account : accounts) {
            todayDebits = todayDebits.add(transactionService.getTodayDebits(account));
            todayCredits = todayCredits.add(transactionService.getTodayCredits(account));
            remainingDailyLimit = remainingDailyLimit.add(
                account.getDailyTransferLimit().subtract(account.getDailyTransferUsed()));
        }

        BigDecimal monthlySpending = transactionService.getMonthlySpending(customerId);
        int billsPaid = billPaymentService.getBillsPaidThisMonth(customerId);
        int pendingTxns = transactionService.getPendingTransactionCount(customerId);
        int scheduledPayments = scheduledPaymentService.getScheduledPaymentCount(customerId);

        // Build response
        List<DashboardResponse.AccountSummary> accountSummaries = accounts.stream()
            .map(a -> new DashboardResponse.AccountSummary(
                maskAccountNumber(a.getAccountNumber()),
                a.getAccountType().getDisplayName(),
                a.getBalance(),
                a.getStatus().getDisplayName()
            ))
            .collect(Collectors.toList());

        DateTimeFormatter dtf = DateTimeFormatter.ofPattern("dd MMM yyyy HH:mm");
        List<DashboardResponse.RecentTransaction> recentTransactions = recentTxns.stream()
            .map(t -> new DashboardResponse.RecentTransaction(
                t.getReferenceNumber(),
                t.getTransactionType().getDisplayName(),
                t.getAmount(),
                t.getStatus().getDisplayName(),
                t.getDescription(),
                t.getTransactionDate().format(dtf)
            ))
            .collect(Collectors.toList());

        DashboardResponse.QuickStats quickStats = new DashboardResponse.QuickStats(
            todayDebits,
            todayCredits,
            monthlySpending,
            billsPaid,
            remainingDailyLimit
        );

        return new DashboardResponse(
            customer.getFullName(),
            customer.getCustomerId(),
            totalBalance,
            accounts.size(),
            pendingTxns,
            scheduledPayments,
            accountSummaries,
            recentTransactions,
            quickStats
        );
    }

    public CustomerProfileResponse getCustomerProfile(String customerId) {
        Customer customer = customerService.getCustomerById(customerId)
            .orElseThrow(() -> new IllegalArgumentException("Customer not found"));
        int accountCount = accountService.getAccountCount(customerId);
        return CustomerProfileResponse.from(customer, accountCount);
    }

    private String maskAccountNumber(String accountNumber) {
        if (accountNumber != null && accountNumber.length() > 4) {
            return "****" + accountNumber.substring(accountNumber.length() - 4);
        }
        return accountNumber;
    }
}
