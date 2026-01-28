import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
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

// Mock data - European/Italian format
const mockAccounts: Account[] = [
  {
    id: 1,
    accountNumber: 'IT60X0542811101000000123456',
    accountType: 'SAVINGS',
    balance: 45750,
    availableBalance: 45750,
    currency: 'EUR',
    status: 'ACTIVE',
    dailyTransferLimit: 50000,
    monthlyTransferLimit: 250000,
    interestRate: 2.5,
    ifscCode: 'UNCRITMMXXX',
    branchName: 'Milano Centro',
    customerId: 'CUST00000001',
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    accountNumber: 'IT60X0542811101000000654321',
    accountType: 'CURRENT',
    balance: 125500,
    availableBalance: 125500,
    currency: 'EUR',
    status: 'ACTIVE',
    dailyTransferLimit: 100000,
    monthlyTransferLimit: 500000,
    interestRate: 0,
    ifscCode: 'UNCRITMMXXX',
    branchName: 'Milano Centro',
    customerId: 'CUST00000001',
    createdAt: '2024-01-15',
  },
];

const mockTransactions: Transaction[] = [
  {
    id: 1,
    transactionId: 'TXN20240115001',
    transactionType: 'CREDIT',
    amount: 3500,
    currency: 'EUR',
    status: 'SUCCESS',
    description: 'Stipendio - Gennaio',
    fromAccount: '',
    toAccount: 'IT60X0542811101000000123456',
    beneficiaryName: 'ABC Technologies Srl',
    paymentMode: 'SEPA',
    utrNumber: 'SEPA123456789012345',
    transactionDate: '2024-01-15T10:30:00',
    completedAt: '2024-01-15T10:30:00',
  },
  {
    id: 2,
    transactionId: 'TXN20240116002',
    transactionType: 'DEBIT',
    amount: 500,
    currency: 'EUR',
    status: 'SUCCESS',
    description: 'Bonifico a Giulia Bianchi',
    fromAccount: 'IT60X0542811101000000123456',
    toAccount: 'IT60X0306901000100000123456',
    beneficiaryName: 'Giulia Bianchi',
    paymentMode: 'SEPA INSTANT',
    utrNumber: 'SEPAINST987654321',
    transactionDate: '2024-01-16T14:00:00',
    completedAt: '2024-01-16T14:00:00',
  },
  {
    id: 3,
    transactionId: 'TXN20240117003',
    transactionType: 'DEBIT',
    amount: 125,
    currency: 'EUR',
    status: 'SUCCESS',
    description: 'Bolletta Enel Energia',
    fromAccount: 'IT60X0542811101000000123456',
    toAccount: '',
    beneficiaryName: 'Enel Energia',
    paymentMode: 'SEPA DD',
    utrNumber: 'BILL123456789',
    transactionDate: '2024-01-17T09:15:00',
    completedAt: '2024-01-17T09:15:00',
  },
  {
    id: 4,
    transactionId: 'TXN20240118004',
    transactionType: 'DEBIT',
    amount: 89,
    currency: 'EUR',
    status: 'PENDING',
    description: 'Acquisto Online - Amazon',
    fromAccount: 'IT60X0542811101000000123456',
    toAccount: 'AMAZON-PAY',
    beneficiaryName: 'Amazon EU',
    paymentMode: 'CARTA',
    utrNumber: '',
    transactionDate: '2024-01-18T16:45:00',
    completedAt: '',
  },
  {
    id: 5,
    transactionId: 'TXN20240119005',
    transactionType: 'CREDIT',
    amount: 450,
    currency: 'EUR',
    status: 'SUCCESS',
    description: 'Rimborso - Prenotazione Volo',
    fromAccount: 'VOLAGRATIS',
    toAccount: 'IT60X0542811101000000123456',
    beneficiaryName: 'Volagratis',
    paymentMode: 'SEPA',
    utrNumber: 'SEPA456789012345678',
    transactionDate: '2024-01-19T11:20:00',
    completedAt: '2024-01-19T11:20:00',
  },
];

const formatCurrency = (amount: number, locale: string = 'it-IT') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(amount);
};

