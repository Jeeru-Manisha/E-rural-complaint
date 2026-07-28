import React, { useState } from 'react';
import { X, CheckCircle, Award, Layers, ExternalLink, HelpCircle, ArrowRight, RefreshCw } from 'lucide-react';
import { WelfareScheme } from '../types';
import { INITIAL_SCHEMES } from '../data/initialData';

interface SchemeCheckerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SchemeCheckerModal: React.FC<SchemeCheckerModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'browse' | 'checker'>('checker');
  const [landOwned, setLandOwned] = useState<string>('yes');
  const [houseType, setHouseType] = useState<string>('kutcha');
  const [occupation, setOccupation] = useState<string>('farmer');
  const [results, setResults] = useState<WelfareScheme[] | null>(null);

  if (!isOpen) return null;

  const handleRunDiagnostic = () => {
    // Filter matching schemes based on user inputs
    const eligible: WelfareScheme[] = [];

    if (occupation === 'farmer' && landOwned === 'yes') {
      const pmKisan = INITIAL_SCHEMES.find(s => s.shortCode === 'PM-KISAN');
      if (pmKisan) eligible.push(pmKisan);
    }

    if (houseType === 'kutcha' || houseType === 'none') {
      const pmay = INITIAL_SCHEMES.find(s => s.shortCode === 'PMAY-G');
      if (pmay) eligible.push(pmay);
    }

    const jal = INITIAL_SCHEMES.find(s => s.shortCode === 'JAL-JEEVAN');
    if (jal) eligible.push(jal);

    const mgnrega = INITIAL_SCHEMES.find(s => s.shortCode === 'MGNREGA');
    if (mgnrega) eligible.push(mgnrega);

    setResults(eligible);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 relative max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Government Welfare Scheme Eligibility Diagnostic
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Check rural subsidies, cash transfers, and housing scheme eligibility
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Toggle */}
        <div className="flex gap-2 my-4 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('checker')}
            className={`pb-2 px-3 border-b-2 transition ${
              activeTab === 'checker'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Instant Eligibility Quiz
          </button>
          <button
            onClick={() => setActiveTab('browse')}
            className={`pb-2 px-3 border-b-2 transition ${
              activeTab === 'browse'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Browse All Schemes ({INITIAL_SCHEMES.length})
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4 text-xs">
          
          {activeTab === 'checker' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                
                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Primary Occupation</label>
                  <select
                    value={occupation}
                    onChange={(e) => setOccupation(e.target.value)}
                    className="w-full mt-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs"
                  >
                    <option value="farmer">Small / Marginal Farmer</option>
                    <option value="laborer">Agricultural Laborer</option>
                    <option value="artisan">Artisan / Weaver</option>
                    <option value="unemployed">Rural Job Seeker</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Agricultural Land Owned</label>
                  <select
                    value={landOwned}
                    onChange={(e) => setLandOwned(e.target.value)}
                    className="w-full mt-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs"
                  >
                    <option value="yes">Yes (Up to 2 Hectares)</option>
                    <option value="large">Yes (&gt; 2 Hectares)</option>
                    <option value="no">Landless</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 dark:text-slate-300">Current Dwelling House</label>
                  <select
                    value={houseType}
                    onChange={(e) => setHouseType(e.target.value)}
                    className="w-full mt-1 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg p-2 text-xs"
                  >
                    <option value="kutcha">Kutcha / Mud House</option>
                    <option value="none">Homeless / Temporary</option>
                    <option value="pucca">Pucca Concrete House</option>
                  </select>
                </div>

              </div>

              <button
                onClick={handleRunDiagnostic}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold flex items-center justify-center gap-2 shadow-md transition"
              >
                <span>Run Scheme Diagnostic</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {results && (
                <div className="space-y-3 pt-2">
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span>Eligible Schemes Identified ({results.length}):</span>
                  </div>

                  {results.map((sch) => (
                    <div
                      key={sch.id}
                      className="bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-3 rounded-xl flex items-start justify-between"
                    >
                      <div>
                        <div className="font-bold text-emerald-950 dark:text-emerald-300 text-sm">
                          {sch.name} ({sch.shortCode})
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5">
                          {sch.description}
                        </p>
                        <div className="mt-1.5 inline-block font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 rounded text-[10px]">
                          Benefit: {sch.benefitAmount}
                        </div>
                      </div>

                      <a
                        href={sch.applicationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-semibold hover:bg-emerald-700 shrink-0 flex items-center gap-1"
                      >
                        Apply <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'browse' && (
            <div className="space-y-3">
              {INITIAL_SCHEMES.map((sch) => (
                <div
                  key={sch.id}
                  className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-slate-900 dark:text-white text-sm">
                      {sch.name}
                    </div>
                    <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 font-bold text-[10px]">
                      {sch.department}
                    </span>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-[11px]">
                    {sch.description}
                  </p>

                  <div className="bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="font-semibold text-slate-700 dark:text-slate-200 text-[11px]">
                      Eligibility Criteria:
                    </div>
                    <ul className="list-disc list-inside text-slate-500 dark:text-slate-400 text-[10px] space-y-0.5">
                      {sch.eligibilityCriteria.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
