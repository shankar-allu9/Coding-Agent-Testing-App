import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Zap,
  Flame,
  Droplets,
  Smartphone,
  Tv,
  Wifi,
  Shield,
  CreditCard,
  Building,
  History,
  CheckCircle2,
  Search,
  ChevronRight,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { Modal, LoadingSpinner } from '../components/common';
import type { BillPayment, Account } from '../types';

// European-style billers
const billers: Record<string, string[]> = {
  ELECTRICITY: ['Enel', 'Edison', 'A2A Energia', 'Iren', 'Hera Comm'],
  GAS: ['ENI Gas', 'Italgas', 'Snam', 'Edison Gas'],
  WATER: ['Acea', 'MM Milano', 'Iren Acqua'],
  MOBILE: ['TIM', 'Vodafone Italia', 'WindTre', 'Iliad', 'Fastweb Mobile'],
  DTH: ['Sky Italia', 'DAZN', 'TIMvision'],
  BROADBAND: ['TIM Fibra', 'Vodafone Fibra', 'Fastweb', 'WindTre Fibra'],
  INSURANCE: ['Generali', 'Allianz', 'UnipolSai', 'AXA Italia'],
  CREDIT_CARD: ['UniCredit', 'Intesa Sanpaolo', 'BNL', 'Findomestic'],
  LOAN_EMI: ['UniCredit', 'Intesa Sanpaolo', 'BNL', 'Banco BPM'],
};

const mockBillHistory: BillPayment[] = [
  {
    id: 1,
    paymentId: 'BILL20240115001',
    billCategory: 'ELECTRICITY',
    billerName: 'Enel',
    consumerNumber: 'IT1234567890',
    billAmount: 125,
    convenienceFee: 0,
    totalAmount: 125,
    status: 'SUCCESS',
    paymentDate: '2024-01-15T10:30:00',
  },
  {
    id: 2,
    paymentId: 'BILL20240110002',
    billCategory: 'MOBILE',
    billerName: 'TIM',
    consumerNumber: '+39 333 1234567',
    billAmount: 29,
    convenienceFee: 0,
    totalAmount: 29,
    status: 'SUCCESS',
    paymentDate: '2024-01-10T14:20:00',
  },
  {
    id: 3,
    paymentId: 'BILL20240105003',
    billCategory: 'DTH',
    billerName: 'Sky Italia',
    consumerNumber: 'SKY123456789',
    billAmount: 45,
    convenienceFee: 0,
    totalAmount: 45,
    status: 'SUCCESS',
    paymentDate: '2024-01-05T09:15:00',
  },
];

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
];

