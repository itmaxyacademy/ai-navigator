import React, { useEffect, useRef, useState } from 'react';
import { Film, Layers, Pause, Play, Sliders, CheckSquare, Square } from 'lucide-react';
import { MODULE_VISUALS, VisualNodeItem } from '../data/moduleVisualData';
import { MODULE_ANIMATION_SCENES } from '../data/moduleAnimationScenes';
import { ModuleAnimationStage } from './ModuleAnimationStage';
import { localizeAnimation, localizeVisual, useContentLocale } from '../i18n/contentRegistry';

const WEBM_MODULE_IDS = new Set([1, 2, 3, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19]);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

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
    { word: 'terukur', pct: 92, bar: 'bg-emerald-500' },
    { word: 'kreatif', pct: 5, bar: 'bg-[#FFB034]' },
    { word: 'fokus', pct: 2, bar: 'bg-sky-500' },
    { word: 'berani', pct: 1, bar: 'bg-violet-400' },
  ],
  '0.6': [
    { word: 'terukur', pct: 55, bar: 'bg-emerald-500' },
    { word: 'kreatif', pct: 25, bar: 'bg-[#FFB034]' },
    { word: 'fokus', pct: 13, bar: 'bg-sky-500' },
    { word: 'berani', pct: 7, bar: 'bg-violet-400' },
  ],
  '0.9': [
    { word: 'terukur', pct: 32, bar: 'bg-emerald-500' },
    { word: 'kreatif', pct: 27, bar: 'bg-[#FFB034]' },
    { word: 'fokus', pct: 23, bar: 'bg-sky-500' },
    { word: 'berani', pct: 18, bar: 'bg-violet-400' },
  ],
};

export const ConceptVisualWidget: React.FC<ConceptVisualWidgetProps> = ({ moduleId }) => {
  const { language, enBundle } = useContentLocale();
  const en = language === 'en';
  const config = localizeVisual(moduleId, MODULE_VISUALS[moduleId], language, enBundle);
  const animScene = localizeAnimation(moduleId, MODULE_ANIMATION_SCENES[moduleId], language, enBundle);
  const webmUrl = WEBM_MODULE_IDS.has(moduleId)
    ? `${import.meta.env.BASE_URL}illustrations/m${String(moduleId).padStart(2, '0')}.webm`
    : null;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [stageMode, setStageMode] = useState<'diagram' | 'video'>('diagram');
  const [activeStep, setActiveStep] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [isPaused, setIsPaused] = useState(prefersReducedMotion);
  const [activeIndex, setActiveIndex] = useState(0);
  const [enabledLayerIds, setEnabledLayerIds] = useState<string[]>([]);

  useEffect(() => {
    setActiveIndex(0);
    setActiveStep(0);
    setVideoFailed(false);
    setStageMode('diagram');
    setIsPaused(prefersReducedMotion());
    const defaultConfig = MODULE_VISUALS[moduleId];
    if (defaultConfig?.kind === 'layers' && defaultConfig.items.length > 0) {
      setEnabledLayerIds([defaultConfig.items[0].id]);
    } else {
      setEnabledLayerIds([]);
    }
  }, [moduleId]);

  // Pause pure-code animation timer when scrolled out of viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [moduleId]);

  const hasWebm = Boolean(webmUrl && !videoFailed);
  const showWebm = hasWebm && stageMode === 'video';

  useEffect(() => {
    if (showWebm) {
      const video = videoRef.current;
      if (!video) return;
      if (isPaused || !isInView) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
      return;
    }
    if (isPaused || !isInView || !animScene || animScene.stepCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % animScene.stepCount);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPaused, isInView, animScene, showWebm]);

  if (!config) return null;

  const activeItem = config.items[activeIndex] || config.items[0];
  const activeTone = TONE_MAP[activeItem?.tone || 'amber'];

  const togglePlayPause = () => {
    setIsPaused((prev) => !prev);
  };

  const handleSelectStep = (idx: number) => {
    setActiveStep(idx);
    setIsPaused(true);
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
    <section
      className="space-y-6"
      aria-label={en ? `Visual illustration and explorer for module ${moduleId}` : `Ilustrasi dan eksplorasi visual modul ${moduleId}`}
    >
      {/* 1. PURE-CODE CONTEXTUAL ANIMATION CARD */}
      <div
        ref={stageRef}
        className="rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-4 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0">
              {showWebm ? <Film className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white truncate">
                {config.animTitle}
              </h2>
              <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">
                {showWebm
                  ? (en
                      ? 'Short animated illustration (WebM): observe the concept flow below before interactive exploration'
                      : 'Ilustrasi animasi ringkas (WebM): amati alur konsep di bawah sebelum eksplorasi interaktif')
                  : (en
                      ? 'Interactive visual illustration (React + SVG): click a card or step dot to inspect'
                      : 'Ilustrasi visual interaktif (React + SVG): klik kartu atau titik tahap untuk inspeksi')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasWebm && (
              <div
                role="group"
                aria-label={en ? 'Illustration display mode' : 'Mode tampilan ilustrasi'}
                className="inline-flex items-center rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] p-0.5"
              >
                <button
                  type="button"
                  aria-pressed={stageMode === 'diagram'}
                  onClick={() => setStageMode('diagram')}
                  className={`min-h-[40px] px-3 rounded-md text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    stageMode === 'diagram'
                      ? 'bg-[#FFB034] text-[#17212F]'
                      : 'text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Diagram</span>
                </button>
                <button
                  type="button"
                  aria-pressed={stageMode === 'video'}
                  onClick={() => setStageMode('video')}
                  className={`min-h-[40px] px-3 rounded-md text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    stageMode === 'video'
                      ? 'bg-[#FFB034] text-[#17212F]'
                      : 'text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                  }`}
                >
                  <Film className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Video</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={togglePlayPause}
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white hover:border-[#94A3B8] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              <span>{isPaused ? (en ? 'Play' : 'Putar') : (en ? 'Pause' : 'Jeda')}</span>
            </button>
          </div>
        </div>

        {showWebm && webmUrl ? (
          <div className="rounded-xl overflow-hidden border border-[#D7DEE7] dark:border-[#344154] bg-[#111827]">
            <video
              ref={videoRef}
              src={webmUrl}
              autoPlay={!isPaused}
              loop
              muted
              playsInline
              preload="metadata"
              onClick={togglePlayPause}
              onError={() => setVideoFailed(true)}
              aria-label={config.animTitle}
              className="w-full h-auto block cursor-pointer"
            />
          </div>
        ) : (
          animScene && (
            <ModuleAnimationStage
              scene={animScene}
              activeStep={activeStep}
              onSelectStep={handleSelectStep}
            />
          )
        )}

        <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
          {config.animCaption}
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
                <span className="text-[#475569] dark:text-[#C0CAD8] font-sans font-semibold mr-1">
                  {en ? 'Word tokens:' : 'Potongan kata:'}
                </span>
                {(en ? ['MSME', 'marketing', 'strategy', 'must'] : ['Strategi', 'pemasaran', 'UMKM', 'harus']).map((tk) => (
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
                  {en ? 'Measured Prompt Precision' : 'Ketepatan Prompt Terukur'}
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
                  {en
                    ? `Assembled Instruction Preview (${enabledLayers.length}/4 boosters active):`
                    : `Pratinjau Instruksi Terakit (${enabledLayers.length}/4 penguat aktif):`}
                </span>
                <p>
                  {en ? '"Create operational meeting materials."' : '"Buat materi rapat operasional."'}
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
