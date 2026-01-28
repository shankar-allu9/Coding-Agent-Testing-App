package com.shankar.usermanagement.repository;

import com.shankar.usermanagement.entity.Account;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.enums.AccountStatus;
import com.shankar.usermanagement.enums.AccountType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

/**
 * Repository for Account entity operations.
 */
@Repository
public interface AccountRepository extends JpaRepository<Account, Long> {

    Optional<Account> findByAccountNumber(String accountNumber);

    List<Account> findByCustomer(Customer customer);

    List<Account> findByCustomerAndStatus(Customer customer, AccountStatus status);

    List<Account> findByCustomer_CustomerId(String customerId);

    boolean existsByAccountNumber(String accountNumber);

    @Query("SELECT a FROM Account a WHERE a.customer.customerId = :customerId AND a.status = 'ACTIVE'")
    List<Account> findActiveAccountsByCustomerId(String customerId);

    @Query("SELECT a FROM Account a WHERE a.accountType = :accountType AND a.status = 'ACTIVE'")
    List<Account> findByAccountTypeAndActive(AccountType accountType);

    @Query("SELECT SUM(a.balance) FROM Account a WHERE a.customer = :customer AND a.status = 'ACTIVE'")
    BigDecimal getTotalBalanceByCustomer(Customer customer);

    @Query("SELECT COUNT(a) FROM Account a WHERE a.customer.customerId = :customerId")
    int countByCustomerId(String customerId);

    @Modifying
    @Query("UPDATE Account a SET a.dailyTransferUsed = 0")
    void resetAllDailyLimits();

    @Query("SELECT a FROM Account a WHERE a.status = 'DORMANT'")
    List<Account> findDormantAccounts();
}
