import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ArrowRight,
  Wallet,
  Users,
  Building2,
  CheckCircle2,
  AlertCircle,
  Zap,
  Timer,
  Crown,
} from 'lucide-react';
import { Modal, LoadingSpinner } from '../components/common';
import type { Account, Beneficiary } from '../types';

// Mock data - European style
const mockAccounts: Account[] = [
  {
    id: 1,
    accountNumber: 'IT60X0542811101000000123456',
    accountType: 'SAVINGS',
    balance: 58250,
    availableBalance: 58250,
    currency: 'EUR',
    status: 'ACTIVE',
    dailyTransferLimit: 50000,
    monthlyTransferLimit: 200000,
    interestRate: 1.5,
    ifscCode: 'UNCRITMMXXX',
    branchName: 'Milano Centro',
    customerId: 'CUST00000001',
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    accountNumber: 'IT60X0542811101000000789012',
    accountType: 'CURRENT',
    balance: 245500,
    availableBalance: 245500,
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

const mockBeneficiaries: Beneficiary[] = [
  {
    id: 1,
    beneficiaryId: 'BEN00001',
    nickname: 'Giulia - Risparmio',
    accountNumber: 'IT60X0542811101000000111111',
    accountHolderName: 'Giulia Bianchi',
    bankName: 'SmartPay Bank',
    ifscCode: 'SMPYITMMXXX',
    beneficiaryType: 'INTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 25000,
    createdAt: '2024-01-10',
  },
  {
    id: 2,
    beneficiaryId: 'BEN00002',
    nickname: 'Luca - Intesa',
    accountNumber: 'IT40S0306909606100000012345',
    accountHolderName: 'Luca Ferrari',
    bankName: 'Intesa Sanpaolo',
    ifscCode: 'BCITITMMXXX',
    beneficiaryType: 'EXTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 50000,
    createdAt: '2024-01-12',
  },
  {
    id: 3,
    beneficiaryId: 'BEN00003',
    nickname: 'Mamma - UniCredit',
    accountNumber: 'IT70W0200809501000012345678',
    accountHolderName: 'Maria Rossi',
    bankName: 'UniCredit',
    ifscCode: 'UNCRITMMXXX',
    beneficiaryType: 'EXTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 25000,
    createdAt: '2024-01-08',
  },
];

const formatCurrency = (amount: number, locale = 'it-IT') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function Transfers() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'it' ? 'it-IT' : 'en-GB';
  
  // European payment modes (SEPA)
  const paymentModes = [
    {
      id: 'SEPA_INSTANT',
      name: t('transfers.sepaInstant'),
      description: t('transfers.sepaInstantDesc'),
      limit: '€100.000',
      fee: '€0,50',
      time: t('transfers.instant'),
      icon: Zap,
    },
    {
      id: 'SEPA',
      name: t('transfers.sepa'),
      description: t('transfers.sepaDesc'),
      limit: t('transfers.noLimit'),
      fee: t('transfers.free'),
      time: '1-2 ' + t('transfers.days'),
      icon: Timer,
    },
    {
      id: 'SWIFT',
      name: t('transfers.swift'),
      description: t('transfers.swiftDesc'),
      limit: '€50.000 min',
      fee: '€15',
      time: t('transfers.instant'),
      icon: Crown,
    },
  ];
  
  const [step, setStep] = useState(1);
  const [transferType, setTransferType] = useState<'beneficiary' | 'new'>('beneficiary');
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('SEPA_INSTANT');
  const [remarks, setRemarks] = useState('');
  const [pin, setPin] = useState('');
  const [showPinModal, setShowPinModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [processing, setProcessing] = useState(false);

  // New account transfer fields
  const [newAccountNumber, setNewAccountNumber] = useState('');
  const [newIfscCode, setNewIfscCode] = useState('');
  const [newAccountName, setNewAccountName] = useState('');

  const handleTransfer = () => {
    setShowPinModal(true);
  };

  const confirmTransfer = async () => {
    setProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setProcessing(false);
      setShowPinModal(false);
      setShowSuccessModal(true);
    }, 2000);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedAccount(null);
    setSelectedBeneficiary(null);
    setAmount('');
    setRemarks('');
    setPin('');
    setShowSuccessModal(false);
  };

  const quickAmounts = [500, 1000, 2500, 5000, 10000, 25000];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{t('transfers.title')}</h1>
        <p className="text-slate-500 mt-1">{t('transfers.subtitle')}</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                  step >= s
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-200 text-slate-500'
                }`}
              >
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={`w-16 md:w-24 h-1 mx-2 rounded ${
                    step > s ? 'bg-primary-600' : 'bg-slate-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Labels */}
      <div className="flex justify-center gap-8 md:gap-16 text-sm">
        <span className={step >= 1 ? 'text-primary-600 font-medium' : 'text-slate-400'}>
          {t('transfers.selectAccountStep')}
        </span>
        <span className={step >= 2 ? 'text-primary-600 font-medium' : 'text-slate-400'}>
          {t('transfers.enterDetails')}
        </span>
        <span className={step >= 3 ? 'text-primary-600 font-medium' : 'text-slate-400'}>
          {t('transfers.confirm')}
        </span>
      </div>

      {/* Step 1: Select Account */}
      {step === 1 && (
        <div className="card animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">{t('transfers.selectFromAccount')}</h2>
          
          <div className="space-y-3">
            {mockAccounts.map((account) => (
              <div
                key={account.id}
                onClick={() => {
                  setSelectedAccount(account);
                  setStep(2);
                }}
                className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${
                  selectedAccount?.id === account.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-slate-200 hover:border-primary-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    account.accountType === 'SAVINGS'
                      ? 'bg-gradient-to-br from-green-400 to-green-600'
                      : 'bg-gradient-to-br from-blue-400 to-blue-600'
                  }`}>
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">
                      {account.accountType === 'SAVINGS' ? t('transfers.savingsAccount') : t('transfers.currentAccount')}
                    </p>
                    <p className="text-sm text-slate-500">{account.accountNumber}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">{formatCurrency(account.balance, locale)}</p>
                  <p className="text-xs text-slate-500">{t('transfers.availableBalance')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Enter Details */}
      {step === 2 && (
        <div className="space-y-4 animate-fade-in">
          {/* From Account Summary */}
          <div className="card bg-slate-50 border-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{t('transfers.selectAccount')}</p>
                  <p className="font-semibold text-slate-800">{selectedAccount?.accountNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">{t('transfers.balance')}</p>
                <p className="font-bold text-green-600">{formatCurrency(selectedAccount?.balance || 0, locale)}</p>
              </div>
            </div>
          </div>

          {/* Transfer Type Tabs */}
          <div className="card">
            <div className="flex border-b border-slate-200 mb-6">
              <button
                onClick={() => setTransferType('beneficiary')}
                className={`flex-1 py-3 text-center font-medium transition-colors relative ${
                  transferType === 'beneficiary'
                    ? 'text-primary-600'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Users className="w-5 h-5 mx-auto mb-1" />
                <span className="text-sm">{t('transfers.savedBeneficiary')}</span>
                {transferType === 'beneficiary' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
                )}
              </button>
              <button
                onClick={() => setTransferType('new')}
                className={`flex-1 py-3 text-center font-medium transition-colors relative ${
                  transferType === 'new'
                    ? 'text-primary-600'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Building2 className="w-5 h-5 mx-auto mb-1" />
                <span className="text-sm">{t('transfers.newAccount')}</span>
                {transferType === 'new' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
                )}
              </button>
            </div>

            {/* Beneficiary Selection */}
            {transferType === 'beneficiary' && (
              <div className="space-y-4">
                <label className="input-label">{t('transfers.selectBeneficiary')}</label>
                <div className="grid gap-3">
                  {mockBeneficiaries.map((ben) => (
                    <div
                      key={ben.id}
                      onClick={() => setSelectedBeneficiary(ben)}
                      className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition-all ${
                        selectedBeneficiary?.id === ben.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-slate-200 hover:border-primary-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                          <span className="font-semibold text-slate-600">
                            {ben.accountHolderName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{ben.nickname}</p>
                          <p className="text-sm text-slate-500">
                            {ben.bankName} • {ben.accountNumber.slice(-4)}
                          </p>
                        </div>
                      </div>
                      {ben.isVerified && (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* New Account Form */}
            {transferType === 'new' && (
              <div className="space-y-4">
                <div>
                  <label className="input-label">{t('transfers.accountNumber')}</label>
                  <input
                    type="text"
                    value={newAccountNumber}
                    onChange={(e) => setNewAccountNumber(e.target.value)}
                    placeholder={t('transfers.enterAccountNumber')}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">{t('transfers.bicSwiftCode')}</label>
                  <input
                    type="text"
                    value={newIfscCode}
                    onChange={(e) => setNewIfscCode(e.target.value.toUpperCase())}
                    placeholder={t('transfers.bicSwiftPlaceholder')}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">{t('transfers.accountHolderName')}</label>
                  <input
                    type="text"
                    value={newAccountName}
                    onChange={(e) => setNewAccountName(e.target.value)}
                    placeholder={t('transfers.enterBeneficiaryName')}
                    className="input-field"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Amount & Details */}
          <div className="card">
            <div className="space-y-4">
              <div>
                <label className="input-label">{t('transfers.amount')}</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">
                    €
                  </span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0"
                    className="input-field pl-8 text-2xl font-bold"
                  />
                </div>
                
                {/* Quick Amounts */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {quickAmounts.map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setAmount(amt.toString())}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-700 transition-colors"
                    >
                      €{amt.toLocaleString(locale)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Mode */}
              <div>
                <label className="input-label">{t('transfers.paymentMode')}</label>
                <div className="grid md:grid-cols-3 gap-3">
                  {paymentModes.map((mode) => (
                    <div
                      key={mode.id}
                      onClick={() => setPaymentMode(mode.id)}
                      className={`p-4 border rounded-xl cursor-pointer transition-all ${
                        paymentMode === mode.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-slate-200 hover:border-primary-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <mode.icon className={`w-5 h-5 ${
                          paymentMode === mode.id ? 'text-primary-600' : 'text-slate-400'
                        }`} />
                        <span className="font-semibold text-slate-800">{mode.name}</span>
                      </div>
                      <p className="text-xs text-slate-500">{mode.description}</p>
                      <div className="flex justify-between mt-2 text-xs">
                        <span className="text-slate-400">{t('transfers.fee')}: {mode.fee}</span>
                        <span className="text-green-600">{mode.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="input-label">{t('transfers.remarks')}</label>
                <input
                  type="text"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder={t('transfers.addNote')}
                  className="input-field"
                />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <button
              onClick={() => setStep(1)}
              className="btn-secondary flex-1"
            >
              {t('transfers.back')}
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={
                !amount ||
                (transferType === 'beneficiary' && !selectedBeneficiary) ||
                (transferType === 'new' && (!newAccountNumber || !newIfscCode || !newAccountName))
              }
              className="btn-primary flex-1"
            >
              {t('transfers.continue')}
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && (
        <div className="space-y-4 animate-fade-in">
          <div className="card">
            <h2 className="text-lg font-semibold text-slate-800 mb-6 text-center">
              {t('transfers.confirmTransfer')}
            </h2>

            {/* Transfer Visual */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-2">
                  <Wallet className="w-8 h-8 text-primary-600" />
                </div>
                <p className="text-sm text-slate-500">{t('transfers.from')}</p>
                <p className="font-medium text-slate-800">{selectedAccount?.accountNumber.slice(-8)}</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold text-slate-800 mb-1">
                  {formatCurrency(Number(amount), locale)}
                </div>
                <ArrowRight className="w-6 h-6 text-primary-600" />
                <span className="text-xs text-slate-500 mt-1">{paymentMode.replace('_', ' ')}</span>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-sm text-slate-500">{t('transfers.to')}</p>
                <p className="font-medium text-slate-800">
                  {transferType === 'beneficiary'
                    ? selectedBeneficiary?.nickname
                    : newAccountName}
                </p>
              </div>
            </div>

            {/* Details Summary */}
            <div className="bg-slate-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-slate-500">{t('transfers.beneficiaryAccount')}</span>
                <span className="font-medium text-slate-800">
                  {transferType === 'beneficiary'
                    ? selectedBeneficiary?.accountNumber
                    : newAccountNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('transfers.bank')}</span>
                <span className="font-medium text-slate-800">
                  {transferType === 'beneficiary'
                    ? selectedBeneficiary?.bankName
                    : t('transfers.willBeVerified')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('transfers.bicSwiftCode')}</span>
                <span className="font-medium text-slate-800">
                  {transferType === 'beneficiary'
                    ? selectedBeneficiary?.ifscCode
                    : newIfscCode}
                </span>
              </div>
              <hr className="border-slate-200" />
              <div className="flex justify-between">
                <span className="text-slate-500">{t('transfers.transferAmount')}</span>
                <span className="font-medium text-slate-800">{formatCurrency(Number(amount), locale)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">{t('transfers.fee')}</span>
                <span className="font-medium text-slate-800">
                  {paymentMode === 'SEPA_INSTANT' ? '€0,50' : paymentMode === 'SWIFT' ? '€15' : t('transfers.free')}
                </span>
              </div>
              <hr className="border-slate-200" />
              <div className="flex justify-between text-lg">
                <span className="font-semibold text-slate-800">{t('transfers.totalAmount')}</span>
                <span className="font-bold text-primary-600">
                  {formatCurrency(
                    Number(amount) +
                    (paymentMode === 'SEPA_INSTANT' ? 0.50 : paymentMode === 'SWIFT' ? 15 : 0),
                    locale
                  )}
                </span>
              </div>
            </div>

            {/* Warning */}
            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl mt-4">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">
                {t('transfers.verifyWarning')}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <button
              onClick={() => setStep(2)}
              className="btn-secondary flex-1"
            >
              {t('transfers.back')}
            </button>
            <button
              onClick={handleTransfer}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {t('transfers.confirmAndPay')}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* PIN Modal */}
      <Modal
        isOpen={showPinModal}
        onClose={() => setShowPinModal(false)}
        title={t('transfers.enterTransactionPin')}
      >
        <div className="space-y-4">
          <p className="text-slate-600">
            {t('transfers.pinInstructions')}
          </p>
          
          <div className="flex justify-center gap-3">
            {[0, 1, 2, 3].map((i) => (
              <input
                key={i}
                type="password"
                maxLength={1}
                value={pin[i] || ''}
                onChange={(e) => {
                  const newPin = pin.split('');
                  newPin[i] = e.target.value;
                  setPin(newPin.join(''));
                  // Auto focus next input
                  if (e.target.value && i < 3) {
                    const next = e.target.nextElementSibling as HTMLInputElement;
                    next?.focus();
                  }
                }}
                className="w-14 h-14 text-center text-2xl font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            ))}
          </div>

          <p className="text-sm text-slate-500 text-center">
            {t('transfers.demoPin')}
          </p>

          <button
            onClick={confirmTransfer}
            disabled={pin.length !== 4 || processing}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {processing ? (
              <>
                <LoadingSpinner size="sm" />
                {t('transfers.processing')}
              </>
            ) : (
              <>
                {t('transfers.confirmTransferBtn')}
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={resetForm}
        title={t('transfers.transferSuccess')}
      >
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          
          <div>
            <p className="text-2xl font-bold text-slate-800">{formatCurrency(Number(amount), locale)}</p>
            <p className="text-slate-500 mt-1">
              {t('transfers.sentTo')} {transferType === 'beneficiary' ? selectedBeneficiary?.accountHolderName : newAccountName}
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">{t('transfers.transactionId')}</span>
              <span className="font-mono text-slate-800">TXN{Date.now()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">{t('transfers.dateTime')}</span>
              <span className="text-slate-800">{new Date().toLocaleString(locale)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">{t('transfers.paymentMode')}</span>
              <span className="text-slate-800">{paymentMode.replace('_', ' ')}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={resetForm}
              className="btn-secondary flex-1"
            >
              {t('transfers.newTransfer')}
            </button>
            <button
              onClick={resetForm}
              className="btn-primary flex-1"
            >
              {t('transfers.done')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
