import React, { Suspense } from 'react';
import { BookOpenCheck, X } from 'lucide-react';
import { SectionSyncBadge } from './CloudSyncStatus';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { useTranslation } from '../i18n/translations';

const DailyChallengeWidget = React.lazy(() =>
  import('./DailyChallengeWidget').then((m) => ({ default: m.DailyChallengeWidget }))
);
const ConceptFlashcardsWidget = React.lazy(() =>
  import('./ConceptFlashcardsWidget').then((m) => ({ default: m.ConceptFlashcardsWidget }))
);
const LearningTipsWidget = React.lazy(() =>
  import('./LearningTipsWidget').then((m) => ({ default: m.LearningTipsWidget }))
);

interface SelfStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAwardXp?: (amount: number, label: string) => void;
}

/** Optional warm-up practice modal (daily quiz, flashcards, study tips) accessed from the footer menu. */
export const SelfStudyModal: React.FC<SelfStudyModalProps> = ({
  isOpen,
  onClose,
  onAwardXp,
}) => {
  const { t } = useTranslation();
  useEscapeKey(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#17212F]/70 flex items-start justify-center p-2 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t('nav.selfStudy')}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl my-4 sm:my-8 rounded-[24px] border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] shadow-xl overflow-hidden text-[#17212F] dark:text-[#F1F5F9]"
      >
        <div className="px-4 sm:px-6 py-4 border-b border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0">
              <BookOpenCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white truncate">
                {t('nav.selfStudy')}
              </h2>
              <p className="text-xs text-[#475569] dark:text-[#C0CAD8] truncate">
                {t('nav.selfStudyDescription')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <SectionSyncBadge sectionId="general" compact />
            <button
              type="button"
              onClick={onClose}
              aria-label={t('nav.closeSelfStudy')}
              className="min-h-[44px] min-w-[44px] rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 xl:grid-cols-3">
            <Suspense fallback={<div className="h-40 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] animate-pulse" />}>
              <DailyChallengeWidget onAwardXp={onAwardXp} />
            </Suspense>
            <Suspense fallback={<div className="h-40 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] animate-pulse" />}>
              <ConceptFlashcardsWidget onAwardXp={onAwardXp} />
            </Suspense>
            <Suspense fallback={<div className="h-40 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] animate-pulse" />}>
              <LearningTipsWidget onAwardXp={onAwardXp} className="xl:col-span-1" />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
};
