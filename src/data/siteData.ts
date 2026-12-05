export interface AstrologyService {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  price: number;
  priceNote?: string;
  duration: string;
  category: string;
  iconKey:
    | 'kundli'
    | 'vivah'
    | 'grih'
    | 'shanti'
    | 'katha'
    | 'rudra'
    | 'vastu'
    | 'puja';
  description: string;
  highlights: string[];
  featured?: boolean;
  image?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'पंडित जी एवं पोस्टर' | 'सम्मान एवं सम्मेलन';
  orientation: 'portrait' | 'landscape' | 'poster';
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  profession: string;
  serviceCategory: 'जन्म कुंडली' | 'विवाह मिलान' | 'वास्तु एवं व्यापार';
  date: string;
  quote: string;
  outcome: string;
}

export const OFFICE_INFO = {
  brandName: 'ज्योतिष कार्यालय',
  invocation: '॥ ॐ श्री गणेशाय नमः ॥',
  motto: 'धर्मो रक्षति रक्षितः॥',
  subMotto: 'सच्चा ज्ञान · शुद्ध विधि · वैदिक परंपरा',
  closingBlessing: '॥ जय श्री राम ॥ · ॥ हर हर महादेव ॥',
  acharyaName: 'पंडित योगेश गर्ग शास्त्री जी',
  legalName: 'योगेश कुमार शर्मा',
  fullTitle: 'ज्योतिष कार्यालय — पंडित योगेश गर्ग शास्त्री जी',
  addressLine1: 'ग्राम बस्सी नागा, कालवाड़, तहसील जोबनेर',
  addressLine2: 'जिला जयपुर, राजस्थान - 303706',
  fullAddress: 'ग्राम बस्सी नागा, कालवाड़, तहसील जोबनेर, जिला जयपुर, राजस्थान - 303706',
  phoneDisplay: '99822 26634',
  phoneRaw: '9982226634',
  phoneIntl: '+91 99822 26634',
  whatsappLink: 'https://wa.me/919982226634',
  upiId: '9982226634@ybl',
  qrImage: '/assets/aistudio/QR_3fa0d52a.jpg',
  timings: 'सोमवार से रविवार · प्रातः 9:00 से सायं 7:30 बजे तक',
  googleMapsUrl: 'https://maps.app.goo.gl/g7yNT91HyoN9ouxg7',
  coordinates: {
    lat: 26.980754,
    lng: 75.500117,
  },
  mapSnapshotImage: '/assets/aistudio/image_4fd3ba8d.png',
  panditPortrait: '/assets/aistudio/Yogesh_Ji_Pandit-small_59161cc1.png',
  officialPoster: '/assets/aistudio/Yogesh_Ji_Pandit-3_163e2d31.jpeg',
  pujaPoster: '/assets/aistudio/Yogesh_Ji_Pandit-4_a774fffd.jpeg',
  heroImage: '/assets/aistudio/Yogesh_Ji_Pandit-small_59161cc1.png',
  officeImage: '/src/assets/images/acharya_consultation_desk_1796362001759.jpg',
  vastuImage: '/src/assets/images/vedic_vastu_compass_1796362001451.jpg',
  vivahImage: '/src/assets/images/vedic_vivah_patrika_1796362001013.jpg',
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'photo-portrait',
    src: '/assets/aistudio/Yogesh_Ji_Pandit-1_dc4f6b1a.jpeg',
    title: 'पंडित योगेश गर्ग शास्त्री जी',
    caption: 'श्रीमद्भगवद्गीता एवं पारंपरिक वैदिक वेशभूषा में पंडित योगेश गर्ग शास्त्री जी।',
    category: 'पंडित जी एवं पोस्टर',
    orientation: 'portrait',
  },
  {
    id: 'photo-main-poster',
    src: '/assets/aistudio/Yogesh_Ji_Pandit-3_163e2d31.jpeg',
    title: 'ज्योतिष · पूजा · अनुष्ठान — मुख्य सेवा विवरण',
    caption:
      'धर्मो रक्षति रक्षितः॥ कुंडली मिलान, विवाह संस्कार, गृह प्रवेश, शांति पाठ, सत्यनारायण कथा, रुद्राभिषेक एवं वास्तु दोष निवारण।',
    category: 'पंडित जी एवं पोस्टर',
    orientation: 'poster',
  },
  {
    id: 'photo-puja-poster',
    src: '/assets/aistudio/Yogesh_Ji_Pandit-4_a774fffd.jpeg',
    title: 'सभी प्रकार के पूजा-पाठ एवं धार्मिक अनुष्ठान',
    caption:
      'गृह प्रवेश, नामकरण संस्कार, विवाह मुहूर्त, सत्यनारायण कथा, पितृ दोष निवारण, ग्रह शांति पूजा एवं वास्तु शांति।',
    category: 'पंडित जी एवं पोस्टर',
    orientation: 'poster',
  },
  {
    id: 'photo-award-shield',
    src: '/assets/aistudio/Yogesh_Ji_Pandit-9_789af3a6.jpeg',
    title: 'अंतर्राष्ट्रीय ज्योतिष एवं वास्तु सम्मेलन सम्मान',
    caption:
      'समृद्धि फाउंडेशन द्वारा आयोजित "ज्योतिष कल्पधारा-2" अंतर्राष्ट्रीय ज्योतिष एवं वास्तु सम्मेलन में प्राप्त सम्मान चिह्न।',
    category: 'सम्मान एवं सम्मेलन',
    orientation: 'portrait',
  },
  {
    id: 'photo-stage-felicitation',
    src: '/assets/aistudio/Yogesh_Ji_Pandit-7_4cdd9fb1.jpeg',
    title: 'वरिष्ठ आचार्यों द्वारा प्रशस्ति पत्र एवं सम्मान',
    caption:
      'अंतर्राष्ट्रीय ज्योतिष एवं वास्तु सम्मेलन के मंच पर वरिष्ठ ज्योतिषाचार्य से सम्मान पत्र व स्मृति चिह्न ग्रहण करते हुए।',
    category: 'सम्मान एवं सम्मेलन',
    orientation: 'portrait',
  },
  {
    id: 'photo-conference-stage',
    src: '/assets/aistudio/Yogesh_Ji_Pandit-8_215f010b.jpeg',
    title: 'समृद्धि फाउंडेशन दो दिवसीय ज्योतिष सम्मेलन',
    caption:
      'दो दिवसीय अंतर्राष्ट्रीय ज्योतिष एवं वास्तु सम्मेलन (25–26 फरवरी) में सहभागिता एवं मंच सम्मान।',
    category: 'सम्मान एवं सम्मेलन',
    orientation: 'portrait',
  },
  {
    id: 'photo-community',
    src: '/assets/aistudio/Yogesh_Ji_Pandit-10_f461b761.jpeg',
    title: 'सामाजिक एवं धार्मिक समारोह सहभागिता',
    caption: 'क्षेत्रीय धार्मिक आयोजन एवं सम्मान समारोह में गणमान्य जनों के साथ भेंट।',
    category: 'सम्मान एवं सम्मेलन',
    orientation: 'landscape',
  },
];

