import React, {useEffect, useState} from 'react';
import {
  CheckCircle2,
  Printer,
  MessageCircle,
  ShieldCheck,
  Calendar,
  Clock,
  Phone,
  QrCode,
} from 'lucide-react';
import {
  CONSULTATION_MODES,
  OFFICE_INFO,
  SERVICES,
  TIME_SLOTS,
} from '../data/siteData';
import {
  PaymentGatewayModal,
  PaymentPayload,
  PaymentReceipt,
} from './PaymentGatewayModal';

export interface PrefillBookingData {
  serviceId?: string;
  name?: string;
  birthDate?: string;
  birthTime?: string;
  birthPlace?: string;
}

interface SavedBooking {
  bookingId: string;
  serviceTitle: string;
  amount: number;
  modeLabel: string;
  customerName: string;
  customerPhone: string;
  date: string;
  slot: string;
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  question: string;
  transactionId: string;
  paymentMethod: string;
  paidAt: string;
}

interface ConsultationBookingProps {
  prefill: PrefillBookingData | null;
  onOpenPaymentPage?: (serviceId: string) => void;
}

const STORAGE_KEY = 'jyotish_karyalaya_bookings_v1';

function getTodayIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export const ConsultationBooking: React.FC<ConsultationBookingProps> = ({
  prefill,
  onOpenPaymentPage,
}) => {
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [modeId, setModeId] = useState<(typeof CONSULTATION_MODES)[number]['id']>('office');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(getTodayIso());
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthPlace, setBirthPlace] = useState('');
  const [question, setQuestion] = useState('');

  const [formError, setFormError] = useState('');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [activeReceipt, setActiveReceipt] = useState<SavedBooking | null>(null);
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SavedBooking[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!prefill) return;
    if (prefill.serviceId) setServiceId(prefill.serviceId);
    if (prefill.name) setName(prefill.name);
    if (prefill.birthDate) setBirthDate(prefill.birthDate);
    if (prefill.birthTime) setBirthTime(prefill.birthTime);
    if (prefill.birthPlace) setBirthPlace(prefill.birthPlace);
    setActiveReceipt(null);
  }, [prefill]);

  const selectedService = SERVICES.find((s) => s.id === serviceId) || SERVICES[0];
  const selectedMode =
    CONSULTATION_MODES.find((m) => m.id === modeId) || CONSULTATION_MODES[0];

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setFormError('कृपया यजमान का पूरा नाम दर्ज करें।');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
      setFormError('कृपया 10 अंकों का मान्य भारतीय मोबाइल नंबर दर्ज करें।');
      return;
    }
    if (!date) {
      setFormError('कृपया परामर्श की तिथि चुनें।');
      return;
    }
    setFormError('');
    setPaymentModalOpen(true);
  };

  const paymentPayload: PaymentPayload = {
    serviceTitle: selectedService.title,
    amount: selectedService.price,
    customerName: name.trim(),
    customerPhone: phone.replace(/\D/g, ''),
    date,
    slot,
    modeLabel: selectedMode.shortLabel,
  };

  const handlePaymentSuccess = (receipt: PaymentReceipt) => {
    const newBooking: SavedBooking = {
      bookingId: `JK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      serviceTitle: selectedService.title,
      amount: receipt.amount,
      modeLabel: selectedMode.label,
      customerName: name.trim(),
      customerPhone: phone.replace(/\D/g, ''),
      date,
      slot,
      birthDate,
      birthTime,
      birthPlace,
      question: question.trim(),
      transactionId: receipt.transactionId,
      paymentMethod: receipt.methodLabel,
      paidAt: receipt.paidAt,
    };

    const updated = [newBooking, ...savedBookings].slice(0, 5);
    setSavedBookings(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }

    setPaymentModalOpen(false);
    setActiveReceipt(newBooking);
  };

  const buildWhatsappReceiptLink = (booking: SavedBooking) => {
    const msg = [
      'नमस्कार पंडित योगेश गर्ग शास्त्री जी,',
      'मेरा परामर्श पंजीकरण पूर्ण हो गया है।',
      `पंजीकरण क्रमांक: ${booking.bookingId}`,
      `सेवा: ${booking.serviceTitle}`,
      `माध्यम: ${booking.modeLabel}`,
      `नाम: ${booking.customerName}`,
      `मोबाइल: ${booking.customerPhone}`,
      `तिथि व समय: ${booking.date} (${booking.slot})`,
      booking.birthDate
        ? `जन्म विवरण: ${booking.birthDate} ${booking.birthTime} ${booking.birthPlace}`
        : '',
      `भुगतान शुल्क: ₹${booking.amount} (Txn: ${booking.transactionId})`,
    ]
      .filter(Boolean)
      .join('\n');
    return `${OFFICE_INFO.whatsappLink}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFEF4]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Booking Instructions & Direct Office Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-base font-semibold text-[#8A650B] mb-2">
                ऑनलाइन समय निर्धारण एवं सुरक्षित भुगतान
              </p>
              <h2
                id="booking-heading"
                className="font-display text-3xl sm:text-4xl text-[#0B1F44] leading-tight [text-wrap:balance]"
              >
                पंडित जी से परामर्श एवं पूजा समय निश्चित करें
              </h2>
              <p className="mt-3 text-[#3A4E73] text-base sm:text-lg leading-relaxed">
                व्यक्तिगत कार्यालय भेंट, फ़ोन वार्ता अथवा व्हाट्सएप वीडियो कॉल के माध्यम से
                परामर्श प्राप्त करने हेतु नीचे विवरण भरें और UPI, कार्ड या नेट बैंकिंग द्वारा
                दक्षिणा शुल्क सुरक्षित रूप से जमा करें।
              </p>
            </div>

            {/* Selected Service Summary Box */}
            <div className="bg-white border-2 border-[#DAA520]/75 rounded-xl p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#F0E68C]">
                <div>
                  <p className="text-sm font-semibold text-[#8A650B]">{selectedService.category}</p>
                  <h3 className="font-display text-xl sm:text-2xl text-[#0B1F44] mt-1">
                    {selectedService.title}
                  </h3>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-2xl font-bold text-[#0F52BA] font-mono tabular-nums">
                    ₹{selectedService.price.toLocaleString('en-IN')}
                  </p>
                  <p className="text-sm text-[#3A4E73]">{selectedService.duration}</p>
                </div>
              </div>

              <ul className="space-y-2 text-base text-[#3A4E73]">
                {selectedService.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#DAA520] font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#F0E68C] space-y-2.5 text-sm text-[#3A4E73]">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0F52BA] shrink-0" />
                  100% गोपनीय जन्म विवरण एवं सुरक्षित SSL ऑनलाइन भुगतान
                </p>
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#DAA520] shrink-0" />
                  आवश्यकता होने पर समय परिवर्तन की निःशुल्क सुविधा
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#DAA520] shrink-0" />
                  {OFFICE_INFO.timings}
                </p>
              </div>

              {onOpenPaymentPage && (
                <div className="pt-4 border-t border-[#F0E68C]">
                  <button
                    type="button"
                    onClick={() => onOpenPaymentPage(selectedService.id)}
                    className="w-full p-3 rounded-lg bg-[#FFFACD] hover:bg-[#F0E68C] border border-[#DAA520] flex items-center gap-3 text-left transition-colors cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-md bg-white border border-[#DAA520]/70 p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
                      <img
                        src={OFFICE_INFO.qrImage}
                        alt="PhonePe UPI QR कोड"
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#0B1F44] flex items-center gap-1.5">
                        <QrCode className="w-4 h-4 text-[#0F52BA] shrink-0" />
                        सीधे QR भुगतान व प्रश्न पेज खोलें
                      </p>
                      <p className="text-xs text-[#3A4E73] mt-0.5">
                        ₹{selectedService.price.toLocaleString('en-IN')} स्कैन भुगतान ·{' '}
                        <span className="font-mono">{OFFICE_INFO.upiId}</span>
                      </p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Direct Phone Assistance */}
            <div className="bg-[#FFFACD] border border-[#DAA520] rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-sm text-[#3A4E73]">तत्काल बुकिंग सहायता हेतु संपर्क</p>
                <p className="font-mono text-xl font-semibold text-[#0B1F44] tabular-nums mt-0.5">
                  {OFFICE_INFO.phoneIntl}
                </p>
              </div>
              <a
                href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#093275] hover:bg-[#0F52BA] text-white border border-[#FFD700]/45 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#FFD700]" />
                सीधे कॉल करें
              </a>
            </div>

            {/* Recent Confirmed Bookings */}
            {savedBookings.length > 0 && (
              <div className="bg-white border border-[#DAA520]/65 rounded-xl p-5 no-print">
                <h4 className="font-display text-lg text-[#0B1F44] mb-3">
                  आपकी हालिया पुष्टि की गई बुकिंग
                </h4>
                <div className="divide-y divide-[#F0E68C]">
                  {savedBookings.map((b) => (
                    <div
                      key={b.bookingId}
                      className="py-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#0B1F44] truncate">{b.serviceTitle}</p>
                        <p className="text-[#3A4E73] font-mono tabular-nums text-xs sm:text-sm">
                          {b.bookingId} · {b.date} · ₹{b.amount}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveReceipt(b)}
                        className="text-[#0F52BA] hover:underline font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        रसीद देखें
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Booking Form OR Official Confirmation Receipt */}
          <div className="lg:col-span-7">
            {activeReceipt ? (
              <div className="bg-white border-2 border-[#DAA520] rounded-xl p-5 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[#F0E68C]">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-7 h-7 text-[#15803D] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-[#15803D]">
                        भुगतान सफल · समय सुनिश्चित किया गया
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#0B1F44] mt-0.5">
                        परामर्श पंजीकरण एवं भुगतान रसीद
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-sm text-[#3A4E73] tabular-nums">
                    {activeReceipt.bookingId}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base">
                  <div className="p-4 rounded-lg bg-[#FFFEF4] border border-[#F0E68C]">
                    <p className="text-sm text-[#3A4E73]">यजमान का नाम एवं संपर्क</p>
                    <p className="font-semibold text-[#0B1F44] mt-1">
                      {activeReceipt.customerName}
                    </p>
                    <p className="font-mono text-sm text-[#3A4E73] tabular-nums">
                      +91 {activeReceipt.customerPhone}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FFFEF4] border border-[#F0E68C]">
                    <p className="text-sm text-[#3A4E73]">परामर्श तिथि एवं समय</p>
                    <p className="font-semibold text-[#0B1F44] mt-1 font-mono tabular-nums">
                      {activeReceipt.date}
                    </p>
                    <p className="text-sm text-[#3A4E73]">{activeReceipt.slot}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FFFEF4] border border-[#F0E68C]">
                    <p className="text-sm text-[#3A4E73]">चयनित सेवा एवं माध्यम</p>
                    <p className="font-semibold text-[#0B1F44] mt-1">
                      {activeReceipt.serviceTitle}
                    </p>
                    <p className="text-sm text-[#3A4E73]">{activeReceipt.modeLabel}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#FFFACD] border border-[#DAA520]">
                    <p className="text-sm text-[#3A4E73]">भुगतान विवरण</p>
                    <p className="font-bold text-[#0F52BA] mt-1 font-mono tabular-nums">
                      ₹{activeReceipt.amount.toLocaleString('en-IN')} · भुगतान पूर्ण
                    </p>
                    <p className="text-sm text-[#3A4E73] font-mono tabular-nums break-all">
                      {activeReceipt.transactionId} · {activeReceipt.paymentMethod}
                    </p>
                  </div>
                </div>

                <div className="text-sm sm:text-base text-[#3A4E73] bg-[#FFFACD]/75 border border-[#F0E68C] rounded-lg p-4 leading-relaxed">
                  <strong className="text-[#0B1F44]">कार्यालय पता:</strong> {OFFICE_INFO.fullTitle},{' '}
                  {OFFICE_INFO.fullAddress}। परामर्श के समय यह पंजीकरण क्रमांक प्रस्तुत करें अथवा
                  नीचे दिए गए बटन से पंडित जी को व्हाट्सएप पर सूचित करें।
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2 no-print">
                  <a
                    href={buildWhatsappReceiptLink(activeReceipt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-base font-medium transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    व्हाट्सएप पर विवरण भेजें
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#DAA520] bg-[#FFFACD] hover:bg-[#F0E68C] text-[#0B1F44] text-base font-medium transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#0F52BA]" />
                    रसीद प्रिंट करें
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveReceipt(null)}
                    className="sm:ml-auto py-2 text-sm text-[#0F52BA] hover:underline font-semibold cursor-pointer"
                  >
                    नई बुकिंग करें
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleProceedToPayment}
                noValidate
                className="bg-white border-2 border-[#DAA520]/75 rounded-xl p-5 sm:p-8 space-y-5"
              >
                <div className="pb-4 border-b border-[#F0E68C]">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#0B1F44]">
                    परामर्श पंजीकरण प्रपत्र
                  </h3>
                  <p className="text-sm text-[#3A4E73] mt-1">
                    तारांकित (*) क्षेत्र आवश्यक हैं। जन्म विवरण देने से पंडित जी पूर्व में ही कुंडली
                    अध्ययन कर सकेंगे।
                  </p>
                </div>

                {/* Service Selection */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-base font-medium text-[#0B1F44] mb-1.5"
                  >
                    सेवा का चयन करें *
                  </label>
                  <select
                    id="booking-service"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.title} — ₹{svc.price} ({svc.duration})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Consultation Mode */}
                <div>
                  <span className="block text-base font-medium text-[#0B1F44] mb-2">
                    परामर्श का माध्यम *
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {CONSULTATION_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setModeId(m.id)}
                        className={`text-left p-3.5 rounded-lg border transition-colors cursor-pointer ${
                          modeId === m.id
                            ? 'bg-[#FFFACD] border-[#0F52BA] text-[#0F52BA] ring-1 ring-[#0F52BA]'
                            : 'bg-[#FFFEF4] border-[#F0E68C] text-[#0B1F44] hover:border-[#DAA520]'
                        }`}
                      >
                        <p className="text-sm font-semibold">{m.shortLabel}</p>
                        <p className="text-xs sm:text-sm text-[#3A4E73] mt-0.5 leading-snug">
                          {m.detail}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-base font-medium text-[#0B1F44] mb-1.5"
                    >
                      यजमान का पूरा नाम *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="अपना शुभ नाम लिखें"
                      className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-base font-medium text-[#0B1F44] mb-1.5"
                    >
                      मोबाइल / व्हाट्सएप नंबर *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="10 अंकों का मोबाइल नंबर"
                      className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base font-mono tabular-nums text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                </div>

                {/* Preferred Date & Time Slot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-base font-medium text-[#0B1F44] mb-1.5"
                    >
                      परामर्श की तिथि *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayIso()}
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base font-mono tabular-nums text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-slot"
                      className="block text-base font-medium text-[#0B1F44] mb-1.5"
                    >
                      सुविधाजनक समय *
                    </label>
                    <select
                      id="booking-slot"
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="w-full h-12 px-3.5 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-base text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                    >
                      {TIME_SLOTS.map((ts) => (
                        <option key={ts} value={ts}>
                          {ts}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Birth Details */}
                <div className="pt-3 border-t border-[#F0E68C]">
                  <p className="text-sm font-medium text-[#3A4E73] mb-3">
                    कुंडली हेतु जन्म विवरण (वैकल्पिक — यदि ज्ञात हो)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="booking-dob" className="block text-sm text-[#3A4E73] mb-1">
                        जन्म तिथि
                      </label>
                      <input
                        id="booking-dob"
                        type="date"
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/70 text-sm font-mono tabular-nums text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-tob" className="block text-sm text-[#3A4E73] mb-1">
                        जन्म समय
                      </label>
                      <input
                        id="booking-tob"
                        type="time"
                        value={birthTime}
                        onChange={(e) => setBirthTime(e.target.value)}
                        className="w-full h-11 px-3 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/70 text-sm font-mono tabular-nums text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-pob" className="block text-sm text-[#3A4E73] mb-1">
                        जन्म स्थान
                      </label>
                      <input
                        id="booking-pob"
                        type="text"
                        value={birthPlace}
                        onChange={(e) => setBirthPlace(e.target.value)}
                        placeholder="शहर / ग्राम"
                        className="w-full h-11 px-3 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/70 text-sm text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
                      />
                    </div>
                  </div>
                </div>

                {/* Main Question */}
                <div>
                  <label
                    htmlFor="booking-question"
                    className="block text-base font-medium text-[#0B1F44] mb-1.5"
                  >
                    प्रमुख प्रश्न या विषय (संक्षेप में)
                  </label>
                  <textarea
                    id="booking-question"
                    rows={3}
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="उदा. विवाह समय, नौकरी परिवर्तन, व्यापारिक बाधा या नए घर का वास्तु परीक्षण..."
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
                    कुल परामर्श दक्षिणा:{' '}
                    <strong className="text-xl text-[#0F52BA] font-mono tabular-nums">
                      ₹{selectedService.price.toLocaleString('en-IN')}
                    </strong>
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/45 text-base font-semibold transition-colors whitespace-nowrap cursor-pointer"
                  >
                    ₹{selectedService.price.toLocaleString('en-IN')} भुगतान व बुकिंग करें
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
        onSuccess={handlePaymentSuccess}
      />
    </section>
  );
};
