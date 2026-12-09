import React, { useEffect, useState } from 'react';
import { Play, Pause, Layers } from 'lucide-react';
import { DiagramNode, DiagramTone, getLessonDiagram } from '../data/lessonDiagrams';
import { useTranslation } from '../i18n/translations';
import { localizeDiagram, useContentLocale } from '../i18n/contentRegistry';

const FlowConnector: React.FC<{ active: boolean }> = ({ active }) => (
  <div className="flex items-center justify-center shrink-0" aria-hidden="true">
    {/* Desktop horizontal SVG connector */}
    <svg viewBox="0 0 32 16" fill="none" className="hidden md:block w-7 h-4">
      <circle cx="3" cy="8" r="2" fill={active ? '#FFB034' : '#94A3B8'} opacity={active ? 1 : 0.45} />
      <line
        x1="5"
        y1="8"
        x2="23"
        y2="8"
        stroke={active ? '#FFB034' : '#94A3B8'}
        strokeOpacity={active ? 1 : 0.45}
        strokeWidth={active ? 2.2 : 1.5}
        strokeDasharray={active ? '4 2.5' : undefined}
      >
        {active && <animate attributeName="stroke-dashoffset" from="13" to="0" dur="0.9s" repeatCount="indefinite" />}
      </line>
      <polygon
        points="30,8 22,3.5 22,12.5"
        fill={active ? '#FFB034' : '#94A3B8'}
        opacity={active ? 1 : 0.45}
      />
    </svg>
    {/* Mobile vertical SVG connector */}
    <svg viewBox="0 0 16 24" fill="none" className="md:hidden w-4 h-5">
      <line
        x1="8"
        y1="2"
        x2="8"
        y2="16"
        stroke={active ? '#FFB034' : '#94A3B8'}
        strokeOpacity={active ? 1 : 0.45}
        strokeWidth={active ? 2.2 : 1.5}
        strokeDasharray={active ? '3.5 2.5' : undefined}
      >
        {active && <animate attributeName="stroke-dashoffset" from="12" to="0" dur="0.9s" repeatCount="indefinite" />}
      </line>
      <polygon
        points="8,22 3.5,14.5 12.5,14.5"
        fill={active ? '#FFB034' : '#94A3B8'}
        opacity={active ? 1 : 0.45}
      />
    </svg>
  </div>
);

interface LessonSectionDiagramProps {
  moduleId: number;
  sectionIndex?: number;
  diagramKey?: string;
}

const NODE_TONES: Record<DiagramTone, { active: string; tag: string; dot: string }> = {
  amber: {
    active: 'border-[#A94F00] dark:border-[#FFB034] bg-amber-50/90 dark:bg-amber-950/40',
    tag: 'bg-amber-100 dark:bg-amber-950/70 text-[#8A4B00] dark:text-[#FFC15C] border-amber-200 dark:border-amber-800',
    dot: 'bg-[#FFB034]',
  },
  sky: {
    active: 'border-sky-500 dark:border-sky-400 bg-sky-50/90 dark:bg-sky-950/40',
    tag: 'bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800',
    dot: 'bg-sky-500',
  },
  emerald: {
    active: 'border-[#13734D] dark:border-[#64D6A1] bg-emerald-50/90 dark:bg-emerald-950/40',
    tag: 'bg-emerald-100 dark:bg-emerald-950/70 text-[#13734D] dark:text-[#64D6A1] border-emerald-200 dark:border-emerald-800',
    dot: 'bg-emerald-500',
  },
  rose: {
    active: 'border-rose-500 dark:border-rose-400 bg-rose-50/90 dark:bg-rose-950/40',
    tag: 'bg-rose-100 dark:bg-rose-950/70 text-rose-800 dark:text-rose-300 border-rose-200 dark:border-rose-800',
    dot: 'bg-rose-500',
  },
};

