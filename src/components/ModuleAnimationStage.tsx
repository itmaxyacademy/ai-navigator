import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { AnimTone, ModuleAnimationScene } from '../data/moduleAnimationScenes';
import { useContentLocale } from '../i18n/contentRegistry';

interface ModuleAnimationStageProps {
  scene: ModuleAnimationScene;
  activeStep: number;
  onSelectStep: (stepIndex: number) => void;
}

const TONE_MAP: Record<
  AnimTone,
  {
    border: string;
    text: string;
    softBg: string;
    solidBg: string;
    solidText: string;
    bar: string;
    ring: string;
  }
> = {
  amber: {
    border: 'border-[#FFB034]',
    text: 'text-[#FFC15C]',
    softBg: 'bg-[#422E10]/70',
    solidBg: 'bg-[#FFB034]',
    solidText: 'text-[#17212F]',
    bar: 'bg-[#FFB034]',
    ring: 'ring-[#FFB034]/25',
  },
  sky: {
    border: 'border-[#38BDF8]',
    text: 'text-[#38BDF8]',
    softBg: 'bg-[#123147]/70',
    solidBg: 'bg-[#38BDF8]',
    solidText: 'text-[#0F172A]',
    bar: 'bg-[#38BDF8]',
    ring: 'ring-[#38BDF8]/25',
  },
  emerald: {
    border: 'border-[#10B981]',
    text: 'text-[#64D6A1]',
    softBg: 'bg-[#0C362A]/75',
    solidBg: 'bg-[#10B981]',
    solidText: 'text-[#052E22]',
    bar: 'bg-[#10B981]',
    ring: 'ring-[#10B981]/25',
  },
  rose: {
    border: 'border-[#F43F5E]',
    text: 'text-[#FB7185]',
    softBg: 'bg-[#441622]/75',
    solidBg: 'bg-[#F43F5E]',
    solidText: 'text-white',
    bar: 'bg-[#F43F5E]',
    ring: 'ring-[#F43F5E]/25',
  },
  violet: {
    border: 'border-[#A78BFA]',
    text: 'text-[#A78BFA]',
    softBg: 'bg-[#2D244A]/75',
    solidBg: 'bg-[#A78BFA]',
    solidText: 'text-[#1E1B4B]',
    bar: 'bg-[#A78BFA]',
    ring: 'ring-[#A78BFA]/25',
  },
};

const SvgArrow: React.FC<{ active?: boolean; className?: string }> = ({ active = false, className = '' }) => (
  <svg
    viewBox="0 0 36 16"
    fill="none"
    aria-hidden="true"
    className={`w-7 h-4 shrink-0 transition-opacity duration-300 ${className}`}
  >
    <line
      x1="2"
      y1="8"
      x2="26"
      y2="8"
      stroke={active ? '#FFB034' : '#475569'}
      strokeWidth={active ? 2.5 : 1.75}
      strokeLinecap="round"
      strokeDasharray={active ? '5 3' : undefined}
    >
      {active && (
        <animate attributeName="stroke-dashoffset" from="16" to="0" dur="0.9s" repeatCount="indefinite" />
      )}
    </line>
    <polygon points="34,8 25,3 25,13" fill={active ? '#FFB034' : '#475569'} />
  </svg>
);

const SvgDownArrow: React.FC<{ active?: boolean }> = ({ active = false }) => (
  <svg viewBox="0 0 16 24" fill="none" aria-hidden="true" className="w-4 h-5 mx-auto shrink-0">
    <line
      x1="8"
      y1="2"
      x2="8"
      y2="16"
      stroke={active ? '#FFB034' : '#475569'}
      strokeWidth={active ? 2.5 : 1.75}
      strokeLinecap="round"
      strokeDasharray={active ? '4 3' : undefined}
    >
      {active && (
        <animate attributeName="stroke-dashoffset" from="14" to="0" dur="0.9s" repeatCount="indefinite" />
      )}
    </line>
    <polygon points="8,22 3,14 13,14" fill={active ? '#FFB034' : '#475569'} />
  </svg>
);

