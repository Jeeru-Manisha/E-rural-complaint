import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Play, Square, X, Sparkles, CheckCircle2, AlertCircle, RefreshCw, Volume2, ArrowLeft, ArrowRight, Edit3 } from 'lucide-react';
import { LanguageCode } from '../types';

interface VoiceGrievanceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVoiceSubmitted: (transcribedData: {
    transcription: string;
    translation: string;
    detectedLanguage: string;
    category: string;
    priority: string;
  }) => void;
  currentLanguage: LanguageCode;
}

const VOICE_LANGUAGES = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'hi', label: 'Hindi', native: 'हिंदी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'ur', label: 'Urdu', native: 'اردو' }
];

const MOCK_SPEECH_CASES: Record<string, Array<{ label: string; trans: string; transEng: string; cat: string; prio: string }>> = {
  te: [
    {
      label: "తాగునీటి పైప్‌లైన్ (Water Supply Issue)",
      trans: "మా గ్రామంలో తాగునీటి పైప్‌లైన్ పగిలిపోయి నీరు వృధాగా పోతోంది, దయచేసి బాగు చేయండి.",
      transEng: "The drinking water pipeline in our village has burst and water is going to waste, please repair it.",
      cat: "Water & Irrigation",
      prio: "High"
    },
    {
      label: "రోడ్డు గుంతలు (Road Pothole Danger)",
      trans: "మా గ్రామంలో ప్రధాన రహదారిపై పెద్ద గోతులు ఉన్నాయి. నిన్న ఒక స్కూల్ టీచర్ బైక్ పడిపోయి దెబ్బలు తగిలాయి.",
      transEng: "There are deep dangerous potholes on the main village road. Yesterday a school teacher fell off his bike and got injured.",
      cat: "Roads & Infrastructure",
      prio: "Critical"
    },
    {
      label: "వీధి దీపాలు (Street Light Fault)",
      trans: "వార్డ్ నెంబర్ 3లో వీధి దీపాలు లేవు, రాత్రిపూట చీకటిగా ఉండి నಡవడం భయంగా ఉంది.",
      transEng: "There are no street lights in Ward 3, making it very dark and scary to walk at night.",
      cat: "Electricity & Power",
      prio: "Medium"
    },
    {
      label: "మురుగునీటి కాల్వలు (Drainage Overflow)",
      trans: "మురుగునీటి కాల్వలు నిండిపోయి రోడ్డుపై ప్రవహిస్తున్నాయి, భరించలేని వాసన వస్తోంది.",
      transEng: "The drainage canals are overflowing onto the streets, causing unbearable smell and sanitation issues.",
      cat: "Sanitation & Waste",
      prio: "High"
    }
  ],
  hi: [
    {
      label: "पेयजल पाइपलाइन (Water Pipeline Leak)",
      trans: "हमारे गाँव में पीने के पानी की मुख्य पाइपलाइन पिछले दो दिनों से टूटी हुई है, पानी सड़कों पर बह रहा है।",
      transEng: "The main drinking water pipe line in our village has been broken for the past two days, water is overflowing on streets.",
      cat: "Water & Irrigation",
      prio: "High"
    },
    {
      label: "सड़क के गड्ढे (Road Potholes)",
      trans: "मुख्य मार्ग पर बड़े-बड़े गड्ढे हैं जिससे गाड़ियां दुर्घटनाग्रस्त हो रही हैं, तुरंत मरम्मत की आवश्यकता है।",
      transEng: "The main connecting road has large dangerous potholes causing accidents. Immediate repair required.",
      cat: "Roads & Infrastructure",
      prio: "Critical"
    },
    {
      label: "बिजली के खंभे (Street Light Down)",
      trans: "गली की लाइटें खराब हैं, रात के समय बहुत अंधेरा रहता है, जिससे चोरी का डर बना रहता है।",
      transEng: "The street lights are broken, keeping the street dark at night and increasing safety concerns.",
      cat: "Electricity & Power",
      prio: "Medium"
    },
    {
      label: "कचरे का ढेर (Sanitation Garbage Pile)",
      trans: "नालियां जाम होने के कारण गंदा पानी सड़कों पर फैल रहा है और कचरा फैला हुआ है।",
      transEng: "Due to blocked drains, dirty water is overflowing on the roads and garbage is spread everywhere.",
      cat: "Sanitation & Waste",
      prio: "High"
    }
  ],
  en: [
    {
      label: "Drinking Water Pipeline Burst",
      trans: "The main drinking water supply pipeline near the primary school is leaking water.",
      transEng: "The main drinking water supply pipeline near the primary school is leaking water.",
      cat: "Water & Irrigation",
      prio: "High"
    },
    {
      label: "Pavement Potholes & Damage",
      trans: "Large potholes have developed across all main streets after heavy seasonal rains.",
      transEng: "Large potholes have developed across all main streets after heavy seasonal rains.",
      cat: "Roads & Infrastructure",
      prio: "High"
    },
    {
      label: "Street Light Fault",
      trans: "The street lights on the main crossroad have been completely down for a week now.",
      transEng: "The street lights on the main crossroad have been completely down for a week now.",
      cat: "Electricity & Power",
      prio: "Medium"
    }
  ],
  ta: [
    {
      label: "குடிநீர் குழாய் (Water Supply Leak)",
      trans: "குடிநீர் குழாய் உடைந்து தண்ணீர் வீணாகிறது, உடனே சரிசெய்யவும்.",
      transEng: "Drinking water pipe is broken and water is leaking, please repair immediately.",
      cat: "Water & Irrigation",
      prio: "High"
    },
    {
      label: "சாலை சேதம் (Pothole Road Danger)",
      trans: "சாலை மிகவும் மோசமாக சேதமடைந்துள்ளது, பெரிய பள்ளங்கள் உள்ளன, பழுது பார்க்கவும்.",
      transEng: "The road is very badly damaged with big potholes, repairs needed.",
      cat: "Roads & Infrastructure",
      prio: "High"
    }
  ],
  kn: [
    {
      label: "ರಸ್ತೆ ದುರಸ್ತಿ (Damaged Pavement)",
      trans: "ರಸ್ತೆಯು ತುಂಬಾ ಹಾಳಾಗಿದ್ದು ಗುಂಡಿಗಳು ಬಿದ್ದಿವೆ, ದಯವಿಟ್ಟು ತಕ್ಷಣ ದುರಸ್ತಿ ಮಾಡಿ.",
      transEng: "The road is very damaged with potholes, please repair immediately.",
      cat: "Roads & Infrastructure",
      prio: "High"
    },
    {
      label: "ಬೀದಿ ದೀಪಗಳು (Street Light Fault)",
      trans: "ಬೀದಿ ದೀಪಗಳು ಕೆಟ್ಟಿವೆ, ರಾತ್ರಿ ಸಮಯದಲ್ಲಿ ಓಡಾಡುವುದು ಕಷ್ಟಕರವಾಗಿದೆ.",
      transEng: "Street lights are broken, making it difficult to travel at night.",
      cat: "Electricity & Power",
      prio: "Medium"
    }
  ]
};

