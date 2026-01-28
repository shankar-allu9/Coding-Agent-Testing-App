import { useState } from 'react';
import {
  Calendar,
  Plus,
  MoreVertical,
  AlertCircle,
  Pause,
  Play,
  Trash2,
  RefreshCw,
} from 'lucide-react';
import { Modal, LoadingSpinner } from '../components/common';
import type { ScheduledPayment, Account, Beneficiary } from '../types';

// Mock data
const mockScheduledPayments: ScheduledPayment[] = [
  {
    id: 1,
    scheduleId: 'SCH00001',
    paymentType: 'TRANSFER',
    amount: 25000,
    frequency: 'MONTHLY',
    nextExecutionDate: '2024-02-01',
    beneficiaryName: 'Rent - Landlord',
    status: 'ACTIVE',
    totalExecutions: 12,
    completedExecutions: 1,
  },
  {
    id: 2,
    scheduleId: 'SCH00002',
    paymentType: 'TRANSFER',
    amount: 5000,
    frequency: 'MONTHLY',
    nextExecutionDate: '2024-02-05',
    beneficiaryName: 'Mom - SBI',
    status: 'ACTIVE',
    totalExecutions: 0,
    completedExecutions: 3,
  },
  {
    id: 3,
    scheduleId: 'SCH00003',
    paymentType: 'BILL',
    amount: 599,
    frequency: 'MONTHLY',
    nextExecutionDate: '2024-02-10',
    beneficiaryName: 'Jio Postpaid',
    status: 'ACTIVE',
    totalExecutions: 0,
    completedExecutions: 6,
  },
  {
    id: 4,
    scheduleId: 'SCH00004',
    paymentType: 'TRANSFER',
    amount: 10000,
    frequency: 'ONE_TIME',
    nextExecutionDate: '2024-02-15',
    beneficiaryName: 'Jane Smith',
    status: 'PAUSED',
    totalExecutions: 1,
    completedExecutions: 0,
  },
];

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
    branchName: 'Main Branch',
    customerId: 'CUST00000001',
    createdAt: '2024-01-15',
  },
];

