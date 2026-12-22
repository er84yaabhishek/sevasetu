export interface Service {
  id: number
  title: string
  category: 'Identity' | 'Certificates' | 'Government' | 'Other'
  icon: string
  description: string
  tag: string
  officialUrl: string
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
    officialUrl: 'https://uidai.gov.in/'
  },
  {
    id: 2,
    title: 'PAN Card Services',
    category: 'Identity',
    icon: '💳',
    description: 'Get guidance for PAN application, correction and other services through authorised portals.',
    tag: 'Popular',
    officialUrl: 'https://www.incometax.gov.in/'
  },
  {
    id: 3,
    title: 'Voter ID Services',
    category: 'Identity',
    icon: '🗳️',
    description: 'Explore voter registration, electoral roll and voter information services.',
    tag: 'Identity',
    officialUrl: 'https://voters.eci.gov.in/'
  },
  {
    id: 4,
    title: 'Income Certificate',
    category: 'Certificates',
    icon: '📄',
    description:
      'Understand the application process and documents generally needed for an income certificate in your state.',
    tag: 'Certificate',
    officialUrl: 'https://edistrict.up.gov.in/'
  },
  {
    id: 5,
    title: 'Caste Certificate',
    category: 'Certificates',
    icon: '📑',
    description: 'Find state-specific information about caste certificate applications and verification.',
    tag: 'Certificate',
    officialUrl: 'https://edistrict.up.gov.in/'
  },
  {
    id: 6,
    title: 'Domicile Certificate',
    category: 'Certificates',
    icon: '🏡',
    description: 'Read about residence or domicile certificate application steps and official resources.',
    tag: 'Certificate',
    officialUrl: 'https://edistrict.up.gov.in/'
  },
  {
    id: 7,
    title: 'Government Job Forms',
    category: 'Government',
    icon: '🧑‍💼',
    description: 'Browse verified recruitment notifications, eligibility information and official application links.',
    tag: 'Forms',
    officialUrl: 'https://www.ncs.gov.in/'
  },
  {
    id: 8,
    title: 'Scholarship Forms',
    category: 'Government',
    icon: '🎓',
    description: 'Explore scholarship information, student eligibility and official application resources.',
    tag: 'Students',
    officialUrl: 'https://scholarships.gov.in/'
  },
  {
    id: 9,
    title: 'Ration Card Services',
    category: 'Government',
    icon: '🛒',
    description: 'Find state food and civil supplies department information and ration card resources.',
    tag: 'Public service',
    officialUrl: 'https://fcs.up.gov.in/'
  },
  {
    id: 10,
    title: 'Online Bill Payment',
    category: 'Other',
    icon: '💡',
    description: 'Find official electricity, water and other utility payment portals for your region.',
    tag: 'Utility',
    officialUrl: 'https://uppcl.org/'
  },
  {
    id: 11,
    title: 'Passport Information',
    category: 'Other',
    icon: '🌐',
    description: 'Get information about passport applications, appointments and official requirements.',
    tag: 'Travel',
    officialUrl: 'https://www.passportindia.gov.in/'
  },
  {
    id: 12,
    title: 'Driving Licence',
    category: 'Other',
    icon: '🚗',
    description: 'Explore learner and driving licence services through the official Parivahan portal.',
    tag: 'Transport',
    officialUrl: 'https://parivahan.gov.in/'
  }
]

export const serviceCategories = ['All', 'Identity', 'Certificates', 'Government', 'Other'] as const
