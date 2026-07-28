import React, { useState } from 'react';
import { 
  Shield, CheckCircle, Clock, AlertTriangle, Filter, Search, Eye, RefreshCw, 
  FileSpreadsheet, Map, Users, TrendingUp, Sparkles, Building, Check, X, ArrowUpRight
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Grievance, User, Village, Department } from '../types';
import { GISHeatmapView } from './GISHeatmapView';
const getMockTranslation = (text: string, targetLanguage: string): string => {
  const isPothole = text.toLowerCase().includes('road') || text.toLowerCase().includes('पुल') || text.toLowerCase().includes('రహదారి') || text.toLowerCase().includes('ರಸ್ತೆ');
  const isWater = text.toLowerCase().includes('water') || text.toLowerCase().includes('पानी') || text.toLowerCase().includes('నీరు') || text.toLowerCase().includes('ನೀರು');
  const isElectricity = text.toLowerCase().includes('light') || text.toLowerCase().includes('power') || text.toLowerCase().includes('बिजली') || text.toLowerCase().includes('కరెంట్');

  if (targetLanguage === 'Telugu') {
    if (isPothole) return 'రహదారి తీవ్రంగా దెబ్బతింది, గుంతలు ఎక్కువగా ఉన్నాయి, వెంటనే మరమ్మతులు చేయాలి.';
    if (isWater) return 'మా గ్రామ పంచాయతీలో తాగునీటి పైప్‌లైన్ పగిలి నీరు వృధా అవుతోంది, నీటి కొరత ఉంది.';
    if (isElectricity) return 'వీధి దీపాలు వెలగడం లేదు, రాత్రి వేళల్లో ప్రయాణించడం చాలా ప్రమాదകരంగా ఉంది.';
    return 'గ్రామ పరిపాలన సమస్య: దయచేసి వెంటనే పరిష్కరించగలరు.';
  }
  if (targetLanguage === 'Hindi') {
    if (isPothole) return 'सड़क पूरी तरह से टूट चुकी है, गड्ढे बहुत हैं, कृपया तुरंत मरम्मत करवाएं।';
    if (isWater) return 'हमारे वार्ड में पीने के पानी की पाइपलाइन टूट गई है, पानी की बर्बादी हो रही है।';
    if (isElectricity) return 'गली की लाइटें खराब हैं, रात के समय बहुत अंधेरा रहता है, सुरक्षा का खतरा है।';
    return 'ग्रामीण शासन शिकायत: कृपया जल्द से जल्द कार्रवाई करें।';
  }
  if (targetLanguage === 'Tamil') {
    if (isPothole) return 'சாலை மிகவும் மோசமாக சேதமடைந்துள்ளது, உடனடியாக பழுது பார்க்க வேண்டும்.';
    if (isWater) return 'குடிநீர் குழாய் உடைந்து தண்ணீர் வீணாகிறது, உடனே சரிசெய்யவும்.';
    if (isElectricity) return 'தெருவிளக்குகள் எரியவில்லை, இரவில் போவது மிகவும் ஆபத்தானது.';
    return 'கிராம ஊராட்சி புகார்: தயவுசெய்து நடவடிக்கை எடுக்கவும்.';
  }
  if (targetLanguage === 'Kannada') {
    if (isPothole) return 'ರಸ್ತೆಯು ತುಂಬಾ ಹಾಳಾಗಿದ್ದು ಗುಂಡಿಗಳು ಬಿದ್ದಿವೆ, ದಯವಿಟ್ಟು ತಕ್ಷಣ ದುರಸ್ತಿ ಮಾಡಿ.';
    if (isWater) return 'ಕುಡಿಯುವ ನೀರಿನ ಪೈಪ್ ಒಡೆದು ನೀರು ವ್ಯರ್ಥವಾಗುತ್ತಿದೆ, ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.';
    if (isElectricity) return 'ಬೀದಿ ದೀಪಗಳು ಕೆಟ್ಟಿವೆ, ರಾತ್ರಿ ಸಮಯದಲ್ಲಿ ಓಡಾಡುವುದು ಕಷ್ಟಕರವಾಗಿದೆ.';
    return 'ಗ್ರಾಮ ಪಂಚಾಯತ್ ದೂರು: ದಯವಿಟ್ಟು ಶೀಘ್ರವಾಗಿ ಪರಿಹರಿಸಿ.';
  }
  if (targetLanguage === 'Marathi') {
    if (isPothole) return 'रस्ता अतिशय खराब झाला असून खड्डे पडले आहेत, तातडीने दुरुस्ती व्हावी.';
    if (isWater) return 'पिण्याच्या पाण्याची पाईपलाईन फुटल्याने पाणी वाया जात आहे, कृपया दुरुस्त करा.';
    if (isElectricity) return 'स्ट्रीट लाईट बंद आहेत, रात्रीच्या वेळी चालणे सुरक्षित नाही.';
    return 'ग्राम पंचायत तक्रार: कृपया त्वरित कारवाई करावी.';
  }
  // Default fallback English translation
  if (isPothole) return 'The village connecting road is severely damaged with multiple deep potholes. Immediate repairs needed.';
  if (isWater) return 'The main clean drinking water supply pipeline has burst, causing massive water wastage.';
  if (isElectricity) return 'The street lights are completely broken and not functioning, making streets dark and unsafe.';
  return 'Grievance description: Please review and take prompt actions.';
};

