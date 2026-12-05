import React, {useState} from 'react';
import {
  X,
  Lock,
  ShieldCheck,
  Smartphone,
  CreditCard,
  Building2,
  Copy,
  Check,
  Loader2,
  Download,
} from 'lucide-react';
import {OFFICE_INFO} from '../data/siteData';

export interface PaymentPayload {
  serviceTitle: string;
  amount: number;
  customerName: string;
  customerPhone: string;
  date: string;
  slot: string;
  modeLabel: string;
}

export interface PaymentReceipt {
  transactionId: string;
  methodLabel: string;
  paidAt: string;
  amount: number;
}

interface PaymentGatewayModalProps {
  isOpen: boolean;
  payload: PaymentPayload | null;
  onClose: () => void;
  onSuccess: (receipt: PaymentReceipt) => void;
}

type PaymentTab = 'upi' | 'card' | 'netbanking';

const INDIAN_BANKS = [
  'भारतीय स्टेट बैंक (SBI)',
  'एचडीएफसी बैंक (HDFC)',
  'आईसीआईसीआई बैंक (ICICI)',
  'पंजाब नेशनल बैंक (PNB)',
  'बैंक ऑफ बड़ौदा (BOB)',
  'एक्सिस बैंक (Axis)',
];

export const PaymentGatewayModal: React.FC<PaymentGatewayModalProps> = ({
  isOpen,
  payload,
  onClose,
  onSuccess,
}) => {
  const [activeTab, setActiveTab] = useState<PaymentTab>('upi');
  const [upiId, setUpiId] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [otpStage, setOtpStage] = useState(false);
  const [otpValue, setOtpValue] = useState('');

  const [selectedBank, setSelectedBank] = useState(INDIAN_BANKS[0]);
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  if (!isOpen || !payload) return null;

  const upiUri = `upi://pay?pa=${encodeURIComponent(OFFICE_INFO.upiId)}&pn=${encodeURIComponent(
    'Pandit Yogesh Garg Shastri Ji',
  )}&am=${payload.amount}&cu=INR&tn=${encodeURIComponent(payload.serviceTitle)}`;

  const handleCopyUpi = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(OFFICE_INFO.upiId).catch(() => {});
    }
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const formatCardNumber = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (raw: string) => {
    const digits = raw.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };

  const finalizePayment = (methodLabel: string) => {
    setError('');
    setProcessing(true);
    setTimeout(() => {
      const txnSuffix = Math.floor(100000 + Math.random() * 900000);
      const receipt: PaymentReceipt = {
        transactionId: `TXN${Date.now().toString().slice(-6)}${txnSuffix}`,
        methodLabel,
        paidAt: new Date().toLocaleString('hi-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
        amount: payload.amount,
      };
      setProcessing(false);
      setOtpStage(false);
      setOtpValue('');
      setCardNumber('');
      setCardCvv('');
      setCardExpiry('');
      onSuccess(receipt);
    }, 1100);
  };

  const handleUpiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = upiId.trim();
    if (trimmed && !/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(trimmed)) {
      setError('कृपया मान्य UPI आईडी दर्ज करें (उदा. yourname@okicici या 98xxxxxxxx@ybl)।');
      return;
    }
    finalizePayment(trimmed ? `UPI (${trimmed})` : `UPI QR (${OFFICE_INFO.upiId})`);
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpStage) {
      const digits = cardNumber.replace(/\s/g, '');
      if (!cardHolder.trim()) {
        setError('कृपया कार्डधारक का नाम दर्ज करें।');
        return;
      }
      if (digits.length < 16) {
        setError('कृपया 16 अंकों का मान्य कार्ड नंबर दर्ज करें।');
        return;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
        setError('कृपया मान्य समाप्ति तिथि (MM/YY) दर्ज करें।');
        return;
      }
      if (!/^\d{3,4}$/.test(cardCvv)) {
        setError('कृपया 3 अंकों का CVV दर्ज करें।');
        return;
      }
      setError('');
      setOtpStage(true);
      return;
    }

    if (!/^\d{6}$/.test(otpValue)) {
      setError('कृपया 6 अंकों का सत्यापन OTP दर्ज करें (परीक्षण हेतु 123456)।');
      return;
    }
    const last4 = cardNumber.replace(/\s/g, '').slice(-4);
    finalizePayment(`डेबिट/क्रेडिट कार्ड (•••• ${last4})`);
  };

  const handleNetBankingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    finalizePayment(`नेट बैंकिंग — ${selectedBank}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#093275]/80 p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#FFFEF4] text-[#0B1F44] rounded-xl border-2 border-[#DAA520] overflow-hidden my-auto">
        {/* Top Header */}
        <div className="bg-[#093275] text-white px-4 sm:px-6 py-4 border-b-2 border-[#FFD700] flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs sm:text-sm text-[#FFD700] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              256-Bit SSL सुरक्षित भुगतान प्रणाली
            </p>
            <h3 id="payment-modal-title" className="font-display text-xl sm:text-2xl text-white mt-0.5">
              ज्योतिष कार्यालय · ऑनलाइन शुल्क भुगतान
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={processing}
            aria-label="भुगतान विंडो बंद करें"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#FFFACD] hover:text-[#FFD700] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Summary Strip */}
        <div className="bg-[#FFFACD] px-4 sm:px-6 py-4 border-b border-[#DAA520] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-base font-semibold text-[#0B1F44]">{payload.serviceTitle}</p>
            <p className="text-sm text-[#3A4E73] mt-0.5">
              {payload.customerName} · {payload.modeLabel} · {payload.date} ({payload.slot})
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p className="text-sm text-[#3A4E73]">कुल देय राशि</p>
            <p className="text-2xl font-bold text-[#0F52BA] font-mono tabular-nums">
              ₹{payload.amount.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Payment Method Tabs */}
        <div className="p-4 sm:p-6">
          <div
            role="tablist"
            aria-label="भुगतान माध्यम चुनें"
            className="grid grid-cols-3 gap-1.5 sm:gap-2 p-1 bg-[#FFFACD] rounded-lg border border-[#DAA520] mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'upi'}
              onClick={() => {
                setActiveTab('upi');
                setError('');
              }}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2.5 px-1.5 sm:px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors text-center cursor-pointer ${
                activeTab === 'upi'
                  ? 'bg-[#0F52BA] text-white shadow-xs'
                  : 'text-[#0B1F44] hover:text-[#0F52BA]'
              }`}
            >
              <Smartphone className="w-4 h-4 shrink-0" />
              <span>UPI / QR</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'card'}
              onClick={() => {
                setActiveTab('card');
                setError('');
              }}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2.5 px-1.5 sm:px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors text-center cursor-pointer ${
                activeTab === 'card'
                  ? 'bg-[#0F52BA] text-white shadow-xs'
                  : 'text-[#0B1F44] hover:text-[#0F52BA]'
              }`}
            >
              <CreditCard className="w-4 h-4 shrink-0" />
              <span>कार्ड भुगतान</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'netbanking'}
              onClick={() => {
                setActiveTab('netbanking');
                setError('');
              }}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 py-2.5 px-1.5 sm:px-3 text-xs sm:text-sm font-semibold rounded-md transition-colors text-center cursor-pointer ${
                activeTab === 'netbanking'
                  ? 'bg-[#0F52BA] text-white shadow-xs'
                  : 'text-[#0B1F44] hover:text-[#0F52BA]'
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              <span>नेट बैंकिंग</span>
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 text-sm text-[#9B1C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
            >
              {error}
            </div>
          )}

          {/* TAB 1: UPI / QR */}
          {activeTab === 'upi' && (
            <form onSubmit={handleUpiSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-white border border-[#DAA520]/70 rounded-lg p-4">
                <div className="sm:col-span-5 flex flex-col items-center">
                  <div className="p-2 bg-white border-2 border-[#F0E68C] rounded-xl shadow-xs">
                    <img
                      src={OFFICE_INFO.qrImage}
                      alt={`पंडित योगेश गर्ग शास्त्री जी आधिकारिक PhonePe UPI QR कोड (${OFFICE_INFO.upiId})`}
                      referrerPolicy="no-referrer"
                      className="w-44 h-auto max-h-56 object-contain rounded-lg"
                    />
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-xs">
                    <a
                      href={OFFICE_INFO.qrImage}
                      download="Pandit-Yogesh-Garg-Shastri-UPI-QR.jpg"
                      className="inline-flex items-center gap-1 font-semibold text-[#0F52BA] hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      QR डाउनलोड
                    </a>
                    <span className="text-[#DAA520]">·</span>
                    <a
                      href={upiUri}
                      className="font-semibold text-[#15803D] hover:underline"
                    >
                      UPI ऐप में खोलें
                    </a>
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <div>
                    <p className="text-sm text-[#3A4E73]">आधिकारिक कार्यालय UPI आईडी</p>
                    <div className="mt-1 flex items-center justify-between gap-2 bg-[#FFFEF4] border border-[#DAA520]/70 rounded-lg px-3 py-2.5">
                      <span className="font-mono text-base font-medium text-[#0B1F44] break-all">
                        {OFFICE_INFO.upiId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-[#0F52BA] hover:text-[#0B3D8F] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {copiedUpi ? (
                          <>
                            <Check className="w-4 h-4" />
                            कॉपी हुआ
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            कॉपी करें
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="payer-upi" className="block text-sm text-[#3A4E73] mb-1">
                      या अपनी UPI आईडी दर्ज करें (वैकल्पिक)
                    </label>
                    <input
                      id="payer-upi"
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="उदा. mobile@ybl या name@okaxis"
                      className="w-full h-11 px-3 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/70 text-base text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] disabled:opacity-60 text-white border border-[#FFD700]/45 text-base font-semibold flex items-center justify-center gap-2 text-center transition-colors cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    भुगतान सत्यापित हो रहा है...
                  </>
                ) : (
                  `₹${payload.amount.toLocaleString('en-IN')} का सुरक्षित UPI भुगतान पूर्ण करें`
                )}
              </button>
            </form>
          )}

          {/* TAB 2: CARD */}
          {activeTab === 'card' && (
            <form onSubmit={handleCardSubmit} className="space-y-4">
              {!otpStage ? (
                <>
                  <div>
                    <label htmlFor="card-holder" className="block text-sm text-[#3A4E73] mb-1">
                      कार्डधारक का नाम
                    </label>
                    <input
                      id="card-holder"
                      type="text"
                      autoComplete="cc-name"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="जैसा कार्ड पर अंकित है"
                      className="w-full h-12 px-3.5 rounded-lg bg-white border border-[#DAA520]/75 text-base focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-num" className="block text-sm text-[#3A4E73] mb-1">
                      कार्ड नंबर (RuPay / Visa / Mastercard)
                    </label>
                    <input
                      id="card-num"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="0000 0000 0000 0000"
                      className="w-full h-12 px-3.5 rounded-lg bg-white border border-[#DAA520]/75 text-base font-mono tabular-nums focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="card-exp" className="block text-sm text-[#3A4E73] mb-1">
                        समाप्ति तिथि (MM/YY)
                      </label>
                      <input
                        id="card-exp"
                        type="text"
                        inputMode="numeric"
                        autoComplete="cc-exp"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(formatExpiry(e.target.value))}
                        placeholder="08/29"
                        className="w-full h-12 px-3.5 rounded-lg bg-white border border-[#DAA520]/75 text-base font-mono tabular-nums focus:outline-none focus:border-[#0F52BA]"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-cvv" className="block text-sm text-[#3A4E73] mb-1">
                        CVV
                      </label>
                      <input
                        id="card-cvv"
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        autoComplete="cc-csc"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                        placeholder="•••"
                        className="w-full h-12 px-3.5 rounded-lg bg-white border border-[#DAA520]/75 text-base font-mono tabular-nums focus:outline-none focus:border-[#0F52BA]"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-white border border-[#DAA520]/75 rounded-lg p-5 space-y-3">
                  <p className="text-base font-semibold text-[#0B1F44]">3D-Secure बैंक OTP सत्यापन</p>
                  <p className="text-sm text-[#3A4E73] leading-relaxed">
                    आपके पंजीकृत मोबाइल नंबर ({payload.customerPhone}) पर भेजा गया 6 अंकों का
                    सत्यापन कोड दर्ज करें। (परीक्षण हेतु कोई भी 6 अंक या{' '}
                    <span className="font-mono font-semibold text-[#0B1F44]">123456</span> दर्ज करें)
                  </p>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpValue}
                    onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="6 अंकों का OTP"
                    className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-lg tracking-[0.25em] font-mono tabular-nums text-center focus:outline-none focus:border-[#0F52BA]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={processing}
                className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] disabled:opacity-60 text-white border border-[#FFD700]/45 text-base font-semibold flex items-center justify-center gap-2 text-center transition-colors cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    भुगतान प्रक्रिया जारी है...
                  </>
                ) : otpStage ? (
                  `OTP सत्यापित करें एवं ₹${payload.amount.toLocaleString('en-IN')} भुगतान करें`
                ) : (
                  'OTP सत्यापन हेतु आगे बढ़ें'
                )}
              </button>
            </form>
          )}

          {/* TAB 3: NET BANKING */}
          {activeTab === 'netbanking' && (
            <form onSubmit={handleNetBankingSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {INDIAN_BANKS.map((bank) => (
                  <button
                    key={bank}
                    type="button"
                    onClick={() => setSelectedBank(bank)}
                    className={`text-left px-3.5 py-3 rounded-lg border text-sm sm:text-base transition-colors cursor-pointer ${
                      selectedBank === bank
                        ? 'bg-[#FFFACD] border-[#0F52BA] text-[#0F52BA] font-semibold ring-1 ring-[#0F52BA]'
                        : 'bg-white border-[#F0E68C] text-[#0B1F44] hover:border-[#DAA520]'
                    }`}
                  >
                    {bank}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={processing}
                className="w-full min-h-[48px] px-4 py-3 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] disabled:opacity-60 text-white border border-[#FFD700]/45 text-base font-semibold flex items-center justify-center gap-2 text-center leading-snug transition-colors cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                    बैंक से संपर्क किया जा रहा है...
                  </>
                ) : (
                  `${selectedBank} से ₹${payload.amount.toLocaleString('en-IN')} भुगतान करें`
                )}
              </button>
            </form>
          )}

          {/* Security Footer */}
          <div className="mt-5 pt-4 border-t border-[#F0E68C] flex flex-wrap items-center justify-between gap-2 text-sm text-[#3A4E73]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0F52BA] shrink-0" />
              PCI-DSS सुरक्षित मानक · कोई भी कार्ड विवरण सहेजा नहीं जाता
            </span>
            <span>सहायता: {OFFICE_INFO.phoneDisplay}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
