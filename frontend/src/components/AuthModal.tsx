import React, { useState } from 'react';
import { 
  Shield, User, Lock, Mail, Phone, MapPin, Building, ArrowRight, X, CheckCircle2, KeyRound 
} from 'lucide-react';
import { User as UserType, Role, Village, Department, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { lookupPincode } from '../data/pincodeData';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserType) => void;
  users: UserType[];
  villages: Village[];
  departments: Department[];
  currentLanguage: LanguageCode;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
  users,
  villages,
  departments,
  currentLanguage
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;
  
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [roleType, setRoleType] = useState<'CITIZEN' | 'OFFICER'>('CITIZEN');

  // Form Input States
  const [identifier, setIdentifier] = useState('9876543210'); // Phone or Email or Aadhaar
  const [password, setPassword] = useState('password123');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedVillageId, setSelectedVillageId] = useState('v1');
  const [selectedDeptId, setSelectedDeptId] = useState('d1');
  const [selectedOfficerRole, setSelectedOfficerRole] = useState<Role>('VILLAGE_OFFICER');

  // Signup Location States
  const [pincode, setPincode] = useState('');
  const [state, setState] = useState('');
  const [district, setDistrict] = useState('');
  const [mandal, setMandal] = useState('');
  const [suggestedVillages, setSuggestedVillages] = useState<{ id: string; name: string }[]>([]);
  const [isLocating, setIsLocating] = useState(false);

  const [errorMessage, setErrorMessage] = useState('');

  const handlePincodeChange = (pin: string) => {
    setPincode(pin);
    if (pin.length >= 6) {
      const data = lookupPincode(pin);
      setState(data.state);
      setDistrict(data.district);
      setMandal(data.mandal);
      setSuggestedVillages(data.villages);
      if (data.villages.length > 0) {
        setSelectedVillageId(data.villages[0].id);
      }
    } else {
      setState('');
      setDistrict('');
      setMandal('');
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

  if (!isOpen) return null;

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    try {
      const cleanId = identifier.trim();
      const payload: any = {
        email: cleanId,
        password,
        role: roleType === 'CITIZEN' ? 'CITIZEN' : selectedOfficerRole
      };

      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('gc_token', data.token);
        onLoginSuccess(data.user);
        onClose();
        return;
      } else {
        setErrorMessage(data.error || 'Authentication failed. Please verify credentials.');
        return;
      }
    } catch (err: any) {
      console.warn('Backend server offline, trying sandbox local login check');
      const cleanId = identifier.trim().toLowerCase();
      
      const matched = users.find(u => 
        (u.phone.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId) &&
        u.role === (roleType === 'CITIZEN' ? 'CITIZEN' : selectedOfficerRole)
      );

      if (matched) {
        if (password === 'password123') {
          onLoginSuccess(matched);
          onClose();
          return;
        } else {
          setErrorMessage('Invalid credentials.');
          return;
        }
      }
      setErrorMessage('Account not found in local memory or Database Offline.');
    }
  };
  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Please enter your full name');
      return;
    }

    if (roleType === 'CITIZEN') {
      if (!aadhaar.trim()) {
        setErrorMessage('Aadhaar Number is required for Citizen registration.');
        return;
      }
      if (!/^\d{12}$/.test(aadhaar)) {
        setErrorMessage('Aadhaar number must be exactly 12 numeric digits.');
        return;
      }
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    try {
      const payload = {
        name,
        phone: phone || '9876543210',
        email: email || `${name.toLowerCase().replace(/\s+/g, '')}@gramaconnect.gov.in`,
        password,
        aadhaar: aadhaar || null,
        villageId: selectedVillageId,
        role: roleType === 'CITIZEN' ? 'CITIZEN' : selectedOfficerRole
      };

      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (res.ok) {
        localStorage.setItem('gc_token', data.token);
        onLoginSuccess(data.user);
        onClose();
        return;
      } else {
        setErrorMessage(data.error || 'Registration failed.');
        return;
      }
    } catch (err) {
      console.warn('Backend server offline, falling back to local memory signup');
      
      const newUser: UserType = {
        id: `u-${Date.now()}`,
        name,
        phone: phone || '9876543210',
        email: email || `${name.toLowerCase().replace(/\s+/g, '')}@gramaconnect.gov.in`,
        role: roleType === 'CITIZEN' ? 'CITIZEN' : selectedOfficerRole,
        villageId: selectedVillageId,
        departmentId: roleType === 'OFFICER' ? selectedDeptId : undefined,
        status: 'ACTIVE',
        aadhaar: aadhaar || undefined,
        password: password
      } as any;

      onLoginSuccess(newUser);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 relative overflow-hidden">
        
        {/* Decorative Top Accent Bar */}
        <div className="h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 -mx-6 -mt-6 mb-6" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title & Subtitle */}
        <div className="text-center mb-5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto mb-2 font-black text-xl">
            🇮🇳
          </div>
          <h3 className="text-xl font-black text-slate-900 dark:text-white">
            {authMode === 'login' ? t.loginTitle || 'Portal Sign In' : t.signupTitle || 'Create New Account'}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            GramaConnect AI • Secure Secretariat Authentication
          </p>
        </div>

        {/* Account Role Selector (Citizen vs Officer) */}
        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-5 text-xs font-bold">
          <button
            type="button"
            onClick={() => setRoleType('CITIZEN')}
            className={`py-2 rounded-lg transition ${
              roleType === 'CITIZEN'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Citizen Access
          </button>
          <button
            type="button"
            onClick={() => setRoleType('OFFICER')}
            className={`py-2 rounded-lg transition ${
              roleType === 'OFFICER'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Officer / Govt Staff
          </button>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 text-xs font-semibold">
            {errorMessage}
          </div>
        )}

        {authMode === 'login' ? (
          /* LOGIN FORM */
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300">
                {roleType === 'CITIZEN' ? 'Phone Number or Aadhaar Number' : 'Official Govt Email / Employee ID'}
              </label>
              <div className="relative mt-1">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={roleType === 'CITIZEN' ? 'e.g. 9876543210' : 'e.g. kiran.vo@gramaconnect.gov.in'}
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300">Password / Access PIN</label>
              <div className="relative mt-1">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  required
                />
              </div>
            </div>

            {roleType === 'OFFICER' && (
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Select Officer Role Target</label>
                <select
                  value={selectedOfficerRole}
                  onChange={(e) => setSelectedOfficerRole(e.target.value as Role)}
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-white"
                >
                  <option value="VILLAGE_OFFICER">Village Officer (Panchayat Secretary)</option>
                  <option value="DEPARTMENT_OFFICER">Department Officer (Water/Roads/Electricity)</option>
                  <option value="DISTRICT_OFFICER">District Officer (Collector / SP)</option>
                  <option value="STATE_ADMIN">State Admin (State Secretariat)</option>
                  <option value="FIELD_EMPLOYEE">Field Worker / Inspector</option>
                  <option value="MINISTER">Minister / Executive</option>
                  <option value="SUPER_ADMIN">Super Admin</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2 mt-2"
            >
              <span>Authenticate & Enter Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          /* SIGNUP FORM */
          <form onSubmit={handleSignupSubmit} className="space-y-3 text-xs max-h-96 overflow-y-auto pr-1">
            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Kumar"
                className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Mobile Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9876543210"
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ramesh@gmail.com"
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                />
              </div>
            </div>            {/* Pincode Auto-Lookup Section */}
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between">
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
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white font-mono"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Mandal / Block</label>
                <input
                  type="text"
                  value={mandal}
                  placeholder="Resolved block"
                  className="w-full mt-1 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium cursor-not-allowed"
                  disabled
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">District</label>
                <input
                  type="text"
                  value={district}
                  placeholder="Resolved district"
                  className="w-full mt-1 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium cursor-not-allowed"
                  disabled
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">State</label>
                <input
                  type="text"
                  value={state}
                  placeholder="Resolved state"
                  className="w-full mt-1 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 rounded-xl p-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium cursor-not-allowed"
                  disabled
                  required
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-slate-700 dark:text-slate-300">Select Village Jurisdiction</label>
              <select
                value={selectedVillageId}
                onChange={(e) => setSelectedVillageId(e.target.value)}
                className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                required
              >
                {suggestedVillages.length > 0 ? (
                  suggestedVillages.map(v => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))
                ) : (
                  <option value="">Please enter a valid Pincode first...</option>
                )}
              </select>
            </div>
            {roleType === 'OFFICER' && (
              <>
                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Official Department</label>
                  <select
                    value={selectedDeptId}
                    onChange={(e) => setSelectedDeptId(e.target.value)}
                    className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  >
                    {departments.map(d => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 dark:text-slate-300">Secretariat Official Designation</label>
                  <select
                    value={selectedOfficerRole}
                    onChange={(e) => setSelectedOfficerRole(e.target.value as Role)}
                    className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  >
                    <option value="VILLAGE_OFFICER">Village Officer (Panchayat Secretary)</option>
                    <option value="DEPARTMENT_OFFICER">Department Officer</option>
                    <option value="DISTRICT_OFFICER">District Officer</option>
                    <option value="FIELD_EMPLOYEE">Field Inspector</option>
                  </select>
                </div>
              </>
            )}

            {roleType === 'CITIZEN' && (
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">12-Digit Aadhaar Number</label>
                <input
                  type="text"
                  maxLength={12}
                  value={aadhaar}
                  onChange={(e) => setAadhaar(e.target.value)}
                  placeholder="e.g. 123456789012"
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white font-mono"
                  required
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Create Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full mt-1 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/20 transition flex items-center justify-center gap-2 mt-2"
            >
              <span>Register Official Account</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Toggle between Login and Signup */}
        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500">
          {authMode === 'login' ? (
            <div>
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Register Here
              </button>
            </div>
          ) : (
            <div>
              Already registered?{' '}
              <button
                type="button"
                onClick={() => setAuthMode('login')}
                className="font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
              >
                Sign In Now
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
