import React, { useEffect, useRef, useState } from 'react';
import { Film, Pause, Play, Sliders, CheckSquare, Square } from 'lucide-react';
import { MODULE_VISUALS, VisualNodeItem } from '../data/moduleVisualData';

interface ConceptVisualWidgetProps {
  moduleId: number;
}

const TONE_MAP: Record<NonNullable<VisualNodeItem['tone']>, { bar: string; badge: string; border: string }> = {
  amber: {
    bar: 'bg-[#FFB034]',
    badge: 'bg-amber-50 dark:bg-amber-950/60 text-[#A94F00] dark:text-[#FFC15C] border-amber-200 dark:border-amber-800/60',
    border: 'border-[#A94F00] dark:border-[#FFB034]',
  },
  sky: {
    bar: 'bg-sky-500',
    badge: 'bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800/60',
    border: 'border-sky-500 dark:border-sky-400',
  },
  emerald: {
    bar: 'bg-emerald-500',
    badge: 'bg-emerald-50 dark:bg-emerald-950/50 text-[#13734D] dark:text-[#64D6A1] border-emerald-200 dark:border-emerald-800/60',
    border: 'border-emerald-500 dark:border-emerald-400',
  },
  rose: {
    bar: 'bg-rose-500',
    badge: 'bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/60',
    border: 'border-rose-500 dark:border-rose-400',
  },
};

const TEMP_DISTRIBUTIONS: Record<string, { word: string; pct: number; bar: string }[]> = {
  '0.1': [
    { word: 'terukur', pct: 72, bar: 'bg-emerald-500' },
    { word: 'kreatif', pct: 16, bar: 'bg-[#FFB034]' },
    { word: 'fokus', pct: 8, bar: 'bg-sky-500' },
    { word: 'berani', pct: 4, bar: 'bg-violet-400' },
  ],
  '0.6': [
    { word: 'terukur', pct: 48, bar: 'bg-emerald-500' },
    { word: 'kreatif', pct: 26, bar: 'bg-[#FFB034]' },
    { word: 'fokus', pct: 16, bar: 'bg-sky-500' },
    { word: 'berani', pct: 10, bar: 'bg-violet-400' },
  ],
  '0.9': [
    { word: 'terukur', pct: 34, bar: 'bg-emerald-500' },
    { word: 'kreatif', pct: 28, bar: 'bg-[#FFB034]' },
    { word: 'fokus', pct: 21, bar: 'bg-sky-500' },
    { word: 'berani', pct: 17, bar: 'bg-violet-400' },
  ],
};