export const SERVICES: AstrologyService[] = [
  {
    id: 'kundli-milan',
    number: '01.',
    title: 'कुंडली मिलान एवं विवाह परामर्श',
    shortTitle: 'कुंडली मिलान',
    price: 401,
    duration: '30 मिनट',
    category: 'विवाह एवं गुण मिलान',
    iconKey: 'kundli',
    description:
      'वर-वधू की जन्म कुंडली का 36 अष्टकूट गुण मिलान, नाड़ी व भकूट दोष परीक्षण, मांगलिक परिहार और दांपत्य जीवन की सुख-समृद्धि हेतु सटीक वैदिक परामर्श।',
    highlights: [
      'अष्टकूट गुण मिलान एवं सप्तम भाव समीक्षा',
      'मांगलिक दोष और शास्त्रोक्त परिहार जाँच',
      'विवाह (शादी) हेतु सर्वोत्तम शुभ मुहूर्त',
    ],
    featured: true,
    image: OFFICE_INFO.vivahImage,
  },
  {
    id: 'vivah-sanskar',
    number: '02.',
    title: 'विवाह संस्कार एवं वैवाहिक पूजा',
    shortTitle: 'विवाह संस्कार',
    price: 2100,
    duration: 'संपूर्ण वैदिक विधि',
    category: 'मांगलिक संस्कार',
    iconKey: 'vivah',
    description:
      'संपूर्ण वैदिक मंत्रोच्चार के साथ गणेश पूजन, मंडप स्थापना, पाणिग्रहण, सप्तपदी, विवाह हवन एवं समस्त पारंपरिक वैवाहिक संस्कारों का शुद्ध संपादन।',
    highlights: [
      'लग्न शोधन एवं शुद्ध वैदिक विवाह मुहूर्त',
      'संपूर्ण मंत्रोच्चार सहित सप्तपदी व हवन',
      'सामग्री सूची एवं पूर्व तैयारी मार्गदर्शन',
    ],
  },
  {
    id: 'grih-pravesh',
    number: '03.',
    title: 'गृह प्रवेश एवं वास्तु शांति',
    shortTitle: 'गृह प्रवेश',
    price: 1500,
    duration: '2–3 घंटे',
    category: 'नवगृह एवं वास्तु पूजन',
    iconKey: 'grih',
    description:
      'नए घर या प्रतिष्ठान में शुभ नक्षत्र एवं मुहूर्त के अनुसार कलश स्थापना, द्वार पूजन, वास्तु पुरुष पूजन और हवन द्वारा सकारात्मक ऊर्जा व सुख-शांति।',
    highlights: [
      'पंचांग आधारित शुद्ध गृह प्रवेश मुहूर्त',
      'वास्तु मंडल पूजन, कलश स्थापना व हवन',
      'गृह रक्षा व पारिवारिक समृद्धि हेतु मंत्र पाठ',
    ],
  },
  {
    id: 'shanti-path',
    number: '04.',
    title: 'नवग्रह शांति, पितृ दोष एवं शांति पाठ',
    shortTitle: 'शांति पाठ',
    price: 1100,
    duration: 'शास्त्रोक्त अनुष्ठान',
    category: 'दोष निवारण व ग्रह शांति',
    iconKey: 'shanti',
    description:
      'नवग्रह शांति पूजा, पितृ दोष निवारण, कालसर्प व मंगल दोष शांति तथा घर-परिवार की बाधा निवारण हेतु शुद्ध वैदिक मंत्र जप एवं शांति पाठ।',
    highlights: [
      'नवग्रह शांति पूजा एवं दशांश हवन',
      'पितृ दोष एवं ग्रह बाधा निवारण विधि',
      'कुंडली अनुसार सरल व प्रामाणिक उपाय',
    ],
  },
  {
    id: 'satyanarayan-katha',
    number: '05.',
    title: 'श्री सत्यनारायण भगवान की कथा',
    shortTitle: 'सत्यनारायण कथा',
    price: 751,
    duration: '1.5–2 घंटे',
    category: 'मांगलिक कथा एवं पूजन',
    iconKey: 'katha',
    description:
      'पूर्णिमा, संक्रांति, गृह प्रवेश, विवाह या परिवार के किसी भी शुभ अवसर पर संकल्प, षोडशोपचार पूजन, श्री सत्यनारायण कथा श्रवण एवं हवन-आरती।',
    highlights: [
      'गणेश, कलश व नवग्रह पूजन सहित कथा',
      'सपरिवार संकल्प व प्रसाद अर्पण विधि',
      'शुभ अवसरों व वार्षिक पूजन हेतु उपयुक्त',
    ],
  },
  {
    id: 'rudrabhishek',
    number: '06.',
    title: 'भगवान शिव का रुद्राभिषेक',
    shortTitle: 'रुद्राभिषेक',
    price: 1100,
    duration: '2 घंटे',
    category: 'शिव आराधना एवं अनुष्ठान',
    iconKey: 'rudra',
    description:
      'शुक्ल यजुर्वेदीय रुद्राष्टाध्यायी मंत्रों के साथ पार्थिव अथवा मंदिर शिवलिंग पर दुग्ध, पंचामृत, गन्ने के रस व गंगाजल द्वारा विधिपूर्वक रुद्राभिषेक।',
    highlights: [
      'शुद्ध यजुर्वेदीय रुद्राष्टाध्यायी पाठ',
      'मनोकामना अनुसार अभिषेक द्रव्य चयन',
      'श्रावण, प्रदोष, महाशिवरात्रि व सोमवार विशेष',
    ],
  },
  {
    id: 'vastu-dosh-nivaran',
    number: '07.',
    title: 'वास्तु दोष निवारण एवं धार्मिक उपाय',
    shortTitle: 'वास्तु दोष निवारण',
    price: 1100,
    duration: '60 मिनट',
    category: 'गृह एवं व्यापार वास्तु',
    iconKey: 'vastu',
    description:
      'नवनिर्माण नक्शा परीक्षण, मकान, दुकान या कार्यालय के दिशा दोषों का बिना तोड़-फोड़ के वैदिक वास्तु परीक्षण एवं व्यावहारिक धार्मिक समाधान।',
    highlights: [
      'मुख्य द्वार, ईशान कोण, रसोई व पूजा कक्ष जाँच',
      'बिना तोड़-फोड़ के संतुलित वास्तु समाधान',
      'गृह, भूखंड व व्यवसाय वृद्धि मार्गदर्शन',
    ],
    image: OFFICE_INFO.vastuImage,
  },
  {
    id: 'sabhi-puja-paath',
    number: '08.',
    title: 'सभी प्रकार के वैदिक पूजा-पाठ, नामकरण एवं जन्म कुंडली',
    shortTitle: 'सभी पूजा-पाठ व कुंडली',
    price: 501,
    duration: '45 मिनट / अनुष्ठान अनुसार',
    category: 'संपूर्ण ज्योतिष व धार्मिक अनुष्ठान',
    iconKey: 'puja',
    description:
      'संपूर्ण जन्म कुंडली विश्लेषण, शिशु नामकरण संस्कार, मुंडन, भूमि पूजन, नया व्यापार शुभारंभ मुहूर्त तथा सभी प्रकार के पारंपरिक वैदिक पूजा-पाठ एवं हवन।',
    highlights: [
      'संपूर्ण जन्म कुंडली एवं महादशा फलादेश',
      'नामकरण संस्कार, भूमि पूजन व शुभ मुहूर्त',
      'प्रत्यक्ष, फ़ोन व वीडियो परामर्श उपलब्ध',
    ],
  },
];

