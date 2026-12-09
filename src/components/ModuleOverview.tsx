import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Check, Layers, BookOpen, Cpu, ShieldCheck, FileText, Globe,
  Workflow, SearchCheck, Filter, UserCheck, Layout, Sidebar, LayoutGrid, Link, FolderPlus,
  Code2, Terminal, SlidersHorizontal, Mic, Video, Wand2, Store, Coins, FileCode, Target, Sliders
} from 'lucide-react';
import { CourseModule } from '../types';
import { MODULES_DATA } from '../data/modulesData';
import { MiniQuizCheckpoint } from './MiniQuizCheckpoint';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { FormattedOutput } from './FormattedOutput';
import { ConceptVisualWidget } from './ConceptVisualWidget';
import { LessonSectionDiagram } from './LessonSectionDiagram';
import { ModuleFlipCards } from './ModuleFlipCards';
import { isCaseStudyModule } from '../data/simulatorScenarios';
import { useTranslation } from '../i18n/translations';

const ADVANTAGE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  FileCode, Target, Layers, Cpu, Sliders, BookOpen, ShieldCheck, FileText,
  Globe, Workflow, SearchCheck, Filter, UserCheck, Layout, Sidebar, LayoutGrid,
  Link, FolderPlus, Code2, Terminal, SlidersHorizontal, Mic, Video, Wand2, Store, Coins,
};

interface ModuleOverviewProps {
  module: CourseModule;
  onAdvanceToReplica: () => void;
  canAdvance?: boolean;
  isModuleCompleted?: boolean;
  completedCheckpoints?: string[];
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
}

const RCTFA_EXAMPLES = [
  'Contoh Role: "Bertindaklah sebagai staf HR / konsultan operasional UMKM yang menyusun SOP harian..."',
  'Contoh Context: "Data teranonim [Staf-A..J] untuk kafe 4 staf atau tim mal dengan kebijakan kerja fleksibel terlampir..."',
  'Contoh Task & Format: "Susun shortlist & tabel checklist 4 kolom maksimal 10 baris sesuai template standar..."',
  'Contoh Action/Aim (serta Audience akhir): "Untuk diputuskan kepala shift Kamis sore / manajer HR dengan nada formal namun hangat."',
];

const RCTFA_EXAMPLES_EN = [
  'Role Example: "Act as an HR specialist / MSME operations consultant drafting a daily SOP..."',
  'Context Example: "Anonymized data [Staff-A..J] for a 4-person cafe or mall team with the attached flexible work policy..."',
  'Task & Format Example: "Create a shortlist & 4-column checklist table (max 10 rows) matching the standard template..."',
  'Action/Aim Example (plus target Audience): "To be decided by the shift lead on Thursday afternoon / HR manager in a formal yet warm tone."',
];

