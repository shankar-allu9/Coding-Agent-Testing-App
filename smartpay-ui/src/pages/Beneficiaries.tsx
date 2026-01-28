import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Search,
  Plus,
  MoreVertical,
  Trash2,
  CheckCircle,
  AlertCircle,
  Users,
  Building2,
  ArrowRight,
} from 'lucide-react';
import { Modal, LoadingSpinner } from '../components/common';
import type { Beneficiary } from '../types';

// Mock data - European style
const mockBeneficiaries: Beneficiary[] = [
  {
    id: 1,
    beneficiaryId: 'BEN00001',
    nickname: 'Giulia - Risparmio',
    accountNumber: 'IT60X0542811101000000654321',
    accountHolderName: 'Giulia Bianchi',
    bankName: 'SmartPay Bank',
    ifscCode: 'SMPYIT22',
    beneficiaryType: 'INTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 50000,
    createdAt: '2024-01-10',
  },
  {
    id: 2,
    beneficiaryId: 'BEN00002',
    nickname: 'Luca - Unicredit',
    accountNumber: 'IT60X0200811101000000123456',
    accountHolderName: 'Luca Ferrari',
    bankName: 'UniCredit',
    ifscCode: 'UNCRITMM',
    beneficiaryType: 'EXTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 25000,
    createdAt: '2024-01-12',
  },
  {
    id: 3,
    beneficiaryId: 'BEN00003',
    nickname: 'Mamma - Intesa',
    accountNumber: 'IT60X0306911101000000789012',
    accountHolderName: 'Maria Rossi',
    bankName: 'Intesa Sanpaolo',
    ifscCode: 'BCITITMM',
    beneficiaryType: 'EXTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 10000,
    createdAt: '2024-01-08',
  },
  {
    id: 4,
    beneficiaryId: 'BEN00004',
    nickname: 'Affitto - Proprietario',
    accountNumber: 'IT60X0100511101000000456789',
    accountHolderName: 'Giuseppe Conti',
    bankName: 'Banca Nazionale del Lavoro',
    ifscCode: 'BNLIITRR',
    beneficiaryType: 'EXTERNAL',
    isVerified: false,
    isActive: true,
    dailyLimit: 15000,
    createdAt: '2024-01-18',
  },
  {
    id: 5,
    beneficiaryId: 'BEN00005',
    nickname: 'Collega Ufficio',
    accountNumber: 'IT60X0503411101000000987654',
    accountHolderName: 'Francesca Marino',
    bankName: 'Banco BPM',
    ifscCode: 'BAPPIT21',
    beneficiaryType: 'EXTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 5000,
    createdAt: '2024-01-05',
  },
];

const formatCurrency = (amount: number, locale = 'it-IT') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
  }).format(amount);
};



