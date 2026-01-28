package com.shankar.usermanagement.service;

import com.shankar.usermanagement.entity.Account;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.enums.AccountStatus;
import com.shankar.usermanagement.enums.AccountType;
import com.shankar.usermanagement.repository.AccountRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.Random;

/**
 * Service for Account operations.
 */
@Service
@Transactional
public class AccountService {

    private final AccountRepository accountRepository;
    private final Random random = new Random();

    public AccountService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    @Transactional(readOnly = true)
    public List<Account> getAccountsByCustomerId(String customerId) {
        return accountRepository.findByCustomer_CustomerId(customerId);
    }

    @Transactional(readOnly = true)
    public List<Account> getActiveAccountsByCustomerId(String customerId) {
        return accountRepository.findActiveAccountsByCustomerId(customerId);
    }

    @Transactional(readOnly = true)
    public Optional<Account> getAccountByNumber(String accountNumber) {
        return accountRepository.findByAccountNumber(accountNumber);
    }

    @Transactional(readOnly = true)
    public BigDecimal getTotalBalance(Customer customer) {
        BigDecimal total = accountRepository.getTotalBalanceByCustomer(customer);
        return total != null ? total : BigDecimal.ZERO;
    }

    @Transactional(readOnly = true)
    public int getAccountCount(String customerId) {
        return accountRepository.countByCustomerId(customerId);
    }

    public Account createAccount(Customer customer, AccountType accountType, String branchName, 
                                  String ifscCode, BigDecimal initialDeposit) {
        String accountNumber = generateAccountNumber(accountType);
        
        Account account = Account.builder()
            .accountNumber(accountNumber)
            .customer(customer)
            .accountType(accountType)
            .balance(initialDeposit)
            .minimumBalance(getMinimumBalance(accountType))
            .dailyTransferLimit(getDailyLimit(accountType))
            .ifscCode(ifscCode)
            .branchName(branchName)
            .branchAddress("SmartPay Bank, " + branchName)
            .build();

        return accountRepository.save(account);
    }

    public void creditAccount(Account account, BigDecimal amount) {
        account.credit(amount);
        accountRepository.save(account);
    }

    public boolean debitAccount(Account account, BigDecimal amount) {
        if (!account.hasSufficientBalance(amount)) {
            return false;
        }
        if (!account.hasRemainingDailyLimit(amount)) {
            return false;
        }
        account.debit(amount);
        accountRepository.save(account);
        return true;
    }

    public void updateAccountStatus(Account account, AccountStatus status) {
        account.setStatus(status);
        accountRepository.save(account);
    }

    public void resetDailyLimits() {
        accountRepository.resetAllDailyLimits();
    }

    private String generateAccountNumber(AccountType accountType) {
        String prefix = accountType.getCode();
        StringBuilder sb = new StringBuilder("1001"); // Bank code
        sb.append(prefix);
        for (int i = 0; i < 8; i++) {
            sb.append(random.nextInt(10));
        }
        String accountNumber = sb.toString();
        
        // Ensure unique
        while (accountRepository.existsByAccountNumber(accountNumber)) {
            sb = new StringBuilder("1001");
            sb.append(prefix);
            for (int i = 0; i < 8; i++) {
                sb.append(random.nextInt(10));
            }
            accountNumber = sb.toString();
        }
        return accountNumber;
    }

    private BigDecimal getMinimumBalance(AccountType accountType) {
        return switch (accountType) {
            case SAVINGS -> new BigDecimal("1000.00");
            case CURRENT -> new BigDecimal("10000.00");
            case SALARY -> BigDecimal.ZERO;
            case BUSINESS -> new BigDecimal("25000.00");
            default -> new BigDecimal("5000.00");
        };
    }

    private BigDecimal getDailyLimit(AccountType accountType) {
        return switch (accountType) {
            case SAVINGS -> new BigDecimal("500000.00");
            case CURRENT -> new BigDecimal("2000000.00");
            case SALARY -> new BigDecimal("500000.00");
            case BUSINESS -> new BigDecimal("5000000.00");
            default -> new BigDecimal("500000.00");
        };
    }
}
