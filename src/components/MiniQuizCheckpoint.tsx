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
}

function shuffleWithCorrect(options: string[], correctAnswer: number) {
  const tagged = options.map((text, idx) => ({ text, isCorrect: idx === correctAnswer }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return tagged;
}

export const MiniQuizCheckpoint: React.FC<MiniQuizCheckpointProps> = ({
  checkpointId,
  title,
  question,
  completedCheckpoints = [],
  onCompleteCheckpoint,
}) => {
  const { t, language } = useTranslation();
  const displayTitle = title || (language === 'en' ? 'Understanding Check' : 'Cek Pemahaman');
  const isAlreadyCompleted = completedCheckpoints.includes(checkpointId);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isReviewing, setIsReviewing] = useState(false);
  const [attemptSeed, setAttemptSeed] = useState(0);

  const shuffledOptions = useMemo(
    () => shuffleWithCorrect(question.options, question.correctAnswer),
    [checkpointId, question.question, question.options, question.correctAnswer, attemptSeed]
  );

  useEffect(() => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsCorrect(false);
    setIsReviewing(false);
    setAttemptSeed(0);
  }, [checkpointId]);

  const handleSubmit = (optionIdx: number) => {
    if (isSubmitted || (isAlreadyCompleted && !isReviewing)) return;
    setSelectedOption(optionIdx);
    setIsSubmitted(true);

    const correct = Boolean(shuffledOptions[optionIdx]?.isCorrect);
    setIsCorrect(correct);

    if (correct) {
      try {
        confetti({ particleCount: 30, spread: 55, origin: { y: 0.7 } });
      } catch {
        // Ignore confetti failures
      }
      if (!isAlreadyCompleted) {
        onCompleteCheckpoint(checkpointId, 25);
        setIsReviewing(false);
      }
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setIsSubmitted(false);
    setIsCorrect(false);
    setIsReviewing(true);
    setAttemptSeed((s) => s + 1);
  };

  const explanation = question.explanation.replace(/^(benar(?: sekali)?|tepat(?: sekali)?|sangat baik)!?\s*/i, '');

  if (isAlreadyCompleted && !isReviewing) {
    return (
      <div {...antiCopyHandlers} className="select-none rounded-xl bg-[#F8FAFC] dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#13734D] dark:text-[#64D6A1] shrink-0" />
          <div className="text-sm">
            <span className="font-bold text-[#17212F] dark:text-white">{displayTitle}</span>
            <span className="ml-2 text-xs font-semibold text-[#13734D] dark:text-[#64D6A1]">{t('checkpoint.doneXp')}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="min-h-[44px] px-2 text-xs font-semibold text-[#A94F00] dark:text-[#FFC15C] hover:underline cursor-pointer shrink-0"
        >
          {t('checkpoint.reset')}
        </button>
      </div>
    );
  }

  return (
    <section {...antiCopyHandlers} className="select-none rounded-2xl bg-[#F8FAFC] dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#D7DEE7] dark:border-[#344154]">
        <h3 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white">
          {displayTitle}
        </h3>
        <span className="text-xs font-semibold text-[#8A4B00] dark:text-[#FFC15C]">
          +25 XP
        </span>
      </div>

      <p className="text-[15px] font-semibold text-[#17212F] dark:text-white leading-relaxed">
        {question.question}
      </p>

      <div className="space-y-2">
        {shuffledOptions.map((opt, idx) => {
          let optionStyle =
            'bg-white dark:bg-[#111722] hover:bg-amber-50/50 dark:hover:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9]';

          if (isSubmitted) {
            if (isCorrect && opt.isCorrect) {
              optionStyle =
                'bg-emerald-50 dark:bg-emerald-950/40 border-[#13734D] dark:border-[#64D6A1] text-[#17212F] dark:text-white font-semibold';
            } else if (idx === selectedOption && !opt.isCorrect) {
              optionStyle =
                'bg-rose-50 dark:bg-rose-950/40 border-[#B42335] dark:border-[#FDA4AF] text-[#17212F] dark:text-white';
            } else {
              optionStyle =
                'bg-white/60 dark:bg-[#111722]/60 border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] opacity-60';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isSubmitted}
              onClick={() => handleSubmit(idx)}
              className={`w-full min-h-[44px] p-3.5 rounded-xl border text-left text-sm transition-colors flex items-start gap-3 cursor-pointer disabled:cursor-default ${optionStyle}`}
            >
              <span className="w-6 h-6 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 leading-relaxed">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {isSubmitted && (
        <div
          className={`p-3.5 rounded-xl border-l-4 text-xs sm:text-sm space-y-2 ${
            isCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-[#13734D] text-[#17212F] dark:text-[#F1F5F9]'
              : 'bg-rose-50 dark:bg-rose-950/30 border-[#B42335] text-[#17212F] dark:text-[#F1F5F9]'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold flex items-center gap-1.5">
              {isCorrect ? (
                <CheckCircle2 className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1]" />
              ) : (
                <XCircle className="w-4 h-4 text-[#B42335] dark:text-[#FDA4AF]" />
              )}
              {isCorrect ? t('checkpoint.correct') : t('checkpoint.wrong')}
            </span>
            {!isCorrect ? (
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] px-3 font-bold text-[#B42335] dark:text-[#FDA4AF] underline cursor-pointer inline-flex items-center"
              >
                {t('checkpoint.retry')}
              </button>
            ) : isAlreadyCompleted ? (
              <button
                type="button"
                onClick={() => setIsReviewing(false)}
                className="min-h-[44px] px-3 font-bold text-[#13734D] dark:text-[#64D6A1] underline cursor-pointer inline-flex items-center"
              >
                {t('checkpoint.closeReview')}
              </button>
            ) : null}
          </div>
          <p className="text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
            {isCorrect ? explanation : t('checkpoint.wrongDetail')}
          </p>
        </div>
      )}
    </section>
  );
};
