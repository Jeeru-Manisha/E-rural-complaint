import React, { useState } from 'react';
import { MapPin, AlertTriangle, CheckCircle, Shield, Filter, Eye, Layers } from 'lucide-react';
import { Grievance, Village } from '../types';

interface GISHeatmapViewProps {
  complaints: Grievance[];
  villages: Village[];
  onSelectGrievance: (g: Grievance) => void;
}

export const GISHeatmapView: React.FC<GISHeatmapViewProps> = ({
  complaints,
  villages,
  onSelectGrievance
}) => {
  const [selectedVillageFilter, setSelectedVillageFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const filteredComplaints = complaints.filter(c => {
    if (selectedVillageFilter !== 'all' && c.villageId !== selectedVillageFilter) return false;
    if (priorityFilter !== 'all' && c.priority !== priorityFilter) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      
      {/* Header Controls */}
      <div className="bg-white dark:bg-slate-800/80 backdrop-blur p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-rose-500" />
            Interactive Village GIS & Hotspot Heatmap
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time geospatial plotting of grievances across village clusters
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 text-xs w-full md:w-auto">
          <select
            value={selectedVillageFilter}
            onChange={(e) => setSelectedVillageFilter(e.target.value)}
            className="bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200"
          >
            <option value="all">All Villages ({villages.length})</option>
            {villages.map(v => (
              <option key={v.id} value={v.id}>{v.name} ({v.district})</option>
            ))}
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200"
          >
            <option value="all">All Priorities</option>
            <option value="Critical">Critical Only</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
          </select>
        </div>
      </div>

      {/* Map Canvas Graphic Container */}
      <div className="relative w-full h-[450px] bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-xl flex items-center justify-center">
        
        {/* SVG Grid Grid Pattern Background */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#475569" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Village Boundaries Simulated Clusters */}
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
          <span className="text-[10px] font-mono text-emerald-400/60 uppercase tracking-widest">Zone 1: Ramapuram</span>
        </div>
        <div className="absolute bottom-12 right-16 w-80 h-80 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
          <span className="text-[10px] font-mono text-indigo-400/60 uppercase tracking-widest">Zone 2: Kanakapura</span>
        </div>

        {/* Legend */}
        <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur border border-slate-800 p-3 rounded-xl text-[11px] text-slate-300 space-y-1.5 z-10">
          <div className="font-bold text-white mb-1">GIS Map Legend</div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
            <span>Critical Incident (SLA Breached)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>High / Processing Grievance</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>Resolved Issue</span>
          </div>
        </div>

        {/* Interactive Grievance Map Markers */}
        <div className="relative w-full h-full">
          {filteredComplaints.map((item, index) => {
            // Compute simulated positioning from coordinates
            const posX = 20 + ((index * 27) % 65);
            const posY = 20 + ((index * 35) % 60);

            const isCritical = item.priority === 'Critical' || item.isEscalated;
            const isResolved = item.status === 'RESOLVED';

            return (
              <div
                key={item.id}
                onClick={() => onSelectGrievance(item)}
                style={{ top: `${posY}%`, left: `${posX}%` }}
                className="absolute cursor-pointer group z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <div className={`relative p-2 rounded-full transition-transform group-hover:scale-125 shadow-lg ${
                  isCritical 
                    ? 'bg-rose-600 text-white animate-bounce' 
                    : isResolved 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-amber-500 text-slate-900'
                }`}>
                  <MapPin className="w-5 h-5" />

                  {/* Tooltip on Hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block w-52 bg-slate-950 text-white text-[11px] p-2.5 rounded-xl border border-slate-700 shadow-2xl z-30 pointer-events-none">
                    <div className="font-bold text-emerald-400">{item.id}</div>
                    <div className="font-semibold text-slate-200 line-clamp-1">{item.subject}</div>
                    <div className="text-[10px] text-slate-400 mt-1">Status: {item.status} | Priority: {item.priority}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
