import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  TrendingUp,
  TrendingDown,
  Eye,
  EyeOff,
  ArrowLeftRight,
  FileText,
  Users,
  Calendar,
  CreditCard,
  Smartphone,
  QrCode,
  Building,
  ChevronRight,
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { LoadingSpinner } from '../components/common';
import type { DashboardData, Account, Transaction } from '../types';

// Mock data for demo - European style
const mockDashboardData: DashboardData = {
  customer: {
    id: 1,
    customerId: 'CUST00000001',
    firstName: 'Marco',
    lastName: 'Rossi',
    email: 'marco.rossi@email.it',
    phone: '+39 333 123 4567',
    dateOfBirth: '1985-03-20',
    panNumber: 'RSSMRC85C20H501X',
    kycVerified: true,
    createdAt: '2024-01-15',
  },
  totalBalance: 45750,
  totalAccounts: 2,
  activeAccounts: 2,
  pendingTransactions: 1,
  monthlySpending: 3200,
  monthlyIncome: 8500,
  accounts: [
    {
      id: 1,
      accountNumber: 'IT60X0542811101000000123456',
      accountType: 'SAVINGS',
      balance: 28250,
      availableBalance: 28250,
      currency: 'EUR',
      status: 'ACTIVE',
      dailyTransferLimit: 50000,
      monthlyTransferLimit: 200000,
      interestRate: 1.5,
      ifscCode: 'SMPY0001001',
      branchName: 'Milano Centrale',
      customerId: 'CUST00000001',
      createdAt: '2024-01-15',
    },
    {
      id: 2,
      accountNumber: 'IT60X0542811101000000789012',
      accountType: 'CURRENT',
      balance: 17500,
      availableBalance: 17500,
      currency: 'EUR',
      status: 'ACTIVE',
      dailyTransferLimit: 100000,
      monthlyTransferLimit: 500000,
      interestRate: 0,
      ifscCode: 'SMPY0001001',
      branchName: 'Milano Centrale',
      customerId: 'CUST00000001',
      createdAt: '2024-01-15',
    },
  ],
  recentTransactions: [
    {
      id: 1,
      transactionId: 'TXN20240115001',
      transactionType: 'CREDIT',
      amount: 4500,
      currency: 'EUR',
      status: 'SUCCESS',
      description: 'Stipendio - Azienda SRL',
      fromAccount: '',
      toAccount: 'IT60X0542811101000000123456',
      beneficiaryName: 'Azienda SRL',
      paymentMode: 'SEPA',
      utrNumber: 'SEPA123456789',
      transactionDate: '2024-01-15T10:30:00',
      completedAt: '2024-01-15T10:30:00',
    },
    {
      id: 2,
      transactionId: 'TXN20240116002',
      transactionType: 'DEBIT',
      amount: 850,
      currency: 'EUR',
      status: 'SUCCESS',
      description: 'Bonifico a Giulia Bianchi',
      fromAccount: 'IT60X0542811101000000123456',
      toAccount: 'IT60X0542811101000000654321',
      beneficiaryName: 'Giulia Bianchi',
      paymentMode: 'SEPA',
      utrNumber: 'SEPA987654321',
      transactionDate: '2024-01-16T14:00:00',
      completedAt: '2024-01-16T14:00:00',
    },
    {
      id: 3,
      transactionId: 'TXN20240117003',
      transactionType: 'BILL_PAYMENT',
      amount: 125,
      currency: 'EUR',
      status: 'SUCCESS',
      description: 'Bolletta Enel Energia',
      fromAccount: 'IT60X0542811101000000123456',
      toAccount: '',
      beneficiaryName: 'Enel Energia',
      paymentMode: 'MAV',
      utrNumber: 'MAV123456789',
      transactionDate: '2024-01-17T09:15:00',
      completedAt: '2024-01-17T09:15:00',
    },
    {
      id: 4,
      transactionId: 'TXN20240118004',
      transactionType: 'DEBIT',
      amount: 299,
      currency: 'EUR',
      status: 'PENDING',
      description: 'Amazon.it',
      fromAccount: 'IT60X0542811101000000789012',
      toAccount: '',
      beneficiaryName: 'Amazon EU',
      paymentMode: 'CARTA',
      utrNumber: '',
      transactionDate: '2024-01-18T16:45:00',
      completedAt: '',
    },
  ],
};

const spendingData = [
  { name: 'Lun', spending: 180, income: 0 },
  { name: 'Mar', spending: 95, income: 4500 },
  { name: 'Mer', spending: 320, income: 0 },
  { name: 'Gio', spending: 210, income: 0 },
  { name: 'Ven', spending: 450, income: 850 },
  { name: 'Sab', spending: 280, income: 0 },
  { name: 'Dom', spending: 120, income: 0 },
];

const formatCurrency = (amount: number, locale = 'it-IT') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
  }).format(amount);
};

