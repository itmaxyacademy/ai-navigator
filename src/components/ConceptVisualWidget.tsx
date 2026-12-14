import React, { useEffect, useRef, useState } from 'react';
import { Layers, Pause, Play, Sliders, CheckSquare, Square } from 'lucide-react';
import { MODULE_VISUALS } from '../data/moduleVisualData';
import { MODULE_ANIMATION_SCENES } from '../data/moduleAnimationScenes';
import { ModuleAnimationStage } from './ModuleAnimationStage';
import { WordPredictionSimulator } from './WordPredictionSimulator';
import { localizeAnimation, localizeVisual, useContentLocale } from '../i18n/contentRegistry';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

interface ConceptVisualWidgetProps {
  moduleId: number;
}

export const ConceptVisualWidget: React.FC<ConceptVisualWidgetProps> = ({ moduleId }) => {
  const { language, enBundle } = useContentLocale();
  const en = language === 'en';
  const config = localizeVisual(moduleId, MODULE_VISUALS[moduleId], language, enBundle);
  const animScene = localizeAnimation(moduleId, MODULE_ANIMATION_SCENES[moduleId], language, enBundle);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [isPaused, setIsPaused] = useState(prefersReducedMotion);
  const [enabledLayerIds, setEnabledLayerIds] = useState<string[]>([]);

  useEffect(() => {
    setActiveStep(0);
    setIsPaused(prefersReducedMotion());
    const defaultConfig = MODULE_VISUALS[moduleId];
    if (defaultConfig?.kind === 'layers' && defaultConfig.items.length > 0) {
      setEnabledLayerIds([defaultConfig.items[0].id]);
    } else {
      setEnabledLayerIds([]);
    }
  }, [moduleId]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [moduleId]);

  useEffect(() => {
    if (isPaused || !isInView || !animScene || animScene.stepCount <= 1) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % animScene.stepCount);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [isPaused, isInView, animScene]);

  if (!config) return null;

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
  const layerScore = Math.min(98, 20 + enabledLayers.reduce((acc, item) => acc + (item.metricPercent || 20), 0));
  const hasInteractiveLab = config.kind === 'temperature' || config.kind === 'layers';

  return (
    <section
      className="space-y-5"
      aria-label={en ? `Visual diagram for module ${moduleId}` : `Diagram visual modul ${moduleId}`}
    >
      {/* Pure-Code Interactive Diagram */}
      <div
        ref={stageRef}
        className="rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-4 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0">
              <Layers className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white truncate">
                {config.animTitle}
              </h2>
              <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">
                {en
                  ? 'Click any stage to inspect'
                  : 'Klik tahap pada diagram untuk melihat detail'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white hover:border-[#94A3B8] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isPaused ? (en ? 'Play' : 'Putar') : (en ? 'Pause' : 'Jeda')}</span>
          </button>
        </div>

        {animScene && (
          <ModuleAnimationStage
            scene={animScene}
            activeStep={activeStep}
            onSelectStep={handleSelectStep}
          />
        )}

        <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
          {config.animCaption}
        </p>
      </div>

      {/* Dedicated Interactive Simulation (only M2 Word Prediction & M6 Prompt Booster) */}
      {hasInteractiveLab && (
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

          {config.kind === 'temperature' && <WordPredictionSimulator en={en} />}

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
        </div>
      )}
    </section>
  );
};
