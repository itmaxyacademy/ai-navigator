import React, { useEffect, useState } from 'react';
import { CourseModule, OverviewDraftRecord, PracticeDraftRecord, QuizDraftRecord, UserProgress } from '../types';
import { ModuleOverview } from './ModuleOverview';
import { InteractiveReplicaViewer } from './InteractiveReplicaViewer';
import { QuizComponent } from './QuizComponent';
import { SectionSyncBadge } from './CloudSyncStatus';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { normalizeModuleScore } from '../lib/gamification';
import { MODULE_FLIP_CARDS } from '../data/moduleFlipCards';
import { isCaseStudyModule } from '../data/simulatorScenarios';
import { isLocalDevEnv } from '../hooks/useTierAccess';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useTranslation } from '../i18n/translations';
import { useLocalizedModule } from '../i18n/contentRegistry';
import { AlertTriangle, ArrowLeft, BookOpen, CheckCircle2, Lock, NotebookPen, X } from 'lucide-react';

interface ModuleViewProps {
  module: CourseModule;
  progress: UserProgress;
  onBackToPath: () => void;
  onSectionChange: (section: 'overview' | 'replica' | 'quiz') => void;
  onQuizComplete: (moduleId: number, score: number) => void;
  onNextModule?: () => void;
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
  onOpenNotes?: (moduleId: number) => void;
  onOpenGlossary?: (moduleId: number) => void;
  onUpdateQuizDraft?: (moduleId: number, draft: QuizDraftRecord) => void;
  onUpdatePracticeDraft?: (moduleId: number, draft: PracticeDraftRecord) => void;
  onUpdateOverviewDraft?: (moduleId: number, patch: Partial<OverviewDraftRecord>) => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module: rawModule,
  progress,
  onBackToPath,
  onSectionChange,
  onQuizComplete,
  onNextModule,
  onCompleteCheckpoint,
  onOpenNotes,
  onOpenGlossary,
  onUpdateQuizDraft,
  onUpdatePracticeDraft,
  onUpdateOverviewDraft,
}) => {
  const { language, t } = useTranslation();
  const module = useLocalizedModule(rawModule) || rawModule;
  const [pendingLeaveTarget, setPendingLeaveTarget] = useState<'path' | 'overview' | 'replica' | null>(null);
  useEscapeKey(Boolean(pendingLeaveTarget), () => setPendingLeaveTarget(null));
  const rawActiveSection = progress.activeSection || 'overview';
  const activeSection: 'overview' | 'replica' | 'quiz' =
    (rawActiveSection as string) === 'prompting' ? 'replica' : rawActiveSection;
  const isCompleted = progress.completedModules.includes(module.id);
  const completedCheckpoints = progress.completedCheckpoints || [];
  const isCheckpointComplete = (checkpointId: string) => isCompleted || completedCheckpoints.includes(checkpointId);

  const hasFlipCards = Boolean(MODULE_FLIP_CARDS[module.id]?.cards?.length);
  const canAdvanceToReplica =
    isCompleted ||
    ((!hasFlipCards || isCheckpointComplete(`m${module.id}-flipcards`)) &&
      isCheckpointComplete(getSectionCheckpointQuestion(module, 'overview').id));
  const canAdvanceToQuiz =
    isLocalDevEnv ||
    isCompleted ||
    (canAdvanceToReplica && isCheckpointComplete(`m${module.id}-replica-practice`));

  const visibleSection: 'overview' | 'replica' | 'quiz' =
    activeSection === 'quiz' && !canAdvanceToQuiz
      ? 'overview'
      : activeSection === 'replica' && !canAdvanceToReplica
      ? 'overview'
      : activeSection;

  useEffect(() => {
    if (visibleSection !== rawActiveSection) onSectionChange(visibleSection);
  }, [rawActiveSection, onSectionChange, visibleSection]);

  const requestSectionChange = (section: 'overview' | 'replica' | 'quiz') => {
    const allowed =
      section === 'overview' ||
      (section === 'replica' && canAdvanceToReplica) ||
      (section === 'quiz' && canAdvanceToQuiz);
    if (!allowed) return;
    if (visibleSection === 'quiz' && section !== 'quiz' && !isCompleted) {
      setPendingLeaveTarget(section);
      return;
    }
    onSectionChange(section);
  };

  const handleBackToPath = () => {
    if (visibleSection === 'quiz' && !isCompleted) {
      setPendingLeaveTarget('path');
      return;
    }
    onBackToPath();
  };

  const handleConfirmLeaveQuiz = () => {
    const target = pendingLeaveTarget;
    setPendingLeaveTarget(null);
    if (!target) return;
    if (target === 'path') {
      onBackToPath();
    } else {
      onSectionChange(target);
    }
  };

  const isCaseStudy = isCaseStudyModule(module.id);
  const steps: Array<{
    id: 'overview' | 'replica' | 'quiz';
    label: string;
    enabled: boolean;
    done: boolean;
  }> = [
    { id: 'overview', label: t('module.stepOverview'), enabled: true, done: canAdvanceToReplica },
    { id: 'replica', label: isCaseStudy ? t('module.stepCaseStudy') : t('module.stepPractice'), enabled: canAdvanceToReplica, done: canAdvanceToQuiz },
    { id: 'quiz', label: t('module.stepQuiz'), enabled: canAdvanceToQuiz, done: isCompleted },
  ];

  const isWideView = visibleSection === 'replica';

  return (
    <div className="space-y-8 pb-16 relative">
      <div className="border-b border-[#D7DEE7] dark:border-[#344154]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
          <div className="flex items-center justify-between sm:justify-start gap-2.5">
            <button
              onClick={handleBackToPath}
              className="min-h-[44px] inline-flex items-center gap-2 text-xs font-semibold text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white transition-colors cursor-pointer self-start focus-visible:outline-2 focus-visible:outline-[#A94F00]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t('nav.learningPath')}</span>
            </button>
            <SectionSyncBadge moduleId={module.id} compact />
          </div>

          <nav aria-label={language === 'en' ? 'Module sections' : 'Tahapan modul'} className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
            {steps.map((step) => {
              const isActive = visibleSection === step.id;
              return (
                <button
                  key={step.id}
                  onClick={() => requestSectionChange(step.id)}
                  disabled={!step.enabled}
                  className={`min-h-[44px] px-3 sm:px-4 py-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-[#A94F00] ${
                    isActive
                      ? 'border-[#A94F00] dark:border-[#FFC15C] text-[#17212F] dark:text-white font-bold'
                      : 'border-transparent text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                  }`}
                >
                  {!step.enabled && <Lock className="w-3 h-3 shrink-0" />}
                  {step.enabled && step.done && !isActive && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1] shrink-0" />
                  )}
                  <span>{step.label}</span>
                </button>
              );
            })}
            {onOpenGlossary && (
              <button
                type="button"
                onClick={() => onOpenGlossary(module.id)}
                className="min-h-[44px] ml-1 px-3 py-2 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] hover:border-[#A94F00] dark:hover:border-[#FFB034] focus-visible:outline-2 focus-visible:outline-[#A94F00] text-xs font-bold text-[#17212F] dark:text-white whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" aria-hidden="true" />
                <span>{t('nav.glossary')}</span>
              </button>
            )}

            {onOpenNotes && (
              <button
                type="button"
                onClick={() => onOpenNotes(module.id)}
                className="min-h-[44px] ml-1 px-3 py-2 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] hover:border-[#A94F00] dark:hover:border-[#FFB034] focus-visible:outline-2 focus-visible:outline-[#A94F00] text-xs font-bold text-[#17212F] dark:text-white whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                <NotebookPen className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" />
                <span>{t('nav.notes')}</span>
              </button>
            )}
          </nav>
        </div>
      </div>

      {/* Main Content Area */}
      <div className={isWideView ? 'max-w-6xl mx-auto space-y-8' : 'max-w-3xl mx-auto space-y-10'}>
        {visibleSection === 'overview' && (
          <ModuleOverview
            module={module}
            canAdvance={canAdvanceToReplica}
            isModuleCompleted={isCompleted}
            onAdvanceToReplica={() => requestSectionChange('replica')}
            completedCheckpoints={progress.completedCheckpoints}
            onCompleteCheckpoint={onCompleteCheckpoint}
            savedOverviewDraft={progress.overviewDrafts?.[module.id]}
            onUpdateOverviewDraft={
              onUpdateOverviewDraft ? (patch) => onUpdateOverviewDraft(module.id, patch) : undefined
            }
          />
        )}

        {visibleSection === 'replica' && (
          <InteractiveReplicaViewer
            module={module}
            canAdvance={canAdvanceToQuiz}
            onAdvanceToQuiz={() => requestSectionChange('quiz')}
            completedCheckpoints={progress.completedCheckpoints}
            onCompleteCheckpoint={onCompleteCheckpoint}
            savedPracticeDraft={progress.practiceDrafts?.[module.id]}
            onUpdatePracticeDraft={
              onUpdatePracticeDraft ? (draft) => onUpdatePracticeDraft(module.id, draft) : undefined
            }
          />
        )}

        {visibleSection === 'quiz' && (
          <QuizComponent
            module={module}
            isCompleted={isCompleted}
            savedScore={normalizeModuleScore(progress.moduleScores?.[module.id])}
            onQuizComplete={(score) => onQuizComplete(module.id, score)}
            onNextModule={onNextModule}
            savedDraft={progress.quizDrafts?.[module.id]}
            onUpdateQuizDraft={
              onUpdateQuizDraft ? (draft) => onUpdateQuizDraft(module.id, draft) : undefined
            }
          />
        )}
      </div>

      {pendingLeaveTarget && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="leave-quiz-title"
          aria-describedby="leave-quiz-desc"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17212F]/70"
          onClick={() => setPendingLeaveTarget(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-6 shadow-xl space-y-5 text-[#17212F] dark:text-[#F1F5F9]"
          >
            <button
              type="button"
              aria-label={language === 'en' ? 'Close dialog' : 'Tutup dialog'}
              onClick={() => setPendingLeaveTarget(null)}
              className="absolute top-3.5 right-3.5 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-3.5 pr-8">
              <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 text-[#A94F00] dark:text-[#FFC15C] flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 id="leave-quiz-title" className="text-base font-bold text-[#17212F] dark:text-white">
                  {language === 'en' ? 'Leave Quiz Session?' : 'Keluar dari Sesi Kuis?'}
                </h3>
                <p id="leave-quiz-desc" className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                  {t('module.leaveQuizConfirm')}
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingLeaveTarget(null)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-[#E2E8F0] dark:hover:bg-[#344154] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Stay in Quiz' : 'Lanjutkan Kuis'}
              </button>
              <button
                type="button"
                onClick={handleConfirmLeaveQuiz}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-xs font-bold text-[#17212F] transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Yes, Leave Quiz' : 'Ya, Keluar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
