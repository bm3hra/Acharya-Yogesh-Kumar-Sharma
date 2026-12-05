import React, {useEffect, useRef, useState} from 'react';
import {MessageCircle, X, Send, Phone, Calendar} from 'lucide-react';
import {OFFICE_INFO, SERVICES} from '../data/siteData';

interface ChatMessage {
  id: string;
  sender: 'office' | 'user';
  text: string;
  time: string;
}

interface LiveChatSupportProps {
  onNavigateToBooking: () => void;
}

const QUICK_PROMPTS = [
  'परामर्श शुल्क जानें',
  'कार्यालय का पता व समय',
  'कुंडली कैसे बनवाएँ?',
  'ऑनलाइन भुगतान सहायता',
];

function getTimeLabel(): string {
  return new Date().toLocaleTimeString('hi-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function generateOfficeReply(userText: string): string {
  const q = userText.toLowerCase();

  if (
    q.includes('शुल्क') ||
    q.includes('फीस') ||
    q.includes('दक्षिणा') ||
    q.includes('fee') ||
    q.includes('price') ||
    q.includes('charge') ||
    q.includes('रुपये')
  ) {
    const feeLines = SERVICES.map((s) => `• ${s.shortTitle}: ₹${s.price}`).join('\n');
    return `हमारी प्रमुख वैदिक सेवाओं का परामर्श शुल्क:\n${feeLines}\n\nआप "परामर्श बुकिंग" अनुभाग से सीधे समय निश्चित कर सकते हैं।`;
  }

  if (
    q.includes('पता') ||
    q.includes('कहाँ') ||
    q.includes('समय') ||
    q.includes('address') ||
    q.includes('location') ||
    q.includes('time') ||
    q.includes('बस्सी') ||
    q.includes('कालवाड़') ||
    q.includes('kalwad') ||
    q.includes('जोबनेर') ||
    q.includes('जयपुर')
  ) {
    return `कार्यालय का पता:\n${OFFICE_INFO.fullTitle}\n${OFFICE_INFO.fullAddress}\n\nपरामर्श समय: ${OFFICE_INFO.timings}\nसंपर्क मोबाइल: ${OFFICE_INFO.phoneDisplay}`;
  }

  if (
    q.includes('कुंडली') ||
    q.includes('kundli') ||
    q.includes('chart') ||
    q.includes('जन्म')
  ) {
    return 'आप इसी वेबसाइट के "कुंडली निर्माण" अनुभाग में जन्म तिथि, समय और शहर दर्ज करके निःशुल्क उत्तर व दक्षिण भारतीय लग्न कुंडली देख सकते हैं। विस्तृत व्यक्तिगत फलादेश एवं सभी प्रकार के वैदिक पूजा-पाठ, नामकरण व जन्म कुंडली हेतु पंडित जी के साथ ₹3,100 में परामर्श/पूजा बुक करें।';
  }

  if (
    q.includes('भुगतान') ||
    q.includes('पेमेंट') ||
    q.includes('upi') ||
    q.includes('payment') ||
    q.includes('pay')
  ) {
    return `आप परामर्श बुकिंग के समय UPI (PhonePe, GPay, Paytm — ${OFFICE_INFO.upiId}), डेबिट/क्रेडिट कार्ड अथवा नेट बैंकिंग द्वारा पूर्णतः सुरक्षित ऑनलाइन भुगतान कर सकते हैं। भुगतान होते ही आपको पंजीकरण रसीद प्राप्त हो जाती है।`;
  }

  if (
    q.includes('विवाह') ||
    q.includes('शादी') ||
    q.includes('मांगलिक') ||
    q.includes('लग्न') ||
    q.includes('टीका') ||
    q.includes('टिका') ||
    q.includes('marriage')
  ) {
    return 'कुंडली मिलान एवं विवाह परामर्श का शुल्क ₹1,100, लग्न टीका एवं सगाई पूजन का शुल्क ₹1,100 तथा संपूर्ण वैदिक विवाह संस्कार का शुल्क ₹2,100 है। आप फ़ोन, वीडियो कॉल या बस्सी नागा (कालवाड़) कार्यालय आकर संपर्क कर सकते हैं।';
  }

  if (
    q.includes('पूजा') ||
    q.includes('गृह प्रवेश') ||
    q.includes('नींव') ||
    q.includes('भूमि') ||
    q.includes('दुर्गा') ||
    q.includes('नवरात्रि') ||
    q.includes('सत्यनारायण') ||
    q.includes('रुद्राभिषेक') ||
    q.includes('शांति') ||
    q.includes('कथा') ||
    q.includes('puja')
  ) {
    return 'पंडित योगेश गर्ग शास्त्री जी द्वारा गृह प्रवेश व वास्तु शांति (₹3,100), नींव का मुहूर्त (₹2,100), नवग्रह/पितृ दोष शांति पाठ (₹2,100), श्री सत्यनारायण कथा (₹2,100), रुद्राभिषेक (₹2,100), दुर्गा अनुष्ठान (₹2,100) एवं सभी प्रकार के वैदिक पूजा-पाठ संपन्न कराए जाते हैं। बुकिंग हेतु 99822 26634 पर कॉल करें।';
  }

  if (q.includes('वास्तु') || q.includes('vastu') || q.includes('मकान') || q.includes('दुकान')) {
    return 'गृह, भूखंड अथवा व्यापारिक प्रतिष्ठान हेतु बिना तोड़-फोड़ के वास्तु दोष निवारण परामर्श का शुल्क ₹2,100 (60 मिनट) तथा गृह प्रवेश एवं वास्तु शांति पूजन का शुल्क ₹3,100 है। कृपया नक्शा या दिशा विवरण साथ रखें।';
  }

  if (
    q.includes('कॉल') ||
    q.includes('फ़ोन') ||
    q.includes('फोन') ||
    q.includes('call') ||
    q.includes('whatsapp')
  ) {
    return `आप ${OFFICE_INFO.acharyaName} से सीधे मोबाइल नंबर ${OFFICE_INFO.phoneDisplay} पर बात कर सकते हैं या नीचे दिए गए व्हाट्सएप बटन से संदेश भेज सकते हैं।`;
  }

  return `आपका संदेश प्राप्त हुआ। ${OFFICE_INFO.acharyaName} के कार्यालय (${OFFICE_INFO.addressLine1}, जयपुर) से शीघ्र मार्गदर्शन हेतु आप सीधे ${OFFICE_INFO.phoneDisplay} पर कॉल कर सकते हैं या नीचे "परामर्श बुक करें" पर क्लिक करके समय निश्चित कर सकते हैं।`;
}

export const LiveChatSupport: React.FC<LiveChatSupportProps> = ({onNavigateToBooking}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'office',
      text: `॥ ॐ श्री गणेशाय नमः ॥ ${OFFICE_INFO.fullTitle} (बस्सी नागा, कालवाड़, जोबनेर) में आपका स्वागत है। कुंडली मिलान, विवाह संस्कार, गृह प्रवेश, रुद्राभिषेक, सत्यनारायण कथा या परामर्श शुल्क से जुड़ा कोई भी प्रश्न पूछें।`,
      time: getTimeLabel(),
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: getTimeLabel(),
    };

    const replyText = generateOfficeReply(trimmed);
    const officeMsg: ChatMessage = {
      id: `o-${Date.now() + 1}`,
      sender: 'office',
      text: replyText,
      time: getTimeLabel(),
    };

    setMessages((prev) => [...prev, userMsg, officeMsg]);
    setInput('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 no-print">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="ज्योतिष कार्यालय लाइव सहायता चैट"
          className="w-[calc(100vw-1.5rem)] max-w-[390px] bg-[#FFFEF4] border-2 border-[#DAA520] rounded-xl shadow-xl overflow-hidden flex flex-col max-h-[82vh]"
        >
          {/* Header */}
          <div className="bg-[#093275] text-white px-4 py-3.5 border-b-2 border-[#FFD700] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display text-lg text-white">कार्यालय सहायता संवाद</h3>
              <p className="text-xs text-[#FFD700] truncate">
                {OFFICE_INFO.acharyaName} · {OFFICE_INFO.phoneDisplay}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="सहायता चैट बंद करें"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#FFFACD] hover:text-[#FFD700] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages Feed */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FFFEF4] min-h-[240px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#0F52BA] text-white'
                      : 'bg-white border border-[#DAA520]/65 text-[#0B1F44]'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-xs text-[#3A4E73] mt-1 font-mono tabular-nums">
                  {msg.time}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Topic Buttons */}
          <div className="px-3.5 py-2.5 bg-[#FFFACD] border-t border-[#F0E68C]">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="px-2.5 py-1.5 rounded-md bg-white border border-[#DAA520]/70 text-xs sm:text-sm text-[#0B1F44] hover:border-[#0F52BA] hover:text-[#0F52BA] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Action Bar (Call / Booking / WhatsApp) */}
          <div className="px-3.5 py-2.5 bg-white border-t border-[#F0E68C] flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
            <a
              href={`tel:+91${OFFICE_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1 text-[#0B1F44] hover:text-[#0F52BA] font-medium whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#DAA520]" />
              सीधे कॉल करें
            </a>
            <a
              href={OFFICE_INFO.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#15803D] hover:underline font-medium whitespace-nowrap"
            >
              व्हाट्सएप चैट
            </a>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onNavigateToBooking();
              }}
              className="inline-flex items-center gap-1 text-[#0F52BA] hover:underline font-semibold whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              परामर्श बुक करें
            </button>
          </div>

          {/* Message Input */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-white border-t border-[#F0E68C] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="अपना प्रश्न हिंदी या अंग्रेज़ी में लिखें..."
              aria-label="सहायता संदेश लिखें"
              className="flex-1 h-11 px-3 rounded-lg bg-[#FFFEF4] border border-[#DAA520]/75 text-sm text-[#0B1F44] focus:outline-none focus:border-[#0F52BA]"
            />
            <button
              type="submit"
              aria-label="संदेश भेजें"
              className="w-11 h-11 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4 text-[#FFD700]" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="लाइव सहायता संवाद खोलें"
          className="inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-lg bg-[#0F52BA] hover:bg-[#0B3D8F] text-white text-sm sm:text-base font-semibold shadow-lg border-2 border-[#FFD700]/75 transition-colors whitespace-nowrap cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 text-[#FFD700]" />
          <span>सीधी सहायता चैट</span>
        </button>
      )}
    </div>
  );
};
