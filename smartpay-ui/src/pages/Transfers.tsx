import { useState } from 'react';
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
    branchName: 'Main Branch',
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
    branchName: 'Main Branch',
    customerId: 'CUST00000001',
    createdAt: '2024-01-15',
  },
];

const mockBeneficiaries: Beneficiary[] = [
  {
    id: 1,
    beneficiaryId: 'BEN00001',
    nickname: 'Jane - Savings',
    accountNumber: '1001SA20000001',
    accountHolderName: 'Jane Smith',
    bankName: 'SmartPay Bank',
    ifscCode: 'SMPY0001001',
    beneficiaryType: 'INTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 100000,
    createdAt: '2024-01-10',
  },
  {
    id: 2,
    beneficiaryId: 'BEN00002',
    nickname: 'Mike - HDFC',
    accountNumber: '5020123456789',
    accountHolderName: 'Mike Wilson',
    bankName: 'HDFC Bank',
    ifscCode: 'HDFC0001234',
    beneficiaryType: 'EXTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 200000,
    createdAt: '2024-01-12',
  },
  {
    id: 3,
    beneficiaryId: 'BEN00003',
    nickname: 'Mom - SBI',
    accountNumber: '38912345678',
    accountHolderName: 'Mary Doe',
    bankName: 'State Bank of India',
    ifscCode: 'SBIN0001234',
    beneficiaryType: 'EXTERNAL',
    isVerified: true,
    isActive: true,
    dailyLimit: 100000,
    createdAt: '2024-01-08',
  },
];