interface OfficerDashboardsProps {
  currentUser: User;
  complaints: Grievance[];
  villages: Village[];
  departments: Department[];
  users: User[];
  onUpdateStatus: (id: string, newStatus: Grievance['status'], comments: string, proofUrl?: string) => void;
}

export const OfficerDashboards: React.FC<OfficerDashboardsProps> = ({
  currentUser,
  complaints,
  villages,
  departments,
  users,
  onUpdateStatus
}) => {
  const [selectedGrievance, setSelectedGrievance] = useState<Grievance | null>(null);
  const [statusComment, setStatusComment] = useState('');
  const [resolutionProof, setResolutionProof] = useState('');
  const [translationLang, setTranslationLang] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'queue' | 'gis' | 'analytics'>('queue');
  const [filterDepartment, setFilterDepartment] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Role Specific Calculations
  const totalCount = complaints.length;
  const resolvedCount = complaints.filter(c => c.status === 'RESOLVED').length;
  const processingCount = complaints.filter(c => c.status === 'PROCESSING' || c.status === 'ASSIGNED').length;
  const escalatedCount = complaints.filter(c => c.isEscalated || c.status === 'ESCALATED').length;
  const resolutionRate = Math.round((resolvedCount / (totalCount || 1)) * 100);

  // Analytics Chart Data
  const monthlyData = [
    { month: 'Jan', total: 42, resolved: 38 },
    { month: 'Feb', total: 58, resolved: 50 },
    { month: 'Mar', total: 75, resolved: 68 },
    { month: 'Apr', total: 90, resolved: 82 },
    { month: 'May', total: 110, resolved: 98 },
    { month: 'Jun', total: 135, resolved: 120 },
    { month: 'Jul', total: 160, resolved: 142 }
  ];

  const categoryData = departments.map(d => ({
    name: d.name,
    count: complaints.filter(c => c.category === d.name).length
  }));

  const COLORS = ['#10B981', '#3B82F6', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899', '#06B6D4'];

  const filteredComplaints = complaints.filter(c => {
    if (filterDepartment !== 'all' && c.category !== filterDepartment) return false;
    if (filterStatus !== 'all' && c.status !== filterStatus) return false;
    return true;
  });

  const handleApplyStatusChange = (newStatus: Grievance['status']) => {
    if (!selectedGrievance) return;
    onUpdateStatus(
      selectedGrievance.id,
      newStatus,
      statusComment || `Status updated to ${newStatus} by ${currentUser.name}`,
      resolutionProof || undefined
    );
    setStatusComment('');
    setResolutionProof('');
    setSelectedGrievance(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Officer Header Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 to-indigo-600 flex items-center justify-center font-black text-2xl shadow-lg">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold">{currentUser.name}</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider">
                {currentUser.role.replace('_', ' ')}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Secretariat Administrative & SLA Management Console
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1 bg-slate-800 p-1.5 rounded-2xl border border-slate-700 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('queue')}
            className={`px-3 py-1.5 rounded-xl transition ${activeTab === 'queue' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Work Queue ({filteredComplaints.length})
          </button>
          <button
            onClick={() => setActiveTab('gis')}
            className={`px-3 py-1.5 rounded-xl transition ${activeTab === 'gis' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            GIS Map
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-xl transition ${activeTab === 'analytics' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
          >
            Analytics & SLA
          </button>
        </div>
      </div>

      {/* Stats Counter Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Grievances</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">{totalCount}</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Resolution Rate</div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">{resolutionRate}%</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="text-xs font-medium text-amber-600 dark:text-amber-400">Active Processing</div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-1">{processingCount}</div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
          <div className="text-xs font-medium text-rose-600 dark:text-rose-400">SLA Overdue / Escalated</div>
          <div className="text-2xl font-black text-rose-600 dark:text-rose-400 mt-1">{escalatedCount}</div>
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'queue' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Work Queue Table / Cards */}
          <div className="lg:col-span-2 space-y-4">
            
            {/* Filters bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-800 p-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <span className="font-bold text-slate-700 dark:text-slate-300">Queue Filters:</span>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={filterDepartment}
                  onChange={(e) => setFilterDepartment(e.target.value)}
                  className="bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-2.5 py-1 text-xs"
                >
                  <option value="all">All Departments</option>
                  {departments.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-2.5 py-1 text-xs"
                >
                  <option value="all">All Statuses</option>
                  <option value="SUBMITTED">Submitted</option>
                  <option value="VERIFIED">Verified</option>
                  <option value="PROCESSING">Processing</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
              </div>
            </div>

            {/* List items */}
            {filteredComplaints.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedGrievance(item)}
                className={`p-4 rounded-2xl border transition cursor-pointer ${
                  selectedGrievance?.id === item.id
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-500 shadow-md'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-400">{item.id}</span>
                    {item.isEscalated && (
                      <span className="px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 font-extrabold text-[10px] uppercase">
                        SLA Escalated
                      </span>
                    )}
                  </div>
                  <span className="font-bold text-rose-600 dark:text-rose-400">{item.priority}</span>
                </div>

                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{item.subject}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">{item.description}</p>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-3 mt-2 border-t border-slate-100 dark:border-slate-700">
                  <span>Category: {item.category}</span>
                  <span>Citizen: {item.citizenName}</span>
                </div>
              </div>
            ))}

          </div>

          {/* Officer Action Panel */}
          <div className="lg:col-span-1">
            {selectedGrievance ? (
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                <div className="border-b border-slate-200 dark:border-slate-700 pb-3">
                  <span className="font-mono font-bold text-xs text-indigo-600 dark:text-indigo-400">{selectedGrievance.id}</span>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white mt-1">{selectedGrievance.subject}</h3>
                </div>

                <div className="text-xs space-y-2 text-slate-600 dark:text-slate-300">
                  <div><strong>Complainant:</strong> {selectedGrievance.citizenName} ({selectedGrievance.citizenPhone})</div>
                  <div><strong>Current Status:</strong> {selectedGrievance.status}</div>
                  <div><strong>Category:</strong> {selectedGrievance.category}</div>
                  
                  <div>
                    <strong>Detailed Description:</strong>
                    <p className="mt-1 bg-slate-50 dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700/60 leading-relaxed font-medium">
                      {selectedGrievance.description}
                    </p>
                  </div>
                </div>

                {/* Dynamic Translation Widget */}
                <div className="pt-2 border-t border-slate-250 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-slate-500">Translate:</span>
                    <select
                      value={translationLang}
                      onChange={(e) => setTranslationLang(e.target.value)}
                      className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-0.5 text-[11px] text-slate-800 dark:text-slate-200"
                    >
                      <option value="">-- Choose Language --</option>
                      <option value="English">English</option>
                      <option value="Hindi">Hindi (हिंदी)</option>
                      <option value="Telugu">Telugu (తెలుగు)</option>
                      <option value="Tamil">Tamil (தமிழ்)</option>
                      <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                      <option value="Marathi">Marathi (मराठी)</option>
                    </select>
                  </div>

                  {translationLang && (
                    <div className="mt-2.5 p-2.5 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 text-[11px] leading-relaxed">
                      <div className="font-bold text-indigo-600 dark:text-indigo-400 mb-0.5">
                        🔄 AI Dynamic Translation ({translationLang})
                      </div>
                      <p className="text-slate-700 dark:text-slate-350 italic font-medium">
                        "{getMockTranslation(selectedGrievance.description, translationLang)}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Status Updater Form */}
                <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-700 text-xs">
                  <div className="font-bold text-slate-900 dark:text-white">Update Status & Audit Trail</div>

                  <input
                    type="text"
                    value={statusComment}
                    onChange={(e) => setStatusComment(e.target.value)}
                    placeholder="Add official progress comment..."
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  />

                  <input
                    type="text"
                    value={resolutionProof}
                    onChange={(e) => setResolutionProof(e.target.value)}
                    placeholder="Resolution proof photo URL (optional)"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  />

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      onClick={() => handleApplyStatusChange('VERIFIED')}
                      className="py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs"
                    >
                      Verify Entry
                    </button>
                    <button
                      onClick={() => handleApplyStatusChange('PROCESSING')}
                      className="py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs"
                    >
                      Set Processing
                    </button>
                  </div>

                  <button
                    onClick={() => handleApplyStatusChange('RESOLVED')}
                    className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow"
                  >
                    Mark Issue Fully RESOLVED
                  </button>
                </div>

              </div>
            ) : (
              <div className="p-8 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                Select a grievance from the work queue to review and take official action
              </div>
            )}
          </div>

        </div>
      )}

      {activeTab === 'gis' && (
        <GISHeatmapView
          complaints={complaints}
          villages={villages}
          onSelectGrievance={(g) => {
            setSelectedGrievance(g);
            setActiveTab('queue');
          }}
        />
      )}

      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Monthly Trend Area Chart */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Monthly Grievance Filing vs Resolution Speed</h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Area type="monotone" dataKey="total" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.2} name="Total Filed" />
                  <Area type="monotone" dataKey="resolved" stroke="#10B981" fill="#10B981" fillOpacity={0.3} name="Resolved" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Department Breakdown Bar Chart */}
          <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">Category Distribution</h4>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData}>
                  <XAxis dataKey="name" stroke="#94a3b8" tick={false} />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Bar dataKey="count" fill="#10B981" radius={[8, 8, 0, 0]}>
                    {categoryData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
