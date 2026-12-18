import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Trophy, RefreshCw, ArrowRight, Award, RotateCcw, ShieldAlert, GripVertical, X } from 'lucide-react';
import { CourseModule, BankQuestion, QuestionSource, QuizDraftRecord } from '../types';
import { SectionSyncBadge } from './CloudSyncStatus';
import { useTranslation } from '../i18n/translations';
import { localizeQuestion, useContentLocale } from '../i18n/contentRegistry';
import { antiCopyHandlers, useAntiCopyGuard } from '../lib/antiCopy';

interface QuizComponentProps {
  module: CourseModule;
  isCompleted?: boolean;
  savedScore?: number;
  onQuizComplete: (score: number) => void;
  onNextModule?: () => void;
  quizLength?: number;
  savedDraft?: QuizDraftRecord;
  onUpdateQuizDraft?: (draft: QuizDraftRecord) => void;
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

function inferQuestionSource(q: BankQuestion): QuestionSource {
  if (q.source) return q.source;
  if (/-fc\d+$/i.test(q.id)) return 'flashcard';
  if (/-cp\d+$/i.test(q.id) || /-dd\d+$/i.test(q.id)) return 'practice';
  if (/spektrum|diagram|alur|peta|infografis/i.test(q.question)) return 'visual';
  return 'lesson';
}

/**
 * Draw up to `targetCount` questions balanced across available module sources
 * (lesson, visual, flashcard, practice, guide) while keeping drag-drop rounds first.
 */
function selectBalancedQuestions(pool: BankQuestion[], quizLength: number): BankQuestion[] {
  const limit = Math.min(quizLength, pool.length);
  const dragQuestions = pool.filter((q) => q.questionType === 'drag-drop');
  const mcRemaining = Math.max(0, limit - dragQuestions.length);

  const buckets = new Map<QuestionSource, BankQuestion[]>();
  for (const q of pool.filter((item) => item.questionType !== 'drag-drop')) {
    const src = inferQuestionSource(q);
    const list = buckets.get(src) || [];
    list.push(q);
    buckets.set(src, list);
  }

  const orderedQueues = shuffleArray(Array.from(buckets.values())).map((items) => shuffleArray(items));
  const mcSelected: BankQuestion[] = [];
  while (mcSelected.length < mcRemaining) {
    let pickedAny = false;
    for (const queue of orderedQueues) {
      if (mcSelected.length >= mcRemaining) break;
      const nextItem = queue.shift();
      if (nextItem) {
        mcSelected.push(nextItem);
        pickedAny = true;
      }
    }
    if (!pickedAny) break;
  }

  return [...dragQuestions, ...shuffleArray(mcSelected)].slice(0, limit);
}

export const QuizComponent: React.FC<QuizComponentProps> = ({
  module,
  isCompleted = false,
  savedScore,
  onQuizComplete,
  onNextModule,
  quizLength = 10,
  savedDraft,
  onUpdateQuizDraft,
}) => {
  const { t, language } = useTranslation();
  const { enBundle } = useContentLocale();
  const quizStorageKey = `ai_navigator_quiz_session_v5_m${module.id}`;
  const [quizQuestions, setQuizQuestions] = useState<BankQuestion[]>([]);
  const [bankPoolSize, setBankPoolSize] = useState<number>(15);
  const [preparedForModuleId, setPreparedForModuleId] = useState<number | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [dragAnswers, setDragAnswers] = useState<Record<number, Record<string, string>>>({});
  const [selectedDragCardId, setSelectedDragCardId] = useState<string | null>(null);
  const [dragOverSlotId, setDragOverSlotId] = useState<string | null>(null);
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
          const safeDragAnswers = session.dragAnswers && typeof session.dragAnswers === 'object' && !Array.isArray(session.dragAnswers)
            ? session.dragAnswers
            : {};
          setSelectedAnswers(safeAnswers);
          setDragAnswers(safeDragAnswers);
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
        pool = bankModule.questions as BankQuestion[];
      } else {
        pool = (module.content.quiz || []).map((q) => {
          if (q.questionType === 'drag-drop' && q.matchPairs?.length) {
            return {
              id: q.id,
              question: q.question,
              questionType: 'drag-drop' as const,
              matchPairs: q.matchPairs,
              options: q.matchPairs.map((pair) => ({ id: pair.id, text: pair.term })),
              correctOptionId: 'drag-drop',
              explanation: q.explanation,
            };
          }
          return {
            id: q.id,
            question: q.question,
            options: q.options.map((opt, idx) => ({ id: idx.toString(), text: opt })),
            correctOptionId: q.correctAnswer.toString(),
            explanation: q.explanation,
          };
        });
      }

