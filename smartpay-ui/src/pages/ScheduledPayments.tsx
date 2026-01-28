import { useState } from 'react';
import { useTranslation } from 'react-i18next';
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

// Mock data - European/Italian format
const mockScheduledPayments: ScheduledPayment[] = [
  {
    id: 1,
    scheduleId: 'SCH00001',
    paymentType: 'TRANSFER',
    amount: 850,
    frequency: 'MONTHLY',
    nextExecutionDate: '2024-02-01',
    beneficiaryName: 'Affitto - Proprietario',
    status: 'ACTIVE',
    totalExecutions: 12,
    completedExecutions: 1,
  },
  {
    id: 2,
    scheduleId: 'SCH00002',
    paymentType: 'TRANSFER',
    amount: 300,
    frequency: 'MONTHLY',
    nextExecutionDate: '2024-02-05',
    beneficiaryName: 'Mamma - UniCredit',
    status: 'ACTIVE',
    totalExecutions: 0,
    completedExecutions: 3,
  },
  {
    id: 3,
    scheduleId: 'SCH00003',
    paymentType: 'BILL',
    amount: 29.99,
    frequency: 'MONTHLY',
    nextExecutionDate: '2024-02-10',
    beneficiaryName: 'TIM Mobile',
    status: 'ACTIVE',
    totalExecutions: 0,
    completedExecutions: 6,
  },
  {
    id: 4,
    scheduleId: 'SCH00004',
    paymentType: 'TRANSFER',
    amount: 500,
    frequency: 'ONE_TIME',
    nextExecutionDate: '2024-02-15',
    beneficiaryName: 'Giulia Bianchi',
    status: 'PAUSED',
    totalExecutions: 1,
    completedExecutions: 0,
  },
];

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
];