const formatCurrency = (amount: number, locale = 'it-IT') => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatDate = (dateStr: string, locale = 'it-IT') => {
  return new Date(dateStr).toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export default function Bills() {
  const { t, i18n } = useTranslation();
  const locale = i18n.language === 'it' ? 'it-IT' : 'en-GB';
  
  const billCategories = [
    { id: 'ELECTRICITY', name: t('bills.electricity'), icon: Zap, color: 'bg-yellow-500' },
    { id: 'GAS', name: t('bills.gas'), icon: Flame, color: 'bg-orange-500' },
    { id: 'WATER', name: t('bills.water'), icon: Droplets, color: 'bg-blue-500' },
    { id: 'MOBILE', name: t('bills.mobile'), icon: Smartphone, color: 'bg-green-500' },
    { id: 'DTH', name: t('bills.dth'), icon: Tv, color: 'bg-purple-500' },
    { id: 'BROADBAND', name: t('bills.broadband'), icon: Wifi, color: 'bg-cyan-500' },
    { id: 'INSURANCE', name: t('bills.insurance'), icon: Shield, color: 'bg-red-500' },
    { id: 'CREDIT_CARD', name: t('bills.creditCard'), icon: CreditCard, color: 'bg-indigo-500' },
    { id: 'LOAN_EMI', name: t('bills.loanEmi'), icon: Building, color: 'bg-slate-600' },
  ];
  
  const [step, setStep] = useState<'category' | 'biller' | 'details' | 'confirm'>('category');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedBiller, setSelectedBiller] = useState<string | null>(null);
  const [consumerNumber, setConsumerNumber] = useState('');
  const [amount, setAmount] = useState('');
  const [showHistory, setShowHistory] = useState(false);
  const [showPinModal, setShowPinModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [pin, setPin] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedCategoryData = billCategories.find((c) => c.id === selectedCategory);

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setStep('biller');
  };

  const handleSelectBiller = (biller: string) => {
    setSelectedBiller(biller);
    setStep('details');
  };

  const handleFetchBill = () => {
    // Simulate fetching bill amount (European price)
    setAmount('125');
  };

  const handlePayBill = () => {
    setShowPinModal(true);
  };

  const confirmPayment = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setShowPinModal(false);
      setShowSuccessModal(true);
    }, 2000);
  };

  const resetForm = () => {
    setStep('category');
    setSelectedCategory(null);
    setSelectedBiller(null);
    setConsumerNumber('');
    setAmount('');
    setPin('');
    setShowSuccessModal(false);
  };

  const filteredCategories = billCategories.filter((cat) =>
    cat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">{t('bills.title')}</h1>
          <p className="text-slate-500 mt-1">{t('bills.subtitle')}</p>
        </div>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="btn-secondary flex items-center gap-2 w-fit"
        >
          <History className="w-4 h-4" />
          {t('bills.paymentHistory')}
        </button>
      </div>

      {/* Payment History */}
      {showHistory && (
        <div className="card animate-fade-in">
          <div className="card-header">
            <span>{t('bills.recentBillPayments')}</span>
            <button
              onClick={() => setShowHistory(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              ×
            </button>
          </div>
          
          <div className="space-y-3">
            {mockBillHistory.map((bill) => {
              const category = billCategories.find((c) => c.id === bill.billCategory);
              return (
                <div
                  key={bill.id}
                  className="flex items-center justify-between p-4 bg-slate-50 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg ${category?.color} flex items-center justify-center`}>
                      {category && <category.icon className="w-5 h-5 text-white" />}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800">{bill.billerName}</p>
                      <p className="text-sm text-slate-500">
                        {bill.consumerNumber} • {formatDate(bill.paymentDate, locale)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-800">{formatCurrency(bill.totalAmount, locale)}</p>
                    <span className="badge badge-success text-xs">{bill.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Category Selection */}
      {step === 'category' && (
        <div className="card animate-fade-in">
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('bills.searchCategories')}
                className="input-field pl-12"
              />
            </div>
          </div>

          <h2 className="text-lg font-semibold text-slate-800 mb-4">{t('bills.selectCategory')}</h2>
          
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            {filteredCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleSelectCategory(category.id)}
                className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-slate-50 transition-colors group"
              >
                <div className={`w-14 h-14 rounded-2xl ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>
                <span className="text-sm font-medium text-slate-700">{category.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Biller Selection */}
      {step === 'biller' && selectedCategory && (
        <div className="card animate-fade-in">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setStep('category')}
              className="p-2 hover:bg-slate-100 rounded-lg"
            >
              ←
            </button>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${selectedCategoryData?.color} flex items-center justify-center`}>
                {selectedCategoryData && <selectedCategoryData.icon className="w-5 h-5 text-white" />}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  {selectedCategoryData?.name} {t('bills.providers')}
                </h2>
                <p className="text-sm text-slate-500">{t('bills.selectProvider')}</p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {billers[selectedCategory]?.map((biller) => (
              <button
                key={biller}
                onClick={() => handleSelectBiller(biller)}
                className="w-full flex items-center justify-between p-4 border border-slate-200 rounded-xl hover:border-primary-300 hover:bg-slate-50 transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                    <span className="font-semibold text-slate-600">{biller.charAt(0)}</span>
                  </div>
                  <span className="font-medium text-slate-800">{biller}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bill Details */}
      {step === 'details' && (
        <div className="card animate-fade-in">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => setStep('biller')}
              className="p-2 hover:bg-slate-100 rounded-lg"
            >
              ←
            </button>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg ${selectedCategoryData?.color} flex items-center justify-center`}>
                {selectedCategoryData && <selectedCategoryData.icon className="w-5 h-5 text-white" />}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-800">{selectedBiller}</h2>
                <p className="text-sm text-slate-500">{selectedCategoryData?.name}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="input-label">
                {selectedCategory === 'MOBILE' ? t('bills.mobileNumber') : t('bills.consumerNumber')}
              </label>
              <input
                type="text"
                value={consumerNumber}
                onChange={(e) => setConsumerNumber(e.target.value)}
                placeholder={selectedCategory === 'MOBILE' ? t('bills.enterMobileNumber') : t('bills.enterConsumerNumber')}
                className="input-field"
              />
            </div>

            {!amount ? (
              <button
                onClick={handleFetchBill}
                disabled={!consumerNumber}
                className="btn-primary w-full"
              >
                {t('bills.fetchBill')}
              </button>
            ) : (
              <>
                {/* Bill Details Card */}
                <div className="bg-slate-50 rounded-xl p-4 space-y-3 animate-fade-in">
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t('bills.billAmount')}</span>
                    <span className="font-bold text-slate-800">{formatCurrency(Number(amount), locale)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t('bills.convenienceFee')}</span>
                    <span className="font-medium text-green-600">{t('bills.free')}</span>
                  </div>
                  <hr className="border-slate-200" />
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold text-slate-800">{t('bills.totalPayable')}</span>
                    <span className="font-bold text-primary-600">{formatCurrency(Number(amount), locale)}</span>
                  </div>
                </div>

                {/* Pay From */}
                <div>
                  <label className="input-label">{t('bills.payFrom')}</label>
                  <div className="p-4 border border-slate-200 rounded-xl bg-slate-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                          <Building className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-slate-800">{t('bills.savingsAccount')}</p>
                          <p className="text-sm text-slate-500">{mockAccounts[0].accountNumber}</p>
                        </div>
                      </div>
                      <p className="font-bold text-slate-800">{formatCurrency(mockAccounts[0].balance, locale)}</p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setStep('confirm')}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {t('bills.continueToPay')}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Confirmation */}
      {step === 'confirm' && (
        <div className="card animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-800 mb-6 text-center">
            {t('bills.confirmBillPayment')}
          </h2>

          <div className="flex justify-center mb-8">
            <div className="text-center">
              <div className={`w-20 h-20 rounded-2xl ${selectedCategoryData?.color} flex items-center justify-center mx-auto mb-3`}>
                {selectedCategoryData && <selectedCategoryData.icon className="w-10 h-10 text-white" />}
              </div>
              <p className="font-semibold text-slate-800">{selectedBiller}</p>
              <p className="text-sm text-slate-500">{selectedCategoryData?.name}</p>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-500">{t('bills.consumerNumber')}</span>
              <span className="font-medium text-slate-800">{consumerNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t('bills.billAmount')}</span>
              <span className="font-medium text-slate-800">{formatCurrency(Number(amount), locale)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">{t('bills.fromAccount')}</span>
              <span className="font-medium text-slate-800">{mockAccounts[0].accountNumber}</span>
            </div>
            <hr className="border-slate-200" />
            <div className="flex justify-between text-lg">
              <span className="font-semibold text-slate-800">{t('bills.totalAmount')}</span>
              <span className="font-bold text-primary-600">{formatCurrency(Number(amount), locale)}</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl mt-4">
            <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-blue-800">
              {t('bills.paymentNotice')}
            </p>
          </div>

          <div className="flex gap-4 mt-6">
            <button
              onClick={() => setStep('details')}
              className="btn-secondary flex-1"
            >
              {t('bills.back')}
            </button>
            <button
              onClick={handlePayBill}
              className="btn-primary flex-1 flex items-center justify-center gap-2"
            >
              {t('bills.pay')} {formatCurrency(Number(amount), locale)}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* PIN Modal */}
      <Modal
        isOpen={showPinModal}
        onClose={() => setShowPinModal(false)}
        title={t('bills.enterTransactionPin')}
      >
        <div className="space-y-4">
          <p className="text-slate-600">
            {t('bills.pinInstructions')}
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
                  if (e.target.value && i < 3) {
                    const next = e.target.nextElementSibling as HTMLInputElement;
                    next?.focus();
                  }
                }}
                className="w-14 h-14 text-center text-2xl font-bold border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
            ))}
          </div>

          <p className="text-sm text-slate-500 text-center">{t('bills.demoPin')}</p>

          <button
            onClick={confirmPayment}
            disabled={pin.length !== 4 || processing}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            {processing ? (
              <>
                <LoadingSpinner size="sm" />
                {t('bills.processing')}
              </>
            ) : (
              t('bills.confirmPayment')
            )}
          </button>
        </div>
      </Modal>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={resetForm}
        title={t('bills.paymentSuccess')}
      >
        <div className="text-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          
          <div>
            <p className="text-2xl font-bold text-slate-800">{formatCurrency(Number(amount), locale)}</p>
            <p className="text-slate-500 mt-1">
              {t('bills.paidTo')} {selectedBiller}
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 text-left space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">{t('bills.transactionId')}</span>
              <span className="font-mono text-slate-800">BILL{Date.now()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">{t('bills.dateTime')}</span>
              <span className="text-slate-800">{new Date().toLocaleString(locale)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">{t('bills.consumerNumber')}</span>
              <span className="text-slate-800">{consumerNumber}</span>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={resetForm} className="btn-secondary flex-1">
              {t('bills.payAnotherBill')}
            </button>
            <button onClick={resetForm} className="btn-primary flex-1">
              {t('bills.done')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
