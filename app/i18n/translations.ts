export type Locale = 'en' | 'hi'

// ---------- English ----------
const en = {
  meta: {
    title: 'SevaSetu — Digital Services Portal',
    description:
      'SevaSetu — find government and digital services, explore welfare schemes and get application assistance in one place.'
  },
  topbar: {
    welcome: 'Welcome to SevaSetu Digital Services Portal',
    track: 'Track Application',
    support: 'Help & Support'
  },
  nav: {
    home: 'Home',
    services: 'All Services',
    schemes: 'Schemes',
    updates: 'Latest Updates',
    about: 'About Us',
    contact: 'Contact',
    explore: 'Explore Services',
    menu: 'Open menu',
    brandSub: 'Digital Services',
    langButton: 'हिंदी',
    langAria: 'Switch website language to Hindi'
  },
  hero: {
    badge: 'Your one-stop digital assistance centre',
    title1: 'Government & Digital Services,',
    title2: 'Made Simple.',
    subtitle:
      'Find useful services, explore public welfare schemes and get assistance with online applications — all in one place.',
    browse: 'Browse Services',
    track: 'Track Request',
    checks: ['Easy service discovery', 'Clear information', 'Application assistance']
  },
  search: {
    label: 'What are you looking for?',
    title: 'Search Services',
    placeholder: 'Search Aadhaar, PAN, certificate...',
    button: 'Search',
    popular: 'Popular searches',
    chips: [
      { q: 'Aadhaar', label: 'Aadhaar' },
      { q: 'PAN', label: 'PAN Card' },
      { q: 'Income', label: 'Income Certificate' },
      { q: 'Scholarship', label: 'Scholarship' }
    ],
    stats: [
      { value: '24/7', label: 'Browse anytime' },
      { value: '50+', label: 'Service listings*' },
      { value: 'Easy', label: 'To get started' }
    ],
    note: '*Illustrative template figures. Replace with verified live data.'
  },
  highlights: [
    { title: 'Form Assistance', subtitle: 'Application guidance' },
    { title: 'Scheme Updates', subtitle: 'Public information' },
    { title: 'Local Support', subtitle: 'Help when needed' },
    { title: 'Status Tracking', subtitle: 'Check your request' }
  ],
  services: {
    eyebrow: 'Explore our services',
    title: 'Popular Digital Services',
    desc: 'Browse service information and request assistance from one convenient place.',
    viewAll: 'View all services',
    details: 'View details',
    noResults: 'No services found. Try another search.',
    categories: {
      All: 'All Services',
      Identity: 'Identity',
      Certificates: 'Certificates',
      Government: 'Government',
      Other: 'Other'
    }
  },
  schemes: {
    eyebrow: 'Public welfare information',
    title: 'Government Schemes',
    desc: 'Discover scheme details, eligibility and official application sources.',
    seeUpdates: 'See latest updates',
    official: 'Official website',
    note: 'Scheme availability, eligibility and deadlines can change. Always verify details on the official government portal.',
    items: [
      {
        badge: 'Agriculture',
        title: 'PM-KISAN',
        desc: 'Information about farmer support benefits, eligibility and official status services.'
      },
      {
        badge: 'Housing',
        title: 'PMAY',
        desc: 'Explore official housing scheme information and application resources.'
      },
      {
        badge: 'Education',
        title: 'National Scholarship Portal',
        desc: 'Find scholarship notices, application guidance and official student resources.'
      }
    ]
  },
  updates: {
    eyebrow: 'Stay informed',
    title: 'Latest Updates',
    items: [
      {
        label: 'ANNOUNCEMENT',
        title: 'New application and service notices',
        desc: 'Add verified announcements and their official source links from your admin panel.'
      },
      {
        label: 'IMPORTANT DATES',
        title: 'Upcoming form deadlines',
        desc: 'Publish closing dates only after confirming them on the relevant official portal.'
      },
      {
        label: 'HELPFUL GUIDE',
        title: 'Documents to keep ready',
        desc: 'Show a service-wise document checklist and explain how customer data is handled.'
      }
    ]
  },
  track: {
    eyebrow: 'Application support',
    title: 'Track Your Request',
    desc: 'Enter the reference number shared by our service desk to check your request status.',
    label: 'Application / Reference Number',
    placeholder: 'e.g. SS-2026-00125',
    button: 'Check Status',
    demo: (value: string) =>
      `Demo mode: reference “${value}” was entered. Connect this form to your backend API to retrieve the real application status.`,
    note: 'Demo only: connect this form to your application-status API.'
  },
  steps: {
    eyebrow: 'Simple process',
    title: 'How It Works',
    desc: 'A clear process helps visitors understand what happens after they submit a request.',
    step: 'Step',
    items: [
      { title: 'Choose a Service', desc: 'Find the service and read its requirements, fees and official process.' },
      { title: 'Submit a Request', desc: 'Share the minimum information needed through a secure request form.' },
      { title: 'Get Assistance', desc: 'Our team contacts you with next steps and a reference number.' }
    ]
  },
  location: {
    eyebrow: 'Visit us',
    title: 'Find Us',
    button: 'Open in Google Maps',
    iframeTitle: 'Google Map'
  },
  ctaBlock: {
    title: 'Need help finding the right service?',
    desc: 'Contact our support team for information about available services and the application process.',
    button: 'Contact Support'
  },
  footer: {
    desc: 'A digital service information and assistance portal. We help visitors discover services and understand the steps involved in applying through the appropriate official channels.',
    quickLinks: 'Quick Links',
    links: {
      services: 'All Services',
      schemes: 'Government Schemes',
      updates: 'Latest Updates',
      track: 'Track Request',
      location: 'Location'
    },
    contact: 'Contact Details',
    ownerLabel: 'Owner & Admin',
    mapsSuffix: 'Google Maps',
    hours: 'Mon – Sat, 10:00 AM – 6:00 PM',
    rights: 'All rights reserved.',
    legal: { privacy: 'Privacy Policy', terms: 'Terms & Conditions' }
  },
  modal: {
    eyebrow: 'Service information',
    before: 'Before you proceed:',
    beforeText: 'Check eligibility, required documents, fees and the official portal. Availability and rules may change.',
    visit: 'Visit official portal',
    close: 'Close'
  },
  chat: {
    title: 'AI Assistant',
    online: 'Online',
    typing: 'Typing…',
    greeting: "Hello! 👋 I'm the AI assistant for this website. Ask me anything about services, schemes or this website.",
    suggestions: [
      'Tell me about Aadhaar services',
      'How do I fill a scholarship form?',
      'What is needed for an income certificate?'
    ],
    waHelp: 'No answer? Chat with {owner} (Admin) on WhatsApp',
    waCta: 'Chat with {owner} (Admin) on WhatsApp',
    waStatus: 'Available on WhatsApp',
    waPanelText:
      'The AI assistant is not available on this version of the site. Pick a question below or message {owner} (Admin) directly on WhatsApp.',
    placeholder: 'Type your message…',
    open: 'Open AI chat',
    close: 'Close AI chat',
    closePanel: 'Close chat',
    errorTitle: 'No response received.',
    errorHint: 'If you changed the key or settings, restart the server',
    retry: 'Retry',
    stop: 'Stop generating',
    send: 'Send message'
  }
}

