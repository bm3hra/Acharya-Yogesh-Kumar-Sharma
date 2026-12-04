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
    return 'आप इसी वेबसाइट के "कुंडली निर्माण" अनुभाग में जन्म तिथि, समय और शहर दर्ज करके निःशुल्क उत्तर व दक्षिण भारतीय लग्न कुंडली देख सकते हैं। विस्तृत व्यक्तिगत फलादेश हेतु आचार्य जी के साथ ₹501 में 45 मिनट का परामर्श बुक करें।';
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
    q.includes('marriage')
  ) {
    return 'विवाह एवं अष्टकूट गुण मिलान (36 गुण, मांगलिक दोष व परिहार विचार) का शुल्क ₹401 है। आप फ़ोन, वीडियो कॉल या बस्सी नागा कार्यालय आकर वर-वधू की कुंडली का परीक्षण करवा सकते हैं।';
  }

  if (q.includes('वास्तु') || q.includes('vastu') || q.includes('मकान') || q.includes('दुकान')) {
    return 'गृह, भूखंड अथवा व्यापारिक प्रतिष्ठान हेतु बिना तोड़-फोड़ के वैदिक वास्तु परामर्श का शुल्क ₹1,100 (60 मिनट) है। कृपया नक्शा या दिशा विवरण साथ रखें।';
  }

  if (
    q.includes('कॉल') ||
    q.includes('फ़ोन') ||
    q.includes('फोन') ||
    q.includes('call') ||
    q.includes('whatsapp')
  ) {
    return `आप आचार्य योगेश कुमार शर्मा जी से सीधे मोबाइल नंबर ${OFFICE_INFO.phoneDisplay} पर बात कर सकते हैं या नीचे दिए गए व्हाट्सएप बटन से संदेश भेज सकते हैं।`;
  }

  return `आपका संदेश प्राप्त हुआ। आचार्य योगेश कुमार शर्मा जी के कार्यालय (${OFFICE_INFO.addressLine1}, जयपुर) से शीघ्र मार्गदर्शन हेतु आप सीधे ${OFFICE_INFO.phoneDisplay} पर कॉल कर सकते हैं या नीचे "परामर्श बुक करें" पर क्लिक करके समय निश्चित कर सकते हैं।`;
}

export const LiveChatSupport: React.FC<LiveChatSupportProps> = ({onNavigateToBooking}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'office',
      text: 'नमस्कार! ज्योतिष कार्यालय (आचार्य योगेश कुमार शर्मा, बस्सी नागा, जोबनेर) में आपका स्वागत है। परामर्श समय, शुल्क, कुंडली निर्माण या कार्यालय पते से जुड़ा कोई भी प्रश्न पूछें।',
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
    <div className="fixed bottom-4 right-4 z-40 no-print">
      {isOpen ? (
        <div
          role="dialog"
          aria-label="ज्योतिष कार्यालय लाइव सहायता चैट"
          className="w-[calc(100vw-2rem)] max-w-[370px] bg-[#F8FAFD] border border-[#DCE3F2] rounded-xl shadow-xl overflow-hidden flex flex-col max-h-[78vh]"
        >
          {/* Header */}
          <div className="bg-[#0D1B45] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-base text-white">कार्यालय सहायता संवाद</h3>
              <p className="text-[11px] text-[#E1B941]">
                आचार्य योगेश कुमार शर्मा · {OFFICE_INFO.phoneDisplay}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="सहायता चैट बंद करें"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-[#C8D4F5] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F8FAFD] min-h-[240px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[86%] rounded-lg px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-[#4169E1] text-white'
                      : 'bg-white border border-[#DCE3F2] text-[#121C3A]'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[10px] text-[#4A5578] mt-1 font-mono tabular-nums">
                  {msg.time}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Topic Buttons */}
          <div className="px-3.5 py-2.5 bg-[#EEF2FB] border-t border-[#DCE3F2]">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="px-2.5 py-1.5 rounded-md bg-white border border-[#DCE3F2] text-[11px] text-[#121C3A] hover:border-[#4169E1] hover:text-[#1D44B8] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Direct Action Bar (Call / Booking / WhatsApp) */}
          <div className="px-3.5 py-2 bg-white border-t border-[#DCE3F2] flex items-center justify-between gap-2 text-[11px]">
            <a
              href={`tel:+91${OFFICE_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1 text-[#121C3A] hover:text-[#1D44B8] font-medium whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#B8921D]" />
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
              className="inline-flex items-center gap-1 text-[#1D44B8] hover:underline font-medium whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" />
              परामर्श बुक करें
            </button>
          </div>

          {/* Message Input */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-white border-t border-[#DCE3F2] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="अपना प्रश्न हिंदी या अंग्रेजी में लिखें..."
              aria-label="सहायता संदेश लिखें"
              className="flex-1 h-10 px-3 rounded-lg bg-[#F8FAFD] border border-[#DCE3F2] text-xs text-[#121C3A] focus:outline-none focus:border-[#4169E1]"
            />
            <button
              type="submit"
              aria-label="संदेश भेजें"
              className="w-10 h-10 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="लाइव सहायता संवाद खोलें"
          className="inline-flex items-center gap-2.5 h-12 px-4 rounded-lg bg-[#4169E1] hover:bg-[#1D44B8] text-white text-sm font-medium shadow-lg border border-[#E1B941]/40 transition-colors whitespace-nowrap cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 shrink-0 text-[#EBD183]" />
          <span>सीधी सहायता चैट</span>
        </button>
      )}
    </div>
  );
};
