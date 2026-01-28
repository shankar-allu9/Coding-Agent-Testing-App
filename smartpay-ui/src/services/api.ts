import axios, { type AxiosInstance, type AxiosResponse } from 'axios';
import type {
  Account,
  Transaction,
  Beneficiary,
  BillPayment,
  ScheduledPayment,
  DashboardData,
  FundTransferRequest,
  BillPaymentRequest,
  BeneficiaryRequest,
  SchedulePaymentRequest,
  ApiResponse,
} from '../types';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance with default config
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`📥 API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('Response error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// ===== Dashboard APIs =====
export const dashboardApi = {
  getDashboard: async (customerId: string): Promise<DashboardData> => {
    const response: AxiosResponse<DashboardData> = await apiClient.get(
      `/dashboard/${customerId}`
    );
    return response.data;
  },
};

// ===== Account APIs =====
export const accountApi = {
  getAccounts: async (customerId: string): Promise<Account[]> => {
    const response: AxiosResponse<Account[]> = await apiClient.get(
      `/accounts/customer/${customerId}`
    );
    return response.data;
  },

  getAccountByNumber: async (accountNumber: string): Promise<Account> => {
    const response: AxiosResponse<Account> = await apiClient.get(
      `/accounts/${accountNumber}`
    );
    return response.data;
  },

  getAccountBalance: async (accountNumber: string): Promise<{ balance: number; availableBalance: number }> => {
    const response = await apiClient.get(`/accounts/${accountNumber}/balance`);
    return response.data;
  },

  getMiniStatement: async (accountNumber: string): Promise<Transaction[]> => {
    const response: AxiosResponse<Transaction[]> = await apiClient.get(
      `/accounts/${accountNumber}/mini-statement`
    );
    return response.data;
  },
};

// ===== Transaction APIs =====
export const transactionApi = {
  getTransactions: async (accountNumber: string): Promise<Transaction[]> => {
    const response: AxiosResponse<Transaction[]> = await apiClient.get(
      `/accounts/${accountNumber}/transactions`
    );
    return response.data;
  },

  getTransactionById: async (transactionId: string): Promise<Transaction> => {
    const response: AxiosResponse<Transaction> = await apiClient.get(
      `/transactions/${transactionId}`
    );
    return response.data;
  },
};

// ===== Transfer APIs =====
export const transferApi = {
  fundTransfer: async (
    request: FundTransferRequest
  ): Promise<ApiResponse<Transaction>> => {
    const response: AxiosResponse<ApiResponse<Transaction>> = await apiClient.post(
      '/transfer/fund-transfer',
      request
    );
    return response.data;
  },

  quickTransfer: async (
    fromAccount: string,
    beneficiaryId: string,
    amount: number,
    pin: string
  ): Promise<ApiResponse<Transaction>> => {
    const response: AxiosResponse<ApiResponse<Transaction>> = await apiClient.post(
      '/transfer/quick-transfer',
      null,
      {
        params: { fromAccount, beneficiaryId, amount, pin },
      }
    );
    return response.data;
  },

  getPaymentModes: async (): Promise<string[]> => {
    const response: AxiosResponse<string[]> = await apiClient.get(
      '/transfer/payment-modes'
    );
    return response.data;
  },
};

// ===== Beneficiary APIs =====
export const beneficiaryApi = {
  getBeneficiaries: async (customerId: string): Promise<Beneficiary[]> => {
    const response: AxiosResponse<Beneficiary[]> = await apiClient.get(
      `/beneficiaries/customer/${customerId}`
    );
    return response.data;
  },

  addBeneficiary: async (
    customerId: string,
    request: BeneficiaryRequest
  ): Promise<ApiResponse<Beneficiary>> => {
    const response: AxiosResponse<ApiResponse<Beneficiary>> = await apiClient.post(
      `/beneficiaries/customer/${customerId}`,
      request
    );
    return response.data;
  },

  deleteBeneficiary: async (beneficiaryId: string): Promise<ApiResponse<void>> => {
    const response: AxiosResponse<ApiResponse<void>> = await apiClient.delete(
      `/beneficiaries/${beneficiaryId}`
    );
    return response.data;
  },

  verifyBeneficiary: async (beneficiaryId: string): Promise<ApiResponse<Beneficiary>> => {
    const response: AxiosResponse<ApiResponse<Beneficiary>> = await apiClient.post(
      `/beneficiaries/${beneficiaryId}/verify`
    );
    return response.data;
  },
};

// ===== Bill Payment APIs =====
export const billPaymentApi = {
  payBill: async (
    customerId: string,
    request: BillPaymentRequest
  ): Promise<ApiResponse<BillPayment>> => {
    const response: AxiosResponse<ApiResponse<BillPayment>> = await apiClient.post(
      `/bills/pay/${customerId}`,
      request
    );
    return response.data;
  },

  getBillHistory: async (customerId: string): Promise<BillPayment[]> => {
    const response: AxiosResponse<BillPayment[]> = await apiClient.get(
      `/bills/history/${customerId}`
    );
    return response.data;
  },

  getBillCategories: async (): Promise<string[]> => {
    const response: AxiosResponse<string[]> = await apiClient.get(
      '/bills/categories'
    );
    return response.data;
  },

  getBillers: async (category: string): Promise<string[]> => {
    const response: AxiosResponse<string[]> = await apiClient.get(
      `/bills/billers/${category}`
    );
    return response.data;
  },
};

// ===== Scheduled Payment APIs =====
export const scheduledPaymentApi = {
  schedulePayment: async (
    customerId: string,
    request: SchedulePaymentRequest
  ): Promise<ApiResponse<ScheduledPayment>> => {
    const response: AxiosResponse<ApiResponse<ScheduledPayment>> = await apiClient.post(
      `/scheduled-payments/customer/${customerId}`,
      request
    );
    return response.data;
  },

  getScheduledPayments: async (customerId: string): Promise<ScheduledPayment[]> => {
    const response: AxiosResponse<ScheduledPayment[]> = await apiClient.get(
      `/scheduled-payments/customer/${customerId}`
    );
    return response.data;
  },

  cancelScheduledPayment: async (scheduleId: string): Promise<ApiResponse<void>> => {
    const response: AxiosResponse<ApiResponse<void>> = await apiClient.delete(
      `/scheduled-payments/${scheduleId}`
    );
    return response.data;
  },

  getUpcomingPayments: async (customerId: string): Promise<ScheduledPayment[]> => {
    const response: AxiosResponse<ScheduledPayment[]> = await apiClient.get(
      `/scheduled-payments/customer/${customerId}/upcoming`
    );
    return response.data;
  },
};

export default apiClient;
