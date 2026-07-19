import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'framer-motion';
import { 
  Phone, Mail, FileText, MapPin, CheckCircle, Clock, AlertTriangle, XCircle, 
  Search, Shield, Users, Radio, HelpCircle, ArrowRight, Upload, Mic, MicOff, 
  Play, Square, ChevronRight, Menu, X, Sun, Moon, Database, Settings, 
  TrendingUp, RefreshCw, Layers, Award, Sparkles, Send, Download, Plus, Eye,
  Lock, Check, Trash2, Sliders, AlertCircle, FileSpreadsheet, Map, Bell
} from 'lucide-react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, 
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, Legend 
} from 'recharts';

// ==========================================
// MOCK DATA SEEDS & SCHEMAS (LOCAL STORAGE STORE)
// ==========================================

const INITIAL_DEPARTMENTS = [
  { id: 'd1', name: 'Roads & Infrastructure', code: 'ROADS', description: 'Village roads, bridges, and street paving' },
  { id: 'd2', name: 'Electricity & Energy', code: 'ELECT', description: 'Power grid lines, transformers, and streetlights' },
  { id: 'd3', name: 'Water & Irrigation', code: 'WATER', description: 'Drinking water taps, borewells, and canal systems' },
  { id: 'd4', name: 'Sanitation & Waste', code: 'SANIT', description: 'Drainage systems, waste collection, and public toilets' },
  { id: 'd5', name: 'Agriculture & Livestock', code: 'AGRIC', description: 'Seeds distribution, subsidies, and veterinary services' },
  { id: 'd6', name: 'Health & Primary Care', code: 'HEALTH', description: 'Primary health centers, medicine stock, and vaccination' },
  { id: 'd7', name: 'Education & Schools', code: 'EDUC', description: 'Primary schools, learning resources, and midday meals' },
  { id: 'd8', name: 'Pensions & Social Welfare', code: 'PENS', description: 'Old age, widow, and disability pension disbursements' },
  { id: 'd9', name: 'Ration & Civil Supplies', code: 'RATION', description: 'Fair price shops, ration card issues, and grain supply' }
];

const INITIAL_VILLAGES = [
  { id: 'v1', name: 'Ramapuram', district: 'Anantapur', state: 'Andhra Pradesh', population: 2450 },
  { id: 'v2', name: 'Kanakapura', district: 'Ramanagara', state: 'Karnataka', population: 3120 },
  { id: 'v3', name: 'Dharmapuri', district: 'Dharmapuri', state: 'Tamil Nadu', population: 1890 },
  { id: 'v4', name: 'Pipri', district: 'Wardha', state: 'Maharashtra', population: 4200 },
  { id: 'v5', name: 'Gopalpur', district: 'Ganjam', state: 'Odisha', population: 2800 }
];

const INITIAL_USERS = [
  { id: 'u1', name: 'Ramesh Kumar', phone: '9876543210', email: 'ramesh@gmail.com', role: 'CITIZEN', villageId: 'v1', status: 'ACTIVE' },
  { id: 'u2', name: 'Kiran Gowda', phone: '8765432109', email: 'kiran.vo@gramaconnect.gov.in', role: 'VILLAGE_OFFICER', villageId: 'v2', status: 'ACTIVE' },
  { id: 'u3', name: 'Anjali Sharma', phone: '7654321098', email: 'anjali.do@gramaconnect.gov.in', role: 'DEPARTMENT_OFFICER', departmentId: 'd3', status: 'ACTIVE' },
  { id: 'u4', name: 'Dr. Vikram Reddy', phone: '6543210987', email: 'vikram.dist@gramaconnect.gov.in', role: 'DISTRICT_OFFICER', status: 'ACTIVE' },
  { id: 'u5', name: 'Sneha Patil', phone: '5432109876', email: 'sneha.state@gramaconnect.gov.in', role: 'STATE_ADMIN', status: 'ACTIVE' },
  { id: 'u6', name: 'Aditya Sen', phone: '9999999999', email: 'superadmin@gramaconnect.gov.in', role: 'SUPER_ADMIN', status: 'ACTIVE' }
];

const INITIAL_COMPLAINTS = [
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
    createdAt: '2026-07-12T10:30:00Z',
    aiAnalysis: {
      sentiment: 'Urgent',
      urgencyScore: 82,
      detectedLanguage: 'Telugu',
      englishTranslation: 'The drinking water pipeline has burst in Ramapuram Ward 3, wasting water and disrupting supply for two days.',
      summaryLines: 'Drinking water leakage at Ward 3 has disrupted supply for 2 days. Streets are flooded, urgent repairs needed.',
      isBlurryOrFake: false,
      ocrTextExtracted: ''
    },
    statusLogs: [
      { id: 'l1', status: 'SUBMITTED', comments: 'Grievance submitted successfully via web portal.', timestamp: '2026-07-12T10:30:00Z', updater: 'System AI' },
      { id: 'l2', status: 'VERIFIED', comments: 'Village Officer verified the location and severity of the leakage.', timestamp: '2026-07-13T09:15:00Z', updater: 'Kiran Gowda (Village Officer)' },
      { id: 'l3', status: 'ASSIGNED', comments: 'Routed automatically to Water & Irrigation Department.', timestamp: '2026-07-13T10:00:00Z', updater: 'System AI' }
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
    incidentDate: '2026-07-10',
    status: 'SUBMITTED',
    gpsLat: 14.6828,
    gpsLng: 77.6012,
    imageUrl: null,
    audioUrl: null,
    isDuplicate: false,
    duplicateOfId: null,
    createdAt: '2026-07-14T15:20:00Z',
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
      { id: 'l4', status: 'SUBMITTED', comments: 'Grievance filed. Voice transcription translated successfully.', timestamp: '2026-07-14T15:20:00Z', updater: 'System AI' }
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
    incidentDate: '2026-07-08',
    status: 'RESOLVED',
    gpsLat: 12.5458,
    gpsLng: 77.4215,
    imageUrl: 'https://images.unsplash.com/photo-1515162305285-0293e4767cc2?q=80&w=600',
    audioUrl: null,
    isDuplicate: false,
    duplicateOfId: null,
    createdAt: '2026-07-08T08:00:00Z',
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
      { id: 'l5', status: 'SUBMITTED', comments: 'Submitted with image attachment.', timestamp: '2026-07-08T08:00:00Z', updater: 'System AI' },
      { id: 'l6', status: 'VERIFIED', comments: 'Kiran Gowda verified the location and forwarded to District Head.', timestamp: '2026-07-08T11:00:00Z', updater: 'Kiran Gowda (Village Officer)' },
      { id: 'l7', status: 'ASSIGNED', comments: 'Routed to Roads & Infrastructure Division.', timestamp: '2026-07-08T11:30:00Z', updater: 'System AI' },
      { id: 'l8', status: 'PROCESSING', comments: 'Road crew dispatched to fill the pothole with cold mix asphalt.', timestamp: '2026-07-09T09:00:00Z', updater: 'Department Officer' },
      { id: 'l9', status: 'RESOLVED', comments: 'Potholes filled. Paving completed and verified by Department Officer.', timestamp: '2026-07-10T16:45:00Z', updater: 'Anjali Sharma (Dept Officer)' }
    ],
    feedback: { rating: 5, comments: 'Thank you for the quick action! The road is safe now.' }
  }
];

// Helper to load or set LocalStorage State
const getOrSetState = (key: string, initialData: any) => {
  const existing = localStorage.getItem(key);
  if (existing) {
    try { return JSON.parse(existing); } catch(e) { return initialData; }
  }
  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
};

