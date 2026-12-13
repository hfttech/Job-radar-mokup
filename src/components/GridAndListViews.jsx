import React from 'react';
import { CompactRadarCard } from './RadarFeed';

export function GridView({
  items,
  highlightedItemId,
  appliedJobIds,
  onSelectCard,
  onDismissCard,
  onViewHrProfile,
  onApplyJob,
}) {
  return (
    <div className="w-full h-full overflow-y-auto radar-scroll p-4 bg-slate-50 dark:bg-[#060B14]">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-800 dark:text-white">
            Pan-India Active Jobs & Recruiters Grid
          </h3>
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {items.length} results
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {items.map((item) => (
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
          ))}
        </div>
      </div>
    </div>
  );
}

export function ListView({ items, onSelectCard, onDismissCard }) {
  return (
    <div className="w-full h-full overflow-y-auto radar-scroll p-4 bg-slate-50 dark:bg-[#060B14]">
      <div className="max-w-7xl mx-auto rounded-xl border border-slate-200 dark:border-[#1B2942] bg-white dark:bg-[#0B1220] overflow-hidden">
        <table className="w-full text-left border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-slate-200 dark:border-[#1B2942] bg-slate-50 dark:bg-[#0F182A] text-slate-500 dark:text-slate-400 uppercase text-[10.5px] font-bold">
              <th className="py-2.5 px-3">Type</th>
              <th className="py-2.5 px-3">Role / Recruiter</th>
              <th className="py-2.5 px-3">Company</th>
              <th className="py-2.5 px-3">City / Area</th>
              <th className="py-2.5 px-3">Details</th>
              <th className="py-2.5 px-3 text-right">Dismiss</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-[#18263D]">
            {items.map((item) => (
              <tr
                key={item.id}
                onClick={() => onSelectCard(item)}
                className="hover:bg-slate-50 dark:hover:bg-[#111C30] cursor-pointer transition"
              >
                <td className="py-2 px-3">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9.5px] font-bold uppercase ${
                      item.type === 'job'
                        ? 'bg-blue-50 text-[#1D63ED] dark:bg-sky-500/15 dark:text-sky-400'
                        : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400'
                    }`}
                  >
                    {item.type}
                  </span>
                </td>
                <td className="py-2 px-3 font-bold text-slate-900 dark:text-white">
                  {item.type === 'job' ? item.title : item.name}
                </td>
                <td className="py-2 px-3 text-slate-600 dark:text-slate-300">
                  {item.company}
                </td>
                <td className="py-2 px-3 text-slate-500 dark:text-slate-400">
                  {item.cityLabel}
                </td>
                <td className="py-2 px-3 text-slate-600 dark:text-slate-300 tabular-nums">
                  {item.type === 'job'
                    ? `${item.salary} • ${item.workMode}`
                    : `${item.title} (${item.openRoles} roles)`}
                </td>
                <td className="py-2 px-3 text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDismissCard(item.id);
                    }}
                    className="px-2 py-0.5 rounded text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold"
                  >
                    ×
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
