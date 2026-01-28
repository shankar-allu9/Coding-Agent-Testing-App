package com.shankar.usermanagement.repository;

import com.shankar.usermanagement.entity.Account;
import com.shankar.usermanagement.entity.Transaction;
import com.shankar.usermanagement.enums.TransactionStatus;
import com.shankar.usermanagement.enums.TransactionType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Repository for Transaction entity operations.
 */
@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    Optional<Transaction> findByReferenceNumber(String referenceNumber);

    Optional<Transaction> findByUtrNumber(String utrNumber);

    List<Transaction> findBySourceAccountOrderByTransactionDateDesc(Account sourceAccount);

    Page<Transaction> findBySourceAccountOrderByTransactionDateDesc(Account sourceAccount, Pageable pageable);

    @Query("SELECT t FROM Transaction t WHERE t.sourceAccount = :account OR t.destinationAccount = :account ORDER BY t.transactionDate DESC")
    Page<Transaction> findByAccount(Account account, Pageable pageable);

    @Query("SELECT t FROM Transaction t WHERE (t.sourceAccount.accountNumber = :accountNumber OR t.destinationAccount.accountNumber = :accountNumber) ORDER BY t.transactionDate DESC")
    Page<Transaction> findByAccountNumber(String accountNumber, Pageable pageable);

    List<Transaction> findByStatus(TransactionStatus status);

    @Query("SELECT t FROM Transaction t WHERE t.sourceAccount.customer.customerId = :customerId ORDER BY t.transactionDate DESC")
    Page<Transaction> findByCustomerId(String customerId, Pageable pageable);

    @Query("SELECT t FROM Transaction t WHERE t.transactionDate BETWEEN :startDate AND :endDate AND t.sourceAccount = :account ORDER BY t.transactionDate DESC")
    List<Transaction> findByAccountAndDateRange(Account account, LocalDateTime startDate, LocalDateTime endDate);

    @Query("SELECT SUM(t.amount) FROM Transaction t WHERE t.sourceAccount = :account AND t.transactionType IN ('DEBIT', 'TRANSFER', 'BILL_PAYMENT') AND t.status = 'SUCCESS' AND t.transactionDate >= :startOfDay AND t.transactionDate < :endOfDay")
    BigDecimal getTodayDebitsByAccount(Account account, LocalDateTime startOfDay, LocalDateTime endOfDay);

    @Query("SELECT SUM(t.amount) FROM Transaction t WHERE t.destinationAccount = :account AND t.transactionType = 'CREDIT' AND t.status = 'SUCCESS' AND t.transactionDate >= :startOfDay AND t.transactionDate < :endOfDay")
    BigDecimal getTodayCreditsByAccount(Account account, LocalDateTime startOfDay, LocalDateTime endOfDay);

    @Query("SELECT SUM(t.amount) FROM Transaction t WHERE t.sourceAccount.customer.customerId = :customerId AND t.transactionType IN ('DEBIT', 'TRANSFER', 'BILL_PAYMENT') AND t.status = 'SUCCESS' AND t.transactionDate >= :startOfMonth")
    BigDecimal getMonthlySpendingByCustomer(String customerId, LocalDateTime startOfMonth);

    @Query("SELECT COUNT(t) FROM Transaction t WHERE t.sourceAccount.customer.customerId = :customerId AND t.status = 'PENDING'")
    int countPendingTransactionsByCustomer(String customerId);

    @Query("SELECT t FROM Transaction t WHERE t.sourceAccount.customer.customerId = :customerId ORDER BY t.transactionDate DESC")
    List<Transaction> findRecentByCustomer(String customerId, Pageable pageable);

    boolean existsByReferenceNumber(String referenceNumber);
}
