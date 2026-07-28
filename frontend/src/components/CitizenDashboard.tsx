import React, { useState } from 'react';
import { 
  Plus, Search, Filter, Mic, Upload, MapPin, CheckCircle, Clock, AlertTriangle, 
  Sparkles, FileText, Printer, Star, Send, ArrowRight, ShieldCheck, HelpCircle, X, Trash2
} from 'lucide-react';
import { Grievance, Village, Department, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { lookupPincode } from '../data/pincodeData';
const getMockTranslation = (text: string, targetLanguage: string): string => {
  const isPothole = text.toLowerCase().includes('road') || text.toLowerCase().includes('पुल') || text.toLowerCase().includes('రహదారి') || text.toLowerCase().includes('ರಸ್ತೆ');
  const isWater = text.toLowerCase().includes('water') || text.toLowerCase().includes('पानी') || text.toLowerCase().includes('నీరు') || text.toLowerCase().includes('ನೀರು');
  const isElectricity = text.toLowerCase().includes('light') || text.toLowerCase().includes('power') || text.toLowerCase().includes('बिजली') || text.toLowerCase().includes('కరెంట్');

  if (targetLanguage === 'Telugu') {
    if (isPothole) return 'రహదారి తీవ్రంగా దెబ్బతింది, గుಂತలు ఎక్కువగా ఉన్నాయి, వెంటనే మరమ్మతులు చేయాలి.';
    if (isWater) return 'మా గ్రామ పంచాయతీలో తాగునీటి పైప్‌లైన్ పగిలి నీరు వృధా అవుతోంది, నీటి కొರత ఉంది.';
    if (isElectricity) return 'వీధి దీపాలు వెలగడం లేదు, రాత్రి వేళల్లో ప్రయాణించడం చాలా ప్రమాదకరంగా ఉంది.';
    return 'గ್ರಾమ పరిపాలన సమస్య: దయచేసి వెంటనే పరిష్కరించగలరు.';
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
    if (isPothole) return 'ರಸ್ತೆ ಅತಿಶಯ ಖರಾಬ್ ಝಾಲೇ ಅಸೂನ್ ಖಡ್ಡೆ ಪಡಲೇ ಆಹೇತ್, ತಾತಡೀನೇ ದುರುಸ್ತೀ ವ್ಹಾವೀ.';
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

interface CitizenDashboardProps {
  complaints: Grievance[];
  villages: Village[];
  departments: Department[];
  currentLanguage: LanguageCode;
  onOpenVoiceModal: () => void;
  onOpenSchemeModal: () => void;
  onOpenReceiptModal: (g: Grievance) => void;
  onSubmitNewGrievance: (data: Partial<Grievance>) => void;
  onFeedbackSubmit: (id: string, rating: number, comments: string) => void;
  onDeleteGrievance: (id: string) => void;
}

export const CitizenDashboard: React.FC<CitizenDashboardProps> = ({
  complaints,
  villages,
  departments,
  currentLanguage,
  onOpenVoiceModal,
  onOpenSchemeModal,
  onOpenReceiptModal,
  onSubmitNewGrievance,
  onFeedbackSubmit,
  onDeleteGrievance
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  
  const [activeTab, setActiveTab] = useState<'my-complaints' | 'new-complaint'>('my-complaints');
  const [selectedComplaint, setSelectedComplaint] = useState<Grievance | null>(complaints[0] || null);

  // Search/Tracking State
  const [searchQuery, setSearchQuery] = useState('');
  const [translationLang, setTranslationLang] = useState<string>('');

  // Image Upload States
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // New Complaint Form States
  const [name, setName] = useState('Ramesh Kumar');
  const [phone, setPhone] = useState('9876543210');
  const [email, setEmail] = useState('ramesh@gmail.com');
  const [villageId, setVillageId] = useState('v1');
  const [category, setCategory] = useState('Water & Irrigation');
  const [priority, setPriority] = useState<Grievance['priority']>('High');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  // Location auto-lookup states
  const [pincode, setPincode] = useState('');
  const [stateName, setStateName] = useState('');
  const [districtName, setDistrictName] = useState('');
  const [mandalName, setMandalName] = useState('');
  const [suggestedVillages, setSuggestedVillages] = useState<{ id: string; name: string }[]>([]);
  const [isLocating, setIsLocating] = useState(false);

  // Dictation States
  const [isDictating, setIsDictating] = useState(false);
  const [dictationTarget, setDictationTarget] = useState<'subject' | 'description' | null>(null);

  const handlePincodeChange = (pin: string) => {
    setPincode(pin);
    if (pin.length >= 6) {
      const data = lookupPincode(pin);
      setStateName(data.state);
      setDistrictName(data.district);
      setMandalName(data.mandal);
      setSuggestedVillages(data.villages);
      if (data.villages.length > 0) {
        setVillageId(data.villages[0].id);
      }
    } else {
      setStateName('');
      setDistrictName('');
      setMandalName('');
      setSuggestedVillages([]);
    }
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }
    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setIsLocating(false);
        handlePincodeChange('515001');
      },
      (error) => {
        setIsLocating(false);
        alert("Failed to retrieve location: " + error.message);
      }
    );
  };

  const triggerDictation = (target: 'subject' | 'description') => {
    if (isDictating) return;
    setIsDictating(true);
    setDictationTarget(target);

    // Simulate speech-to-text dictation
    setTimeout(() => {
      setIsDictating(false);
      
      let transcribedText = '';
      let englishTranslation = '';

      if (currentLanguage === 'hi') {
        if (target === 'subject') {
          transcribedText = 'हमारे क्षेत्र में पीने के पानी की समस्या';
          englishTranslation = 'Drinking water problem in our area';
        } else {
          transcribedText = 'पिछले ४ दिनों से हमारे वार्ड ३ में पेयजल आपूर्ति ठप है। कृपया इसे तुरंत ठीक कराएं।';
          englishTranslation = 'Drinking water supply has been stopped in our ward 3 for the last 4 days. Please fix it immediately.';
        }
      } else if (currentLanguage === 'te') {
        if (target === 'subject') {
          transcribedText = 'తాగునీటి పైపులైన్ లీకేజీ సమస్య';
          englishTranslation = 'Drinking water pipeline leakage problem';
        } else {
          transcribedText = 'మా వీధిలో పైపులైన్ పగిలిపోయి నీరు వృధా అవుతోంది, రోడ్డు బురదమయంగా మారింది. దయచేసి అధికారులు స్పందించాలి.';
          englishTranslation = 'Pipeline in our street is broken and water is going waste, making the road muddy. Please officers respond.';
        }
      } else {
        // Default English
        if (target === 'subject') {
          transcribedText = 'Street light not working in main block';
          englishTranslation = 'Street light not working in main block';
        } else {
          transcribedText = 'The street light near house 45 has been completely damaged. It is unsafe to walk at night.';
          englishTranslation = 'The street light near house 45 has been completely damaged. It is unsafe to walk at night.';
        }
      }

      if (target === 'subject') {
        setSubject(transcribedText);
      } else {
        setDescription(transcribedText);
      }

      alert(`🎙️ Voice Recognized (${currentLanguage.toUpperCase()}):\n"${transcribedText}"\n\n📝 Automatically Translated to English for authorities:\n"${englishTranslation}"`);
      setDictationTarget(null);
    }, 3000);
  };

  // Rating Feedback States
  const [rating, setRating] = useState(5);
  const [feedbackText, setFeedbackText] = useState('');

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) return;

    onSubmitNewGrievance({
      citizenName: name,
      citizenPhone: phone,
      citizenEmail: email,
      villageId,
      category,
      priority,
      subject,
      description,
      imageUrl: imagePreview || null
    });

    setSubject('');
    setDescription('');
    setImageFile(null);
    setImagePreview(null);
    setActiveTab('my-complaints');
  };

  const filteredComplaints = complaints.filter(c => 
    c.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Top Hero Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-2xl space-y-3 relative z-10">
          <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md uppercase tracking-wider">
            {t.citizenPortal}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {t.heroHeading}
          </h2>
          <p className="text-emerald-100 text-xs sm:text-sm leading-relaxed">
            {t.heroSubheading} • <strong>🎙️ बोलकर शिकायत दर्ज करें:</strong> Click the pulsing red microphone button below to file a grievance using your voice (Hindi, English, Telugu, Tamil, etc.) without typing.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setActiveTab('new-complaint')}
              className="px-4 py-2.5 rounded-xl bg-white text-emerald-800 hover:bg-emerald-50 text-xs font-extrabold shadow-md transition flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>{t.submitGrievance}</span>
            </button>

            <button
              onClick={onOpenVoiceModal}
              className="px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-extrabold shadow-md animate-pulse hover:animate-none transition flex items-center gap-2 border border-rose-400"
              title="Speak in your local language to file"
            >
              <Mic className="w-4 h-4 animate-bounce" style={{ animationDuration: '3s' }} />
              <span>🎙️ बोलकर शिकायत दर्ज करें (Voice-Lodge Portal)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 text-sm font-semibold">
        <button
          onClick={() => setActiveTab('my-complaints')}
          className={`pb-3 px-4 border-b-2 transition ${
            activeTab === 'my-complaints'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          {t.myHistory} ({complaints.length})
        </button>

        <button
          onClick={() => setActiveTab('new-complaint')}
          className={`pb-3 px-4 border-b-2 transition ${
            activeTab === 'new-complaint'
              ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          {t.lodgeForm}
        </button>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'my-complaints' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Grievance List Column */}
          <div className="lg:col-span-1 space-y-3">
            
            {/* Search Tracking Bar */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter Ref ID or subject to track..."
                className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            {filteredComplaints.length === 0 ? (
              <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 text-center text-xs text-slate-400">
                No matching grievances found.
              </div>
            ) : (
              filteredComplaints.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedComplaint(item)}
                  className={`p-4 rounded-2xl border transition cursor-pointer ${
                    selectedComplaint?.id === item.id
                    ? 'bg-emerald-50/80 dark:bg-emerald-950/30 border-emerald-500 shadow-md'
                    : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="font-mono font-extrabold text-emerald-700 dark:text-emerald-400">
                    {item.id}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    item.status === 'RESOLVED' 
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' 
                      : item.status === 'PROCESSING' 
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300' 
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                  }`}>
                    {item.status}
                  </span>
                </div>

                <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                  {item.subject}
                </h4>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1">
                  {item.description}
                </p>

                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-3 mt-2 border-t border-slate-100 dark:border-slate-700/60">
                  <span>{item.category}</span>
                  <span>{new Date(item.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
              </div>
            )))}
          </div>

          {/* Grievance Timeline Detail Column */}
          <div className="lg:col-span-2">
            {selectedComplaint ? (
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
                
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-700 pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-black text-lg text-emerald-600 dark:text-emerald-400">
                        {selectedComplaint.id}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300">
                        {selectedComplaint.priority} Priority
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                      {selectedComplaint.subject}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => onOpenReceiptModal(selectedComplaint)}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-white text-xs font-bold flex items-center gap-1.5 transition"
                    >
                      <Printer className="w-4 h-4 text-emerald-600" />
                      <span>{t.downloadReceipt}</span>
                    </button>

                    {selectedComplaint.status === 'SUBMITTED' && (
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to withdraw and delete this grievance? This action cannot be undone.')) {
                            onDeleteGrievance(selectedComplaint.id);
                            setSelectedComplaint(null);
                          }
                        }}
                        className="px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:hover:bg-rose-900/60 dark:text-rose-300 text-xs font-bold flex items-center gap-1.5 transition border border-rose-300 dark:border-rose-900"
                        title="Withdraw incorrect grievance"
                      >
                        <Trash2 className="w-4 h-4 text-rose-600" />
                        <span>Withdraw Grievance</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* AI Analysis Summary Box */}
                <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/20 dark:to-teal-950/20 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    <span className="flex items-center gap-1">
                      <Sparkles className="w-4 h-4 text-emerald-600" /> E-Rural AI Smart Audit
                    </span>
                    <span>Urgency Score: {selectedComplaint.aiAnalysis.urgencyScore}%</span>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <strong>Summary:</strong> {selectedComplaint.aiAnalysis.summaryLines}
                  </p>
                </div>

                {/* Seen / Viewed Tracking Status Indicator */}
                {selectedComplaint.status !== 'SUBMITTED' ? (
                  <div className="flex items-center gap-2.5 p-3 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 rounded-xl text-xs">
                    <span className="text-lg">👁️</span>
                    <div>
                      <p className="font-bold text-blue-800 dark:text-blue-300">Grievance Seen & Reviewed by Superior Authority</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Reviewed by: <strong className="text-slate-700 dark:text-slate-200">{selectedComplaint.statusLogs.find(l => l.status !== 'SUBMITTED')?.updater || 'Officer'}</strong> • Processed to <strong className="text-blue-700 dark:text-blue-400">{selectedComplaint.status}</strong> state.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5 p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-700/60 rounded-xl text-xs text-slate-500">
                    <span className="text-lg">⏳</span>
                    <div>
                      <p className="font-bold text-slate-700 dark:text-slate-300">Awaiting Secretariat Review</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">Submitted into queues. A superior officer will view and assign it shortly.</p>
                    </div>
                  </div>
                )}

                {/* Description & Photo Attachment */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-bold text-xs uppercase text-slate-400">Detailed Description</h5>
                    <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 leading-relaxed">
                      {selectedComplaint.description}
                    </p>

                    {/* Dynamic Translation Widget */}
                    <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-850">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-slate-500">Translate Complaint:</span>
                        <select
                          value={translationLang}
                          onChange={(e) => setTranslationLang(e.target.value)}
                          className="bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-0.5 text-[11px] text-slate-800 dark:text-slate-200"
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
                        <div className="mt-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[11px] leading-relaxed">
                          <div className="font-bold text-emerald-600 dark:text-emerald-400 mb-0.5">
                            🔄 AI Dynamic Translation ({translationLang})
                          </div>
                          <p className="text-slate-700 dark:text-slate-350 italic font-medium">
                            "{getMockTranslation(selectedComplaint.description, translationLang)}"
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                  {selectedComplaint.imageUrl && (
                    <div>
                      <h5 className="font-bold text-xs uppercase text-slate-400 mb-1">Uploaded Attachment / Photo</h5>
                      <div className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm hover:shadow transition bg-slate-100 dark:bg-slate-900 max-w-[280px]">
                        <img 
                          src={selectedComplaint.imageUrl} 
                          alt="Evidence Photo" 
                          className="w-full h-auto max-h-40 object-cover" 
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Status Timeline Log */}
                <div>
                  <h5 className="font-bold text-xs uppercase text-slate-400 mb-3">{t.auditTrail}</h5>
                  <div className="space-y-3 relative pl-4 border-l-2 border-slate-200 dark:border-slate-700">
                    {selectedComplaint.statusLogs.map((log) => (
                      <div key={log.id} className="relative">
                        <div className="absolute -left-[21px] top-0 w-3 h-3 rounded-full bg-emerald-600 ring-4 ring-white dark:ring-slate-800" />
                        <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center justify-between">
                          <span>{log.status}</span>
                          <span className="text-[10px] text-slate-400">{new Date(log.timestamp).toLocaleString('en-IN')}</span>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                          {log.comments}
                        </p>
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                          Updated by: {log.updater}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Citizen Satisfaction Survey rating if RESOLVED */}
                {selectedComplaint.status === 'RESOLVED' && !selectedComplaint.feedback && (
                  <div className="bg-amber-50 dark:bg-amber-950/20 p-4 rounded-xl border border-amber-200 dark:border-amber-800 space-y-3">
                    <div className="font-bold text-xs text-amber-900 dark:text-amber-300">
                      {t.feedbackPrompt}
                    </div>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => setRating(star)}
                          className="p-1 hover:scale-110 transition"
                        >
                          <Star className={`w-5 h-5 ${star <= rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} />
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={feedbackText}
                      onChange={(e) => setFeedbackText(e.target.value)}
                      placeholder="Add any feedback comments for the secretariat..."
                      className="w-full bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 rounded-lg p-2 text-xs"
                    />
                    <button
                      onClick={() => onFeedbackSubmit(selectedComplaint.id, rating, feedbackText)}
                      className="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs"
                    >
                      {t.submitFeedback}
                    </button>
                  </div>
                )}

              </div>
            ) : (
              <div className="p-12 text-center text-slate-400">
                Select a grievance to view detailed progress audit trail
              </div>
            )}
          </div>

        </div>
      ) : (
        /* Lodge New Grievance Form */
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm max-w-2xl mx-auto space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {t.lodgeForm}
          </h3>

          <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300">{t.fullName}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300">{t.phone}</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>
            </div>            {/* Pincode Auto-Lookup Section */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-between">
                  <span>Pincode</span>
                  <button
                    type="button"
                    onClick={handleGetCurrentLocation}
                    className="text-[10px] text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-0.5"
                    disabled={isLocating}
                  >
                    <MapPin className="w-3 h-3 text-emerald-500" />
                    <span>{isLocating ? 'Locating...' : 'Get GPS'}</span>
                  </button>
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => handlePincodeChange(e.target.value)}
                  placeholder="e.g. 515001"
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white font-mono"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300">Mandal / Block</label>
                <input
                  type="text"
                  value={mandalName}
                  placeholder="Resolved block"
                  className="w-full mt-1 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium cursor-not-allowed"
                  disabled
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300">District</label>
                <input
                  type="text"
                  value={districtName}
                  placeholder="Resolved district"
                  className="w-full mt-1 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium cursor-not-allowed"
                  disabled
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300">State</label>
                <input
                  type="text"
                  value={stateName}
                  placeholder="Resolved state"
                  className="w-full mt-1 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium cursor-not-allowed"
                  disabled
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300">Select Village Jurisdiction</label>
                <select
                  value={villageId}
                  onChange={(e) => setVillageId(e.target.value)}
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  required
                >
                  {suggestedVillages.length > 0 ? (
                    suggestedVillages.map(v => (
                      <option key={v.id} value={v.id}>{v.name}</option>
                    ))
                  ) : (
                    <option value="">Enter valid Pincode first...</option>
                  )}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 dark:text-slate-300">{t.category}</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  required
                >
                  {departments.map(d => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="font-semibold text-slate-700 dark:text-slate-300">{t.subject}</label>
                <button
                  type="button"
                  onClick={() => triggerDictation('subject')}
                  className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-lg border transition ${
                    isDictating && dictationTarget === 'subject'
                      ? 'bg-rose-500 border-rose-400 text-white animate-pulse'
                      : 'bg-slate-100 hover:bg-slate-200 border-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{isDictating && dictationTarget === 'subject' ? 'Listening...' : 'Dictate (Hindi/Telugu/Eng)'}</span>
                </button>
              </div>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Drinking water tap burst at Ward 3"
                className="w-full mt-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="font-semibold text-slate-700 dark:text-slate-300">{t.description}</label>
                <button
                  type="button"
                  onClick={() => triggerDictation('description')}
                  className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-lg border transition ${
                    isDictating && dictationTarget === 'description'
                      ? 'bg-rose-500 border-rose-400 text-white animate-pulse'
                      : 'bg-slate-100 hover:bg-slate-200 border-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>{isDictating && dictationTarget === 'description' ? 'Listening...' : 'Dictate (Hindi/Telugu/Eng)'}</span>
                </button>
              </div>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the issue, location, duration, and severity in detail..."
                className="w-full mt-1 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                required
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 dark:text-slate-300">Upload Photo of the Problem (Optional)</label>
              <div className="mt-1 flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-4 hover:border-emerald-500 transition relative">
                {imagePreview ? (
                  <div className="relative w-full h-32">
                    <img src={imagePreview} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                    <button
                      type="button"
                      onClick={() => { setImageFile(null); setImagePreview(null); }}
                      className="absolute top-1 right-1 bg-rose-600 text-white p-1 rounded-full hover:bg-rose-700 transition"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center gap-1 text-slate-500 hover:text-emerald-600 w-full py-2">
                    <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                    <span className="text-xs font-semibold text-center mt-1">Click to upload or drag image here</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{t.submitBtn}</span>
            </button>
          </form>
        </div>
      )}

    </div>
  );
};
