import { Router, Response } from 'express';
import prisma, { ComplaintStatus, Role, NotificationChannel, NotificationStatus } from '../lib/prisma';
import multer from 'multer';
import { AuthenticatedRequest, authenticateToken } from '../middleware/auth';

const router = Router();
const upload = multer({ dest: 'uploads/' });

// In-Memory Fallback Database for Grievances if PostgreSQL is offline
const SEED_COMPLAINTS_FALLBACK: any[] = [
  {
    id: "GC-2026-9041",
    citizenName: "Ramesh Kumar",
    citizenPhone: "9876543210",
    citizenEmail: "ramesh@gmail.com",
    citizenAadhaar: "4820-1920-3040",
    villageId: "v1",
    departmentId: "d3",
    subject: "Drinking water pipeline leakage at Ward 3",
    description: "The main drinking water pipe supplying Ward 3 has cracked. Thousands of liters of water are being wasted, and the streets are flooded. We have had no drinking water supply for the past 2 days.",
    category: "Water & Irrigation",
    priority: "High",
    incidentDate: new Date("2026-07-12T10:30:00Z"),
    status: "PROCESSING" as ComplaintStatus,
    audioUrl: null,
    imageUrl: "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?q=80&w=600",
    videoUrl: null,
    pdfUrl: null,
    gpsLat: 14.6819,
    gpsLng: 77.6006,
    isDuplicate: false,
    duplicateOfId: null,
    createdAt: new Date("2026-07-12T10:30:00Z"),
    updatedAt: new Date("2026-07-12T10:30:00Z"),
    statusLogs: [
      { id: "l1", status: "SUBMITTED" as ComplaintStatus, comments: "Grievance registered. AI auto-assigned to Department.", createdAt: new Date("2026-07-12T10:30:00Z") },
      { id: "l2", status: "VERIFIED" as ComplaintStatus, comments: "Village Officer verified leakage.", createdAt: new Date("2026-07-13T09:15:00Z") },
      { id: "l3", status: "PROCESSING" as ComplaintStatus, comments: "Assigned field employee.", createdAt: new Date("2026-07-13T10:00:00Z") }
    ],
    aiAnalyses: [
      {
        id: "ai1",
        sentiment: "Urgent",
        urgencyScore: 82,
        categoryDetected: "Water & Irrigation",
        detectedLanguage: "Telugu",
        englishTranslation: "The drinking water pipeline has burst in Ramapuram Ward 3, wasting water and disrupting supply for two days.",
        summaryLines: "Drinking water leakage at Ward 3 has disrupted supply for 2 days. Streets are flooded, urgent repairs needed.",
        isBlurryOrFake: false
      }
    ],
    feedback: []
  },
  {
    id: "GC-2026-8812",
    citizenName: "Devi Prasad",
    citizenPhone: "9440123456",
    citizenEmail: "devi.prasad@example.com",
    citizenAadhaar: "9876-5432-1122",
    villageId: "v1",
    departmentId: "d2",
    subject: "Frequent electricity surges blowing home appliances",
    description: "Since last Monday, we are experiencing severe voltage fluctuations. Yesterday, my refrigerator compressor and three LED bulbs blew out. This is a common issue affecting the entire school lane.",
    category: "Electricity & Energy",
    priority: "Medium",
    incidentDate: new Date("2026-07-14T15:20:00Z"),
    status: "SUBMITTED" as ComplaintStatus,
    audioUrl: null,
    imageUrl: null,
    videoUrl: null,
    pdfUrl: null,
    gpsLat: 14.6828,
    gpsLng: 77.6012,
    isDuplicate: false,
    duplicateOfId: null,
    createdAt: new Date("2026-07-14T15:20:00Z"),
    updatedAt: new Date("2026-07-14T15:20:00Z"),
    statusLogs: [
      { id: "l4", status: "SUBMITTED" as ComplaintStatus, comments: "Grievance registered. AI auto-assigned to Department.", createdAt: new Date("2026-07-14T15:20:00Z") }
    ],
    aiAnalyses: [
      {
        id: "ai2",
        sentiment: "Angry",
        urgencyScore: 65,
        categoryDetected: "Electricity & Energy",
        detectedLanguage: "Hindi",
        englishTranslation: "Severe voltage fluctuations on the school lane since Monday are blowing out refrigerator compressors and home appliances.",
        summaryLines: "Electricity fluctuations and voltage surges are damaging household appliances in the school lane.",
        isBlurryOrFake: false
      }
    ],
    feedback: []
  }
];

