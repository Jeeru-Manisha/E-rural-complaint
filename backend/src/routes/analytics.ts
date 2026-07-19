import { Router } from 'express';
import prisma, { ComplaintStatus } from '../lib/prisma';

const router = Router();

// Dashboard Statistics
router.get('/dashboard-insights', async (req, res) => {
  try {
    const total = await prisma.complaint.count();
    const pending = await prisma.complaint.count({
      where: { status: { in: [ComplaintStatus.SUBMITTED, ComplaintStatus.VERIFIED, ComplaintStatus.ASSIGNED, ComplaintStatus.PROCESSING] } }
    });
    const resolved = await prisma.complaint.count({
      where: { status: ComplaintStatus.RESOLVED }
    });
    const closed = await prisma.complaint.count({
      where: { status: ComplaintStatus.CLOSED }
    });

    // Group by Category
    const categoryGroup = await prisma.complaint.groupBy({
      by: ['category'],
      _count: { id: true }
    });

    const categoryStats = categoryGroup.map((item: { category: string; _count: { id: number } }) => ({
      category: item.category,
      count: item._count.id
    }));

    // Dummy Monthly Trend Data
    const monthlyTrends = [
      { month: 'Jan', submitted: 45, resolved: 38 },
      { month: 'Feb', submitted: 52, resolved: 44 },
      { month: 'Mar', submitted: 68, resolved: 50 },
      { month: 'Apr', submitted: 85, resolved: 70 },
      { month: 'May', submitted: 90, resolved: 88 },
      { month: 'Jun', submitted: 110, resolved: 95 }
    ];

    // Dummy Department Performance Data
    const deptPerformance = [
      { name: 'Water & Irrigation', pending: 8, resolved: 32, avgDays: 3.2 },
      { name: 'Roads & Infrastructure', pending: 15, resolved: 25, avgDays: 7.8 },
      { name: 'Electricity & Energy', pending: 4, resolved: 41, avgDays: 1.5 },
      { name: 'Sanitation & Waste', pending: 6, resolved: 28, avgDays: 2.1 },
      { name: 'Pensions & Welfare', pending: 12, resolved: 60, avgDays: 5.4 }
    ];

    return res.json({
      counters: {
        total,
        pending,
        resolved,
        closed,
        avgResolutionDays: 4.2
      },
      categoryStats,
      monthlyTrends,
      deptPerformance
    });
  } catch (error) {
    console.error('Analytics error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Map Pins (Hotspots)
router.get('/map-hotspots', async (req, res) => {
  try {
    const complaints = await prisma.complaint.findMany({
      where: {
        gpsLat: { not: null },
        gpsLng: { not: null }
      },
      select: {
        id: true,
        subject: true,
        category: true,
        priority: true,
        gpsLat: true,
        gpsLng: true,
        status: true
      }
    });

    const clusters = complaints.map((c: { id: string; subject: string; category: string; priority: string; gpsLat: number | null; gpsLng: number | null; status: string }) => ({
      id: c.id,
      title: c.subject,
      category: c.category,
      priority: c.priority,
      lat: c.gpsLat,
      lng: c.gpsLng,
      status: c.status
    }));

    return res.json(clusters);
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Export mock file
router.post('/export', (req, res) => {
  const { format, type } = req.body;
  
  if (!format || !type) {
    return res.status(400).json({ error: 'Format (csv, pdf) and type are required.' });
  }

  // Simulate document export
  console.log(`[Export-Service] Generated ${format.toUpperCase()} report of type "${type}".`);
  return res.json({
    downloadUrl: `https://example.com/exports/report_${Date.now()}.${format}`,
    message: 'Report ready for download.'
  });
});

export default router;