export const ConceptVisualWidget: React.FC<ConceptVisualWidgetProps> = ({ moduleId }) => {
  const config = MODULE_VISUALS[moduleId];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [enabledLayerIds, setEnabledLayerIds] = useState<string[]>([]);

  useEffect(() => {
    setActiveIndex(0);
    setIsPaused(false);
    const defaultConfig = MODULE_VISUALS[moduleId];
    if (defaultConfig?.kind === 'layers' && defaultConfig.items.length > 0) {
      setEnabledLayerIds([defaultConfig.items[0].id]);
    } else {
      setEnabledLayerIds([]);
    }
  }, [moduleId]);

  // Pause background VP9 WebM decoding when scrolled out of viewport
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || typeof IntersectionObserver === 'undefined') return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      vid.pause();
      setIsPaused(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !vid.paused) {
          vid.pause();
          setIsPaused(true);
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(vid);
    return () => obs.disconnect();
  }, [moduleId]);

  if (!config) return null;

  const videoSrc = `${import.meta.env.BASE_URL}${config.webmFile}`;
  const activeItem = config.items[activeIndex] || config.items[0];
  const activeTone = TONE_MAP[activeItem?.tone || 'amber'];

  const togglePlayPause = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPaused(false);
    } else {
      vid.pause();
      setIsPaused(true);
    }
  };

  const toggleLayer = (id: string) => {
    setEnabledLayerIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const enabledLayers = config.items.filter((item) => enabledLayerIds.includes(item.id));
  const layerScore = Math.min(
    98,
    20 + enabledLayers.reduce((acc, item) => acc + (item.metricPercent || 20), 0)
  );

  return (
    <section className="space-y-6" aria-label={`Ilustrasi dan eksplorasi visual modul ${moduleId}`}>
      {/* 1. WEBM CONTEXTUAL ANIMATION CARD */}
      <div className="rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0">
              <Film className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white truncate">
                {config.webmTitle}
              </h2>
              <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">
                Ilustrasi visual bergerak (WebM)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={togglePlayPause}
            className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white hover:border-[#94A3B8] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isPaused ? 'Putar' : 'Jeda'}</span>
          </button>
        </div>

        <div className="rounded-xl overflow-hidden border border-[#D7DEE7] dark:border-[#344154] bg-[#111722] aspect-video">
          <video
            key={videoSrc}
            ref={videoRef}
            src={videoSrc}
            preload="metadata"
            autoPlay
            loop
            muted
            playsInline
            controls
            onPlay={() => setIsPaused(false)}
            onPause={() => setIsPaused(true)}
            aria-label={config.webmTitle}
            className="w-full h-full object-contain"
          />
        </div>

        <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
          {config.webmCaption}
        </p>
      </div>

      {/* 2. INTERACTIVE VISUAL CONCEPT EXPLORER */}
      <div className="rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-4 sm:p-6 space-y-5">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0 mt-0.5">
            <Sliders className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white">
              {config.interactiveTitle}
            </h3>
            <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
              {config.interactiveSubtitle}
            </p>
          </div>
        </div>

        {config.kind === 'temperature' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {config.items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`min-h-[44px] p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#FFB034] border-amber-400 text-[#17212F]'
                        : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white hover:border-[#94A3B8]'
                    }`}
                  >
                    <span className="text-xs font-bold block">{item.label}</span>
                    <span className={`text-[11px] ${isSelected ? 'text-[#17212F]/80' : 'text-[#475569] dark:text-[#C0CAD8]'}`}>
                      {item.shortTag}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] space-y-3">
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                <span className="text-[#475569] dark:text-[#C0CAD8] font-sans font-semibold mr-1">Token:</span>
                {['Strategi', '·pemas', 'aran', '·UMKM', '·harus'].map((tk) => (
                  <span
                    key={tk}
                    className="px-2 py-0.5 rounded-md bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9]"
                  >
                    {tk}
                  </span>
                ))}
                <span className="px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950/60 text-[#A94F00] dark:text-[#FFC15C] font-bold">
                  [?]
                </span>
              </div>

              <div className="space-y-2.5 pt-1">
                {(TEMP_DISTRIBUTIONS[activeItem.id] || TEMP_DISTRIBUTIONS['0.1']).map((row) => (
                  <div key={row.word} className="flex items-center gap-3 text-xs">
                    <span className="w-16 font-mono font-bold text-[#17212F] dark:text-white shrink-0">
                      {row.word}
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${row.bar} transition-all duration-300`}
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                    <span className="w-10 text-right font-mono font-bold text-[#475569] dark:text-[#C0CAD8] tabular-nums">
                      {row.pct}%
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs text-[#475569] dark:text-[#C0CAD8] leading-relaxed pt-1 border-t border-[#D7DEE7] dark:border-[#344154]">
                {activeItem.summary}
              </p>
            </div>
          </div>
        )}

        {config.kind === 'layers' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {config.items.map((item) => {
                const isOn = enabledLayerIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleLayer(item.id)}
                    className={`min-h-[48px] p-3.5 rounded-xl border text-left flex items-start gap-3 transition-colors cursor-pointer ${
                      isOn
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700/70'
                        : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] hover:border-[#94A3B8]'
                    }`}
                  >
                    {isOn ? (
                      <CheckSquare className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1] shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-[#475569] dark:text-[#C0CAD8] shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 space-y-0.5">
                      <span className="text-xs font-bold text-[#17212F] dark:text-white block">
                        {item.label}
                      </span>
                      <span className="text-[11px] text-[#475569] dark:text-[#C0CAD8] block">
                        {item.summary}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#17212F] dark:text-white">
                  Ketepatan Prompt Terukur
                </span>
                <span className="font-mono font-bold text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
                  {layerScore}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    layerScore >= 80 ? 'bg-emerald-500' : 'bg-[#FFB034]'
                  }`}
                  style={{ width: `${layerScore}%` }}
                />
              </div>
              <div className="p-3 rounded-lg bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-xs font-mono text-[#17212F] dark:text-[#F1F5F9] space-y-1">
                <span className="text-[11px] font-sans font-bold text-[#475569] dark:text-[#C0CAD8] block">
                  Pratinjau Instruksi Terakit ({enabledLayers.length}/4 penguat aktif):
                </span>
                <p>
                  "Buat materi rapat operasional."
                  {enabledLayers.map((l) => ` ${l.example.replace(/^"|"$/g, '')}`).join('')}
                </p>
              </div>
            </div>
          </div>
        )}

        {(config.kind === 'steps' || config.kind === 'triage') && (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {config.items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer text-left ${
                      isSelected
                        ? 'bg-[#FFB034] border-amber-400 text-[#17212F]'
                        : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white hover:border-[#94A3B8]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className={`p-4 sm:p-5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border ${activeTone.border} space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold text-[#17212F] dark:text-white">
                  {activeItem.label}
                </h4>
                <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-bold ${activeTone.badge}`}>
                  {activeItem.shortTag}
                </span>
              </div>

              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                {activeItem.summary}
              </p>

              <div className="p-3 rounded-lg bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-xs text-[#17212F] dark:text-[#F1F5F9]">
                {activeItem.example}
              </div>

              {activeItem.metricLabel && activeItem.metricPercent !== undefined && (
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#475569] dark:text-[#C0CAD8]">
                    <span>{activeItem.metricLabel}</span>
                    <span className="font-mono tabular-nums">{activeItem.metricPercent}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${activeTone.bar} transition-all duration-300`}
                      style={{ width: `${activeItem.metricPercent}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