// File Complaint
router.post('/submit', upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'audio', maxCount: 1 },
  { name: 'video', maxCount: 1 },
  { name: 'pdf', maxCount: 1 }
]), async (req, res) => {
  const {
    citizenName, citizenPhone, citizenEmail, citizenAadhaar,
    villageId, subject, description, category, priority, incidentDate,
    gpsLat, gpsLng
  } = req.body;
  try {
    if (!citizenName || !citizenPhone || !citizenEmail || !villageId || !subject || !description || !category || !priority) {
      return res.status(400).json({ error: 'Missing required complaint parameters.' });
    }

    // Determine files if uploaded
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const imageUrl = files?.image ? `/uploads/${files.image[0].filename}` : null;
    const audioUrl = files?.audio ? `/uploads/${files.audio[0].filename}` : null;
    const videoUrl = files?.video ? `/uploads/${files.video[0].filename}` : null;
    const pdfUrl = files?.pdf ? `/uploads/${files.pdf[0].filename}` : null;

    // AI Classification (Simulated backend processing)
    const matchedDept = await prisma.department.findFirst({
      where: { name: { contains: category, mode: 'insensitive' } }
    }) || await prisma.department.findFirst({
      where: { code: 'ROADS' } // Fallback
    });

    // Check for Duplicates (simulated comparison of subjects in the same village)
    const existingComplaints = await prisma.complaint.findMany({
      where: { villageId, status: { notIn: [ComplaintStatus.CLOSED, ComplaintStatus.REJECTED] } }
    });
    
    let duplicateOfId: string | null = null;
    let isDuplicate = false;
    for (const comp of existingComplaints) {
      const isSim = subject.toLowerCase().includes(comp.subject.toLowerCase()) || 
                    comp.subject.toLowerCase().includes(subject.toLowerCase());
      if (isSim) {
        duplicateOfId = comp.id;
        isDuplicate = true;
        break;
      }
    }

    // AI Summary, Sentiment, OCR simulation
    const detectedLanguage = "Hindi/English Mix";
    const sentiment = priority === 'Critical' ? 'Critical' : (priority === 'High' ? 'Urgent' : 'Neutral');
    const urgencyScore = priority === 'Critical' ? 95 : (priority === 'High' ? 78 : 45);
    const summaryLines = `Citizen reports issue: ${subject}. AI classified urgency: ${urgencyScore}%.`;
    const englishTranslation = `Translated: ${description}`;

    // Create Complaint
    const complaint = await prisma.complaint.create({
      data: {
        citizenName,
        citizenPhone,
        citizenEmail,
        citizenAadhaar,
        villageId,
        departmentId: matchedDept ? matchedDept.id : undefined,
        subject,
        description,
        category,
        priority,
        incidentDate: incidentDate ? new Date(incidentDate) : new Date(),
        gpsLat: gpsLat ? parseFloat(gpsLat) : null,
        gpsLng: gpsLng ? parseFloat(gpsLng) : null,
        imageUrl,
        audioUrl,
        videoUrl,
        pdfUrl,
        isDuplicate,
        duplicateOfId,
        statusLogs: {
          create: [
            {
              status: ComplaintStatus.SUBMITTED,
              comments: 'Grievance registered. AI auto-assigned to Department.'
            }
          ]
        },
        aiAnalyses: {
          create: {
            sentiment,
            urgencyScore,
            categoryDetected: category,
            detectedLanguage,
            englishTranslation,
            summaryLines,
            isBlurryOrFake: false
          }
        }
      },
      include: {
        village: true,
        department: true,
        aiAnalyses: true
      }
    });

    // Push automatic notification log
    await prisma.notificationLog.create({
      data: {
        complaintId: complaint.id,
        recipient: citizenPhone,
        channel: NotificationChannel.SMS,
        status: NotificationStatus.SENT,
        message: `GramaConnect Alert: Grievance submitted successfully! ID: ${complaint.id}. Assigned Department: ${matchedDept?.name || 'General'}`
      }
    });

    return res.status(201).json(complaint);
  } catch (error: any) {
    console.warn('DB offline, using fallback in-memory grievance submission:', error.message || error);
    
    // Fallback to local array
    const newComplaint: any = {
      id: `ERC-2026-${Math.floor(100000 + Math.random() * 900000)}`,
      citizenName,
      citizenPhone,
      citizenEmail,
      citizenAadhaar: citizenAadhaar || null,
      villageId,
      departmentId: category.toLowerCase().includes('water') ? 'd3' : (category.toLowerCase().includes('elect') ? 'd2' : 'd1'),
      subject,
      description,
      category,
      priority,
      incidentDate: incidentDate ? new Date(incidentDate) : new Date(),
      gpsLat: gpsLat ? parseFloat(gpsLat) : 14.68,
      gpsLng: gpsLng ? parseFloat(gpsLng) : 77.60,
      imageUrl: null,
      audioUrl: null,
      videoUrl: null,
      pdfUrl: null,
      isDuplicate: false,
      duplicateOfId: null,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'SUBMITTED',
      statusLogs: [
        { id: 'l_' + Date.now(), status: 'SUBMITTED', comments: 'Grievance registered. AI auto-assigned to Department.', createdAt: new Date() }
      ],
      aiAnalyses: [
        {
          id: 'ai_' + Date.now(),
          sentiment: priority === 'Critical' ? 'Critical' : (priority === 'High' ? 'Urgent' : 'Neutral'),
          urgencyScore: priority === 'Critical' ? 95 : (priority === 'High' ? 78 : 45),
          categoryDetected: category,
          detectedLanguage: 'English',
          englishTranslation: description,
          summaryLines: `Citizen reports: ${subject}. AI classified urgency score: ${priority === 'Critical' ? 95 : 45}%.`,
          isBlurryOrFake: false
        }
      ],
      feedback: []
    };

    SEED_COMPLAINTS_FALLBACK.unshift(newComplaint);
    return res.status(201).json(newComplaint);
  }
});

