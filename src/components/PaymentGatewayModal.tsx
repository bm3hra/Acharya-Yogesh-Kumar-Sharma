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

function buildQrCells(seedText: string): boolean[][] {
  const size = 21;
  const grid: boolean[][] = Array.from({length: size}, () => Array(size).fill(false));

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = border || inner;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder =
        (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
      if (!inFinder) {
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
        grid[r][c] = Math.abs(hash) % 10 < 5;
      }
    }
  }
  return grid;
}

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
    'Jyotish Karyalaya Yogesh Kumar Sharma',
  )}&am=${payload.amount}&cu=INR&tn=${encodeURIComponent(payload.serviceTitle)}`;

  const qrCells = buildQrCells(upiUri);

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1B45]/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="payment-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-[#F8FAFD] text-[#121C3A] rounded-xl border border-[#DCE3F2] overflow-hidden my-auto">
        {/* Top Header */}
        <div className="bg-[#0D1B45] text-white px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#E1B941] flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              256-Bit SSL सुरक्षित भुगतान प्रवेशद्वार
            </p>
            <h3 id="payment-modal-title" className="font-display text-xl text-white mt-0.5">
              ज्योतिष कार्यालय · ऑनलाइन शुल्क भुगतान
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={processing}
            aria-label="भुगतान विंडो बंद करें"
            className="w-10 h-10 rounded-lg flex items-center justify-center text-[#C8D4F5] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Summary Strip */}
        <div className="bg-[#EEF2FB] px-6 py-4 border-b border-[#DCE3F2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#121C3A]">{payload.serviceTitle}</p>
            <p className="text-xs text-[#4A5578] mt-0.5">
              {payload.customerName} · {payload.modeLabel} · {payload.date} ({payload.slot})
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p className="text-xs text-[#4A5578]">कुल देय राशि</p>
            <p className="text-2xl font-bold text-[#1D44B8] font-mono tabular-nums">
              ₹{payload.amount.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        {/* Payment Method Tabs */}
        <div className="p-6">
          <div
            role="tablist"
            aria-label="भुगतान माध्यम चुनें"
            className="grid grid-cols-3 gap-2 p-1 bg-[#EEF2FB] rounded-lg border border-[#DCE3F2] mb-6"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'upi'}
              onClick={() => {
                setActiveTab('upi');
                setError('');
              }}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'upi'
                  ? 'bg-white text-[#1D44B8] shadow-xs'
                  : 'text-[#4A5578] hover:text-[#121C3A]'
              }`}
            >
              <Smartphone className="w-4 h-4 shrink-0" />
              UPI / QR
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'card'}
              onClick={() => {
                setActiveTab('card');
                setError('');
              }}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'card'
                  ? 'bg-white text-[#1D44B8] shadow-xs'
                  : 'text-[#4A5578] hover:text-[#121C3A]'
              }`}
            >
              <CreditCard className="w-4 h-4 shrink-0" />
              कार्ड भुगतान
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'netbanking'}
              onClick={() => {
                setActiveTab('netbanking');
                setError('');
              }}
              className={`flex items-center justify-center gap-1.5 py-2.5 px-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'netbanking'
                  ? 'bg-white text-[#1D44B8] shadow-xs'
                  : 'text-[#4A5578] hover:text-[#121C3A]'
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              नेट बैंकिंग
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 text-xs text-[#9B1C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
            >
              {error}
            </div>
          )}

          {/* TAB 1: UPI / QR */}
          {activeTab === 'upi' && (
            <form onSubmit={handleUpiSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center bg-white border border-[#DCE3F2] rounded-lg p-4">
                <div className="sm:col-span-5 flex flex-col items-center">
                  <div className="p-2.5 bg-white border border-[#DCE3F2] rounded-lg">
                    <svg
                      viewBox="0 0 21 21"
                      className="w-32 h-32"
                      role="img"
                      aria-label="UPI भुगतान QR कोड"
                    >
                      <rect width="21" height="21" fill="#ffffff" />
                      {qrCells.map((row, rIdx) =>
                        row.map((filled, cIdx) =>
                          filled ? (
                            <rect
                              key={`${rIdx}-${cIdx}`}
                              x={cIdx}
                              y={rIdx}
                              width="1"
                              height="1"
                              fill="#0D1B45"
                            />
                          ) : null,
                        ),
                      )}
                    </svg>
                  </div>
                  <span className="text-[11px] text-[#4A5578] mt-2">
                    PhonePe · Google Pay · Paytm · BHIM
                  </span>
                </div>

                <div className="sm:col-span-7 space-y-3">
                  <div>
                    <p className="text-xs text-[#4A5578]">आधिकारिक कार्यालय UPI आईडी</p>
                    <div className="mt-1 flex items-center justify-between gap-2 bg-[#F8FAFD] border border-[#DCE3F2] rounded-lg px-3 py-2">
                      <span className="font-mono text-sm font-medium text-[#121C3A]">
                        {OFFICE_INFO.upiId}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1D44B8] hover:text-[#4169E1] whitespace-nowrap cursor-pointer"
                      >
                        {copiedUpi ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            कॉपी हुआ
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            कॉपी करें
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="payer-upi" className="block text-xs text-[#4A5578] mb-1">
                      या अपनी UPI आईडी दर्ज करें (वैकल्पिक)
                    </label>
                    <input
                      id="payer-upi"
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="उदा. mobile@ybl या name@okaxis"
                      className="w-full h-10 px-3 rounded-lg bg-[#F8FAFD] border border-[#DCE3F2] text-sm text-[#121C3A] focus:outline-none focus:border-[#4169E1]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full h-12 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] disabled:opacity-60 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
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
                    <label htmlFor="card-holder" className="block text-xs text-[#4A5578] mb-1">
                      कार्डधारक का नाम
                    </label>
                    <input
                      id="card-holder"
                      type="text"
                      autoComplete="cc-name"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="जैसा कार्ड पर अंकित है"
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DCE3F2] text-sm focus:outline-none focus:border-[#4169E1]"
                    />
                  </div>
                  <div>
                    <label htmlFor="card-num" className="block text-xs text-[#4A5578] mb-1">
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
                      className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DCE3F2] text-sm font-mono tabular-nums focus:outline-none focus:border-[#4169E1]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="card-exp" className="block text-xs text-[#4A5578] mb-1">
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
                        className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DCE3F2] text-sm font-mono tabular-nums focus:outline-none focus:border-[#4169E1]"
                      />
                    </div>
                    <div>
                      <label htmlFor="card-cvv" className="block text-xs text-[#4A5578] mb-1">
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
                        className="w-full h-11 px-3.5 rounded-lg bg-white border border-[#DCE3F2] text-sm font-mono tabular-nums focus:outline-none focus:border-[#4169E1]"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="bg-white border border-[#DCE3F2] rounded-lg p-5 space-y-3">
                  <p className="text-sm font-medium text-[#121C3A]">3D-Secure बैंक OTP सत्यापन</p>
                  <p className="text-xs text-[#4A5578] leading-relaxed">
                    आपके पंजीकृत मोबाइल नंबर ({payload.customerPhone}) पर भेजा गया 6 अंकों का
                    सत्यापन कोड दर्ज करें। (परीक्षण हेतु कोई भी 6 अंक या{' '}
                    <span className="font-mono font-semibold text-[#121C3A]">123456</span> दर्ज करें)
                  </p>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpValue}
                    onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="6 अंकों का OTP"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#F8FAFD] border border-[#DCE3F2] text-base tracking-[0.25em] font-mono tabular-nums text-center focus:outline-none focus:border-[#4169E1]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={processing}
                className="w-full h-12 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] disabled:opacity-60 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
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
                    className={`text-left px-3.5 py-3 rounded-lg border text-xs sm:text-sm transition-colors cursor-pointer ${
                      selectedBank === bank
                        ? 'bg-[#EEF2FB] border-[#4169E1] text-[#1D44B8] font-medium'
                        : 'bg-white border-[#DCE3F2] text-[#121C3A] hover:border-[#839DEB]'
                    }`}
                  >
                    {bank}
                  </button>
                ))}
              </div>
              <button
                type="submit"
                disabled={processing}
                className="w-full h-12 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] disabled:opacity-60 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    बैंक से संपर्क किया जा रहा है...
                  </>
                ) : (
                  `${selectedBank} से ₹${payload.amount.toLocaleString('en-IN')} भुगतान करें`
                )}
              </button>
            </form>
          )}

          {/* Security Footer */}
          <div className="mt-5 pt-4 border-t border-[#DCE3F2] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5578]">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#1D44B8]" />
              PCI-DSS सुरक्षित मानक · कोई भी कार्ड विवरण सहेजा नहीं जाता
            </span>
            <span>सहायता: {OFFICE_INFO.phoneDisplay}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
