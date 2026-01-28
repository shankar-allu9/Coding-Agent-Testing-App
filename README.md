# SmartPay Banking Application

A modern, feature-rich banking and payment platform built with Spring Boot 3.x and Java 17.

## Features

- **Account Management** - View balances, account details, manage multiple accounts
- **Fund Transfers** - Support for IMPS, NEFT, RTGS, UPI, and internal transfers
- **Bill Payments** - Pay utilities, mobile, DTH, insurance, and more
- **Beneficiary Management** - Add, manage, and verify transfer beneficiaries
- **Scheduled Payments** - Future-dated and recurring payment scheduling
- **Dashboard** - Comprehensive overview with account summary and transactions

## Tech Stack

- Java 17
- Spring Boot 3.2.1
- Spring Data JPA
- Spring Security
- H2 Database (in-memory)
- Swagger/OpenAPI 3.0
- Maven

## Quick Start

### Prerequisites
- Java 17+
- Maven 3.8+

### Run the Application

```bash
# Navigate to project directory
cd Coding-Agent-Testing-App

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The application will start at `http://localhost:8080`

## API Documentation

Access Swagger UI: **http://localhost:8080/swagger-ui.html**

### Demo Credentials

| Customer | Customer ID | Email | Mobile | Transaction PIN |
|----------|-------------|-------|--------|-----------------|
| Rajesh Kumar | CUST00000001 | rajesh.kumar@email.com | 9876543210 | 1234 |
| Priya Sharma | CUST00000002 | priya.sharma@email.com | 9876543211 | 5678 |
| Amit Patel | CUST00000003 | amit.patel@email.com | 9876543212 | 9012 |

### Sample Accounts

| Account Number | Type | Customer | Balance |
|----------------|------|----------|---------|
| 1001SA10000001 | Savings | Rajesh Kumar | ₹1,50,000 |
| 1001CA10000002 | Current | Rajesh Kumar | ₹5,00,000 |
| 1001SA20000001 | Savings | Priya Sharma | ₹2,50,000 |
| 1001SL20000002 | Salary | Priya Sharma | ₹85,000 |
| 1001SA30000001 | Savings | Amit Patel | ₹7,50,000 |
| 1001FD30000002 | Fixed Deposit | Amit Patel | ₹10,00,000 |

## API Endpoints

### Dashboard
```
GET /api/v1/dashboard                    - Get customer dashboard
GET /api/v1/dashboard/profile            - Get customer profile
```

### Accounts
```
GET /api/v1/accounts/customer/{id}       - Get customer accounts
GET /api/v1/accounts/{accountNumber}     - Get account details
GET /api/v1/accounts/{accountNumber}/balance - Get account balance
```

### Fund Transfer
```
POST /api/v1/transfer                    - Transfer funds
GET  /api/v1/transfer/{referenceNumber}  - Get transaction status
GET  /api/v1/transfer/history/{accountNumber} - Get transaction history
GET  /api/v1/transfer/customer/{customerId}   - Get customer transactions
```

### Bill Payments
```
POST /api/v1/bills/pay                   - Pay a bill
GET  /api/v1/bills/history               - Get payment history
GET  /api/v1/bills/categories            - Get bill categories
GET  /api/v1/bills/billers/{category}    - Get billers by category
```

### Beneficiaries
```
GET    /api/v1/beneficiaries/customer/{id} - Get beneficiaries
POST   /api/v1/beneficiaries             - Add beneficiary
GET    /api/v1/beneficiaries/{id}        - Get beneficiary details
DELETE /api/v1/beneficiaries/{id}        - Delete beneficiary
GET    /api/v1/beneficiaries/search      - Search beneficiaries
```

### Scheduled Payments
```
POST   /api/v1/scheduled-payments        - Schedule a payment
GET    /api/v1/scheduled-payments        - Get scheduled payments
GET    /api/v1/scheduled-payments/{ref}  - Get scheduled payment details
DELETE /api/v1/scheduled-payments/{ref}  - Cancel scheduled payment
```

## Sample API Calls

### Get Dashboard
```bash
curl -X GET "http://localhost:8080/api/v1/dashboard" \
  -H "X-Customer-ID: CUST00000001"
```