// Get List (Filtered by Role and Criteria)
router.get('/list', authenticateToken as any, async (req: AuthenticatedRequest, res: Response) => {
  const { status, priority, villageId, departmentId, search } = req.query;
  const user = req.user;
  try {
    if (!user) return res.status(401).json({ error: 'Unauthorized' });

    const filter: any = {};

    // Role restrictions
    if (user.role === Role.VILLAGE_OFFICER && user.villageId) {
      filter.villageId = user.villageId;
    } else if (user.role === Role.DEPARTMENT_OFFICER && user.departmentId) {
      filter.departmentId = user.departmentId;
    } else if (user.role === Role.CITIZEN) {
      filter.citizenPhone = user.phone; // Citizens view only their filings
    }

    // Extra query filters
    if (status) filter.status = status as ComplaintStatus;
    if (priority) filter.priority = priority as string;
    if (villageId) filter.villageId = villageId as string;
    if (departmentId) filter.departmentId = departmentId as string;

    if (search) {
      filter.OR = [
        { id: { contains: search as string, mode: 'insensitive' } },
        { subject: { contains: search as string, mode: 'insensitive' } },
        { citizenName: { contains: search as string, mode: 'insensitive' } },
        { citizenPhone: { contains: search as string, mode: 'insensitive' } }
      ];
    }

    const complaints = await prisma.complaint.findMany({
      where: filter,
      include: {
        village: true,
        department: true,
        aiAnalyses: true
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.json(complaints);
  } catch (error: any) {
    console.warn('DB offline, using fallback in-memory grievance list:', error.message || error);
    
    let filtered = [...SEED_COMPLAINTS_FALLBACK];
    
    // Apply filters
    if (user) {
      if (user.role === Role.VILLAGE_OFFICER && user.villageId) {
        // Village officer scope covers block secretariats
        filtered = filtered.filter(c => c.villageId === user.villageId);
      } else if (user.role === Role.DEPARTMENT_OFFICER && user.departmentId) {
        filtered = filtered.filter(c => c.departmentId === user.departmentId);
      } else if (user.role === Role.CITIZEN) {
        filtered = filtered.filter(c => c.citizenPhone === user.phone || c.citizenEmail === user.email);
      }
    }

    if (status) {
      filtered = filtered.filter(c => c.status === status);
    }
    if (priority) {
      filtered = filtered.filter(c => c.priority === priority);
    }
    if (villageId) {
      filtered = filtered.filter(c => c.villageId === villageId);
    }
    if (departmentId) {
      filtered = filtered.filter(c => c.departmentId === departmentId);
    }

    return res.json(filtered);
  }
});

// Get Details
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const complaint = await prisma.complaint.findUnique({
      where: { id },
      include: {
        village: true,
        department: true,
        statusLogs: {
          include: { updatedBy: true },
          orderBy: { createdAt: 'asc' }
        },
        aiAnalyses: true,
        duplicates: true,
        feedback: true
      }
    });

    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found.' });
    }

    return res.json(complaint);
  } catch (error) {
    console.warn('DB offline, fetching in-memory details for:', id);
    const complaint = SEED_COMPLAINTS_FALLBACK.find(c => c.id === id);
    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found.' });
    }
    return res.json(complaint);
  }
});

