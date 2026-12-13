import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { INDIAN_CITIES, COMPANY_PALETTE, generateDeepPinsForCity } from '../data/radarData';

const INDIA_CENTER = [22.5937, 78.9629];
const INDIA_ZOOM = 5;

export default function RadarMap({
  theme,
  selectedCity,
  entityFilter,
  items,
  drawerOpen,
  highlightedItemId,
  onSelectCity,
  onResetAllIndia,
  onHighlightItem,
  onViewHrProfile,
  onApplyJob,
  onOpenDrawer,
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const tileLayerRef = useRef(null);
  const refLayerRef = useRef(null);
  const clusterLayerRef = useRef(null);
  const spiderLayerRef = useRef(null);
  const markersByIdRef = useRef({});
  const [zoomLevel, setZoomLevel] = useState(INDIA_ZOOM);

  // Bridge popup "View Profile" & "Apply" button clicks to React state
  useEffect(() => {
    window.__hftViewHrProfile = (id) => {
      onViewHrProfile(id);
    };
    window.__hftApplyJob = (itemJson) => {
      try {
        const parsed = JSON.parse(decodeURIComponent(itemJson));
        onApplyJob?.(parsed);
      } catch {
        // ignore parse error
      }
    };
    return () => {
      delete window.__hftViewHrProfile;
      delete window.__hftApplyJob;
    };
  }, [onViewHrProfile, onApplyJob]);

  // Initialize Leaflet Map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: INDIA_CENTER,
      zoom: INDIA_ZOOM,
      minZoom: 4,
      maxZoom: 16,
      zoomControl: false,
      attributionControl: true,
    });

    clusterLayerRef.current = L.layerGroup().addTo(map);
    spiderLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    map.on('zoomend', () => {
      setZoomLevel(map.getZoom());
    });

    const handleResize = () => map.invalidateSize();
    window.addEventListener('resize', handleResize);
    const t1 = setTimeout(() => map.invalidateSize(), 50);
    const t2 = setTimeout(() => map.invalidateSize(), 250);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', handleResize);
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Invalidate size when drawer toggles
  useEffect(() => {
    if (!mapRef.current) return;
    const t = setTimeout(() => mapRef.current?.invalidateSize(), 310);
    return () => clearTimeout(t);
  }, [drawerOpen]);

  // Switch CARTO Basemap Tiles (matching JobFusion Startup Radar) on theme change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    if (refLayerRef.current) {
      map.removeLayer(refLayerRef.current);
      refLayerRef.current = null;
    }

    const CARTO_KEY = import.meta.env.VITE_CARTO_API_KEY || '';
    const DARK_URL = `https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png${CARTO_KEY ? `?key=${CARTO_KEY}` : ''}`;
    const LIGHT_URL = `https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png${CARTO_KEY ? `?key=${CARTO_KEY}` : ''}`;
    const CARTO_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

    const tile = L.tileLayer(theme === 'light' ? LIGHT_URL : DARK_URL, {
      subdomains: ['a', 'b', 'c', 'd'],
      maxZoom: 19,
      attribution: CARTO_ATTR,
    });

    tile.addTo(map);
    tileLayerRef.current = tile;
  }, [theme]);

  // Smooth flyTo when selectedCity changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (selectedCity === 'ALL') {
      map.flyTo(INDIA_CENTER, INDIA_ZOOM, { duration: 0.75 });
    } else {
      const city = INDIAN_CITIES.find((c) => c.key === selectedCity);
      if (city) {
        map.flyTo([city.lat, city.lng], city.midZoom, { duration: 0.8 });
      }
    }
  }, [selectedCity]);

  // Progressive 3-Stage Clustering:
  // Stage 1 (zoom < 8): National City Clusters (540, 480, 310, ...)
  // Stage 2 (8 <= zoom < 11): District / Zone Sub-Clusters (322, 99, 88, 69, 56, 25)
  // Stage 3 (zoom >= 11): Deep Zoom Localities + Company Logo & HR Pill Pins
  useEffect(() => {
    const clusterLayer = clusterLayerRef.current;
    const spiderLayer = spiderLayerRef.current;
    const map = mapRef.current;
    if (!clusterLayer || !spiderLayer || !map) return;

    clusterLayer.clearLayers();
    spiderLayer.clearLayers();
    markersByIdRef.current = {};

    // STAGE 1: National View
    if (zoomLevel < 8 && selectedCity === 'ALL') {
      INDIAN_CITIES.forEach((city) => {
        const displayCount =
          entityFilter === 'hr' ? city.hrCount : city.jobCount;

        const clusterHtml = `
          <div class="cluster-marker-wrap" title="Click to zoom into ${city.name}">
            <div class="cluster-bubble tabular-nums" style="${
              entityFilter === 'hr'
                ? 'background:linear-gradient(135deg,#10B981,#059669);border-color:#A7F3D0;'
                : ''
            }">
              ${displayCount}
            </div>
            <div class="cluster-label">${city.name}</div>
          </div>
        `;

        const clusterIcon = L.divIcon({
          html: clusterHtml,
          className: '',
          iconSize: [74, 50],
          iconAnchor: [37, 17],
        });

        L.marker([city.lat, city.lng], { icon: clusterIcon })
          .addTo(clusterLayer)
          .on('click', () => onSelectCity(city.key));
      });
      return;
    }

    // STAGE 2: Mid Zoom (8..10) -> District Sub-Clusters
    if (zoomLevel < 11) {
      const targetCities =
        selectedCity === 'ALL'
          ? INDIAN_CITIES
          : INDIAN_CITIES.filter((c) => c.key === selectedCity);

      targetCities.forEach((city) => {
        if (selectedCity !== 'ALL') {
          const pulseIcon = L.divIcon({
            html: `<div class="city-white-pulse-ring"></div>`,
            className: '',
            iconSize: [0, 0],
            iconAnchor: [0, 0],
          });
          L.marker([city.lat, city.lng], { icon: pulseIcon, interactive: false }).addTo(clusterLayer);
        }

        city.subClusters.forEach((sub) => {
          const count = entityFilter === 'hr' ? sub.hrCount : sub.jobCount;
          const subHtml = `
            <div class="cluster-marker-wrap" title="Click to reveal ${sub.name} companies & HRs">
              <div class="cluster-bubble tabular-nums" style="${
                entityFilter === 'hr'
                  ? 'background:linear-gradient(135deg,#10B981,#059669);border-color:#A7F3D0;'
                  : ''
              }">
                ${count}
              </div>
              <div class="cluster-label">${sub.name}</div>
            </div>
          `;

          const subIcon = L.divIcon({
            html: subHtml,
            className: '',
            iconSize: [80, 50],
            iconAnchor: [40, 17],
          });

          L.marker([sub.lat, sub.lng], { icon: subIcon })
            .addTo(clusterLayer)
            .on('click', () => {
              map.flyTo([sub.lat, sub.lng], city.deepZoom, { duration: 0.7 });
            });
        });
      });
      return;
    }

    // STAGE 3: Deep Zoom (11+) -> Localities + 28+ Staggered Company Logo & Real HR Face Pins
    const targetCities =
      selectedCity === 'ALL'
        ? INDIAN_CITIES.slice(0, 3)
        : INDIAN_CITIES.filter((c) => c.key === selectedCity);

    targetCities.forEach((city) => {
      if (selectedCity !== 'ALL') {
        const pulseIcon = L.divIcon({
          html: `<div class="city-white-pulse-ring"></div>`,
          className: '',
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        });
        L.marker([city.lat, city.lng], { icon: pulseIcon, interactive: false }).addTo(spiderLayer);
      }

      (city.subClusters || []).forEach((loc) => {
        const locIcon = L.divIcon({
          html: `<div class="px-2 py-0.5 rounded-full bg-slate-900/80 dark:bg-[#0B1220]/90 border border-sky-400/50 text-[10px] font-semibold text-white dark:text-sky-200 whitespace-nowrap shadow-sm backdrop-blur-sm">
            ${loc.name}
          </div>`,
          className: '',
          iconSize: [120, 22],
          iconAnchor: [60, 11],
        });
        L.marker([loc.lat, loc.lng], { icon: locIcon, interactive: false }).addTo(
          spiderLayer
        );
      });

      const deepPins = generateDeepPinsForCity(city, entityFilter);
      deepPins.forEach((item, idx) => {
        const badge =
          COMPANY_PALETTE[item.logoKey] || COMPANY_PALETTE.HuntForTomorrow;
        const delayMs = Math.min(idx * 30, 840);

        // Subtle dotted leader line
        L.polyline(
          [
            [city.lat, city.lng],
            [item.lat, item.lng],
          ],
          {
            color: item.type === 'hr' ? '#10B981' : '#38BDF8',
            weight: 1,
            opacity: 0.35,
            dashArray: '3 4',
          }
        ).addTo(spiderLayer);

        const pinHtml =
          item.type === 'job'
            ? `<div style="--stagger-delay:${delayMs}ms" class="spider-pin p-0.5 rounded-xl bg-white dark:bg-[#0B1220] border-2 border-sky-400 shadow-lg flex items-center gap-1.5 pr-2">
                <div style="background:${badge.bg};color:${badge.color};" class="w-6 h-6 rounded-lg flex items-center justify-center font-extrabold text-[9.5px] shrink-0 border border-slate-200/30">${badge.text}</div>
                <span class="text-[10.5px] font-bold text-slate-800 dark:text-white whitespace-nowrap">${item.company} • ${badge.roles} roles</span>
              </div>`
            : `<div style="--stagger-delay:${delayMs}ms" class="spider-pin p-0.5 rounded-full bg-white dark:bg-[#0B1220] border-2 border-emerald-400 shadow-lg flex items-center gap-1.5 pr-2.5">
                <img src="${item.avatarUrl}" alt="${item.name}" class="w-6 h-6 rounded-full object-cover border border-emerald-400 shrink-0" />
                <span class="text-[10.5px] font-bold text-emerald-700 dark:text-emerald-300 whitespace-nowrap">${item.initials} • ${item.name.split(' ')[0]} (HR)</span>
              </div>`;

        const pinIcon = L.divIcon({
          html: pinHtml,
          className: '',
          iconSize: [148, 32],
          iconAnchor: [20, 16],
        });

        const popupHtml =
          item.type === 'job'
            ? `<div class="text-[11.5px] pr-4">
                <div class="flex items-center justify-between gap-2 mb-1">
                  <span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-sky-500/20 text-sky-400">ACTIVE JOB</span>
                  <span class="text-[10px] text-slate-400">${item.workMode}</span>
                </div>
                <div class="font-bold text-[13px] leading-snug">${item.title}</div>
                <div class="text-slate-400 text-[11px] mt-0.5">${item.company} • ${item.cityLabel}</div>
                <div class="mt-2 pt-1.5 border-t border-slate-700/40 flex items-center justify-between gap-2">
                  <span class="font-bold text-sky-500">${item.salary}</span>
                  <button onclick="window.__hftApplyJob('${encodeURIComponent(JSON.stringify({ id: item.id, title: item.title, company: item.company }))}')" class="px-2.5 py-1 rounded-md bg-[#1D63ED] hover:bg-blue-500 text-white text-[10.5px] font-semibold shrink-0 cursor-pointer">Apply</button>
                </div>
              </div>`
            : `<div class="text-[11.5px] pr-4">
                <div class="flex items-center gap-2 mb-1.5">
                  <span class="px-1.5 py-0.5 rounded text-[9.5px] font-bold bg-emerald-500/20 text-emerald-500">VERIFIED HR</span>
                  <span class="text-[10px] text-emerald-500 font-semibold">${item.openRoles} Open Roles</span>
                </div>
                <div class="font-bold text-[13px] leading-snug">${item.name}</div>
                <div class="text-slate-400 text-[11px] mt-0.5">${item.title} at ${item.company}</div>
                <div class="mt-2 pt-2 border-t border-slate-700/40 flex items-center justify-between gap-2">
                  <span class="text-[10.5px] text-slate-400 truncate">${item.cityLabel}</span>
                  <button onclick="window.__hftViewHrProfile('${item.id}')" class="px-2.5 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-[10.5px] font-semibold shrink-0 cursor-pointer">View Profile</button>
                </div>
              </div>`;

        const marker = L.marker([item.lat, item.lng], { icon: pinIcon })
          .bindPopup(popupHtml)
          .addTo(spiderLayer)
          .on('click', () => onHighlightItem(item.id));

        markersByIdRef.current[item.id] = marker;
      });
    });
  }, [selectedCity, entityFilter, items, zoomLevel, onSelectCity, onHighlightItem]);

  // Open popup when a card is clicked in the feed
  useEffect(() => {
    if (!highlightedItemId) return;
    const marker = markersByIdRef.current[highlightedItemId];
    if (marker) {
      marker.openPopup();
    }
  }, [highlightedItemId]);

  const activeCityObj = INDIAN_CITIES.find((c) => c.key === selectedCity);

  return (
    <div className="relative w-full h-full min-h-[400px] overflow-hidden">
      <div ref={mapContainerRef} className="absolute inset-0 z-0" />

      {/* Continuous Expanding JARVIS Radar Wave (Center-Out) */}
      <div className="pointer-events-none absolute inset-0 z-[350] overflow-hidden">
        <div className="jarvis-wave-ring" style={{ animationDelay: '0s' }} />
        <div className="jarvis-wave-ring" style={{ animationDelay: '2.8s' }} />
        <div className="jarvis-wave-ring" style={{ animationDelay: '5.6s' }} />
      </div>

      {/* Expanded City Banner */}
      {activeCityObj && (
        <div className="absolute top-3 left-3 z-[500] px-3 py-1.5 rounded-lg bg-white/95 dark:bg-[#0B1220]/90 border border-slate-200 dark:border-sky-500/40 backdrop-blur-md shadow-lg flex items-center gap-2.5 text-[11.5px]">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          <span className="font-semibold text-slate-800 dark:text-white">
            {activeCityObj.name} ({activeCityObj.jobCount} Jobs,{' '}
            {activeCityObj.hrCount} HRs) —{' '}
            {zoomLevel < 11 ? 'District Clusters' : 'Localities & Pins'}
          </span>
          <button
            onClick={onResetAllIndia}
            className="ml-1 px-2 py-0.5 rounded bg-blue-600 text-white text-[10.5px] font-semibold hover:bg-blue-500 transition"
          >
            All India
          </button>
        </div>
      )}

      {/* Floating Map Zoom & Reset Controls */}
      <div
        className={`absolute top-3 z-[500] flex flex-col gap-1.5 transition-all duration-300 ${
          drawerOpen ? 'right-[356px]' : 'right-3.5'
        }`}
      >
        <div className="flex flex-col rounded-lg overflow-hidden border border-slate-200 dark:border-[#1E2E4A] bg-white/95 dark:bg-[#0B1220]/90 backdrop-blur-md shadow-md">
          <button
            onClick={() => mapRef.current?.zoomIn()}
            className="w-8 h-8 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-base border-b border-slate-200 dark:border-[#1E2E4A]"
            title="Zoom In"
          >
            +
          </button>
          <button
            onClick={() => mapRef.current?.zoomOut()}
            className="w-8 h-8 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-base"
            title="Zoom Out"
          >
            −
          </button>
        </div>
        <button
          onClick={onResetAllIndia}
          className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-slate-200 dark:border-[#1E2E4A] bg-white/95 dark:bg-[#0B1220]/90 text-slate-700 dark:text-sky-300 hover:border-sky-400 backdrop-blur-md shadow-md transition"
        >
          Reset View
        </button>
        {!drawerOpen && (
          <button
            onClick={onOpenDrawer}
            className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#1D63ED] text-white shadow-md hover:bg-blue-500 transition"
          >
            Open Feed
          </button>
        )}
      </div>

      {/* Bottom-Left Compact Legend Card */}
      <div className="absolute bottom-3 left-3 z-[500] w-[205px] p-2.5 rounded-xl border border-slate-200 dark:border-[#1B2942] bg-white/95 dark:bg-[#0B1220]/90 backdrop-blur-md shadow-lg text-[11px]">
        <div className="font-bold text-slate-800 dark:text-slate-100 mb-1.5 flex items-center justify-between">
          <span>Job Radar Signals</span>
          <span className="text-[9.5px] font-semibold text-sky-500 dark:text-sky-400">
            PAN-INDIA
          </span>
        </div>
        <div className="space-y-1 text-slate-600 dark:text-slate-300">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 ring-2 ring-sky-400/30 shrink-0" />
            <span>Job cluster (City / Zone)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-emerald-400/30 shrink-0" />
            <span>HRs / Recruiters</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full border border-sky-400 flex items-center justify-center text-[7px] text-sky-400 font-bold shrink-0">
              +
            </span>
            <span>Click cluster to drill down</span>
          </div>
        </div>
      </div>
    </div>
  );
}