### Transfer Funds (IMPS)
```bash
curl -X POST "http://localhost:8080/api/v1/transfer" \
  -H "Content-Type: application/json" \
  -H "X-Customer-ID: CUST00000001" \
  -d '{
    "sourceAccountNumber": "1001SA10000001",
    "destinationAccountNumber": "1001SA20000001",
    "destinationIfscCode": "SMPY0002345",
    "amount": 5000,
    "paymentMode": "IMPS",
    "beneficiaryName": "Priya Sharma",
    "remarks": "Payment for dinner",
    "transactionPin": "1234"
  }'
```

### Pay Electricity Bill
```bash
curl -X POST "http://localhost:8080/api/v1/bills/pay" \
  -H "Content-Type: application/json" \
  -H "X-Customer-ID: CUST00000001" \
  -d '{
    "sourceAccountNumber": "1001SA10000001",
    "billCategory": "ELECTRICITY",
    "billerName": "TATA Power",
    "consumerNumber": "101234567890",
    "consumerName": "Rajesh Kumar",
    "billAmount": 2500,
    "remarks": "Monthly bill",
    "transactionPin": "1234"
  }'
```

### Add Beneficiary
```bash
curl -X POST "http://localhost:8080/api/v1/beneficiaries" \
  -H "Content-Type: application/json" \
  -H "X-Customer-ID: CUST00000001" \
  -d '{
    "beneficiaryName": "John Doe",
    "nickName": "John",
    "accountNumber": "50100012345678",
    "ifscCode": "HDFC0001234",
    "bankName": "HDFC Bank",
    "branchName": "MG Road Branch",
    "mobileNumber": "9988776655",
    "transactionPin": "1234"
  }'
```

### Schedule Future Payment
```bash
curl -X POST "http://localhost:8080/api/v1/scheduled-payments" \
  -H "Content-Type: application/json" \
  -H "X-Customer-ID: CUST00000001" \
  -d '{
    "sourceAccountNumber": "1001SA10000001",
    "destinationAccountNumber": "1001SA20000001",
    "destinationIfscCode": "SMPY0002345",
    "beneficiaryName": "Priya Sharma",
    "amount": 10000,
    "paymentMode": "NEFT",
    "scheduledDate": "2026-02-15",
    "remarks": "Monthly rent",
    "isRecurring": true,
    "recurringFrequency": "MONTHLY",
    "recurringCount": 12,
    "transactionPin": "1234"
  }'
```

## Database Console

Access H2 Console: **http://localhost:8080/h2-console**

- **JDBC URL**: `jdbc:h2:mem:smartpaydb`
- **Username**: `sa`
- **Password**: (leave empty)

## Payment Modes

| Mode | Type | Max Limit | Fee |
|------|------|-----------|-----|
| IMPS | Instant | ₹2,00,000 | Free |
| NEFT | Non-instant | ₹1,00,00,000 | ₹2.50 |
| RTGS | Instant | ₹10,00,00,000 | ₹25.00 |
| UPI | Instant | ₹1,00,000 | Free |
| Internal | Instant | ₹5,00,00,000 | Free |

## Bill Categories

- Electricity, Gas, Water
- Mobile Postpaid/Prepaid
- DTH/Cable TV
- Broadband/Internet
- Insurance Premium
- Credit Card
- Loan EMI
- FASTag Recharge
- LPG Gas Booking

## Project Structure

```
src/main/java/com/shankar/usermanagement/
├── config/           # Configuration classes
│   ├── OpenApiConfig.java
│   ├── SampleDataLoader.java
│   └── SecurityConfig.java
├── controller/       # REST API controllers
│   ├── AccountController.java
│   ├── BeneficiaryController.java
│   ├── BillPaymentController.java
│   ├── DashboardController.java
│   ├── ScheduledPaymentController.java
│   └── TransferController.java
├── dto/              # Data Transfer Objects
├── entity/           # JPA entities
│   ├── Account.java
│   ├── Beneficiary.java
│   ├── BillPayment.java
│   ├── Customer.java
│   ├── ScheduledPayment.java
│   └── Transaction.java
├── enums/            # Enum types
├── exception/        # Exception handlers
├── repository/       # Data repositories
└── service/          # Business logic services
```

## License

MIT License
