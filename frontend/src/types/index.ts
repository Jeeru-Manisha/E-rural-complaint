export type Role = 
  | 'CITIZEN' 
  | 'VILLAGE_OFFICER' 
  | 'DEPARTMENT_OFFICER' 
  | 'DISTRICT_OFFICER' 
  | 'STATE_ADMIN' 
  | 'SUPER_ADMIN' 
  | 'FIELD_EMPLOYEE' 
  | 'MINISTER';

export type Status = 'SUBMITTED' | 'VERIFIED' | 'ASSIGNED' | 'PROCESSING' | 'RESOLVED' | 'REJECTED' | 'ESCALATED';

export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';

export type LanguageCode = 'en' | 'hi' | 'te' | 'ta' | 'kn' | 'mr';

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: Role;
  villageId?: string;
  departmentId?: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Village {
  id: string;
  name: string;
  district: string;
  state: string;
  population: number;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
}

export interface AIAnalysis {
  sentiment: string;
  urgencyScore: number;
  detectedLanguage: string;
  englishTranslation: string;
  summaryLines: string;
  isBlurryOrFake: boolean;
  ocrTextExtracted: string;
}

export interface StatusLog {
  id: string;
  status: Status;
  comments: string;
  timestamp: string;
  updater: string;
  resolutionProofUrl?: string;
}

export interface Feedback {
  rating: number;
  comments: string;
  submittedAt?: string;
}

export interface Grievance {
  id: string;
  citizenName: string;
  citizenPhone: string;
  citizenEmail: string;
  citizenAadhaar?: string | null;
  villageId: string;
  departmentId?: string | null;
  subject: string;
  description: string;
  category: string;
  priority: Priority;
  incidentDate: string;
  status: Status;
  gpsLat: number;
  gpsLng: number;
  imageUrl?: string | null;
  audioUrl?: string | null;
  isDuplicate: boolean;
  duplicateOfId?: string | null;
  createdAt: string;
  updatedAt?: string;
  aiAnalysis: AIAnalysis;
  statusLogs: StatusLog[];
  feedback?: Feedback | null;
  slaDueDate?: string;
  isEscalated?: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
  read: boolean;
}

export interface WelfareScheme {
  id: string;
  name: string;
  shortCode: string;
  department: string;
  benefitAmount: string;
  description: string;
  eligibilityCriteria: string[];
  documentsRequired: string[];
  applicationUrl: string;
}
