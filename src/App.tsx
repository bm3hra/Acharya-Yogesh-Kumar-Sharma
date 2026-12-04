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
} from 'lucide-react';
import {OFFICE_INFO, SERVICES} from './data/siteData';
import {KundliGenerator} from './components/KundliGenerator';
import {
  ConsultationBooking,
  PrefillBookingData,
} from './components/ConsultationBooking';
import {TestimonialsSection} from './components/TestimonialsSection';
import {LiveChatSupport} from './components/LiveChatSupport';
import {OfficeLocationMap} from './components/OfficeLocationMap';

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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF2FB] to-[#DCE3F2] text-[#4A5578] p-6 text-center ${className}`}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-12 h-12 text-[#1D44B8]/70 mb-3"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="6" y="6" width="52" height="52" />
          <polygon points="32,6 58,32 32,58 6,32" />
          <line x1="6" y1="6" x2="58" y2="58" />
          <line x1="58" y1="6" x2="6" y2="58" />
        </svg>
        <span className="font-display text-base text-[#121C3A]">{fallbackTitle}</span>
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

export default function App() {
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

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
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
      serviceId: 'janma-kundli',
      ...details,
    });
    scrollToSection('booking');
  };

  const featuredService = SERVICES[0];
  const secondaryVisualServices = SERVICES.slice(1, 3);
  const additionalServices = SERVICES.slice(3);

  const mapsQueryUrl = OFFICE_INFO.googleMapsUrl;

  return (
    <div className="min-h-screen bg-[#F8FAFD] text-[#121C3A] flex flex-col">
      {/* Strict 3-Zone Top Navigation Bar (Height 64px for <15% mobile sticky cap) */}
      <header className="sticky top-0 z-30 h-16 bg-[#F8FAFD]/95 backdrop-blur-sm border-b border-[#DCE3F2] no-print">
        <div className="max-w-[1200px] h-full mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-xl sm:text-2xl text-[#1D44B8] tracking-tight whitespace-nowrap shrink-0"
          >
            {OFFICE_INFO.brandName}
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="मुख्य नेविगेशन"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A5578]"
          >
            <a
              href="#services"
              className="hover:text-[#1D44B8] transition-colors whitespace-nowrap shrink-0"
            >
              सेवाएँ
            </a>
            <a
              href="#kundli"
              className="hover:text-[#1D44B8] transition-colors whitespace-nowrap shrink-0"
            >
              कुंडली निर्माण
            </a>
            <a
              href="#testimonials"
              className="hover:text-[#1D44B8] transition-colors whitespace-nowrap shrink-0"
            >
              यजमान अनुभव
            </a>
            <a
              href="#booking"
              className="hover:text-[#1D44B8] transition-colors whitespace-nowrap shrink-0"
            >
              परामर्श बुकिंग
            </a>
            <a
              href="#contact"
              className="hover:text-[#1D44B8] transition-colors whitespace-nowrap shrink-0"
            >
              संपर्क
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('booking')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              परामर्श बुक करें
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'मेनू बंद करें' : 'मेनू खोलें'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-11 h-11 rounded-lg border border-[#DCE3F2] flex items-center justify-center text-[#121C3A] hover:bg-[#EEF2FB] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="मोबाइल नेविगेशन"
            className="lg:hidden bg-[#F8FAFD] border-b border-[#DCE3F2] px-5 py-4 space-y-1 shadow-md"
          >
            {[
              {id: 'services', label: 'ज्योतिष सेवाएँ एवं शुल्क'},
              {id: 'kundli', label: 'निःशुल्क कुंडली निर्माण'},
              {id: 'testimonials', label: 'यजमान अनुभव'},
              {id: 'booking', label: 'ऑनलाइन परामर्श बुकिंग'},
              {id: 'contact', label: 'कार्यालय पता एवं मानचित्र'},
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="w-full text-left px-3 py-3 rounded-lg text-sm font-medium text-[#121C3A] hover:bg-[#EEF2FB] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection('booking')}
                className="w-full py-3 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-sm font-medium cursor-pointer"
              >
                परामर्श बुक करें
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* HERO SECTION */}
        <section className="pt-10 pb-16 lg:pt-14 lg:pb-20">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
                <p className="text-sm font-medium text-[#8C6D11] mb-3">
                  ग्राम बस्सी नागा, तहसील जोबनेर, जयपुर (राजस्थान) · वैदिक ज्योतिष परंपरा
                </p>

                <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.18] text-[#121C3A] [text-wrap:balance]">
                  शास्त्रसम्मत वैदिक ज्योतिष एवं सटीक कुंडली मार्गदर्शन
                </h1>

                <p className="mt-5 text-base sm:text-[17px] text-[#4A5578] leading-relaxed max-w-xl">
                  <strong className="font-semibold text-[#121C3A]">
                    {OFFICE_INFO.acharyaName}
                  </strong>{' '}
                  के सान्निध्य में जन्म कुंडली विश्लेषण, अष्टकूट विवाह मिलान, वास्तु शास्त्र,
                  ग्रह शांति एवं शुभ मुहूर्त हेतु पारंपरिक एवं विश्वसनीय परामर्श।
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('booking')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    परामर्श समय निश्चित करें
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('kundli')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D44B8] hover:text-[#121C3A] underline underline-offset-4 decoration-[#E1B941] hover:decoration-[#1D44B8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    निःशुल्क जन्म कुंडली देखें
                  </button>
                </div>

                {/* Direct Trust / Contact Metadata Line (Zero Pills) */}
                <div className="mt-8 pt-6 border-t border-[#DCE3F2] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#4A5578]">
                  <a
                    href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 font-medium text-[#121C3A] hover:text-[#1D44B8] font-mono tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#B8921D]" />
                    {OFFICE_INFO.phoneDisplay}
                  </a>
                  <span aria-hidden="true" className="text-[#839DEB]">
                    ·
                  </span>
                  <span>प्रत्यक्ष कार्यालय भेंट, फ़ोन एवं वीडियो कॉल उपलब्ध</span>
                </div>
              </div>

              {/* Right Full-Height Editorial Media Carrier */}
              <div className="lg:col-span-6">
                <div className="relative h-full min-h-[300px] sm:min-h-[380px] rounded-xl overflow-hidden border border-[#DCE3F2] bg-[#EEF2FB]">
                  <ResilientImage
                    src={OFFICE_INFO.heroImage}
                    alt="वैदिक ज्योतिष कार्यालय जयपुर — पीतल का खगोल यंत्र, पारंपरिक पंचांग एवं दीपक"
                    fallbackTitle="ज्योतिष कार्यालय — जयपुर वैदिक परंपरा"
                    eager
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1B45]/92 via-[#0D1B45]/55 to-transparent p-5 sm:p-6">
                    <p className="text-xs text-[#EBD183]">
                      आचार्य योगेश कुमार शर्मा · पिन कोड 303706
                    </p>
                    <p className="font-display text-lg text-white mt-0.5">
                      बृहत पाराशर होरा शास्त्र एवं शुद्ध जयपुर पंचांग आधारित फलादेश
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Verifiable Facts Strip */}
            <div className="mt-10 pt-8 border-t border-[#DCE3F2] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#1D44B8] tabular-nums">
                  18+ वर्ष
                </p>
                <p className="text-xs sm:text-sm text-[#4A5578] mt-1">
                  वैदिक ज्योतिष, पंचांग एवं वास्तु अध्ययन अनुभव
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#121C3A] tabular-nums">
                  12,000+
                </p>
                <p className="text-xs sm:text-sm text-[#4A5578] mt-1">
                  जन्म कुंडली, विवाह मिलान एवं वास्तु परामर्श
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#121C3A]">
                  शास्त्रोक्त विधि
                </p>
                <p className="text-xs sm:text-sm text-[#4A5578] mt-1">
                  भयमुक्त, सरल एवं व्यावहारिक वैदिक उपाय
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#121C3A]">
                  ऑनलाइन व प्रत्यक्ष
                </p>
                <p className="text-xs sm:text-sm text-[#4A5578] mt-1">
                  बस्सी नागा कार्यालय, फ़ोन एवं वीडियो संवाद
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES ASYMMETRIC BENTO SECTION */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="py-20 lg:py-24 bg-[#EEF2FB] border-t border-[#DCE3F2]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#8C6D11] mb-2">
                  पारदर्शी दक्षिणा शुल्क · पूर्व निर्धारित समय
                </p>
                <h2
                  id="services-heading"
                  className="font-display text-3xl sm:text-4xl text-[#121C3A] leading-tight [text-wrap:balance]"
                >
                  प्रमुख वैदिक ज्योतिष एवं वास्तु सेवाएँ
                </h2>
              </div>
              <p className="text-sm text-[#4A5578] max-w-sm">
                प्रत्येक परामर्श में आपकी कुंडली का व्यक्तिगत अध्ययन और लिखित अथवा मौखिक स्पष्ट
                समाधान सम्मिलित है।
              </p>
            </div>

            {/* Asymmetric Bento Row 1: Featured Wide Service + 2 Visual Services */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
              {/* Featured Service 01 (Wide) */}
              <article className="lg:col-span-12 bg-white border border-[#DCE3F2] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 min-h-[240px] relative bg-[#DCE3F2]">
                  <ResilientImage
                    src={featuredService.image || OFFICE_INFO.officeImage}
                    alt="आचार्य योगेश कुमार शर्मा का पारंपरिक जयपुर ज्योतिष कार्यालय"
                    fallbackTitle={featuredService.title}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-[#8C6D11] mb-2">
                      <span>
                        {featuredService.number} {featuredService.category} ·{' '}
                        {featuredService.duration}
                      </span>
                      <span className="font-mono text-lg font-bold text-[#1D44B8] tabular-nums">
                        ₹{featuredService.price}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl text-[#121C3A]">
                      {featuredService.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-[#4A5578] leading-relaxed">
                      {featuredService.description}
                    </p>
                    <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#121C3A] pt-4 border-t border-[#EEF2FB]">
                      {featuredService.highlights.map((h) => (
                        <li key={h} className="leading-relaxed">
                          • {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DCE3F2] flex items-center justify-between gap-4">
                    <span className="text-xs text-[#4A5578]">
                      कार्यालय भेंट · फ़ोन · वीडियो कॉल
                    </span>
                    <button
                      type="button"
                      onClick={() => handleSelectServiceForBooking(featuredService.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      यह सेवा बुक करें
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>

              {/* Visual Services 02 & 03 */}
              {secondaryVisualServices.map((svc) => (
                <article
                  key={svc.id}
                  className="lg:col-span-6 bg-white border border-[#DCE3F2] rounded-xl overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/9] bg-[#EEF2FB] overflow-hidden border-b border-[#DCE3F2]">
                      <ResilientImage
                        src={svc.image || OFFICE_INFO.vastuImage}
                        alt={svc.title}
                        fallbackTitle={svc.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#8C6D11] mb-2">
                        <span>
                          {svc.number} {svc.category} · {svc.duration}
                        </span>
                        <span className="font-mono text-lg font-bold text-[#1D44B8] tabular-nums">
                          ₹{svc.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl text-[#121C3A]">{svc.title}</h3>
                      <p className="mt-2.5 text-sm text-[#4A5578] leading-relaxed">
                        {svc.description}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-xs text-[#4A5578]">
                        {svc.highlights.map((h) => (
                          <li key={h}>• {h}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-3">
                    <button
                      type="button"
                      onClick={() => handleSelectServiceForBooking(svc.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D44B8] hover:text-[#4169E1] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      समय बुक करें (₹{svc.price.toLocaleString('en-IN')})
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Editorial Numbered Services 04, 05, 06 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {additionalServices.map((svc) => (
                <article
                  key={svc.id}
                  className="bg-white border border-[#DCE3F2] rounded-xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#8C6D11] mb-2">
                      <span>
                        {svc.number} {svc.duration}
                      </span>
                      <span className="font-mono text-base font-bold text-[#1D44B8] tabular-nums">
                        ₹{svc.price}
                      </span>
                    </div>
                    <h3 className="font-display text-xl text-[#121C3A]">{svc.title}</h3>
                    <p className="mt-2.5 text-sm text-[#4A5578] leading-relaxed">
                      {svc.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#EEF2FB]">
                    <button
                      type="button"
                      onClick={() => handleSelectServiceForBooking(svc.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D44B8] hover:text-[#4169E1] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      ऑनलाइन बुकिंग करें
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE VEDIC KUNDLI GENERATOR */}
        <KundliGenerator onBookWithDetails={handleBookFromKundli} />

        {/* CONSULTATION BOOKING & SECURE PAYMENT */}
        <ConsultationBooking prefill={bookingPrefill} />

        {/* CUSTOMER TESTIMONIALS */}
        <TestimonialsSection />

        {/* OFFICE LOCATION & DIRECT CONTACT */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="py-20 bg-[#F8FAFD]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <p className="text-sm font-medium text-[#8C6D11] mb-2">
                    प्रत्यक्ष भेंट एवं दूरभाष संपर्क
                  </p>
                  <h2
                    id="contact-heading"
                    className="font-display text-3xl sm:text-4xl text-[#121C3A] leading-tight [text-wrap:balance]"
                  >
                    ज्योतिष कार्यालय — बस्सी नागा, जोबनेर
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#4A5578] leading-relaxed">
                    प्रत्यक्ष परामर्श के लिए कृपया कार्यालय पधारने से पूर्व फ़ोन अथवा ऑनलाइन बुकिंग
                    द्वारा समय अवश्य सुनिश्चित कर लें ताकि आपको प्रतीक्षा न करनी पड़े।
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#1D44B8] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#121C3A]">
                        {OFFICE_INFO.fullTitle}
                      </p>
                      <p className="text-sm text-[#4A5578] mt-0.5">
                        {OFFICE_INFO.addressLine1}
                        <br />
                        {OFFICE_INFO.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#1D44B8] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#121C3A]">
                        मोबाइल एवं व्हाट्सएप नंबर
                      </p>
                      <a
                        href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                        className="text-base font-mono font-semibold text-[#1D44B8] hover:underline tabular-nums mt-0.5 inline-block"
                      >
                        {OFFICE_INFO.phoneIntl}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#B8921D] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-[#121C3A]">कार्यालय समय</p>
                      <p className="text-sm text-[#4A5578] mt-0.5">{OFFICE_INFO.timings}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`tel:+91${OFFICE_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    कॉल करें: {OFFICE_INFO.phoneDisplay}
                  </a>
                  <a
                    href={OFFICE_INFO.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#DCE3F2] bg-white hover:bg-[#EEF2FB] text-[#121C3A] text-sm font-medium transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#15803D]" />
                    व्हाट्सएप संदेश भेजें
                  </a>
                  <a
                    href={mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-[#1D44B8] hover:text-[#4169E1] transition-colors whitespace-nowrap"
                  >
                    मानचित्र दिशा देखें
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-[#EEF2FB] border border-[#DCE3F2] rounded-xl p-6 sm:p-8 space-y-5">
                  <h3 className="font-display text-2xl text-[#121C3A]">
                    अक्सर पूछे जाने वाले प्रश्न (FAQ)
                  </h3>
                  <div className="divide-y divide-[#DCE3F2] text-sm">
                    <div className="py-3.5 first:pt-0">
                      <p className="font-semibold text-[#121C3A]">
                        यदि सटीक जन्म समय ज्ञात न हो तो क्या परामर्श संभव है?
                      </p>
                      <p className="text-[#4A5578] mt-1 leading-relaxed">
                        जी हाँ, प्रश्न कुंडली (ताजिक/होरारी पद्धति) और जीवन की प्रमुख घटनाओं के
                        आधार पर जन्म समय शोधन (Birth Time Rectification) द्वारा सटीक मार्गदर्शन
                        किया जाता है।
                      </p>
                    </div>
                    <div className="py-3.5">
                      <p className="font-semibold text-[#121C3A]">
                        क्या जयपुर से बाहर रहने वाले यजमान ऑनलाइन परामर्श ले सकते हैं?
                      </p>
                      <p className="text-[#4A5578] mt-1 leading-relaxed">
                        अवश्य। देश-विदेश के यजमान ऑनलाइन शुल्क जमा करके फ़ोन अथवा व्हाट्सएप वीडियो
                        कॉल पर उसी गुणवत्ता का संपूर्ण परामर्श प्राप्त करते हैं।
                      </p>
                    </div>
                    <div className="py-3.5 last:pb-0">
                      <p className="font-semibold text-[#121C3A]">
                        क्या जन्म विवरण और पारिवारिक प्रश्न गोपनीय रखे जाते हैं?
                      </p>
                      <p className="text-[#4A5578] mt-1 leading-relaxed">
                        यजमान की निजता हमारी परंपरा का मूल धर्म है। आपका संपूर्ण विवरण केवल आचार्य
                        जी के पास पूर्णतः गोपनीय रहता है।
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Office Location Map */}
            <div className="mt-12">
              <OfficeLocationMap />
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="bg-[#0D1B45] text-[#C8D4F5] border-t border-[#223675] py-12 no-print">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#1E3373]">
            <div className="md:col-span-5">
              <p className="font-display text-2xl text-white">{OFFICE_INFO.brandName}</p>
              <p className="text-sm text-[#E1B941] mt-1">{OFFICE_INFO.acharyaName}</p>
              <p className="text-xs text-[#B5C4EE] mt-3 leading-relaxed max-w-sm">
                {OFFICE_INFO.fullAddress}
                <br />
                मोबाइल: <span className="font-mono tabular-nums">{OFFICE_INFO.phoneIntl}</span>
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-white mb-3">त्वरित लिंक</p>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href="#services" className="hover:text-[#EBD183] transition-colors">
                    वैदिक ज्योतिष सेवाएँ एवं शुल्क
                  </a>
                </li>
                <li>
                  <a href="#kundli" className="hover:text-[#EBD183] transition-colors">
                    निःशुल्क जन्म कुंडली निर्माण
                  </a>
                </li>
                <li>
                  <a href="#booking" className="hover:text-[#EBD183] transition-colors">
                    ऑनलाइन परामर्श बुकिंग एवं भुगतान
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-[#EBD183] transition-colors">
                    यजमान अनुभव
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold text-white mb-3">परामर्श समय</p>
              <p className="text-xs text-[#B5C4EE] leading-relaxed">{OFFICE_INFO.timings}</p>
              <p className="text-xs text-[#B5C4EE] mt-2">
                UPI आईडी: <span className="font-mono text-[#EBD183]">{OFFICE_INFO.upiId}</span>
              </p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#9AAEE3]">
            <p>
              © {new Date().getFullYear()} {OFFICE_INFO.fullTitle}। सर्वाधिकार सुरक्षित।
            </p>
            <p>वैदिक ज्योतिष · वास्तु शास्त्र · पंचांग गणना — जोबनेर, जयपुर (राजस्थान)</p>
          </div>
        </div>
      </footer>

      {/* Live Office Chat Support Widget */}
      <LiveChatSupport onNavigateToBooking={() => scrollToSection('booking')} />
    </div>
  );
}
