import { Router, Response } from 'express';
import prisma, { ComplaintStatus, Role, NotificationChannel, NotificationStatus } from '../lib/prisma';
import multer from 'multer';
import { AuthenticatedRequest, authenticateToken } from '../middleware/auth';

const router = Router();
const upload = multer({ dest: 'uploads/' });

// File Complaint
router.post('/submit', upload.fields([
  { name: 'image', maxCount: 1 },
  { name: 'audio', maxCount: 1 },
  { name: 'video', maxCount: 1 },
  { name: 'pdf', maxCount: 1 }
]), async (req, res) => {
  try {
    const {
      citizenName, citizenPhone, citizenEmail, citizenAadhaar,
      villageId, subject, description, category, priority, incidentDate,
      gpsLat, gpsLng
    } = req.body;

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
    console.error('Complaint submission error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get List (Filtered by Role and Criteria)
router.get('/list', authenticateToken as any, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

    const { status, priority, villageId, departmentId, search } = req.query;
    const filter: any = {};

    // Role restrictions
    if (req.user.role === Role.VILLAGE_OFFICER && req.user.villageId) {
      filter.villageId = req.user.villageId;
    } else if (req.user.role === Role.DEPARTMENT_OFFICER && req.user.departmentId) {
      filter.departmentId = req.user.departmentId;
    } else if (req.user.role === Role.CITIZEN) {
      filter.citizenPhone = req.user.phone; // Citizens view only their filings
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
  } catch (error) {
    console.error('List fetch error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Get Details
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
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
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Update Status / Timeline Forwarding
router.post('/:id/status', authenticateToken as any, async (req: AuthenticatedRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
    const { id } = req.params;
    const { status, comments, evidenceUrl } = req.body;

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
            updatedById: req.user.id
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
  } catch (error) {
    console.error('Status update error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Add Feedback
router.post('/:id/feedback', async (req, res) => {
  try {
    const { id } = req.params;
    const { rating, comments } = req.body;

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
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