const formatDate = (dateStr: string, locale = 'it-IT') => {
  return new Date(dateStr).toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const formatTime = (dateStr: string, locale = 'it-IT') => {
  return new Date(dateStr).toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);
  const [showBalance, setShowBalance] = useState(true);
  const locale = i18n.language === 'it' ? 'it-IT' : 'en-GB';

  useEffect(() => {
    // Simulate API call
    const fetchDashboard = async () => {
      setLoading(true);
      try {
        // Try to fetch from API
        // const response = await dashboardApi.getDashboard('CUST00000001');
        // setData(response);
        
        // Use mock data for demo
        setTimeout(() => {
          setData(mockDashboardData);
          setLoading(false);
        }, 500);
      } catch (error) {
        console.error('Failed to fetch dashboard:', error);
        setData(mockDashboardData);
        setLoading(false);
      }
    };
    
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!data) return null;

  const quickActions = [
    { icon: ArrowLeftRight, labelKey: 'dashboard.sendMoney', path: '/transfers', color: 'bg-primary-500' },
    { icon: FileText, labelKey: 'dashboard.payBills', path: '/bills', color: 'bg-emerald-500' },
    { icon: Users, labelKey: 'dashboard.addBeneficiary', path: '/beneficiaries', color: 'bg-violet-500' },
    { icon: Calendar, labelKey: 'nav.scheduled', path: '/scheduled', color: 'bg-amber-500' },
    { icon: QrCode, labelKey: 'dashboard.sendMoney', path: '/scan', color: 'bg-rose-500' },
    { icon: Smartphone, labelKey: 'bills.mobile', path: '/recharge', color: 'bg-cyan-500' },
    { icon: CreditCard, labelKey: 'bills.creditCard', path: '/cards', color: 'bg-indigo-500' },
    { icon: Building, labelKey: 'bills.insurance', path: '/loans', color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6 pb-6">
      {/* Greeting */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl md:text-3xl font-bold">
          {t('dashboard.welcome')}, {data.customer.firstName}! 👋
        </h1>
        <p className="text-primary-100 mt-1 text-sm">
          {new Date().toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="stat-card group">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{t('dashboard.totalBalance')}</span>
            <button
              onClick={() => setShowBalance(!showBalance)}
              className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {showBalance ? (
                <Eye className="w-4 h-4 text-slate-400" />
              ) : (
                <EyeOff className="w-4 h-4 text-slate-400" />
              )}
            </button>
          </div>
          <p className="text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight">
            {showBalance ? formatCurrency(data.totalBalance, locale) : '€ ••••••'}
          </p>
          <div className="flex items-center gap-1 mt-3 text-emerald-600 text-sm font-medium">
            <TrendingUp className="w-4 h-4" />
            <span>+12,5%</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{t('dashboard.monthlyIncome')}</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center">
              <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
            </div>
          </div>
          <p className="text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight">
            {formatCurrency(data.monthlyIncome, locale)}
          </p>
          <p className="text-slate-400 text-xs mt-3 font-medium">{t('dates.thisMonth')}</p>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{t('dashboard.monthlyExpenses')}</span>
            <div className="w-8 h-8 rounded-xl bg-red-100 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 text-red-600" />
            </div>
          </div>
          <p className="text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight">
            {formatCurrency(data.monthlySpending, locale)}
          </p>
          <div className="flex items-center gap-1 mt-3 text-red-600 text-sm font-medium">
            <TrendingDown className="w-4 h-4" />
            <span>-8,3%</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">{t('nav.accounts')}</span>
            <div className="w-8 h-8 rounded-xl bg-primary-100 flex items-center justify-center">
              <Wallet className="w-4 h-4 text-primary-600" />
            </div>
          </div>
          <p className="text-2xl lg:text-3xl font-bold text-slate-800 tracking-tight">{data.activeAccounts}</p>
          <p className="text-slate-400 text-xs mt-3 font-medium">
            {data.pendingTransactions} {t('common.pending').toLowerCase()}
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <span>{t('dashboard.quickActions')}</span>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.path}
              onClick={() => navigate(action.path)}
              className="quick-action-btn"
            >
              <div className={`w-11 h-11 rounded-xl ${action.color} flex items-center justify-center shadow-sm`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs text-slate-600 font-medium mt-1">{t(action.labelKey)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Accounts */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="card-header">
              <span>{t('dashboard.yourAccounts')}</span>
              <button
                onClick={() => navigate('/accounts')}
                className="text-primary-600 text-sm font-medium hover:text-primary-700 flex items-center gap-1"
              >
                {t('dashboard.viewAll')}
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {data.accounts.map((account: Account) => (
                <div
                  key={account.id}
                  onClick={() => navigate(`/accounts/${account.accountNumber}`)}
                  className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-slate-100/50 rounded-xl hover:from-slate-100 hover:to-slate-100 cursor-pointer transition-all border border-slate-100"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-sm ${
                      account.accountType === 'SAVINGS' 
                        ? 'bg-gradient-to-br from-emerald-400 to-emerald-600' 
                        : 'bg-gradient-to-br from-primary-400 to-primary-600'
                    }`}>
                      <Wallet className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">
                        {account.accountType === 'SAVINGS' ? t('accounts.types.savings') : t('accounts.types.current')}
                      </p>
                      <p className="text-sm text-slate-500 font-mono">{account.accountNumber.slice(-8)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-800 text-lg">
                      {showBalance ? formatCurrency(account.balance, locale) : '€ ••••••'}
                    </p>
                    <span className={`badge ${account.status === 'ACTIVE' ? 'badge-success' : 'badge-warning'}`}>
                      {account.status === 'ACTIVE' ? t('common.active') : t('common.inactive')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Spending Chart */}
        <div className="card">
          <div className="card-header">
            <span>{t('dashboard.spendingOverview')}</span>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(value) => `€${value}`} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                  formatter={(value) => typeof value === 'number' ? [formatCurrency(value, locale), ''] : ['', '']}
                />
                <Line
                  type="monotone"
                  dataKey="spending"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                  name={t('dashboard.monthlyExpenses')}
                />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                  name={t('dashboard.monthlyIncome')}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card">
        <div className="card-header">
          <span>{t('dashboard.recentTransactions')}</span>
          <button
            onClick={() => navigate('/accounts')}
            className="text-primary-600 text-sm font-medium hover:text-primary-700 flex items-center gap-1"
          >
            {t('dashboard.viewAll')}
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        
        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="table-header">
                <th className="text-left py-3 px-4">{t('dashboard.recentTransactions')}</th>
                <th className="text-left py-3 px-4">{t('dates.today')}</th>
                <th className="text-left py-3 px-4">{t('transfers.paymentMode')}</th>
                <th className="text-left py-3 px-4">{t('accounts.status')}</th>
                <th className="text-right py-3 px-4">{t('transfers.amount')}</th>
              </tr>
            </thead>
            <tbody>
              {data.recentTransactions.map((txn: Transaction) => (
                <tr key={txn.id} className="table-row">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        txn.transactionType === 'CREDIT' 
                          ? 'bg-emerald-100' 
                          : 'bg-red-100'
                      }`}>
                        {txn.transactionType === 'CREDIT' ? (
                          <ArrowDownLeft className="w-5 h-5 text-emerald-600" />
                        ) : (
                          <ArrowUpRight className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{txn.description}</p>
                        <p className="text-sm text-slate-400 font-mono">{txn.transactionId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <p className="text-slate-800">{formatDate(txn.transactionDate, locale)}</p>
                    <p className="text-sm text-slate-400">{formatTime(txn.transactionDate, locale)}</p>
                  </td>
                  <td className="py-4 px-4">
                    <span className="badge badge-info">{txn.paymentMode}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`badge ${
                      txn.status === 'SUCCESS' ? 'badge-success' :
                      txn.status === 'PENDING' ? 'badge-warning' :
                      txn.status === 'FAILED' ? 'badge-danger' : 'badge-info'
                    }`}>
                      {txn.status === 'SUCCESS' ? t('common.completed') :
                       txn.status === 'PENDING' ? t('common.pending') :
                       txn.status === 'FAILED' ? t('common.failed') : txn.status}
                    </span>
                  </td>
                  <td className={`py-4 px-4 text-right font-bold ${
                    txn.transactionType === 'CREDIT' ? 'text-emerald-600' : 'text-red-600'
                  }`}>
                    {txn.transactionType === 'CREDIT' ? '+' : '-'}
                    {formatCurrency(txn.amount, locale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile List */}
        <div className="md:hidden space-y-3">
          {data.recentTransactions.map((txn: Transaction) => (
            <div key={txn.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  txn.transactionType === 'CREDIT' 
                    ? 'bg-emerald-100' 
                    : 'bg-red-100'
                }`}>
                  {txn.transactionType === 'CREDIT' ? (
                    <ArrowDownLeft className="w-5 h-5 text-emerald-600" />
                  ) : (
                    <ArrowUpRight className="w-5 h-5 text-red-600" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-slate-800 text-sm">{txn.description}</p>
                  <p className="text-xs text-slate-400">
                    {formatDate(txn.transactionDate, locale)} • {txn.paymentMode}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold ${
                  txn.transactionType === 'CREDIT' ? 'text-emerald-600' : 'text-red-600'
                }`}>
                  {txn.transactionType === 'CREDIT' ? '+' : '-'}
                  {formatCurrency(txn.amount, locale)}
                </p>
                <span className={`badge text-xs ${
                  txn.status === 'SUCCESS' ? 'badge-success' :
                  txn.status === 'PENDING' ? 'badge-warning' : 'badge-danger'
                }`}>
                  {txn.status === 'SUCCESS' ? t('common.completed') :
                   txn.status === 'PENDING' ? t('common.pending') : t('common.failed')}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
