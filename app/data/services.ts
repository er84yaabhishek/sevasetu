export interface Service {
  id: number
  title: string
  category: 'Identity' | 'Certificates' | 'Government' | 'Other'
  icon: string
  description: string
  tag: string
  officialUrl: string
  // Hindi text (shown when the site language is Hindi)
  titleHi: string
  descriptionHi: string
  tagHi: string
}

// Static demo data. Later replace with data fetched from your backend/API.
export const services: Service[] = [
  {
    id: 1,
    title: 'Aadhaar Services',
    category: 'Identity',
    icon: '🪪',
    description: 'Find information about Aadhaar-related services and authorised update or enrolment channels.',
    tag: 'Identity',
    officialUrl: 'https://uidai.gov.in/',
    titleHi: 'आधार सेवाएँ',
    descriptionHi: 'आधार से जुड़ी सेवाओं और अधिकृत अपडेट या नामांकन माध्यमों की जानकारी पाएँ।',
    tagHi: 'पहचान'
  },
  {
    id: 2,
    title: 'PAN Card Services',
    category: 'Identity',
    icon: '💳',
    description: 'Get guidance for PAN application, correction and other services through authorised portals.',
    tag: 'Popular',
    officialUrl: 'https://www.incometax.gov.in/',
    titleHi: 'पैन कार्ड सेवाएँ',
    descriptionHi: 'अधिकृत पोर्टलों के ज़रिए पैन आवेदन, सुधार और अन्य सेवाओं के लिए मार्गदर्शन पाएँ।',
    tagHi: 'लोकप्रिय'
  },
  {
    id: 3,
    title: 'Voter ID Services',
    category: 'Identity',
    icon: '🗳️',
    description: 'Explore voter registration, electoral roll and voter information services.',
    tag: 'Identity',
    officialUrl: 'https://voters.eci.gov.in/',
    titleHi: 'वोटर आईडी सेवाएँ',
    descriptionHi: 'मतदाता पंजीकरण, मतदाता सूची और मतदाता जानकारी सेवाएँ देखें।',
    tagHi: 'पहचान'
  },
  {
    id: 4,
    title: 'Income Certificate',
    category: 'Certificates',
    icon: '📄',
    description:
      'Understand the application process and documents generally needed for an income certificate in your state.',
    tag: 'Certificate',
    officialUrl: 'https://edistrict.up.gov.in/',
    titleHi: 'आय प्रमाण पत्र',
    descriptionHi: 'अपने राज्य में आय प्रमाण पत्र के आवेदन की प्रक्रिया और आम तौर पर जरूरी दस्तावेज़ समझें।',
    tagHi: 'प्रमाण पत्र'
  },
  {
    id: 5,
    title: 'Caste Certificate',
    category: 'Certificates',
    icon: '📑',
    description: 'Find state-specific information about caste certificate applications and verification.',
    tag: 'Certificate',
    officialUrl: 'https://edistrict.up.gov.in/',
    titleHi: 'जाति प्रमाण पत्र',
    descriptionHi: 'जाति प्रमाण पत्र के आवेदन और सत्यापन की राज्य-विशिष्ट जानकारी पाएँ।',
    tagHi: 'प्रमाण पत्र'
  },
  {
    id: 6,
    title: 'Domicile Certificate',
    category: 'Certificates',
    icon: '🏡',
    description: 'Read about residence or domicile certificate application steps and official resources.',
    tag: 'Certificate',
    officialUrl: 'https://edistrict.up.gov.in/',
    titleHi: 'निवास प्रमाण पत्र',
    descriptionHi: 'निवास प्रमाण पत्र के आवेदन चरणों और आधिकारिक संसाधनों के बारे में पढ़ें।',
    tagHi: 'प्रमाण पत्र'
  },
  {
    id: 7,
    title: 'Government Job Forms',
    category: 'Government',
    icon: '🧑‍💼',
    description: 'Browse verified recruitment notifications, eligibility information and official application links.',
    tag: 'Forms',
    officialUrl: 'https://www.ncs.gov.in/',
    titleHi: 'सरकारी नौकरी फॉर्म',
    descriptionHi: 'सत्यापित भर्ती सूचनाएँ, पात्रता जानकारी और आधिकारिक आवेदन लिंक देखें।',
    tagHi: 'फॉर्म'
  },
  {
    id: 8,
    title: 'Scholarship Forms',
    category: 'Government',
    icon: '🎓',
    description: 'Explore scholarship information, student eligibility and official application resources.',
    tag: 'Students',
    officialUrl: 'https://scholarships.gov.in/',
    titleHi: 'छात्रवृत्ति फॉर्म',
    descriptionHi: 'छात्रवृत्ति जानकारी, विद्यार्थी पात्रता और आधिकारिक आवेदन संसाधन देखें।',
    tagHi: 'विद्यार्थी'
  },
  {
    id: 9,
    title: 'Ration Card Services',
    category: 'Government',
    icon: '🛒',
    description: 'Find state food and civil supplies department information and ration card resources.',
    tag: 'Public service',
    officialUrl: 'https://fcs.up.gov.in/',
    titleHi: 'राशन कार्ड सेवाएँ',
    descriptionHi: 'राज्य खाद्य एवं नागरिक आपूर्ति विभाग की जानकारी और राशन कार्ड संसाधन पाएँ।',
    tagHi: 'जन सेवा'
  },
  {
    id: 10,
    title: 'Online Bill Payment',
    category: 'Other',
    icon: '💡',
    description: 'Find official electricity, water and other utility payment portals for your region.',
    tag: 'Utility',
    officialUrl: 'https://uppcl.org/',
    titleHi: 'ऑनलाइन बिल भुगतान',
    descriptionHi: 'अपने क्षेत्र के आधिकारिक बिजली, पानी और अन्य उपयोगिता भुगतान पोर्टल खोजें।',
    tagHi: 'उपयोगिता'
  },
  {
    id: 11,
    title: 'Passport Information',
    category: 'Other',
    icon: '🌐',
    description: 'Get information about passport applications, appointments and official requirements.',
    tag: 'Travel',
    officialUrl: 'https://www.passportindia.gov.in/',
    titleHi: 'पासपोर्ट जानकारी',
    descriptionHi: 'पासपोर्ट आवेदन, अपॉइंटमेंट और आधिकारिक शर्तों की जानकारी पाएँ।',
    tagHi: 'यात्रा'
  },
  {
    id: 12,
    title: 'Driving Licence',
    category: 'Other',
    icon: '🚗',
    description: 'Explore learner and driving licence services through the official Parivahan portal.',
    tag: 'Transport',
    officialUrl: 'https://parivahan.gov.in/',
    titleHi: 'ड्राइविंग लाइसेंस',
    descriptionHi: 'आधिकारिक परिवहन पोर्टल के ज़रिए लर्नर और ड्राइविंग लाइसेंस सेवाएँ देखें।',
    tagHi: 'परिवहन'
  }
]

export const serviceCategories = ['All', 'Identity', 'Certificates', 'Government', 'Other'] as const
