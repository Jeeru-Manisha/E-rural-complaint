import { Router } from 'express';
import prisma, { NotificationChannel, NotificationStatus } from '../lib/prisma';

const router = Router();

// Send Manual Custom Notification (Officer feature)
router.post('/send', async (req, res) => {
  try {
    const { complaintId, recipient, channel, message } = req.body;

    if (!recipient || !channel || !message) {
      return res.status(400).json({ error: 'Recipient, channel, and message are required.' });
    }

    const log = await prisma.notificationLog.create({
      data: {
        complaintId,
        recipient,
        channel: channel as NotificationChannel,
        status: NotificationStatus.SENT, // Simulated delivery
        message
      }
    });

    console.log(`[Notification-Outbox] ${channel} sent to ${recipient}: ${message}`);
    return res.status(201).json(log);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Fetch Notification History for a Complaint
router.get('/history/:complaintId', async (req, res) => {
  try {
    const { complaintId } = req.params;
    const logs = await prisma.notificationLog.findMany({
      where: { complaintId },
      orderBy: { createdAt: 'desc' }
    });
    return res.json(logs);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
