import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Wallet,
  Eye,
  EyeOff,
  Copy,
  Share2,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  Filter,
  ChevronRight,
  CheckCircle,
} from 'lucide-react';
import type { Account, Transaction } from '../types';

// Mock data
const mockAccounts: Account[] = [
  {
    id: 1,
    accountNumber: '1001SA10000001',
    accountType: 'SAVINGS',
    balance: 58250,
    availableBalance: 58250,
    currency: 'INR',
    status: 'ACTIVE',
    dailyTransferLimit: 200000,
    monthlyTransferLimit: 1000000,
    interestRate: 3.5,
    ifscCode: 'SMPY0001001',
    branchName: 'Main Branch, Mumbai',
    customerId: 'CUST00000001',
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    accountNumber: '1001CA10000002',
    accountType: 'CURRENT',
    balance: 245500,
    availableBalance: 245500,
    currency: 'INR',
    status: 'ACTIVE',
    dailyTransferLimit: 500000,
    monthlyTransferLimit: 5000000,
    interestRate: 0,
    ifscCode: 'SMPY0001001',
    branchName: 'Main Branch, Mumbai',
    customerId: 'CUST00000001',
    createdAt: '2024-01-15',
  },
];

const mockTransactions: Transaction[] = [
  {
    id: 1,
    transactionId: 'TXN20240115001',
    transactionType: 'CREDIT',
    amount: 50000,
    currency: 'INR',
    status: 'SUCCESS',
    description: 'Salary Credit - January',
    fromAccount: '',
    toAccount: '1001SA10000001',
    beneficiaryName: 'ABC Technologies Pvt Ltd',
    paymentMode: 'NEFT',
    utrNumber: 'UTR123456789012345',
    transactionDate: '2024-01-15T10:30:00',
    completedAt: '2024-01-15T10:30:00',
  },
  {
    id: 2,
    transactionId: 'TXN20240116002',
    transactionType: 'DEBIT',
    amount: 5000,
    currency: 'INR',
    status: 'SUCCESS',
    description: 'Fund Transfer to Jane Smith',
    fromAccount: '1001SA10000001',
    toAccount: '1001SA20000001',
    beneficiaryName: 'Jane Smith',
    paymentMode: 'IMPS',
    utrNumber: 'UTR987654321098765',
    transactionDate: '2024-01-16T14:00:00',
    completedAt: '2024-01-16T14:00:00',
  },
  {
    id: 3,
    transactionId: 'TXN20240117003',
    transactionType: 'DEBIT',
    amount: 2500,
    currency: 'INR',
    status: 'SUCCESS',
    description: 'Electricity Bill Payment',
    fromAccount: '1001SA10000001',
    toAccount: '',
    beneficiaryName: 'BESCOM',
    paymentMode: 'INTERNAL',
    utrNumber: 'BILL123456789',
    transactionDate: '2024-01-17T09:15:00',
    completedAt: '2024-01-17T09:15:00',
  },
  {
    id: 4,
    transactionId: 'TXN20240118004',
    transactionType: 'DEBIT',
    amount: 15000,
    currency: 'INR',
    status: 'PENDING',
    description: 'Online Shopping - Amazon',
    fromAccount: '1001SA10000001',
    toAccount: 'AMAZON-PAY',
    beneficiaryName: 'Amazon Pay',
    paymentMode: 'UPI',
    utrNumber: '',
    transactionDate: '2024-01-18T16:45:00',
    completedAt: '',
  },
  {
    id: 5,
    transactionId: 'TXN20240119005',
    transactionType: 'CREDIT',
    amount: 25000,
    currency: 'INR',
    status: 'SUCCESS',
    description: 'Refund - Flight Booking',
    fromAccount: 'MAKEMYTRIP',
    toAccount: '1001SA10000001',
    beneficiaryName: 'MakeMyTrip',
    paymentMode: 'NEFT',
    utrNumber: 'UTR456789012345678',
    transactionDate: '2024-01-19T11:20:00',
    completedAt: '2024-01-19T11:20:00',
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatTime = (dateStr: string) => {
  return new Date(dateStr).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function Accounts() {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState<Account>(mockAccounts[0]);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getAccountGradient = (type: string) => {
    switch (type) {
      case 'SAVINGS':
        return 'from-emerald-500 to-teal-600';
      case 'CURRENT':
        return 'from-blue-500 to-indigo-600';
      case 'SALARY':
        return 'from-purple-500 to-pink-600';
      case 'FIXED_DEPOSIT':
        return 'from-amber-500 to-orange-600';
      default:
        return 'from-slate-500 to-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">My Accounts</h1>
          <p className="text-slate-500 mt-1">Manage your bank accounts and transactions</p>
        </div>
        <button className="btn-primary flex items-center gap-2 w-fit">
          <Download className="w-4 h-4" />
          Download Statement
        </button>
      </div>

      {/* Account Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {mockAccounts.map((account) => (
          <div
            key={account.id}
            onClick={() => setSelectedAccount(account)}
            className={`relative overflow-hidden rounded-2xl p-6 cursor-pointer transition-all ${
              selectedAccount.id === account.id
                ? 'ring-2 ring-primary-500 ring-offset-2'
                : 'hover:shadow-lg'
            }`}
          >
            {/* Background Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${getAccountGradient(account.accountType)}`} />
            
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="circles" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="2" fill="white" />
                  </pattern>
                </defs>
                <rect fill="url(#circles)" width="100%" height="100%" />
              </svg>
            </div>

            {/* Content */}
            <div className="relative z-10 text-white">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Wallet className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold">
                      {account.accountType.charAt(0) + account.accountType.slice(1).toLowerCase()}
                    </p>
                    <p className="text-sm opacity-80">{account.branchName}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowBalance(!showBalance);
                  }}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  {showBalance ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                </button>
              </div>

              <div className="mb-6">
                <p className="text-sm opacity-80 mb-1">Available Balance</p>
                <p className="text-3xl font-bold">
                  {showBalance ? formatCurrency(account.balance) : '₹ ••••••'}
                </p>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs opacity-60 mb-1">Account Number</p>
                  <p className="font-mono tracking-wider">{account.accountNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-60 mb-1">IFSC Code</p>
                  <p className="font-mono">{account.ifscCode}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Account Details & Transactions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Account Details */}
        <div className="card">
          <div className="card-header">
            <span>Account Details</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">Account Number</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-slate-800">{selectedAccount.accountNumber}</span>
                <button
                  onClick={() => copyToClipboard(selectedAccount.accountNumber)}
                  className="p-1 hover:bg-slate-100 rounded"
                >
                  {copied ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">Account Type</span>
              <span className="font-medium text-slate-800">
                {selectedAccount.accountType.charAt(0) + selectedAccount.accountType.slice(1).toLowerCase()}
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">IFSC Code</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-slate-800">{selectedAccount.ifscCode}</span>
                <button
                  onClick={() => copyToClipboard(selectedAccount.ifscCode)}
                  className="p-1 hover:bg-slate-100 rounded"
                >
                  <Copy className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">Branch</span>
              <span className="text-slate-800">{selectedAccount.branchName}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">Interest Rate</span>
              <span className="font-medium text-green-600">{selectedAccount.interestRate}% p.a.</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">Daily Limit</span>
              <span className="text-slate-800">{formatCurrency(selectedAccount.dailyTransferLimit)}</span>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-slate-500 text-sm">Status</span>
              <span className={`badge ${selectedAccount.status === 'ACTIVE' ? 'badge-success' : 'badge-warning'}`}>
                {selectedAccount.status}
              </span>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button
              onClick={() => navigate('/transfers')}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              Transfer
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Transactions */}
        <div className="lg:col-span-2 card">
          <div className="card-header">
            <span>Transaction History</span>
            <button className="btn-secondary flex items-center gap-2 text-sm py-2 px-3">
              <Filter className="w-4 h-4" />
              Filter
            </button>
          </div>

          <div className="space-y-3">
            {mockTransactions.map((txn) => (
              <div
                key={txn.id}
                className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    txn.transactionType === 'CREDIT' 
                      ? 'bg-green-100' 
                      : 'bg-red-100'
                  }`}>
                    {txn.transactionType === 'CREDIT' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-slate-800">{txn.description}</p>
                    <p className="text-sm text-slate-500">
                      {formatDate(txn.transactionDate)} • {formatTime(txn.transactionDate)}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="badge badge-info text-xs">{txn.paymentMode}</span>
                      <span className={`badge text-xs ${
                        txn.status === 'SUCCESS' ? 'badge-success' :
                        txn.status === 'PENDING' ? 'badge-warning' : 'badge-danger'
                      }`}>
                        {txn.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${
                    txn.transactionType === 'CREDIT' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {txn.transactionType === 'CREDIT' ? '+' : '-'}
                    {formatCurrency(txn.amount)}
                  </p>
                  {txn.utrNumber && (
                    <p className="text-xs text-slate-400 font-mono mt-1">
                      {txn.utrNumber.slice(0, 12)}...
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-4 text-center text-primary-600 font-medium hover:text-primary-700 py-2">
            Load More Transactions
          </button>
        </div>
      </div>
    </div>
  );
}
