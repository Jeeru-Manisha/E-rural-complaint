import React, { useState } from 'react';
import { 
  Shield, Moon, Sun, Globe, Bell, User, Check, Wifi, WifiOff, Sparkles, Layers, LogIn, LogOut 
} from 'lucide-react';
import { User as UserType, LanguageCode, AppNotification } from '../types';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  currentUser: UserType | null;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  currentLanguage: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  onOpenAuthModal: () => void;
  onLogout: () => void;
  onOpenAIChat: () => void;
  onOpenSchemeModal: () => void;
  backendOnline: boolean;
  notifications: AppNotification[];
  onNavigate: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  darkMode,
  setDarkMode,
  currentLanguage,
  setLanguage,
  onOpenAuthModal,
  onLogout,
  onOpenAIChat,
  onOpenSchemeModal,
  backendOnline,
  notifications,
  onNavigate
}) => {
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/85 dark:bg-slate-900/85 border-b border-slate-200 dark:border-slate-800 transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('landing')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 via-teal-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-emerald-500/20">
            🇮🇳
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight">
                {t.appTitle}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                Govt Grade
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              {t.appSubtitle}
            </p>
          </div>
        </div>

        {/* Quick Actions & Controls */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Scheme Checker Button (Show only when logged in to prevent duplication on landing page) */}
          {currentUser && (
            <button
              onClick={onOpenSchemeModal}
              className="hidden lg:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:text-indigo-300 dark:hover:bg-indigo-900/50 border border-indigo-200 dark:border-indigo-700 transition"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t.schemeEligibility}</span>
            </button>
          )}

          {/* AI Assistant Floating Button */}
          <button
            onClick={onOpenAIChat}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-700 hover:to-teal-700 shadow-sm transition"
          >
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="hidden sm:inline">{t.aiAssistant}</span>
          </button>

          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-1 text-xs font-medium"
              title="Select Language"
            >
              <Globe className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span className="uppercase font-bold text-xs text-slate-800 dark:text-slate-200">{currentLanguage}</span>
            </button>

            {showLangMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-in fade-in zoom-in-95">
                <div className="px-3 py-1 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Select Language / भाषा चुनें
                </div>
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code);
                      setShowLangMenu(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-700/60 ${
                      currentLanguage === lang.code ? 'font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30' : 'text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <span>{lang.flag} {lang.native} ({lang.label})</span>
                    {currentLanguage === lang.code && <Check className="w-3.5 h-3.5 text-emerald-600" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dark / Light Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* User Session Profile Dropdown & Auth Control */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-medium transition cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <div className="text-left hidden sm:block">
                  <div className="font-bold text-[11px] leading-tight text-slate-900 dark:text-white">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold tracking-tight">
                    {currentUser.role.replace('_', ' ')}
                  </div>
                </div>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 py-2.5 z-50 animate-in fade-in zoom-in-95 text-xs text-slate-700 dark:text-slate-200">
                  <div className="px-3 pb-2 mb-2 border-b border-slate-200 dark:border-slate-700">
                    <p className="font-bold text-slate-900 dark:text-white">{currentUser.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{currentUser.email || 'no-email@e-rural.gov.in'}</p>
                    <p className="text-[10px] text-slate-400">{currentUser.phone}</p>
                  </div>
                  
                  <button
                    onClick={() => {
                      onOpenAIChat();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/60 flex items-center gap-2 font-semibold"
                  >
                    <Sparkles className="w-4 h-4 text-emerald-500" />
                    <span>E-Rural AI Chatbot</span>
                  </button>

                  <button
                    onClick={() => {
                      onOpenSchemeModal();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-700/60 flex items-center gap-2 font-semibold"
                  >
                    <Layers className="w-4 h-4 text-indigo-500" />
                    <span>Settings & Schemes</span>
                  </button>

                  <div className="h-px bg-slate-200 dark:bg-slate-700 my-1.5" />

                  <button
                    onClick={() => {
                      onLogout();
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-400 flex items-center gap-2 font-bold"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuthModal}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md shadow-emerald-600/20 transition"
            >
              <LogIn className="w-4 h-4" />
              <span>{t.signIn}</span>
            </button>
          )}

        </div>

      </div>
    </header>
  );
};
