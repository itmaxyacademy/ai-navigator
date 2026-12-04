import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CourseModule } from '../types';
import { MODULES_DATA } from '../data/modulesData';
import { MiniQuizCheckpoint } from './MiniQuizCheckpoint';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { FormattedOutput } from './FormattedOutput';
import { ConceptVisualWidget } from './ConceptVisualWidget';
import { ModuleFlipCards } from './ModuleFlipCards';
import { isCaseStudyModule } from '../data/simulatorScenarios';
import { useTranslation } from '../i18n/translations';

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

      {/* Core Concepts: Calm Numbered Reading List */}
      <section className="space-y-5">
        <h2 className="text-xl font-bold text-[#17212F] dark:text-white">
          {t('overview.keyConcepts')}
        </h2>

        <div className="divide-y divide-[#D7DEE7] dark:divide-[#344154] border-y border-[#D7DEE7] dark:border-[#344154]">
          {overview.keyAdvantages.map((adv, idx) => (
            <div key={idx} className="py-5 flex items-start gap-4">
              <span className="font-mono text-xs font-bold text-[#A94F00] dark:text-[#FFC15C] pt-1 shrink-0 w-6">
                0{idx + 1}
              </span>
              <div className="space-y-1.5 min-w-0">
                <h3 className="text-base font-bold text-[#17212F] dark:text-white">
                  {adv.title}
                </h3>
                <FormattedOutput
                  text={adv.description}
                  className="text-[15px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed"
                />
                {isRCTFA && RCTFA_EXAMPLES[idx] && (
                  <p className="text-xs font-mono text-[#17212F] dark:text-[#F1F5F9] bg-[#F8FAFC] dark:bg-[#222D3D] border-l-2 border-[#A94F00] dark:border-[#FFC15C] px-3 py-2 rounded-r-lg mt-2">
                    {RCTFA_EXAMPLES[idx]}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deep Dive Lesson Chapters (when present) */}
      {overview.lessonSections && overview.lessonSections.length > 0 && (
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#17212F] dark:text-white">
              {t('overview.deepDiveTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8]">
              {t('overview.deepDiveDesc')}
            </p>
          </div>

          <div className="space-y-5">
            {overview.lessonSections.map((sec, idx) => (
              <section
                key={idx}
                className="rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-baseline gap-3 pb-2.5 border-b border-[#D7DEE7] dark:border-[#344154]">
                  <span className="font-mono text-xs font-bold text-[#A94F00] dark:text-[#FFC15C] shrink-0">
                    {t('overview.chapterPrefix')} {idx + 1}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white leading-snug">
                    {sec.title}
                  </h3>
                </div>
                <FormattedOutput
                  text={sec.content}
                  className="text-sm sm:text-[15px] text-[#475569] dark:text-[#C0CAD8]"
                />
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