export const AUSPICIOUS_OCCASIONS = [
  {
    title: 'शुभ कार्य एवं शुभ मुहूर्त',
    detail: 'नया व्यापार, वाहन क्रय, भूमि पूजन व नामकरण हेतु शुद्ध पंचांग गणना।',
  },
  {
    title: 'विवाह एवं मांगलिक संस्कार',
    detail: 'कुंडली मिलान से लेकर पाणिग्रहण एवं सप्तपदी तक संपूर्ण वैदिक विधि।',
  },
  {
    title: 'गृह प्रवेश एवं धार्मिक आयोजन',
    detail: 'वास्तु शांति, श्री सत्यनारायण कथा एवं पारिवारिक मांगलिक अनुष्ठान।',
  },
  {
    title: 'विशेष पूजा एवं हवन',
    detail: 'रुद्राभिषेक, नवग्रह शांति, पितृ दोष निवारण एवं वैदिक शांति पाठ।',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'राजेंद्र प्रसाद खंडेलवाल',
    location: 'जयपुर, राजस्थान',
    profession: 'वस्त्र व्यवसायी',
    serviceCategory: 'वास्तु एवं व्यापार',
    date: 'जनवरी 2026',
    quote:
      'पिछले दो वर्षों से दुकान में निरंतर आर्थिक अवरोध आ रहा था। पंडित योगेश गर्ग शास्त्री जी ने कुंडली की शनि अंतर्दशा और दुकान के ईशान कोण का बिना किसी तोड़-फोड़ के सरल समाधान बताया।',
    outcome: '6 माह के भीतर व्यापार में स्थिरता और पुराने रुके हुए भुगतान प्राप्त हुए।',
  },
  {
    id: 't2',
    name: 'सुनीता देवी एवं महेश चौधरी',
    location: 'जोबनेर, जयपुर',
    profession: 'कृषि एवं विद्यालय प्रबंधन',
    serviceCategory: 'विवाह मिलान',
    date: 'दिसंबर 2025',
    quote:
      'पुत्री के विवाह हेतु दो प्रस्तावों में मांगलिक दोष को लेकर परिवार चिंतित था। पंडित जी ने शास्त्रोक्त परिहार स्पष्ट समझाकर उचित वर के चयन और संपूर्ण विवाह संस्कार में मार्गदर्शन दिया।',
    outcome: 'शुभ मुहूर्त में विवाह संपन्न हुआ और परिवार अत्यंत संतुष्ट है।',
  },
  {
    id: 't3',
    name: 'डॉ. अरविंद कुमार जोशी',
    location: 'अजमेर, राजस्थान',
    profession: 'चिकित्सक',
    serviceCategory: 'जन्म कुंडली',
    date: 'नवंबर 2025',
    quote:
      'अन्य स्थानों के विपरीत यहाँ कोई अनावश्यक भय या महंगे कर्मकांड नहीं बताए जाते। शास्त्री जी ने मेरी जन्म कुंडली की गुरु महादशा और स्थानांतरण योग का सटीक समय बताया।',
    outcome: 'बताए गए माह में ही राजकीय सेवा में मनचाहा स्थानांतरण हुआ।',
  },
  {
    id: 't4',
    name: 'पंकज सिंह शेखावत',
    location: 'सीकर, राजस्थान',
    profession: 'सिविल इंजीनियर',
    serviceCategory: 'वास्तु एवं व्यापार',
    date: 'फरवरी 2026',
    quote:
      'नए मकान के निर्माण से पहले ग्राम बस्सी नागा (कालवाड़) कार्यालय आकर नक्शे का वास्तु परीक्षण और बाद में गृह प्रवेश व वास्तु शांति पूजन करवाया। घर में अद्भुत सकारात्मक वातावरण बना है।',
    outcome: 'निर्माण एवं गृह प्रवेश बिना बाधा के समय पर पूर्ण हुआ।',
  },
  {
    id: 't5',
    name: 'अनीता शर्मा',
    location: 'नई दिल्ली',
    profession: 'बैंक अधिकारी',
    serviceCategory: 'जन्म कुंडली',
    date: 'अक्टूबर 2025',
    quote:
      'दिल्ली से ही ऑनलाइन बुकिंग करके वीडियो कॉल द्वारा परामर्श लिया। पंडित जी ने अत्यंत धैर्यपूर्वक सभी प्रश्न सुने और संतान की उच्च शिक्षा के लिए सटीक विषय व समय का मार्गदर्शन किया।',
    outcome: 'पुत्र का प्रतिष्ठित संस्थान में चयन और मानसिक चिंता का निवारण।',
  },
  {
    id: 't6',
    name: 'कमलेश कुमार अग्रवाल',
    location: 'किशनगढ़, राजस्थान',
    profession: 'मार्बल उद्यमी',
    serviceCategory: 'विवाह मिलान',
    date: 'जनवरी 2026',
    quote:
      'पुत्र के विवाह मिलान और विवाह लग्न शोधन हेतु शास्त्री जी से परामर्श लिया। उन्होंने न केवल गुण मिलान बल्कि दोनों की ग्रह दशाओं का तुलनात्मक विश्लेषण कर संपूर्ण लिखित विवरण दिया।',
    outcome: 'स्पष्ट निर्णय और संपूर्ण परिवार को पूर्ण संतोष प्राप्त हुआ।',
  },
];

export const TIME_SLOTS = [
  'प्रातः 9:00 – 11:00 बजे',
  'प्रातः 11:00 – दोपहर 1:00 बजे',
  'दोपहर 3:00 – सायं 5:00 बजे',
  'सायं 5:00 – 7:30 बजे',
];

export const CONSULTATION_MODES = [
  {
    id: 'office',
    label: 'कार्यालय भेंट (बस्सी नागा, कालवाड़, जोबनेर)',
    shortLabel: 'कार्यालय भेंट',
    detail: 'पंडित जी के समक्ष प्रत्यक्ष परामर्श / पूजा बुकिंग',
  },
  {
    id: 'phone',
    label: 'फ़ोन परामर्श (99822 26634)',
    shortLabel: 'फ़ोन परामर्श',
    detail: 'निश्चित समय पर सीधी दूरभाष वार्ता',
  },
  {
    id: 'video',
    label: 'वीडियो कॉल (WhatsApp)',
    shortLabel: 'वीडियो कॉल',
    detail: 'कहीं से भी आमने-सामने विस्तृत संवाद',
  },
] as const;