export type Dict = typeof en

// ---------- Hindi ----------
const hi: Dict = {
  meta: {
    title: 'SevaSetu — डिजिटल सेवा पोर्टल',
    description:
      'SevaSetu — सरकारी और डिजिटल सेवाएँ खोजें, कल्याण योजनाओं की जानकारी लें और ऑनलाइन आवेदन में सहायता पाएँ — सब एक जगह।'
  },
  topbar: {
    welcome: 'SevaSetu डिजिटल सेवा पोर्टल में आपका स्वागत है',
    track: 'आवेदन ट्रैक करें',
    support: 'सहायता व संपर्क'
  },
  nav: {
    home: 'होम',
    services: 'सभी सेवाएँ',
    schemes: 'योजनाएँ',
    updates: 'नई अपडेट',
    about: 'हमारे बारे में',
    contact: 'संपर्क',
    explore: 'सेवाएँ देखें',
    menu: 'मेन्यू खोलें',
    brandSub: 'डिजिटल सेवाएँ',
    langButton: 'English',
    langAria: 'Switch website language to English'
  },
  hero: {
    badge: 'आपका वन-स्टॉप डिजिटल सहायता केंद्र',
    title1: 'सरकारी और डिजिटल सेवाएँ,',
    title2: 'अब आसान।',
    subtitle:
      'उपयोगी सेवाएँ खोजें, जन कल्याण योजनाओं की जानकारी लें और ऑनलाइन आवेदन में सहायता पाएँ — सब एक ही जगह।',
    browse: 'सेवाएँ देखें',
    track: 'आवेदन ट्रैक करें',
    checks: ['सेवाओं की आसान खोज', 'स्पष्ट जानकारी', 'आवेदन में सहायता']
  },
  search: {
    label: 'आप क्या खोज रहे हैं?',
    title: 'सेवाएँ खोजें',
    placeholder: 'आधार, पैन, प्रमाण पत्र खोजें...',
    button: 'खोजें',
    popular: 'लोकप्रिय खोजें',
    chips: [
      { q: 'Aadhaar', label: 'आधार' },
      { q: 'PAN', label: 'पैन कार्ड' },
      { q: 'Income', label: 'आय प्रमाण पत्र' },
      { q: 'Scholarship', label: 'छात्रवृत्ति' }
    ],
    stats: [
      { value: '24/7', label: 'कभी भी देखें' },
      { value: '50+', label: 'सेवा लिस्टिंग*' },
      { value: 'आसान', label: 'शुरुआत करना' }
    ],
    note: '*उदाहरण के लिए दिए गए आँकड़े। इन्हें असली डेटा से बदलें।'
  },
  highlights: [
    { title: 'फॉर्म सहायता', subtitle: 'आवेदन में मार्गदर्शन' },
    { title: 'योजना अपडेट', subtitle: 'जन जानकारी' },
    { title: 'स्थानीय सहायता', subtitle: 'जरूरत पर मदद' },
    { title: 'स्टेटस ट्रैकिंग', subtitle: 'अपना आवेदन देखें' }
  ],
  services: {
    eyebrow: 'हमारी सेवाएँ देखें',
    title: 'लोकप्रिय डिजिटल सेवाएँ',
    desc: 'एक ही जगह से सेवा की जानकारी देखें और सहायता का अनुरोध करें।',
    viewAll: 'सभी सेवाएँ देखें',
    details: 'विवरण देखें',
    noResults: 'कोई सेवा नहीं मिली। दूसरा शब्द खोजकर देखें।',
    categories: {
      All: 'सभी सेवाएँ',
      Identity: 'पहचान',
      Certificates: 'प्रमाण पत्र',
      Government: 'सरकारी',
      Other: 'अन्य'
    }
  },
  schemes: {
    eyebrow: 'जन कल्याण जानकारी',
    title: 'सरकारी योजनाएँ',
    desc: 'योजनाओं की जानकारी, पात्रता और आधिकारिक आवेदन स्रोत देखें।',
    seeUpdates: 'नई अपडेट देखें',
    official: 'आधिकारिक वेबसाइट',
    note: 'योजना की उपलब्धता, पात्रता और समय-सीमा बदल सकती है। हमेशा आधिकारिक सरकारी पोर्टल पर जानकारी जांचें।',
    items: [
      {
        badge: 'कृषि',
        title: 'PM-KISAN',
        desc: 'किसान सहायता लाभ, पात्रता और आधिकारिक स्टेटस सेवाओं की जानकारी।'
      },
      {
        badge: 'आवास',
        title: 'PMAY',
        desc: 'आधिकारिक आवास योजना की जानकारी और आवेदन संसाधन देखें।'
      },
      {
        badge: 'शिक्षा',
        title: 'राष्ट्रीय छात्रवृत्ति पोर्टल',
        desc: 'छात्रवृत्ति सूचनाएँ, आवेदन मार्गदर्शन और आधिकारिक छात्र संसाधन।'
      }
    ]
  },
  updates: {
    eyebrow: 'जानकारी पाएँ',
    title: 'नई अपडेट',
    items: [
      {
        label: 'घोषणा',
        title: 'नई आवेदन और सेवा सूचनाएँ',
        desc: 'अपने एडमिन पैनल से सत्यापित घोषणाएँ और उनके आधिकारिक स्रोत लिंक जोड़ें।'
      },
      {
        label: 'जरूरी तारीखें',
        title: 'आने वाली फॉर्म डेडलाइन',
        desc: 'संबंधित आधिकारिक पोर्टल पर पुष्टि के बाद ही अंतिम तारीखें प्रकाशित करें।'
      },
      {
        label: 'उपयोगी गाइड',
        title: 'तैयार रखने वाले दस्तावेज़',
        desc: 'सेवा-वार दस्तावेज़ चेकलिस्ट दिखाएँ और बताएँ कि ग्राहक का डेटा कैसे संभाला जाता है।'
      }
    ]
  },
  track: {
    eyebrow: 'आवेदन सहायता',
    title: 'अपना आवेदन ट्रैक करें',
    desc: 'अपने अनुरोध की स्थिति देखने के लिए हमारी सेवा डेस्क द्वारा दिया गया संदर्भ नंबर दर्ज करें।',
    label: 'आवेदन / संदर्भ नंबर',
    placeholder: 'जैसे SS-2026-00125',
    button: 'स्थिति देखें',
    demo: (value: string) =>
      `डेमो मोड: संदर्भ “${value}” दर्ज किया गया। असली स्थिति के लिए इस फॉर्म को अपने बैकएंड API से जोड़ें।`,
    note: 'केवल डेमो: इस फॉर्म को अपने आवेदन-स्थिति API से जोड़ें।'
  },
  steps: {
    eyebrow: 'आसान प्रक्रिया',
    title: 'यह कैसे काम करता है',
    desc: 'स्पष्ट प्रक्रिया से आगंतुक समझ पाते हैं कि अनुरोध भेजने के बाद क्या होता है।',
    step: 'स्टेप',
    items: [
      { title: 'सेवा चुनें', desc: 'सेवा खोजें और उसकी शर्तें, शुल्क व आधिकारिक प्रक्रिया पढ़ें।' },
      { title: 'अनुरोध भेजें', desc: 'सुरक्षित अनुरोध फॉर्म के ज़रिए जरूरी कम जानकारी ही साझा करें।' },
      { title: 'सहायता पाएँ', desc: 'हमारी टीम अगले चरणों और संदर्भ नंबर के साथ आपसे संपर्क करती है।' }
    ]
  },
  location: {
    eyebrow: 'हमसे मिलें',
    title: 'हमारा पता',
    button: 'Google Maps में खोलें',
    iframeTitle: 'गूगल मैप'
  },
  ctaBlock: {
    title: 'सही सेवा खोजने में मदद चाहिए?',
    desc: 'उपलब्ध सेवाओं और आवेदन प्रक्रिया की जानकारी के लिए हमारी सहायता टीम से संपर्क करें।',
    button: 'सहायता से संपर्क करें'
  },
  footer: {
    desc: 'यह डिजिटल सेवा जानकारी और सहायता पोर्टल है। हम आगंतुकों को सेवाएँ खोजने और उचित आधिकारिक माध्यमों से आवेदन की प्रक्रिया समझने में मदद करते हैं।',
    quickLinks: 'त्वरित लिंक',
    links: {
      services: 'सभी सेवाएँ',
      schemes: 'सरकारी योजनाएँ',
      updates: 'नई अपडेट',
      track: 'आवेदन ट्रैक करें',
      location: 'स्थान'
    },
    contact: 'संपर्क विवरण',
    ownerLabel: 'मालिक और एडमिन',
    mapsSuffix: 'Google Maps',
    hours: 'सोम – शनि, सुबह 10:00 – शाम 6:00',
    rights: 'सर्वाधिकार सुरक्षित।',
    legal: { privacy: 'प्राइवेसी पॉलिसी', terms: 'नियम व शर्तें' }
  },
  modal: {
    eyebrow: 'सेवा जानकारी',
    before: 'आगे बढ़ने से पहले:',
    beforeText: 'पात्रता, जरूरी दस्तावेज़, शुल्क और आधिकारिक पोर्टल जांच लें। उपलब्धता और नियम बदल सकते हैं।',
    visit: 'आधिकारिक पोर्टल पर जाएँ',
    close: 'बंद करें'
  },
  chat: {
    title: 'AI सहायक',
    online: 'ऑनलाइन',
    typing: 'टाइप कर रहा है…',
    greeting: 'नमस्ते! 👋 मैं इस वेबसाइट का AI सहायक हूँ। सेवाओं, योजनाओं या इस वेबसाइट के बारे में कुछ भी पूछिए।',
    suggestions: [
      'आधार सेवाओं के बारे में बताइए',
      'छात्रवृत्ति फॉर्म कैसे भरें?',
      'आय प्रमाण पत्र के लिए क्या चाहिए?'
    ],
    waHelp: 'जवाब न मिले? {owner} (एडमिन) से WhatsApp पर बात करें',
    waCta: '{owner} (एडमिन) से WhatsApp पर बात करें',
    waStatus: 'WhatsApp पर उपलब्ध',
    waPanelText:
      'इस वर्शन में AI सहायक उपलब्ध नहीं है। नीचे कोई सवाल चुनें या सीधे WhatsApp पर {owner} (एडमिन) को संदेश भेजें।',
    placeholder: 'अपना संदेश लिखें…',
    open: 'AI चैट खोलें',
    close: 'AI चैट बंद करें',
    closePanel: 'चैट बंद करें',
    errorTitle: 'जवाब नहीं मिला।',
    errorHint: 'अगर key या सेटिंग बदली है तो सर्वर रीस्टार्ट करें',
    retry: 'फिर कोशिश करें',
    stop: 'जनरेट करना रोकें',
    send: 'संदेश भेजें'
  }
}

export const translations: Record<Locale, Dict> = { en, hi }

// Locale helpers usable outside Vue components (e.g. useHead in nuxt.config is not needed)
export function dictFor(locale: Locale): Dict {
  return translations[locale]
}