const paymentModes = [
  {
    id: 'IMPS',
    name: 'IMPS',
    description: 'Instant, 24x7 available',
    limit: '₹5,00,000',
    fee: '₹5',
    time: 'Instant',
    icon: Zap,
  },
  {
    id: 'NEFT',
    name: 'NEFT',
    description: 'Batch processing, 30 min',
    limit: 'No limit',
    fee: 'Free',
    time: '30 mins',
    icon: Timer,
  },
  {
    id: 'RTGS',
    name: 'RTGS',
    description: 'Real-time, for large amounts',
    limit: '₹2,00,000 min',
    fee: '₹25',
    time: 'Instant',
    icon: Crown,
  },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export default function Transfers() {
  const [step, setStep] = useState(1);
  const [transferType, setTransferType] = useState<'beneficiary' | 'new'>('beneficiary');
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState('IMPS');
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

  const quickAmounts = [1000, 2000, 5000, 10000, 25000, 50000];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Fund Transfer</h1>
        <p className="text-slate-500 mt-1">Send money instantly to anyone, anywhere</p>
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
          Select Account
        </span>
        <span className={step >= 2 ? 'text-primary-600 font-medium' : 'text-slate-400'}>
          Enter Details
        </span>
        <span className={step >= 3 ? 'text-primary-600 font-medium' : 'text-slate-400'}>
          Confirm
        </span>
      </div>

      {/* Step 1: Select Account */}
      {step === 1 && (
        <div className="card animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Select From Account</h2>
          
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
                      {account.accountType.charAt(0) + account.accountType.slice(1).toLowerCase()} Account
                    </p>
                    <p className="text-sm text-slate-500">{account.accountNumber}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">{formatCurrency(account.balance)}</p>
                  <p className="text-xs text-slate-500">Available Balance</p>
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
                  <p className="text-sm text-slate-500">From Account</p>
                  <p className="font-semibold text-slate-800">{selectedAccount?.accountNumber}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-500">Balance</p>
                <p className="font-bold text-green-600">{formatCurrency(selectedAccount?.balance || 0)}</p>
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
                <span className="text-sm">Saved Beneficiary</span>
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
                <span className="text-sm">New Account</span>
                {transferType === 'new' && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600" />
                )}
              </button>
            </div>

            {/* Beneficiary Selection */}
            {transferType === 'beneficiary' && (
              <div className="space-y-4">
                <label className="input-label">Select Beneficiary</label>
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
                  <label className="input-label">Account Number</label>
                  <input
                    type="text"
                    value={newAccountNumber}
                    onChange={(e) => setNewAccountNumber(e.target.value)}
                    placeholder="Enter account number"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">IFSC Code</label>
                  <input
                    type="text"
                    value={newIfscCode}
                    onChange={(e) => setNewIfscCode(e.target.value.toUpperCase())}
                    placeholder="e.g., HDFC0001234"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="input-label">Account Holder Name</label>
                  <input
                    type="text"
                    value={newAccountName}
                    onChange={(e) => setNewAccountName(e.target.value)}
                    placeholder="Enter beneficiary name"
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
                <label className="input-label">Amount</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold">
                    ₹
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
                      ₹{amt.toLocaleString()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Mode */}
              <div>
                <label className="input-label">Payment Mode</label>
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
                        <span className="text-slate-400">Fee: {mode.fee}</span>
                        <span className="text-green-600">{mode.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="input-label">Remarks (Optional)</label>
                <input
                  type="text"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  placeholder="Add a note"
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
              Back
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
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && (
        <div className="space-y-4 animate-fade-in">
          <div className="card">
            <h2 className="text-lg font-semibold text-slate-800 mb-6 text-center">
              Confirm Transfer
            </h2>

            {/* Transfer Visual */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-2">
                  <Wallet className="w-8 h-8 text-primary-600" />
                </div>
                <p className="text-sm text-slate-500">From</p>
                <p className="font-medium text-slate-800">{selectedAccount?.accountNumber.slice(-8)}</p>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold text-slate-800 mb-1">
                  {formatCurrency(Number(amount))}
                </div>
                <ArrowRight className="w-6 h-6 text-primary-600" />
                <span className="text-xs text-slate-500 mt-1">{paymentMode}</span>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-2">
                  <Users className="w-8 h-8 text-green-600" />
                </div>
                <p className="text-sm text-slate-500">To</p>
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
                <span className="text-slate-500">Beneficiary Account</span>
                <span className="font-medium text-slate-800">
                  {transferType === 'beneficiary'
                    ? selectedBeneficiary?.accountNumber
                    : newAccountNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Bank</span>
                <span className="font-medium text-slate-800">
                  {transferType === 'beneficiary'
                    ? selectedBeneficiary?.bankName
                    : 'Will be verified'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">IFSC Code</span>
                <span className="font-medium text-slate-800">
                  {transferType === 'beneficiary'
                    ? selectedBeneficiary?.ifscCode
                    : newIfscCode}
                </span>
              </div>
              <hr className="border-slate-200" />
              <div className="flex justify-between">
                <span className="text-slate-500">Transfer Amount</span>
                <span className="font-medium text-slate-800">{formatCurrency(Number(amount))}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Transfer Fee</span>
                <span className="font-medium text-slate-800">
                  {paymentMode === 'IMPS' ? '₹5' : paymentMode === 'RTGS' ? '₹25' : 'Free'}
                </span>
              </div>
              <hr className="border-slate-200" />
              <div className="flex justify-between text-lg">
                <span className="font-semibold text-slate-800">Total Amount</span>
                <span className="font-bold text-primary-600">
                  {formatCurrency(
                    Number(amount) +
                    (paymentMode === 'IMPS' ? 5 : paymentMode === 'RTGS' ? 25 : 0)
                  )}
                </span>
              </div>
            </div>

            {/* Warning */}
            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl mt-4">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-amber-800">
                Please verify the beneficiary details before confirming. Transfers cannot be reversed once completed.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex gap-4">
            <button
              onClick={() => setStep(2)}
              className="btn-secondary flex-1"
            >
              Back
            </button>
            <button
              onClick={handleTransfer}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              Confirm & Pay
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* PIN Modal */}
      <Modal
        isOpen={showPinModal}
        onClose={() => setShowPinModal(false)}
        title="Enter Transaction PIN"
      >
        <div className="space-y-4">
          <p className="text-slate-600">
            Enter your 4-digit transaction PIN to authorize this transfer.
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
            Demo PIN: 1234
          </p>

          <button
            onClick={confirmTransfer}
            disabled={pin.length !== 4 || processing}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {processing ? (
              <>
                <LoadingSpinner size="sm" />
                Processing...
              </>
            ) : (
              <>
                Confirm Transfer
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
        title="Transfer Successful"
      >
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          
          <div>
            <p className="text-2xl font-bold text-slate-800">{formatCurrency(Number(amount))}</p>
            <p className="text-slate-500 mt-1">
              Sent to {transferType === 'beneficiary' ? selectedBeneficiary?.accountHolderName : newAccountName}
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Transaction ID</span>
              <span className="font-mono text-slate-800">TXN{Date.now()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Date & Time</span>
              <span className="text-slate-800">{new Date().toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Payment Mode</span>
              <span className="text-slate-800">{paymentMode}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={resetForm}
              className="btn-secondary flex-1"
            >
              New Transfer
            </button>
            <button
              onClick={resetForm}
              className="btn-primary flex-1"
            >
              Done
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