export const ModuleOverview: React.FC<ModuleOverviewProps> = ({
  module,
  onAdvanceToReplica,
  canAdvance = true,
  isModuleCompleted = false,
  completedCheckpoints,
  onCompleteCheckpoint,
}) => {
  const { language, t } = useTranslation();
  const overview = module.content.overview;
  const overviewQuestion = getSectionCheckpointQuestion(module, 'overview', language);
  const isRCTFA = module.id === 7;
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [showAllChapters, setShowAllChapters] = useState(false);
  const chapterPanelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setActiveChapterIdx(0);
    setShowAllChapters(false);
  }, [module.id]);

  const sections = overview.lessonSections || [];
  const safeChapterIdx = Math.min(activeChapterIdx, Math.max(0, sections.length - 1));

  const goToChapter = (nextIdx: number, shouldScroll = false) => {
    const clamped = Math.max(0, Math.min(sections.length - 1, nextIdx));
    setActiveChapterIdx(clamped);
    if (shouldScroll) {
      setTimeout(() => {
        chapterPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 20);
    }
  };

  return (
    <article className="space-y-10 text-[#17212F] dark:text-[#F1F5F9]">
      {/* Editorial Article Header */}
      <header className="space-y-4 pb-8 border-b border-[#D7DEE7] dark:border-[#344154]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
          <span className="font-mono px-2.5 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#A94F00] dark:text-[#FFC15C] font-bold tabular-nums">
            {language === 'en' ? `MODULE ${String(module.id).padStart(2, '0')} / ${MODULES_DATA.length}` : `MODUL ${String(module.id).padStart(2, '0')} / ${MODULES_DATA.length}`}
          </span>
          <span className="text-[#94A3B8]" aria-hidden="true">|</span>
          <span>{module.badge}</span>
          <span className="text-[#94A3B8]" aria-hidden="true">|</span>
          <span className="font-mono tabular-nums">{language === 'en' ? `~${module.estimatedMinutes} ${t('overview.minutesSuffix')}` : `~${module.estimatedMinutes} ${t('overview.minutesSuffix')}`}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17212F] dark:text-white leading-[1.15]">
          {module.title}
        </h1>

        <p className="font-reading text-base sm:text-[17px] font-semibold text-[#A94F00] dark:text-[#FFC15C] leading-snug pl-3.5 border-l-3 border-[#FFB034]">
          {overview.tagline}
        </p>

        <FormattedOutput
          text={overview.description}
          className="text-[15px] sm:text-base text-[#475569] dark:text-[#C0CAD8] leading-[1.7]"
        />

        <p className="text-xs sm:text-[13px] font-medium text-[#475569] dark:text-[#C0CAD8] bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] rounded-xl px-3.5 py-2.5">
          {language === 'en'
            ? `Flow of this module: observe the visual map below -> review Core Concepts (01) -> read the sequential Deep Dive (02) -> apply the Practical Summary (03) -> pass the Checkpoint (04) to unlock Practice.`
            : `Alur belajar modul ini: amati peta visual di bawah -> pahami Konsep Utama (01) -> telusuri Pendalaman berurutan (02) -> cek Ringkasan Praktis (03) -> selesaikan Uji Ingatan & Checkpoint (04) untuk membuka ruang praktik.`}
        </p>
      </header>

      {/* Contextual Pure-Code Animation & Interactive Visual Explorer */}
      <ConceptVisualWidget moduleId={module.id} />

      {/* Core Concepts: Structured Hierarchy Tree */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
              01
            </span>
            <h2 className="text-xl font-bold text-[#17212F] dark:text-white shrink-0">
              {t('overview.keyConcepts')}
            </h2>
            <div className="flex-1 h-px bg-[#D7DEE7] dark:bg-[#344154]" aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] pl-9">
            {language === 'en'
              ? `From the visual overview above, start with these ${overview.keyAdvantages.length} core pillars before diving into the detailed chapters below.`
              : `Dari gambaran visual di atas, kenali terlebih dahulu ${overview.keyAdvantages.length} pilar inti berikut sebelum masuk ke pembahasan mendalam.`}
          </p>
        </div>

        {(() => {
          const renderConceptCard = (adv: typeof overview.keyAdvantages[number], idx: number, isLeadCard: boolean) => {
            const IconComponent = (adv.icon && ADVANTAGE_ICONS[adv.icon]) || Layers;
            return (
              <div
                key={idx}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col gap-3 shadow-xs transition-colors ${isLeadCard
                    ? 'bg-amber-50/45 dark:bg-amber-950/20 border-amber-300/80 dark:border-amber-700/60 border-l-4 border-l-[#FF8400]'
                    : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154]'
                  }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className={`font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md border tabular-nums ${isLeadCard
                      ? 'bg-amber-100/80 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-[#A94F00] dark:text-[#FFC15C]'
                      : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                    }`}>
                    {isLeadCard ? (language === 'en' ? 'Core Focus • 01' : 'Fokus Inti • 01') : `0${idx + 1}`}
                  </span>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <h3 className={`text-sm sm:text-[15px] font-bold text-[#17212F] dark:text-white leading-snug pb-2.5 border-b ${isLeadCard
                      ? 'border-amber-200/80 dark:border-amber-700/50'
                      : 'border-[#D7DEE7] dark:border-[#344154]'
                    }`}>
                    {adv.title}
                  </h3>
                  <div className="pt-2.5 space-y-2">
                    <FormattedOutput
                      text={adv.description}
                      className="text-[13.5px] sm:text-sm text-[#475569] dark:text-[#C0CAD8] leading-[1.65]"
                    />
                    {isRCTFA && RCTFA_EXAMPLES[idx] && (
                      <p className="text-xs font-mono text-[#17212F] dark:text-[#F1F5F9] bg-[#F8FAFC] dark:bg-[#222D3D] border-l-2 border-[#A94F00] dark:border-[#FFC15C] px-3 py-2 rounded-r-lg">
                        {language === 'en' ? RCTFA_EXAMPLES_EN[idx] : RCTFA_EXAMPLES[idx]}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          };

          if (overview.keyAdvantages.length === 4) {
            return (
              <div className="space-y-0">
                {renderConceptCard(overview.keyAdvantages[0], 0, true)}

                {/* Tree Connector Lines linking Fokus Inti 01 -> 02, 03, 04 */}
                <div className="hidden md:block px-10" aria-hidden="true">
                  <svg viewBox="0 0 600 32" className="w-full h-7 overflow-visible" preserveAspectRatio="none">
                    <line x1="300" y1="0" x2="300" y2="14" stroke="#FF8400" strokeWidth="1.75" strokeOpacity="0.65" />
                    <line x1="90" y1="14" x2="510" y2="14" stroke="#94A3B8" strokeWidth="1.5" strokeOpacity="0.55" />
                    <line x1="90" y1="14" x2="90" y2="32" stroke="#94A3B8" strokeWidth="1.5" strokeOpacity="0.55" />
                    <line x1="300" y1="14" x2="300" y2="32" stroke="#94A3B8" strokeWidth="1.5" strokeOpacity="0.55" />
                    <line x1="510" y1="14" x2="510" y2="32" stroke="#94A3B8" strokeWidth="1.5" strokeOpacity="0.55" />
                    <circle cx="300" cy="14" r="3" fill="#FFB034" />
                    <circle cx="90" cy="14" r="2.5" fill="#94A3B8" />
                    <circle cx="510" cy="14" r="2.5" fill="#94A3B8" />
                  </svg>
                </div>

                {/* Mobile vertical connector stem */}
                <div className="md:hidden flex justify-center py-1" aria-hidden="true">
                  <div className="w-px h-4 bg-[#FFB034]/60" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {overview.keyAdvantages.slice(1).map((adv, subIdx) => renderConceptCard(adv, subIdx + 1, false))}
                </div>
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {overview.keyAdvantages.map((adv, idx) =>
                renderConceptCard(adv, idx, idx === 0 && overview.keyAdvantages.length >= 3)
              )}
            </div>
          );
        })()}
      </section>

      {/* Deep Dive Lesson Chapters: Connected Stepper + Timeline */}
      {sections.length > 0 && (
        <section ref={chapterPanelRef} className="space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] tabular-nums shrink-0">
                02
              </span>
              <div className="space-y-0.5 min-w-0">
                <h2 className="text-xl font-bold text-[#17212F] dark:text-white">
                  {t('overview.deepDiveTitle')}
                </h2>
                <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8]">
                  {language === 'en'
                    ? `Breaking down the core concepts above into ${sections.length} connected parts.`
                    : `Membedah konsep utama di Bagian 01 menjadi ${sections.length} bagian yang saling menyambung dari awal sampai akhir.`}
                </p>
              </div>
            </div>

            {sections.length > 1 && (
              <button
                type="button"
                onClick={() => setShowAllChapters((v) => !v)}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white hover:border-[#94A3B8] transition-colors cursor-pointer shrink-0"
              >
                {showAllChapters ? t('overview.stepMode') : `${t('overview.allMode')} (${sections.length})`}
              </button>
            )}
          </div>

          {!showAllChapters && sections.length > 1 && (
            <div className="rounded-2xl bg-[#F8FAFC] dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-3.5 sm:p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="font-mono text-xs font-bold text-[#17212F] dark:text-white tabular-nums">
                    {t('overview.chapterPrefix')} {safeChapterIdx + 1} / {sections.length}
                  </span>
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
                    {Math.round(((safeChapterIdx + 1) / sections.length) * 100)}%
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setActiveChapterIdx((i) => Math.max(0, i - 1))}
                    disabled={safeChapterIdx === 0}
                    aria-label={t('overview.prevStep')}
                    className="min-h-[44px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white hover:border-[#64748B] dark:hover:border-[#94A3B8] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t('overview.prevStep')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveChapterIdx((i) => Math.min(sections.length - 1, i + 1))}
                    disabled={safeChapterIdx >= sections.length - 1}
                    aria-label={t('overview.nextStep')}
                    className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
                  >
                    <span className="hidden sm:inline">{t('overview.nextStep')}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Thin chapter progress track */}
              <div className="w-full h-1.5 rounded-full bg-[#D7DEE7] dark:bg-[#344154] overflow-hidden" aria-hidden="true">
                <div
                  className="h-full rounded-full bg-[#FFB034] transition-all duration-300"
                  style={{ width: `${((safeChapterIdx + 1) / sections.length) * 100}%` }}
                />
              </div>

              {/* Responsive Chapter Selector Grid (no hidden horizontal scroll or text cutoff) */}
              <div
                className={`grid grid-cols-1 gap-2 ${
                  sections.length === 3
                    ? 'sm:grid-cols-3'
                    : sections.length === 5
                    ? 'sm:grid-cols-2 lg:grid-cols-3'
                    : 'sm:grid-cols-2'
                }`}
              >
                {sections.map((sec, idx) => {
                  const isActive = idx === safeChapterIdx;
                  const isPast = idx < safeChapterIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveChapterIdx(idx)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`min-h-[56px] w-full px-3.5 py-2.5 rounded-xl border text-left transition-colors cursor-pointer flex items-start gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C] ${
                        isActive
                          ? 'bg-amber-50/90 dark:bg-amber-950/35 border-[#FFB034] ring-1 ring-[#FFB034]/40'
                          : isPast
                          ? 'bg-emerald-50/45 dark:bg-emerald-950/20 border-emerald-300/80 dark:border-emerald-800/70 hover:border-emerald-400 dark:hover:border-emerald-700'
                          : 'bg-white dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] hover:border-[#64748B] dark:hover:border-[#94A3B8]'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 mt-0.5 rounded-lg font-mono text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums ${
                          isActive
                            ? 'bg-[#FFB034] text-[#17212F]'
                            : isPast
                            ? 'bg-[#13734D] text-white dark:bg-[#64D6A1] dark:text-[#052E22]'
                            : 'bg-[#F8FAFC] dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                        }`}
                      >
                        {isPast ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-1.5">
                          <span
                            className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                              isActive
                                ? 'text-[#A94F00] dark:text-[#FFC15C]'
                                : isPast
                                ? 'text-[#13734D] dark:text-[#64D6A1]'
                                : 'text-[#64748B] dark:text-[#94A3B8]'
                            }`}
                          >
                            {isActive
                              ? (language === 'en' ? 'Active' : 'Aktif')
                              : isPast
                                ? (language === 'en' ? 'Done' : 'Selesai')
                                : (language === 'en' ? `Part 0${idx + 1}` : `Bagian 0${idx + 1}`)}
                          </span>
                        </div>
                        <span className="block text-xs sm:text-[13px] font-bold text-[#17212F] dark:text-white leading-snug line-clamp-2">
                          {sec.title}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className={showAllChapters && sections.length > 1 ? 'relative pl-0 sm:pl-6 space-y-5' : 'space-y-5'}>
            {showAllChapters && sections.length > 1 && (
              <div
                className="hidden sm:block absolute left-2.5 top-6 bottom-6 w-px bg-[#D7DEE7] dark:bg-[#344154]"
                aria-hidden="true"
              />
            )}
            {(showAllChapters ? sections.map((sec, idx) => ({ sec, idx })) : [{ sec: sections[safeChapterIdx], idx: safeChapterIdx }]).map(({ sec, idx }) => (
              <section
                key={idx}
                className="relative rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-5 sm:p-6 space-y-4"
              >
                {showAllChapters && sections.length > 1 && (
                  <span
                    className="hidden sm:flex absolute -left-[22px] top-6 w-5 h-5 rounded-full bg-[#FFB034] text-[#17212F] font-mono text-[10px] font-extrabold items-center justify-center ring-4 ring-[#F5F6F7] dark:ring-[#111722] tabular-nums"
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                )}
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#D7DEE7] dark:border-[#344154]">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-[#A94F00] dark:text-[#FFC15C] shrink-0 tabular-nums">
                      {t('overview.chapterPrefix')} {idx + 1}/{sections.length}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white leading-snug">
                      {sec.title}
                    </h3>
                  </div>
                </div>

                <LessonSectionDiagram moduleId={module.id} sectionIndex={idx} />

                <FormattedOutput
                  text={sec.content}
                  className="text-[15px] sm:text-[15.5px] text-[#475569] dark:text-[#C0CAD8]"
                />

                {!showAllChapters && sections.length > 1 && (
                  <div className="pt-4 border-t border-[#D7DEE7] dark:border-[#344154] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    {safeChapterIdx > 0 ? (
                      <button
                        type="button"
                        onClick={() => goToChapter(safeChapterIdx - 1, true)}
                        className="min-h-[48px] sm:max-w-[48%] px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] hover:border-[#64748B] dark:hover:border-[#94A3B8] text-left cursor-pointer inline-flex items-center gap-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
                      >
                        <ArrowLeft className="w-4 h-4 text-[#475569] dark:text-[#C0CAD8] shrink-0" />
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                            {language === 'en' ? `Previous · Part ${safeChapterIdx}` : `Sebelumnya · Bagian 0${safeChapterIdx}`}
                          </span>
                          <span className="block text-xs font-bold text-[#17212F] dark:text-white line-clamp-1">
                            {sections[safeChapterIdx - 1].title}
                          </span>
                        </div>
                      </button>
                    ) : (
                      <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                        {language === 'en' ? 'Opening chapter' : 'Bagian pembuka materi'}
                      </div>
                    )}

                    {safeChapterIdx < sections.length - 1 ? (
                      <button
                        type="button"
                        onClick={() => goToChapter(safeChapterIdx + 1, true)}
                        className="min-h-[48px] sm:max-w-[52%] sm:ml-auto px-4 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] text-left cursor-pointer inline-flex items-center justify-between gap-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
                      >
                        <div className="min-w-0">
                          <span className="block font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#17212F]/80">
                            {language === 'en' ? `Next · Part ${safeChapterIdx + 2}` : `Lanjut ke Bagian 0${safeChapterIdx + 2}`}
                          </span>
                          <span className="block text-xs font-bold text-[#17212F] line-clamp-1">
                            {sections[safeChapterIdx + 1].title}
                          </span>
                        </div>
                        <ArrowRight className="w-4 h-4 shrink-0" />
                      </button>
                    ) : (
                      <span className="sm:ml-auto font-mono text-[11px] font-semibold px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-[#13734D] dark:text-[#64D6A1]">
                        {language === 'en'
                          ? `All ${sections.length} chapters read · Continue to Summary below`
                          : `Seluruh ${sections.length} bagian selesai · Lanjut ke Ringkasan Praktis di bawah`}
                      </span>
                    )}
                  </div>
                )}
              </section>
            ))}
          </div>
        </section>
      )}

      {/* When to Use & Key Takeaways: Structured Study Summary Cards */}
      <section className="space-y-4 pt-2">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
              03
            </span>
            <h2 className="text-lg font-bold text-[#17212F] dark:text-white shrink-0">
              {language === 'en' ? 'Practical Summary' : 'Ringkasan Praktis'}
            </h2>
            <div className="flex-1 h-px bg-[#D7DEE7] dark:bg-[#344154]" aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] pl-9">
            {language === 'en'
              ? 'Synthesizing the chapters above into when to apply this approach and key takeaways to retain.'
              : 'Merangkum seluruh bagian pendalaman di atas menjadi panduan kapan konsep ini dipakai dan intisari yang perlu diingat.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="overflow-hidden rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154]">
            <div className="h-1 w-full bg-[#10B981]" aria-hidden="true" />
            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#D7DEE7] dark:border-[#344154]">
                <h3 className="text-base font-bold text-[#17212F] dark:text-white">
                  {t('overview.whenToUse')}
                </h3>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-[#13734D] dark:text-[#64D6A1]">
                  {language === 'en' ? 'USE CASE' : 'APLIKASI'}
                </span>
              </div>
              <ul className="divide-y divide-[#D7DEE7]/70 dark:divide-[#344154]/70">
                {overview.bestFor.map((item, idx) => (
                  <li key={idx} className="font-reading py-2.5 first:pt-0 last:pb-0 flex items-start gap-2.5 text-sm sm:text-[14.5px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                    <Check className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154]">
            <div className="h-1 w-full bg-[#FFB034]" aria-hidden="true" />
            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#D7DEE7] dark:border-[#344154]">
                <h3 className="text-base font-bold text-[#17212F] dark:text-white">
                  {t('overview.keyTakeaways')}
                </h3>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-[#A94F00] dark:text-[#FFC15C]">
                  {language === 'en' ? 'KEY POINTS' : 'INTISARI'}
                </span>
              </div>
              <ul className="divide-y divide-[#D7DEE7]/70 dark:divide-[#344154]/70">
                {overview.uniqueCapabilities.map((item, idx) => (
                  <li key={idx} className="font-reading py-2.5 first:pt-0 last:pb-0 flex items-start gap-2.5 text-sm sm:text-[14.5px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                    <span className="font-mono text-[11px] font-bold text-[#A94F00] dark:text-[#FFC15C] shrink-0 mt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04: Active Recall & Checkpoint Bridge to Simulator / Practice */}
      <section className="space-y-4 pt-2">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
              04
            </span>
            <h2 className="text-lg font-bold text-[#17212F] dark:text-white shrink-0">
              {language === 'en' ? 'Active Recall & Practice Readiness' : 'Uji Ingatan & Persiapan Praktik'}
            </h2>
            <div className="flex-1 h-px bg-[#D7DEE7] dark:bg-[#344154]" aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] pl-9">
            {language === 'en'
              ? `Lock in what you just summarized before moving to the interactive lab (${module.content.interactiveReplica.llmName}).`
              : `Kunci kembali poin-poin dari ringkasan di atas sebelum mengujinya langsung pada simulasi ${module.content.interactiveReplica.llmName}.`}
          </p>
        </div>

        {/* Active-Recall Q&A Flip Cards (selected conceptual & comparison modules) */}
        <ModuleFlipCards
          moduleId={module.id}
          isModuleCompleted={isModuleCompleted}
          completedCheckpoints={completedCheckpoints}
          onCompleteCheckpoint={onCompleteCheckpoint}
        />

        {/* Inline Checkpoint */}
        {onCompleteCheckpoint && (
          <MiniQuizCheckpoint
            checkpointId={overviewQuestion.id}
            title={overviewQuestion.title}
            question={overviewQuestion}
            completedCheckpoints={completedCheckpoints}
            onCompleteCheckpoint={onCompleteCheckpoint}
          />
        )}
      </section>

      {/* Clean Step Footer */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#D7DEE7] dark:border-[#344154]">
        <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
          {canAdvance
            ? (language === 'en'
                ? `Material complete. Next: practice "${module.title}" inside ${module.content.interactiveReplica.llmName}.`
                : `Materi tuntas. Tahap berikutnya: praktikkan "${module.title}" langsung di ${module.content.interactiveReplica.llmName}.`)
            : (isCaseStudyModule(module.id) ? t('overview.lockedCaseStudy') : t('overview.lockedNext'))}
        </p>
        <button
          onClick={onAdvanceToReplica}
          disabled={!canAdvance}
          className="min-h-[44px] w-full sm:w-auto px-6 py-3 bg-[#FFB034] hover:bg-amber-400 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-[#17212F] dark:disabled:text-slate-400 font-bold text-xs sm:text-sm rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed shrink-0"
        >
          <span>{isCaseStudyModule(module.id) ? t('overview.nextCaseStudy') : t('overview.nextPractice')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
