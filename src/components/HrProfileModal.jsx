import React, { useState } from 'react';
import { X, Mail, Copy, Check, MapPin, Briefcase, Building2 } from 'lucide-react';

export default function HrProfileModal({ hr, onClose, onToast }) {
  const [copiedField, setCopiedField] = useState(null);

  if (!hr) return null;

  const handleCopy = (email, field) => {
    navigator.clipboard?.writeText(email);
    setCopiedField(field);
    onToast(`Copied ${email}`);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-[#1E2E4A] bg-white dark:bg-[#0B1220] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-[#18263D] flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-base text-white border-2 border-emerald-400 shadow"
              style={{ backgroundColor: hr.avatarBg || '#0F766E' }}
            >
              {hr.initials}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded text-[9.5px] font-bold uppercase bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
                  VERIFIED HR
                </span>
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                  {hr.openRoles} Open Roles
                </span>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                {hr.name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {hr.title} • <span className="font-semibold text-slate-700 dark:text-slate-200">{hr.company}</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800 transition"
            aria-label="Close profile"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 space-y-4 text-xs">
          {/* Verified Contact Emails */}
          <div className="space-y-2">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400">
              Verified Contact Emails
            </div>

            <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-[#1E2E4A]">
              <div className="flex items-center gap-2 min-w-0">
                <Mail className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400">Primary Work Email</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {hr.workEmail}
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleCopy(hr.workEmail, 'work')}
                className="px-2.5 py-1 rounded-lg bg-[#1D63ED] text-white text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-blue-500 shrink-0 transition"
              >
                {copiedField === 'work' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copiedField === 'work' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-[#1E2E4A]">
              <div className="flex items-center gap-2 min-w-0">
                <Building2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[10px] text-slate-400">Hiring Desk Email</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                    {hr.hiringEmail}
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleCopy(hr.hiringEmail, 'hiring')}
                className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-semibold inline-flex items-center gap-1 hover:bg-slate-300 dark:hover:bg-slate-700 shrink-0 transition"
              >
                {copiedField === 'hiring' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copiedField === 'hiring' ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          {/* Hiring Locations */}
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> Hiring Locations
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(hr.hiringLocations || [hr.cityLabel]).map((loc) => (
                <span
                  key={loc}
                  className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#152238] text-slate-700 dark:text-slate-300 font-medium text-[11px]"
                >
                  {loc}
                </span>
              ))}
            </div>
          </div>

          {/* Active Openings */}
          <div>
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 flex items-center gap-1">
              <Briefcase className="w-3 h-3" /> Active Job Openings
            </div>
            <div className="space-y-1.5">
              {(hr.activeOpenings || []).map((role) => (
                <div
                  key={role}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0F182A] border border-slate-200/80 dark:border-[#1E2E4A] text-slate-700 dark:text-slate-200 font-medium"
                >
                  {role}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