// Update Status / Timeline Forwarding
router.post('/:id/status', authenticateToken as any, async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  const { status, comments, evidenceUrl } = req.body;
  const user = req.user;
  try {
    if (!user) return res.status(401).json({ error: 'Unauthorized' });

    if (!status) {
      return res.status(400).json({ error: 'Status is required.' });
    }

    const complaint = await prisma.complaint.findUnique({ where: { id } });
    if (!complaint) {
      return res.status(404).json({ error: 'Complaint not found' });
    }

    const updated = await prisma.complaint.update({
      where: { id },
      data: {
        status: status as ComplaintStatus,
        statusLogs: {
          create: {
            status: status as ComplaintStatus,
            comments,
            evidenceUrl,
            updatedById: user.id
          }
        }
      }
    });

    // Notify citizen about status change
    await prisma.notificationLog.create({
      data: {
        complaintId: id,
        recipient: complaint.citizenPhone,
        channel: NotificationChannel.SMS,
        status: NotificationStatus.SENT,
        message: `GramaConnect Alert: Grievance ID: ${id} status updated to ${status}. Update: ${comments || 'None'}`
      }
    });

    return res.json(updated);
  } catch (error: any) {
    console.warn('DB offline, updating local memory grievance status:', error.message || error);
    const index = SEED_COMPLAINTS_FALLBACK.findIndex(c => c.id === id);
    if (index === -1) return res.status(404).json({ error: 'Complaint not found.' });
    
    const comp = SEED_COMPLAINTS_FALLBACK[index];
    comp.status = status as ComplaintStatus;
    comp.statusLogs.push({
      id: 'l_' + Date.now(),
      status: status as ComplaintStatus,
      comments: comments || '',
      createdAt: new Date(),
      updater: user ? `${user.email || user.id} (${user.role})` : 'Officer'
    });

    return res.json(comp);
  }
});

// Add Feedback
router.post('/:id/feedback', async (req, res) => {
  const { id } = req.params;
  const { rating, comments } = req.body;
  try {
    if (!rating) {
      return res.status(400).json({ error: 'Rating (1-5) is required.' });
    }

    const feedback = await prisma.feedback.create({
      data: {
        complaintId: id,
        rating: parseInt(rating),
        comments
      }
    });

    return res.status(201).json(feedback);
  } catch (error: any) {
    console.warn('DB offline, adding local memory feedback:', error.message || error);
    const index = SEED_COMPLAINTS_FALLBACK.findIndex(c => c.id === id);
    if (index === -1) return res.status(404).json({ error: 'Complaint not found.' });

    const feedbackItem = {
      id: 'f_' + Date.now(),
      rating: parseInt(rating),
      comments: comments || '',
      createdAt: new Date()
    };
    
    SEED_COMPLAINTS_FALLBACK[index].feedback = [feedbackItem];
    return res.status(201).json(feedbackItem);
  }
});

// Delete (Withdraw) Grievance
router.delete('/:id', authenticateToken as any, async (req: AuthenticatedRequest, res: Response) => {
  const { id } = req.params;
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    
    const complaint = await prisma.complaint.findUnique({ where: { id } });
    if (!complaint) return res.status(404).json({ error: 'Grievance not found.' });

    // Enforce that citizens can only delete their own submitted complaints
    if (req.user.role === Role.CITIZEN && complaint.citizenPhone !== req.user.phone) {
      return res.status(403).json({ error: 'Forbidden: You can only withdraw your own grievances.' });
    }

    // Delete child rows first to avoid foreign key constraint errors
    await prisma.complaintStatusLog.deleteMany({ where: { complaintId: id } });
    await prisma.aIAnalysis.deleteMany({ where: { complaintId: id } });
    await prisma.feedback.deleteMany({ where: { complaintId: id } });
    await prisma.complaint.delete({ where: { id } });

    return res.json({ message: 'Grievance deleted successfully.' });
  } catch (error: any) {
    console.warn('DB offline, deleting local fallback complaint:', error.message || error);
    const index = SEED_COMPLAINTS_FALLBACK.findIndex(c => c.id === id);
    if (index === -1) return res.status(404).json({ error: 'Complaint not found.' });

    // Role check in fallback mode
    if (req.user && req.user.role === Role.CITIZEN && SEED_COMPLAINTS_FALLBACK[index].citizenPhone !== req.user.phone) {
      return res.status(403).json({ error: 'Forbidden: You can only withdraw your own grievances.' });
    }

    SEED_COMPLAINTS_FALLBACK.splice(index, 1);
    return res.json({ message: 'Grievance deleted successfully.' });
  }
});

export default router;
