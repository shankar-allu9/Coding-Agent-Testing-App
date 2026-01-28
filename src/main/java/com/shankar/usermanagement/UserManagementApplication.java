package com.shankar.usermanagement;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * SmartPay Banking Application
 * 
 * A modern banking and payment platform providing:
 * - Account Management
 * - Fund Transfers (IMPS, NEFT, RTGS, UPI)
 * - Bill Payments
 * - Scheduled Payments
 * - Beneficiary Management
 * 
 * Built with Spring Boot 3.x and Java 17
 */
@SpringBootApplication
public class UserManagementApplication {

    public static void main(String[] args) {
        SpringApplication.run(UserManagementApplication.class, args);
    }
}
