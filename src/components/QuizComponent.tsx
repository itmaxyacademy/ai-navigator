import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Trophy, RefreshCw, ArrowRight, Award, HelpCircle, RotateCcw, ShieldAlert } from 'lucide-react';
import { CourseModule, BankQuestion } from '../types';
import { useTranslation } from '../i18n/translations';
import { antiCopyHandlers, useAntiCopyGuard } from '../lib/antiCopy';

interface QuizComponentProps {
  module: CourseModule;
  onQuizComplete: (score: number) => void;
  onNextModule?: () => void;
  quizLength?: number;
}

// Utility to shuffle an array
function shuffleArray<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export const QuizComponent: React.FC<QuizComponentProps> = ({
  module,
  onQuizComplete,
  onNextModule,
  quizLength = 10,
}) => {
  const { t } = useTranslation();
  const quizStorageKey = `ai_navigator_quiz_session_v2_m${module.id}`;
  const [quizQuestions, setQuizQuestions] = useState<BankQuestion[]>([]);
  const [bankPoolSize, setBankPoolSize] = useState<number>(15);
  const [preparedForModuleId, setPreparedForModuleId] = useState<number | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadAndPrepareQuestions = async (isCancelled?: () => boolean) => {
    setIsLoading(true);
    setPreparedForModuleId(null);
    try {
      const saved = localStorage.getItem(quizStorageKey);
      if (saved) {
        const session = JSON.parse(saved);
        if (session && typeof session === 'object' && session.version === 2 && Array.isArray(session.questions) && session.questions.length > 0) {
          if (isCancelled?.()) return;
          setQuizQuestions(session.questions);
          if (typeof session.bankPoolSize === 'number') {
            setBankPoolSize(session.bankPoolSize);
          }
          const rawIdx = typeof session.currentQuestionIdx === 'number' && Number.isFinite(session.currentQuestionIdx) ? session.currentQuestionIdx : 0;
          setCurrentQuestionIdx(Math.max(0, Math.min(rawIdx, session.questions.length - 1)));
          const safeAnswers = session.selectedAnswers && typeof session.selectedAnswers === 'object' && !Array.isArray(session.selectedAnswers)
            ? session.selectedAnswers
            : {};
          setSelectedAnswers(safeAnswers);
          setIsSubmitted(Boolean(session.isSubmitted));
          setPreparedForModuleId(module.id);
          return;
        }
      }
      // Lazy load JSON
      const { default: QUESTION_BANK } = await import('../data/questionBank.json');
      
      const bankModule = QUESTION_BANK.modules.find((m: any) => m.moduleId === module.id);
      let pool: BankQuestion[] = [];

      if (bankModule && bankModule.questions.length > 0) {
        pool = bankModule.questions;
      } else {
        pool = (module.content.quiz || []).map((q) => ({
          id: q.id,
          question: q.question,
          options: q.options.map((opt, idx) => ({ id: idx.toString(), text: opt })),
          correctOptionId: q.correctAnswer.toString(),
          explanation: q.explanation,
        }));
      }

      setBankPoolSize(pool.length);
      const shuffledPool = shuffleArray(pool);
      const selected = shuffledPool.slice(0, Math.min(quizLength, shuffledPool.length));
      const preparedQuestions = selected.map((q) => ({
        ...q,
        options: shuffleArray(q.options),
      }));

      if (isCancelled?.()) return;
      setQuizQuestions(preparedQuestions);
      setCurrentQuestionIdx(0);
      setSelectedAnswers({});
      setIsSubmitted(false);
      setPreparedForModuleId(module.id);
    } catch (error) {
      console.error("Failed to load question bank:", error);
    } finally {
      if (!isCancelled?.()) {
        setIsLoading(false);
      }
    }
  };

  useEffect(() => {
    let cancelled = false;
    loadAndPrepareQuestions(() => cancelled);
    return () => {
      cancelled = true;
    };
  }, [module.id, quizLength]);

  useAntiCopyGuard(!isLoading && quizQuestions.length > 0);

  useEffect(() => {
    if (preparedForModuleId !== module.id || quizQuestions.length === 0) return;
    try {
      localStorage.setItem(
        quizStorageKey,
        JSON.stringify({
          version: 2,
          questions: quizQuestions,
          bankPoolSize,
          currentQuestionIdx,
          selectedAnswers,
          isSubmitted,
        })
      );
    } catch (error) {
      console.warn('Could not save quiz progress:', error);
    }
  }, [bankPoolSize, currentQuestionIdx, isSubmitted, module.id, preparedForModuleId, quizQuestions, quizStorageKey, selectedAnswers]);

 useEffect(() => {
 if (isSubmitted || preparedForModuleId !== module.id) return;
 const warnBeforeLeaving = (event: BeforeUnloadEvent) => {
 event.preventDefault();
 event.returnValue = '';
 };
 window.addEventListener('beforeunload', warnBeforeLeaving);
 return () => window.removeEventListener('beforeunload', warnBeforeLeaving);
 }, [isSubmitted, module.id, preparedForModuleId]);

  // Wait until questions are prepared
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4 animate-pulse">
        <RefreshCw className="w-10 h-10 text-amber-500 animate-spin" />
        <p className="text-slate-500 dark:text-slate-400 font-semibold">{t('quiz.loading')}</p>
      </div>
    );
  }
  
  if (quizQuestions.length === 0) return null;

  const safeQuestionIdx = quizQuestions.length > 0
    ? Math.max(0, Math.min(currentQuestionIdx, quizQuestions.length - 1))
    : 0;
  const currentQuestion = quizQuestions[safeQuestionIdx];
  const isAnsweredCurrent = selectedAnswers[safeQuestionIdx] !== undefined;

  const handleSelectOption = (optionId: string) => {
    if (isSubmitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIdx]: optionId,
    });
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctOptionId) {
        score += 1;
      }
    });
    return score;
  };

  const handleSubmitQuiz = () => {
    if (isSubmitted || quizQuestions.length === 0 || Object.keys(selectedAnswers).length < quizQuestions.length) {
      return;
    }
    setIsSubmitted(true);
    const score = calculateScore();
    const passed = score >= Math.ceil(quizQuestions.length * 0.6);
    if (passed) {
      onQuizComplete(score);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // ignore
      }
    }
  };

  const handleRestart = () => {
    // Reshuffle on restart for a completely new quiz experience
 localStorage.removeItem(quizStorageKey);
    loadAndPrepareQuestions();
  };

  const score = calculateScore();
  const isPassed = score >= Math.ceil(quizQuestions.length * 0.6);

  return (
    <div {...antiCopyHandlers} className="select-none space-y-6 text-[#17212F] dark:text-[#F1F5F9]">
      {/* Calm Assessment Header */}
      <div className="pb-5 border-b border-[#D7DEE7] dark:border-[#344154] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
            {t('quiz.partLabel')} {module.id}
          </p>
          <h2 className="text-2xl font-bold text-[#17212F] dark:text-white tracking-tight">
            {module.title}
          </h2>
        </div>
        <span className="text-xs font-mono font-bold text-[#475569] dark:text-[#C0CAD8] shrink-0">
          {t('quiz.questionCounter', { current: currentQuestionIdx + 1, total: quizQuestions.length })}
        </span>
      </div>

      {!isSubmitted ? (
        /* Active Question Card */
        <div className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[18px] p-5 sm:p-7 space-y-6">
          <div role="note" className="rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-xs text-[#475569] dark:text-[#C0CAD8] space-y-1">
            <p className="font-bold text-[#17212F] dark:text-white flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
              <span>
                {t('quiz.minScoreRule', { min: Math.ceil(quizQuestions.length * 0.6), total: quizQuestions.length })}
              </span>
            </p>
            <p>
              {t('quiz.refreshWarning')}
            </p>
            <p className="font-medium text-[#8A4B00] dark:text-[#FFC15C]">
              {t('quiz.antiCopyNotice')}
            </p>
          </div>
          {/* Question Title */}
          <div className="space-y-2 pb-3 border-b border-[#D7DEE7] dark:border-[#344154]">
            <h3 className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white leading-relaxed">
              {currentQuestionIdx + 1}. {currentQuestion.question}
            </h3>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt, optIdx) => {
              const isSelected = selectedAnswers[currentQuestionIdx] === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border text-xs sm:text-sm font-medium transition-colors flex items-center justify-between min-h-[3.75rem] h-auto cursor-pointer ${
                    isSelected
                      ? 'bg-amber-50 dark:bg-amber-950/50 border-[#A94F00] dark:border-[#FFB034] text-[#17212F] dark:text-white font-semibold'
                      : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D]'
                  }`}
                >
                  <span className="flex items-start gap-3.5 w-full">
                    <span
                      className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 border mt-0.5 ${
                        isSelected
                          ? 'bg-[#FFB034] text-[#17212F] border-[#FFB034]'
                          : 'bg-[#F8FAFC] dark:bg-[#222D3D] text-[#475569] dark:text-[#C0CAD8] border-[#D7DEE7] dark:border-[#344154]'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="break-words whitespace-normal leading-relaxed flex-1 pt-0.5">{opt.text}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#D7DEE7] dark:border-[#344154]">
            <button
              type="button"
              onClick={() => setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentQuestionIdx === 0}
              className="min-h-[42px] px-5 py-2.5 bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-[#E2E8F0] dark:hover:bg-[#344154] disabled:opacity-40 text-[#17212F] dark:text-white text-xs font-bold rounded-xl border border-[#D7DEE7] dark:border-[#344154] transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              {t('quiz.back')}
            </button>

            {currentQuestionIdx < quizQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentQuestionIdx((prev) => prev + 1)}
                disabled={!isAnsweredCurrent}
                className="min-h-[42px] px-6 py-2.5 bg-[#FFB034] hover:bg-amber-400 text-[#17212F] disabled:opacity-40 text-xs font-bold rounded-xl flex items-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <span>{t('quiz.nextQuestion')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmitQuiz}
                disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                className="min-h-[44px] px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-xs sm:text-sm rounded-xl flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed transition-colors"
              >
                <span>{t('quiz.submit')}</span>
                <Award className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Quiz Results Card */
        <div className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[18px] p-6 sm:p-8 space-y-6 text-center text-[#17212F] dark:text-[#F1F5F9]">
          <div
            className={`w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto ${
              isPassed
                ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70 text-[#13734D] dark:text-[#64D6A1]'
                : 'bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800/70 text-[#A94F00] dark:text-[#FFC15C]'
            }`}
          >
            <Trophy className="w-7 h-7" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-bold text-[#17212F] dark:text-white tracking-tight">
              {isPassed ? t('quiz.passedTitle') : t('quiz.failedTitle')}
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8]">
              {t('quiz.scoreLabel')}{' '}
              <strong className="text-[#A94F00] dark:text-[#FFC15C] text-base font-bold tabular-nums">
                {score} / {quizQuestions.length}
              </strong>{' '}
              {t('quiz.correctSuffix')} ({Math.round((score / quizQuestions.length) * 100)}%)
            </p>
          </div>

          {/* Question Review Breakdown */}
          <div className="space-y-4 text-left border-t border-[#D7DEE7] dark:border-[#344154] pt-5">
            <h4 className="text-xs font-bold text-[#475569] dark:text-[#C0CAD8]">
              {t('quiz.reviewHeading')}
            </h4>
            {quizQuestions.map((q, idx) => {
              const userAnsId = selectedAnswers[idx];
              const isCorrect = userAnsId === q.correctOptionId;
              const userAnsText = q.options.find((o) => o.id === userAnsId)?.text;
              const correctAnsText = q.options.find((o) => o.id === q.correctOptionId)?.text;

              return (
                <div
                  key={q.id}
                  className={`p-4 sm:p-5 rounded-xl border text-xs space-y-2.5 ${
                    isCorrect
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60'
                      : 'bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60'
                  }`}
                >
                  <div className="flex items-start gap-2.5 font-bold text-[#17212F] dark:text-white leading-relaxed">
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <span>{idx + 1}. {q.question}</span>
                  </div>
                  <div className="text-[#475569] dark:text-[#C0CAD8] pl-6 space-y-1">
                    <div>
                      {t('quiz.yourAnswer')}{' '}
                      <strong
                        className={
                          isCorrect
                            ? 'text-[#13734D] dark:text-[#64D6A1] font-bold'
                            : 'text-rose-700 dark:text-rose-300 font-bold'
                        }
                      >
                        {userAnsText}
                      </strong>
                    </div>
                    {!isCorrect && (
                      <div className="text-[#13734D] dark:text-[#64D6A1] font-bold mt-0.5">
                        {t('quiz.correctAnswer')} {correctAnsText}
                      </div>
                    )}
                    <div className="text-xs text-[#475569] dark:text-[#C0CAD8] mt-2 bg-white dark:bg-[#1A2230] p-3 rounded-lg border border-[#D7DEE7] dark:border-[#344154] leading-relaxed">
                      <span className="font-bold text-[#17212F] dark:text-white">{t('quiz.explanation')}</span>
                      {q.explanation.replace(/^(benar(?: sekali)?|tepat(?: sekali)?|sangat baik)!?\s*/i, '')}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-5 border-t border-[#D7DEE7] dark:border-[#344154]">
            <button
              type="button"
              onClick={handleRestart}
              className="w-full sm:w-auto min-h-[44px] px-6 py-2.5 bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-[#E2E8F0] dark:hover:bg-[#344154] text-[#17212F] dark:text-white text-xs font-bold rounded-xl border border-[#D7DEE7] dark:border-[#344154] flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
              <span>{t('quiz.restart')}</span>
            </button>

            {isPassed && onNextModule && (
              <button
                type="button"
                onClick={onNextModule}
                className="w-full sm:w-auto min-h-[44px] px-7 py-2.5 bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs sm:text-sm rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <span>{t('quiz.nextModule')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
