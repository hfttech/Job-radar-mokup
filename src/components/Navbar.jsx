import React from 'react';
import { Sun, Moon, Bell, Briefcase } from 'lucide-react';

export default function Navbar({ theme, setTheme, onResetAllIndia, onToast }) {
  return (
    <header className="h-[50px] px-4 flex items-center justify-between border-b border-slate-200 dark:border-[#18263D] bg-white dark:bg-[#09101D] z-30 shrink-0">
      {/* Brand Left */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onResetAllIndia}
          className="flex items-center gap-2.5 text-left group focus:outline-none"
        >
          <div className="w-7 h-7 rounded-lg bg-[#1D63ED] flex items-center justify-center shadow-sm shadow-blue-500/30 group-hover:scale-105 transition-transform">
            <Briefcase className="w-4 h-4 text-white" strokeWidth={2.2} />
          </div>
          <span className="font-bold text-[15px] tracking-tight text-slate-900 dark:text-white">
            HuntForTomorrow
          </span>
        </button>
        <span className="hidden sm:inline-flex items-center gap-1.5 pl-2.5 border-l border-slate-200 dark:border-slate-800 text-[10.5px] font-semibold tracking-wider uppercase text-slate-400 dark:text-sky-400/80">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          JOB RADAR // LIVE
        </span>
      </div>

      {/* Center Nav Links */}
      <nav className="hidden md:flex items-center gap-1.5">
        <button
          onClick={() => onToast('Switching to Your Job Matches view...')}
          className="px-3 py-1.5 rounded-lg text-[13px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70 transition"
        >
          Your Job Matches
        </button>
        <button
          onClick={() => onToast('Opening AI Resume & Build CV Studio...')}
          className="px-3 py-1.5 rounded-lg text-[13px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70 transition"
        >
          Build CV
        </button>
        <button
          onClick={() => onToast('Opening HFT Academy...')}
          className="px-3 py-1.5 rounded-lg text-[13px] font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800/70 transition"
        >
          HFT Academy
        </button>
        <button
          onClick={onResetAllIndia}
          className="px-3.5 py-1.5 rounded-lg text-[13px] font-semibold bg-blue-50 text-[#1D63ED] border border-blue-200/80 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/40 dark:shadow-[0_0_12px_rgba(25,194,255,0.18)] transition"
        >
          Job Radar
        </button>
      </nav>

      {/* Right Controls: Theme Toggle, Bell, Avatar */}
      <div className="flex items-center gap-2">
        <div
          className="flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 dark:bg-[#0F182A] dark:border-[#1E2E4A]"
          title="Switch Light / JARVIS Dark Mode"
        >
          <button
            onClick={() => setTheme('light')}
            className={`p-1.5 rounded-md transition ${
              theme === 'light'
                ? 'bg-[#1D63ED] text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
            aria-label="Light Mode"
          >
            <Sun className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`p-1.5 rounded-md transition ${
              theme === 'dark'
                ? 'bg-[#1D63ED] text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-900'
            }`}
            aria-label="Dark JARVIS Mode"
          >
            <Moon className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          onClick={() =>
            onToast('3 new recruiter signals detected in Bengaluru & Delhi NCR')
          }
          className="relative p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 dark:border-[#1E2E4A] dark:bg-[#0F182A] dark:text-slate-300 dark:hover:border-sky-500/40 transition"
          aria-label="Notifications"
        >
          <Bell className="w-3.5 h-3.5" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-sky-400" />
        </button>

        <button
          onClick={() =>
            onToast('Signed in as Daman (DV) • Pan-India Radar Active')
          }
          className="w-7 h-7 rounded-full bg-[#1D63ED] text-white font-bold text-[11px] flex items-center justify-center shadow-sm hover:ring-2 hover:ring-sky-400/50 transition"
        >
          DV
        </button>
      </div>
    </header>
  );
}
