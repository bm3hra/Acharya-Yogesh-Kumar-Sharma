import React, {useEffect, useState} from 'react';
import {
  Phone,
  MapPin,
  Clock,
  ArrowRight,
  Menu,
  X,
  MessageCircle,
  ExternalLink,
  HeartHandshake,
  Home,
  Flame,
  BookOpen,
  Compass,
  Sparkles,
  Sun,
  ScrollText,
  QrCode,
  Gem,
  Landmark,
  Flower2,
} from 'lucide-react';
import {
  AUSPICIOUS_OCCASIONS,
  AstrologyService,
  OFFICE_INFO,
  SERVICES,
} from './data/siteData';
import {KundliGenerator} from './components/KundliGenerator';
import {
  ConsultationBooking,
  PrefillBookingData,
} from './components/ConsultationBooking';
import {TestimonialsSection} from './components/TestimonialsSection';
import {LiveChatSupport} from './components/LiveChatSupport';
import {OfficeLocationMap} from './components/OfficeLocationMap';
import {PhotosGallery} from './components/PhotosGallery';
import {PaymentAndQueryPage} from './components/PaymentAndQueryPage';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackTitle: string;
}

const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  eager = false,
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFFACD] to-[#F0E68C] text-[#0B1F44] p-6 text-center ${className}`}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 text-[#0F52BA] mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="6" y="6" width="52" height="52" stroke="#0F52BA" />
          <polygon points="32,6 58,32 32,58 6,32" stroke="#DAA520" />
          <line x1="6" y1="6" x2="58" y2="58" stroke="#0F52BA" />
          <line x1="58" y1="6" x2="6" y2="58" stroke="#0F52BA" />
        </svg>
        <span className="font-display text-base text-[#0B1F44]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

const VedicOrnamentDivider: React.FC<{align?: 'left' | 'center'}> = ({align = 'left'}) => (
  <div
    aria-hidden="true"
    className={`flex items-center gap-2 mt-3 ${align === 'center' ? 'justify-center' : 'justify-start'}`}
  >
    <span className="h-[2px] w-10 bg-[#0F52BA] rounded-full" />
    <svg viewBox="0 0 24 24" className="w-4 h-4 text-[#DAA520] shrink-0" fill="currentColor">
      <polygon points="12,2 16,12 12,22 8,12" />
      <polygon points="2,12 12,8 22,12 12,16" opacity="0.65" />
    </svg>
    <span className="h-[2px] w-16 bg-gradient-to-r from-[#DAA520] via-[#FFD700] to-transparent rounded-full" />
  </div>
);

function renderServiceIcon(iconKey: AstrologyService['iconKey']) {
  const iconClass = 'w-5 h-5 text-[#0F52BA]';
  switch (iconKey) {
    case 'kundli':
      return <ScrollText className={iconClass} />;
    case 'tika':
      return <Gem className={iconClass} />;
    case 'vivah':
      return <HeartHandshake className={iconClass} />;
    case 'grih':
      return <Home className={iconClass} />;
    case 'neev':
      return <Landmark className={iconClass} />;
    case 'shanti':
      return <Sun className={iconClass} />;
    case 'katha':
      return <BookOpen className={iconClass} />;
    case 'rudra':
      return <Flame className={iconClass} />;
    case 'vastu':
      return <Compass className={iconClass} />;
    case 'durga':
      return <Flower2 className={iconClass} />;
    case 'puja':
    default:
      return <Sparkles className={iconClass} />;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'payment-query'>(() =>
    window.location.hash.startsWith('#/payment-query') ? 'payment-query' : 'home',
  );
  const [paymentPageServiceId, setPaymentPageServiceId] = useState<string>(SERVICES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<PrefillBookingData | null>(null);

  // Set dynamic canonical URL for SEO
  useEffect(() => {
    const canonicalHref = window.location.origin + window.location.pathname;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalHref;
  }, []);

  // Keep page route synchronized with URL hash for browser back/forward support
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash.startsWith('#/payment-query')) {
        setActivePage('payment-query');
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openPaymentQueryPage = (serviceId?: string) => {
    setMobileMenuOpen(false);
    if (serviceId) {
      setPaymentPageServiceId(serviceId);
    }
    setActivePage('payment-query');
    if (window.location.hash !== '#/payment-query') {
      window.history.pushState(null, '', '#/payment-query');
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const scrollToSection = (sectionId?: string) => {
    setMobileMenuOpen(false);
    const wasSubpage = activePage !== 'home';
    if (wasSubpage) {
      setActivePage('home');
      window.history.pushState(null, '', sectionId ? `#${sectionId}` : '#top');
    }
    if (!sectionId || sectionId === 'top') {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    const doScroll = () => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({behavior: 'smooth'});
      }
    };
    if (wasSubpage) {
      window.setTimeout(doScroll, 60);
    } else {
      doScroll();
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setBookingPrefill({serviceId});
    scrollToSection('booking');
  };

  const handleBookFromKundli = (details: {
    name: string;
    birthDate: string;
    birthTime: string;
    birthPlace: string;
  }) => {
    setBookingPrefill({
      serviceId: 'sabhi-puja-paath',
      ...details,
    });
    scrollToSection('booking');
  };

  const mapsQueryUrl = OFFICE_INFO.googleMapsUrl;

  return (
    <div className="min-h-screen bg-[#FFFEF4] text-[#0B1F44] flex flex-col">
      {/* Strict 3-Zone Top Navigation Bar with Sapphire-Gold Accent Line */}
      <header className="sticky top-0 z-30 bg-[#FFFEF4]/95 backdrop-blur-sm border-b-2 border-[#DAA520]/70 no-print">
        <div
          aria-hidden="true"
          className="h-1 w-full bg-gradient-to-r from-[#0F52BA] via-[#FFD700] to-[#0F52BA]"
        />
        <div className="max-w-[1260px] h-16 sm:h-[68px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => scrollToSection('top')}
            className="font-display text-xl sm:text-2xl text-[#0F52BA] tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            {OFFICE_INFO.brandName}
          </button>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="मुख्य नेविगेशन"
            className="hidden lg:flex items-center gap-6 text-base font-medium text-[#3A4E73]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="hover:text-[#0F52BA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              सेवाएँ
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('photos')}
              className="hover:text-[#0F52BA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              फ़ोटो गैलरी
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('kundli')}
              className="hover:text-[#0F52BA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              कुंडली निर्माण
            </button>
            <button
              type="button"
              onClick={() => openPaymentQueryPage()}
              className={`inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'payment-query'
                  ? 'text-[#0F52BA] font-semibold underline underline-offset-8 decoration-[#DAA520] decoration-2'
                  : 'hover:text-[#0F52BA]'
              }`}
            >
              <QrCode className="w-4 h-4 text-[#DAA520]" />
              भुगतान व प्रश्न
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hover:text-[#0F52BA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              संपर्क
            </button>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('booking')}
              className="hidden sm:inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/45 text-sm sm:text-base font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              परामर्श बुक करें
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'मेनू बंद करें' : 'मेनू खोलें'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-11 h-11 rounded-lg border border-[#DAA520] bg-[#FFFACD] flex items-center justify-center text-[#0F52BA] hover:bg-[#F0E68C] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="मोबाइल नेविगेशन"
            className="lg:hidden bg-[#FFFEF4] border-b-2 border-[#DAA520] px-4 sm:px-6 py-4 space-y-1 shadow-lg max-h-[calc(100vh-4.5rem)] overflow-y-auto"
          >
            {[
              {id: 'services', label: 'प्रमुख ज्योतिष एवं पूजा सेवाएँ'},
              {id: 'photos', label: 'फ़ोटो एवं सम्मान गैलरी'},
              {id: 'kundli', label: 'निःशुल्क कुंडली निर्माण'},
              {id: 'booking', label: 'ऑनलाइन परामर्श एवं पूजा बुकिंग'},
              {id: 'testimonials', label: 'यजमान अनुभव'},
              {id: 'contact', label: 'कार्यालय पता एवं मानचित्र'},
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left px-3.5 py-3 rounded-lg text-base font-medium text-[#0B1F44] hover:bg-[#FFFACD] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => openPaymentQueryPage()}
              className={`w-full text-left px-3.5 py-3 rounded-lg text-base font-semibold flex items-center gap-2 border transition-colors cursor-pointer ${
                activePage === 'payment-query'
                  ? 'bg-[#0F52BA] text-white border-[#0F52BA]'
                  : 'bg-[#FFFACD] text-[#8A650B] border-[#DAA520] hover:bg-[#F0E68C]'
              }`}
            >
              <QrCode className="w-4 h-4 shrink-0" />
              QR भुगतान एवं प्रश्न पेज (अलग पृष्ठ)
            </button>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('booking')}
                className="w-full py-3.5 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/45 text-base font-medium cursor-pointer"
              >
                परामर्श बुक करें
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {activePage === 'payment-query' ? (
          <PaymentAndQueryPage
            initialServiceId={paymentPageServiceId}
            onBackHome={() => scrollToSection('top')}
          />
        ) : (
          <>
            {/* HERO SECTION */}
            <section className="relative pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-14 lg:pb-20 bg-gradient-to-b from-[#FFFACD]/75 via-[#FFFEF4] to-[#FFFEF4]">
              <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Left Narrative Column */}
                  <div className="lg:col-span-7 flex flex-col justify-center py-1 lg:py-2">
                    <p className="text-base font-semibold text-[#8A650B] mb-2">
                      {OFFICE_INFO.invocation} · {OFFICE_INFO.motto}
                    </p>

                    <h1 className="font-display text-[clamp(2.25rem,4.8vw,3.75rem)] leading-[1.16] text-[#0B1F44] [text-wrap:balance]">
                      {OFFICE_INFO.acharyaName}
                    </h1>

                    <VedicOrnamentDivider />

                    <p className="mt-3 text-lg sm:text-xl font-semibold text-[#0F52BA]">
                      ज्योतिष · पूजा · धार्मिक अनुष्ठान ({OFFICE_INFO.subMotto})
                    </p>

                    <p className="mt-4 text-base sm:text-lg text-[#3A4E73] leading-relaxed max-w-2xl">
                      ग्राम बस्सी नागा, कालवाड़, तहसील जोबनेर, जिला जयपुर (राजस्थान) से आपके सभी
                      धार्मिक एवं मांगलिक कार्यों — कुंडली मिलान, विवाह संस्कार, गृह प्रवेश, नवग्रह
                      शांति पाठ, श्री सत्यनारायण कथा, रुद्राभिषेक एवं वास्तु दोष निवारण हेतु शुद्ध
                      वैदिक परंपरा के अनुसार विश्वसनीय सेवाएँ।
                    </p>

                    <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
                      <button
                        type="button"
                        onClick={() => scrollToSection('booking')}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/50 text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        परामर्श एवं पूजा बुक करें
                        <ArrowRight className="w-4 h-4 text-[#FFD700]" />
                      </button>

                      <button
                        type="button"
                        onClick={() => openPaymentQueryPage()}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border-2 border-[#DAA520] bg-[#FFFACD] hover:bg-[#F0E68C] text-[#0B1F44] text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <QrCode className="w-4 h-4 text-[#0F52BA]" />
                        QR भुगतान व प्रश्न पेज
                      </button>

                      <button
                        type="button"
                        onClick={() => scrollToSection('kundli')}
                        className="inline-flex items-center justify-center gap-1.5 py-2 text-base font-semibold text-[#0F52BA] hover:text-[#0B1F44] underline underline-offset-4 decoration-[#DAA520] hover:decoration-[#0F52BA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        निःशुल्क जन्म कुंडली देखें
                      </button>
                    </div>

                    {/* Direct Trust / Contact Metadata Line */}
                    <div className="mt-7 pt-6 border-t border-[#F0E68C] flex flex-wrap items-center gap-x-4 gap-y-2.5 text-base text-[#3A4E73]">
                      <a
                        href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0B1F44] hover:text-[#0F52BA] font-mono tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#DAA520]" />
                        {OFFICE_INFO.phoneDisplay}
                      </a>
                      <span aria-hidden="true" className="text-[#DAA520]">
                        ·
                      </span>
                      <a
                        href={OFFICE_INFO.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#15803D] hover:underline"
                      >
                        <MessageCircle className="w-4 h-4" />
                        व्हाट्सएप संपर्क
                      </a>
                      <span aria-hidden="true" className="text-[#DAA520] hidden sm:inline">
                        ·
                      </span>
                      <span className="w-full sm:w-auto text-sm sm:text-base">
                        ग्राम बस्सी नागा, कालवाड़, तहसील जोबनेर, जयपुर (303706)
                      </span>
                    </div>
                  </div>

                  {/* Right Compact Framed Portrait Card — Full Photo Visible Above Caption */}
                  <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <figure className="w-full max-w-[300px] sm:max-w-[340px] rounded-xl overflow-hidden border-2 border-[#DAA520] bg-[#FFFACD] shadow-sm">
                      <div className="w-full bg-[#FFFACD] overflow-hidden">
                        <ResilientImage
                          src={OFFICE_INFO.panditPortrait}
                          alt="पंडित योगेश गर्ग शास्त्री जी — श्रीमद्भगवद्गीता एवं पारंपरिक वैदिक वेशभूषा में"
                          fallbackTitle={OFFICE_INFO.acharyaName}
                          eager
                          className="w-full h-auto block object-contain"
                        />
                      </div>
                      <figcaption className="bg-[#093275] px-4 py-3 border-t-2 border-[#FFD700]">
                        <p className="text-xs sm:text-[13px] text-[#FFD700] leading-snug">
                          {OFFICE_INFO.legalName} · अंतर्राष्ट्रीय ज्योतिष सम्मेलन सम्मानित
                        </p>
                        <p className="font-display text-sm sm:text-base text-[#FFFACD] mt-1 leading-snug">
                          शुभ कार्य · शुभ मुहूर्त · सफल जीवन — कर्म ही पूजा है
                        </p>
                      </figcaption>
                    </figure>
                  </div>
                </div>

                {/* Full-Width 4-Column Verifiable Facts Strip */}
                <div className="mt-10 pt-8 border-t border-[#DAA520]/50 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                  <div>
                    <p className="font-display text-2xl sm:text-3xl text-[#0F52BA] tabular-nums">
                      18+ वर्ष
                    </p>
                    <p className="text-sm sm:text-base text-[#3A4E73] mt-1">
                      वैदिक ज्योतिष, कर्मकांड एवं वास्तु परंपरा अनुभव
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl text-[#0B1F44] tabular-nums">
                      {SERVICES.length} प्रमुख सेवाएँ
                    </p>
                    <p className="text-sm sm:text-base text-[#3A4E73] mt-1">
                      कुंडली मिलान, लग्न टीका, गृह प्रवेश, नींव मुहूर्त, दुर्गा अनुष्ठान व रुद्राभिषेक
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl text-[#0B1F44]">
                      शुद्ध वैदिक विधि
                    </p>
                    <p className="text-sm sm:text-base text-[#3A4E73] mt-1">
                      शास्त्रोक्त मंत्रोच्चार एवं पारंपरिक पूजा-पाठ
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl sm:text-3xl text-[#0B1F44]">
                      प्रत्यक्ष व ऑनलाइन
                    </p>
                    <p className="text-sm sm:text-base text-[#3A4E73] mt-1">
                      बस्सी नागा (कालवाड़) कार्यालय, गृह अनुष्ठान एवं फ़ोन परामर्श
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 8 SPECIALIZED VEDIC SERVICES (MATCHING POSTER & PHOTOS) */}
            <section
              id="services"
              aria-labelledby="services-heading"
              className="py-16 sm:py-20 lg:py-24 bg-[#FFFACD]/70 border-t-2 border-[#F0E68C]"
            >
              <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
                  <div className="max-w-2xl">
                    <p className="text-base font-semibold text-[#8A650B] mb-2">
                      ज्योतिष · पूजा · धार्मिक अनुष्ठान · पारदर्शी दक्षिणा
                    </p>
                    <h2
                      id="services-heading"
                      className="font-display text-3xl sm:text-4xl text-[#0B1F44] leading-tight [text-wrap:balance]"
                    >
                      हमारी {SERVICES.length} प्रमुख वैदिक एवं धार्मिक सेवाएँ
                    </h2>
                    <VedicOrnamentDivider />
                  </div>
                  <p className="text-base text-[#3A4E73] max-w-md">
                    आपके सभी धार्मिक एवं मांगलिक कार्यों के लिए वैदिक परंपरा के अनुसार शुद्ध पूजा-पाठ,
                    हवन एवं ज्योतिष परामर्श।
                  </p>
                </div>

                {/* 8 Services Grid with Distinct Icons, Real QR Code & Paid Amount Booking Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
                  {SERVICES.map((svc) => (
                    <article
                      key={svc.id}
                      className="bg-white border border-[#DAA520]/65 rounded-xl p-5 sm:p-6 flex flex-col justify-between hover:border-[#0F52BA] transition-colors"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-4">
                          <div
                            aria-hidden="true"
                            className="w-11 h-11 rounded-lg bg-[#FFFACD] border border-[#DAA520] flex items-center justify-center shrink-0"
                          >
                            {renderServiceIcon(svc.iconKey)}
                          </div>
                          <span className="font-mono text-lg font-bold text-[#0F52BA] tabular-nums">
                            ₹{svc.price.toLocaleString('en-IN')}
                          </span>
                        </div>

                        <p className="text-sm font-semibold text-[#8A650B] mb-1">
                          {svc.number} {svc.duration}
                        </p>
                        <h3 className="font-display text-xl sm:text-[1.35rem] text-[#0B1F44] leading-snug">
                          {svc.title}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-base text-[#3A4E73] leading-relaxed">
                          {svc.description}
                        </p>

                        <ul className="mt-4 pt-3.5 border-t border-[#F0E68C] space-y-2 text-sm text-[#3A4E73]">
                          {svc.highlights.map((h) => (
                            <li key={h} className="leading-snug">
                              • {h}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Direct PhonePe UPI QR Code + Paid Amount Booking Actions */}
                      <div className="mt-5 pt-4 border-t border-[#F0E68C] space-y-3">
                        <button
                          type="button"
                          onClick={() => openPaymentQueryPage(svc.id)}
                          className="w-full p-2.5 rounded-lg bg-[#FFFACD] hover:bg-[#F0E68C] border border-[#DAA520] flex items-center gap-3 text-left transition-colors cursor-pointer"
                        >
                          <div className="w-14 h-14 rounded-md bg-white border border-[#DAA520]/70 p-0.5 shrink-0 flex items-center justify-center overflow-hidden">
                            <img
                              src={OFFICE_INFO.qrImage}
                              alt={`${svc.title} हेतु PhonePe UPI QR कोड`}
                              loading="lazy"
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-[#0B1F44] leading-snug">
                              QR स्कैन / भुगतान — ₹{svc.price.toLocaleString('en-IN')}
                            </p>
                            <p className="text-[11px] font-mono text-[#3A4E73] truncate mt-0.5">
                              {OFFICE_INFO.upiId}
                            </p>
                            <p className="text-[11px] font-semibold text-[#0F52BA] mt-0.5">
                              बड़ा QR देखें व प्रश्न पूछें →
                            </p>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectServiceForBooking(svc.id)}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/40 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                        >
                          बुक करें — ₹{svc.price.toLocaleString('en-IN')}
                          <ArrowRight className="w-4 h-4 text-[#FFD700]" />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Auspicious Occasions Guidance Strip */}
                <div className="mt-10 bg-white border-2 border-[#DAA520]/70 rounded-xl p-5 sm:p-8">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#F0E68C]">
                    <div>
                      <p className="text-sm font-semibold text-[#8A650B]">
                        शुभ कार्य · शुभ मुहूर्त · सफल जीवन
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#0B1F44] mt-0.5">
                        आपके हर शुभ अवसर पर धार्मिक मार्गदर्शन
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToSection('booking')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/45 text-sm sm:text-base font-semibold transition-colors whitespace-nowrap w-full md:w-auto cursor-pointer"
                    >
                      शुभ मुहूर्त व पूजा समय लें
                      <ArrowRight className="w-4 h-4 text-[#FFD700]" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
                    {AUSPICIOUS_OCCASIONS.map((item, idx) => (
                      <div key={item.title} className="space-y-1.5">
                        <p className="text-sm font-mono font-semibold text-[#8A650B]">
                          0{idx + 1}.
                        </p>
                        <p className="font-semibold text-base text-[#0F52BA]">{item.title}</p>
                        <p className="text-sm text-[#3A4E73] leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* PHOTOS & AWARDS GALLERY SECTION */}
            <PhotosGallery />

            {/* INTERACTIVE VEDIC KUNDLI GENERATOR */}
            <KundliGenerator onBookWithDetails={handleBookFromKundli} />

            {/* CONSULTATION BOOKING & SECURE PAYMENT */}
            <ConsultationBooking
              prefill={bookingPrefill}
              onOpenPaymentPage={openPaymentQueryPage}
            />

            {/* CUSTOMER TESTIMONIALS */}
            <TestimonialsSection />

            {/* OFFICE LOCATION & DIRECT CONTACT */}
            <section
              id="contact"
              aria-labelledby="contact-heading"
              className="py-16 sm:py-20 bg-[#FFFEF4]"
            >
              <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-6 space-y-6">
                    <div>
                      <p className="text-base font-semibold text-[#8A650B] mb-2">
                        प्रत्यक्ष भेंट एवं दूरभाष संपर्क
                      </p>
                      <h2
                        id="contact-heading"
                        className="font-display text-3xl sm:text-4xl text-[#0B1F44] leading-tight [text-wrap:balance]"
                      >
                        ज्योतिष कार्यालय — बस्सी नागा, कालवाड़, जोबनेर
                      </h2>
                      <VedicOrnamentDivider />
                      <p className="mt-3 text-base sm:text-lg text-[#3A4E73] leading-relaxed">
                        प्रत्यक्ष परामर्श अथवा गृह अनुष्ठान बुकिंग के लिए कृपया फ़ोन अथवा ऑनलाइन
                        बुकिंग द्वारा पूर्व समय अवश्य सुनिश्चित कर लें।
                      </p>
                    </div>

                    <div className="space-y-4 pt-2">
                      <div className="flex items-start gap-3.5">
                        <MapPin className="w-5 h-5 text-[#0F52BA] shrink-0 mt-1" />
                        <div>
                          <p className="text-base font-semibold text-[#0B1F44]">
                            {OFFICE_INFO.fullTitle} ({OFFICE_INFO.legalName})
                          </p>
                          <p className="text-base text-[#3A4E73] mt-0.5 leading-relaxed">
                            {OFFICE_INFO.addressLine1}
                            <br />
                            {OFFICE_INFO.addressLine2}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <Phone className="w-5 h-5 text-[#0F52BA] shrink-0 mt-1" />
                        <div>
                          <p className="text-base font-semibold text-[#0B1F44]">
                            मोबाइल एवं व्हाट्सएप नंबर
                          </p>
                          <a
                            href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                            className="text-xl font-mono font-bold text-[#0F52BA] hover:underline tabular-nums mt-0.5 inline-block"
                          >
                            {OFFICE_INFO.phoneIntl}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <Clock className="w-5 h-5 text-[#DAA520] shrink-0 mt-1" />
                        <div>
                          <p className="text-base font-semibold text-[#0B1F44]">कार्यालय समय</p>
                          <p className="text-base text-[#3A4E73] mt-0.5">{OFFICE_INFO.timings}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
                      <a
                        href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white border border-[#FFD700]/45 text-base font-medium transition-colors whitespace-nowrap"
                      >
                        <Phone className="w-4 h-4 text-[#FFD700]" />
                        कॉल करें: {OFFICE_INFO.phoneDisplay}
                      </a>
                      <a
                        href={OFFICE_INFO.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#DAA520] bg-[#FFFACD] hover:bg-[#F0E68C] text-[#0B1F44] text-base font-medium transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 text-[#15803D]" />
                        व्हाट्सएप संदेश भेजें
                      </a>
                      <a
                        href={mapsQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg text-base font-semibold text-[#0F52BA] hover:text-[#0B3D8F] transition-colors whitespace-nowrap"
                      >
                        मानचित्र दिशा देखें
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="bg-[#FFFACD]/75 border-2 border-[#DAA520]/70 rounded-xl p-5 sm:p-8 space-y-5">
                      <h3 className="font-display text-2xl sm:text-3xl text-[#0B1F44]">
                        अक्सर पूछे जाने वाले प्रश्न (FAQ)
                      </h3>
                      <div className="divide-y divide-[#DAA520]/40 text-base">
                        <div className="py-4 first:pt-0">
                          <p className="font-semibold text-[#0B1F44]">
                            क्या गृह प्रवेश, सत्यनारायण कथा व रुद्राभिषेक घर पर संपन्न कराए जाते हैं?
                          </p>
                          <p className="text-[#3A4E73] mt-1.5 text-sm sm:text-base leading-relaxed">
                            जी हाँ, बस्सी नागा, कालवाड़, जोबनेर, जयपुर एवं आसपास के क्षेत्रों में
                            यजमान के निवास या प्रतिष्ठान पर संपूर्ण वैदिक विधि व सामग्री सूची सहित सभी
                            पूजा-पाठ एवं संस्कार संपन्न कराए जाते हैं।
                          </p>
                        </div>
                        <div className="py-4">
                          <p className="font-semibold text-[#0B1F44]">
                            क्या जयपुर से बाहर रहने वाले यजमान ऑनलाइन परामर्श ले सकते हैं?
                          </p>
                          <p className="text-[#3A4E73] mt-1.5 text-sm sm:text-base leading-relaxed">
                            अवश्य। देश-विदेश के यजमान ऑनलाइन शुल्क जमा करके फ़ोन अथवा व्हाट्सएप वीडियो
                            कॉल पर कुंडली मिलान, जन्म कुंडली एवं वास्तु परामर्श प्राप्त करते हैं।
                          </p>
                        </div>
                        <div className="py-4 last:pb-0">
                          <p className="font-semibold text-[#0B1F44]">
                            क्या जन्म विवरण और पारिवारिक प्रश्न गोपनीय रखे जाते हैं?
                          </p>
                          <p className="text-[#3A4E73] mt-1.5 text-sm sm:text-base leading-relaxed">
                            यजमान की निजता हमारी परंपरा का मूल धर्म है। आपका संपूर्ण विवरण केवल पंडित
                            जी के पास पूर्णतः गोपनीय रहता है।
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Office Location Map */}
                <div className="mt-10 sm:mt-12">
                  <OfficeLocationMap />
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* QUIET FOOTER IN SAPPHIRE & GOLD WITH MEHRA FOUNDATION HYPERLINK */}
      <footer className="bg-[#093275] text-[#F0E68C] border-t-4 border-[#DAA520] py-12 no-print">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#DAA520]/35">
            <div className="md:col-span-5">
              <p className="text-sm text-[#FFD700] mb-1">{OFFICE_INFO.invocation}</p>
              <p className="font-display text-2xl sm:text-3xl text-white">
                {OFFICE_INFO.acharyaName}
              </p>
              <p className="text-sm text-[#FFD700] mt-1">
                {OFFICE_INFO.motto} · {OFFICE_INFO.brandName} ({OFFICE_INFO.legalName})
              </p>
              <p className="text-sm text-[#FFFACD]/90 mt-3 leading-relaxed max-w-md">
                {OFFICE_INFO.fullAddress}
                <br />
                मोबाइल: <span className="font-mono tabular-nums text-[#FFD700]">{OFFICE_INFO.phoneIntl}</span>
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-base font-semibold text-white mb-3">त्वरित लिंक</p>
              <ul className="space-y-2.5 text-sm text-[#FFFACD]/90">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('services')}
                    className="hover:text-[#FFD700] transition-colors cursor-pointer"
                  >
                    प्रमुख {SERVICES.length} वैदिक एवं पूजा सेवाएँ
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openPaymentQueryPage()}
                    className="text-[#FFD700] hover:text-white font-medium transition-colors cursor-pointer"
                  >
                    QR भुगतान एवं प्रश्न पेज
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('photos')}
                    className="hover:text-[#FFD700] transition-colors cursor-pointer"
                  >
                    फ़ोटो एवं सम्मान गैलरी
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('kundli')}
                    className="hover:text-[#FFD700] transition-colors cursor-pointer"
                  >
                    निःशुल्क जन्म कुंडली निर्माण
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('booking')}
                    className="hover:text-[#FFD700] transition-colors cursor-pointer"
                  >
                    ऑनलाइन परामर्श बुकिंग एवं भुगतान
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToSection('testimonials')}
                    className="hover:text-[#FFD700] transition-colors cursor-pointer"
                  >
                    यजमान अनुभव
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-base font-semibold text-white mb-3">परामर्श समय</p>
              <p className="text-sm text-[#FFFACD]/90 leading-relaxed">{OFFICE_INFO.timings}</p>
              <p className="text-sm text-[#FFFACD]/90 mt-2.5">
                UPI आईडी: <span className="font-mono text-[#FFD700]">{OFFICE_INFO.upiId}</span>
              </p>
              <p className="text-sm text-[#FFD700] mt-3 font-medium">
                {OFFICE_INFO.closingBlessing}
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#FFFACD]/90 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()}{' '}
              <a
                href="https://play.google.com/store/apps/dev?id=7882651542675618933"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFD700] hover:text-white underline underline-offset-4 decoration-[#DAA520] font-semibold transition-colors"
              >
                Mehra Foundation
              </a>
              । सर्वाधिकार सुरक्षित।
            </p>
            <p>
              ज्योतिष · पूजा · धार्मिक अनुष्ठान — ग्राम बस्सी नागा, कालवाड़, तहसील जोबनेर, जिला
              जयपुर (राजस्थान)
            </p>
          </div>
        </div>
      </footer>

      {/* Live Office Chat Support Widget */}
      <LiveChatSupport onNavigateToBooking={() => scrollToSection('booking')} />
    </div>
  );
}
