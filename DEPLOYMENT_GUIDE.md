# SmartPay Banking Application - Deployment Guide

## Overview
The SmartPay Banking Application is now configured as a full-stack application with:
- **Backend**: Spring Boot REST API (Java 17)
- **Frontend**: React with Vite (packaged inside the JAR)
- **Database**: H2 in-memory database
- **Logging**: Comprehensive logging with separate application and error logs

## What Was Configured

### 1. Frontend Integration
- ✅ Updated Vite configuration to build directly into Spring Boot's static resources
- ✅ Created SpaController to handle React client-side routing
- ✅ Updated SecurityConfig to allow static resources and frontend routes

### 2. Maven Build Configuration
- ✅ Added frontend-maven-plugin to build React app during Maven build
- ✅ Configured Node.js v22.12.0 and npm v10.9.0 for frontend builds
- ✅ Automated the entire build process in a single JAR file

### 3. Logging Configuration
- ✅ Created logback-spring.xml with separate log files:
  - `logs/application.log` - All application logs (INFO, DEBUG, WARN, ERROR)
  - `logs/error.log` - Only ERROR level logs
- ✅ Configured log rotation (10MB per file, 30 days retention)
- ✅ Updated application.yml with logging configuration

## Project Structure

```
Coding-Agent-Testing-App/
├── src/
│   ├── main/
│   │   ├── java/com/shankar/usermanagement/
│   │   │   ├── controller/
│   │   │   │   ├── SpaController.java (NEW - handles React routing)
│   │   │   │   └── ... (other REST controllers)
│   │   │   ├── config/
│   │   │   │   └── SecurityConfig.java (UPDATED)
│   │   │   └── ...
│   │   └── resources/
│   │       ├── application.yml (UPDATED - logging config)
│   │       ├── logback-spring.xml (NEW - detailed logging)
│   │       └── static/ (GENERATED - React build output)
│   │           ├── index.html
│   │           └── assets/
│   └── test/
├── smartpay-ui/ (React Frontend)
│   ├── src/
│   ├── vite.config.ts (UPDATED - builds to Spring Boot static folder)
│   └── package.json
├── logs/ (NEW - Application logs)
│   ├── application.log
│   └── error.log
├── target/
│   └── smartpay-banking-1.0.0-SNAPSHOT.jar (Complete packaged app)
└── pom.xml (UPDATED - frontend build integration)
```

## Building the Application

### Clean Build (Recommended)
```powershell
mvn clean package -DskipTests
```

This single command will:
1. Download and install Node.js and npm (if needed)
2. Install frontend npm dependencies
3. Build the React frontend
4. Copy built files to Spring Boot static resources
5. Compile Java code
6. Package everything into a single executable JAR

### Build with Tests
```powershell
mvn clean package
```

## Running the Application

### Option 1: Run from JAR (Recommended for Production)
```powershell
java -jar target\smartpay-banking-1.0.0-SNAPSHOT.jar
```

### Option 2: Run with Maven
```powershell
mvn spring-boot:run
```

### Option 3: Run from IDE
Run the main class: `com.shankar.usermanagement.UserManagementApplication`

## Accessing the Application

### Main Application
- **URL**: http://localhost:8080
- **Description**: React frontend (Dashboard, Accounts, Transfers, etc.)

### API Endpoints
- **Base URL**: http://localhost:8080/api/v1
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs**: http://localhost:8080/v3/api-docs

### Database Console
- **H2 Console**: http://localhost:8080/h2-console
- **JDBC URL**: `jdbc:h2:mem:smartpaydb`
- **Username**: `sa`
- **Password**: (empty)

### Monitoring
- **Health Check**: http://localhost:8080/actuator/health
- **Info**: http://localhost:8080/actuator/info
- **Metrics**: http://localhost:8080/actuator/metrics

## Log Files

### Application Log (logs/application.log)
Contains all application logs including:
- Application startup/shutdown events
- INFO, DEBUG, WARN, and ERROR messages
- Request/response logs
- Database operations
- Business logic execution

### Error Log (logs/error.log)
Contains only ERROR level logs for quick error identification:
- Exceptions and stack traces
- Application errors
- Critical issues

### Log Rotation
- Maximum file size: 10MB per file
- Retention period: 30 days
- Total size cap: 1GB for application logs, 500MB for error logs
- Naming pattern: `application-YYYY-MM-DD.i.log`

## Frontend Routes

The React application handles these routes:
- `/` - Dashboard (redirects to /dashboard)
- `/dashboard` - Main dashboard with analytics
- `/accounts` - Account management
- `/transfers` - Fund transfers (IMPS, NEFT, RTGS, UPI)
- `/beneficiaries` - Beneficiary management
- `/bills` - Bill payments
- `/scheduled-payments` - Scheduled payments
- `/more` - Additional features

