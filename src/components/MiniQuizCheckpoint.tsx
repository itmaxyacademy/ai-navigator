import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useTranslation } from '../i18n/translations';
import { antiCopyHandlers } from '../lib/antiCopy';

export interface MiniQuizQuestion {
  id: string;
  title: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface MiniQuizCheckpointProps {
  checkpointId: string;
  title?: string;
  question: MiniQuizQuestion;
  completedCheckpoints?: string[];
  onCompleteCheckpoint: (checkpointId: string, xpBonus: number) => void;
  cloudSelectedAnswer?: number;
  onSelectAnswer?: (origIdx: number) => void;
}

function deterministicOrder(options: string[], correctAnswer: number, seedKey: string) {
  const tagged = options.map((text, idx) => ({ text, isCorrect: idx === correctAnswer, origIdx: idx }));
  let hash = 0;
  for (let i = 0; i < seedKey.length; i++) {
    hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
  }
  for (let i = tagged.length - 1; i > 0; i--) {
    hash = (hash * 1664525 + 1013904223) >>> 0;
    const j = hash % (i + 1);
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return tagged;
}

const getStorageKey = (checkpointId: string) => `ai_navigator_checkpoint_v1_${checkpointId}`;

export const MiniQuizCheckpoint: React.FC<MiniQuizCheckpointProps> = ({
  checkpointId,
  title,
  question,
  completedCheckpoints = [],
  onCompleteCheckpoint,
  cloudSelectedAnswer,
  onSelectAnswer,
}) => {
  const { t, language } = useTranslation();
  const displayTitle = title || (language === 'en' ? 'Understanding Check' : 'Cek Pemahaman');
  const isAlreadyCompleted = completedCheckpoints.includes(checkpointId);

  const orderedOptions = useMemo(
    () => deterministicOrder(question.options, question.correctAnswer, checkpointId),
    [checkpointId, question.options, question.correctAnswer]
  );

  const [selectedOrigIdx, setSelectedOrigIdx] = useState<number | null>(() => {
    try {
      const saved = localStorage.getItem(getStorageKey(checkpointId));
      if (saved !== null) {
        const num = Number(saved);
        if (Number.isInteger(num)) return num;
      }
    } catch {
      // ignore storage errors
    }
    return isAlreadyCompleted ? question.correctAnswer : null;
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(getStorageKey(checkpointId));
      if (saved !== null) {
        const num = Number(saved);
        if (Number.isInteger(num)) {
          setSelectedOrigIdx(num);
          return;
        }
      }
    } catch {
      // ignore
    }
    setSelectedOrigIdx(isAlreadyCompleted ? question.correctAnswer : null);
  }, [checkpointId, isAlreadyCompleted, question.correctAnswer]);

  // Saved answer survived but the progress record did not (cleared/overwritten): re-register it, else Lanjut stays locked.
  useEffect(() => {
    if (!isAlreadyCompleted && selectedOrigIdx === question.correctAnswer) {
      onCompleteCheckpoint(checkpointId, 25);
    }
  }, [isAlreadyCompleted, selectedOrigIdx, question.correctAnswer, checkpointId, onCompleteCheckpoint]);

  const hasAnswered = selectedOrigIdx !== null;
  const isCorrect = isAlreadyCompleted || selectedOrigIdx === question.correctAnswer;
  const isLocked = isCorrect;

  const handleSelect = (origIdx: number) => {
    if (isLocked) return;
    setSelectedOrigIdx(origIdx);
    const correct = origIdx === question.correctAnswer;
    try {
      localStorage.setItem(getStorageKey(checkpointId), String(origIdx));
    } catch {
      // ignore
    }
    if (correct) {
      try {
        confetti({ particleCount: 30, spread: 55, origin: { y: 0.7 } });
      } catch {
        // Ignore confetti failures
      }
      if (!isAlreadyCompleted) {
        onCompleteCheckpoint(checkpointId, 25);
      }
    } else {
      onSelectAnswer?.(origIdx);
    }
  };

  const explanation = question.explanation.replace(/^(benar(?: sekali)?|tepat(?: sekali)?|sangat baik)!?\s*/i, '');

  return (
    <section {...antiCopyHandlers} className="select-none rounded-2xl bg-[#F8FAFC] dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D7DEE7] dark:border-[#344154]">
        <h3 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white">
          {displayTitle}
        </h3>
        <span
          className={`text-xs font-semibold ${
            isLocked
              ? 'text-[#13734D] dark:text-[#64D6A1]'
              : 'text-[#8A4B00] dark:text-[#FFC15C]'
          }`}
        >
          {isLocked ? t('checkpoint.doneXp') : '+25 XP'}
        </span>
      </div>

      <p className="text-[15px] font-semibold text-[#17212F] dark:text-white leading-relaxed">
        {question.question}
      </p>

      <div className="space-y-2">
        {orderedOptions.map((opt, idx) => {
          const isSelected = selectedOrigIdx === opt.origIdx || (isAlreadyCompleted && opt.isCorrect && selectedOrigIdx === null);
          let optionStyle =
            'bg-white dark:bg-[#111722] hover:bg-amber-50/50 dark:hover:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9]';

          if (isLocked && opt.isCorrect) {
            optionStyle =
              'bg-emerald-50 dark:bg-emerald-950/40 border-[#13734D] dark:border-[#64D6A1] text-[#17212F] dark:text-white font-semibold';
          } else if (isSelected && !opt.isCorrect) {
            optionStyle =
              'bg-rose-50 dark:bg-rose-950/40 border-[#B42335] dark:border-[#FDA4AF] text-[#17212F] dark:text-white';
          } else if (isLocked) {
            optionStyle =
              'bg-white/60 dark:bg-[#111722]/60 border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] opacity-65';
          }

          return (
            <button
              key={opt.origIdx}
              type="button"
              disabled={isLocked}
              onClick={() => handleSelect(opt.origIdx)}
              className={`w-full min-h-[44px] p-3.5 rounded-xl border text-left text-sm transition-colors flex items-start gap-3 ${
                isLocked ? 'cursor-default' : 'cursor-pointer'
              } ${optionStyle}`}
            >
              <span className="w-6 h-6 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 leading-relaxed">{opt.text}</span>
              {isLocked && opt.isCorrect && (
                <CheckCircle2 className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1] shrink-0 mt-1" aria-hidden="true" />
              )}
              {isSelected && !opt.isCorrect && (
                <XCircle className="w-4 h-4 text-[#B42335] dark:text-[#FDA4AF] shrink-0 mt-1" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {(hasAnswered || isLocked) && (
        <div
          className={`p-3.5 rounded-xl border-l-4 text-xs sm:text-sm space-y-1.5 ${
            isLocked
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-[#13734D] text-[#17212F] dark:text-[#F1F5F9]'
              : 'bg-rose-50 dark:bg-rose-950/30 border-[#B42335] text-[#17212F] dark:text-[#F1F5F9]'
          }`}
        >
          <div className="flex items-center gap-1.5 font-bold">
            {isLocked ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1] shrink-0" />
                <span>{t('checkpoint.correct')}</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-[#B42335] dark:text-[#FDA4AF] shrink-0" />
                <span>{t('checkpoint.wrong')}</span>
              </>
            )}
          </div>
          <p className="text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
            {isLocked
              ? explanation
              : (language === 'en'
                  ? 'Not quite right — review the concept above and select another option.'
                  : 'Belum tepat — periksa kembali inti materi di atas lalu langsung pilih jawaban lain.')}
          </p>
        </div>
      )}
    </section>
  );
};
