import React, { useState, useEffect } from 'react';
import { 
  Shield, Check, Users, RefreshCw, X, Eye, Lock, ArrowRight, Sparkles, Building, Globe, LogIn 
} from 'lucide-react';
import { User, Grievance, Village, Department, LanguageCode, AppNotification } from './types';
import { ApiService } from './services/apiService';
import { Navbar } from './components/Navbar';
import { CitizenDashboard } from './components/CitizenDashboard';
import { OfficerDashboards } from './components/OfficerDashboards';
import { VoiceGrievanceModal } from './components/VoiceGrievanceModal';
import { AIChatAssistant } from './components/AIChatAssistant';
import { GrievanceReceiptModal } from './components/GrievanceReceiptModal';
import { SchemeCheckerModal } from './components/SchemeCheckerModal';
import { AuthModal } from './components/AuthModal';
import { TRANSLATIONS } from './data/translations';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  // Language state
  const [currentLanguage, setCurrentLanguage] = useState<LanguageCode>('en');

  // Backend state
  const [backendOnline, setBackendOnline] = useState<boolean>(false);

  // App Data states
  const [departments, setDepartments] = useState<Department[]>([]);
  const [villages, setVillages] = useState<Village[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [complaints, setComplaints] = useState<Grievance[]>([]);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  // Navigation & Authenticated User session states
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Modals state
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [showVoiceModal, setShowVoiceModal] = useState<boolean>(false);
  const [showAIChatModal, setShowAIChatModal] = useState<boolean>(false);
  const [showSchemeModal, setShowSchemeModal] = useState<boolean>(false);
  const [selectedReceiptGrievance, setSelectedReceiptGrievance] = useState<Grievance | null>(null);

  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  // Initialize theme class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Load initial dataset & check backend connectivity (runs on mount and whenever user session changes)
  useEffect(() => {
    const init = async () => {
      const isOnline = await ApiService.checkBackendHealth();
      setBackendOnline(isOnline);

      setDepartments(ApiService.getDepartments());
      setVillages(ApiService.getVillages());
      setUsers(ApiService.getUsers());

      const fetchedComplaints = await ApiService.fetchComplaints();
      setComplaints(fetchedComplaints);
    };

    init();
  }, [currentUser]);

  // Handle Grievance lodging
  const handleCreateGrievance = async (data: Partial<Grievance>) => {
    const created = await ApiService.createComplaint(data);
    setComplaints(prev => [created, ...prev]);

    // Add push notification
    const newNotif: AppNotification = {
      id: `n-${Date.now()}`,
      title: 'Grievance Lodged',
      message: `Your grievance ${created.id} was filed and assigned to ${created.category}`,
      type: 'success',
      timestamp: new Date().toISOString(),
      read: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  // Handle status updates from Officer console
  const handleUpdateStatus = async (
    id: string, 
    newStatus: Grievance['status'], 
    comments: string, 
    proofUrl?: string
  ) => {
    const updated = await ApiService.updateComplaintStatus(id, newStatus, comments, currentUser?.name || 'Officer', proofUrl);
    if (updated) {
      setComplaints(prev => prev.map(c => c.id === id ? updated : c));
    }
  };

  // Handle feedback rating submission
  const handleFeedbackSubmit = async (id: string, rating: number, comments: string) => {
    const updated = await ApiService.submitFeedback(id, rating, comments);
    if (updated) {
      setComplaints(prev => prev.map(c => c.id === id ? updated : c));
    }
  };

  // Handle Grievance Deletion (Withdrawal)
  const handleDeleteGrievance = async (id: string) => {
    const success = await ApiService.deleteComplaint(id);
    if (success) {
      setComplaints(prev => prev.filter(c => c.id !== id));
      
      const newNotif: AppNotification = {
        id: `n-${Date.now()}`,
        title: 'Grievance Withdrawn',
        message: `Your grievance ${id} was successfully withdrawn.`,
        type: 'info',
        timestamp: new Date().toISOString(),
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors font-sans selection:bg-emerald-500 selection:text-white flex flex-col">
      
      {/* Main Top Header Navbar */}
      <Navbar
        currentUser={currentUser}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        currentLanguage={currentLanguage}
        setLanguage={setCurrentLanguage}
        onOpenAuthModal={() => setShowAuthModal(true)}
        onLogout={() => setCurrentUser(null)}
        onOpenAIChat={() => setShowAIChatModal(true)}
        onOpenSchemeModal={() => setShowSchemeModal(true)}
        backendOnline={backendOnline}
        notifications={notifications}
        onNavigate={() => {}}
      />

      {/* Main Body View */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {currentUser ? (
          currentUser.role === 'CITIZEN' ? (
            <CitizenDashboard
              complaints={complaints.filter(c => c.citizenPhone === currentUser.phone || currentUser.role === 'CITIZEN')}
              villages={villages}
              departments={departments}
              currentLanguage={currentLanguage}
              onOpenVoiceModal={() => setShowVoiceModal(true)}
              onOpenSchemeModal={() => setShowSchemeModal(true)}
              onOpenReceiptModal={(g) => setSelectedReceiptGrievance(g)}
              onSubmitNewGrievance={handleCreateGrievance}
              onFeedbackSubmit={handleFeedbackSubmit}
              onDeleteGrievance={handleDeleteGrievance}
            />
          ) : (
            <OfficerDashboards
              currentUser={currentUser}
              complaints={complaints}
              villages={villages}
              departments={departments}
              users={users}
              onUpdateStatus={handleUpdateStatus}
            />
          )
        ) : (
          /* Public Unauthenticated Landing Gate */
          <div className="space-y-16">
            <div className="py-12 sm:py-16 text-center max-w-3xl mx-auto space-y-6 bg-white/40 dark:bg-slate-900/40 p-8 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 backdrop-blur-md shadow-xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-xs font-bold border border-indigo-200 dark:border-indigo-800">
                <Shield className="w-3.5 h-3.5" />
                <span>🇮🇳 National Smart Governance Initiative</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
                E-Rural Complaint Box
              </h1>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
                AI-powered platform enabling transparent complaint registration, multilingual communication, real-time tracking, and faster resolution. Register using voice or text in your native language.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-700 hover:to-indigo-700 text-white font-extrabold text-sm shadow-xl shadow-emerald-600/20 transition flex items-center gap-2 cursor-pointer"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Register / Sign In</span>
                </button>

                <button
                  onClick={() => setShowSchemeModal(true)}
                  className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white font-bold text-sm border border-slate-300 dark:border-slate-700 shadow-md transition flex items-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-indigo-500" />
                  <span>Explore Schemes</span>
                </button>
              </div>

              {/* Quick Metrics Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-10 text-left">
                <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-xs">
                  <div className="text-xs text-slate-400 font-medium">Villages Connected</div>
                  <div className="text-xl font-black text-slate-900 dark:text-white mt-1">1,240+</div>
                </div>
                <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-xs">
                  <div className="text-xs text-slate-400 font-medium">Grievances Resolved</div>
                  <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">94.8%</div>
                </div>
                <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-xs">
                  <div className="text-xs text-slate-400 font-medium">Avg SLA Time</div>
                  <div className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-1">1.8 Days</div>
                </div>
                <div className="bg-white/60 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700/60 shadow-xs">
                  <div className="text-xs text-slate-400 font-medium">Languages Supported</div>
                  <div className="text-xl font-black text-amber-500 mt-1">12 Locales</div>
                </div>
              </div>
            </div>

            {/* Feature Cards Grid */}
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-center text-slate-900 dark:text-white">Platform Core Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-rose-500 flex items-center justify-center font-bold text-lg">🎙️</div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-4">Multilingual Voice Complaints</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">Speak naturally in Hindi, Telugu, Tamil, or Kannada. Whisper AI transcribes and auto-translates to English for authorities.</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500 flex items-center justify-center font-bold text-lg">📍</div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-4">GPS & Pincode Geolocation</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">Entering pincodes auto-resolves State, District, and Mandal. Use GPS coordinate buttons to map problem coordinates instantly.</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:shadow-md transition">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 flex items-center justify-center font-bold text-lg">👁️</div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-4">Seen-by-Superior Audits</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">Follow your complaint with a visual tracking banner indicating precisely which supervisor has viewed or verified it.</p>
                </div>
              </div>
            </div>

            {/* How It Works Timeline */}
            <div className="space-y-6 text-center max-w-4xl mx-auto">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">How Grievance Redressal Works</h2>
              <div className="grid grid-cols-1 sm:grid-cols-6 gap-4 pt-6 text-xs font-semibold text-slate-600 dark:text-slate-300">
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center mx-auto">1</div>
                  <div>Register / Authenticate</div>
                </div>
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center mx-auto">2</div>
                  <div>Lodge Grievance</div>
                </div>
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center mx-auto">3</div>
                  <div>AI Category Routing</div>
                </div>
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center mx-auto">4</div>
                  <div>Officer Assigned</div>
                </div>
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center mx-auto">5</div>
                  <div>Status Updated</div>
                </div>
                <div className="space-y-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white flex items-center justify-center mx-auto">6</div>
                  <div>Citizen Feedback</div>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-center text-slate-900 dark:text-white">Citizen Success Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-100/50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-850">
                  <p className="text-xs text-slate-600 dark:text-slate-350 italic">"I could submit my pipeline complaint in Telugu via the voice portal. I didn't have to write or go to the block office. Within 2 days, the supervisor fixed it."</p>
                  <div className="mt-4 font-bold text-xs text-slate-800 dark:text-white">- Ramakrishna Reddy, Anantapur</div>
                </div>
                <div className="bg-slate-100/50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-850">
                  <p className="text-xs text-slate-600 dark:text-slate-350 italic">"The GPS locator and photo uploader made it very easy to highlight road potholes. We could track exactly when the Panchayat Secretary viewed the complaint."</p>
                  <div className="mt-4 font-bold text-xs text-slate-800 dark:text-white">- Sunita Patil, Somalapuram</div>
                </div>
              </div>
            </div>

            {/* FAQs */}
            <div className="space-y-6 max-w-3xl mx-auto">
              <h2 className="text-2xl font-black text-center text-slate-900 dark:text-white">Frequently Asked Questions</h2>
              <div className="space-y-4 text-xs">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h4 className="font-bold text-slate-950 dark:text-white">Can I file a complaint without typing?</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">Yes, click the microphone button next to inputs or use the bold "बोलकर शिकायत दर्ज करें" voice uploader card to file the grievance entirely using your voice.</p>
                </div>
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <h4 className="font-bold text-slate-950 dark:text-white">How does the system ensure my complaint reaches the right department?</h4>
                  <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">E-Rural uses a custom AI routing pipeline that scans transcription texts, resolves category types (water, electricity, roads), assigns priority levels, and maps them to corresponding departments.</p>
                </div>
              </div>
            </div>

            {/* Government Footer */}
            <footer className="border-t border-slate-200 dark:border-slate-850 pt-8 pb-4 text-xs text-slate-500">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-left mb-6">
                <div>
                  <h5 className="font-bold text-slate-950 dark:text-white mb-2">Government Links</h5>
                  <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                    <li><a href="#" className="hover:underline">Digital India</a></li>
                    <li><a href="#" className="hover:underline">National Portal of India</a></li>
                    <li><a href="#" className="hover:underline">MyGov India</a></li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-bold text-slate-950 dark:text-white mb-2">Legal & Privacy</h5>
                  <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                    <li><a href="#" className="hover:underline">Privacy Policy</a></li>
                    <li><a href="#" className="hover:underline">Terms of Service</a></li>
                    <li><a href="#" className="hover:underline">Security Guidelines</a></li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-bold text-slate-950 dark:text-white mb-2">Department Contact</h5>
                  <ul className="space-y-1 text-slate-600 dark:text-slate-400">
                    <li><a href="#" className="hover:underline">Rural Development Secretariat</a></li>
                    <li><a href="#" className="hover:underline">State Grievance Cell</a></li>
                    <li><a href="#" className="hover:underline">Helpdesk: 1800-RD-1234</a></li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-bold text-slate-950 dark:text-white mb-2">About Platform</h5>
                  <p className="text-slate-400 leading-relaxed text-[11px]">E-Rural is an advanced, AI-enabled governance initiative designed to resolve rural public issues quickly and transparently.</p>
                </div>
              </div>
              <div className="text-center pt-4 border-t border-slate-200 dark:border-slate-850 text-[10px]">
                © 2026 Ministry of Rural Development & Panchayat Raj. Designed for Smart Rural Governance.
              </div>
            </footer>
          </div>
        )
      }</main>

      {/* Authentication Modal (Login / Signup) */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={(user) => setCurrentUser(user)}
        users={users}
        villages={villages}
        departments={departments}
        currentLanguage={currentLanguage}
      />

      {/* Multilingual Voice Grievance Modal */}
      <VoiceGrievanceModal
        isOpen={showVoiceModal}
        onClose={() => setShowVoiceModal(false)}
        onVoiceSubmitted={(transcribed) => {
          handleCreateGrievance({
            citizenName: currentUser?.name || 'Citizen User',
            citizenPhone: currentUser?.phone || '9876543210',
            citizenEmail: currentUser?.email || 'citizen@gramaconnect.gov.in',
            villageId: currentUser?.villageId || 'v1',
            category: transcribed.category,
            priority: transcribed.priority as Grievance['priority'],
            subject: transcribed.translation,
            description: `[Voice Complaint Transcribed from ${transcribed.detectedLanguage}]: "${transcribed.transcription}"\n\n[English Translation]: ${transcribed.translation}`,
            aiAnalysis: {
              sentiment: 'Urgent Voice',
              urgencyScore: 80,
              detectedLanguage: transcribed.detectedLanguage,
              englishTranslation: transcribed.translation,
              summaryLines: transcribed.translation,
              isBlurryOrFake: false,
              ocrTextExtracted: ''
            }
          });
        }}
        currentLanguage={currentLanguage}
      />

      {/* Government AI Assistant Floating Bot */}
      <AIChatAssistant
        isOpen={showAIChatModal}
        onClose={() => setShowAIChatModal(false)}
        complaints={complaints}
        onOpenSchemeModal={() => {
          setShowAIChatModal(false);
          setShowSchemeModal(true);
        }}
      />

      {/* Printable Grievance Receipt Modal */}
      <GrievanceReceiptModal
        isOpen={!!selectedReceiptGrievance}
        onClose={() => setSelectedReceiptGrievance(null)}
        grievance={selectedReceiptGrievance}
        villages={villages}
      />

      {/* Welfare Scheme Eligibility Modal */}
      <SchemeCheckerModal
        isOpen={showSchemeModal}
        onClose={() => setShowSchemeModal(false)}
      />

    </div>
  );
}
