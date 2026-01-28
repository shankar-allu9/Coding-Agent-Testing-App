package com.shankar.usermanagement.repository;

import com.shankar.usermanagement.entity.BillPayment;
import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.enums.BillCategory;
import com.shankar.usermanagement.enums.TransactionStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Repository for BillPayment entity operations.
 */
@Repository
public interface BillPaymentRepository extends JpaRepository<BillPayment, Long> {

    Optional<BillPayment> findByPaymentReferenceNumber(String paymentReferenceNumber);

    List<BillPayment> findByCustomer(Customer customer);

    Page<BillPayment> findByCustomerOrderByPaymentDateDesc(Customer customer, Pageable pageable);

    @Query("SELECT bp FROM BillPayment bp WHERE bp.customer.customerId = :customerId ORDER BY bp.paymentDate DESC")
    Page<BillPayment> findByCustomerId(String customerId, Pageable pageable);

    List<BillPayment> findByCustomerAndBillCategory(Customer customer, BillCategory category);

    List<BillPayment> findByStatus(TransactionStatus status);

    @Query("SELECT bp FROM BillPayment bp WHERE bp.customer.customerId = :customerId AND bp.status = 'SUCCESS' AND bp.paymentDate >= :startOfMonth")
    List<BillPayment> findSuccessfulBillsThisMonth(String customerId, LocalDateTime startOfMonth);

    @Query("SELECT COUNT(bp) FROM BillPayment bp WHERE bp.customer.customerId = :customerId AND bp.status = 'SUCCESS' AND bp.paymentDate >= :startOfMonth")
    int countBillsPaidThisMonth(String customerId, LocalDateTime startOfMonth);

    @Query("SELECT bp FROM BillPayment bp WHERE bp.customer = :customer AND bp.consumerNumber = :consumerNumber AND bp.billerName = :billerName ORDER BY bp.paymentDate DESC")
    List<BillPayment> findByConsumerAndBiller(Customer customer, String consumerNumber, String billerName);

    List<BillPayment> findByIsRecurringTrue();

    boolean existsByPaymentReferenceNumber(String paymentReferenceNumber);
}
