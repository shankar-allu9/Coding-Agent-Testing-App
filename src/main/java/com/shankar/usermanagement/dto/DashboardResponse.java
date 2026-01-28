package com.shankar.usermanagement.dto;

import java.math.BigDecimal;
import java.util.List;

/**
 * Dashboard summary response for customer overview.
 */
public record DashboardResponse(
    String customerName,
    String customerId,
    BigDecimal totalBalance,
    int totalAccounts,
    int pendingTransactions,
    int scheduledPayments,
    List<AccountSummary> accounts,
    List<RecentTransaction> recentTransactions,
    QuickStats quickStats
) {
    public record AccountSummary(
        String accountNumber,
        String accountType,
        BigDecimal balance,
        String status
    ) {}

    public record RecentTransaction(
        String referenceNumber,
        String type,
        BigDecimal amount,
        String status,
        String description,
        String date
    ) {}

    public record QuickStats(
        BigDecimal todayDebits,
        BigDecimal todayCredits,
        BigDecimal monthlySpending,
        int billsPaidThisMonth,
        BigDecimal remainingDailyLimit
    ) {}
}