const mockBeneficiaries: Beneficiary[] = [
  { id: 1, beneficiaryId: 'BEN00001', nickname: 'Jane - Savings', accountNumber: '1001SA20000001', accountHolderName: 'Jane Smith', bankName: 'SmartPay Bank', ifscCode: 'SMPY0001001', beneficiaryType: 'INTERNAL', isVerified: true, isActive: true, dailyLimit: 100000, createdAt: '2024-01-10' },
  { id: 2, beneficiaryId: 'BEN00002', nickname: 'Mike - HDFC', accountNumber: '5020123456789', accountHolderName: 'Mike Wilson', bankName: 'HDFC Bank', ifscCode: 'HDFC0001234', beneficiaryType: 'EXTERNAL', isVerified: true, isActive: true, dailyLimit: 200000, createdAt: '2024-01-12' },
  { id: 3, beneficiaryId: 'BEN00003', nickname: 'Mom - SBI', accountNumber: '38912345678', accountHolderName: 'Mary Doe', bankName: 'State Bank of India', ifscCode: 'SBIN0001234', beneficiaryType: 'EXTERNAL', isVerified: true, isActive: true, dailyLimit: 100000, createdAt: '2024-01-08' },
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

const getFrequencyLabel = (freq: string) => {
  switch (freq) {
    case 'ONE_TIME': return 'One Time';
    case 'WEEKLY': return 'Weekly';
    case 'MONTHLY': return 'Monthly';
    case 'QUARTERLY': return 'Quarterly';
    case 'YEARLY': return 'Yearly';
    default: return freq;
  }
};

export default function ScheduledPayments() {
  const [payments, setPayments] = useState<ScheduledPayment[]>(mockScheduledPayments);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<ScheduledPayment | null>(null);
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'paused'>('all');
  const [processing, setProcessing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    beneficiaryId: '',
    amount: '',
    frequency: 'MONTHLY',
    startDate: '',
    remarks: '',
  });

  const filteredPayments = payments.filter((payment) => {
    if (filter === 'all') return true;
    if (filter === 'active') return payment.status === 'ACTIVE';
    if (filter === 'paused') return payment.status === 'PAUSED';
    return true;
  });

  const handleToggleStatus = (id: number) => {
    setPayments(
      payments.map((p) =>
        p.id === id
          ? { ...p, status: p.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE' }
          : p
      )
    );
    setActiveMenu(null);
  };

  const handleDelete = () => {
    if (selectedPayment) {
      setPayments(payments.filter((p) => p.id !== selectedPayment.id));
      setShowDeleteModal(false);
      setSelectedPayment(null);
    }
  };

  const handleAddPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      const beneficiary = mockBeneficiaries.find((b) => b.beneficiaryId === formData.beneficiaryId);
      const newPayment: ScheduledPayment = {
        id: payments.length + 1,
        scheduleId: `SCH${String(payments.length + 1).padStart(5, '0')}`,
        paymentType: 'TRANSFER',
        amount: Number(formData.amount),
        frequency: formData.frequency,
        nextExecutionDate: formData.startDate,
        beneficiaryName: beneficiary?.nickname || 'Unknown',
        status: 'ACTIVE',
        totalExecutions: formData.frequency === 'ONE_TIME' ? 1 : 0,
        completedExecutions: 0,
      };
      setPayments([...payments, newPayment]);
      setShowAddModal(false);
      setFormData({
        beneficiaryId: '',
        amount: '',
        frequency: 'MONTHLY',
        startDate: '',
        remarks: '',
      });
      setProcessing(false);
    }, 1500);
  };

  const upcomingTotal = filteredPayments
    .filter((p) => p.status === 'ACTIVE')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Scheduled Payments</h1>
          <p className="text-slate-500 mt-1">Automate your recurring payments</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2 w-fit"
        >
          <Plus className="w-4 h-4" />
          Schedule Payment
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <p className="text-sm text-slate-500">Total Scheduled</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{payments.length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">Active</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {payments.filter((p) => p.status === 'ACTIVE').length}
          </p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">Paused</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">
            {payments.filter((p) => p.status === 'PAUSED').length}
          </p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">This Month Total</p>
          <p className="text-2xl font-bold text-primary-600 mt-1">{formatCurrency(upcomingTotal)}</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['all', 'active', 'paused'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === f
                ? 'bg-primary-100 text-primary-700'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Payments List */}
      <div className="card">
        {filteredPayments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">No scheduled payments found</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary mt-4"
            >
              Schedule Your First Payment
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredPayments.map((payment) => (
              <div
                key={payment.id}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                  payment.status === 'PAUSED'
                    ? 'bg-slate-50 border-slate-200 opacity-75'
                    : 'bg-white border-slate-200 hover:border-primary-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    payment.status === 'ACTIVE'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-slate-200 text-slate-500'
                  }`}>
                    {payment.frequency === 'ONE_TIME' ? (
                      <Calendar className="w-6 h-6" />
                    ) : (
                      <RefreshCw className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-slate-800">{payment.beneficiaryName}</p>
                      <span className={`badge text-xs ${
                        payment.status === 'ACTIVE' ? 'badge-success' : 'badge-warning'
                      }`}>
                        {payment.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {getFrequencyLabel(payment.frequency)} • Next: {formatDate(payment.nextExecutionDate)}
                    </p>
                    {payment.completedExecutions > 0 && (
                      <p className="text-xs text-slate-400 mt-1">
                        {payment.completedExecutions} payments completed
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xl font-bold text-slate-800">{formatCurrency(payment.amount)}</p>
                    <p className="text-xs text-slate-500">{payment.paymentType}</p>
                  </div>

                  <div className="relative">
                    <button
                      onClick={() => setActiveMenu(activeMenu === payment.id ? null : payment.id)}
                      className="p-2 hover:bg-slate-100 rounded-lg"
                    >
                      <MoreVertical className="w-5 h-5 text-slate-500" />
                    </button>

                    {activeMenu === payment.id && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setActiveMenu(null)}
                        />
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-elevated border border-slate-100 z-50 animate-fade-in">
                          <button
                            onClick={() => handleToggleStatus(payment.id)}
                            className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                          >
                            {payment.status === 'ACTIVE' ? (
                              <>
                                <Pause className="w-4 h-4" />
                                Pause
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4" />
                                Resume
                              </>
                            )}
                          </button>
                          <button
                            onClick={() => {
                              setSelectedPayment(payment);
                              setShowDeleteModal(true);
                              setActiveMenu(null);
                            }}
                            className="w-full text-left px-4 py-3 hover:bg-red-50 flex items-center gap-2 text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                            Cancel Schedule
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Payment Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Schedule New Payment"
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="input-label">From Account</label>
            <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">Savings Account</p>
                  <p className="text-sm text-slate-500">{mockAccounts[0].accountNumber}</p>
                </div>
                <p className="font-bold text-slate-800">{formatCurrency(mockAccounts[0].balance)}</p>
              </div>
            </div>
          </div>

          <div>
            <label className="input-label">Select Beneficiary</label>
            <select
              value={formData.beneficiaryId}
              onChange={(e) => setFormData({ ...formData, beneficiaryId: e.target.value })}
              className="input-field"
            >
              <option value="">Choose a beneficiary</option>
              {mockBeneficiaries.map((ben) => (
                <option key={ben.beneficiaryId} value={ben.beneficiaryId}>
                  {ben.nickname} - {ben.bankName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="input-label">Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">₹</span>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="0"
                className="input-field pl-8"
              />
            </div>
          </div>

          <div>
            <label className="input-label">Frequency</label>
            <select
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              className="input-field"
            >
              <option value="ONE_TIME">One Time</option>
              <option value="WEEKLY">Weekly</option>
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
              <option value="YEARLY">Yearly</option>
            </select>
          </div>

          <div>
            <label className="input-label">
              {formData.frequency === 'ONE_TIME' ? 'Payment Date' : 'Start Date'}
            </label>
            <input
              type="date"
              value={formData.startDate}
              onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="input-field"
            />
          </div>

          <div>
            <label className="input-label">Remarks (Optional)</label>
            <input
              type="text"
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              placeholder="Add a note"
              className="input-field"
            />
          </div>

          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              Scheduled payments will be executed automatically on the specified date. Ensure sufficient balance in your account.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setShowAddModal(false)}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              onClick={handleAddPayment}
              disabled={
                !formData.beneficiaryId ||
                !formData.amount ||
                !formData.startDate ||
                processing
              }
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <LoadingSpinner size="sm" />
                  Scheduling...
                </>
              ) : (
                'Schedule Payment'
              )}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Cancel Scheduled Payment"
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-red-50 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">{selectedPayment?.beneficiaryName}</p>
              <p className="text-sm text-slate-500">
                {formatCurrency(selectedPayment?.amount || 0)} • {getFrequencyLabel(selectedPayment?.frequency || '')}
              </p>
            </div>
          </div>

          <p className="text-slate-600">
            Are you sure you want to cancel this scheduled payment? No future payments will be made.
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setShowDeleteModal(false)}
              className="btn-secondary flex-1"
            >
              Keep Schedule
            </button>
            <button
              onClick={handleDelete}
              className="btn-danger flex-1"
            >
              Cancel Schedule
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
