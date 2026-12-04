import React, { useEffect, useState } from 'react';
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
  const overviewQuestion = getSectionCheckpointQuestion(module, 'overview');
  const isRCTFA = module.id === 7;
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [showAllChapters, setShowAllChapters] = useState(false);

  useEffect(() => {
    setActiveChapterIdx(0);
    setShowAllChapters(false);
  }, [module.id]);

  const sections = overview.lessonSections || [];
  const safeChapterIdx = Math.min(activeChapterIdx, Math.max(0, sections.length - 1));

  return (
    <article className="space-y-10 text-[#17212F] dark:text-[#F1F5F9]">
      {/* Editorial Article Header */}
      <header className="space-y-4 pb-8 border-b border-[#D7DEE7] dark:border-[#344154]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
          <span>{language === 'en' ? `Module ${module.id} of ${MODULES_DATA.length}` : `Modul ${module.id} dari ${MODULES_DATA.length}`}</span>
          <span aria-hidden="true">·</span>
          <span>{module.badge}</span>
          <span aria-hidden="true">·</span>
          <span>{language === 'en' ? `Est. ${module.estimatedMinutes} ${t('overview.minutesSuffix')}` : `Estimasi ${module.estimatedMinutes} ${t('overview.minutesSuffix')}`}</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#17212F] dark:text-white leading-tight">
          {module.title}
        </h1>

        <p className="text-base sm:text-lg font-semibold text-[#A94F00] dark:text-[#FFC15C] leading-snug">
          {overview.tagline}
        </p>

        <FormattedOutput
          text={overview.description}
          className="text-[15px] sm:text-base text-[#475569] dark:text-[#C0CAD8] leading-relaxed"
        />
      </header>

      {/* Contextual WebM Illustration & Interactive Visual Explorer */}
      <ConceptVisualWidget moduleId={module.id} />

      {/* Core Concepts: 2-Column Icon Cards */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-[#17212F] dark:text-white">
          {t('overview.keyConcepts')}
        </h2>

        <div className={`grid grid-cols-1 ${overview.keyAdvantages.length === 4 ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-4`}>
          {overview.keyAdvantages.map((adv, idx) => {
            const IconComponent = (adv.icon && ADVANTAGE_ICONS[adv.icon]) || Layers;
            const isLeadCard = idx === 0 && overview.keyAdvantages.length >= 3;
            return (
              <div
                key={idx}
                className={`rounded-2xl border p-4 sm:p-5 flex flex-col gap-3 shadow-xs ${
                  isLeadCard
                    ? `${overview.keyAdvantages.length === 4 ? 'md:col-span-3' : 'md:col-span-2'} bg-amber-50/40 dark:bg-amber-950/20 border-amber-300/80 dark:border-amber-700/60 border-l-4 border-l-[#FF8400]`
                    : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                    isLeadCard
                      ? 'bg-amber-100/80 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-[#A94F00] dark:text-[#FFC15C]'
                      : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}>
                    {isLeadCard ? 'Fokus Inti • 01' : `0${idx + 1}`}
                  </span>
                </div>
                <div className="space-y-1.5 min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white leading-snug">
                    {adv.title}
                  </h3>
                  <FormattedOutput
                    text={adv.description}
                    className="text-xs sm:text-[13.5px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed"
                  />
                  {isRCTFA && RCTFA_EXAMPLES[idx] && (
                    <p className="text-xs font-mono text-[#17212F] dark:text-[#F1F5F9] bg-[#F8FAFC] dark:bg-[#222D3D] border-l-2 border-[#A94F00] dark:border-[#FFC15C] px-3 py-2 rounded-r-lg mt-2">
                      {RCTFA_EXAMPLES[idx]}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Deep Dive Lesson Chapters: Intel-SFI Visual Card Stepper */}
      {sections.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-xl font-bold text-[#17212F] dark:text-white">
                {t('overview.deepDiveTitle')}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8]">
                {t('overview.deepDiveDesc')}
              </p>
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
            <div className="flex flex-wrap gap-2">
              {sections.map((sec, idx) => {
                const isActive = idx === safeChapterIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveChapterIdx(idx)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer text-left flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                        : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] hover:border-[#94A3B8]'
                    }`}
                  >
                    <span className="font-mono">{idx + 1}.</span>
                    <span className="line-clamp-1 max-w-[170px] sm:max-w-[220px]">{sec.title}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="space-y-5">
            {(showAllChapters ? sections.map((sec, idx) => ({ sec, idx })) : [{ sec: sections[safeChapterIdx], idx: safeChapterIdx }]).map(({ sec, idx }) => (
              <section
                key={idx}
                className="rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#D7DEE7] dark:border-[#344154]">
                  <div className="flex items-baseline gap-2.5 min-w-0">
                    <span className="font-mono text-xs font-bold text-[#A94F00] dark:text-[#FFC15C] shrink-0">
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
                  className="text-sm sm:text-[15px] text-[#475569] dark:text-[#C0CAD8]"
                />

                {!showAllChapters && sections.length > 1 && (
                  <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#D7DEE7] dark:border-[#344154]">
                    <button
                      type="button"
                      onClick={() => setActiveChapterIdx((i) => Math.max(0, i - 1))}
                      disabled={safeChapterIdx === 0}
                      className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{t('overview.prevStep')}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveChapterIdx((i) => Math.min(sections.length - 1, i + 1))}
                      disabled={safeChapterIdx >= sections.length - 1}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed inline-flex items-center gap-1.5"
                    >
                      <span>{t('overview.nextStep')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </section>
            ))}
          </div>
        </section>
      )}

      {/* When to Use & Key Takeaways */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
        <div className="space-y-3">
          <h2 className="text-base font-bold text-[#17212F] dark:text-white">
            {t('overview.whenToUse')}
          </h2>
          <ul className="space-y-2.5">
            {overview.bestFor.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                <Check className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h2 className="text-base font-bold text-[#17212F] dark:text-white">
            {t('overview.keyTakeaways')}
          </h2>
          <ul className="space-y-2.5">
            {overview.uniqueCapabilities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A94F00] dark:bg-[#FFC15C] shrink-0 mt-2.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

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

      {/* Clean Step Footer */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#D7DEE7] dark:border-[#344154]">
        <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
          {canAdvance
            ? (isCaseStudyModule(module.id) ? t('overview.readyCaseStudy') : t('overview.readyNext'))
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
