package com.shankar.usermanagement.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * OpenAPI/Swagger configuration for API documentation.
 */
@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI smartPayOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("SmartPay Banking API")
                .description("""
                    ## SmartPay - Modern Banking & Payment Platform
                    
                    A comprehensive banking API providing:
                    - **Account Management** - View balances, account details, statements
                    - **Fund Transfers** - IMPS, NEFT, RTGS, UPI payments
                    - **Bill Payments** - Pay utilities, mobile, DTH, insurance bills
                    - **Beneficiary Management** - Add, manage transfer beneficiaries
                    - **Scheduled Payments** - Future-dated and recurring transfers
                    - **Dashboard** - Account summary and transaction overview
                    
                    ### Authentication
                    For demo purposes, pass `X-Customer-ID` header with customer ID.
                    
                    ### Demo Credentials
                    - **Customer 1**: CUST00000001 (PIN: 1234)
                    - **Customer 2**: CUST00000002 (PIN: 5678)
                    - **Customer 3**: CUST00000003 (PIN: 9012)
                    """)
                .version("1.0.0")
                .contact(new Contact()
                    .name("SmartPay Support")
                    .email("support@smartpay.com")
                    .url("https://smartpay.com"))
                .license(new License()
                    .name("MIT License")
                    .url("https://opensource.org/licenses/MIT")))
            .servers(List.of(
                new Server()
                    .url("http://localhost:8080")
                    .description("Development Server")
            ));
    }
}
