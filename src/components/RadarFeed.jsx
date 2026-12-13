import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { COMPANY_PALETTE } from '../data/radarData';

function CompanyLogoBadge({ logoKey }) {
  if (logoKey === 'Google') {
    return (
      <div className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
          <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
        </svg>
      </div>
    );
  }
  if (logoKey === 'Microsoft') {
    return (
      <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0">
        <svg className="w-3.5 h-3.5" viewBox="0 0 21 21">
          <rect x="1" y="1" width="9" height="9" fill="#f25022" />
          <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
          <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
          <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
        </svg>
      </div>
    );
  }
  const palette = COMPANY_PALETTE[logoKey] || COMPANY_PALETTE.HuntForTomorrow;
  return (
    <div
      className="w-7 h-7 rounded-lg flex items-center justify-center font-extrabold text-[10px] shrink-0 border border-slate-200/30"
      style={{ backgroundColor: palette.bg, color: palette.color }}
    >
      {palette.text}
    </div>
  );
}

export function CompactRadarCard({
  item,
  isHighlighted,
  isApplied,
  onSelect,
  onDismiss,
  onViewHrProfile,
  onApplyJob,
}) {
  const ringCls = isHighlighted
    ? 'ring-2 ring-sky-400 border-sky-400 dark:bg-sky-950/30'
    : 'border-slate-200 dark:border-[#1B2942] hover:border-blue-300 dark:hover:border-sky-500/40';

  const [imgErr, setImgErr] = useState(false);

  if (item.type === 'job') {
    return (
      <div
        onClick={() => onSelect(item)}
        className={`group relative p-2.5 rounded-xl border bg-white dark:bg-[#0E1728] ${ringCls} cursor-pointer transition-all`}
      >
        <div className="flex items-start gap-2.5 pr-5">
          <CompanyLogoBadge logoKey={item.logoKey} />
          <div className="min-w-0 flex-1">
            <h4 className="font-bold text-[12.5px] text-slate-900 dark:text-white truncate">
              {item.title}
            </h4>
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
              {item.company} •{' '}
              <span className="text-slate-600 dark:text-slate-300">
                {item.cityLabel}
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between gap-1.5 text-[10px]">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="px-1.5 py-0.5 rounded font-semibold bg-slate-100 text-slate-700 dark:bg-[#152238] dark:text-sky-300 tabular-nums shrink-0">
                  {item.salary}
                </span>
                <span className="px-1.5 py-0.5 rounded font-medium bg-slate-100 text-slate-600 dark:bg-[#152238] dark:text-slate-300 shrink-0">
                  {item.workMode}
                </span>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onApplyJob?.(item);
                }}
                className={`px-2.5 py-0.5 rounded-md font-semibold text-[10.5px] transition shrink-0 ${
                  isApplied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#1D63ED] hover:bg-blue-500 text-white'
                }`}
              >
                {isApplied ? 'Applied ✓' : 'Apply'}
              </button>
            </div>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDismiss(item.id);
          }}
          className="absolute top-2 right-2 w-5 h-5 rounded-md flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title="Dismiss card"
        >
          ×
        </button>
      </div>
    );
  }

  return (
    <div
      onClick={() => onSelect(item)}
      className={`group relative p-2.5 rounded-xl border bg-white dark:bg-[#0E1728] ${ringCls} cursor-pointer transition-all`}
    >
      <div className="flex items-start gap-2.5 pr-5">
        <div className="relative w-8 h-8 rounded-full shrink-0">
          {item.avatarUrl && !imgErr ? (
            <img
              src={item.avatarUrl}
              alt={item.name}
              onError={() => setImgErr(true)}
              className="w-8 h-8 rounded-full object-cover border-2 border-emerald-400 shadow-sm"
            />
          ) : (
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10.5px] text-white shadow-sm border-2 border-emerald-400"
              style={{ backgroundColor: item.avatarBg || '#0F766E' }}
            >
              {item.initials}
            </div>
          )}
          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-white dark:border-slate-900" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h4 className="font-bold text-[12.5px] text-slate-900 dark:text-white truncate">
              {item.name}
            </h4>
            <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              HR
            </span>
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {item.title} •{' '}
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {item.company}
            </span>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2 text-[10.5px]">
            <span className="font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
              {item.openRoles} Open Roles • {item.cityLabel.split(',')[0]}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewHrProfile(item.id);
              }}
              className="px-2.5 py-0.5 rounded-md font-semibold text-[10.5px] transition bg-emerald-600 hover:bg-emerald-500 text-white"
            >
              View Profile
            </button>
          </div>
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDismiss(item.id);
        }}
        className="absolute top-2 right-2 w-5 h-5 rounded-md flex items-center justify-center text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        title="Dismiss card"
      >
        ×
      </button>
    </div>
  );
}

