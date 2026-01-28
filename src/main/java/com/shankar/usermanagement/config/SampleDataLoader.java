package com.shankar.usermanagement.config;

import com.shankar.usermanagement.entity.*;
import com.shankar.usermanagement.enums.*;
import com.shankar.usermanagement.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Sample data loader for demo purposes.
 * Creates sample customers, accounts, beneficiaries, and transactions.
 */
@Configuration
public class SampleDataLoader {

    private static final Logger log = LoggerFactory.getLogger(SampleDataLoader.class);

    @Bean
    CommandLineRunner loadSampleData(CustomerRepository customerRepository,
                                     AccountRepository accountRepository,
                                     BeneficiaryRepository beneficiaryRepository,
                                     TransactionRepository transactionRepository,
                                     PasswordEncoder passwordEncoder) {
        return args -> {
            log.info("=== Loading SmartPay Banking Sample Data ===");

            // Create Sample Customers
            Customer customer1 = createCustomer(customerRepository, passwordEncoder,
                "CUST00000001", "Rajesh", "Kumar", "rajesh.kumar@email.com", 
                "9876543210", LocalDate.of(1985, 5, 15), "Male",
                "ABCDE1234F", "123456789012",
                "123, MG Road, Koramangala", "Bangalore", "Karnataka", "560034",
                "Software Engineer", "10-20 Lakhs", "1234");

            Customer customer2 = createCustomer(customerRepository, passwordEncoder,
                "CUST00000002", "Priya", "Sharma", "priya.sharma@email.com",
                "9876543211", LocalDate.of(1990, 8, 22), "Female",
                "FGHIJ5678K", "234567890123",
                "456, Park Street", "Mumbai", "Maharashtra", "400001",
                "Business Owner", "20-50 Lakhs", "5678");

            Customer customer3 = createCustomer(customerRepository, passwordEncoder,
                "CUST00000003", "Amit", "Patel", "amit.patel@email.com",
                "9876543212", LocalDate.of(1988, 3, 10), "Male",
                "KLMNO9012P", "345678901234",
                "789, Gandhi Nagar", "Ahmedabad", "Gujarat", "380001",
                "Doctor", "50+ Lakhs", "9012");

            log.info("Created 3 sample customers");

            // Create Accounts for Customer 1
            Account acc1_savings = createAccount(accountRepository, customer1,
                "1001SA10000001", AccountType.SAVINGS, new BigDecimal("150000.00"),
                "SMPY0001234", "Koramangala Branch", "Bangalore");

            Account acc1_current = createAccount(accountRepository, customer1,
                "1001CA10000002", AccountType.CURRENT, new BigDecimal("500000.00"),
                "SMPY0001234", "Koramangala Branch", "Bangalore");

            // Create Accounts for Customer 2
            Account acc2_savings = createAccount(accountRepository, customer2,
                "1001SA20000001", AccountType.SAVINGS, new BigDecimal("250000.00"),
                "SMPY0002345", "Bandra Branch", "Mumbai");

            Account acc2_salary = createAccount(accountRepository, customer2,
                "1001SL20000002", AccountType.SALARY, new BigDecimal("85000.00"),
                "SMPY0002345", "Bandra Branch", "Mumbai");

            // Create Accounts for Customer 3
            Account acc3_savings = createAccount(accountRepository, customer3,
                "1001SA30000001", AccountType.SAVINGS, new BigDecimal("750000.00"),
                "SMPY0003456", "CG Road Branch", "Ahmedabad");

            Account acc3_fd = createAccount(accountRepository, customer3,
                "1001FD30000002", AccountType.FIXED_DEPOSIT, new BigDecimal("1000000.00"),
                "SMPY0003456", "CG Road Branch", "Ahmedabad");

            log.info("Created 6 sample accounts");

            // Create Beneficiaries for Customer 1
            createBeneficiary(beneficiaryRepository, customer1,
                "Priya Sharma", "Priya", acc2_savings.getAccountNumber(),
                "SMPY0002345", "SmartPay Bank", "Bandra Branch", "9876543211");

            createBeneficiary(beneficiaryRepository, customer1,
                "HDFC Credit Card", "CC Payment", "1234567890123456",
                "HDFC0001234", "HDFC Bank", "Main Branch", null);

            createBeneficiary(beneficiaryRepository, customer1,
                "Rahul Singh", "Rahul", "50100012345678",
                "HDFC0004567", "HDFC Bank", "Indiranagar Branch", "9988776655");

            // Create Beneficiaries for Customer 2
            createBeneficiary(beneficiaryRepository, customer2,
                "Rajesh Kumar", "Rajesh", acc1_savings.getAccountNumber(),
                "SMPY0001234", "SmartPay Bank", "Koramangala Branch", "9876543210");

            createBeneficiary(beneficiaryRepository, customer2,
                "Amit Patel", "Amit", acc3_savings.getAccountNumber(),
                "SMPY0003456", "SmartPay Bank", "CG Road Branch", "9876543212");

            log.info("Created 5 sample beneficiaries");

            // Create Sample Transactions for Customer 1
            createTransaction(transactionRepository, acc1_savings, acc2_savings,
                "TXN" + System.currentTimeMillis() + "001",
                TransactionType.TRANSFER, PaymentMode.IMPS,
                new BigDecimal("5000.00"), "Transfer to Priya");

            createTransaction(transactionRepository, acc1_savings, null,
                "TXN" + System.currentTimeMillis() + "002",
                TransactionType.BILL_PAYMENT, PaymentMode.INTERNAL,
                new BigDecimal("2500.00"), "Electricity Bill - TATA Power");

            createTransaction(transactionRepository, acc1_current, null,
                "TXN" + System.currentTimeMillis() + "003",
                TransactionType.TRANSFER, PaymentMode.NEFT,
                new BigDecimal("25000.00"), "NEFT to HDFC Account");

            // Create Sample Transactions for Customer 2
            createTransaction(transactionRepository, acc2_savings, acc1_savings,
                "TXN" + System.currentTimeMillis() + "004",
                TransactionType.TRANSFER, PaymentMode.UPI,
                new BigDecimal("3000.00"), "Payment to Rajesh");

            createTransaction(transactionRepository, acc2_salary, null,
                "TXN" + System.currentTimeMillis() + "005",
                TransactionType.BILL_PAYMENT, PaymentMode.INTERNAL,
                new BigDecimal("1500.00"), "Mobile Postpaid - Airtel");

            log.info("Created 5 sample transactions");

            log.info("=== SmartPay Banking Sample Data Loaded Successfully ===");
            log.info("");
            log.info("============================================================");
            log.info("  DEMO CREDENTIALS FOR TESTING");
            log.info("============================================================");
            log.info("  Customer 1:");
            log.info("    Customer ID: CUST00000001");
            log.info("    Email: rajesh.kumar@email.com");
            log.info("    Mobile: 9876543210");
            log.info("    Transaction PIN: 1234");
            log.info("    Accounts: 1001SA10000001 (Savings), 1001CA10000002 (Current)");
            log.info("");
            log.info("  Customer 2:");
            log.info("    Customer ID: CUST00000002");
            log.info("    Email: priya.sharma@email.com");
            log.info("    Mobile: 9876543211");
            log.info("    Transaction PIN: 5678");
            log.info("    Accounts: 1001SA20000001 (Savings), 1001SL20000002 (Salary)");
            log.info("");
            log.info("  Customer 3:");
            log.info("    Customer ID: CUST00000003");
            log.info("    Email: amit.patel@email.com");
            log.info("    Mobile: 9876543212");
            log.info("    Transaction PIN: 9012");
            log.info("    Accounts: 1001SA30000001 (Savings), 1001FD30000002 (FD)");
            log.info("============================================================");
            log.info("");
            log.info("  API Documentation: http://localhost:8080/swagger-ui.html");
            log.info("  H2 Console: http://localhost:8080/h2-console");
            log.info("============================================================");
        };
    }