export default function Beneficiaries() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'it' ? 'it-IT' : 'en-GB';
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(mockBeneficiaries);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [activeMenu, setActiveMenu] = useState<number | null>(null);
  const [filter, setFilter] = useState<'all' | 'internal' | 'external'>('all');
  const [processing, setProcessing] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    nickname: '',
    accountNumber: '',
    confirmAccountNumber: '',
    accountHolderName: '',
    bankName: '',
    ifscCode: '',
    beneficiaryType: 'EXTERNAL',
    dailyLimit: 10000,
  });

  const filteredBeneficiaries = beneficiaries.filter((ben) => {
    const matchesSearch =
      ben.nickname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ben.accountHolderName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ben.bankName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter =
      filter === 'all' ||
      (filter === 'internal' && ben.beneficiaryType === 'INTERNAL') ||
      (filter === 'external' && ben.beneficiaryType === 'EXTERNAL');
    
    return matchesSearch && matchesFilter;
  });

  const handleAddBeneficiary = () => {
    setProcessing(true);
    setTimeout(() => {
      const newBeneficiary: Beneficiary = {
        id: beneficiaries.length + 1,
        beneficiaryId: `BEN${String(beneficiaries.length + 1).padStart(5, '0')}`,
        nickname: formData.nickname,
        accountNumber: formData.accountNumber,
        accountHolderName: formData.accountHolderName,
        bankName: formData.bankName,
        ifscCode: formData.ifscCode,
        beneficiaryType: formData.beneficiaryType as 'INTERNAL' | 'EXTERNAL',
        isVerified: false,
        isActive: true,
        dailyLimit: formData.dailyLimit,
        createdAt: new Date().toISOString().split('T')[0],
      };
      setBeneficiaries([...beneficiaries, newBeneficiary]);
      setShowAddModal(false);
      setFormData({
        nickname: '',
        accountNumber: '',
        confirmAccountNumber: '',
        accountHolderName: '',
        bankName: '',
        ifscCode: '',
        beneficiaryType: 'EXTERNAL',
        dailyLimit: 100000,
      });
      setProcessing(false);
    }, 1500);
  };

  const handleDeleteBeneficiary = () => {
    if (selectedBeneficiary) {
      setBeneficiaries(beneficiaries.filter((ben) => ben.id !== selectedBeneficiary.id));
      setShowDeleteModal(false);
      setSelectedBeneficiary(null);
    }
  };

  const handleVerify = (id: number) => {
    setBeneficiaries(
      beneficiaries.map((ben) =>
        ben.id === id ? { ...ben, isVerified: true } : ben
      )
    );
    setActiveMenu(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{t('beneficiaries.title')}</h1>
          <p className="text-slate-500 mt-1">{t('beneficiaries.subtitle')}</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-primary flex items-center gap-2 w-fit"
        >
          <Plus className="w-4 h-4" />
          {t('beneficiaries.addBeneficiary')}
        </button>
      </div>

      {/* Search & Filter */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('beneficiaries.searchPlaceholder')}
              className="input-field pl-12"
            />
          </div>
          <div className="flex gap-2">
            {(['all', 'internal', 'external'] as const).map((f) => (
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
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="stat-card">
          <p className="text-sm text-slate-500">{t('beneficiaries.totalBeneficiaries')}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{beneficiaries.length}</p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">{t('beneficiaries.internal')}</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {beneficiaries.filter((b) => b.beneficiaryType === 'INTERNAL').length}
          </p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">{t('beneficiaries.external')}</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">
            {beneficiaries.filter((b) => b.beneficiaryType === 'EXTERNAL').length}
          </p>
        </div>
        <div className="stat-card">
          <p className="text-sm text-slate-500">{t('beneficiaries.pendingVerification')}</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">
            {beneficiaries.filter((b) => !b.isVerified).length}
          </p>
        </div>
      </div>

      {/* Beneficiaries List */}
      <div className="card">
        <div className="card-header">
          <span>{t('beneficiaries.allBeneficiaries')} ({filteredBeneficiaries.length})</span>
        </div>

        {filteredBeneficiaries.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500">{t('beneficiaries.noBeneficiaries')}</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary mt-4"
            >
              {t('beneficiaries.addFirst')}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredBeneficiaries.map((ben) => (
              <div
                key={ben.id}
                className="flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    ben.beneficiaryType === 'INTERNAL'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-blue-100 text-blue-600'
                  }`}>
                    {ben.beneficiaryType === 'INTERNAL' ? (
                      <Users className="w-6 h-6" />
                    ) : (
                      <Building2 className="w-6 h-6" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-slate-800">{ben.nickname}</p>
                      {ben.isVerified ? (
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      ) : (
                        <span className="badge badge-warning text-xs">{t('beneficiaries.pending')}</span>
                      )}
                    </div>
                    <p className="text-sm text-slate-600">{ben.accountHolderName}</p>
                    <p className="text-sm text-slate-500">
                      {ben.bankName} • ••••{ben.accountNumber.slice(-4)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right hidden md:block">
                    <p className="text-sm text-slate-500">{t('beneficiaries.dailyLimit')}</p>
                    <p className="font-medium text-slate-800">{formatCurrency(ben.dailyLimit)}</p>
                  </div>
                  
                  <div className="relative">
                    <button
                      onClick={() => setActiveMenu(activeMenu === ben.id ? null : ben.id)}
                      className="p-2 hover:bg-slate-200 rounded-lg"
                    >
                      <MoreVertical className="w-5 h-5 text-slate-500" />
                    </button>
                    
                    {activeMenu === ben.id && (
                      <>
                        <div
                          className="fixed inset-0 z-40"
                          onClick={() => setActiveMenu(null)}
                        />
                        <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-xl shadow-elevated border border-slate-100 z-50 animate-fade-in">
                          <button
                            onClick={() => {
                              window.location.href = '/transfers';
                            }}
                            className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                          >
                            <ArrowRight className="w-4 h-4" />
                            {t('beneficiaries.sendMoney')}
                          </button>
                          {!ben.isVerified && (
                            <button
                              onClick={() => handleVerify(ben.id)}
                              className="w-full text-left px-4 py-3 hover:bg-slate-50 flex items-center gap-2 text-slate-700"
                            >
                              <CheckCircle className="w-4 h-4" />
                              {t('beneficiaries.verifyNow')}
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setSelectedBeneficiary(ben);
                              setShowDeleteModal(true);
                              setActiveMenu(null);
                            }}
                            className="w-full text-left px-4 py-3 hover:bg-red-50 flex items-center gap-2 text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                            {t('common.delete')}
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

      {/* Add Beneficiary Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title={t('beneficiaries.addNewBeneficiary')}
        size="lg"
      >
        <div className="space-y-4">
          {/* Beneficiary Type */}
          <div>
            <label className="input-label">{t('beneficiaries.beneficiaryType')}</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setFormData({ ...formData, beneficiaryType: 'INTERNAL' })}
                className={`p-4 border rounded-xl text-center transition-all ${
                  formData.beneficiaryType === 'INTERNAL'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-slate-200 hover:border-primary-300'
                }`}
              >
                <Users className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <p className="font-medium text-slate-800">{t('beneficiaries.internal')}</p>
                <p className="text-xs text-slate-500">SmartPay Bank</p>
              </button>
              <button
                onClick={() => setFormData({ ...formData, beneficiaryType: 'EXTERNAL' })}
                className={`p-4 border rounded-xl text-center transition-all ${
                  formData.beneficiaryType === 'EXTERNAL'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-slate-200 hover:border-primary-300'
                }`}
              >
                <Building2 className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <p className="font-medium text-slate-800">{t('beneficiaries.external')}</p>
                <p className="text-xs text-slate-500">{t('beneficiaries.otherBanks')}</p>
              </button>
            </div>
          </div>

          <div>
            <label className="input-label">{t('beneficiaries.nickname')}</label>
            <input
              type="text"
              value={formData.nickname}
              onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
              placeholder={t('beneficiaries.nicknamePlaceholder')}
              className="input-field"
            />
          </div>

          <div>
            <label className="input-label">{t('beneficiaries.accountHolderName')}</label>
            <input
              type="text"
              value={formData.accountHolderName}
              onChange={(e) => setFormData({ ...formData, accountHolderName: e.target.value })}
              placeholder={t('beneficiaries.enterFullName')}
              className="input-field"
            />
          </div>

          <div>
            <label className="input-label">{t('beneficiaries.accountNumber')}</label>
            <input
              type="text"
              value={formData.accountNumber}
              onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
              placeholder={t('beneficiaries.enterAccountNumber')}
              className="input-field"
            />
          </div>

          <div>
            <label className="input-label">{t('beneficiaries.confirmAccountNumber')}</label>
            <input
              type="text"
              value={formData.confirmAccountNumber}
              onChange={(e) => setFormData({ ...formData, confirmAccountNumber: e.target.value })}
              placeholder={t('beneficiaries.reenterAccountNumber')}
              className="input-field"
            />
            {formData.accountNumber && formData.confirmAccountNumber && 
             formData.accountNumber !== formData.confirmAccountNumber && (
              <p className="text-red-500 text-sm mt-1">{t('beneficiaries.accountMismatch')}</p>
            )}
          </div>

          {formData.beneficiaryType === 'EXTERNAL' && (
            <>
              <div>
                <label className="input-label">{t('beneficiaries.bankName')}</label>
                <input
                  type="text"
                  value={formData.bankName}
                  onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  placeholder={t('beneficiaries.bankNamePlaceholder')}
                  className="input-field"
                />
              </div>

              <div>
                <label className="input-label">{t('beneficiaries.bicSwift')}</label>
                <input
                  type="text"
                  value={formData.ifscCode}
                  onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value.toUpperCase() })}
                  placeholder={t('beneficiaries.bicSwiftPlaceholder')}
                  className="input-field"
                />
              </div>
            </>
          )}

          <div>
            <label className="input-label">{t('beneficiaries.dailyTransferLimit')}</label>
            <select
              value={formData.dailyLimit}
              onChange={(e) => setFormData({ ...formData, dailyLimit: Number(e.target.value) })}
              className="input-field"
            >
              <option value={5000}>€5.000</option>
              <option value={10000}>€10.000</option>
              <option value={25000}>€25.000</option>
              <option value={50000}>€50.000</option>
            </select>
          </div>

          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              {t('beneficiaries.coolingPeriodNotice')}
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setShowAddModal(false)}
              className="btn-secondary flex-1"
            >
              {t('common.cancel')}
            </button>
            <button
              onClick={handleAddBeneficiary}
              disabled={
                !formData.nickname ||
                !formData.accountNumber ||
                formData.accountNumber !== formData.confirmAccountNumber ||
                !formData.accountHolderName ||
                (formData.beneficiaryType === 'EXTERNAL' && (!formData.bankName || !formData.ifscCode)) ||
                processing
              }
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {processing ? (
                <>
                  <LoadingSpinner size="sm" />
                  {t('common.adding')}
                </>
              ) : (
                t('beneficiaries.addBeneficiary')
              )}
            </button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title={t('beneficiaries.deleteBeneficiary')}
        size="sm"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-red-50 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-800">{selectedBeneficiary?.nickname}</p>
              <p className="text-sm text-slate-500">{selectedBeneficiary?.accountNumber}</p>
            </div>
          </div>

          <p className="text-slate-600">
            {t('beneficiaries.deleteConfirmation')}
          </p>

          <div className="flex gap-3">
            <button
              onClick={() => setShowDeleteModal(false)}
              className="btn-secondary flex-1"
            >
              {t('common.cancel')}
            </button>
            <button
              onClick={handleDeleteBeneficiary}
              className="btn-danger flex-1"
            >
              {t('common.delete')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
