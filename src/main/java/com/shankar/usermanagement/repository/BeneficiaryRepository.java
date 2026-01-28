package com.shankar.usermanagement.repository;

import com.shankar.usermanagement.entity.Beneficiary;
import com.shankar.usermanagement.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for Beneficiary entity operations.
 */
@Repository
public interface BeneficiaryRepository extends JpaRepository<Beneficiary, Long> {

    List<Beneficiary> findByCustomer(Customer customer);

    List<Beneficiary> findByCustomerAndActiveTrue(Customer customer);

    List<Beneficiary> findByCustomer_CustomerId(String customerId);

    @Query("SELECT b FROM Beneficiary b WHERE b.customer.customerId = :customerId AND b.active = true")
    List<Beneficiary> findActiveByCustomerId(String customerId);

    Optional<Beneficiary> findByIdAndCustomer(Long id, Customer customer);

    Optional<Beneficiary> findByCustomerAndAccountNumber(Customer customer, String accountNumber);

    @Query("SELECT b FROM Beneficiary b WHERE b.customer.customerId = :customerId AND b.accountNumber = :accountNumber")
    Optional<Beneficiary> findByCustomerIdAndAccountNumber(String customerId, String accountNumber);

    boolean existsByCustomerAndAccountNumber(Customer customer, String accountNumber);

    @Query("SELECT b FROM Beneficiary b WHERE b.customer = :customer AND b.verified = true AND b.active = true")
    List<Beneficiary> findVerifiedBeneficiaries(Customer customer);

    @Query("SELECT b FROM Beneficiary b WHERE b.customer.customerId = :customerId AND (LOWER(b.beneficiaryName) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR LOWER(b.nickName) LIKE LOWER(CONCAT('%', :searchTerm, '%')))")
    List<Beneficiary> searchByName(String customerId, String searchTerm);
}
