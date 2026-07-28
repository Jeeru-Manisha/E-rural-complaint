import { Department, Village, User, Grievance, WelfareScheme } from '../types';

export const INITIAL_DEPARTMENTS: Department[] = [
  { id: 'd1', name: 'Roads & Infrastructure', code: 'ROADS', description: 'Village roads, bridges, street paving, and culverts' },
  { id: 'd2', name: 'Electricity & Energy', code: 'ELECT', description: 'Power grid lines, transformers, sub-stations, and streetlights' },
  { id: 'd3', name: 'Water & Irrigation', code: 'WATER', description: 'Drinking water taps, borewells, canal water, and overhead tanks' },
  { id: 'd4', name: 'Sanitation & Waste Management', code: 'SANIT', description: 'Drainage clearing, dry/wet waste collection, and public sanitation' },
  { id: 'd5', name: 'Agriculture & Livestock', code: 'AGRIC', description: 'Seeds, fertilizer subsidies, soil testing, and veterinary care' },
  { id: 'd6', name: 'Health & Primary Care', code: 'HEALTH', description: 'Primary health centers, medicine availability, and immunization' },
  { id: 'd7', name: 'Education & Schools', code: 'EDUC', description: 'Government primary/high schools, classroom equipment, and midday meals' },
  { id: 'd8', name: 'Pensions & Social Welfare', code: 'PENS', description: 'Old age, widow, and disability pension disbursements' },
  { id: 'd9', name: 'Ration & Civil Supplies', code: 'RATION', description: 'Fair price shops, ration card issues, and essential grain distribution' }
];

export const INITIAL_VILLAGES: Village[] = [
  { id: 'v1', name: 'Ramapuram', district: 'Anantapur', state: 'Andhra Pradesh', population: 2450 },
  { id: 'v2', name: 'Kanakapura', district: 'Ramanagara', state: 'Karnataka', population: 3120 },
  { id: 'v3', name: 'Dharmapuri', district: 'Dharmapuri', state: 'Tamil Nadu', population: 1890 },
  { id: 'v4', name: 'Pipri', district: 'Wardha', state: 'Maharashtra', population: 4200 },
  { id: 'v5', name: 'Gopalpur', district: 'Ganjam', state: 'Odisha', population: 2800 }
];

export const INITIAL_USERS: User[] = [
  { id: 'u1', name: 'Ramesh Kumar', phone: '9876543210', email: 'ramesh@gmail.com', role: 'CITIZEN', villageId: 'v1', status: 'ACTIVE' },
  { id: 'u2', name: 'Kiran Gowda', phone: '8765432109', email: 'kiran.vo@gramaconnect.gov.in', role: 'VILLAGE_OFFICER', villageId: 'v2', status: 'ACTIVE' },
  { id: 'u3', name: 'Anjali Sharma', phone: '7654321098', email: 'anjali.do@gramaconnect.gov.in', role: 'DEPARTMENT_OFFICER', departmentId: 'd3', status: 'ACTIVE' },
  { id: 'u4', name: 'Dr. Vikram Reddy', phone: '6543210987', email: 'vikram.dist@gramaconnect.gov.in', role: 'DISTRICT_OFFICER', status: 'ACTIVE' },
  { id: 'u5', name: 'Sneha Patil', phone: '5432109876', email: 'sneha.state@gramaconnect.gov.in', role: 'STATE_ADMIN', status: 'ACTIVE' },
  { id: 'u6', name: 'Aditya Sen', phone: '9999999999', email: 'superadmin@gramaconnect.gov.in', role: 'SUPER_ADMIN', status: 'ACTIVE' },
  { id: 'u7', name: 'Sanjay Kumar (Field Staff)', phone: '8888888888', email: 'sanjay.field@erural.gov.in', role: 'FIELD_EMPLOYEE', departmentId: 'd3', status: 'ACTIVE' },
  { id: 'u8', name: 'Minister Rajesh Rao', phone: '7777777777', email: 'minister@erural.gov.in', role: 'MINISTER', status: 'ACTIVE' }
];