export const VoiceGrievanceModal: React.FC<VoiceGrievanceModalProps> = ({
  isOpen,
  onClose,
  onVoiceSubmitted,
  currentLanguage
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [selectedLang, setSelectedLang] = useState(VOICE_LANGUAGES[0]);
  const [testCaseIndex, setTestCaseIndex] = useState(0);
  
  // Timer and capture states
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [transcribedText, setTranscribedText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [suggestedCategory, setSuggestedCategory] = useState('Water & Irrigation');
  const [suggestedPriority, setSuggestedPriority] = useState('High');

  const timerRef = useRef<any>(null);

  // Auto reset testCaseIndex when language changes
  useEffect(() => {
    setTestCaseIndex(0);
  }, [selectedLang]);

  useEffect(() => {
    if (step === 2) {
      setTimerSeconds(0);
      timerRef.current = setInterval(() => {
        setTimerSeconds(s => s + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [step]);

  if (!isOpen) return null;

  const handleLanguageSelect = (lang: typeof VOICE_LANGUAGES[0]) => {
    setSelectedLang(lang);
    setStep(2);
  };

  const handleStopRecording = () => {
    setStep(3);

    // Simulate Whisper speech-to-text pipeline
    setTimeout(() => {
      const cases = MOCK_SPEECH_CASES[selectedLang.code] || MOCK_SPEECH_CASES.en || MOCK_SPEECH_CASES.te;
      const match = cases[testCaseIndex] || cases[0];
      setTranscribedText(match.trans);
      setTranslatedText(match.transEng);
      setSuggestedCategory(match.cat);
      setSuggestedPriority(match.prio);
      setStep(4);
    }, 2000);
  };

  const handlePostSubmit = () => {
    onVoiceSubmitted({
      transcription: transcribedText,
      translation: translatedText,
      detectedLanguage: `${selectedLang.label} (${selectedLang.native})`,
      category: suggestedCategory,
      priority: suggestedPriority
    });
    onClose();
  };

  const currentCases = MOCK_SPEECH_CASES[selectedLang.code] || MOCK_SPEECH_CASES.en;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 relative overflow-hidden">
        
        {/* Decorative accent bar */}
        <div className="h-2 bg-gradient-to-r from-rose-500 via-red-500 to-amber-500 -mx-6 -mt-6 mb-6" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg animate-pulse"
        >
          <X className="w-5 h-5" />
        </button>

        {/* STEP 1: CHOOSE LANGUAGE */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/30 text-rose-500 mx-auto flex items-center justify-center mb-3">
                <Mic className="w-6 h-6 animate-bounce" />
              </div>
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">🎙️ Select Grievance Language</h3>
              <p className="text-xs text-slate-500 mt-1">Please select the language you will speak in first.</p>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              {VOICE_LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleLanguageSelect(lang)}
                  className="p-3 text-center border border-slate-200 dark:border-slate-700 hover:border-rose-500 dark:hover:border-rose-500 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-rose-50/50 dark:hover:bg-rose-950/20 text-xs transition cursor-pointer font-semibold text-slate-800 dark:text-slate-200"
                >
                  <div className="text-slate-900 dark:text-white font-bold">{lang.label}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5">{lang.native}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: VOICE RECORDING */}
        {step === 2 && (
          <div className="space-y-4 text-center">
            <button
              onClick={() => setStep(1)}
              className="absolute top-4 left-4 text-slate-400 hover:text-slate-600 dark:hover:text-white flex items-center gap-1 text-xs"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <div className="pt-2">
              <span className="px-3 py-1 rounded-full bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 text-xs font-bold border border-rose-200 dark:border-rose-900">
                Language: {selectedLang.label} ({selectedLang.native})
              </span>
            </div>

            {/* Test Case Selection dropdown for prototype assessors */}
            <div className="max-w-xs mx-auto text-left space-y-1">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Simulated Grievance Scenario (Testing)
              </label>
              <select
                value={testCaseIndex}
                onChange={(e) => setTestCaseIndex(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-350 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-800 dark:text-slate-200 font-semibold focus:outline-none"
              >
                {currentCases.map((c, idx) => (
                  <option key={idx} value={idx}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="py-4 space-y-4">
              <button
                onClick={handleStopRecording}
                className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 transition flex items-center justify-center text-white mx-auto shadow-xl animate-pulse cursor-pointer border-4 border-red-200 dark:border-red-950"
              >
                <Square className="w-6 h-6 fill-current" />
              </button>

              <div className="flex items-center justify-center gap-1.5 h-10">
                {[40, 70, 30, 90, 50, 80, 40, 100, 60, 30, 75, 45].map((h, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-rose-500 rounded-full animate-bounce"
                    style={{
                      height: `${h}%`,
                      animationDuration: `${0.4 + (i % 5) * 0.1}s`
                    }}
                  />
                ))}
              </div>

              <div className="font-mono text-xs font-bold text-rose-600 dark:text-rose-400">
                Recording: 00:{timerSeconds < 10 ? `0${timerSeconds}` : timerSeconds}
              </div>
              <p className="text-[10px] text-slate-400">Speak now. Click the red button to finish and transcribe.</p>
            </div>
          </div>
        )}

        {/* STEP 3: PROCESSING SPEECH */}
        {step === 3 && (
          <div className="py-8 space-y-3 text-center">
            <RefreshCw className="w-10 h-10 text-rose-500 animate-spin mx-auto" />
            <div className="font-bold text-sm text-slate-900 dark:text-white">
              Whisper AI Speech Recognition
            </div>
            <div className="text-xs text-slate-500">
              Transcribing {selectedLang.label} dialect and translating to English for authorities...
            </div>
          </div>
        )}

        {/* STEP 4: REVIEW & EDIT */}
        {step === 4 && (
          <div className="space-y-4">
            <div className="text-center">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900 uppercase">
                AI Recognition Success ({selectedLang.label})
              </span>
              <h3 className="text-md font-bold text-slate-900 dark:text-white mt-2">Verify & Edit Transcription</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[10px]">
                  Original Transcription ({selectedLang.native})
                </label>
                <textarea
                  rows={2}
                  value={transcribedText}
                  onChange={(e) => setTranscribedText(e.target.value)}
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider text-[10px]">
                  English Translation
                </label>
                <textarea
                  rows={2}
                  value={translatedText}
                  onChange={(e) => setTranslatedText(e.target.value)}
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-slate-400">Department Category:</span>
                  <div className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">{suggestedCategory}</div>
                </div>
                <div>
                  <span className="text-slate-400">Assigned Priority:</span>
                  <div className="font-bold text-rose-600 dark:text-rose-400 mt-0.5">{suggestedPriority}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200 dark:border-slate-850">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                Re-record
              </button>
              <button
                onClick={() => setStep(5)}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/20 transition flex items-center gap-1.5"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: FINAL CONFIRMATION */}
        {step === 5 && (
          <div className="space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-2 text-xl font-bold">
              ✓
            </div>
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">Post Complaint?</h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
              Your voice grievance will be submitted to the secretariat and mapped with GPS coordinates. 
            </p>

            <div className="flex flex-col gap-2 pt-3">
              <button
                onClick={handlePostSubmit}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition cursor-pointer"
              >
                Yes, Post Complaint
              </button>
              <button
                onClick={() => setStep(4)}
                className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition cursor-pointer"
              >
                Edit Again
              </button>
              <button
                onClick={onClose}
                className="w-full py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
