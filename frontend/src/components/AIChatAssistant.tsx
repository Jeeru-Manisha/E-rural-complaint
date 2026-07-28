import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, Bot, User, Volume2, VolumeX, HelpCircle, FileText, Phone, Award } from 'lucide-react';
import { Grievance } from '../types';

interface AIChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  complaints: Grievance[];
  onOpenSchemeModal: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export const AIChatAssistant: React.FC<AIChatAssistantProps> = ({
  isOpen,
  onClose,
  complaints,
  onOpenSchemeModal
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: 'Namaste! 🇮🇳 I am GramaSeva AI, your rural government digital assistant. Ask me about grievance status, government scheme eligibility (PM-Kisan, Jal Jeevan, MGNREGA), or secretariat timings.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSendMessage = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // AI Response Logic
    setTimeout(() => {
      let botAnswer = '';
      const lower = query.toLowerCase();

      if (lower.includes('status') || lower.includes('gc-') || lower.includes('track')) {
        const foundId = query.match(/GC-\d{4}-\d{4}/i)?.[0]?.toUpperCase();
        if (foundId) {
          const match = complaints.find(c => c.id.toUpperCase() === foundId);
          if (match) {
            botAnswer = `Grievance **${match.id}** (${match.subject}) is currently **${match.status}**. Assigned to ${match.category} department. Priority: ${match.priority}.`;
          } else {
            botAnswer = `I couldn't find any complaint matching ID "${foundId}". Please verify your grievance reference ID.`;
          }
        } else {
          const recent = complaints[0];
          botAnswer = `Your latest submitted grievance **${recent?.id || 'GC-2026-9041'}** is currently **${recent?.status || 'PROCESSING'}**. Priority: ${recent?.priority || 'High'}.`;
        }
      } else if (lower.includes('kisan') || lower.includes('pm-kisan') || lower.includes('farmer')) {
        botAnswer = `🌾 **PM Kisan Samman Nidhi Scheme**: Provides ₹6,000 per year in 3 installments to eligible small and marginal farmer families. Required documents: Aadhaar card, Pahani/Land record, and bank passbook. Would you like to launch the Scheme Eligibility Checker?`;
      } else if (lower.includes('water') || lower.includes('jal jeevan') || lower.includes('tap')) {
        botAnswer = `💧 **Jal Jeevan Mission**: Aimed at delivering functional household tap connections to all rural homes. You can lodge a pipeline leak or tap request under the Water & Irrigation category.`;
      } else if (lower.includes('mgnrega') || lower.includes('job card') || lower.includes('work')) {
        botAnswer = `🚜 **MGNREGA Scheme**: Guarantees 100 days of unskilled wage employment per financial year for rural adult household members. Apply at your local Gram Panchayat office.`;
      } else if (lower.includes('timing') || lower.includes('office') || lower.includes('hours')) {
        botAnswer = `🏛️ **Secretariat Office Timings**: Monday to Saturday from 9:30 AM to 5:00 PM. Gram Panchayat officers are available for public redressal daily between 10:00 AM and 1:00 PM.`;
      } else if (lower.includes('emergency') || lower.includes('helpline') || lower.includes('phone')) {
        botAnswer = `📞 **Rural Emergency Helplines**: Toll-Free Grievance Helpline: **1800-425-1912** | Police: **112** | Ambulance: **108** | Electricity Complaint: **1912**.`;
      } else {
        botAnswer = `I have received your query regarding "${query}". You can file a formal grievance under Citizen Workspace or use the Scheme Eligibility Diagnostic tool for government subsidies.`;
      }

      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: botAnswer,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);

      if (speechEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(botAnswer.replace(/[*#]/g, ''));
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    }, 1200);
  };

  const quickPrompts = [
    'Track my latest grievance status',
    'PM-Kisan scheme eligibility',
    'Secretariat office timings',
    'Rural emergency helpline numbers'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col h-[520px] overflow-hidden animate-in slide-in-from-bottom-5">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-sm">GramaSeva AI Assistant</div>
            <div className="text-[10px] text-emerald-100 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-ping" />
              Online • Govt Assistant Bot
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setSpeechEnabled(!speechEnabled)}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white transition"
            title={speechEnabled ? 'Mute AI Voice' : 'Enable AI Voice Output'}
          >
            {speechEnabled ? <Volume2 className="w-4 h-4 text-yellow-300" /> : <VolumeX className="w-4 h-4 opacity-70" />}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10 text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50 dark:bg-slate-950">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 max-w-[85%] ${m.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
          >
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${
              m.sender === 'user' 
                ? 'bg-slate-700 text-white' 
                : 'bg-emerald-600 text-white'
            }`}>
              {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            
            <div>
              <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-sm border border-slate-200/80 dark:border-slate-700/80 rounded-tl-none'
              }`}>
                {m.text}
              </div>
              <div className={`text-[9px] text-slate-400 mt-1 px-1 ${m.sender === 'user' ? 'text-right' : ''}`}>
                {m.timestamp}
              </div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 py-1">
            <Bot className="w-4 h-4 text-emerald-600 animate-spin" />
            <span>GramaSeva AI is thinking...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Suggestion Chips */}
      <div className="px-3 py-2 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {quickPrompts.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip)}
            className="text-[10px] font-medium whitespace-nowrap px-2.5 py-1 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition shadow-2xs"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Ask AI assistant in any language..."
          className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!input.trim()}
          className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-50 transition"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