      setBankPoolSize(pool.length);
      const selected = selectBalancedQuestions(pool, quizLength);
      const preparedQuestions = selected.map((q) => ({
        ...q,
        options: shuffleArray(q.options),
        matchPairs: q.matchPairs ? shuffleArray(q.matchPairs) : undefined,
      }));

      if (isCancelled?.()) return;
      setQuizQuestions(preparedQuestions);
      setCurrentQuestionIdx(0);
      setSelectedAnswers({});
      setDragAnswers({});
      setSelectedDragCardId(null);
      setDragOverSlotId(null);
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
          dragAnswers,
          isSubmitted,
        })
      );
    } catch (error) {
      console.warn('Could not save quiz progress:', error);
    }
  }, [bankPoolSize, currentQuestionIdx, dragAnswers, isSubmitted, module.id, preparedForModuleId, quizQuestions, quizStorageKey, selectedAnswers]);

  const emitQuizDraft = (
    nextSelected: Record<number, string>,
    nextDrag: Record<number, Record<string, string>>,
    idx: number
  ) => {
    if (!onUpdateQuizDraft) return;
    const answeredCount =
      Object.keys(nextSelected).length +
      Object.values(nextDrag).filter((m) => m && Object.keys(m).length > 0).length;
    onUpdateQuizDraft({
      selectedAnswers: nextSelected,
      dragAnswers: nextDrag,
      currentQuestionIdx: idx,
      answeredCount,
      updatedAt: new Date().toISOString(),
    });
  };

 const localizedQuestions = React.useMemo(
    () => quizQuestions.map((q) => localizeQuestion(q, language, enBundle)),
    [quizQuestions, language, enBundle]
  );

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

  const safeQuestionIdx = localizedQuestions.length > 0
    ? Math.max(0, Math.min(currentQuestionIdx, localizedQuestions.length - 1))
    : 0;
  const currentQuestion = localizedQuestions[safeQuestionIdx];

  const isQuestionAnswered = (q: BankQuestion, idx: number): boolean => {
    if (q.questionType === 'drag-drop' && q.matchPairs?.length) {
      const placed = dragAnswers[idx] || {};
      return q.matchPairs.every((pair) => Boolean(placed[pair.id]));
    }
    return selectedAnswers[idx] !== undefined;
  };

  const isQuestionCorrect = (q: BankQuestion, idx: number): boolean => {
    if (q.questionType === 'drag-drop' && q.matchPairs?.length) {
      const placed = dragAnswers[idx] || {};
      return q.matchPairs.every((pair) => placed[pair.id] === pair.id);
    }
    return selectedAnswers[idx] === q.correctOptionId;
  };

  const isAnsweredCurrent = isQuestionAnswered(currentQuestion, safeQuestionIdx);
  const allQuestionsAnswered = localizedQuestions.every((q, idx) => isQuestionAnswered(q, idx));

  const handleSelectOption = (optionId: string) => {
    if (isSubmitted) return;
    const nextSelected = {
      ...selectedAnswers,
      [safeQuestionIdx]: optionId,
    };
    setSelectedAnswers(nextSelected);
    emitQuizDraft(nextSelected, dragAnswers, safeQuestionIdx);
  };

  const assignCardToSlot = (slotId: string, cardId: string) => {
    if (isSubmitted || !cardId) return;
    const existing = { ...(dragAnswers[safeQuestionIdx] || {}) };
    for (const [k, v] of Object.entries(existing)) {
      if (v === cardId) delete existing[k];
    }
    existing[slotId] = cardId;
    const nextDrag = { ...dragAnswers, [safeQuestionIdx]: existing };
    setDragAnswers(nextDrag);
    emitQuizDraft(selectedAnswers, nextDrag, safeQuestionIdx);
    setSelectedDragCardId(null);
    setDragOverSlotId(null);
  };

  const removeCardFromSlot = (slotId: string) => {
    if (isSubmitted) return;
    const existing = { ...(dragAnswers[safeQuestionIdx] || {}) };
    delete existing[slotId];
    const nextDrag = { ...dragAnswers, [safeQuestionIdx]: existing };
    setDragAnswers(nextDrag);
    emitQuizDraft(selectedAnswers, nextDrag, safeQuestionIdx);
  };

  const clearCurrentDragSlots = () => {
    if (isSubmitted) return;
    const nextDrag = { ...dragAnswers, [safeQuestionIdx]: {} };
    setDragAnswers(nextDrag);
    emitQuizDraft(selectedAnswers, nextDrag, safeQuestionIdx);
    setSelectedDragCardId(null);
    setDragOverSlotId(null);
  };

  const calculateScore = () => {
    let score = 0;
    quizQuestions.forEach((q, idx) => {
      if (isQuestionCorrect(q, idx)) {
        score += 1;
      }
    });
    return score;
  };

  const handleSubmitQuiz = () => {
    if (isSubmitted || quizQuestions.length === 0 || !allQuestionsAnswered) {
      return;
    }
    setIsSubmitted(true);
    const score = calculateScore();
    const passed = score >= Math.ceil(quizQuestions.length * 0.6);
    if (passed) {
      const normalizedTenScore = Math.round((score / quizQuestions.length) * 10);
      onQuizComplete(normalizedTenScore);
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
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <SectionSyncBadge sectionId={`m${module.id}:quiz`} />
          <span className="text-xs font-mono font-bold text-[#475569] dark:text-[#C0CAD8]">
            {t('quiz.questionCounter', { current: currentQuestionIdx + 1, total: quizQuestions.length })}
          </span>
        </div>
      </div>

      {!isSubmitted ? (
        <div className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[18px] p-5 sm:p-7 space-y-6">
          {isCompleted && (
            <div className="rounded-xl border border-[#13734D]/35 bg-[#13734D]/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-start gap-2 text-[#17212F] dark:text-[#F1F5F9]">
                <CheckCircle2 className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <p className="font-bold text-[#13734D] dark:text-[#64D6A1]">
                    {language === 'en'
                      ? (savedScore !== undefined ? `Module Completed · Saved Score: ${savedScore}/10` : 'Module Marked Completed · Quiz Score Not Recorded Yet')
                      : (savedScore !== undefined ? `Modul Sudah Selesai · Nilai Tersimpan: ${savedScore}/10` : 'Modul Sudah Ditandai Selesai · Nilai Kuis Belum Tercatat')}
                  </p>
                  <p className="text-[#475569] dark:text-[#C0CAD8]">
                    {language === 'en'
                      ? 'You can retake this quiz below to practice or record a higher score, or jump straight to the next module.'
                      : 'Anda tetap bisa mengerjakan ulang kuis di bawah untuk latihan atau mencatat skor lebih tinggi, atau langsung lanjut ke modul berikutnya.'}
                  </p>
                </div>
              </div>
              {onNextModule && (
                <button
                  type="button"
                  onClick={onNextModule}
                  className="min-h-[36px] px-3.5 py-2 rounded-lg bg-[#13734D] hover:bg-[#0f5c3d] text-white font-bold text-xs inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                >
                  <span>{language === 'en' ? 'Next Module' : 'Modul Berikutnya'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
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

          {/* Options Grid OR Drag-and-Drop Board */}
          {currentQuestion.questionType === 'drag-drop' && currentQuestion.matchPairs?.length ? (
            (() => {
              const placedMap = dragAnswers[safeQuestionIdx] || {};
              const placedIds = new Set(Object.values(placedMap));
              const unassignedCards = currentQuestion.options.filter((opt) => !placedIds.has(opt.id));
              const placedCount = Object.keys(placedMap).length;
              const totalSlots = currentQuestion.matchPairs.length;

              return (
                <div className="space-y-5">
                  {/* Source Card Tray */}
                  <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#17212F] dark:text-white">
                          {t('quiz.dragTrayTitle', { placed: placedCount, total: totalSlots })}
                        </p>
                        <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">
                          {t('quiz.dragTrayHint')}
                        </p>
                      </div>
                      {placedCount > 0 && (
                        <button
                          type="button"
                          onClick={clearCurrentDragSlots}
                          className="min-h-[44px] px-3 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-xs font-bold text-[#475569] dark:text-[#C0CAD8] hover:border-[#A94F00] hover:text-[#17212F] dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t('quiz.clearSlots')}</span>
                        </button>
                      )}
                    </div>

                    {unassignedCards.length > 0 ? (
                      <div className="flex flex-wrap gap-2.5">
                        {unassignedCards.map((opt) => {
                          const isActive = selectedDragCardId === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              data-allow-drag="true"
                              draggable
                              aria-pressed={isActive}
                              onDragStart={(e) => {
                                e.dataTransfer.setData('text/plain', opt.id);
                                e.dataTransfer.effectAllowed = 'move';
                                setSelectedDragCardId(opt.id);
                              }}
                              onDragEnd={() => {
                                setDragOverSlotId(null);
                              }}
                              onClick={() =>
                                setSelectedDragCardId((prev) => (prev === opt.id ? null : opt.id))
                              }
                              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-2 cursor-grab active:cursor-grabbing transition-colors focus-visible:outline-2 focus-visible:outline-[#A94F00] ${
                                isActive
                                  ? 'bg-[#FFF3E6] dark:bg-[#FFB034]/25 border-[#A94F00] dark:border-[#FFB034] text-[#8A3F00] dark:text-[#FFD285] ring-2 ring-[#FFB034]/30'
                                  : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white hover:border-[#A94F00] dark:hover:border-[#FFB034]'
                              }`}
                            >
                              <GripVertical className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] shrink-0" aria-hidden="true" />
                              <span>{opt.text}</span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <p className="text-xs font-semibold text-[#13734D] dark:text-[#64D6A1] py-1">
                        {t('quiz.allPlaced')}
                      </p>
                    )}
                  </div>

                  {/* Target Drop Zones */}
                  <div className="grid grid-cols-1 gap-3">
                    {currentQuestion.matchPairs.map((pair, slotIdx) => {
                      const placedCardId = placedMap[pair.id];
                      const placedCard = currentQuestion.options.find((o) => o.id === placedCardId);
                      const isOver = dragOverSlotId === pair.id;
                      const canClickToPlace = Boolean(selectedDragCardId);

                      return (
                        <div
                          key={pair.id}
                          onDragOver={(e) => {
                            e.preventDefault();
                            e.dataTransfer.dropEffect = 'move';
                            if (dragOverSlotId !== pair.id) setDragOverSlotId(pair.id);
                          }}
                          onDragEnter={(e) => {
                            e.preventDefault();
                            setDragOverSlotId(pair.id);
                          }}
                          onDragLeave={(e) => {
                            if (
                              e.relatedTarget instanceof Node &&
                              e.currentTarget.contains(e.relatedTarget)
                            ) {
                              return;
                            }
                            setDragOverSlotId((prev) => (prev === pair.id ? null : prev));
                          }}
                          onDrop={(e) => {
                            e.preventDefault();
                            const cardId = e.dataTransfer.getData('text/plain') || selectedDragCardId;
                            if (cardId) assignCardToSlot(pair.id, cardId);
                          }}
                          className={`rounded-xl border p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 transition-colors ${
                            isOver
                              ? 'border-[#A94F00] dark:border-[#FFB034] bg-[#FFF8F0] dark:bg-[#FFB034]/10'
                              : 'border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230]'
                          }`}
                        >
                          <div className="flex items-start gap-2.5 flex-1 min-w-0">
                            <span className="w-6 h-6 rounded-md bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[11px] font-bold text-[#475569] dark:text-[#C0CAD8] flex items-center justify-center shrink-0 mt-0.5">
                              {slotIdx + 1}
                            </span>
                            <p className="text-xs sm:text-sm text-[#17212F] dark:text-[#F1F5F9] leading-relaxed font-medium">
                              {pair.match}
                            </p>
                          </div>

                          <div className="md:w-64 shrink-0">
                            {placedCard ? (
                              <div className="flex items-center justify-between gap-2 rounded-xl border border-[#A94F00] dark:border-[#FFB034] bg-[#FFF3E6] dark:bg-[#FFB034]/15 pl-3 pr-1.5 py-1 min-h-[44px]">
                                <button
                                  type="button"
                                  data-allow-drag="true"
                                  draggable
                                  onDragStart={(e) => {
                                    e.dataTransfer.setData('text/plain', placedCard.id);
                                    e.dataTransfer.effectAllowed = 'move';
                                    setSelectedDragCardId(placedCard.id);
                                  }}
                                  onDragEnd={() => {
                                    setDragOverSlotId(null);
                                  }}
                                  onClick={() => {
                                    if (selectedDragCardId && selectedDragCardId !== placedCard.id) {
                                      assignCardToSlot(pair.id, selectedDragCardId);
                                    } else {
                                      setSelectedDragCardId((prev) =>
                                        prev === placedCard.id ? null : placedCard.id
                                      );
                                    }
                                  }}
                                  className="flex items-center gap-2 text-left text-xs font-bold text-[#8A3F00] dark:text-[#FFD285] cursor-grab active:cursor-grabbing flex-1 min-w-0 py-1"
                                >
                                  <GripVertical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span className="truncate">{placedCard.text}</span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => removeCardFromSlot(pair.id)}
                                  aria-label={`Lepas ${placedCard.text}`}
                                  className="min-h-[40px] min-w-[40px] rounded-lg text-[#8A3F00] dark:text-[#FFD285] hover:bg-[#A94F00]/10 dark:hover:bg-[#FFB034]/20 flex items-center justify-center shrink-0 cursor-pointer"
                                >
                                  <X className="w-4 h-4" aria-hidden="true" />
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  if (selectedDragCardId) assignCardToSlot(pair.id, selectedDragCardId);
                                }}
                                className={`w-full min-h-[44px] px-3 py-2 rounded-xl border-2 border-dashed text-xs font-semibold transition-colors flex items-center justify-center text-center ${
                                  canClickToPlace
                                    ? 'border-[#A94F00] dark:border-[#FFB034] bg-[#FFF8F0] dark:bg-[#FFB034]/10 text-[#8A3F00] dark:text-[#FFD285] cursor-pointer'
                                    : 'border-[#CBD5E1] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] text-[#64748B] dark:text-[#94A3B8] cursor-default'
                                }`}
                              >
                                {canClickToPlace
                                  ? t('quiz.clickToPlace')
                                  : t('quiz.dropHere')}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="space-y-3">
              {currentQuestion.options.map((opt, optIdx) => {
                const isSelected = selectedAnswers[safeQuestionIdx] === opt.id;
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
          )}

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#D7DEE7] dark:border-[#344154]">
              <button
                type="button"
                onClick={() => {
                  setSelectedDragCardId(null);
                  setDragOverSlotId(null);
                  setCurrentQuestionIdx((prev) => Math.max(0, prev - 1));
                }}
                disabled={currentQuestionIdx === 0}
                className="min-h-[42px] px-5 py-2.5 bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-[#E2E8F0] dark:hover:bg-[#344154] disabled:opacity-40 text-[#17212F] dark:text-white text-xs font-bold rounded-xl border border-[#D7DEE7] dark:border-[#344154] transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {t('quiz.back')}
              </button>

            {currentQuestionIdx < quizQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  setSelectedDragCardId(null);
                  setDragOverSlotId(null);
                  setCurrentQuestionIdx((prev) => prev + 1);
                }}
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
                disabled={!allQuestionsAnswered}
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
            {localizedQuestions.map((q, idx) => {
              const isCorrect = isQuestionCorrect(q, idx);
              const isDragDrop = q.questionType === 'drag-drop' && Boolean(q.matchPairs?.length);
              const userAnsId = selectedAnswers[idx];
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
                  <div className="text-[#475569] dark:text-[#C0CAD8] pl-6 space-y-1.5">
                    {isDragDrop && q.matchPairs ? (
                      <div className="space-y-1.5">
                        {q.matchPairs.map((pair) => {
                          const placedId = dragAnswers[idx]?.[pair.id];
                          const placedTerm = q.options.find((o) => o.id === placedId)?.text ?? '-';
                          const pairOk = placedId === pair.id;
                          return (
                            <div
                              key={pair.id}
                              className="rounded-lg bg-white/80 dark:bg-[#1A2230]/80 border border-[#D7DEE7] dark:border-[#344154] p-2.5 space-y-0.5"
                            >
                              <p className="text-[#17212F] dark:text-white font-medium">{pair.match}</p>
                              <p>
                                {t('quiz.yourPair')}{' '}
                                <strong
                                  className={
                                    pairOk
                                      ? 'text-[#13734D] dark:text-[#64D6A1]'
                                      : 'text-rose-700 dark:text-rose-300'
                                  }
                                >
                                  {placedTerm}
                                </strong>
                                {!pairOk && (
                                  <span className="ml-2 text-[#13734D] dark:text-[#64D6A1] font-bold">
                                    ({t('quiz.correctShort')} {pair.term})
                                  </span>
                                )}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <>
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
                      </>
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