const mockBeneficiaries: Beneficiary[] = [
  { id: 1, beneficiaryId: 'BEN00001', nickname: 'Giulia - Intesa', accountNumber: 'IT60X0306901000100000123456', accountHolderName: 'Giulia Bianchi', bankName: 'Intesa Sanpaolo', ifscCode: 'BCITITMM', beneficiaryType: 'EXTERNAL', isVerified: true, isActive: true, dailyLimit: 10000, createdAt: '2024-01-10' },
  { id: 2, beneficiaryId: 'BEN00002', nickname: 'Luca - BNL', accountNumber: 'IT60X0100503200000000123456', accountHolderName: 'Luca Ferrari', bankName: 'BNL', ifscCode: 'BNLIITRR', beneficiaryType: 'EXTERNAL', isVerified: true, isActive: true, dailyLimit: 25000, createdAt: '2024-01-12' },
  { id: 3, beneficiaryId: 'BEN00003', nickname: 'Mamma - UniCredit', accountNumber: 'IT60X0542811101000000789012', accountHolderName: 'Maria Rossi', bankName: 'UniCredit', ifscCode: 'UNCRITMMXXX', beneficiaryType: 'INTERNAL', isVerified: true, isActive: true, dailyLimit: 15000, createdAt: '2024-01-08' },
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

export default function ScheduledPayments() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'it' ? 'it-IT' : 'en-GB';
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
  
  const getFrequencyLabel = (freq: string) => {
    switch (freq) {
      case 'ONE_TIME': return t('scheduled.frequencies.once');
      case 'WEEKLY': return t('scheduled.frequencies.weekly');
      case 'MONTHLY': return t('scheduled.frequencies.monthly');
      case 'QUARTERLY': return t('scheduled.frequencies.quarterly');
      case 'YEARLY': return t('scheduled.frequencies.yearly');
      default: return freq;
    }
  };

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
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{t('scheduled.title')}</h1>
          <p className="text-slate-500 mt-1">{t('scheduled.subtitle')}</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2 w-fit"
        >
          <Plus className="w-4 h-4" />
          {t('scheduled.addNew')}
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <p className="text-sm text-slate-500">{t('scheduled.totalScheduled')}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{payments.length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">{t('scheduled.active')}</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {payments.filter((p) => p.status === 'ACTIVE').length}
          </p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">{t('scheduled.paused')}</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">
            {payments.filter((p) => p.status === 'PAUSED').length}
          </p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">{t('scheduled.thisMonthTotal')}</p>
          <p className="text-2xl font-bold text-primary-600 mt-1">{formatCurrency(upcomingTotal, locale)}</p>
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
            {f === 'all' ? t('scheduled.all') : f === 'active' ? t('scheduled.active') : t('scheduled.paused')}
          </button>
        ))}
      </div>

      {/* Payments List */}
      <div className="card">
        {filteredPayments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">{t('scheduled.noScheduled')}</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary mt-4"
            >
              {t('scheduled.scheduleFirstPayment')}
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
                        {payment.status === 'ACTIVE' ? t('common.active') : t('scheduled.paused')}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {getFrequencyLabel(payment.frequency)} • {t('scheduled.next')}: {formatDate(payment.nextExecutionDate, locale)}
                    </p>
                    {payment.completedExecutions > 0 && (
                      <p className="text-xs text-slate-400 mt-1">
                        {payment.completedExecutions} {t('scheduled.paymentsCompleted')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-xl font-bold text-slate-800">{formatCurrency(payment.amount, locale)}</p>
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
                                {t('scheduled.pause')}
                              </>
                            ) : (
                              <>
                                <Play className="w-4 h-4" />
                                {t('scheduled.resume')}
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
                            {t('scheduled.cancelSchedule')}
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
        title={t('scheduled.scheduleNewPayment')}
        size="lg"
      >
        <div className="space-y-4">
          <div>
            <label className="input-label">{t('scheduled.fromAccount')}</label>
            <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-slate-800">{t('accounts.types.savings')}</p>
                  <p className="text-sm text-slate-500">{mockAccounts[0].accountNumber}</p>
                </div>
                <p className="font-bold text-slate-800">{formatCurrency(mockAccounts[0].balance, locale)}</p>
              </div>
            </div>
          </div>

          <div>
            <label className="input-label">{t('scheduled.selectBeneficiary')}</label>
            <select
              value={formData.beneficiaryId}
              onChange={(e) => setFormData({ ...formData, beneficiaryId: e.target.value })}
              className="input-field"
            >
              <option value="">{t('scheduled.chooseBeneficiary')}</option>
              {mockBeneficiaries.map((ben) => (
                <option key={ben.beneficiaryId} value={ben.beneficiaryId}>
                  {ben.nickname} - {ben.bankName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="input-label">{t('scheduled.amount')}</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">€</span>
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
            <label className="input-label">{t('scheduled.frequency')}</label>
            <select
              value={formData.frequency}
              onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
              className="input-field"
            >
              <option value="ONE_TIME">{t('scheduled.frequencies.once')}</option>
              <option value="WEEKLY">{t('scheduled.frequencies.weekly')}</option>
              <option value="MONTHLY">{t('scheduled.frequencies.monthly')}</option>
              <option value="QUARTERLY">{t('scheduled.frequencies.quarterly')}</option>
              <option value="YEARLY">{t('scheduled.frequencies.yearly')}</option>
            </select>
          </div>

          <div>
            <label className="input-label">
              {formData.frequency === 'ONE_TIME' ? t('scheduled.paymentDate') : t('scheduled.startDate')}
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
            <label className="input-label">{t('scheduled.remarks')}</label>
            <input
              type="text"
              value={formData.remarks}
              onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
              placeholder={t('scheduled.addNote')}
              className="input-field"
            />
          </div>

          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              {t('scheduled.schedulingNote')}
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setShowAddModal(false)}
              className="btn-secondary flex-1"
            >
              {t('scheduled.cancel')}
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
                  {t('scheduled.scheduling')}
                </>
              ) : (
                t('scheduled.addNew')
              )}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={t('scheduled.cancelSchedule')}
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
                {formatCurrency(selectedPayment?.amount || 0, locale)} • {getFrequencyLabel(selectedPayment?.frequency || '')}
              </p>
            </div>
          </div>

          <p className="text-slate-600">
            {t('scheduled.cancelConfirmation')}
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setShowDeleteModal(false)}
              className="btn-secondary flex-1"
            >
              {t('scheduled.keepSchedule')}
            </button>
            <button
              onClick={handleDelete}
              className="btn-danger flex-1"
            >
              {t('scheduled.cancelSchedule')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
