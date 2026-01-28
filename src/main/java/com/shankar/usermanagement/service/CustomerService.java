package com.shankar.usermanagement.service;

import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.repository.CustomerRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.Random;

/**
 * Service for Customer operations.
 */
@Service
@Transactional
public class CustomerService {

    private final CustomerRepository customerRepository;
    private final PasswordEncoder passwordEncoder;
    private final Random random = new Random();

    public CustomerService(CustomerRepository customerRepository, PasswordEncoder passwordEncoder) {
        this.customerRepository = customerRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public List<Customer> getAllActiveCustomers() {
        return customerRepository.findByActiveTrue();
    }

    @Transactional(readOnly = true)
    public Optional<Customer> getCustomerById(String customerId) {
        return customerRepository.findByCustomerId(customerId);
    }

    @Transactional(readOnly = true)
    public Optional<Customer> getCustomerByEmail(String email) {
        return customerRepository.findByEmail(email);
    }

    @Transactional(readOnly = true)
    public Optional<Customer> getCustomerByMobile(String mobileNumber) {
        return customerRepository.findByMobileNumber(mobileNumber);
    }

    public Customer registerCustomer(Customer.Builder builder) {
        // Generate unique customer ID
        String customerId = generateCustomerId();
        builder.customerId(customerId);
        
        Customer customer = builder.build();
        return customerRepository.save(customer);
    }

    public Customer updateProfile(Customer customer) {
        customer.setUpdatedAt(Instant.now());
        return customerRepository.save(customer);
    }

    public boolean verifyTransactionPin(Customer customer, String pin) {
        return customer.getTransactionPin() != null && 
               customer.getTransactionPin().equals(pin);
    }

    public void setTransactionPin(Customer customer, String pin) {
        customer.setTransactionPin(pin);
        customerRepository.save(customer);
    }

    public void updateLastLogin(Customer customer) {
        customer.setLastLoginAt(Instant.now());
        customerRepository.save(customer);
    }

    public boolean verifyPassword(Customer customer, String rawPassword) {
        return passwordEncoder.matches(rawPassword, customer.getPasswordHash());
    }

    public void changePassword(Customer customer, String newPassword) {
        customer.setPasswordHash(passwordEncoder.encode(newPassword));
        customer.setUpdatedAt(Instant.now());
        customerRepository.save(customer);
    }

    public void markKycVerified(Customer customer) {
        customer.setKycVerified(true);
        customer.setUpdatedAt(Instant.now());
        customerRepository.save(customer);
    }

    public boolean emailExists(String email) {
        return customerRepository.existsByEmail(email);
    }

    public boolean mobileExists(String mobileNumber) {
        return customerRepository.existsByMobileNumber(mobileNumber);
    }

    private String generateCustomerId() {
        String customerId;
        do {
            customerId = "CUST" + String.format("%08d", random.nextInt(100000000));
        } while (customerRepository.existsByCustomerId(customerId));
        return customerId;
    }
}