export default function RadarFeed({
  items,
  totalDismissed,
  drawerOpen,
  setDrawerOpen,
  drawerSearch,
  setDrawerSearch,
  highlightedItemId,
  appliedJobIds,
  onSelectCard,
  onDismissCard,
  onRestoreDismissed,
  onViewHrProfile,
  onApplyJob,
  onResetFilters,
}) {
  return (
    <aside
      className={`absolute top-2 sm:top-3 right-2 sm:right-3 bottom-2 sm:bottom-3 w-[calc(100%-16px)] sm:w-[336px] z-[500] rounded-xl border border-slate-200 dark:border-[#1B2942] bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md shadow-2xl flex flex-col overflow-hidden transition-transform duration-300 ${
        drawerOpen ? 'translate-x-0' : 'translate-x-[calc(100%+20px)]'
      }`}
    >
      {/* Drawer Header */}
      <div className="px-3 pt-2.5 pb-2 border-b border-slate-200 dark:border-[#18263D] shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[9.5px] font-bold tracking-wider uppercase text-sky-600 dark:text-sky-400">
              RADAR TELEMETRY FEED
            </div>
            <h2 className="text-[13.5px] font-bold text-slate-900 dark:text-white tabular-nums">
              Radar Feed{' '}
              <span className="font-semibold text-slate-500 dark:text-slate-400">
                ({items.length} shown)
              </span>
            </h2>
          </div>
          <button
            onClick={() => setDrawerOpen(false)}
            className="p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800 transition"
            title="Hide Radar Feed"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Filter Inside Drawer */}
        <div className="relative mt-2">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={drawerSearch}
            onChange={(e) => setDrawerSearch(e.target.value)}
            placeholder="Quick filter..."
            className="w-full h-[28px] pl-8 pr-2.5 rounded-lg text-[11.5px] bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 dark:bg-[#0F182A] dark:border-[#1E2E4A] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-sky-400"
          />
        </div>

        {/* Restore Dismissed Bar */}
        {totalDismissed > 0 && (
          <div className="mt-2 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 dark:bg-amber-500/10 dark:border-amber-500/30 flex items-center justify-between text-[11px]">
            <span className="text-amber-800 dark:text-amber-300 font-medium">
              {totalDismissed} card{totalDismissed > 1 ? 's' : ''} hidden
            </span>
            <button
              onClick={onRestoreDismissed}
              className="font-bold text-amber-900 dark:text-amber-200 underline hover:no-underline"
            >
              Restore
            </button>
          </div>
        )}
      </div>

      {/* Scrollable Compact Cards List */}
      <div className="flex-1 overflow-y-auto radar-scroll p-2.5 space-y-2">
        {items.length === 0 ? (
          <div className="p-6 text-center text-slate-500 dark:text-slate-400 text-xs">
            <p className="font-semibold mb-1">No matching signals in view</p>
            <button
              onClick={onResetFilters}
              className="mt-2 px-3 py-1 rounded-lg bg-[#1D63ED] text-white font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          items.map((item) => (
            <CompactRadarCard
              key={item.id}
              item={item}
              isHighlighted={highlightedItemId === item.id}
              isApplied={appliedJobIds?.has(item.id)}
              onSelect={onSelectCard}
              onDismiss={onDismissCard}
              onViewHrProfile={onViewHrProfile}
              onApplyJob={onApplyJob}
            />
          ))
        )}
      </div>
    </aside>
  );
}
