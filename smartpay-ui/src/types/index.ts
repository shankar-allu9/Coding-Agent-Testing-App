// Types for SmartPay Banking Application

export interface Customer {
  id: number;
  customerId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  panNumber: string;
  kycVerified: boolean;
  createdAt: string;
}

export interface Account {
  id: number;
  accountNumber: string;
  accountType: string;
  balance: number;
  availableBalance: number;
  currency: string;
  status: string;
  dailyTransferLimit: number;
  monthlyTransferLimit: number;
  interestRate: number;
  ifscCode: string;
  branchName: string;
  customerId: string;
  createdAt: string;
}

export interface Transaction {
  id: number;
  transactionId: string;
  transactionType: string;
  amount: number;
  currency: string;
  status: string;
  description: string;
  fromAccount: string;
  toAccount: string;
  beneficiaryName: string;
  paymentMode: string;
  utrNumber: string;
  transactionDate: string;
  completedAt: string;
}

export interface Beneficiary {
  id: number;
  beneficiaryId: string;
  nickname: string;
  accountNumber: string;
  accountHolderName: string;
  bankName: string;
  ifscCode: string;
  beneficiaryType: string;
  isVerified: boolean;
  isActive: boolean;
  dailyLimit: number;
  createdAt: string;
}

export interface BillPayment {
  id: number;
  paymentId: string;
  billCategory: string;
  billerName: string;
  consumerNumber: string;
  billAmount: number;
  convenienceFee: number;
  totalAmount: number;
  status: string;
  paymentDate: string;
}

export interface ScheduledPayment {
  id: number;
  scheduleId: string;
  paymentType: string;
  amount: number;
  frequency: string;
  nextExecutionDate: string;
  beneficiaryName: string;
  status: string;
  totalExecutions: number;
  completedExecutions: number;
}

export interface DashboardData {
  customer: Customer;
  totalBalance: number;
  totalAccounts: number;
  activeAccounts: number;
  pendingTransactions: number;
  monthlySpending: number;
  monthlyIncome: number;
  accounts: Account[];
  recentTransactions: Transaction[];
}

export interface FundTransferRequest {
  fromAccountNumber: string;
  toAccountNumber: string;
  amount: number;
  paymentMode: string;
  remarks: string;
  transactionPin: string;
}

export interface BillPaymentRequest {
  fromAccountNumber: string;
  billCategory: string;
  billerName: string;
  consumerNumber: string;
  amount: number;
  transactionPin: string;
}

export interface BeneficiaryRequest {
  nickname: string;
  accountNumber: string;
  accountHolderName: string;
  bankName: string;
  ifscCode: string;
  beneficiaryType: string;
  dailyLimit: number;
}

export interface SchedulePaymentRequest {
  fromAccountNumber: string;
  toAccountNumber: string;
  amount: number;
  paymentMode: string;
  scheduledDate: string;
  frequency: string;
  remarks: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

export type PaymentMode = 'IMPS' | 'NEFT' | 'RTGS' | 'UPI' | 'INTERNAL';

export type BillCategory = 
  | 'ELECTRICITY' 
  | 'GAS' 
  | 'WATER' 
  | 'MOBILE' 
  | 'DTH' 
  | 'BROADBAND' 
  | 'INSURANCE' 
  | 'CREDIT_CARD' 
  | 'LOAN_EMI';

export type TransactionStatus = 'SUCCESS' | 'PENDING' | 'FAILED' | 'PROCESSING';

export type AccountStatus = 'ACTIVE' | 'INACTIVE' | 'FROZEN' | 'CLOSED';
