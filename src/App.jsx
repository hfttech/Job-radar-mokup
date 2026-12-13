import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import FilterBar from './components/FilterBar';
import RadarMap from './components/RadarMap';
import RadarFeed from './components/RadarFeed';
import { GridView, ListView } from './components/GridAndListViews';
import HrProfileModal from './components/HrProfileModal';
import { RADAR_ITEMS } from './data/radarData';

export default function App() {
  const [theme, setTheme] = useState('dark');
  const [entityFilter, setEntityFilter] = useState('all');
  const [selectedCity, setSelectedCity] = useState('ALL');
  const [workMode, setWorkMode] = useState('ALL');
  const [roleCategory, setRoleCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerSearch, setDrawerSearch] = useState('');
  const [viewMode, setViewMode] = useState('map');
  const [drawerOpen, setDrawerOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [dismissedIds, setDismissedIds] = useState(() => new Set());
  const [appliedJobIds, setAppliedJobIds] = useState(() => new Set());
  const [highlightedItemId, setHighlightedItemId] = useState(null);
  const [selectedHrId, setSelectedHrId] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 768) {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(''), 2400);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const filteredItems = useMemo(() => {
    const q = (searchQuery || drawerSearch).trim().toLowerCase();
    return RADAR_ITEMS.filter((item) => {
      if (dismissedIds.has(item.id)) return false;
      if (entityFilter !== 'all' && item.type !== entityFilter) return false;
      if (selectedCity !== 'ALL' && item.cityKey !== selectedCity) return false;
      if (workMode !== 'ALL' && item.workMode !== workMode) return false;
      if (roleCategory !== 'ALL' && item.roleCategory !== roleCategory)
        return false;
      if (q) {
        const hay = [
          item.title,
          item.name,
          item.company,
          item.cityLabel,
          item.salary,
          item.workMode,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    dismissedIds,
    entityFilter,
    selectedCity,
    workMode,
    roleCategory,
    searchQuery,
    drawerSearch,
  ]);

  const handleResetAllIndia = useCallback(() => {
    setSelectedCity('ALL');
    setHighlightedItemId(null);
  }, []);

  const handleDismissCard = useCallback(
    (id) => {
      setDismissedIds((prev) => {
        const next = new Set(prev);
        next.add(id);
        return next;
      });
      showToast('Card dismissed from current feed');
    },
    [showToast]
  );

  const handleRestoreDismissed = useCallback(() => {
    setDismissedIds(new Set());
    showToast('All dismissed cards restored');
  }, [showToast]);

  const handleApplyJob = useCallback(
    (item) => {
      setAppliedJobIds((prev) => {
        const next = new Set(prev);
        if (next.has(item.id)) {
          next.delete(item.id);
          showToast(`Withdrew application for ${item.title}`);
        } else {
          next.add(item.id);
          showToast(`Applied to ${item.company} — ${item.title} ✓`);
        }
        return next;
      });
    },
    [showToast]
  );

  const handleSelectCard = useCallback((item) => {
    setHighlightedItemId(item.id);
    setViewMode('map');
    setSelectedCity(item.cityKey);
  }, []);

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-slate-100 text-slate-900 dark:bg-[#060B14] dark:text-slate-100">
      <Navbar
        theme={theme}
        setTheme={setTheme}
        onResetAllIndia={handleResetAllIndia}
        onToast={showToast}
      />

      <FilterBar
        entityFilter={entityFilter}
        setEntityFilter={setEntityFilter}
        selectedCity={selectedCity}
        onSelectCity={setSelectedCity}
        workMode={workMode}
        setWorkMode={setWorkMode}
        roleCategory={roleCategory}
        setRoleCategory={setRoleCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onResetAllIndia={handleResetAllIndia}
        onToast={showToast}
      />

      <main className="relative flex-1 w-full overflow-hidden">
        {viewMode === 'map' && (
          <div className="relative w-full h-full">
            <RadarMap
              theme={theme}
              selectedCity={selectedCity}
              entityFilter={entityFilter}
              items={filteredItems}
              drawerOpen={drawerOpen}
              highlightedItemId={highlightedItemId}
              onSelectCity={setSelectedCity}
              onResetAllIndia={handleResetAllIndia}
              onHighlightItem={setHighlightedItemId}
              onViewHrProfile={setSelectedHrId}
              onApplyJob={handleApplyJob}
              onOpenDrawer={() => setDrawerOpen(true)}
            />
            <RadarFeed
              items={filteredItems}
              totalDismissed={dismissedIds.size}
              drawerOpen={drawerOpen}
              setDrawerOpen={setDrawerOpen}
              drawerSearch={drawerSearch}
              setDrawerSearch={setDrawerSearch}
              highlightedItemId={highlightedItemId}
              appliedJobIds={appliedJobIds}
              onSelectCard={handleSelectCard}
              onDismissCard={handleDismissCard}
              onRestoreDismissed={handleRestoreDismissed}
              onViewHrProfile={setSelectedHrId}
              onApplyJob={handleApplyJob}
              onResetFilters={() => {
                handleResetAllIndia();
                handleRestoreDismissed();
                setSearchQuery('');
                setDrawerSearch('');
              }}
            />
          </div>
        )}

        {viewMode === 'grid' && (
          <GridView
            items={filteredItems}
            highlightedItemId={highlightedItemId}
            appliedJobIds={appliedJobIds}
            onSelectCard={handleSelectCard}
            onDismissCard={handleDismissCard}
            onViewHrProfile={setSelectedHrId}
            onApplyJob={handleApplyJob}
          />
        )}

        {viewMode === 'list' && (
          <ListView
            items={filteredItems}
            onSelectCard={handleSelectCard}
            onDismissCard={handleDismissCard}
          />
        )}
      </main>

      <HrProfileModal
        hr={RADAR_ITEMS.find((i) => i.id === selectedHrId && i.type === 'hr')}
        onClose={() => setSelectedHrId(null)}
        onToast={showToast}
      />

      {toastMsg && (
        <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-[1200]">
          <div className="px-3.5 py-2 rounded-lg text-[12px] font-semibold bg-slate-900 text-white dark:bg-sky-500 dark:text-slate-950 shadow-xl">
            {toastMsg}
          </div>
        </div>
      )}
    </div>
  );
}
