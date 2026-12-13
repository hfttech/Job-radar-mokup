import React, { useState } from 'react';
import {
  SlidersHorizontal,
  Search,
  Map as MapIcon,
  LayoutGrid,
  List,
  X,
  RotateCcw,
} from 'lucide-react';
import { INDIAN_CITIES } from '../data/radarData';

export default function FilterBar({
  entityFilter,
  setEntityFilter,
  selectedCity,
  onSelectCity,
  workMode,
  setWorkMode,
  searchQuery,
  setSearchQuery,
  viewMode,
  setViewMode,
  onResetAllIndia,
}) {
  const [filtersOpen, setFiltersOpen] = useState(false);

  const entBtnCls = (active) =>
    active
      ? 'px-2.5 py-1 rounded-md font-semibold bg-[#1D63ED] text-white dark:bg-sky-500/20 dark:text-sky-300 dark:border dark:border-sky-400/40 transition whitespace-nowrap'
      : 'px-2.5 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition whitespace-nowrap';

  const viewBtnCls = (active) =>
    active
      ? 'px-2.5 py-1 rounded-md font-semibold bg-[#1D63ED] text-white dark:bg-sky-500/20 dark:text-sky-300 dark:border dark:border-sky-400/40 inline-flex items-center gap-1 transition whitespace-nowrap'
      : 'px-2.5 py-1 rounded-md font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white inline-flex items-center gap-1 transition whitespace-nowrap';

  const activeFilterCount =
    (entityFilter !== 'all' ? 1 : 0) +
    (selectedCity !== 'ALL' ? 1 : 0) +
    (workMode !== 'ALL' ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  return (
    <>
      <section className="px-3 sm:px-4 py-2 border-b border-slate-200 dark:border-[#18263D] bg-slate-50/95 dark:bg-[#080E1A] z-20 shrink-0">
        <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-2">
          {/* Left: Entity + City + Work Mode + Filters Button */}
          <div className="flex items-center gap-1.5 overflow-x-auto radar-scroll max-w-full pb-0.5 lg:pb-0">
            {/* Entity Segmented Switch */}
            <div className="inline-flex p-0.5 rounded-lg bg-white border border-slate-200 dark:bg-[#0E1728] dark:border-[#1E2E4A] text-[11.5px] tabular-nums shrink-0">
              <button
                onClick={() => setEntityFilter('all')}
                className={entBtnCls(entityFilter === 'all')}
              >
                All
              </button>
              <button
                onClick={() => setEntityFilter('job')}
                className={entBtnCls(entityFilter === 'job')}
              >
                Jobs
              </button>
              <button
                onClick={() => setEntityFilter('hr')}
                className={entBtnCls(entityFilter === 'hr')}
              >
                HRs
              </button>
            </div>

            {/* City / Area Selector */}
            <select
              value={selectedCity}
              onChange={(e) => onSelectCity(e.target.value)}
              className="h-[30px] pl-2.5 pr-6 rounded-lg text-[11.5px] font-medium bg-white border border-slate-200 text-slate-700 hover:border-blue-400 focus:outline-none focus:border-blue-500 dark:bg-[#0E1728] dark:border-[#1E2E4A] dark:text-slate-200 dark:focus:border-sky-400 cursor-pointer shrink-0"
            >
              <option value="ALL">All India</option>
              {INDIAN_CITIES.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.name} ({c.jobCount})
                </option>
              ))}
            </select>

            {/* Work Mode Selector (Desktop) */}
            <select
              value={workMode}
              onChange={(e) => setWorkMode(e.target.value)}
              className="hidden sm:block h-[30px] px-2.5 rounded-lg text-[11.5px] font-medium bg-white border border-slate-200 text-slate-700 hover:border-blue-400 focus:outline-none dark:bg-[#0E1728] dark:border-[#1E2E4A] dark:text-slate-200 cursor-pointer shrink-0"
            >
              <option value="ALL">Work Mode</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Remote">Remote</option>
              <option value="On-site">On-site</option>
            </select>

            {/* Dedicated Filters Page Trigger */}
            <button
              onClick={() => setFiltersOpen(true)}
              className="h-[30px] px-2.5 rounded-lg text-[11.5px] font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 dark:bg-[#0E1728] dark:border-[#1E2E4A] dark:text-slate-200 dark:hover:border-sky-500/40 inline-flex items-center gap-1.5 transition shrink-0"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#1D63ED] dark:text-sky-400" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-[#1D63ED] text-white tabular-nums">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Right: Search + Map | Grid | List */}
          <div className="flex items-center gap-2 w-full lg:w-auto justify-between lg:justify-end">
            <div className="relative flex-1 lg:w-[240px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search jobs, companies, HRs..."
                className="w-full h-[30px] pl-8 pr-3 rounded-lg text-[11.5px] bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 dark:bg-[#0E1728] dark:border-[#1E2E4A] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-sky-400"
              />
            </div>

            <div className="inline-flex p-0.5 rounded-lg bg-white border border-slate-200 dark:bg-[#0E1728] dark:border-[#1E2E4A] text-[11.5px] shrink-0">
              <button
                onClick={() => setViewMode('map')}
                className={viewBtnCls(viewMode === 'map')}
              >
                <MapIcon className="w-3 h-3" />
                <span className="hidden sm:inline">Map</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={viewBtnCls(viewMode === 'grid')}
              >
                <LayoutGrid className="w-3 h-3" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={viewBtnCls(viewMode === 'list')}
              >
                <List className="w-3 h-3" />
                <span className="hidden sm:inline">List</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Full-Screen / Centered Filters Page Modal */}
      {filtersOpen && (
        <div
          className="fixed inset-0 z-[1150] flex items-end sm:items-center justify-center bg-slate-950/60 backdrop-blur-sm sm:p-4"
          onClick={() => setFiltersOpen(false)}
        >
          <div
            className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl border border-slate-200 dark:border-[#1E2E4A] bg-white dark:bg-[#0B1220] shadow-2xl overflow-hidden max-h-[88vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-200 dark:border-[#18263D] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#1D63ED] dark:text-sky-400" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  All Radar Filters
                </h3>
              </div>
              <button
                onClick={() => setFiltersOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:text-white dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-4 overflow-y-auto radar-scroll text-xs">
              {/* Entity Type */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Show On Radar
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'all', label: 'All Signals' },
                    { id: 'job', label: 'Active Jobs' },
                    { id: 'hr', label: 'Verified HRs' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setEntityFilter(opt.id)}
                      className={`py-2 px-3 rounded-xl font-semibold border transition ${
                        entityFilter === opt.id
                          ? 'bg-[#1D63ED] text-white border-[#1D63ED] dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-400'
                          : 'bg-slate-50 dark:bg-[#0F182A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E2E4A]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* City / Area */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  City / Hub
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => onSelectCity(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl text-xs font-medium bg-slate-50 dark:bg-[#0F182A] border border-slate-200 dark:border-[#1E2E4A] text-slate-800 dark:text-slate-100"
                >
                  <option value="ALL">All India (25+ Hubs)</option>
                  {INDIAN_CITIES.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.name} ({c.jobCount} jobs)
                    </option>
                  ))}
                </select>
              </div>

              {/* Work Mode */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Work Mode
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['ALL', 'Hybrid', 'Remote', 'On-site'].map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setWorkMode(mode)}
                      className={`py-2 px-2 rounded-xl font-semibold border transition ${
                        workMode === mode
                          ? 'bg-[#1D63ED] text-white border-[#1D63ED] dark:bg-sky-500/20 dark:text-sky-300 dark:border-sky-400'
                          : 'bg-slate-50 dark:bg-[#0F182A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E2E4A]'
                      }`}
                    >
                      {mode === 'ALL' ? 'Any' : mode}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Tags */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Quick Company & Salary Tags
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['₹', 'Google', 'Microsoft', 'Razorpay', 'Atlassian', 'PhonePe'].map(
                    (tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className={`px-2.5 py-1 rounded-lg font-medium border transition ${
                          searchQuery === tag
                            ? 'bg-[#1D63ED] text-white border-[#1D63ED]'
                            : 'bg-slate-50 dark:bg-[#0F182A] text-slate-700 dark:text-slate-300 border-slate-200 dark:border-[#1E2E4A]'
                        }`}
                      >
                        {tag === '₹' ? '15+ LPA' : tag}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-slate-200 dark:border-[#18263D] flex items-center justify-between gap-3 bg-slate-50 dark:bg-[#080E1A]">
              <button
                onClick={() => {
                  setEntityFilter('all');
                  onResetAllIndia();
                  setWorkMode('ALL');
                  setSearchQuery('');
                }}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset All
              </button>
              <button
                onClick={() => setFiltersOpen(false)}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-[#1D63ED] hover:bg-blue-500 text-white shadow-sm"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