// ==========================================
// MAIN COMPONENT DEFINITION
// ==========================================

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Database states
  const [departments, setDepartments] = useState<any[]>(() => getOrSetState('gc_departments', INITIAL_DEPARTMENTS));
  const [villages, setVillages] = useState<any[]>(() => getOrSetState('gc_villages', INITIAL_VILLAGES));
  const [users, setUsers] = useState<any[]>(() => getOrSetState('gc_users', INITIAL_USERS));
  const [complaints, setComplaints] = useState<any[]>(() => getOrSetState('gc_complaints', INITIAL_COMPLAINTS));
  const [notifications, setNotifications] = useState<any[]>([]);

  // App navigation state
  const [currentView, setCurrentView] = useState<string>('landing'); // landing, login, register-complaint, track-complaint, dashboard, settings
  const [currentUser, setCurrentUser] = useState<any | null>(null);
  
  // Login specific states
  const [loginRole, setLoginRole] = useState<string>('CITIZEN');
  const [loginEmail, setLoginEmail] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [otpPhone, setOtpPhone] = useState<string>('');
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpCode, setOtpCode] = useState<string>('');

  // Mobile menu control
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  // Impersonation switcher control
  const [showImpersonateDrawer, setShowImpersonateDrawer] = useState<boolean>(false);
  // Global search query
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  // Tracking state
  const [trackIdInput, setTrackIdInput] = useState<string>('');
  const [trackedComplaint, setTrackedComplaint] = useState<any | null>(null);
  const [trackingError, setTrackingError] = useState<string>('');

  // Chatbot Assistant Widget states
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [chatInput, setChatInput] = useState<string>('');
  const [chatMessages, setChatMessages] = useState<any[]>([
    { sender: 'bot', text: 'Hello! I am GramaConnect AI. How can I assist you today with rural schemes, timings, or tracking?' }
  ]);

  // Toast banner alerts
  const [toasts, setToasts] = useState<any[]>([]);

  // Save changes back to LocalStorage
  useEffect(() => {
    localStorage.setItem('gc_departments', JSON.stringify(departments));
  }, [departments]);

  useEffect(() => {
    localStorage.setItem('gc_villages', JSON.stringify(villages));
  }, [villages]);

  useEffect(() => {
    localStorage.setItem('gc_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('gc_complaints', JSON.stringify(complaints));
  }, [complaints]);

  // Handle dark mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Helper trigger for Toast Alerts
  const addToast = (message: string, type: 'success' | 'info' | 'error' | 'warning' = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  };

  // Switch role helper
  const handleImpersonate = (roleName: string) => {
    const selectedUser = users.find(u => u.role === roleName);
    if (selectedUser) {
      setCurrentUser(selectedUser);
      setCurrentView('dashboard');
      setShowImpersonateDrawer(false);
      addToast(`Switched workspace to ${selectedUser.name} (${selectedUser.role})`, 'info');
    }
  };

  // Perform a simple login logic
  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      addToast('Please enter both email and password.', 'error');
      return;
    }
    const matched = users.find(u => u.email.toLowerCase() === loginEmail.toLowerCase() && u.role === loginRole);
    if (matched) {
      if (matched.status === 'SUSPENDED') {
        addToast('Your account is currently suspended. Please contact Super Admin.', 'error');
        return;
      }
      setCurrentUser(matched);
      setCurrentView('dashboard');
      addToast(`Logged in successfully as ${matched.name}`, 'success');
    } else {
      addToast('Invalid credentials or role mismatch for mock login.', 'error');
    }
  };

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpPhone) {
      addToast('Please enter your phone number.', 'error');
      return;
    }
    setOtpSent(true);
    addToast('SMS OTP sent successfully to your device (Simulated OTP: 123456)', 'info');
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode !== '123456' && otpCode !== '482019') {
      addToast('Invalid verification code. Please enter 123456.', 'error');
      return;
    }
    // Find first citizen or create one
    let citizen = users.find(u => u.phone === otpPhone && u.role === 'CITIZEN');
    if (!citizen) {
      const id = 'u' + (users.length + 1);
      citizen = { id, name: 'Citizen Guest', phone: otpPhone, email: `${otpPhone}@example.com`, role: 'CITIZEN', villageId: 'v1', status: 'ACTIVE' };
      setUsers(prev => [...prev, citizen]);
    }
    setCurrentUser(citizen);
    setCurrentView('dashboard');
    addToast('OTP Authentication verified successfully.', 'success');
  };

  const handleGlobalSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setSearchQuery(q);
    if (!q.trim()) {
      setSearchResults([]);
      return;
    }
    const filtered = complaints.filter(c => 
      c.id.toLowerCase().includes(q.toLowerCase()) || 
      c.subject.toLowerCase().includes(q.toLowerCase()) ||
      c.citizenName.toLowerCase().includes(q.toLowerCase())
    );
    setSearchResults(filtered);
  };

  const handleTrackComplaintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackIdInput.trim()) {
      setTrackingError('Please enter a Complaint ID.');
      return;
    }
    const matched = complaints.find(c => c.id.toLowerCase() === trackIdInput.trim().toLowerCase());
    if (matched) {
      setTrackedComplaint(matched);
      setTrackingError('');
    } else {
      setTrackedComplaint(null);
      setTrackingError('No grievance record found with this ID.');
    }
  };

  // Bot response parser
  const triggerBotResponse = (userMsg: string) => {
    const query = userMsg.toLowerCase();
    let reply = "I am processing your question about GramaConnect AI. How can I help you today?";
    
    if (query.includes('pension') || query.includes('yojana') || query.includes('social')) {
      reply = "Under the NTR/YSR Bharosa scheme, elderly citizens (60+) receive ₹3,000 monthly. Submit your Aadhaar card and residence proofs to your Village Secretariat.";
    } else if (query.includes('water') || query.includes('tap') || query.includes('borewell')) {
      reply = "Water & Irrigation complaints are assigned to Dept. Code: WATER. The target resolution speed is 3 working days. For active leakage alerts, mark priority as 'High' with location coordinates.";
    } else if (query.includes('status') || query.includes('track') || query.includes('where is')) {
      reply = "You can instantly verify the timeline progress by inserting your GC ID in the 'Track Complaint' tab. Registered users can also see it in their Dashboard history.";
    } else if (query.includes('hours') || query.includes('time') || query.includes('open')) {
      reply = "Village Secretariats operate Monday to Saturday from 10:00 AM to 5:00 PM. Officers are usually available for public redressal in the afternoon (3:00 PM - 5:00 PM).";
    } else if (query.includes('emergency') || query.includes('ambulance') || query.includes('police')) {
      reply = "Emergency Helplines:\n• Ambulance: 108\n• Police Dispatcher: 100\n• Women Helpline: 1091\n• Toll-Free Rural Helpline: 1800-425-1111";
    }

    setTimeout(() => {
      setChatMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 1000);
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    triggerBotResponse(userMsg);
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300 dark:bg-gov-dark-bg text-slate-800 dark:text-slate-200">
      
      {/* Toast Overlay */}
      <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full">
        <AnimatePresence>
          {toasts.map(t => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`p-4 rounded-xl shadow-premium border flex items-start gap-3 backdrop-blur-md ${
                t.type === 'success' ? 'bg-emerald-50/90 border-emerald-200 text-emerald-800 dark:bg-emerald-950/90 dark:border-emerald-900/50 dark:text-emerald-300' :
                t.type === 'error' ? 'bg-rose-50/90 border-rose-200 text-rose-800 dark:bg-rose-950/90 dark:border-rose-900/50 dark:text-rose-300' :
                t.type === 'warning' ? 'bg-amber-50/90 border-amber-200 text-amber-800 dark:bg-amber-950/90 dark:border-amber-900/50 dark:text-amber-300' :
                'bg-blue-50/90 border-blue-200 text-blue-800 dark:bg-blue-950/90 dark:border-blue-900/50 dark:text-blue-300'
              }`}
            >
              {t.type === 'success' && <CheckCircle className="w-5 h-5 flex-shrink-0" />}
              {t.type === 'error' && <XCircle className="w-5 h-5 flex-shrink-0" />}
              {t.type === 'warning' && <AlertTriangle className="w-5 h-5 flex-shrink-0" />}
              {t.type === 'info' && <Bell className="w-5 h-5 flex-shrink-0" />}
              <div>
                <p className="text-sm font-medium">{t.message}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* TOP HEADER */}
      <header className="sticky top-0 z-40 bg-white/70 dark:bg-gov-dark-bg/70 backdrop-blur-md border-b border-slate-200/80 dark:border-gov-dark-border/80 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView('landing')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-gov-green-600 to-gov-blue-500 flex items-center justify-center text-white shadow-soft">
              <Radio className="w-5 h-5 animate-pulse-slow" />
            </div>
            <div>
              <span className="font-semibold tracking-tight text-lg text-gov-green-900 dark:text-white font-sans">GramaConnect</span>
              <span className="ml-1 text-xs font-semibold bg-gov-blue-500/10 text-gov-blue-600 px-1.5 py-0.5 rounded-full">AI</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button onClick={() => setCurrentView('landing')} className={`hover:text-gov-green-600 transition-colors ${currentView === 'landing' ? 'text-gov-green-600 font-semibold' : 'text-slate-600 dark:text-slate-400'}`}>Home</button>
            <button onClick={() => setCurrentView('register-complaint')} className={`hover:text-gov-green-600 transition-colors ${currentView === 'register-complaint' ? 'text-gov-green-600 font-semibold' : 'text-slate-600 dark:text-slate-400'}`}>Submit Grievance</button>
            <button onClick={() => setCurrentView('track-complaint')} className={`hover:text-gov-green-600 transition-colors ${currentView === 'track-complaint' ? 'text-gov-green-600 font-semibold' : 'text-slate-600 dark:text-slate-400'}`}>Track Status</button>
            {currentUser && (
              <button onClick={() => setCurrentView('dashboard')} className="text-gov-blue-600 dark:text-gov-blue-400 font-semibold flex items-center gap-1">
                <Database className="w-4 h-4" /> Dashboard
              </button>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {/* Global Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search complaint ID..."
                value={searchQuery}
                onChange={handleGlobalSearch}
                className="pl-8 pr-4 py-1.5 text-xs rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 w-44 focus:w-60 focus:border-gov-green-500 transition-all outline-none"
              />
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              {/* Search Dropdown */}
              {searchResults.length > 0 && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-xl shadow-premium p-2 flex flex-col gap-1.5 z-50">
                  <p className="text-[10px] text-slate-400 font-semibold px-2 uppercase tracking-wider">Results ({searchResults.length})</p>
                  {searchResults.map(res => (
                    <button
                      key={res.id}
                      onClick={() => {
                        setTrackIdInput(res.id);
                        setTrackedComplaint(res);
                        setCurrentView('track-complaint');
                        setSearchResults([]);
                        setSearchQuery('');
                      }}
                      className="text-left w-full p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg flex flex-col text-xs"
                    >
                      <span className="font-semibold text-gov-blue-600 dark:text-gov-blue-400">{res.id}</span>
                      <span className="truncate text-slate-600 dark:text-slate-300 font-medium">{res.subject}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Dark Mode */}
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:scale-105 transition-transform">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Impersonator Switcher */}
            <button 
              onClick={() => setShowImpersonateDrawer(true)} 
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-gov-green-600 to-gov-blue-600 text-white flex items-center gap-1.5 shadow-premium hover:opacity-90"
            >
              <Users className="w-3.5 h-3.5" /> Impersonate Role
            </button>

            {/* Login / Logout Button */}
            {currentUser ? (
              <button 
                onClick={() => {
                  setCurrentUser(null);
                  setCurrentView('landing');
                  addToast('Signed out successfully.', 'info');
                }} 
                className="px-3.5 py-1.5 text-xs font-semibold rounded-full border border-rose-200 dark:border-rose-900/50 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
              >
                Sign Out
              </button>
            ) : (
              <button 
                onClick={() => setCurrentView('login')} 
                className="px-4 py-1.5 text-xs font-semibold rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-95 transition-opacity"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile Hamburguer */}
          <div className="md:hidden flex items-center gap-3">
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg text-slate-600 dark:text-slate-300">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="md:hidden border-b border-slate-200 dark:border-gov-dark-border bg-white dark:bg-gov-dark-bg p-4 flex flex-col gap-3 shadow-premium z-40 relative"
        >
          <button onClick={() => { setCurrentView('landing'); setMobileMenuOpen(false); }} className="text-left py-2 font-medium">Home</button>
          <button onClick={() => { setCurrentView('register-complaint'); setMobileMenuOpen(false); }} className="text-left py-2 font-medium">Submit Grievance</button>
          <button onClick={() => { setCurrentView('track-complaint'); setMobileMenuOpen(false); }} className="text-left py-2 font-medium">Track Status</button>
          {currentUser && (
            <button onClick={() => { setCurrentView('dashboard'); setMobileMenuOpen(false); }} className="text-left py-2 font-medium text-gov-blue-500">My Dashboard</button>
          )}
          <button 
            onClick={() => { setShowImpersonateDrawer(true); setMobileMenuOpen(false); }} 
            className="w-full text-center py-2 text-xs font-semibold rounded-lg bg-gradient-to-r from-gov-green-600 to-gov-blue-600 text-white"
          >
            Impersonate Role Workspace
          </button>
          {currentUser ? (
            <button 
              onClick={() => {
                setCurrentUser(null);
                setCurrentView('landing');
                setMobileMenuOpen(false);
                addToast('Signed out.', 'info');
              }}
              className="w-full py-2 text-xs font-semibold rounded-full border border-rose-200 text-rose-600 text-center"
            >
              Sign Out
            </button>
          ) : (
            <button 
              onClick={() => { setCurrentView('login'); setMobileMenuOpen(false); }}
              className="w-full py-2 text-xs font-semibold rounded-full bg-slate-900 text-white text-center dark:bg-white dark:text-slate-900"
            >
              Sign In
            </button>
          )}
        </motion.div>
      )}

      {/* MAIN CONTENT PORT */}
      <main className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 relative">
        <AnimatePresence mode="wait">
          
          {/* ==========================================
              LANDING / HOME VIEW
              ========================================== */}
          {currentView === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-20 pb-16"
            >
              {/* Hero Banner */}
              <div className="text-center space-y-6 pt-8 max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-200 bg-emerald-50 dark:border-emerald-950 dark:bg-emerald-950/20 text-gov-green-600 dark:text-emerald-400 text-xs font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Next-Generation Rural Secretariat System</span>
                </div>
                <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight font-sans">
                  Your Voice <span className="bg-gradient-to-r from-gov-green-600 to-gov-blue-500 bg-clip-text text-transparent">Matters.</span>
                </h1>
                <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
                  AI-powered rural grievance platform connecting every village citizen directly with local administration and state departments.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <button 
                    onClick={() => setCurrentView('register-complaint')} 
                    className="px-6 py-3 rounded-xl bg-gov-green-600 hover:bg-gov-green-700 text-white font-medium text-sm flex items-center gap-2 shadow-premium btn-emerald-glow transition-all"
                  >
                    Register Grievance <Plus className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setCurrentView('track-complaint')} 
                    className="px-6 py-3 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-white dark:bg-gov-dark-card hover:bg-slate-50 dark:hover:bg-slate-800 font-medium text-sm transition-all"
                  >
                    Track Complaint
                  </button>
                  <button 
                    onClick={() => {
                      handleImpersonate('STATE_ADMIN');
                    }}
                    className="px-6 py-3 rounded-xl bg-gov-blue-600 text-white font-medium text-sm flex items-center gap-1.5 shadow-premium hover:opacity-90 transition-all"
                  >
                    Live State Analytics <TrendingUp className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Connected Statistics Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Today's Complaints", count: 48, icon: Radio, color: 'text-orange-500 bg-orange-500/10' },
                  { label: 'Resolved Complaints', count: 1840, icon: CheckCircle, color: 'text-emerald-500 bg-emerald-500/10' },
                  { label: 'Active Villagers', count: 14200, icon: Users, color: 'text-blue-500 bg-blue-500/10' },
                  { label: 'Connected Departments', count: 13, icon: Layers, color: 'text-violet-500 bg-violet-500/10' }
                ].map((stat, i) => (
                  <div key={i} className="p-6 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/80 dark:border-gov-dark-border/80 shadow-soft">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-400 uppercase">{stat.label}</span>
                      <div className={`p-2 rounded-lg ${stat.color}`}>
                        <stat.icon className="w-4 h-4" />
                      </div>
                    </div>
                    <p className="text-3xl font-bold mt-2 font-sans">{stat.count.toLocaleString()}</p>
                  </div>
                ))}
              </div>

              {/* Interactive Features Section */}
              <div className="space-y-8">
                <div className="text-center space-y-2">
                  <h2 className="text-3xl font-bold font-sans">Powered by Government Digital Services AI</h2>
                  <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto">
                    Advanced machine learning models engineered to streamline public grievance redressal workflows.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { title: 'Whisper Speech to Text', desc: 'Allows rural citizens to record complaints in their local dialect. Audio is transcribed and routed immediately.', icon: Mic },
                    { title: 'Sentiment Analysis', desc: 'Detects frustration, urgency, or criticality levels. Translates text to English and scores priority ranks automatically.', icon: Sparkles },
                    { title: 'Duplicate Verification', desc: 'Compares vector embeddings of new complaints with active village logs to flag duplicates instantly.', icon: Layers },
                    { title: 'Smart Dispatch Engine', desc: 'Automatically parses category text and dispatches grievances to correct department officials.', icon: Radio },
                    { title: 'Document OCR Readout', desc: 'Extracts critical information from PDF records and Aadhaar images to pre-populate details.', icon: FileText },
                    { title: 'Live Geo-Location Maps', desc: 'Pins location coordinates to maps to enable village cluster analysis and hotspot tracking.', icon: MapPin }
                  ].map((feat, i) => (
                    <div key={i} className="p-6 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 hover:border-gov-green-500/50 dark:hover:border-gov-green-500/50 transition-all flex flex-col gap-3 shadow-soft group">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-gov-green-600 dark:text-gov-green-400 group-hover:scale-105 transition-transform">
                        <feat.icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-base">{feat.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{feat.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs & Info */}
              <div className="max-w-3xl mx-auto space-y-6">
                <h3 className="text-2xl font-bold text-center font-sans">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  {[
                    { q: 'How does AI route my complaint?', a: 'When you submit a text or voice recording, GramaConnect\'s Natural Language Processing (NLP) parses the description. It translates non-English text, evaluates the core issue, and matches it with the department directory codes (e.g., WATER, ROADS).' },
                    { q: 'What is the standard resolution time?', a: 'Standard timeline thresholds vary by severity. Critical issues like road blockages or pipeline breaks target a 24-48 hour resolution, while minor civil repairs take 5-7 working days.' },
                    { q: 'Can I file a complaint offline?', a: 'Yes! GramaConnect features PWA capabilities. If you lose internet connectivity, the complaint form is saved locally and auto-submitted as soon as connection is re-established.' }
                  ].map((faq, i) => (
                    <div key={i} className="p-5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-white dark:bg-gov-dark-card shadow-soft">
                      <h4 className="font-semibold text-sm text-gov-green-900 dark:text-emerald-300">{faq.q}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* ==========================================
              LOGIN / AUTH VIEW
              ========================================== */}
          {currentView === 'login' && (
            <motion.div
              key="login"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="max-w-md mx-auto my-12"
            >
              <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl shadow-premium overflow-hidden">
                <div className="p-8 space-y-6">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-gov-green-600 to-gov-blue-500 flex items-center justify-center text-white mx-auto shadow-premium">
                      <Lock className="w-5 h-5" />
                    </div>
                    <h2 className="text-2xl font-bold font-sans">Platform Login</h2>
                    <p className="text-xs text-slate-400">Select your access role or request instant OTP authentication.</p>
                  </div>

                  {/* Tabs for standard vs OTP login */}
                  <form onSubmit={handlePasswordLogin} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400">Access Role Portal</label>
                      <select 
                        value={loginRole} 
                        onChange={(e) => setLoginRole(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-sm focus:border-gov-green-500 outline-none"
                      >
                        <option value="CITIZEN">Citizen / User</option>
                        <option value="VILLAGE_OFFICER">Village Officer</option>
                        <option value="DEPARTMENT_OFFICER">Department Officer</option>
                        <option value="DISTRICT_OFFICER">District Officer</option>
                        <option value="STATE_ADMIN">State Admin</option>
                        <option value="SUPER_ADMIN">Super Admin</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-400">Official Email</label>
                      <input 
                        type="email" 
                        placeholder="e.g. ramesh@gmail.com or officer@gov.in"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-sm focus:border-gov-green-500 outline-none"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-semibold text-slate-400">Password</label>
                        <span className="text-[10px] text-gov-blue-500 cursor-pointer">Forgot?</span>
                      </div>
                      <input 
                        type="password" 
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-sm focus:border-gov-green-500 outline-none"
                      />
                    </div>

                    <button 
                      type="submit" 
                      className="w-full py-3 rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 transition-opacity"
                    >
                      Authenticate Access
                    </button>
                  </form>

                  <div className="relative flex py-2 items-center">
                    <div className="flex-grow border-t border-slate-100 dark:border-slate-800"></div>
                    <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-bold uppercase">Or Secure OTP</span>
                    <div className="flex-grow border-t border-slate-100 dark:border-slate-800"></div>
                  </div>

                  {/* OTP Block */}
                  {!otpSent ? (
                    <form onSubmit={handleSendOTP} className="space-y-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400">Registered Phone Number</label>
                        <div className="relative">
                          <input 
                            type="tel" 
                            placeholder="9876543210"
                            value={otpPhone}
                            onChange={(e) => setOtpPhone(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-sm focus:border-gov-green-500 outline-none"
                          />
                          <Phone className="w-4 h-4 absolute left-3 top-3.5 text-slate-400" />
                        </div>
                      </div>
                      <button 
                        type="submit" 
                        className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold transition-all"
                      >
                        Request Mobile OTP
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleVerifyOTP} className="space-y-3">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-400">Insert 6-Digit OTP Code</label>
                        <input 
                          type="text" 
                          placeholder="e.g. 123456"
                          maxLength={6}
                          value={otpCode}
                          onChange={(e) => setOtpCode(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-sm text-center font-bold tracking-widest focus:border-gov-green-500 outline-none"
                        />
                      </div>
                      <div className="flex gap-2">
                        <button 
                          type="button" 
                          onClick={() => setOtpSent(false)} 
                          className="w-1/3 py-2 rounded-xl border border-slate-100 text-xs"
                        >
                          Back
                        </button>
                        <button 
                          type="submit" 
                          className="w-2/3 py-2 rounded-xl bg-gov-green-600 text-white text-xs font-semibold"
                        >
                          Verify & Proceed
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* ==========================================
              REGISTER COMPLAINT (MULTI-STEP FORM)
              ========================================== */}
          {currentView === 'register-complaint' && (
            <ComplaintRegistrationForm 
              villages={villages}
              departments={departments}
              onSubmit={(newComplaint) => {
                setComplaints(prev => [newComplaint, ...prev]);
                addToast('Complaint submitted successfully. Auto-routed via AI.', 'success');
                setTrackIdInput(newComplaint.id);
                setTrackedComplaint(newComplaint);
                setCurrentView('track-complaint');
              }}
              addToast={addToast}
            />
          )}

          {/* ==========================================
              TRACK COMPLAINT VIEW
              ========================================== */}
          {currentView === 'track-complaint' && (
            <motion.div
              key="track"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 sm:p-8 shadow-premium space-y-6">
                <div className="space-y-1.5 text-center">
                  <h2 className="text-2xl font-bold font-sans">Track Grievance Redressal</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Insert your unique Complaint ID (e.g., GC-2026-9041) to monitor live status timeline audits.</p>
                </div>

                <form onSubmit={handleTrackComplaintSubmit} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="GC-XXXX-XXXX"
                    value={trackIdInput}
                    onChange={(e) => setTrackIdInput(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 focus:border-gov-green-500 outline-none text-sm font-semibold tracking-wider uppercase"
                  />
                  <button 
                    type="submit" 
                    className="px-6 py-3 rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    Track Case
                  </button>
                </form>

                {trackingError && (
                  <p className="text-xs text-rose-500 font-semibold text-center">{trackingError}</p>
                )}
              </div>

              {/* Live tracking dashboard panel */}
              {trackedComplaint && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 sm:p-8 shadow-premium space-y-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-gov-dark-border pb-4">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Case Reference</p>
                      <h3 className="text-lg font-bold text-gov-blue-600 dark:text-gov-blue-400">{trackedComplaint.id}</h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        trackedComplaint.status === 'RESOLVED' || trackedComplaint.status === 'CLOSED' ? 'bg-emerald-500/10 text-emerald-500' :
                        trackedComplaint.status === 'REJECTED' ? 'bg-rose-500/10 text-rose-500' :
                        'bg-amber-500/10 text-amber-500'
                      }`}>
                        {trackedComplaint.status}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        trackedComplaint.priority === 'Critical' ? 'bg-rose-500/15 text-rose-500' :
                        trackedComplaint.priority === 'High' ? 'bg-orange-500/15 text-orange-500' :
                        'bg-slate-500/15 text-slate-500'
                      }`}>
                        {trackedComplaint.priority} Priority
                      </span>
                    </div>
                  </div>

                  {/* Complaint Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                    <div className="space-y-3">
                      <p className="font-semibold text-slate-400">General Information</p>
                      <div className="space-y-1">
                        <p><strong className="text-slate-400">Subject:</strong> {trackedComplaint.subject}</p>
                        <p><strong className="text-slate-400">Reporter:</strong> {trackedComplaint.citizenName} ({trackedComplaint.citizenPhone})</p>
                        <p><strong className="text-slate-400">Village:</strong> {villages.find(v => v.id === trackedComplaint.villageId)?.name || 'General'}</p>
                        <p><strong className="text-slate-400">Department:</strong> {departments.find(d => d.id === trackedComplaint.departmentId)?.name || 'General'}</p>
                        <p><strong className="text-slate-400">Submission Date:</strong> {new Date(trackedComplaint.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <p className="font-semibold text-slate-400">AI Metadata Summary</p>
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-gov-dark-border space-y-2">
                        <p><strong className="text-slate-400">Language Detected:</strong> {trackedComplaint.aiAnalysis.detectedLanguage}</p>
                        <p><strong className="text-slate-400">AI Summary:</strong> {trackedComplaint.aiAnalysis.summaryLines}</p>
                        <p><strong className="text-slate-400">Sentiment:</strong> {trackedComplaint.aiAnalysis.sentiment} (Score: {trackedComplaint.aiAnalysis.urgencyScore}%)</p>
                      </div>
                    </div>
                  </div>

                  {/* TIMELINE TRACKING */}
                  <div className="space-y-4">
                    <h4 className="font-bold text-sm font-sans">Audit Timeline Logs</h4>
                    <div className="relative border-l-2 border-slate-100 dark:border-gov-dark-border pl-6 ml-3 space-y-6">
                      {trackedComplaint.statusLogs.map((log: any, idx: number) => (
                        <div key={idx} className="relative">
                          {/* Dot indicator */}
                          <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-white dark:border-gov-dark-bg bg-gov-green-500 shadow-soft" />
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-gov-green-900 dark:text-emerald-400">{log.status}</span>
                              <span className="text-[10px] text-slate-400">{new Date(log.timestamp).toLocaleString()}</span>
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">{log.comments}</p>
                            <p className="text-[10px] text-slate-400 italic">Updated by: {log.updater || 'System AI'}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Add Rating/Feedback if Resolved */}
                  {trackedComplaint.status === 'RESOLVED' && !trackedComplaint.feedback && (
                    <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-3">
                      <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-400">Share Resolution Feedback</h4>
                      <div className="flex gap-2">
                        {[1,2,3,4,5].map(stars => (
                          <button 
                            key={stars} 
                            onClick={() => {
                              const updated = complaints.map(c => {
                                if (c.id === trackedComplaint.id) {
                                  return { ...c, feedback: { rating: stars, comments: 'Feedback submitted by citizen.' } };
                                }
                                return c;
                              });
                              setComplaints(updated);
                              setTrackedComplaint({ ...trackedComplaint, feedback: { rating: stars, comments: 'Feedback submitted.' } });
                              addToast('Thank you for rating our grievance service!', 'success');
                            }}
                            className="p-1 px-3.5 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/20 text-xs font-semibold"
                          >
                            {stars} Star
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}

          {/* ==========================================
              DASHBOARDS DISPATCHER
              ========================================== */}
          {currentView === 'dashboard' && currentUser && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Dashboard Banner Header */}
              <div className="flex flex-wrap justify-between items-center gap-4 bg-white/40 dark:bg-gov-dark-card/40 border border-slate-200/60 dark:border-gov-dark-border/60 p-6 rounded-3xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-gov-blue-500/10 text-gov-blue-500 flex items-center justify-center">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold font-sans">{currentUser.name}</h2>
                    <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">{currentUser.role.replace('_', ' ')} WORKSPACE</p>
                  </div>
                </div>
                <div className="text-xs font-semibold px-3 py-1.5 rounded-xl border border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-900/50 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Interactive Connection Stable</span>
                </div>
              </div>

              {/* RENDER SPECIFIC ROLE WORKSPACE */}
              {currentUser.role === 'CITIZEN' && (
                <CitizenDashboard 
                  currentUser={currentUser} 
                  complaints={complaints} 
                  villages={villages}
                  departments={departments}
                  onTrackClick={(id) => {
                    const comp = complaints.find(c => c.id === id);
                    if (comp) {
                      setTrackIdInput(id);
                      setTrackedComplaint(comp);
                      setCurrentView('track-complaint');
                    }
                  }}
                  onNewComplaintClick={() => setCurrentView('register-complaint')}
                />
              )}

              {currentUser.role === 'VILLAGE_OFFICER' && (
                <VillageOfficerDashboard 
                  currentUser={currentUser} 
                  complaints={complaints} 
                  setComplaints={setComplaints}
                  villages={villages}
                  departments={departments}
                  addToast={addToast}
                />
              )}

              {currentUser.role === 'DEPARTMENT_OFFICER' && (
                <DepartmentOfficerDashboard 
                  currentUser={currentUser} 
                  complaints={complaints} 
                  setComplaints={setComplaints}
                  villages={villages}
                  departments={departments}
                  addToast={addToast}
                />
              )}

              {currentUser.role === 'DISTRICT_OFFICER' && (
                <DistrictOfficerDashboard 
                  currentUser={currentUser} 
                  complaints={complaints} 
                  villages={villages}
                  departments={departments}
                />
              )}

              {currentUser.role === 'STATE_ADMIN' && (
                <StateAdminDashboard 
                  currentUser={currentUser} 
                  complaints={complaints} 
                  villages={villages}
                  departments={departments}
                />
              )}

              {currentUser.role === 'SUPER_ADMIN' && (
                <SuperAdminDashboard 
                  currentUser={currentUser} 
                  users={users}
                  setUsers={setUsers}
                  complaints={complaints} 
                  villages={villages}
                  departments={departments}
                  addToast={addToast}
                />
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="bg-white dark:bg-gov-dark-bg border-t border-slate-200 dark:border-gov-dark-border py-12 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="space-y-3">
            <span className="font-semibold text-base text-gov-green-900 dark:text-white">GramaConnect AI</span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Official Digital Grievance Portal for rural community redresses. Built and optimized with advanced natural language processing.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Support Contacts</h4>
            <p className="text-xs text-slate-500">Toll-Free Helpline: 1800-425-1111</p>
            <p className="text-xs text-slate-500">Official Email: support@gramaconnect.gov.in</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Portal Guidelines</h4>
            <p className="text-xs text-slate-500">Complaints verify timelines range from 24h to 5 working days depending on assigned urgency.</p>
          </div>
        </div>
      </footer>

      {/* CHATBOT ASSISTANT WIDGET */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="mb-4 w-80 sm:w-96 bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-2xl shadow-premium overflow-hidden flex flex-col h-[420px]"
            >
              {/* Chat Header */}
              <div className="p-4 bg-gradient-to-r from-gov-green-600 to-gov-blue-500 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                    <Sparkles className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs">GramaConnect Assistant</h3>
                    <p className="text-[10px] opacity-80">AI Chatbot Online</p>
                  </div>
                </div>
                <button onClick={() => setChatOpen(false)} className="hover:scale-105">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Messages viewport */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col">
                {chatMessages.map((msg, index) => (
                  <div 
                    key={index}
                    className={`max-w-[80%] p-3 rounded-2xl text-xs ${
                      msg.sender === 'user' ? 'bg-gov-blue-600 text-white self-end rounded-br-none' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 self-start rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
              </div>

              {/* Chat input form */}
              <form onSubmit={handleChatSend} className="p-3 border-t border-slate-100 dark:border-gov-dark-border flex gap-2">
                <input
                  type="text"
                  placeholder="Ask about schemes, timing, or status..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-gov-dark-border outline-none focus:border-gov-green-500"
                />
                <button 
                  type="submit" 
                  className="p-2 rounded-xl bg-gov-green-600 text-white hover:scale-105 transition-transform"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle float button */}
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-gov-green-600 to-gov-blue-500 text-white flex items-center justify-center shadow-premium hover:scale-105 transition-transform"
        >
          <HelpCircle className="w-6 h-6 animate-float" />
        </button>
      </div>

      {/* IMPERSONATE DRAWER */}
      <AnimatePresence>
        {showImpersonateDrawer && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowImpersonateDrawer(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-80 max-w-full bg-white dark:bg-gov-dark-card border-l border-slate-200 dark:border-gov-dark-border h-full p-6 shadow-premium flex flex-col gap-6"
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold text-sm">Select Impersonation Role</h3>
                  <p className="text-[10px] text-slate-400">Simulate workspace permissions instantly</p>
                </div>
                <button onClick={() => setShowImpersonateDrawer(false)} className="p-1 rounded-lg hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                {[
                  { name: 'CITIZEN', label: 'Citizen', desc: 'File grievances, track timelines' },
                  { name: 'VILLAGE_OFFICER', label: 'Village Officer', desc: 'Verify and route village claims' },
                  { name: 'DEPARTMENT_OFFICER', label: 'Department Officer', desc: 'Resolve complaints, post evidences' },
                  { name: 'DISTRICT_OFFICER', label: 'District Officer', desc: 'Monitor village maps & delays' },
                  { name: 'STATE_ADMIN', label: 'State Admin', desc: 'State analytics, trends, rankings' },
                  { name: 'SUPER_ADMIN', label: 'Super Admin', desc: 'System monitor, toggle AI, manage users' }
                ].map(r => (
                  <button
                    key={r.name}
                    onClick={() => handleImpersonate(r.name)}
                    className="p-3 border border-slate-100 dark:border-slate-800 rounded-xl text-left hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors flex items-center justify-between"
                  >
                    <div>
                      <span className="font-semibold text-xs text-gov-green-900 dark:text-white">{r.label}</span>
                      <p className="text-[9px] text-slate-400">{r.desc}</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// ==========================================
// COMPONENT: CITIZEN DASHBOARD
// ==========================================
interface DashboardProps {
  currentUser: any;
  complaints: any[];
  villages: any[];
  departments: any[];
  onTrackClick?: (id: string) => void;
  onNewComplaintClick?: () => void;
  setComplaints?: any;
  addToast?: any;
  users?: any[];
  setUsers?: any;
}

function CitizenDashboard({ currentUser, complaints, villages, departments, onTrackClick, onNewComplaintClick }: DashboardProps) {
  const citizenGrievances = complaints.filter(c => c.citizenPhone === currentUser.phone);
  const pending = citizenGrievances.filter(c => c.status !== 'RESOLVED' && c.status !== 'CLOSED' && c.status !== 'REJECTED').length;
  const resolved = citizenGrievances.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">My Submissions</p>
          <p className="text-3xl font-extrabold mt-1">{citizenGrievances.length}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Pending Review</p>
          <p className="text-3xl font-extrabold mt-1 text-orange-500">{pending}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Resolved Grievances</p>
          <p className="text-3xl font-extrabold mt-1 text-emerald-500">{resolved}</p>
        </div>
      </div>

      {/* Submitted Complaints Table / Grid */}
      <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-base font-sans">My Complaint History</h3>
          <button 
            onClick={onNewComplaintClick} 
            className="px-3.5 py-1.5 rounded-lg bg-gov-green-600 hover:bg-gov-green-700 text-white text-xs font-semibold flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> File New Grievance
          </button>
        </div>

        {citizenGrievances.length === 0 ? (
          <div className="p-8 text-center space-y-2 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
            <p className="text-xs text-slate-400">You haven't filed any grievances yet.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-100 dark:border-gov-dark-border text-slate-400 font-semibold">
                  <th className="pb-3">Reference ID</th>
                  <th className="pb-3">Subject</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Filing Date</th>
                  <th className="pb-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-850">
                {citizenGrievances.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors">
                    <td className="py-4 font-bold text-gov-blue-600 dark:text-gov-blue-400">{c.id}</td>
                    <td className="py-4 font-medium">{c.subject}</td>
                    <td className="py-4 text-slate-400">{c.category}</td>
                    <td className="py-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        c.status === 'RESOLVED' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'
                      }`}>
                        {c.status}
                      </span>
                    </td>
                    <td className="py-4 text-slate-400">{new Date(c.createdAt).toLocaleDateString()}</td>
                    <td className="py-4 text-right">
                      <button 
                        onClick={() => onTrackClick?.(c.id)} 
                        className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg font-medium inline-flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" /> Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT: VILLAGE OFFICER DASHBOARD
// ==========================================
function VillageOfficerDashboard({ currentUser, complaints, setComplaints, villages, departments, addToast }: DashboardProps) {
  // Village Officers handle complaints for their specific village
  const villageId = currentUser.villageId || 'v1';
  const myVillage = villages.find(v => v.id === villageId);
  const villageComplaints = complaints.filter(c => c.villageId === villageId);

  const pendingVerification = villageComplaints.filter(c => c.status === 'SUBMITTED');
  const activeProcessing = villageComplaints.filter(c => c.status !== 'SUBMITTED' && c.status !== 'RESOLVED' && c.status !== 'CLOSED' && c.status !== 'REJECTED');
  
  // Modal for verification and routing action
  const [selectedVerifyComp, setSelectedVerifyComp] = useState<any | null>(null);
  const [verifyRemarks, setVerifyRemarks] = useState<string>('');
  const [routeDeptId, setRouteDeptId] = useState<string>('d1');

  const handleVerifySubmit = (statusAction: 'VERIFIED' | 'REJECTED') => {
    if (!selectedVerifyComp) return;

    const newLog = {
      id: 'l_' + Date.now(),
      status: statusAction === 'VERIFIED' ? 'VERIFIED' : 'REJECTED',
      comments: verifyRemarks || `Complaint ${statusAction.toLowerCase()} by Village Officer.`,
      timestamp: new Date().toISOString(),
      updater: `${currentUser.name} (Village Officer)`
    };

    const updated = complaints.map(c => {
      if (c.id === selectedVerifyComp.id) {
        return {
          ...c,
          status: statusAction === 'VERIFIED' ? 'ASSIGNED' : 'REJECTED',
          departmentId: statusAction === 'VERIFIED' ? routeDeptId : c.departmentId,
          statusLogs: [...c.statusLogs, newLog]
        };
      }
      return c;
    });

    setComplaints(updated);
    setSelectedVerifyComp(null);
    setVerifyRemarks('');
    addToast(`Complaint successfully updated to ${statusAction === 'VERIFIED' ? 'ASSIGNED' : 'REJECTED'}`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Village Jurisdiction</p>
          <p className="text-xl font-extrabold mt-1 text-gov-green-600 dark:text-emerald-400">{myVillage?.name || 'General'}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Pending Verification</p>
          <p className="text-3xl font-extrabold mt-1 text-orange-500">{pendingVerification.length}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Active Audits</p>
          <p className="text-3xl font-extrabold mt-1 text-blue-500">{activeProcessing.length}</p>
        </div>
      </div>

      {/* Complaints Waiting Verification */}
      <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-4">
        <h3 className="font-bold text-base font-sans">Pending Verification Queue</h3>

        {pendingVerification.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">No new complaints awaiting verification in this village.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {pendingVerification.map(c => (
              <div key={c.id} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-gov-blue-600 dark:text-gov-blue-400">{c.id}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{c.category}</span>
                  </div>
                  <h4 className="font-bold text-xs">{c.subject}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{c.description}</p>
                  <p className="text-[10px] text-slate-400 italic">Filed by: {c.citizenName} ({c.citizenPhone})</p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => {
                      setSelectedVerifyComp(c);
                      const matchingDept = departments.find(d => c.category.toLowerCase().includes(d.name.toLowerCase()) || d.name.toLowerCase().includes(c.category.toLowerCase()));
                      if (matchingDept) setRouteDeptId(matchingDept.id);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-gov-green-600 hover:bg-gov-green-700 text-white text-xs font-semibold"
                  >
                    Verify & Route
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL FOR VERIFICATION */}
      {selectedVerifyComp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedVerifyComp(null)} />
          <div className="relative bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 max-w-md w-full shadow-premium space-y-4">
            <h3 className="font-bold text-sm">Verify Complaint - {selectedVerifyComp.id}</h3>
            
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Assign Government Department</label>
              <select 
                value={routeDeptId}
                onChange={(e) => setRouteDeptId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
              >
                {departments.map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.code})</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Verification Audit Remarks</label>
              <textarea
                placeholder="Details of verification, e.g. checked the water leak on-site."
                value={verifyRemarks}
                onChange={(e) => setVerifyRemarks(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none resize-none"
              />
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button 
                onClick={() => handleVerifySubmit('REJECTED')}
                className="px-3 py-1.5 rounded-lg border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-50"
              >
                Reject Grievance
              </button>
              <button 
                onClick={() => handleVerifySubmit('VERIFIED')}
                className="px-4 py-1.5 rounded-lg bg-gov-green-600 text-white text-xs font-semibold"
              >
                Verify & Forward
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// COMPONENT: DEPARTMENT OFFICER DASHBOARD
// ==========================================
function DepartmentOfficerDashboard({ currentUser, complaints, setComplaints, villages, departments, addToast }: DashboardProps) {
  // Department officers handle complaints for their specific department
  const deptId = currentUser.departmentId || 'd3';
  const myDept = departments.find(d => d.id === deptId);
  const deptComplaints = complaints.filter(c => c.departmentId === deptId);

  const pendingAction = deptComplaints.filter(c => c.status === 'ASSIGNED');
  const resolvingQueue = deptComplaints.filter(c => c.status === 'PROCESSING');
  const solvedLogs = deptComplaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED');

  // Modal actions
  const [selectedActionComp, setSelectedActionComp] = useState<any | null>(null);
  const [actionComments, setActionComments] = useState<string>('');
  const [evidenceUrlInput, setEvidenceUrlInput] = useState<string>('');

  const handleActionSubmit = (nextStatus: 'PROCESSING' | 'RESOLVED') => {
    if (!selectedActionComp) return;

    const newLog = {
      id: 'l_' + Date.now(),
      status: nextStatus,
      comments: actionComments || `Status updated to ${nextStatus.toLowerCase()}`,
      evidenceUrl: nextStatus === 'RESOLVED' ? (evidenceUrlInput || 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?q=80&w=600') : null,
      timestamp: new Date().toISOString(),
      updater: `${currentUser.name} (Department Officer)`
    };

    const updated = complaints.map(c => {
      if (c.id === selectedActionComp.id) {
        return {
          ...c,
          status: nextStatus,
          statusLogs: [...c.statusLogs, newLog]
        };
      }
      return c;
    });

    setComplaints(updated);
    setSelectedActionComp(null);
    setActionComments('');
    setEvidenceUrlInput('');
    addToast(`Complaint reference ${selectedActionComp.id} status is now: ${nextStatus}`, 'success');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Assigned Department</p>
          <p className="text-xl font-extrabold mt-1 text-gov-blue-600 dark:text-gov-blue-400">{myDept?.name || 'General'}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Awaiting Action</p>
          <p className="text-3xl font-extrabold mt-1 text-orange-500">{pendingAction.length}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Processing Work</p>
          <p className="text-3xl font-extrabold mt-1 text-blue-500">{resolvingQueue.length}</p>
        </div>
      </div>

      <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-4">
        <h3 className="font-bold text-base font-sans">Active Grievance Redressal Dispatch</h3>

        {deptComplaints.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-6">No complaints assigned to this department yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {deptComplaints.map(c => (
              <div key={c.id} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-gov-blue-600">{c.id}</span>
                    <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                      c.status === 'ASSIGNED' ? 'bg-orange-500/10 text-orange-500' :
                      c.status === 'PROCESSING' ? 'bg-blue-500/10 text-blue-500' :
                      'bg-emerald-500/10 text-emerald-500'
                    }`}>{c.status}</span>
                  </div>
                  <h4 className="font-bold text-xs">{c.subject}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{c.description}</p>
                  <p className="text-[10px] text-slate-400">Village: {villages.find(v => v.id === c.villageId)?.name}</p>
                </div>
                <div>
                  {c.status === 'ASSIGNED' && (
                    <button 
                      onClick={() => setSelectedActionComp(c)}
                      className="px-3 py-1.5 rounded-lg bg-gov-blue-600 text-white text-xs font-semibold"
                    >
                      Acknowledge & Start
                    </button>
                  )}
                  {c.status === 'PROCESSING' && (
                    <button 
                      onClick={() => setSelectedActionComp(c)}
                      className="px-3.5 py-1.5 rounded-lg bg-gov-green-600 text-white text-xs font-semibold"
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL FOR STATUS ACTION */}
      {selectedActionComp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedActionComp(null)} />
          <div className="relative bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 max-w-md w-full shadow-premium space-y-4">
            <h3 className="font-bold text-sm">Grievance Action - {selectedActionComp.id}</h3>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Action Status</label>
              <div className="p-3 bg-slate-50 rounded-lg text-xs font-bold">
                {selectedActionComp.status === 'ASSIGNED' ? 'Transition to: PROCESSING' : 'Transition to: RESOLVED'}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Action Remarks</label>
              <textarea
                placeholder="Type explanation of repair work, timeline status, etc."
                value={actionComments}
                onChange={(e) => setActionComments(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none resize-none"
              />
            </div>

            {selectedActionComp.status === 'PROCESSING' && (
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-semibold">Evidence Image URL (Proof of Resolution)</label>
                <input
                  type="text"
                  placeholder="https://example.com/resolved_proof.jpg"
                  value={evidenceUrlInput}
                  onChange={(e) => setEvidenceUrlInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
                />
              </div>
            )}

            <div className="flex gap-2 justify-end pt-2">
              <button 
                onClick={() => setSelectedActionComp(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-100 text-xs"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleActionSubmit(selectedActionComp.status === 'ASSIGNED' ? 'PROCESSING' : 'RESOLVED')}
                className="px-4 py-1.5 rounded-lg bg-gov-green-600 text-white text-xs font-semibold"
              >
                Save Updates
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// COMPONENT: DISTRICT OFFICER DASHBOARD
// ==========================================
function DistrictOfficerDashboard({ currentUser, complaints, villages, departments }: DashboardProps) {
  // District officers monitor overall compliance and delay flags
  const totalCases = complaints.length;
  const resolvedCases = complaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;
  const resolutionRate = totalCases > 0 ? Math.round((resolvedCases / totalCases) * 100) : 0;

  // Delay detection alerts: complaints pending for more than 3 days
  const delayedComplaints = complaints.filter(c => {
    if (c.status === 'RESOLVED' || c.status === 'CLOSED' || c.status === 'REJECTED') return false;
    const submittedTime = new Date(c.createdAt).getTime();
    const daysElapsed = (Date.now() - submittedTime) / (1000 * 60 * 60 * 24);
    return daysElapsed > 3; // older than 3 days
  });

  // Recharts Data Format: Volume by Category
  const categoryChartData = departments.map(d => ({
    name: d.name.split(' ')[0], // short name
    volume: complaints.filter(c => c.departmentId === d.id).length
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">District Scope</p>
          <p className="text-xl font-extrabold mt-1 text-gov-blue-600 dark:text-gov-blue-400">Anantapur District</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Active Grievances</p>
          <p className="text-3xl font-bold mt-1 text-slate-900 dark:text-white">{totalCases}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Resolution Ratio</p>
          <p className="text-3xl font-bold mt-1 text-emerald-500">{resolutionRate}%</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Delayed (&gt;3 Days) Alerts</p>
          <p className="text-3xl font-bold mt-1 text-rose-500">{delayedComplaints.length}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Chart */}
        <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-4">
          <h3 className="font-bold text-sm font-sans">Grievance Distribution by Department</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData}>
                <XAxis dataKey="name" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: 'rgba(0,0,0,0.02)' }} />
                <Bar dataKey="volume" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Delay Warnings */}
        <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-sm font-sans flex items-center gap-1.5 text-rose-500">
              <AlertCircle className="w-5 h-5" /> Delay Warnings
            </h3>
            {delayedComplaints.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No active delays flagged across any village secretariats.</p>
            ) : (
              <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                {delayedComplaints.map(c => {
                  const elapsedDays = Math.round((Date.now() - new Date(c.createdAt).getTime()) / (1000 * 60 * 60 * 24));
                  return (
                    <div key={c.id} className="p-3 rounded-lg bg-rose-500/5 border border-rose-500/10 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-gov-blue-600">{c.id}</span>
                        <p className="font-semibold truncate max-w-xs">{c.subject}</p>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-500 font-bold text-[9px]">{elapsedDays} Days Idle</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <button className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1">
            <FileSpreadsheet className="w-4 h-4 text-emerald-500" /> Export Compliance Audit Report
          </button>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT: STATE ADMIN DASHBOARD
// ==========================================
function StateAdminDashboard({ currentUser, complaints, villages, departments }: DashboardProps) {
  // State statistics
  const total = complaints.length;
  const solved = complaints.filter(c => c.status === 'RESOLVED' || c.status === 'CLOSED').length;
  const speed = 4.2; // days

  // Monthly trends charts
  const trendsData = [
    { month: 'Jan', submitted: 45, resolved: 38 },
    { month: 'Feb', submitted: 52, resolved: 44 },
    { month: 'Mar', submitted: 68, resolved: 50 },
    { month: 'Apr', submitted: 85, resolved: 70 },
    { month: 'May', submitted: 90, resolved: 88 },
    { month: 'Jun', submitted: 110, resolved: 95 }
  ];

  // Hotspot location pins simulation mapping
  const mapHotspots = complaints.map((c, i) => ({
    id: c.id,
    villageName: villages.find(v => v.id === c.villageId)?.name || 'General',
    category: c.category,
    lat: 13 + (i * 0.15), // offset points
    lng: 78 + (i * 0.1)
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">State Jurisdiction</p>
          <p className="text-xl font-extrabold mt-1 text-gov-blue-600 dark:text-gov-blue-400">Andhra Pradesh State</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Active Submissions</p>
          <p className="text-3xl font-extrabold mt-1">{total}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Avg. Resolution Velocity</p>
          <p className="text-3xl font-extrabold mt-1 text-emerald-500">{speed} Days</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recharts Area */}
        <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-4">
          <h3 className="font-bold text-sm font-sans">Monthly Submissions & Redressal Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendsData}>
                <defs>
                  <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorRes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="submitted" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorSub)" />
                <Area type="monotone" dataKey="resolved" stroke="#10b981" fillOpacity={1} fill="url(#colorRes)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Map Cluster view */}
        <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="font-bold text-sm font-sans flex items-center gap-1">
              <Map className="w-5 h-5 text-gov-green-600" /> State Hotspot Cluster Mapping
            </h3>
            <p className="text-[11px] text-slate-400">Mocking locations pin boundaries across villages.</p>
          </div>

          <div className="h-44 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-gov-dark-border overflow-hidden relative flex items-center justify-center">
            {/* Draw a stylized representation maps background */}
            <div className="absolute inset-0 bg-slate-200/50 dark:bg-slate-900/60 opacity-30 flex flex-wrap gap-4 p-2 select-none pointer-events-none">
              {Array.from({ length: 30 }).map((_, i) => (
                <div key={i} className="w-8 h-8 rounded border border-slate-300 dark:border-slate-800" />
              ))}
            </div>
            
            {/* Render pins */}
            {mapHotspots.map(pin => (
              <motion.div
                key={pin.id}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: Math.random() }}
                className="absolute text-gov-blue-600 dark:text-gov-blue-400 cursor-help"
                style={{ 
                  left: `${((pin.lat - 13) * 500) % 80 + 10}%`, 
                  top: `${((pin.lng - 78) * 500) % 60 + 20}%` 
                }}
                title={`Village: ${pin.villageName} | Category: ${pin.category}`}
              >
                <MapPin className="w-6 h-6 drop-shadow-premium text-gov-green-600 animate-pulse-slow" />
              </motion.div>
            ))}
            <span className="absolute bottom-2 right-2 text-[9px] font-bold bg-white dark:bg-gov-dark-card px-2 py-0.5 rounded border">Google Maps Live Clusters</span>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1">
              <Download className="w-4 h-4" /> Download PDF Reports
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT: SUPER ADMIN DASHBOARD
// ==========================================
function SuperAdminDashboard({ currentUser, users, setUsers, complaints, villages, departments, addToast }: DashboardProps) {
  const userList = users || [];
  // Toggle for AI System Settings
  const [aiEnabled, setAiEnabled] = useState<boolean>(true);
  const [auditLogs, setAuditLogs] = useState<any[]>([
    { id: '1', action: 'User authentication', user: 'Aditya Sen', ip: '192.168.1.1', time: '2026-07-16T17:45:00Z' },
    { id: '2', action: 'Modified department assignment rules', user: 'Aditya Sen', ip: '192.168.1.1', time: '2026-07-16T17:50:00Z' }
  ]);

  const handleUserStatusToggle = (userId: string) => {
    const updated = userList.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE';
        addToast(`User ${u.name} status updated to ${nextStatus}`, 'warning');
        return { ...u, status: nextStatus };
      }
      return u;
    });
    setUsers(updated);
    setAuditLogs(prev => [
      { id: Date.now().toString(), action: `Modified user status for ID ${userId}`, user: currentUser.name, ip: '127.0.0.1', time: new Date().toISOString() },
      ...prev
    ]);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">System Status</p>
          <p className="text-xl font-extrabold mt-1 text-emerald-500">ONLINE</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Total User Accounts</p>
          <p className="text-3xl font-extrabold mt-1">{userList.length}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Total Complaints Logged</p>
          <p className="text-3xl font-extrabold mt-1">{complaints.length}</p>
        </div>
        <div className="p-5 rounded-2xl bg-white dark:bg-gov-dark-card border border-slate-200/60 dark:border-gov-dark-border/60 shadow-soft">
          <p className="text-[10px] font-bold text-slate-400 uppercase">AI Processing Health</p>
          <p className="text-3xl font-extrabold mt-1 text-gov-blue-500">99.8%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* User Management */}
        <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-4">
          <h3 className="font-bold text-sm font-sans flex items-center gap-1">
            <Users className="w-5 h-5 text-gov-blue-600" /> User Accounts Directory
          </h3>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {userList.map(u => (
              <div key={u.id} className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold">{u.name}</span>
                  <p className="text-[9px] text-slate-400 uppercase tracking-widest">{u.role}</p>
                </div>
                <button 
                  onClick={() => handleUserStatusToggle(u.id)}
                  className={`px-3 py-1 rounded-lg font-bold text-[10px] ${
                    u.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20' : 'bg-rose-500/10 text-rose-500 hover:bg-rose-500/20'
                  }`}
                >
                  {u.status}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* AI System Control */}
        <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 shadow-premium space-y-6">
          <h3 className="font-bold text-sm font-sans flex items-center gap-1">
            <Sliders className="w-5 h-5 text-gov-green-600" /> AI Systems Control Center
          </h3>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-gov-dark-border space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-semibold text-xs">Auto-Classification Routing</span>
                <p className="text-[10px] text-slate-400">Routes incoming complaints to correct department automatically</p>
              </div>
              <input 
                type="checkbox" 
                checked={aiEnabled} 
                onChange={() => setAiEnabled(!aiEnabled)}
                className="w-4 h-4 text-gov-green-600 border-gray-300 rounded focus:ring-gov-green-500"
              />
            </div>
            
            <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-3">
              <div>
                <span className="font-semibold text-xs">Whisper Translation Engine</span>
                <p className="text-[10px] text-slate-400">Translates regional speech recordings to English</p>
              </div>
              <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded font-bold">STABLE</span>
            </div>
          </div>

          {/* Audit Logs */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs font-sans">Audit System Logs</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto pr-2">
              {auditLogs.map((log, index) => (
                <div key={index} className="text-[10px] text-slate-400 border-b pb-1 flex justify-between">
                  <span>{log.action} ({log.user})</span>
                  <span>{new Date(log.time).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// COMPONENT: REGISTER COMPLAINT FORM
// ==========================================
interface FormProps {
  villages: any[];
  departments: any[];
  onSubmit: (newComplaint: any) => void;
  addToast: any;
}

function ComplaintRegistrationForm({ villages, departments, onSubmit, addToast }: FormProps) {
  const [step, setStep] = useState<number>(1);

  // Form Fields State
  const [citizenName, setCitizenName] = useState<string>('');
  const [citizenPhone, setCitizenPhone] = useState<string>('');
  const [citizenEmail, setCitizenEmail] = useState<string>('');
  const [citizenAadhaar, setCitizenAadhaar] = useState<string>('');
  const [villageId, setVillageId] = useState<string>('v1');

  const [category, setCategory] = useState<string>('Water & Irrigation');
  const [subject, setSubject] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [priority, setPriority] = useState<string>('Medium');
  const [incidentDate, setIncidentDate] = useState<string>('2026-07-16');

  // File states
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  
  // Audio state
  const [recording, setRecording] = useState<boolean>(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);

  // Simulated AI status
  const [processingAI, setProcessingAI] = useState<boolean>(false);

  const startRecording = () => {
    setRecording(true);
    addToast('Recording speech audio... speak clearly into your microphone.', 'info');
  };

  const stopRecording = () => {
    setRecording(false);
    // simulated recording URL
    setAudioURL('simulated_audio_data.mp3');
    addToast('Speech recording completed. Running Whisper Speech-to-Text translation...', 'success');
    
    // Simulate speech conversion
    setProcessingAI(true);
    setTimeout(() => {
      setSubject('Drinking water supply disrupted in school road');
      setDescription('Since last Sunday, water has stopped coming to the main taps. We checked and found a blockage near the secondary valve. All villagers on school road are affected.');
      setCategory('Water & Irrigation');
      setPriority('High');
      setProcessingAI(false);
      addToast('Speech transcription, English translation, and auto-classification completed!', 'success');
    }, 2000);
  };

  const handleFormSubmit = () => {
    if (!citizenName || !citizenPhone || !citizenEmail || !subject || !description) {
      addToast('Please fill out all required fields before submitting.', 'error');
      return;
    }

    const matchedDept = departments.find(d => category.toLowerCase().includes(d.name.toLowerCase().split(' ')[0]) || d.name.toLowerCase().includes(category.toLowerCase()));

    const newComp = {
      id: `GC-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      citizenName,
      citizenPhone,
      citizenEmail,
      citizenAadhaar: citizenAadhaar || null,
      villageId,
      departmentId: matchedDept ? matchedDept.id : 'd1',
      subject,
      description,
      category,
      priority,
      incidentDate,
      status: 'SUBMITTED',
      gpsLat: 14.68 + (Math.random() * 0.05),
      gpsLng: 77.60 + (Math.random() * 0.05),
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1542044896530-05d85be9b11a?q=80&w=600',
      audioUrl: audioURL,
      isDuplicate: false,
      duplicateOfId: null,
      createdAt: new Date().toISOString(),
      aiAnalysis: {
        sentiment: priority === 'Critical' ? 'Critical' : (priority === 'High' ? 'Urgent' : 'Neutral'),
        urgencyScore: priority === 'Critical' ? 95 : (priority === 'High' ? 80 : 45),
        detectedLanguage: audioURL ? 'Hindi/Regional' : 'English',
        englishTranslation: description,
        summaryLines: `Automated summary: ${subject}. Routed to ${category}.`,
        isBlurryOrFake: false,
        ocrTextExtracted: ''
      },
      statusLogs: [
        { id: Date.now().toString(), status: 'SUBMITTED', comments: 'Grievance submitted successfully. Routing to department.', timestamp: new Date().toISOString(), updater: 'System AI' }
      ],
      feedback: null
    };

    onSubmit(newComp);
  };

  return (
    <motion.div
      key="register"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="max-w-xl mx-auto space-y-6"
    >
      <div className="bg-white dark:bg-gov-dark-card border border-slate-200 dark:border-gov-dark-border rounded-3xl p-6 sm:p-8 shadow-premium space-y-6">
        
        {/* Step Indicator Header */}
        <div className="flex justify-between items-center border-b border-slate-100 dark:border-gov-dark-border pb-4">
          <div>
            <h2 className="text-xl font-bold font-sans">Submit Rural Grievance</h2>
            <p className="text-[11px] text-slate-400">Step {step} of 4: {
              step === 1 ? 'Personal Details' :
              step === 2 ? 'Complaint Details' :
              step === 3 ? 'Attachments & Audio' :
              'Preview & Finalize'
            }</p>
          </div>
          <span className="text-xs font-bold bg-gov-green-600/10 text-gov-green-600 px-2 py-0.5 rounded">Multi-Step</span>
        </div>

        {/* STEP 1: PERSONAL DETAILS */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Citizen Name *</label>
              <input
                type="text"
                placeholder="Ramesh Kumar"
                value={citizenName}
                onChange={(e) => setCitizenName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-semibold">Phone Number *</label>
                <input
                  type="tel"
                  placeholder="9876543210"
                  value={citizenPhone}
                  onChange={(e) => setCitizenPhone(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-semibold">Email Address *</label>
                <input
                  type="email"
                  placeholder="ramesh@gmail.com"
                  value={citizenEmail}
                  onChange={(e) => setCitizenEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Aadhaar Card Number (Optional)</label>
              <input
                type="text"
                placeholder="XXXX-XXXX-XXXX"
                value={citizenAadhaar}
                onChange={(e) => setCitizenAadhaar(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Village Secretariat *</label>
              <select
                value={villageId}
                onChange={(e) => setVillageId(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
              >
                {villages.map(v => (
                  <option key={v.id} value={v.id}>{v.name} ({v.district}, {v.state})</option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* STEP 2: COMPLAINT DETAILS */}
        {step === 2 && (
          <div className="space-y-4">
            {processingAI && (
              <div className="p-4 rounded-xl bg-gov-blue-500/5 border border-gov-blue-500/20 text-xs text-gov-blue-600 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Running Whisper audio analysis translation model...</span>
              </div>
            )}
            
            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Department Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
              >
                <option value="Water & Irrigation">Water & Irrigation</option>
                <option value="Electricity & Energy">Electricity & Energy</option>
                <option value="Roads & Infrastructure">Roads & Infrastructure</option>
                <option value="Sanitation & Waste">Sanitation & Waste</option>
                <option value="Agriculture & Livestock">Agriculture & Livestock</option>
                <option value="Health & Care">Health & Care</option>
                <option value="Education & Schools">Education & Schools</option>
                <option value="Pensions & Welfare">Pensions & Welfare</option>
                <option value="Ration & Supplies">Ration & Supplies</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Subject Title *</label>
              <input
                type="text"
                placeholder="e.g. Street light transformer damaged school road"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs text-slate-400 font-semibold">Detailed Description *</label>
              <textarea
                placeholder="Provide accurate address indicators, duration of the issue, and specific details."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-semibold">Estimated Urgency *</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-slate-400 font-semibold">Incident Date</label>
                <input
                  type="date"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-gov-dark-border bg-slate-50 dark:bg-slate-900 text-xs focus:border-gov-green-500 outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: ATTACHMENTS & VOICE */}
        {step === 3 && (
          <div className="space-y-6">
            
            {/* VOICE RECORDER COMPONENT */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-gov-dark-border text-center space-y-4">
              <div>
                <span className="font-semibold text-xs">Voice Complaint (AI Whisper Transcription)</span>
                <p className="text-[10px] text-slate-400">Record in Hindi, Telugu, Tamil, Marathi, Punjabi, etc. Auto translation will trigger.</p>
              </div>

              <div className="flex items-center justify-center gap-3">
                {!recording ? (
                  <button 
                    type="button"
                    onClick={startRecording}
                    className="w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center hover:scale-105 transition-transform"
                  >
                    <Mic className="w-5 h-5" />
                  </button>
                ) : (
                  <button 
                    type="button"
                    onClick={stopRecording}
                    className="w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center animate-pulse"
                  >
                    <Square className="w-5 h-5" />
                  </button>
                )}
              </div>

              {audioURL && (
                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-gov-green-600">
                  <Check className="w-4 h-4" /> Audio Recording Ready
                </div>
              )}
            </div>

            {/* OCR FILE UPLOADER */}
            <div className="p-5 rounded-2xl border-2 border-dashed border-slate-200 dark:border-gov-dark-border text-center space-y-3">
              <Upload className="w-8 h-8 text-slate-400 mx-auto" />
              <div>
                <span className="font-semibold text-xs block">Upload Incident Image or PDF Documents</span>
                <p className="text-[9px] text-slate-400">Supports OCR analysis for certificates and Aadhaar card validations.</p>
              </div>
              <button 
                type="button" 
                onClick={() => {
                  setImageUrl('https://images.unsplash.com/photo-1542044896530-05d85be9b11a?q=80&w=600');
                  addToast('Sample image attached and parsed through OCR simulation.', 'info');
                }}
                className="px-3.5 py-1.5 rounded-lg border text-xs font-semibold hover:bg-slate-50"
              >
                Simulate File Attach
              </button>
              {imageUrl && (
                <p className="text-[10px] text-emerald-500 font-semibold">✓ Image.jpg attached</p>
              )}
            </div>
          </div>
        )}

        {/* STEP 4: PREVIEW & SUBMIT */}
        {step === 4 && (
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl space-y-2">
              <h4 className="font-bold text-sm border-b pb-1.5 mb-2 font-sans">Citizen Details</h4>
              <p><strong className="text-slate-400">Name:</strong> {citizenName}</p>
              <p><strong className="text-slate-400">Phone:</strong> {citizenPhone}</p>
              <p><strong className="text-slate-400">Email:</strong> {citizenEmail}</p>
              <p><strong className="text-slate-400">Village Secretariat:</strong> {villages.find(v => v.id === villageId)?.name}</p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl space-y-2">
              <h4 className="font-bold text-sm border-b pb-1.5 mb-2 font-sans">Complaint Details</h4>
              <p><strong className="text-slate-400">Category:</strong> {category}</p>
              <p><strong className="text-slate-400">Subject:</strong> {subject}</p>
              <p><strong className="text-slate-400">Description:</strong> {description}</p>
              <p><strong className="text-slate-400">Urgency:</strong> {priority}</p>
            </div>
          </div>
        )}

        {/* Form Footer Buttons */}
        <div className="flex justify-between pt-4 border-t border-slate-100 dark:border-gov-dark-border">
          {step > 1 ? (
            <button 
              type="button" 
              onClick={() => setStep(prev => prev - 1)} 
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold hover:bg-slate-50"
            >
              Previous
            </button>
          ) : <div />}

          {step < 4 ? (
            <button 
              type="button" 
              onClick={() => {
                if (step === 1 && (!citizenName || !citizenPhone || !citizenEmail)) {
                  addToast('Name, Phone, and Email are required.', 'error');
                  return;
                }
                if (step === 2 && (!subject || !description)) {
                  addToast('Subject and description are required.', 'error');
                  return;
                }
                setStep(prev => prev + 1);
              }}
              className="px-5 py-2 rounded-xl bg-slate-950 text-white dark:bg-white dark:text-slate-900 text-xs font-semibold hover:opacity-90"
            >
              Next Step
            </button>
          ) : (
            <button 
              type="button" 
              onClick={handleFormSubmit}
              className="px-6 py-2 rounded-xl bg-gov-green-600 text-white text-xs font-semibold shadow-premium hover:bg-gov-green-700"
            >
              Submit Grievance
            </button>
          )}
        </div>

      </div>
    </motion.div>
  );
}