export const ModuleAnimationStage: React.FC<ModuleAnimationStageProps> = ({
  scene,
  activeStep,
  onSelectStep,
}) => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const step = activeStep % scene.stepCount;
  const progressPct = Math.round(((step + 1) / scene.stepCount) * 100);

  return (
    <div className="rounded-xl border border-[#344154] bg-[#111722] text-[#F1F5F9] p-3 sm:p-4 lg:p-5 space-y-3.5 select-none">
      {/* Top Editorial Header Strip */}
      <div className="rounded-xl bg-[#1A2230] border border-[#344154] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <span className="px-2.5 py-1 rounded-md bg-[#FFB034] text-[#17212F] text-[11px] font-extrabold tracking-wide shrink-0">
            {en ? 'MODULE' : 'MODUL'} {String(scene.moduleId).padStart(2, '0')}
          </span>
          <div className="min-w-0">
            <div className="text-xs sm:text-sm font-bold text-[#F1F5F9] truncate">{scene.title}</div>
            <div className="text-[11px] text-[#94A3B8] truncate">{scene.subtitle}</div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <div className="flex items-center gap-1" role="tablist" aria-label={en ? 'Animation steps' : 'Tahap animasi'}>
            {Array.from({ length: scene.stepCount }, (_, idx) => {
              const isCurrent = idx === step;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={en ? `Step ${idx + 1}` : `Tahap ${idx + 1}`}
                  onClick={() => onSelectStep(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    isCurrent ? 'w-5 bg-[#FFB034]' : 'w-2 bg-[#344154] hover:bg-[#64748B]'
                  }`}
                />
              );
            })}
          </div>
          <div className="w-16 h-1.5 rounded-full bg-[#222D3D] overflow-hidden hidden sm:block">
            <div
              className="h-full rounded-full bg-[#FFB034] transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Scene Body */}
      <div className="min-h-[260px] flex flex-col justify-center">
        {renderSceneBody(scene, step, onSelectStep, en)}
      </div>

      {/* Bottom Takeaway Strip */}
      <div className="rounded-lg bg-[#1A2230] border border-[#344154] px-3.5 py-2 flex items-center gap-2 text-[11px] sm:text-xs text-[#C0CAD8]">
        <Sparkles className="w-3.5 h-3.5 text-[#FFB034] shrink-0" />
        <span className="leading-snug">{scene.footer}</span>
      </div>
    </div>
  );
};

function renderSceneBody(
  scene: ModuleAnimationScene,
  step: number,
  onSelectStep: (idx: number) => void,
  en: boolean
) {
  switch (scene.kind) {
    case 'timeline-compare':
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {scene.stages.map((st, idx) => {
              const isActive = idx === step;
              const isPast = idx < step;
              return (
                <div key={st.period} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectStep(idx)}
                    className={`flex-1 text-left rounded-xl p-3 border transition-all duration-300 cursor-pointer space-y-2 ${
                      isActive
                        ? 'bg-[#222D3D] border-[#FFB034] ring-2 ring-[#FFB034]/20 scale-[1.01]'
                        : isPast
                        ? 'bg-[#1A2230] border-[#10B981]/80'
                        : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                    }`}
                  >
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        isActive ? 'bg-[#FFB034] text-[#17212F]' : 'bg-[#222D3D] text-[#FFC15C]'
                      }`}
                    >
                      {st.period}
                    </span>
                    <div className="text-xs sm:text-sm font-bold text-[#F1F5F9]">{st.heading}</div>
                    <p className="text-[11px] text-[#C0CAD8] leading-snug">{st.desc}</p>
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold ${
                        isActive ? 'bg-[#0C362A] text-[#64D6A1]' : 'bg-[#111722] text-[#94A3B8]'
                      }`}
                    >
                      {st.tag}
                    </span>
                  </button>
                  {idx < 3 && <SvgArrow active={idx < step} className="hidden lg:block" />}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {[
              { panel: scene.leftPanel, active: step < 2, stepIdx: 1 },
              { panel: scene.rightPanel, active: step >= 2, stepIdx: 3 },
            ].map(({ panel, active, stepIdx }) => {
              const tone = TONE_MAP[panel.tone];
              return (
                <button
                  key={panel.title}
                  type="button"
                  onClick={() => onSelectStep(stepIdx)}
                  className={`text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer space-y-1.5 bg-[#1A2230] ${
                    active ? `${tone.border} ring-1 ${tone.ring}` : 'border-[#344154]'
                  }`}
                >
                  <div className={`text-xs sm:text-sm font-bold ${tone.text}`}>{panel.title}</div>
                  {panel.lines.map((ln) => (
                    <div key={ln} className="text-[11px] text-[#C0CAD8] leading-snug">
                      {ln}
                    </div>
                  ))}
                  <div className="text-[10px] font-mono text-[#94A3B8] pt-0.5">{panel.output}</div>
                </button>
              );
            })}
          </div>
        </div>
      );

    case 'token-temperature': {
      const activeTemp = scene.temps[step] || scene.temps[0];
      const tempTone = TONE_MAP[activeTemp.tone];
      const visibleTokens = Math.min(scene.tokens.length, step + 3);
      return (
        <div className="space-y-3">
          <div className="rounded-xl bg-[#1A2230] border border-[#344154] p-3 space-y-2">
            <div className="text-xs font-bold text-[#FFC15C]">
              {en ? '1. Sentence Token Pieces' : '1. Potongan Kata Kalimat'}
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {scene.tokens.map((tk, idx) => {
                const tStyle = TONE_MAP[tk.tone];
                const shown = idx < visibleTokens;
                return (
                  <span
                    key={tk.text}
                    className={`px-2.5 py-1 rounded-md border text-xs font-mono font-bold transition-all duration-300 ${
                      shown
                        ? `${tStyle.softBg} border-[#344154] ${tStyle.text} opacity-100 scale-100`
                        : 'bg-[#111722] border-[#222D3D] text-[#475569] opacity-40 scale-95'
                    }`}
                  >
                    {tk.text}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
            <div className="lg:col-span-7 rounded-xl bg-[#1A2230] border border-[#344154] p-3.5 space-y-2.5">
              <div>
                <div className="text-xs sm:text-sm font-bold text-[#F1F5F9]">
                  {en ? '2. Next Token Probabilities' : '2. Peluang Pilihan Kata Berikutnya'}
                </div>
                <div className="text-[11px] font-mono text-[#C0CAD8]">{scene.promptText}</div>
              </div>
              <div className="space-y-2">
                {scene.candidates.map((cand) => {
                  const pct = cand.pctByStep[step] ?? cand.pctByStep[0];
                  const cTone = TONE_MAP[cand.tone];
                  return (
                    <div key={cand.word} className="flex items-center gap-2.5 text-xs">
                      <span className="w-16 font-mono font-bold text-[#F1F5F9] shrink-0">
                        {cand.word}
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-[#222D3D] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${cTone.bar} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-9 text-right font-mono font-bold text-[#C0CAD8] tabular-nums">
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className={`lg:col-span-5 rounded-xl bg-[#1A2230] border ${tempTone.border} p-3.5 flex flex-col justify-between space-y-2.5 transition-colors duration-300`}
            >
              <div className="space-y-1">
                <div className="text-xs sm:text-sm font-bold text-[#F1F5F9]">
                  {en ? '3. Boldness Setting (Temperature)' : '3. Pengaturan Keberanian (Temperature)'}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className={`text-xl font-mono font-extrabold ${tempTone.text} tabular-nums`}>
                    {activeTemp.value}
                  </span>
                  <span className="text-xs font-semibold text-[#C0CAD8]">({activeTemp.label})</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="relative h-3 rounded-full bg-[#222D3D]">
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#FFB034] border-2 border-[#F1F5F9] shadow transition-all duration-500"
                    style={{ left: `${activeTemp.thumbPercent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-[#94A3B8]">
                  <span className="text-[#38BDF8]">{en ? '0.1 (Focused)' : '0.1 (Fokus)'}</span>
                  <span className="text-[#FFC15C]">{en ? '0.9 (Creative)' : '0.9 (Kreatif)'}</span>
                </div>
              </div>

              <div className="flex gap-1.5">
                {scene.temps.map((tp, idx) => (
                  <button
                    key={tp.value}
                    type="button"
                    onClick={() => onSelectStep(idx)}
                    className={`flex-1 py-1 rounded-md text-[10px] font-mono font-bold border cursor-pointer transition-colors ${
                      idx === step
                        ? 'bg-[#FFB034] border-[#FFB034] text-[#17212F]'
                        : 'bg-[#222D3D] border-[#344154] text-[#C0CAD8] hover:border-[#64748B]'
                    }`}
                  >
                    {tp.value}
                  </button>
                ))}
              </div>

              <p className="text-[11px] text-[#C0CAD8] leading-snug">{activeTemp.desc}</p>
            </div>
          </div>
        </div>
      );
    }

    case 'quad-checklist':
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {scene.cards.map((card, idx) => {
              const isActive = idx === step;
              const tone = TONE_MAP[card.tone];
              return (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => onSelectStep(idx)}
                  className={`text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-2 ${
                    isActive
                      ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                      : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-5 rounded-full ${tone.solidBg}`} />
                      <span className="text-xs sm:text-sm font-bold text-[#F1F5F9]">
                        {card.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#C0CAD8] leading-snug">{card.desc}</p>
                  </div>
                  <span className={`text-[10px] font-semibold ${isActive ? tone.text : 'text-[#94A3B8]'}`}>
                    {isActive ? card.activeFoot : card.idleFoot}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 rounded-xl bg-[#1A2230] border border-[#10B981] p-3.5 flex flex-col justify-between gap-2.5">
            <div className="text-xs sm:text-sm font-bold text-[#64D6A1] text-center">
              {scene.panelTitle}
            </div>
            <div className="space-y-2">
              {scene.steps.map((st, idx) => {
                const isActive = idx === step;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => onSelectStep(idx)}
                    className={`w-full text-left px-3 py-2 rounded-lg border text-[11px] font-semibold flex items-center gap-2 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#0C362A] border-[#10B981] text-[#F1F5F9]'
                        : 'bg-[#222D3D] border-[#344154] text-[#C0CAD8]'
                    }`}
                  >
                    <Check className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#64D6A1]' : 'text-[#64748B]'}`} />
                    <span>{st}</span>
                  </button>
                );
              })}
            </div>
            <div className="text-center text-[11px] font-bold text-[#FFC15C]">
              {scene.panelFooter}
            </div>
          </div>
        </div>
      );

    case 'three-column-flow': {
      const leftTone = TONE_MAP[scene.leftTone];
      const centerTone = TONE_MAP[scene.centerTone];
      const rightTone = TONE_MAP[scene.rightTone];
      const isLeftActive = scene.variant === 'compliance' ? step === 0 : true;
      const isCenterActive = step === 1;
      const isRightActive = scene.variant === 'compliance' ? step === 2 : true;

      return (
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectStep(0)}
            className={`flex-1 text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer space-y-2.5 bg-[#1A2230] ${
              isLeftActive ? leftTone.border : 'border-[#344154]'
            }`}
          >
            <div className={`text-xs sm:text-sm font-bold ${isLeftActive ? leftTone.text : 'text-[#F1F5F9]'}`}>
              {scene.leftTitle}
            </div>
            <div className="space-y-1.5">
              {scene.leftRows.map((row) => {
                const rTone = row.tone ? TONE_MAP[row.tone].text : 'text-[#F1F5F9]';
                return (
                  <div
                    key={row.text}
                    className={`px-2.5 py-2 rounded-lg bg-[#222D3D] text-[11px] ${
                      scene.variant === 'compliance' ? 'font-mono' : 'font-semibold text-center'
                    } ${rTone}`}
                  >
                    {row.text}
                  </div>
                );
              })}
            </div>
          </button>

          <div className="flex justify-center">
            <SvgArrow active={step >= 1 || scene.variant === 'mcp'} className="hidden lg:block" />
            <div className="lg:hidden">
              <SvgDownArrow active={step >= 1 || scene.variant === 'mcp'} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectStep(1)}
            className={`flex-1 text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer space-y-2.5 ${
              isCenterActive ? `bg-[#222D3D] ${centerTone.border}` : 'bg-[#1A2230] border-[#344154]'
            }`}
          >
            <div className={`text-xs sm:text-sm font-bold text-center ${centerTone.text}`}>
              {scene.centerTitle}
            </div>
            <div className="space-y-2">
              {scene.centerRows.map((row, idx) => {
                const rowTone = row.tone ? TONE_MAP[row.tone] : centerTone;
                const rowHl = scene.variant === 'mcp' ? idx === step : isCenterActive;
                return (
                  <div
                    key={row.title}
                    className={`px-3 py-2 rounded-lg border transition-colors ${
                      rowHl ? `${rowTone.border} bg-[#111722]` : 'border-[#344154] bg-[#1A2230]'
                    }`}
                  >
                    <div className={`text-[11px] font-bold ${rowTone.text}`}>{row.title}</div>
                    <div className="text-[10px] text-[#C0CAD8]">{row.desc}</div>
                  </div>
                );
              })}
            </div>
          </button>

          <div className="flex justify-center">
            <SvgArrow active={scene.variant === 'compliance' ? step === 2 : step >= 1} className="hidden lg:block" />
            <div className="lg:hidden">
              <SvgDownArrow active={scene.variant === 'compliance' ? step === 2 : step >= 1} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectStep(2)}
            className={`flex-1 text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer space-y-2.5 bg-[#1A2230] ${
              isRightActive ? rightTone.border : 'border-[#344154]'
            }`}
          >
            <div className={`text-xs sm:text-sm font-bold ${isRightActive ? rightTone.text : 'text-[#F1F5F9]'}`}>
              {scene.rightTitle}
            </div>
            <div className="space-y-1.5">
              {scene.rightRows.map((row) => {
                const rTone = row.tone ? TONE_MAP[row.tone].text : 'text-[#F1F5F9]';
                const rowBg =
                  scene.variant === 'compliance' && step === 2 ? 'bg-[#0C362A]' : 'bg-[#222D3D]';
                return (
                  <div
                    key={row.text}
                    className={`px-2.5 py-2 rounded-lg ${rowBg} text-[11px] ${
                      scene.variant === 'compliance' ? 'font-mono' : 'font-semibold text-center'
                    } ${rTone}`}
                  >
                    {row.text}
                  </div>
                );
              })}
            </div>
          </button>
        </div>
      );
    }

    case 'pillars-matrix':
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-6 space-y-2">
            {scene.pillars.map((pl, idx) => {
              const tone = TONE_MAP[pl.tone];
              const isAct = idx === step;
              return (
                <button
                  key={pl.title}
                  type="button"
                  onClick={() => onSelectStep(idx)}
                  className={`w-full text-left rounded-xl p-3 border flex items-center gap-3 transition-all duration-300 cursor-pointer ${
                    isAct
                      ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                      : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                  }`}
                >
                  <span className={`w-1.5 h-8 rounded-full shrink-0 ${tone.solidBg}`} />
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-[#F1F5F9]">{pl.title}</div>
                    <div className="text-[11px] text-[#C0CAD8] leading-snug">{pl.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-xl bg-[#1A2230] border border-[#344154] p-3.5 space-y-2.5 flex flex-col justify-between">
            <div className="text-xs sm:text-sm font-bold text-[#FFC15C] text-center">
              {scene.matrixTitle}
            </div>
            <div className="grid grid-cols-2 gap-2 flex-1">
              {scene.quadrants.map((q, idx) => {
                const tone = TONE_MAP[q.tone];
                const isAct = idx === step;
                return (
                  <button
                    key={q.title}
                    type="button"
                    onClick={() => onSelectStep(idx)}
                    className={`rounded-xl p-3 border text-center flex flex-col items-center justify-center gap-1 transition-all duration-300 cursor-pointer ${
                      isAct
                        ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                        : 'bg-[#111722] border-[#344154]'
                    }`}
                  >
                    <div className={`text-[11px] font-bold ${tone.text}`}>{q.title}</div>
                    <div className="text-[10px] text-[#C0CAD8] leading-snug">{q.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );

    case 'before-after-meter': {
      const score = scene.scores[step] ?? 95;
      const isHigh = score >= 90;
      return (
        <div className="space-y-3">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectStep(0)}
              className={`lg:w-[34%] text-left rounded-xl p-3.5 border bg-[#1A2230] space-y-2.5 cursor-pointer transition-all ${
                step === 0 ? 'border-[#F43F5E]' : 'border-[#344154]'
              }`}
            >
              <div className="text-xs sm:text-sm font-bold text-[#FB7185]">{scene.beforeTitle}</div>
              <div className="p-2.5 rounded-lg bg-[#222D3D] font-mono text-xs text-[#C0CAD8]">
                {scene.beforePrompt}
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-[#F1F5F9]">{en ? 'Impact:' : 'Akibat:'}</div>
                {scene.beforeIssues.map((iss) => (
                  <div key={iss} className="text-[11px] text-[#94A3B8]">
                    - {iss}
                  </div>
                ))}
              </div>
            </button>

            <div className="flex justify-center">
              <SvgArrow active={step >= 1} className="hidden lg:block" />
              <div className="lg:hidden">
                <SvgDownArrow active={step >= 1} />
              </div>
            </div>

            <div
              className={`flex-1 rounded-xl p-3.5 border bg-[#1A2230] space-y-2 transition-colors ${
                step >= 2 ? 'border-[#10B981]' : 'border-[#FFB034]'
              }`}
            >
              <div className="text-xs sm:text-sm font-bold text-[#64D6A1]">{scene.afterTitle}</div>
              <div className="space-y-1.5">
                {scene.layers.map((ly, idx) => {
                  const on = idx <= step;
                  return (
                    <button
                      key={ly.title}
                      type="button"
                      onClick={() => onSelectStep(idx)}
                      className={`w-full text-left px-3 py-2 rounded-lg border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 transition-all cursor-pointer ${
                        on
                          ? 'bg-[#0C362A]/80 border-[#10B981] text-[#F1F5F9]'
                          : 'bg-[#222D3D] border-[#344154] text-[#94A3B8]'
                      }`}
                    >
                      <span className="text-[11px] font-bold flex items-center gap-1.5">
                        <span className="font-mono">{on ? '[+]' : '[ ]'}</span>
                        <span>{ly.title}</span>
                      </span>
                      <span className="text-[10px] text-[#C0CAD8]">{ly.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-[#1A2230] border border-[#344154] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-2.5">
            <span className={`text-xs font-bold shrink-0 ${isHigh ? 'text-[#64D6A1]' : 'text-[#FFC15C]'}`}>
              {en ? `Measured Output Accuracy: ${score}%` : `Ketepatan Output Terukur: ${score}%`}
            </span>
            <div className="flex-1 h-2.5 rounded-full bg-[#222D3D] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isHigh ? 'bg-[#10B981]' : 'bg-[#FFB034]'
                }`}
                style={{ width: `${score}%` }}
              />
            </div>
          </div>
        </div>
      );
    }

    case 'rctfa-compiler':
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-6 space-y-1.5">
            {scene.blocks.map((b, idx) => {
              const tone = TONE_MAP[b.tone];
              const isAct = idx === step;
              const isDone = idx <= step;
              return (
                <button
                  key={b.letter}
                  type="button"
                  onClick={() => onSelectStep(idx)}
                  className={`w-full text-left rounded-xl p-2.5 border flex items-center gap-3 transition-all duration-300 cursor-pointer ${
                    isAct
                      ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                      : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-extrabold shrink-0 ${
                      isDone ? `${tone.solidBg} ${tone.solidText}` : `bg-[#111722] ${tone.text}`
                    }`}
                  >
                    {b.letter}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#F1F5F9]">{b.name}</div>
                    <div className="text-[11px] text-[#C0CAD8] truncate">{b.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-xl bg-[#1A2230] border border-[#FFB034] p-3.5 space-y-2.5">
            <div className="text-xs sm:text-sm font-bold text-[#FFC15C]">{scene.blueprintTitle}</div>
            <div className="space-y-1.5">
              {scene.sample.map((s, idx) => {
                const block = scene.blocks[idx];
                const tone = TONE_MAP[block.tone];
                const on = idx <= step;
                const isAct = idx === step;
                return (
                  <button
                    key={s.tag}
                    type="button"
                    onClick={() => onSelectStep(idx)}
                    className={`w-full text-left px-2.5 py-2 rounded-lg border flex flex-wrap items-center gap-2 text-[11px] transition-all cursor-pointer ${
                      on ? 'bg-[#222D3D]' : 'bg-[#111722]'
                    } ${isAct ? tone.border : 'border-[#344154]'}`}
                  >
                    <span className={`font-mono font-bold shrink-0 ${on ? tone.text : 'text-[#64748B]'}`}>
                      {s.tag}
                    </span>
                    <span className={on ? 'text-[#F1F5F9]' : 'text-[#64748B]'}>{s.line}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );

    case 'mapping-rows':
      return (
        <div className="space-y-2">
          {scene.rows.map((row, idx) => {
            const hl = idx === step;
            return (
              <button
                key={row.left}
                type="button"
                onClick={() => onSelectStep(idx)}
                className="w-full text-left flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 cursor-pointer group"
              >
                <div
                  className={`sm:w-[28%] px-3 py-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                    hl
                      ? 'bg-[#222D3D] border-[#FFB034] text-[#FFC15C]'
                      : 'bg-[#1A2230] border-[#344154] text-[#F1F5F9] group-hover:border-[#64748B]'
                  }`}
                >
                  {row.left}
                </div>
                <SvgArrow active={hl} className="hidden sm:block" />
                <div
                  className={`sm:w-[28%] px-3 py-2.5 rounded-xl border text-xs font-bold text-center transition-all ${
                    hl
                      ? 'bg-[#222D3D] border-[#38BDF8] text-[#38BDF8]'
                      : 'bg-[#1A2230] border-[#344154] text-[#F1F5F9]'
                  }`}
                >
                  {row.middle}
                </div>
                <SvgArrow active={hl} className="hidden sm:block" />
                <div
                  className={`flex-1 px-3 py-2.5 rounded-xl border text-[11px] transition-all ${
                    hl
                      ? 'bg-[#0C362A]/80 border-[#10B981] text-[#F1F5F9] font-semibold'
                      : 'bg-[#1A2230] border-[#344154] text-[#C0CAD8]'
                  }`}
                >
                  {row.right}
                </div>
              </button>
            );
          })}
        </div>
      );

    case 'env-grid':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {scene.boxes.map((box, idx) => {
            const tone = TONE_MAP[box.tone];
            const hl = idx === step;
            return (
              <button
                key={box.title}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer space-y-2 ${
                  hl
                    ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                    : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                }`}
              >
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold ${
                    hl ? `${tone.solidBg} ${tone.solidText}` : `bg-[#111722] ${tone.text}`
                  }`}
                >
                  {box.tag}
                </span>
                <div className="text-xs sm:text-sm font-bold text-[#F1F5F9]">{box.title}</div>
                <p className="text-[11px] text-[#C0CAD8] leading-snug">{box.desc}</p>
              </button>
            );
          })}
        </div>
      );

    case 'notebook-pipeline':
      return (
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectStep(0)}
            className={`flex-1 text-left rounded-xl p-3.5 border bg-[#1A2230] space-y-2 cursor-pointer transition-all ${
              step === 0 ? 'border-[#10B981]' : 'border-[#344154]'
            }`}
          >
            <div className="text-xs sm:text-sm font-bold text-[#64D6A1]">{scene.sourcesTitle}</div>
            <div className="space-y-1.5">
              {scene.sources.map((src) => (
                <div key={src} className="px-2.5 py-2 rounded-lg bg-[#222D3D] text-[11px] font-semibold text-[#F1F5F9]">
                  [x] {src}
                </div>
              ))}
            </div>
          </button>

          <div className="flex justify-center">
            <SvgArrow active={step >= 1} className="hidden lg:block" />
            <div className="lg:hidden">
              <SvgDownArrow active={step >= 1} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectStep(1)}
            className={`flex-1 text-left rounded-xl p-3.5 border space-y-2.5 cursor-pointer transition-all ${
              step === 1 ? 'bg-[#222D3D] border-[#FFB034]' : 'bg-[#1A2230] border-[#344154]'
            }`}
          >
            <div className="text-center">
              <div className="text-xs sm:text-sm font-bold text-[#FFC15C]">{scene.engineTitle}</div>
              <div className="text-[11px] text-[#C0CAD8]">{scene.engineSubtitle}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#111722] border border-[#344154] text-center space-y-0.5">
              <div className="text-xs font-bold text-[#F1F5F9]">{scene.citationBox.title}</div>
              <div className="text-[10px] text-[#64D6A1]">{scene.citationBox.desc}</div>
            </div>
            <div className="p-2.5 rounded-xl bg-[#441622]/75 border border-[#F43F5E] text-center space-y-0.5">
              <div className="text-xs font-bold text-[#FB7185]">{scene.guardBox.title}</div>
              <div className="text-[10px] text-[#C0CAD8]">{scene.guardBox.desc}</div>
            </div>
          </button>

          <div className="flex justify-center">
            <SvgArrow active={step >= 2} className="hidden lg:block" />
            <div className="lg:hidden">
              <SvgDownArrow active={step >= 2} />
            </div>
          </div>

          <div
            className={`flex-1 rounded-xl p-3.5 border bg-[#1A2230] space-y-2 transition-colors ${
              step >= 2 ? 'border-[#38BDF8]' : 'border-[#344154]'
            }`}
          >
            <div className="text-xs sm:text-sm font-bold text-[#38BDF8]">{scene.studioTitle}</div>
            <div className="space-y-1.5">
              {scene.studioOutputs.map((out, idx) => {
                const hl =
                  step >= 2 && (idx === (step - 2) * 2 || idx === (step - 2) * 2 + 1);
                return (
                  <button
                    key={out.name}
                    type="button"
                    onClick={() => onSelectStep(idx < 2 ? 2 : 3)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                      hl ? 'bg-[#123147] border-[#38BDF8]' : 'bg-[#222D3D] border-[#344154]'
                    }`}
                  >
                    <div className="text-[11px] font-bold text-[#F1F5F9]">{out.name}</div>
                    <div className="text-[10px] text-[#C0CAD8]">{out.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );

    case 'flow-json':
      return (
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {scene.steps.map((st, idx) => {
              const tone = TONE_MAP[st.tone];
              const hl = idx === step;
              return (
                <div key={st.title} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectStep(idx)}
                    className={`flex-1 text-left rounded-xl p-3 border transition-all duration-300 cursor-pointer space-y-2 ${
                      hl
                        ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                        : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                    }`}
                  >
                    <span
                      className={`block text-center px-2 py-1 rounded-md text-[11px] font-bold ${
                        hl ? `${tone.solidBg} ${tone.solidText}` : `bg-[#111722] ${tone.text}`
                      }`}
                    >
                      {st.title}
                    </span>
                    <p className="text-[11px] text-[#F1F5F9] leading-snug">{st.desc}</p>
                    <div className={`text-[10px] font-semibold ${tone.text}`}>{st.tag}</div>
                  </button>
                  {idx < 3 && <SvgArrow active={idx < step} className="hidden lg:block" />}
                </div>
              );
            })}
          </div>

          <div className="rounded-xl bg-[#1A2230] border border-[#344154] p-3.5 space-y-1.5">
            <div className="text-xs font-bold text-[#FFC15C]">{scene.jsonTitle}</div>
            <pre className="text-[11px] font-mono text-[#64D6A1] overflow-x-auto leading-relaxed">
              {scene.jsonLines.join('\n')}
            </pre>
          </div>
        </div>
      );

    case 'progressive-tiers':
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
          <div className="lg:col-span-7 space-y-2">
            {scene.tiers.map((tr, idx) => {
              const tone = TONE_MAP[tr.tone];
              const hl = idx === step;
              return (
                <button
                  key={tr.title}
                  type="button"
                  onClick={() => onSelectStep(idx)}
                  className={`w-full text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer space-y-1 ${
                    hl
                      ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                      : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                  }`}
                >
                  <div className={`text-xs sm:text-sm font-bold ${hl ? tone.text : 'text-[#F1F5F9]'}`}>
                    {tr.title}
                  </div>
                  <div className="text-[11px] text-[#C0CAD8] leading-snug">{tr.desc}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 rounded-xl bg-[#1A2230] border border-[#344154] p-3.5 space-y-2">
            <div className="text-xs sm:text-sm font-bold text-[#FFC15C]">{scene.codeTitle}</div>
            <div className="font-mono text-[11px] space-y-1">
              {scene.codeLines.map((cl, idx) => {
                const isActive = cl.tier === step;
                const tone = TONE_MAP[cl.tone];
                return (
                  <button
                    key={`${cl.text}-${idx}`}
                    type="button"
                    onClick={() => onSelectStep(cl.tier)}
                    className={`w-full text-left block px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                      isActive ? `${tone.text} font-bold bg-[#222D3D]` : 'text-[#64748B]'
                    }`}
                  >
                    {isActive ? `> ${cl.text}` : `  ${cl.text}`}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      );

    case 'composite-plugin':
      return (
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
          <div className="lg:w-[44%] space-y-2">
            {scene.parts.map((part, idx) => {
              const tone = TONE_MAP[part.tone];
              const hl = step === idx || step === 3;
              return (
                <div key={part.title} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectStep(idx)}
                    className={`flex-1 text-left rounded-xl p-3 border transition-all cursor-pointer ${
                      hl
                        ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                        : 'bg-[#1A2230] border-[#344154]'
                    }`}
                  >
                    <div className={`text-xs sm:text-sm font-bold ${tone.text}`}>{part.title}</div>
                    <div className="text-[11px] text-[#C0CAD8]">{part.desc}</div>
                  </button>
                  <SvgArrow active={hl} className="hidden lg:block" />
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onSelectStep(3)}
            className={`flex-1 text-left rounded-2xl p-4 border-2 transition-all cursor-pointer space-y-2.5 ${
              step === 3 ? 'bg-[#222D3D] border-[#10B981]' : 'bg-[#1A2230] border-[#FFB034]'
            }`}
          >
            <div className="text-xs sm:text-sm font-bold text-[#FFC15C] text-center">
              {scene.bundleTitle}
            </div>
            <div className="space-y-1.5">
              {scene.auditItems.map((item) => (
                <div
                  key={item}
                  className={`px-3 py-2 rounded-lg border text-[11px] font-semibold flex items-center gap-2 transition-colors ${
                    step === 3
                      ? 'bg-[#0C362A]/85 border-[#10B981] text-[#F1F5F9]'
                      : 'bg-[#111722] border-[#344154] text-[#C0CAD8]'
                  }`}
                >
                  <Check className={`w-3.5 h-3.5 shrink-0 ${step === 3 ? 'text-[#64D6A1]' : 'text-[#64748B]'}`} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </button>
        </div>
      );

    case 'landscape-hub':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
          {scene.nodes.map((node, idx) => {
            const tone = TONE_MAP[node.tone];
            const hl = idx === step;
            const spanClass =
              idx < 3 ? 'lg:col-span-2' : idx === 3 ? 'lg:col-span-3' : 'lg:col-span-3 sm:col-span-2';
            return (
              <button
                key={node.title}
                type="button"
                onClick={() => onSelectStep(idx)}
                className={`${spanClass} text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-2 ${
                  hl
                    ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                    : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-4 rounded-sm shrink-0 ${tone.solidBg}`} />
                    <span className="text-xs sm:text-sm font-bold text-[#F1F5F9]">{node.title}</span>
                  </div>
                  <p className="text-[11px] text-[#C0CAD8] leading-snug">{node.desc}</p>
                </div>
                <span className={`text-[10px] font-semibold ${hl ? tone.text : 'text-[#94A3B8]'}`}>
                  {hl
                    ? (en ? 'Recommended for specific needs' : 'Direkomendasikan sesuai kebutuhan spesifik')
                    : (en ? 'Future ecosystem alternative' : 'Alternatif ekosistem masa depan')}
                </span>
              </button>
            );
          })}
        </div>
      );

    case 'hitl-roadmap':
      return (
        <div className="space-y-3">
          <div className="rounded-xl bg-[#1A2230] border border-[#344154] p-3.5 space-y-2.5">
            <div className="text-xs sm:text-sm font-bold text-[#F1F5F9]">{scene.barTitle}</div>
            <div className="flex flex-col sm:flex-row gap-1.5">
              <div className="sm:w-[68%] px-3 py-2 rounded-lg bg-[#FFB034] text-[#17212F] text-[11px] sm:text-xs font-bold text-center">
                {scene.aiShareLabel}
              </div>
              <div className="flex-1 px-3 py-2 rounded-lg bg-[#10B981] text-[#052E22] text-[11px] sm:text-xs font-bold text-center">
                {scene.humanShareLabel}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
            {scene.phases.map((ph, idx) => {
              const tone = TONE_MAP[ph.tone];
              const hl = idx === step;
              return (
                <div key={ph.period} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onSelectStep(idx)}
                    className={`flex-1 h-full text-left rounded-xl p-3.5 border transition-all duration-300 cursor-pointer space-y-2 ${
                      hl
                        ? `bg-[#222D3D] ${tone.border} ring-1 ${tone.ring}`
                        : 'bg-[#1A2230] border-[#344154] hover:border-[#64748B]'
                    }`}
                  >
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-md text-[11px] font-bold ${
                        hl ? `${tone.solidBg} ${tone.solidText}` : `bg-[#111722] ${tone.text}`
                      }`}
                    >
                      {ph.period}
                    </span>
                    <div className="text-xs sm:text-sm font-bold text-[#F1F5F9]">{ph.title}</div>
                    <p className="text-[11px] text-[#C0CAD8] leading-snug">{ph.desc}</p>
                  </button>
                  {idx < 2 && <SvgArrow active={idx < step} className="hidden lg:block" />}
                </div>
              );
            })}
          </div>
        </div>
      );
  }
}
