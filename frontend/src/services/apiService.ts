import { Grievance, User, Village, Department, AppNotification } from '../types';
import { INITIAL_COMPLAINTS, INITIAL_DEPARTMENTS, INITIAL_USERS, INITIAL_VILLAGES } from '../data/initialData';

const API_BASE_URL = 'http://localhost:5000/api';

// Helper to interact with LocalStorage
const getStored = <T>(key: string, defaultVal: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : defaultVal;
  } catch {
    return defaultVal;
  }
};

const setStored = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('LocalStorage write error:', e);
  }
};

export class ApiService {
  private static backendAvailable: boolean | null = null;

  public static async checkBackendHealth(): Promise<boolean> {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2000);
      const res = await fetch('http://localhost:5000/health', { signal: controller.signal });
      clearTimeout(timeoutId);
      this.backendAvailable = res.ok;
      return res.ok;
    } catch {
      this.backendAvailable = false;
      return false;
    }
  }

  public static async fetchComplaints(): Promise<Grievance[]> {
    if (this.backendAvailable) {
      try {
        const token = localStorage.getItem('gc_token');
        const headers: any = {};
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE_URL}/complaints/list`, { headers });
        if (res.ok) {
          const data = await res.json();
          const normalized = data.map((c: any) => this.normalizeComplaint(c));
          setStored('gc_complaints', normalized);
          return normalized;
        }
      } catch (e) {
        console.warn('Backend fetch failed, using local store:', e);
      }
    }
    return getStored<Grievance[]>('gc_complaints', INITIAL_COMPLAINTS);
  }

  public static async createComplaint(complaintData: Partial<Grievance>): Promise<Grievance> {
    const newId = `ERC-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date().toISOString();
    
    // SLA calculation: Critical=24h, High=48h, Medium=72h, Low=120h
    const priorityHours = complaintData.priority === 'Critical' ? 24 : complaintData.priority === 'High' ? 48 : complaintData.priority === 'Medium' ? 72 : 120;
    const slaDue = new Date(Date.now() + priorityHours * 60 * 60 * 1000).toISOString();

    const newGrievance: Grievance = {
      id: newId,
      citizenName: complaintData.citizenName || 'Anonymous Citizen',
      citizenPhone: complaintData.citizenPhone || 'N/A',
      citizenEmail: complaintData.citizenEmail || 'n/a@gramaconnect.gov.in',
      citizenAadhaar: complaintData.citizenAadhaar || null,
      villageId: complaintData.villageId || 'v1',
      departmentId: complaintData.departmentId || null,
      subject: complaintData.subject || 'Unspecified Grievance',
      description: complaintData.description || '',
      category: complaintData.category || 'General',
      priority: complaintData.priority || 'Medium',
      incidentDate: complaintData.incidentDate || new Date().toISOString().split('T')[0],
      status: 'SUBMITTED',
      gpsLat: complaintData.gpsLat || 14.6819,
      gpsLng: complaintData.gpsLng || 77.6006,
      imageUrl: complaintData.imageUrl || null,
      audioUrl: complaintData.audioUrl || null,
      isDuplicate: false,
      duplicateOfId: null,
      createdAt: now,
      slaDueDate: slaDue,
      isEscalated: false,
      aiAnalysis: complaintData.aiAnalysis || {
        sentiment: 'Neutral',
        urgencyScore: 50,
        detectedLanguage: 'English',
        englishTranslation: complaintData.description || '',
        summaryLines: complaintData.subject || '',
        isBlurryOrFake: false,
        ocrTextExtracted: ''
      },
      statusLogs: [
        { id: `l-${Date.now()}`, status: 'SUBMITTED', comments: 'Grievance lodged successfully into GramaConnect engine.', timestamp: now, updater: 'System AI' }
      ]
    };

    if (this.backendAvailable) {
      try {
        const token = localStorage.getItem('gc_token');
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE_URL}/complaints/submit`, {
          method: 'POST',
          headers,
          body: JSON.stringify(newGrievance)
        });
        if (res.ok) {
          const saved = await res.json();
          const normalized = this.normalizeComplaint(saved);
          this.syncLocalComplaint(normalized);
          return normalized;
        }
      } catch (e) {
        console.warn('Backend create failed, storing locally:', e);
      }
    }

    this.syncLocalComplaint(newGrievance);
    return newGrievance;
  }

  private static syncLocalComplaint(grievance: Grievance): void {
    const list = getStored<Grievance[]>('gc_complaints', INITIAL_COMPLAINTS);
    const updated = [grievance, ...list.filter(c => c.id !== grievance.id)];
    setStored('gc_complaints', updated);
  }

  public static async updateComplaintStatus(
    id: string, 
    newStatus: Grievance['status'], 
    comments: string, 
    updater: string,
    resolutionProofUrl?: string
  ): Promise<Grievance | null> {
    const list = getStored<Grievance[]>('gc_complaints', INITIAL_COMPLAINTS);
    const index = list.findIndex(c => c.id === id);
    if (index === -1) return null;

    const grievance = { ...list[index] };
    const now = new Date().toISOString();
    grievance.status = newStatus;
    grievance.updatedAt = now;
    grievance.statusLogs.push({
      id: `l-${Date.now()}`,
      status: newStatus,
      comments,
      timestamp: now,
      updater,
      resolutionProofUrl
    });

    if (this.backendAvailable) {
      try {
        const token = localStorage.getItem('gc_token');
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE_URL}/complaints/${id}/status`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ status: newStatus, comments, evidenceUrl: resolutionProofUrl })
        });
        
        if (res.ok) {
          const updated = await res.json();
          const normalized = this.normalizeComplaint(updated);
          list[index] = normalized;
          setStored('gc_complaints', list);
          return normalized;
        }
      } catch (e) {
        console.warn('Backend update failed:', e);
      }
    }

    list[index] = grievance;
    setStored('gc_complaints', list);
    return grievance;
  }

  public static async submitFeedback(id: string, rating: number, comments: string): Promise<Grievance | null> {
    const list = getStored<Grievance[]>('gc_complaints', INITIAL_COMPLAINTS);
    const index = list.findIndex(c => c.id === id);
    if (index === -1) return null;

    const grievance = { ...list[index] };
    grievance.feedback = { rating, comments, submittedAt: new Date().toISOString() };

    if (this.backendAvailable) {
      try {
        const token = localStorage.getItem('gc_token');
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE_URL}/complaints/${id}/feedback`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ rating, comments })
        });
        
        if (res.ok) {
          const updatedFeedback = await res.json();
          grievance.feedback = {
            rating: updatedFeedback.rating,
            comments: updatedFeedback.comments || '',
            submittedAt: updatedFeedback.submittedAt || updatedFeedback.createdAt
          };
        }
      } catch (e) {
        console.warn('Backend feedback submit failed:', e);
      }
    }

    list[index] = grievance;
    setStored('gc_complaints', list);
    return grievance;
  }

  private static normalizeComplaint(c: any): Grievance {
    if (!c) return c;
    
    // 1. Resolve AI Analysis object
    const rawAi = c.aiAnalysis || (c.aiAnalyses && c.aiAnalyses[0]);
    const aiAnalysis = {
      sentiment: rawAi?.sentiment || 'Neutral',
      urgencyScore: rawAi?.urgencyScore || 50,
      detectedLanguage: rawAi?.detectedLanguage || 'English',
      englishTranslation: rawAi?.englishTranslation || c.description || '',
      summaryLines: rawAi?.summaryLines || c.subject || '',
      isBlurryOrFake: rawAi?.isBlurryOrFake || false,
      ocrTextExtracted: rawAi?.ocrTextExtracted || ''
    };

    // 2. Resolve Status Logs
    const statusLogs = (c.statusLogs || []).map((l: any) => ({
      id: l.id || `l-${Math.random()}`,
      status: l.status || 'SUBMITTED',
      comments: l.comments || '',
      timestamp: l.timestamp || l.createdAt || new Date().toISOString(),
      updater: l.updater || (l.updatedBy ? (l.updatedBy.name || l.updatedBy.email) : 'Officer'),
      resolutionProofUrl: l.resolutionProofUrl || l.evidenceUrl || null
    }));

    // 3. Resolve Feedback
    const feedback = c.feedback ? {
      rating: c.feedback.rating,
      comments: c.feedback.comments || '',
      submittedAt: c.feedback.submittedAt || c.feedback.createdAt || new Date().toISOString()
    } : null;

    return {
      id: c.id,
      citizenName: c.citizenName || 'Anonymous Citizen',
      citizenPhone: c.citizenPhone || 'N/A',
      citizenEmail: c.citizenEmail || 'n/a@gramaconnect.gov.in',
      citizenAadhaar: c.citizenAadhaar || null,
      villageId: c.villageId || 'v1',
      departmentId: c.departmentId || null,
      subject: c.subject || 'Unspecified Grievance',
      description: c.description || '',
      category: c.category || 'General',
      priority: c.priority || 'Medium',
      incidentDate: c.incidentDate ? (typeof c.incidentDate === 'string' ? c.incidentDate.split('T')[0] : new Date(c.incidentDate).toISOString().split('T')[0]) : new Date().toISOString().split('T')[0],
      status: c.status || 'SUBMITTED',
      gpsLat: c.gpsLat || 14.6819,
      gpsLng: c.gpsLng || 77.6006,
      imageUrl: c.imageUrl || null,
      audioUrl: c.audioUrl || null,
      isDuplicate: c.isDuplicate || false,
      duplicateOfId: c.duplicateOfId || null,
      createdAt: c.createdAt || new Date().toISOString(),
      updatedAt: c.updatedAt || c.createdAt || new Date().toISOString(),
      slaDueDate: c.slaDueDate || new Date(Date.now() + 72 * 60 * 60 * 1000).toISOString(),
      isEscalated: c.isEscalated || false,
      aiAnalysis,
      statusLogs,
      feedback
    };
  }

  public static async deleteComplaint(id: string): Promise<boolean> {
    const list = getStored<Grievance[]>('gc_complaints', INITIAL_COMPLAINTS);
    const updated = list.filter(c => c.id !== id);
    setStored('gc_complaints', updated);

    if (this.backendAvailable) {
      try {
        const token = localStorage.getItem('gc_token');
        const headers: any = {};
        if (token) headers['Authorization'] = `Bearer ${token}`;

        const res = await fetch(`${API_BASE_URL}/complaints/${id}`, {
          method: 'DELETE',
          headers
        });
        return res.ok;
      } catch (e) {
        console.warn('Backend delete failed:', e);
      }
    }
    return true;
  }

  public static getDepartments(): Department[] {
    return getStored<Department[]>('gc_departments', INITIAL_DEPARTMENTS);
  }

  public static getVillages(): Village[] {
    return getStored<Village[]>('gc_villages', INITIAL_VILLAGES);
  }

  public static getUsers(): User[] {
    return getStored<User[]>('gc_users', INITIAL_USERS);
  }
}