export const LessonSectionDiagram: React.FC<LessonSectionDiagramProps> = ({ moduleId, sectionIndex = 0, diagramKey }) => {
  const { t, language } = useTranslation();
  const { enBundle } = useContentLocale();
  const en = language === 'en';
  const rawKey = diagramKey ?? `${moduleId}-${sectionIndex}`;
  const spec = localizeDiagram(rawKey, getLessonDiagram(diagramKey ?? moduleId, sectionIndex), language, enBundle);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() =>
    typeof window !== 'undefined' ? !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches : false
  );

  const cycleLength =
    spec?.kind === 'flow' ? spec.steps.length : spec?.kind === 'pillars' ? spec.items.length : 0;

  useEffect(() => {
    setActiveIdx(0);
  }, [moduleId, sectionIndex]);

  useEffect(() => {
    if (!isPlaying || cycleLength <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % cycleLength);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPlaying, cycleLength, moduleId, sectionIndex]);

  if (!spec) return null;

  const renderNodeCard = (node: DiagramNode, idx: number, interactive: boolean) => {
    const tone = NODE_TONES[node.tone || 'amber'];
    const isActive = interactive && idx === activeIdx;
    return (
      <button
        key={`${node.label}-${idx}`}
        type="button"
        onClick={() => {
          if (!interactive) return;
          setActiveIdx(idx);
          setIsPlaying(false);
        }}
        className={`w-full text-left p-3.5 rounded-xl border transition-all duration-300 space-y-1.5 ${
          interactive ? 'cursor-pointer' : 'cursor-default'
        } ${
          isActive
            ? `${tone.active} shadow-xs scale-[1.01]`
            : 'border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          {node.tag && (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${tone.tag}`}>
              {node.tag}
            </span>
          )}
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${tone.dot} ${
              isActive ? 'ring-3 ring-amber-400/25' : 'opacity-50'
            }`}
          />
        </div>
        <div className="text-xs sm:text-[13px] font-bold text-[#17212F] dark:text-white leading-snug">
          {node.label}
        </div>
        <p className="text-[11px] sm:text-xs text-[#475569] dark:text-[#C0CAD8] leading-snug">
          {node.sub}
        </p>
      </button>
    );
  };

  return (
    <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154] p-4 space-y-3.5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#17212F] dark:text-white">
            <Layers className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
            <span>{spec.title}</span>
          </div>
          <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">{spec.caption}</p>
        </div>

        {cycleLength > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: cycleLength }, (_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setIsPlaying(false);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIdx
                      ? 'w-4 bg-[#A94F00] dark:bg-[#FFB034]'
                      : 'w-1.5 bg-[#D7DEE7] dark:bg-[#344154]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="min-h-[44px] px-3 py-2 rounded-lg bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span>{isPlaying ? t('overview.diagramPause') : t('overview.diagramPlay')}</span>
            </button>
          </div>
        )}
      </div>

      {spec.kind === 'flow' && (
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-1.5">
          {spec.steps.map((step, idx) => (
            <React.Fragment key={`${step.label}-${idx}`}>
              <div className="flex-1 min-w-0">{renderNodeCard(step, idx, true)}</div>
              {idx < spec.steps.length - 1 && <FlowConnector active={idx === activeIdx} />}
            </React.Fragment>
          ))}
        </div>
      )}

      {spec.kind === 'pillars' && (
        <div className="space-y-1.5">
          {/* Unified structural header line linking pillars */}
          <div className="hidden lg:flex items-center px-10" aria-hidden="true">
            <div className="w-2 h-2 rounded-full bg-[#FFB034]" />
            <div className="flex-1 h-px bg-gradient-to-r from-[#FFB034] via-[#94A3B8]/50 to-[#94A3B8]/40" />
            <div className="w-2 h-2 rounded-full bg-[#94A3B8]/60" />
          </div>
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              spec.items.length >= 5 ? 'lg:grid-cols-5' : spec.items.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
            } gap-2.5`}
          >
            {spec.items.map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="relative">
                <div
                  className={`hidden lg:block w-px h-2 mx-auto ${
                    idx === activeIdx ? 'bg-[#FFB034]' : 'bg-[#D7DEE7] dark:bg-[#344154]'
                  }`}
                  aria-hidden="true"
                />
                <div className={idx === 0 ? 'sm:col-span-2 lg:col-span-1 rounded-xl ring-1 ring-[#FF8400]/35' : ''}>
                  {renderNodeCard(item, idx, true)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {spec.kind === 'compare' && (
        <div
          className={`grid grid-cols-1 ${
            spec.columns.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
          } gap-3 relative`}
        >
          {spec.columns.map((col, idx) => {
            const tone = NODE_TONES[col.tone];
            return (
              <div
                key={`${col.heading}-${idx}`}
                className="overflow-hidden rounded-xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154]"
              >
                <div className={`h-1 w-full ${tone.dot}`} aria-hidden="true" />
                <div className="p-3.5 space-y-2">
                  <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#D7DEE7] dark:border-[#344154]">
                    <span className="text-xs font-bold text-[#17212F] dark:text-white">{col.heading}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${tone.tag}`}>
                      {col.badge}
                    </span>
                  </div>
                  <ul className="space-y-1.5">
                    {col.points.map((pt, pIdx) => (
                      <li
                        key={pIdx}
                        className="font-reading flex items-start gap-2 text-[11.5px] sm:text-xs text-[#475569] dark:text-[#C0CAD8] leading-snug"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${tone.dot}`} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {spec.kind === 'u-curve' && (
        <div className="space-y-2.5">
          <div className="rounded-xl bg-[#111722] border border-[#344154] p-3">
            <svg viewBox="0 0 600 155" className="w-full h-36 sm:h-40" role="img" aria-label={spec.title}>
              <defs>
                <linearGradient id="uCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10B981" />
                  <stop offset="50%" stopColor="#F43F5E" />
                  <stop offset="85%" stopColor="#10B981" />
                  <stop offset="100%" stopColor="#F59E0B" />
                </linearGradient>
              </defs>
              <line x1="40" y1="25" x2="40" y2="125" stroke="#475569" strokeWidth="1.5" />
              <line x1="40" y1="125" x2="575" y2="125" stroke="#475569" strokeWidth="1.5" />
              <path
                d="M 55 32 Q 165 36, 265 108 Q 365 110, 465 34 L 520 34 L 548 118"
                fill="none"
                stroke="url(#uCurveGrad)"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="65" cy="33" r="6" fill="#10B981" />
              <circle cx="290" cy="110" r="6" fill="#F43F5E" />
              <circle cx="465" cy="34" r="6" fill="#10B981" />
              <circle cx="548" cy="118" r="5" fill="#F59E0B" />
              <text x="52" y="18" fill="#64D6A1" fontSize="11" fontWeight="bold">{en ? 'High Start' : 'Awal Tinggi'}</text>
              <text x="235" y="92" fill="#FDA4AF" fontSize="11" fontWeight="bold">{en ? 'Mid Dip' : 'Anjlok di Tengah'}</text>
              <text x="418" y="18" fill="#64D6A1" fontSize="11" fontWeight="bold">{en ? 'High End' : 'Akhir Tinggi'}</text>
              <text x="506" y="142" fill="#FFC15C" fontSize="10" fontWeight="bold">Window Cliff</text>
            </svg>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-semibold">
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-[#13734D] dark:text-[#64D6A1]">
              {spec.startLabel}
            </div>
            <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300">
              {spec.midLabel}
            </div>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-[#13734D] dark:text-[#64D6A1]">
              {spec.endLabel}
            </div>
          </div>
          <p className="text-[11px] text-[#8A4B00] dark:text-[#FFC15C] font-medium">{spec.cliffNote}</p>
        </div>
      )}

      {spec.kind === 'quadrant' && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono font-bold text-[#A94F00] dark:text-[#FFC15C]">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true">↑</span>
              <span>{spec.yAxis}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#475569] dark:text-[#C0CAD8]">
              <span>{spec.xAxis}</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
          <div className="relative pl-3 pb-3 border-l-2 border-b-2 border-[#94A3B8]/60 dark:border-[#475569] rounded-bl-lg">
            {/* Crosshair lines on tablet/desktop */}
            <div className="hidden sm:block absolute inset-y-0 left-1/2 w-px border-l border-dashed border-[#CBD5E1] dark:border-[#344154] pointer-events-none" aria-hidden="true" />
            <div className="hidden sm:block absolute inset-x-0 top-1/2 h-px border-t border-dashed border-[#CBD5E1] dark:border-[#344154] pointer-events-none" aria-hidden="true" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
              {spec.cells.map((cell, idx) => renderNodeCard(cell, idx, false))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