## API Routes

All backend API endpoints are under `/api/v1/*`:
- `/api/v1/accounts` - Account operations
- `/api/v1/transfers` - Transfer operations
- `/api/v1/beneficiaries` - Beneficiary management
- `/api/v1/bills` - Bill payment operations
- `/api/v1/scheduled-payments` - Scheduled payment management
- `/api/v1/dashboard` - Dashboard analytics
- `/api/v1/health` - Health check
- `/api/v1/users` - User management

## Development Workflow

### Frontend Development Only
If you want to develop the frontend separately with hot reload:

1. Start the backend:
   ```powershell
   mvn spring-boot:run
   ```

2. In a separate terminal, start the frontend dev server:
   ```powershell
   cd smartpay-ui
   npm run dev
   ```

3. Access the frontend at http://localhost:3000
   - API calls will proxy to backend at http://localhost:8080

### Full Stack Development
Make changes to either frontend or backend and rebuild:
```powershell
mvn clean package -DskipTests
java -jar target\smartpay-banking-1.0.0-SNAPSHOT.jar
```

## Configuration Files

### Key Configuration Changes Made

#### 1. vite.config.ts
```typescript
build: {
  outDir: '../src/main/resources/static',
  emptyOutDir: true,
}
```

#### 2. pom.xml
- Added frontend-maven-plugin (v1.15.0)
- Configured Node.js v22.12.0 and npm v10.9.0
- Automated npm install and build

#### 3. application.yml
- Added file logging configuration
- Configured log patterns and rotation

#### 4. logback-spring.xml (NEW)
- Console appender for development
- File appender for application logs
- Separate error log appender
- Rolling policy configuration

#### 5. SecurityConfig.java
- Added permitAll for static resources (/*, /static/**, /assets/**)
- Added permitAll for React routes

#### 6. SpaController.java (NEW)
- Forwards non-API routes to index.html
- Enables React Router client-side routing

## Troubleshooting

### Port 8080 Already in Use
```powershell
# Find and stop process using port 8080
Get-NetTCPConnection -LocalPort 8080 | Select-Object -ExpandProperty OwningProcess | Stop-Process -Force
```

### Clear Maven Cache
```powershell
mvn clean
Remove-Item -Recurse -Force target/node
```

### Frontend Build Issues
```powershell
cd smartpay-ui
Remove-Item -Recurse -Force node_modules
npm install
npm run build
```

### View Recent Logs
```powershell
# Last 50 lines of application log
Get-Content logs\application.log -Tail 50

# Last 20 lines of error log
Get-Content logs\error.log -Tail 20

# Follow logs in real-time
Get-Content logs\application.log -Wait -Tail 20
```

## Production Deployment Checklist

Before deploying to production:

- [ ] Update security configuration (remove permitAll, add authentication)
- [ ] Configure production database (PostgreSQL, MySQL, etc.)
- [ ] Update CORS configuration for production domains
- [ ] Configure external log aggregation (ELK, Splunk, etc.)
- [ ] Enable HTTPS/TLS
- [ ] Set production logging levels (reduce DEBUG logs)
- [ ] Configure production-specific application.yml
- [ ] Set up monitoring and alerting
- [ ] Configure backup strategy for logs
- [ ] Review and update security headers

## Sample Data

The application loads sample data on startup:
- 3 sample customers
- 6 sample accounts
- 5 sample beneficiaries
- 5 sample transactions

This is configured in `SampleDataLoader.java` and runs automatically.

## Technology Stack

### Backend
- Spring Boot 3.2.1
- Spring Data JPA
- Spring Security
- H2 Database
- Hibernate
- Lombok
- Jackson (JSON)
- SpringDoc OpenAPI (Swagger)

### Frontend
- React 19.2.0
- TypeScript 5.9.3
- Vite 7.2.5 (Rolldown)
- React Router 7.13.0
- Axios 1.13.4
- Tailwind CSS 3.4.19
- Recharts 3.7.0 (Charts)
- Lucide React (Icons)
- i18next (Internationalization)

### Build Tools
- Maven 3.x
- Node.js 22.12.0
- npm 10.9.0

## Support

For issues or questions:
1. Check the logs in `logs/` directory
2. Review the `logs/error.log` for specific errors
3. Check Swagger UI for API documentation
4. Verify all services are running on correct ports

---

**Application Status**: ✅ Running on http://localhost:8080
**Build Date**: February 5, 2026
**Version**: 1.0.0-SNAPSHOT