const formatDate = (dateStr: string, locale: string = 'it-IT') => {
  return new Date(dateStr).toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatTime = (dateStr: string, locale: string = 'it-IT') => {
  return new Date(dateStr).toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function Accounts() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [showBalance, setShowBalance] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState<Account>(mockAccounts[0]);
  const [copied, setCopied] = useState(false);
  
  const locale = i18n.language === 'it' ? 'it-IT' : 'en-GB';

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
  
  const getAccountTypeLabel = (type: string) => {
    switch (type) {
      case 'SAVINGS': return t('accounts.types.savings');
      case 'CURRENT': return t('accounts.types.current');
      case 'SALARY': return t('accounts.types.salary');
      case 'FIXED_DEPOSIT': return t('accounts.types.fd');
      default: return type;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{t('accounts.title')}</h1>
          <p className="text-slate-500 mt-1">{t('accounts.subtitle')}</p>
        </div>
        <button className="btn-primary flex items-center gap-2 w-fit">
          <Download className="w-4 h-4" />
          {t('accounts.downloadStatement')}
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
                    <p className="font-semibold">{getAccountTypeLabel(account.accountType)}</p>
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
                <p className="text-sm opacity-80 mb-1">{t('accounts.availableBalance')}</p>
                <p className="text-3xl font-bold">
                  {showBalance ? formatCurrency(account.balance, locale) : '€ ••••••'}
                </p>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs opacity-60 mb-1">IBAN</p>
                  <p className="font-mono tracking-wider text-sm">{account.accountNumber.slice(0, 15)}...</p>
                </div>
                <div className="text-right">
                  <p className="text-xs opacity-60 mb-1">BIC/SWIFT</p>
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
            <span>{t('accounts.accountDetails')}</span>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">IBAN</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-slate-800 text-xs">{selectedAccount.accountNumber}</span>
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
              <span className="text-slate-500 text-sm">{t('accounts.accountType')}</span>
              <span className="font-medium text-slate-800">
                {getAccountTypeLabel(selectedAccount.accountType)}
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">BIC/SWIFT</span>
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
              <span className="text-slate-500 text-sm">{t('accounts.branch')}</span>
              <span className="text-slate-800">{selectedAccount.branchName}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">{t('accounts.interestRate')}</span>
              <span className="font-medium text-green-600">{selectedAccount.interestRate}% p.a.</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-slate-100">
              <span className="text-slate-500 text-sm">{t('accounts.dailyLimit')}</span>
              <span className="text-slate-800">{formatCurrency(selectedAccount.dailyTransferLimit, locale)}</span>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-slate-500 text-sm">{t('accounts.status')}</span>
              <span className={`badge ${selectedAccount.status === 'ACTIVE' ? 'badge-success' : 'badge-warning'}`}>
                {selectedAccount.status === 'ACTIVE' ? t('common.active') : t('common.inactive')}
              </span>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" />
              {t('accounts.share')}
            </button>
            <button
              onClick={() => navigate('/transfers')}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {t('accounts.transfer')}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Transactions */}
        <div className="lg:col-span-2 card">
          <div className="card-header">
            <span>{t('accounts.transactionHistory')}</span>
            <button className="btn-secondary flex items-center gap-2 text-sm py-2 px-3">
              <Filter className="w-4 h-4" />
              {t('common.filter')}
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
                      {formatDate(txn.transactionDate, locale)} • {formatTime(txn.transactionDate, locale)}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="badge badge-info text-xs">{txn.paymentMode}</span>
                      <span className={`badge text-xs ${
                        txn.status === 'SUCCESS' ? 'badge-success' :
                        txn.status === 'PENDING' ? 'badge-warning' : 'badge-danger'
                      }`}>
                        {txn.status === 'SUCCESS' ? t('common.completed') :
                         txn.status === 'PENDING' ? t('common.pending') : t('common.failed')}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${
                    txn.transactionType === 'CREDIT' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {txn.transactionType === 'CREDIT' ? '+' : '-'}
                    {formatCurrency(txn.amount, locale)}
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
            {t('accounts.loadMoreTransactions')}
          </button>
        </div>
      </div>
    </div>
  );
}