    private Customer createCustomer(CustomerRepository repo, PasswordEncoder encoder,
                                     String customerId, String firstName, String lastName,
                                     String email, String mobile, LocalDate dob, String gender,
                                     String pan, String aadhaar, String address, String city,
                                     String state, String pincode, String occupation,
                                     String income, String pin) {
        Customer customer = Customer.builder()
            .customerId(customerId)
            .firstName(firstName)
            .lastName(lastName)
            .email(email)
            .mobileNumber(mobile)
            .passwordHash(encoder.encode("Password@123"))
            .dateOfBirth(dob)
            .gender(gender)
            .panNumber(pan)
            .aadhaarNumber(aadhaar)
            .address(address)
            .city(city)
            .state(state)
            .pincode(pincode)
            .occupation(occupation)
            .incomeRange(income)
            .transactionPin(pin)
            .build();
        
        customer.setKycVerified(true);
        customer.setMobileVerified(true);
        customer.setEmailVerified(true);
        
        return repo.save(customer);
    }

    private Account createAccount(AccountRepository repo, Customer customer,
                                   String accountNumber, AccountType type, BigDecimal balance,
                                   String ifsc, String branch, String city) {
        Account account = Account.builder()
            .accountNumber(accountNumber)
            .customer(customer)
            .accountType(type)
            .balance(balance)
            .minimumBalance(getMinBalance(type))
            .dailyTransferLimit(getDailyLimit(type))
            .ifscCode(ifsc)
            .branchName(branch)
            .branchAddress("SmartPay Bank, " + branch + ", " + city)
            .build();
        
        return repo.save(account);
    }

    private Beneficiary createBeneficiary(BeneficiaryRepository repo, Customer customer,
                                           String name, String nick, String accNum,
                                           String ifsc, String bank, String branch, String mobile) {
        Beneficiary beneficiary = Beneficiary.builder()
            .customer(customer)
            .beneficiaryName(name)
            .nickName(nick)
            .accountNumber(accNum)
            .ifscCode(ifsc)
            .bankName(bank)
            .branchName(branch)
            .mobileNumber(mobile)
            .build();
        
        beneficiary.setVerified(true);
        return repo.save(beneficiary);
    }

    private void createTransaction(TransactionRepository repo, Account source, Account dest,
                                    String refNum, TransactionType type, PaymentMode mode,
                                    BigDecimal amount, String desc) {
        Transaction txn = Transaction.builder()
            .referenceNumber(refNum)
            .sourceAccount(source)
            .destinationAccount(dest)
            .transactionType(type)
            .paymentMode(mode)
            .amount(amount)
            .description(desc)
            .build();
        
        String utr = "UTR" + System.currentTimeMillis() + (int)(Math.random() * 10000);
        txn.markSuccess(utr, source.getBalance());
        repo.save(txn);
    }

    private BigDecimal getMinBalance(AccountType type) {
        return switch (type) {
            case SAVINGS -> new BigDecimal("1000.00");
            case CURRENT -> new BigDecimal("10000.00");
            case SALARY -> BigDecimal.ZERO;
            case BUSINESS -> new BigDecimal("25000.00");
            default -> new BigDecimal("5000.00");
        };
    }

    private BigDecimal getDailyLimit(AccountType type) {
        return switch (type) {
            case SAVINGS -> new BigDecimal("500000.00");
            case CURRENT -> new BigDecimal("2000000.00");
            case SALARY -> new BigDecimal("500000.00");
            case BUSINESS -> new BigDecimal("5000000.00");
            default -> new BigDecimal("500000.00");
        };
    }
}
