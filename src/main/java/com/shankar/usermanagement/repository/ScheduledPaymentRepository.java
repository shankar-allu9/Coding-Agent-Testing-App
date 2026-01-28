package com.shankar.usermanagement.repository;

import com.shankar.usermanagement.entity.Customer;
import com.shankar.usermanagement.entity.ScheduledPayment;
import com.shankar.usermanagement.enums.TransactionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

/**
 * Repository for ScheduledPayment entity operations.
 */
@Repository
public interface ScheduledPaymentRepository extends JpaRepository<ScheduledPayment, Long> {

    Optional<ScheduledPayment> findByScheduleReferenceNumber(String scheduleReferenceNumber);

    List<ScheduledPayment> findByCustomer(Customer customer);

    @Query("SELECT sp FROM ScheduledPayment sp WHERE sp.customer.customerId = :customerId AND sp.status = 'SCHEDULED'")
    List<ScheduledPayment> findActiveScheduledPayments(String customerId);

    @Query("SELECT sp FROM ScheduledPayment sp WHERE sp.scheduledDate = :date AND sp.status = 'SCHEDULED'")
    List<ScheduledPayment> findPaymentsDueOn(LocalDate date);

    @Query("SELECT sp FROM ScheduledPayment sp WHERE sp.scheduledDate <= :date AND sp.status = 'SCHEDULED'")
    List<ScheduledPayment> findPendingPayments(LocalDate date);

    List<ScheduledPayment> findByStatus(TransactionStatus status);

    @Query("SELECT COUNT(sp) FROM ScheduledPayment sp WHERE sp.customer.customerId = :customerId AND sp.status = 'SCHEDULED'")
    int countScheduledPayments(String customerId);

    @Query("SELECT sp FROM ScheduledPayment sp WHERE sp.isRecurring = true AND sp.status = 'SCHEDULED'")
    List<ScheduledPayment> findActiveRecurringPayments();

    boolean existsByScheduleReferenceNumber(String scheduleReferenceNumber);
}
