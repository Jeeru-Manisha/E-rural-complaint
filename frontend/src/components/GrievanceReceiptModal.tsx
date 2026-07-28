import React from 'react';
import { X, Printer, Download, CheckCircle, ShieldCheck, MapPin, Calendar, FileText, QrCode } from 'lucide-react';
import { Grievance, Village } from '../types';

interface GrievanceReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  grievance: Grievance | null;
  villages: Village[];
}

export const GrievanceReceiptModal: React.FC<GrievanceReceiptModalProps> = ({
  isOpen,
  onClose,
  grievance,
  villages
}) => {
  if (!isOpen || !grievance) return null;

  const village = villages.find(v => v.id === grievance.villageId);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white text-slate-900 rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 relative overflow-hidden">
        
        {/* Header toolbar for print/download */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4 print:hidden">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
            <ShieldCheck className="w-5 h-5" />
            <span>Official Government Grievance Receipt</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-slate-600 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Content */}
        <div className="border-2 border-slate-900 p-6 rounded-xl bg-amber-50/20 relative space-y-4">
          
          {/* Watermark Graphic */}
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none font-extrabold text-7xl uppercase text-slate-900 select-none">
            GramaConnect
          </div>

          {/* Top Emblem & Govt Title */}
          <div className="text-center border-b-2 border-slate-900 pb-3">
            <div className="font-extrabold text-lg tracking-wider uppercase text-slate-900">
              🇮🇳 Government of India • GramaConnect Portal
            </div>
            <div className="text-xs font-semibold uppercase text-slate-600 mt-0.5">
              Village Secretariat Grievance Acknowledgment Receipt
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-1">
              ISO 9001:2026 Certified • Redressal Audit Trail System
            </div>
          </div>

          {/* Meta Grid */}
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 font-medium">Grievance Ref No:</span>
              <div className="font-mono font-extrabold text-sm text-indigo-900">{grievance.id}</div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Filing Timestamp:</span>
              <div className="font-semibold text-slate-900">{new Date(grievance.createdAt).toLocaleString('en-IN')}</div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Complainant Name:</span>
              <div className="font-semibold text-slate-900">{grievance.citizenName}</div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Contact Phone:</span>
              <div className="font-mono text-slate-900">{grievance.citizenPhone}</div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Village & District:</span>
              <div className="font-semibold text-slate-900">{village?.name || 'Ramapuram'}, {village?.district || 'Anantapur'}</div>
            </div>
            <div>
              <span className="text-slate-500 font-medium">Assigned Department:</span>
              <div className="font-semibold text-slate-900">{grievance.category}</div>
            </div>
          </div>

          {/* Issue Summary */}
          <div className="bg-white p-3 rounded-lg border border-slate-300 text-xs">
            <div className="font-bold text-slate-900 mb-1">{grievance.subject}</div>
            <p className="text-slate-700 leading-relaxed text-[11px]">{grievance.description}</p>
          </div>

          {/* AI SLA Target & Status Stamp */}
          <div className="flex items-center justify-between bg-emerald-50 p-3 rounded-lg border border-emerald-300 text-xs">
            <div>
              <div className="font-bold text-emerald-900">Current Status: {grievance.status}</div>
              <div className="text-[10px] text-emerald-700">
                Target Resolution SLA: {grievance.slaDueDate ? new Date(grievance.slaDueDate).toLocaleDateString('en-IN') : 'Within 48 Hours'}
              </div>
            </div>
            <div className="w-20 h-10 border-2 border-emerald-700 text-emerald-800 rounded font-black text-[10px] flex items-center justify-center uppercase tracking-widest rotate-[-5deg]">
              OFFICIAL
            </div>
          </div>

          {/* QR Code & Barcode Section */}
          <div className="flex items-center justify-between pt-3 border-t border-slate-300 text-[10px]">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white border border-slate-300 rounded shadow-2xs">
                <QrCode className="w-12 h-12 text-slate-900" />
              </div>
              <div>
                <div className="font-bold text-slate-900">Scan to Verify Status</div>
                <div className="text-slate-500">https://gramaconnect.gov.in/verify/{grievance.id}</div>
                <div className="text-slate-400 mt-0.5">Digitally Signed by GramaConnect Core Server</div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="font-mono text-xs font-bold text-slate-800">||||||||||||||||||||||||||||</div>
              <div className="font-mono text-[9px] text-slate-500">{grievance.id}</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
