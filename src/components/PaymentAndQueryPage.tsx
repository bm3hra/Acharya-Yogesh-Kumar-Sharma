import React, {useEffect, useState} from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  MessageCircle,
  Phone,
  Printer,
  QrCode,
  Send,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import {CONSULTATION_MODES, OFFICE_INFO, SERVICES} from '../data/siteData';
import {
  PaymentGatewayModal,
  PaymentPayload,
  PaymentReceipt,
} from './PaymentGatewayModal';

interface PaymentAndQueryPageProps {
  initialServiceId?: string;
  onBackHome: () => void;
}

interface SavedQueryRecord {
  referenceId: string;
  serviceTitle: string;
  amount: number;
  modeLabel: string;
  customerName: string;
  customerPhone: string;
  paymentStatus: 'paid_qr' | 'paid_gateway' | 'query_only';
  utrNumber: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  queryText: string;
  createdAt: string;
}

const QUERY_STORAGE_KEY = 'jyotish_karyalaya_queries_v1';

export const PaymentAndQueryPage: React.FC<PaymentAndQueryPageProps> = ({
  initialServiceId,
  onBackHome,
}) => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || SERVICES[0].id,
  );
  const [modeId, setModeId] = useState<(typeof CONSULTATION_MODES)[number]['id']>('phone');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<'paid_qr' | 'query_only'>('paid_qr');
  const [utrNumber, setUtrNumber] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [queryText, setQueryText] = useState('');
  const [formError, setFormError] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [activeRecord, setActiveRecord] = useState<SavedQueryRecord | null>(null);
  const [recentRecords, setRecentRecords] = useState<SavedQueryRecord[]>(() => {
    try {
      const raw = localStorage.getItem(QUERY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedQueryRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (initialServiceId) {
      setSelectedServiceId(initialServiceId);
      setActiveRecord(null);
    }
  }, [initialServiceId]);

  useEffect(() => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const selectedService =
    SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];
  const selectedMode =
    CONSULTATION_MODES.find((m) => m.id === modeId) || CONSULTATION_MODES[0];

  const upiPayUri = `upi://pay?pa=${encodeURIComponent(OFFICE_INFO.upiId)}&pn=${encodeURIComponent(
    'Pandit Yogesh Garg Shastri Ji',
  )}&am=${selectedService.price}&cu=INR&tn=${encodeURIComponent(selectedService.shortTitle)}`;

  const handleCopyUpi = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(OFFICE_INFO.upiId).catch(() => {});
    }
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const saveRecord = (record: SavedQueryRecord) => {
    const updated = [record, ...recentRecords].slice(0, 5);
    setRecentRecords(updated);
    try {
      localStorage.setItem(QUERY_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setActiveRecord(record);
  };

  const handleSubmitQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = customerPhone.replace(/\D/g, '');
    if (customerName.trim().length < 2) {
      setFormError('कृपया यजमान का पूरा नाम दर्ज करें।');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      setFormError('कृपया 10 अंकों का मान्य भारतीय मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (queryText.trim().length < 5) {
      setFormError('कृपया अपना प्रश्न या पूजा/परामर्श का विवरण संक्षेप में लिखें।');
      return;
    }

    setFormError('');
    const record: SavedQueryRecord = {
      referenceId: `QRY-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      serviceTitle: selectedService.title,
      amount: selectedService.price,
      modeLabel: selectedMode.label,
      customerName: customerName.trim(),
      customerPhone: cleanedPhone,
      paymentStatus,
      utrNumber: utrNumber.trim(),
      birthDate,
      birthTime,
      birthPlace: birthPlace.trim(),
      queryText: queryText.trim(),
      createdAt: new Date().toLocaleString('hi-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    saveRecord(record);
  };

  const handleOpenGateway = () => {
    const cleanedPhone = customerPhone.replace(/\D/g, '');
    if (customerName.trim().length < 2) {
      setFormError('ऑनलाइन भुगतान हेतु कृपया पहले अपना नाम दर्ज करें।');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      setFormError('ऑनलाइन भुगतान हेतु कृपया 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।');
      return;
    }
    setFormError('');
    setPaymentModalOpen(true);
  };

  const paymentPayload: PaymentPayload = {
    serviceTitle: selectedService.title,
    amount: selectedService.price,
    customerName: customerName.trim() || 'यजमान',
    customerPhone: customerPhone.replace(/\D/g, '') || OFFICE_INFO.phoneRaw,
    date: new Date().toISOString().slice(0, 10),
    slot: 'शीघ्र संपर्क समय',
    modeLabel: selectedMode.shortLabel,
  };

  const handleGatewaySuccess = (receipt: PaymentReceipt) => {
    setPaymentModalOpen(false);
    const record: SavedQueryRecord = {
      referenceId: `PAY-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      serviceTitle: selectedService.title,
      amount: receipt.amount,
      modeLabel: selectedMode.label,
      customerName: customerName.trim(),
      customerPhone: customerPhone.replace(/\D/g, ''),
      paymentStatus: 'paid_gateway',
      utrNumber: `${receipt.transactionId} (${receipt.methodLabel})`,
      birthDate,
      birthTime,
      birthPlace: birthPlace.trim(),
      queryText: queryText.trim() || 'सेवा बुकिंग एवं भुगतान पूर्ण।',
      createdAt: receipt.paidAt,
    };
    saveRecord(record);
  };

  const buildWhatsappMessageUrl = (rec: SavedQueryRecord) => {
    const statusText =
      rec.paymentStatus === 'query_only'
        ? 'केवल प्रश्न / जानकारी अनुरोध'
        : `भुगतान पूर्ण (₹${rec.amount.toLocaleString('en-IN')})`;

    const lines = [
      'नमस्कार पंडित योगेश गर्ग शास्त्री जी,',
      `संदर्भ क्रमांक: ${rec.referenceId}`,
      `सेवा: ${rec.serviceTitle} (दक्षिणा: ₹${rec.amount.toLocaleString('en-IN')})`,
      `स्थिति: ${statusText}`,
      rec.utrNumber ? `भुगतान UTR / संदर्भ: ${rec.utrNumber}` : '',
      `नाम: ${rec.customerName}`,
      `मोबाइल: ${rec.customerPhone}`,
      `माध्यम: ${rec.modeLabel}`,
      rec.birthDate
        ? `जन्म विवरण: ${rec.birthDate} ${rec.birthTime} ${rec.birthPlace}`
        : '',
      `प्रश्न / विवरण: ${rec.queryText}`,
    ]
      .filter(Boolean)
      .join('\n');

    return `${OFFICE_INFO.whatsappLink}?text=${encodeURIComponent(lines)}`;
  };

  return (
    <div className="bg-[#FFFEF4] min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Back Navigation & Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b-2 border-[#F0E68C] no-print">
          <div>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#0F52BA] hover:text-[#0B1F44] mb-3 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              मुख्य पृष्ठ पर वापस जाएँ
            </button>
            <p className="text-sm font-semibold text-[#8A650B]">
              {OFFICE_INFO.invocation} · आधिकारिक भुगतान एवं प्रश्न केंद्र
            </p>
            <h1 className="font-display text-3xl sm:text-4xl text-[#0B1F44] mt-1 leading-tight">
              ऑनलाइन QR भुगतान एवं प्रश्न पंजीकरण
            </h1>
            <p className="text-base text-[#3A4E73] mt-1.5 max-w-2xl">
              अपनी सेवा चुनें, आधिकारिक PhonePe UPI QR कोड स्कैन करके दक्षिणा शुल्क जमा करें
              अथवा अपना प्रश्न सीधे पंडित योगेश गर्ग शास्त्री जी तक भेजें।
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 self-start sm:self-center">
            <a
              href={`tel:+91${OFFICE_INFO.phoneRaw}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#093275] hover:bg-[#0F52BA] text-white border border-[#FFD700]/45 text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-[#FFD700]" />
              {OFFICE_INFO.phoneDisplay}
            </a>
            <a
              href={OFFICE_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-sm font-medium transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              व्हाट्सएप सहायता
            </a>
          </div>
        </div>

        {/* All 8 Services Quick Selector with Paid Amount */}
        <div className="mb-8 no-print">
          <p className="text-sm font-semibold text-[#0B1F44] mb-3">
            1. अपनी सेवा चुनें (शुल्क सहित):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SERVICES.map((svc) => {
              const active = svc.id === selectedService.id;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => {
                    setSelectedServiceId(svc.id);
                    setActiveRecord(null);
                  }}
                  className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#FFFACD] border-[#0F52BA] ring-2 ring-[#0F52BA]/35'
                      : 'bg-white border-[#DAA520]/65 hover:border-[#0F52BA]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-[#8A650B]">{svc.number}</span>
                    <span className="font-mono text-base font-bold text-[#0F52BA] tabular-nums">
                      ₹{svc.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <p className="font-semibold text-sm sm:text-base text-[#0B1F44] leading-snug">
                    {svc.shortTitle}
                  </p>
                  <p className="text-xs text-[#3A4E73] mt-0.5">{svc.duration}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Workspace: Left Official QR Payment, Right Query & Confirmation Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Official PhonePe QR Code & Direct Payment Options */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border-2 border-[#DAA520] rounded-xl overflow-hidden">
              <div className="bg-[#093275] text-white px-5 py-4 border-b-2 border-[#FFD700] flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-[#FFD700] flex items-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5" />
                    आधिकारिक PhonePe / UPI QR कोड
                  </p>
                  <h2 className="font-display text-xl text-white mt-0.5">
                    {selectedService.shortTitle}
                  </h2>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs text-[#FFFACD]">देय दक्षिणा</p>
                  <p className="font-mono text-2xl font-bold text-[#FFD700] tabular-nums">
                    ₹{selectedService.price.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex flex-col items-center">
                <div className="w-full max-w-[290px] bg-white border-2 border-[#F0E68C] rounded-xl p-3 shadow-xs">
                  <img
                    src={OFFICE_INFO.qrImage}
                    alt={`पंडित योगेश गर्ग शास्त्री जी आधिकारिक PhonePe UPI QR कोड (${OFFICE_INFO.upiId})`}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                </div>

                {/* Official UPI ID Copy Row */}
                <div className="w-full mt-5 bg-[#FFFEF4] border border-[#DAA520]/70 rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs text-[#3A4E73]">आधिकारिक UPI आईडी</p>
                    <p className="font-mono text-base font-semibold text-[#0B1F44] truncate">
                      {OFFICE_INFO.upiId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#FFFACD] text-[#0F52BA] border border-[#DAA520] hover:bg-[#0F52BA] hover:text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

                {/* Direct Payment Action Buttons with Paid Amount */}
                <div className="w-full mt-4 space-y-2.5 no-print">
                  <a
                    href={upiPayUri}
                    className="w-full py-3 px-4 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/45 text-base font-semibold flex items-center justify-center gap-2 transition-colors text-center"
                  >
                    <Smartphone className="w-4 h-4 text-[#FFD700] shrink-0" />
                    UPI ऐप से ₹{selectedService.price.toLocaleString('en-IN')} भुगतान करें
                  </a>

                  <button
                    type="button"
                    onClick={handleOpenGateway}
                    className="w-full py-3 px-4 rounded-lg bg-[#FFFACD] hover:bg-[#F0E68C] border-2 border-[#DAA520] text-[#0B1F44] text-sm sm:text-base font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-[#0F52BA] shrink-0" />
                    कार्ड / नेट बैंकिंग से ₹{selectedService.price.toLocaleString('en-IN')} भुगतान करें
                  </button>

                  <a
                    href={OFFICE_INFO.qrImage}
                    download="Pandit-Yogesh-Garg-Shastri-UPI-QR.jpg"
                    className="w-full py-2.5 px-4 rounded-lg border border-[#DAA520]/70 bg-white hover:bg-[#FFFACD] text-[#0B1F44] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                  >
                    <Download className="w-4 h-4 text-[#0F52BA]" />
                    QR कोड डाउनलोड करें
                  </a>
                </div>

                <p className="mt-4 text-xs sm:text-sm text-[#3A4E73] text-center flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#0F52BA] shrink-0" />
                  PhonePe · Google Pay · Paytm · BHIM UPI स्वीकृत
                </p>
              </div>
            </div>

            {/* Recent Queries / Payments History */}
            {recentRecords.length > 0 && (
              <div className="bg-white border border-[#DAA520]/65 rounded-xl p-5 no-print">
                <h3 className="font-display text-lg text-[#0B1F44] mb-3">
                  आपके हालिया प्रश्न एवं भुगतान संदर्भ
                </h3>
                <div className="divide-y divide-[#F0E68C]">
                  {recentRecords.map((rec) => (
                    <div
                      key={rec.referenceId}
                      className="py-2.5 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#0B1F44] truncate">{rec.serviceTitle}</p>
                        <p className="text-xs text-[#3A4E73] font-mono tabular-nums">
                          {rec.referenceId} · ₹{rec.amount.toLocaleString('en-IN')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveRecord(rec)}
                        className="text-[#0F52BA] hover:underline font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        विवरण देखें
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Query & Payment Confirmation Form OR Confirmation Card */}
          <div className="lg:col-span-7">
            {activeRecord ? (
              <div className="bg-white border-2 border-[#DAA520] rounded-xl p-5 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[#F0E68C]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-7 h-7 text-[#15803D] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#15803D]">
                        {activeRecord.paymentStatus === 'query_only'
                          ? 'आपका प्रश्न सफलतापूर्वक दर्ज हो गया है'
                          : 'भुगतान विवरण एवं प्रश्न सफलतापूर्वक दर्ज हो गया है'}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl text-[#0B1F44] mt-0.5">
                        पुष्टि रसीद एवं संदर्भ विवरण
                      </h2>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-[#3A4E73] tabular-nums">
                    {activeRecord.referenceId}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
                  <div className="p-4 rounded-lg bg-[#FFFEF4] border border-[#F0E68C]">
                    <p className="text-sm text-[#3A4E73]">यजमान का नाम व मोबाइल</p>
                    <p className="font-semibold text-[#0B1F44] mt-1">
                      {activeRecord.customerName}
                    </p>
                    <p className="font-mono text-sm text-[#3A4E73] tabular-nums">
                      +91 {activeRecord.customerPhone}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FFFACD] border border-[#DAA520]">
                    <p className="text-sm text-[#3A4E73]">चयनित सेवा एवं शुल्क</p>
                    <p className="font-semibold text-[#0B1F44] mt-1">
                      {activeRecord.serviceTitle}
                    </p>
                    <p className="font-mono font-bold text-[#0F52BA] tabular-nums mt-0.5">
                      ₹{activeRecord.amount.toLocaleString('en-IN')} ·{' '}
                      {activeRecord.paymentStatus === 'query_only'
                        ? 'प्रश्न अनुरोध'
                        : 'भुगतान पुष्टि'}
                    </p>
                  </div>
                  {activeRecord.utrNumber && (
                    <div className="p-4 rounded-lg bg-[#FFFEF4] border border-[#F0E68C] sm:col-span-2">
                      <p className="text-sm text-[#3A4E73]">भुगतान UTR / ट्रांज़ैक्शन संदर्भ</p>
                      <p className="font-mono text-base font-medium text-[#0B1F44] mt-0.5 break-all">
                        {activeRecord.utrNumber}
                      </p>
                    </div>
                  )}
                  <div className="p-4 rounded-lg bg-[#FFFEF4] border border-[#F0E68C] sm:col-span-2">
                    <p className="text-sm text-[#3A4E73]">आपका प्रश्न / विवरण</p>
                    <p className="text-base text-[#0B1F44] mt-1 leading-relaxed">
                      {activeRecord.queryText}
                    </p>
                  </div>
                </div>

                <div className="text-sm sm:text-base text-[#3A4E73] bg-[#FFFACD]/75 border border-[#F0E68C] rounded-lg p-4 leading-relaxed">
                  <strong className="text-[#0B1F44]">{OFFICE_INFO.acharyaName}</strong> (
                  {OFFICE_INFO.fullAddress}) से त्वरित उत्तर हेतु नीचे दिए गए हरे बटन पर क्लिक
                  करके यह विवरण व्हाट्सएप पर अवश्य भेजें।
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2 no-print">
                  <a
                    href={buildWhatsappMessageUrl(activeRecord)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-base font-medium transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    व्हाट्सएप पर रसीद व प्रश्न भेजें
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#DAA520] bg-[#FFFACD] hover:bg-[#F0E68C] text-[#0B1F44] text-base font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#0F52BA]" />
                    प्रिंट करें
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveRecord(null)}
                    className="sm:ml-auto py-2 text-sm text-[#0F52BA] hover:underline font-semibold cursor-pointer"
                  >
                    नया प्रश्न / भुगतान दर्ज करें
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitQuery}
                noValidate
                className="bg-white border-2 border-[#DAA520]/75 rounded-xl p-5 sm:p-8 space-y-5"
              >
                <div className="pb-4 border-b border-[#F0E68C]">
                  <p className="text-sm font-semibold text-[#8A650B]">
                    2. भुगतान पुष्टि अथवा प्रश्न प्रपत्र
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl text-[#0B1F44] mt-0.5">
                    अपना प्रश्न या भुगतान विवरण भेजें
                  </h2>
                  <p className="text-sm text-[#3A4E73] mt-1">
                    QR कोड स्कैन करके भुगतान करने के बाद UTR नंबर यहाँ लिखें, या सीधे अपना
                    धार्मिक/ज्योतिष प्रश्न पूछें।
                  </p>
                </div>

                {/* Selected Service Dropdown */}
                <div>
                  <label
                    htmlFor="pq-service"
                    className="block text-base font-medium text-[#0B1F44] mb-1.5"
                  >
                    चयनित सेवा *
                  </label>
                  <select
                    id="pq-service"
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.title} — ₹{svc.price.toLocaleString('en-IN')} ({svc.duration})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment Status Switch */}
                <div>
                  <span className="block text-base font-medium text-[#0B1F44] mb-2">
                    अनुरोध का प्रकार *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setPaymentStatus('paid_qr')}
                      className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        paymentStatus === 'paid_qr'
                          ? 'bg-[#FFFACD] border-[#0F52BA] text-[#0F52BA] ring-1 ring-[#0F52BA]'
                          : 'bg-[#FFFEF4] border-[#F0E68C] text-[#0B1F44] hover:border-[#DAA520]'
                      }`}
                    >
                      <p className="text-sm font-semibold">
                        QR से ₹{selectedService.price.toLocaleString('en-IN')} भुगतान कर दिया है
                      </p>
                      <p className="text-xs text-[#3A4E73] mt-0.5">
                        UTR / संदर्भ संख्या व प्रश्न भेजकर पुष्टि करें
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentStatus('query_only')}
                      className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                        paymentStatus === 'query_only'
                          ? 'bg-[#FFFACD] border-[#0F52BA] text-[#0F52BA] ring-1 ring-[#0F52BA]'
                          : 'bg-[#FFFEF4] border-[#F0E68C] text-[#0B1F44] hover:border-[#DAA520]'
                      }`}
                    >
                      <p className="text-sm font-semibold">केवल प्रश्न / जानकारी पूछनी है</p>
                      <p className="text-xs text-[#3A4E73] mt-0.5">
                        पूजा सामग्री, मुहूर्त या परामर्श के विषय में पूछें
                      </p>
                    </button>
                  </div>
                </div>

                {/* Name & Mobile */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="pq-name"
                      className="block text-base font-medium text-[#0B1F44] mb-1.5"
                    >
                      यजमान का पूरा नाम *
                    </label>
                    <input
                      id="pq-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="अपना शुभ नाम लिखें"
                      className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pq-phone"
                      className="block text-base font-medium text-[#0B1F44] mb-1.5"
                    >
                      मोबाइल / व्हाट्सएप नंबर *
                    </label>
                    <input
                      id="pq-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      maxLength={10}
                      value={customerPhone}
                      onChange={(e) =>
                        setCustomerPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                      }
                      placeholder="10 अंकों का मोबाइल नंबर"
                      className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base font-mono tabular-nums text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                </div>

                {/* UTR Number (shown when paid_qr) */}
                {paymentStatus === 'paid_qr' && (
                  <div>
                    <label
                      htmlFor="pq-utr"
                      className="block text-base font-medium text-[#0B1F44] mb-1.5"
                    >
                      UPI ट्रांज़ैक्शन आईडी / UTR नंबर (यदि भुगतान कर दिया हो)
                    </label>
                    <input
                      id="pq-utr"
                      type="text"
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      placeholder="उदा. 412345678901 (PhonePe / GPay / Paytm से)"
                      className="w-full h-12 px-3.5 rounded-lg bg-[#FFFACD] border-2 border-[#DAA520] text-base font-mono text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                )}

                {/* Preferred Mode */}
                <div>
                  <span className="block text-base font-medium text-[#0B1F44] mb-2">
                    संपर्क का माध्यम
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {CONSULTATION_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setModeId(m.id)}
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                          modeId === m.id
                            ? 'bg-[#FFFACD] border-[#0F52BA] text-[#0F52BA] ring-1 ring-[#0F52BA]'
                            : 'bg-[#FFFEF4] border-[#F0E68C] text-[#0B1F44] hover:border-[#DAA520]'
                        }`}
                      >
                        {m.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Birth Details */}
                <div className="pt-2 border-t border-[#F0E68C]">
                  <p className="text-sm font-medium text-[#3A4E73] mb-2.5">
                    जन्म विवरण (वैकल्पिक — कुंडली/विवाह प्रश्न हेतु)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="pq-dob" className="block text-sm text-[#3A4E73] mb-1">
                        जन्म तिथि
                      </label>
                      <input
                        id="pq-dob"
                        type="date"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/70 text-sm font-mono tabular-nums text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                      />
                    </div>
                    <div>
                      <label htmlFor="pq-tob" className="block text-sm text-[#3A4E73] mb-1">
                        जन्म समय
                      </label>
                      <input
                        id="pq-tob"
                        type="time"
                        value={birthTime}
                        onChange={(e) => setBirthTime(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/70 text-sm font-mono tabular-nums text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                      />
                    </div>
                    <div>
                      <label htmlFor="pq-pob" className="block text-sm text-[#3A4E73] mb-1">
                        जन्म स्थान
                      </label>
                      <input
                        id="pq-pob"
                        type="text"
                        value={birthPlace}
                        onChange={(e) => setBirthPlace(e.target.value)}
                        placeholder="शहर / ग्राम"
                        className="w-full h-11 px-3 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/70 text-sm text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                      />
                    </div>
                  </div>
                </div>

                {/* Query Textarea */}
                <div>
                  <label
                    htmlFor="pq-query"
                    className="block text-base font-medium text-[#0B1F44] mb-1.5"
                  >
                    आपका प्रश्न या पूजा का विवरण *
                  </label>
                  <textarea
                    id="pq-query"
                    rows={4}
                    required
                    value={queryText}
                    onChange={(e) => setQueryText(e.target.value)}
                    placeholder="अपना प्रश्न, पूजा की संभावित तिथि या स्थान विस्तार से लिखें..."
                    className="w-full p-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-sm text-[#9B1C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3.5 py-2.5"
                  >
                    {formError}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-base text-[#3A4E73]">
                    चयनित सेवा शुल्क:{' '}
                    <strong className="text-xl text-[#0F52BA] font-mono tabular-nums">
                      ₹{selectedService.price.toLocaleString('en-IN')}
                    </strong>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/45 text-base font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#FFD700]" />
                    {paymentStatus === 'paid_qr'
                      ? `₹${selectedService.price.toLocaleString('en-IN')} भुगतान पुष्टि व प्रश्न भेजें`
                      : `प्रश्न दर्ज करें (₹${selectedService.price.toLocaleString('en-IN')})`}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      <PaymentGatewayModal
        isOpen={paymentModalOpen}
        payload={paymentPayload}
        onClose={() => setPaymentModalOpen(false)}
        onSuccess={handleGatewaySuccess}
      />
    </div>
  );
};
