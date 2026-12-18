import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CourseModule, OverviewDraftRecord } from '../types';
import { MODULES_DATA } from '../data/modulesData';
import { MiniQuizCheckpoint } from './MiniQuizCheckpoint';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { FormattedOutput } from './FormattedOutput';
import { ConceptVisualWidget } from './ConceptVisualWidget';
import { ModuleFlipCards } from './ModuleFlipCards';
import { SectionSyncBadge } from './CloudSyncStatus';
import { isCaseStudyModule } from '../data/simulatorScenarios';
import { useTranslation } from '../i18n/translations';

interface ModuleOverviewProps {
  module: CourseModule;
  onAdvanceToReplica: () => void;
  canAdvance?: boolean;
  isModuleCompleted?: boolean;
  completedCheckpoints?: string[];
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
  savedOverviewDraft?: OverviewDraftRecord;
  onUpdateOverviewDraft?: (patch: Partial<OverviewDraftRecord>) => void;
}

export const ModuleOverview: React.FC<ModuleOverviewProps> = ({
  module,
  onAdvanceToReplica,
  canAdvance = true,
  isModuleCompleted = false,
  completedCheckpoints,
  onCompleteCheckpoint,
  savedOverviewDraft,
  onUpdateOverviewDraft,
}) => {
  const { language, t } = useTranslation();
  const overview = module.content.overview;
  const overviewQuestion = getSectionCheckpointQuestion(module, 'overview', language);
  const sections = overview.lessonSections || [];

  return (
    <article className="space-y-8 text-[#17212F] dark:text-[#F1F5F9]">
      <header className="space-y-3 pb-6 border-b border-[#D7DEE7] dark:border-[#344154]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono px-2.5 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#A94F00] dark:text-[#FFC15C] font-bold tabular-nums">
              {language === 'en' ? `MODULE ${String(module.id).padStart(2, '0')} / ${MODULES_DATA.length}` : `MODUL ${String(module.id).padStart(2, '0')} / ${MODULES_DATA.length}`}
            </span>
            <span className="text-[#94A3B8]" aria-hidden="true">|</span>
            <span>{module.badge}</span>
            <span className="text-[#94A3B8]" aria-hidden="true">|</span>
            <span className="font-mono tabular-nums">{`~${module.estimatedMinutes} ${t('overview.minutesSuffix')}`}</span>
          </div>
          <SectionSyncBadge sectionId={`m${module.id}:overview`} />
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17212F] dark:text-white leading-[1.15]">
          {module.title}
        </h1>

        <FormattedOutput
          text={overview.description}
          className="text-[15px] sm:text-base text-[#475569] dark:text-[#C0CAD8] leading-[1.7]"
        />
      </header>

      <ConceptVisualWidget moduleId={module.id} />

      {sections.length > 0 && (
        <section aria-label={language === 'en' ? 'Lesson Material' : 'Materi'} className="space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-[#17212F] dark:text-white shrink-0">
              {language === 'en' ? 'Lesson Material' : 'Materi'}
            </h2>
            <div className="flex-1 h-px bg-[#D7DEE7] dark:bg-[#344154]" aria-hidden="true" />
          </div>

          <div className="space-y-4">
            {sections.map((sec, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-5 sm:p-6 space-y-3"
              >
                <h3 className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white leading-snug pb-2.5 border-b border-[#D7DEE7] dark:border-[#344154]">
                  {sec.title}
                </h3>
                <FormattedOutput
                  text={sec.content}
                  className="text-[15px] sm:text-[15.5px] text-[#475569] dark:text-[#C0CAD8]"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <ModuleFlipCards
        moduleId={module.id}
        isModuleCompleted={isModuleCompleted}
        completedCheckpoints={completedCheckpoints}
        onCompleteCheckpoint={onCompleteCheckpoint}
        cloudOpenedCards={savedOverviewDraft?.openedFlipCards}
        onOpenedCardsChange={
          onUpdateOverviewDraft ? (openedFlipCards) => onUpdateOverviewDraft({ openedFlipCards }) : undefined
        }
      />

      {onCompleteCheckpoint && (
        <MiniQuizCheckpoint
          checkpointId={overviewQuestion.id}
          title={overviewQuestion.title}
          question={overviewQuestion}
          completedCheckpoints={completedCheckpoints}
          onCompleteCheckpoint={onCompleteCheckpoint}
          cloudSelectedAnswer={savedOverviewDraft?.selectedCheckpoints?.[overviewQuestion.id]}
          onSelectAnswer={
            onUpdateOverviewDraft
              ? (origIdx) =>
                  onUpdateOverviewDraft({
                    selectedCheckpoints: {
                      ...(savedOverviewDraft?.selectedCheckpoints || {}),
                      [overviewQuestion.id]: origIdx,
                    },
                  })
              : undefined
          }
        />
      )}

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#D7DEE7] dark:border-[#344154]">
        <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
          {canAdvance
            ? (language === 'en'
                ? `Material complete. Next: ${module.content.interactiveReplica.llmName}.`
                : `Materi tuntas. Lanjut ke ${module.content.interactiveReplica.llmName}.`)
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