export const INITIAL_COMPLAINTS: Grievance[] = [
  {
    id: 'GC-2026-9041',
    citizenName: 'Ramesh Kumar',
    citizenPhone: '9876543210',
    citizenEmail: 'ramesh@gmail.com',
    citizenAadhaar: '4820-1920-3040',
    villageId: 'v1',
    departmentId: 'd3',
    subject: 'Drinking water pipeline leakage at Ward 3',
    description: 'The main drinking water pipe supplying Ward 3 has cracked. Thousands of liters of water are being wasted, and the streets are flooded. We have had no drinking water supply for the past 2 days.',
    category: 'Water & Irrigation',
    priority: 'High',
    incidentDate: '2026-07-12',
    status: 'PROCESSING',
    gpsLat: 14.6819,
    gpsLng: 77.6006,
    imageUrl: 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?q=80&w=600',
    audioUrl: null,
    isDuplicate: false,
    duplicateOfId: null,
    createdAt: '2026-07-22T10:30:00Z',
    slaDueDate: '2026-07-24T10:30:00Z',
    isEscalated: true,
    aiAnalysis: {
      sentiment: 'Urgent',
      urgencyScore: 82,
      detectedLanguage: 'Telugu',
      englishTranslation: 'The drinking water pipeline has burst in Ramapuram Ward 3, wasting water and disrupting supply for two days.',
      summaryLines: 'Drinking water leakage at Ward 3 has disrupted supply for 2 days. Streets flooded, urgent repairs needed.',
      isBlurryOrFake: false,
      ocrTextExtracted: ''
    },
    statusLogs: [
      { id: 'l1', status: 'SUBMITTED', comments: 'Grievance submitted successfully via web portal.', timestamp: '2026-07-22T10:30:00Z', updater: 'System AI' },
      { id: 'l2', status: 'VERIFIED', comments: 'Village Officer verified the location and severity of the leakage.', timestamp: '2026-07-22T14:15:00Z', updater: 'Kiran Gowda (Village Officer)' },
      { id: 'l3', status: 'ASSIGNED', comments: 'Routed automatically to Water & Irrigation Department.', timestamp: '2026-07-22T15:00:00Z', updater: 'System AI' },
      { id: 'l4', status: 'ESCALATED', comments: 'SLA target exceeded (48h). Escalated automatically to District Officer.', timestamp: '2026-07-24T11:00:00Z', updater: 'SLA Escalation Engine' }
    ],
    feedback: null
  },
  {
    id: 'GC-2026-8812',
    citizenName: 'Devi Prasad',
    citizenPhone: '9440123456',
    citizenEmail: 'devi.prasad@example.com',
    citizenAadhaar: '9876-5432-1122',
    villageId: 'v1',
    departmentId: 'd2',
    subject: 'Frequent electricity surges blowing home appliances',
    description: 'Since last Monday, we are experiencing severe voltage fluctuations. Yesterday, my refrigerator compressor and three LED bulbs blew out. This is a common issue affecting the entire school lane.',
    category: 'Electricity & Energy',
    priority: 'Medium',
    incidentDate: '2026-07-20',
    status: 'SUBMITTED',
    gpsLat: 14.6828,
    gpsLng: 77.6012,
    imageUrl: null,
    audioUrl: null,
    isDuplicate: false,
    duplicateOfId: null,
    createdAt: '2026-07-24T15:20:00Z',
    slaDueDate: '2026-07-27T15:20:00Z',
    isEscalated: false,
    aiAnalysis: {
      sentiment: 'Angry',
      urgencyScore: 65,
      detectedLanguage: 'Hindi',
      englishTranslation: 'Severe voltage fluctuations on the school lane since Monday are blowing out refrigerator compressors and home appliances.',
      summaryLines: 'Electricity fluctuations and voltage surges are damaging household appliances in the school lane.',
      isBlurryOrFake: false,
      ocrTextExtracted: ''
    },
    statusLogs: [
      { id: 'l5', status: 'SUBMITTED', comments: 'Grievance filed. Voice transcription translated successfully.', timestamp: '2026-07-24T15:20:00Z', updater: 'System AI' }
    ],
    feedback: null
  },
  {
    id: 'GC-2026-7244',
    citizenName: 'Hanumanthappa M.',
    citizenPhone: '9110789012',
    citizenEmail: 'hanumanth@example.com',
    citizenAadhaar: null,
    villageId: 'v2',
    departmentId: 'd1',
    subject: 'Pothole damage causing multiple motorcycle accidents near main arch',
    description: 'The main road connection near the Kanakapura entry arch has developed 3 huge potholes. Two days ago, a school teacher fell off his bike and broke his collarbone. Immediate patch work is required.',
    category: 'Roads & Infrastructure',
    priority: 'Critical',
    incidentDate: '2026-07-18',
    status: 'RESOLVED',
    gpsLat: 12.5458,
    gpsLng: 77.4215,
    imageUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=600',
    audioUrl: null,
    isDuplicate: false,
    duplicateOfId: null,
    createdAt: '2026-07-18T08:00:00Z',
    slaDueDate: '2026-07-19T08:00:00Z',
    isEscalated: false,
    aiAnalysis: {
      sentiment: 'Critical',
      urgencyScore: 94,
      detectedLanguage: 'Kannada',
      englishTranslation: 'Huge potholes near the main arch are causing severe bike accidents, including a teacher who broke his collarbone.',
      summaryLines: 'Dangerous potholes near main entry arch are causing accidents; immediate repair is required.',
      isBlurryOrFake: false,
      ocrTextExtracted: ''
    },
    statusLogs: [
      { id: 'l6', status: 'SUBMITTED', comments: 'Submitted with image attachment.', timestamp: '2026-07-18T08:00:00Z', updater: 'System AI' },
      { id: 'l7', status: 'VERIFIED', comments: 'Kiran Gowda verified the location and forwarded to District Head.', timestamp: '2026-07-18T11:00:00Z', updater: 'Kiran Gowda (Village Officer)' },
      { id: 'l8', status: 'ASSIGNED', comments: 'Routed to Roads & Infrastructure Division.', timestamp: '2026-07-18T11:30:00Z', updater: 'System AI' },
      { id: 'l9', status: 'PROCESSING', comments: 'Road crew dispatched to fill the pothole with cold mix asphalt.', timestamp: '2026-07-19T09:00:00Z', updater: 'Department Officer' },
      { id: 'l10', status: 'RESOLVED', comments: 'Potholes filled. Paving completed and verified by Department Officer.', timestamp: '2026-07-19T16:45:00Z', updater: 'Anjali Sharma (Dept Officer)', resolutionProofUrl: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b2?q=80&w=600' }
    ],
    feedback: { rating: 5, comments: 'Thank you for the quick action! The road is completely repaired and safe now.' }
  }
];

export const INITIAL_SCHEMES: WelfareScheme[] = [
  {
    id: 'sch-1',
    name: 'PM Kisan Samman Nidhi',
    shortCode: 'PM-KISAN',
    department: 'Agriculture & Livestock',
    benefitAmount: '₹6,000 / year (in 3 equal installments)',
    description: 'Financial support to small and marginal farmer families holding cultivable land.',
    eligibilityCriteria: [
      'Must own land up to 2 hectares in land records',
      'Must possess valid Aadhaar card and active bank account',
      'Should not be an institutional landholder or tax payee'
    ],
    documentsRequired: ['Aadhaar Card', 'Land Holding Record (Pahani / Khatian)', 'Bank Passbook Copy'],
    applicationUrl: 'https://pmkisan.gov.in'
  },
  {
    id: 'sch-2',
    name: 'Jal Jeevan Mission (Har Ghar Jal)',
    shortCode: 'JAL-JEEVAN',
    department: 'Water & Irrigation',
    benefitAmount: 'Free Tap Water Connection to every rural household',
    description: 'Ensuring Functional Household Tap Connections (FHTC) to every rural home with clean drinking water.',
    eligibilityCriteria: [
      'Must reside in a designated rural village',
      'Current residence must lack a functional piped water connection'
    ],
    documentsRequired: ['Aadhaar Card', 'Address Proof (Ration Card or Electricity Bill)'],
    applicationUrl: 'https://jaljeevanmission.gov.in'
  },
  {
    id: 'sch-3',
    name: 'MGNREGA Rural Employment Scheme',
    shortCode: 'MGNREGA',
    department: 'Roads & Infrastructure',
    benefitAmount: 'Guaranteed 100 days of wage employment per year',
    description: 'Enhancing livelihood security in rural areas by providing wage work for public works.',
    eligibilityCriteria: [
      'Adult members of any rural household willing to do unskilled manual work',
      'Must reside within the Gram Panchayat jurisdiction'
    ],
    documentsRequired: ['Job Card Application Form', 'Aadhaar Card', 'Passport Photograph'],
    applicationUrl: 'https://nrega.nic.in'
  },
  {
    id: 'sch-4',
    name: 'Pradhan Mantri Awaas Yojana (Gramin)',
    shortCode: 'PMAY-G',
    department: 'Pensions & Social Welfare',
    benefitAmount: '₹1,200,00 to ₹1,30,000 construction subsidy',
    description: 'Financial assistance for construction of pucca houses for homeless and kutcha house dwellers.',
    eligibilityCriteria: [
      'Households living in zero, one or two-room houses with kutcha wall/roof',
      'Must be listed in SECC census or Gram Sabha verified beneficiary list'
    ],
    documentsRequired: ['Aadhaar Card', 'Bank Account details', 'Land document / Housing site certificate'],
    applicationUrl: 'https://pmayg.nic.in'
  }
];
