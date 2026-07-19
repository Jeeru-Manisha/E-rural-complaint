import { prisma, Role, ComplaintStatus, NotificationChannel, NotificationStatus } from '../src/lib/prisma';

async function main() {
  console.log('Seeding GramaConnect AI database...');

  // 1. Seed Departments
  const departmentsData = [
    { name: 'Roads & Infrastructure', code: 'ROADS', description: 'Village roads, bridges, and street paving' },
    { name: 'Electricity & Energy', code: 'ELECT', description: 'Power grid lines, transformers, and streetlights' },
    { name: 'Water & Irrigation', code: 'WATER', description: 'Drinking water taps, borewells, and canal systems' },
    { name: 'Sanitation & Waste', code: 'SANIT', description: 'Drainage systems, waste collection, and public toilets' },
    { name: 'Agriculture & Livestock', code: 'AGRIC', description: 'Seeds distribution, subsidies, and veterinary services' },
    { name: 'Health & Primary Care', code: 'HEALTH', description: 'Primary health centers, medicine stock, and vaccination' },
    { name: 'Education & Schools', code: 'EDUC', description: 'Primary schools, learning resources, and midday meals' },
    { name: 'Pensions & Social Welfare', code: 'PENS', description: 'Old age, widow, and disability pension disbursements' },
    { name: 'Ration & Civil Supplies', code: 'RATION', description: 'Fair price shops, ration card issues, and grain supply' },
    { name: 'Transport & Connectivity', code: 'TRANS', description: 'Village bus routes, public transport connections' },
    { name: 'Housing & Schemes', code: 'HOUSE', description: 'Rural housing schemes (Awas Yojana) approvals' },
    { name: 'Police & Public Safety', code: 'POLICE', description: 'Law enforcement, dispute resolution, and local patrolling' },
    { name: 'Environment & Forest', code: 'ENVIR', description: 'Social forestry, pollution check, and lake preservation' }
  ];

  const departments = [];
  for (const dept of departmentsData) {
    const createdDept = await prisma.department.upsert({
      where: { code: dept.code },
      update: {},
      create: dept
    });
    departments.push(createdDept);
  }
  console.log(`Seeded ${departments.length} departments.`);

  // 2. Seed Villages
  const villagesData = [
    { name: 'Ramapuram', district: 'Anantapur', state: 'Andhra Pradesh', population: 2450 },
    { name: 'Kanakapura', district: 'Ramanagara', state: 'Karnataka', population: 3120 },
    { name: 'Dharmapuri Village', district: 'Dharmapuri', state: 'Tamil Nadu', population: 1890 },
    { name: 'Pipri', district: 'Wardha', state: 'Maharashtra', population: 4200 },
    { name: 'Gopalpur', district: 'Ganjam', state: 'Odia', population: 2800 },
    { name: 'Shivalik Gram', district: 'Solan', state: 'Himachal Pradesh', population: 1200 }
  ];

  const villages = [];
  for (const vil of villagesData) {
    const createdVil = await prisma.village.create({
      data: vil
    });
    villages.push(createdVil);
  }
  console.log(`Seeded ${villages.length} villages.`);

  const ramapuram = villages.find(v => v.name === 'Ramapuram')!;
  const kanakapura = villages.find(v => v.name === 'Kanakapura')!;

  const roadsDept = departments.find(d => d.code === 'ROADS')!;
  const waterDept = departments.find(d => d.code === 'WATER')!;
  const electDept = departments.find(d => d.code === 'ELECT')!;

  // 3. Seed Users for each Role
  // Password hashes are representations (e.g., hashed 'password123')
  const usersData = [
    {
      name: 'Ramesh Kumar',
      phone: '9876543210',
      email: 'ramesh.citizen@gramaconnect.gov.in',
      aadhaar: '123456789012',
      role: Role.CITIZEN,
      villageId: ramapuram.id,
      passwordHash: '$2b$10$wKkG90g4f1F1T6oT8eWbZe1P5s0zJ22.4jZ7.rG0LdD5UjG0y/J9S'
    },
    {
      name: 'Kiran Gowda',
      phone: '8765432109',
      email: 'kiran.village@gramaconnect.gov.in',
      role: Role.VILLAGE_OFFICER,
      villageId: kanakapura.id,
      passwordHash: '$2b$10$wKkG90g4f1F1T6oT8eWbZe1P5s0zJ22.4jZ7.rG0LdD5UjG0y/J9S'
    },
    {
      name: 'Anjali Sharma',
      phone: '7654321098',
      email: 'anjali.dept@gramaconnect.gov.in',
      role: Role.DEPARTMENT_OFFICER,
      departmentId: waterDept.id,
      passwordHash: '$2b$10$wKkG90g4f1F1T6oT8eWbZe1P5s0zJ22.4jZ7.rG0LdD5UjG0y/J9S'
    },
    {
      name: 'Dr. Vikram Reddy',
      phone: '6543210987',
      email: 'vikram.district@gramaconnect.gov.in',
      role: Role.DISTRICT_OFFICER,
      passwordHash: '$2b$10$wKkG90g4f1F1T6oT8eWbZe1P5s0zJ22.4jZ7.rG0LdD5UjG0y/J9S'
    },
    {
      name: 'Sneha Patil',
      phone: '5432109876',
      email: 'sneha.state@gramaconnect.gov.in',
      role: Role.STATE_ADMIN,
      passwordHash: '$2b$10$wKkG90g4f1F1T6oT8eWbZe1P5s0zJ22.4jZ7.rG0LdD5UjG0y/J9S'
    },
    {
      name: 'Aditya Sen',
      phone: '9999999999',
      email: 'superadmin@gramaconnect.gov.in',
      role: Role.SUPER_ADMIN,
      passwordHash: '$2b$10$wKkG90g4f1F1T6oT8eWbZe1P5s0zJ22.4jZ7.rG0LdD5UjG0y/J9S'
    }
  ];

  const users = [];
  for (const u of usersData) {
    const createdUser = await prisma.user.upsert({
      where: { email: u.email },
      update: {},
      create: u
    });
    users.push(createdUser);
  }
  console.log(`Seeded ${users.length} user roles.`);

  // 4. Seed Mock Complaints
  const mockComplaints = [
    {
      citizenName: 'Ramesh Kumar',
      citizenPhone: '9876543210',
      citizenEmail: 'ramesh.citizen@gramaconnect.gov.in',
      citizenAadhaar: '123456789012',
      villageId: ramapuram.id,
      departmentId: waterDept.id,
      subject: 'Drinking water pipeline leakage at Ward 3',
      description: 'The main drinking water pipe supplying Ward 3 has cracked. Thousands of liters of water are being wasted, and the streets are flooded. We have had no drinking water supply for the past 2 days.',
      category: 'Water & Irrigation',
      priority: 'High',
      incidentDate: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000), // 4 days ago
      status: ComplaintStatus.PROCESSING,
      gpsLat: 14.6819,
      gpsLng: 77.6006,
      aiAnalyses: {
        create: {
          sentiment: 'Urgent',
          urgencyScore: 82,
          categoryDetected: 'Water & Irrigation',
          detectedLanguage: 'Telugu',
          englishTranslation: 'The drinking water pipeline has burst in Ramapuram Ward 3, wasting water and disrupting supply for two days.',
          summaryLines: 'Drinking water leakage at Ward 3 has disrupted supply for 2 days. Streets are flooded, urgent repairs needed.',
          isBlurryOrFake: false,
          ocrTextExtracted: ''
        }
      },
      statusLogs: {
        create: [
          { status: ComplaintStatus.SUBMITTED, comments: 'Grievance submitted successfully via web portal.' },
          { status: ComplaintStatus.VERIFIED, comments: 'Village Officer Kiran Gowda verified the location and severity of the leakage.' },
          { status: ComplaintStatus.ASSIGNED, comments: 'System automatically routed to Water & Irrigation Department.' }
        ]
      }
    },
    {
      citizenName: 'Devi Prasad',
      citizenPhone: '9440123456',
      citizenEmail: 'devi.prasad@example.com',
      villageId: ramapuram.id,
      departmentId: electDept.id,
      subject: 'Frequent electricity surges blowing home appliances',
      description: 'Since last Monday, we are experiencing severe voltage fluctuations. Yesterday, my refrigerator compressor and three LED bulbs blew out. This is a common issue affecting the entire school lane.',
      category: 'Electricity & Energy',
      priority: 'Medium',
      incidentDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000), // 6 days ago
      status: ComplaintStatus.SUBMITTED,
      gpsLat: 14.6828,
      gpsLng: 77.6012,
      aiAnalyses: {
        create: {
          sentiment: 'Angry',
          urgencyScore: 65,
          categoryDetected: 'Electricity & Energy',
          detectedLanguage: 'Hindi',
          englishTranslation: 'Severe voltage fluctuations on the school lane since Monday are blowing out refrigerator compressors and home appliances.',
          summaryLines: 'Electricity fluctuations and voltage surges are damaging household appliances in the school lane.',
          isBlurryOrFake: false
        }
      },
      statusLogs: {
        create: [
          { status: ComplaintStatus.SUBMITTED, comments: 'Grievance filed. Voice transcription translated successfully.' }
        ]
      }
    },
    {
      citizenName: 'Hanumanthappa M.',
      citizenPhone: '9110789012',
      citizenEmail: 'hanumanth@example.com',
      villageId: kanakapura.id,
      departmentId: roadsDept.id,
      subject: 'Pothole damage causing multiple motorcycle accidents near main arch',
      description: 'The main road connection near the Kanakapura entry arch has developed 3 huge potholes. Two days ago, a school teacher fell off his bike and broke his collarbone. Immediate patch work is required.',
      category: 'Roads & Infrastructure',
      priority: 'Critical',
      incidentDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      status: ComplaintStatus.RESOLVED,
      gpsLat: 12.5458,
      gpsLng: 77.4215,
      aiAnalyses: {
        create: {
          sentiment: 'Critical',
          urgencyScore: 94,
          categoryDetected: 'Roads & Infrastructure',
          detectedLanguage: 'Kannada',
          englishTranslation: 'Huge potholes near the main arch are causing severe bike accidents, including a teacher who broke his collarbone.',
          summaryLines: 'Dangerous potholes near main entry arch are causing accidents; immediate repair is required.',
          isBlurryOrFake: false
        }
      },
      statusLogs: {
        create: [
          { status: ComplaintStatus.SUBMITTED, comments: 'Submitted with image attachment.' },
          { status: ComplaintStatus.VERIFIED, comments: 'Kiran Gowda verified the location and forwarded to District Head.' },
          { status: ComplaintStatus.ASSIGNED, comments: 'Routed to Roads & Infrastructure Division.' },
          { status: ComplaintStatus.PROCESSING, comments: 'Road crew dispatched to fill the pothole with cold mix asphalt.' },
          { status: ComplaintStatus.RESOLVED, comments: 'Potholes filled. Paving completed and verified by Dept Officer.', evidenceUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=600' }
        ]
      }
    }
  ];

  for (const comp of mockComplaints) {
    await prisma.complaint.create({
      data: comp
    });
  }

  console.log('Seeding finished successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
