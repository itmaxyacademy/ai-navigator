import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, Trophy, RefreshCw, ArrowRight, Award, HelpCircle, RotateCcw, ShieldAlert } from 'lucide-react';
import { CourseModule, BankQuestion } from '../types';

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
 const quizStorageKey = `ai_navigator_quiz_session_v1_m${module.id}`;
  const [quizQuestions, setQuizQuestions] = useState<BankQuestion[]>([]);
 const [preparedForModuleId, setPreparedForModuleId] = useState<number | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const loadAndPrepareQuestions = async () => {
    setIsLoading(true);
 setPreparedForModuleId(null);
    try {
 const saved = localStorage.getItem(quizStorageKey);
 if (saved) {
 const session = JSON.parse(saved);
 if (session.version === 1 && Array.isArray(session.questions) && session.questions.length > 0) {
 setQuizQuestions(session.questions);
 setCurrentQuestionIdx(Math.min(session.currentQuestionIdx || 0, session.questions.length - 1));
 setSelectedAnswers(session.selectedAnswers || {});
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

      const shuffledPool = shuffleArray(pool);
      const selected = shuffledPool.slice(0, quizLength);
      const preparedQuestions = selected.map(q => ({
        ...q,
        options: shuffleArray(q.options)
      }));

      setQuizQuestions(preparedQuestions);
      setCurrentQuestionIdx(0);
      setSelectedAnswers({});
      setIsSubmitted(false);
 setPreparedForModuleId(module.id);
    } catch (error) {
      console.error("Failed to load question bank:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadAndPrepareQuestions();
  }, [module.id, quizLength]);

 useEffect(() => {
 if (preparedForModuleId !== module.id || quizQuestions.length === 0) return;
 try {
 localStorage.setItem(quizStorageKey, JSON.stringify({ version: 1, questions: quizQuestions, currentQuestionIdx, selectedAnswers, isSubmitted }));
 } catch (error) {
 console.warn('Could not save quiz progress:', error);
 }
 }, [currentQuestionIdx, isSubmitted, module.id, preparedForModuleId, quizQuestions, quizStorageKey, selectedAnswers]);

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
        <p className="text-slate-500 dark:text-slate-400 font-semibold">Mempersiapkan Soal Kuis...</p>
      </div>
    );
  }
  
  if (quizQuestions.length === 0) return null;

  const currentQuestion = quizQuestions[currentQuestionIdx];
  const isAnsweredCurrent = selectedAnswers[currentQuestionIdx] !== undefined;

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
    setIsSubmitted(true);
    const score = calculateScore();
    // Normalize score to percentage if total differs, or pass absolute correct count.
    // The previous app used absolute correct count out of standard 3 questions.
    // Now that length varies, we pass the absolute count, but let's ensure onQuizComplete handles it.
    // However, badges might expect scores out of something.
    // Wait, onQuizComplete receives `score`. In `App.tsx`, it's stored as absolute.
    onQuizComplete(score);

    // Trigger confetti if passed (60%+)
    if (score >= Math.ceil(quizQuestions.length * 0.6)) {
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
    <div className="space-y-6 max-w-3xl mx-auto text-slate-900 dark:text-slate-100">
      {/* Top Banner (Dark Navy matching Roadmap Group Banner) */}
      <div className="bg-[#0d1322] border border-slate-800 rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl text-white">
        <div>
          <span className="px-3.5 py-1 rounded-full text-[11px] font-black bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm">
            Bagian 4 Dari 4: Evaluasi &amp; Kuis Pemahaman
          </span>
          <h2 className="text-lg sm:text-xl font-black text-white mt-1.5">
            Kuis Modul {module.id}: {module.title}
          </h2>
        </div>
        <div className="sm:text-right">
          <span className="text-xs text-amber-300 bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 font-mono font-bold">
            Soal {currentQuestionIdx + 1} / {quizQuestions.length}
          </span>
        </div>
      </div>

      {!isSubmitted ? (
        /* Active Question Card */
        <div className="bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm text-slate-900 dark:text-slate-100">
 <div role="note" className="rounded-2xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 text-xs text-amber-950 dark:text-amber-100 space-y-2">
 <p><strong>Nilai minimum untuk lanjut adalah 6/10.</strong> Jika nilai di bawah itu, ulangi kuis sampai mencapai nilai minimum.</p>
 <p className="flex items-start gap-2"><ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" /><span>Progres tersimpan otomatis. Jika meninggalkan halaman, browser akan meminta konfirmasi terlebih dahulu.</span></p>
 </div>
          {/* Question Title */}
          <div className="space-y-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-xs font-black text-amber-600 dark:text-amber-400 flex items-center gap-1.5 uppercase tracking-wider">
              <HelpCircle className="w-4 h-4" /> Soal Nomor {currentQuestionIdx + 1}
            </span>
            <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white leading-relaxed">
              {currentQuestion.question}
            </h3>
          </div>

          {/* Options Grid */}
          <div className="space-y-3">
            {currentQuestion.options.map((opt, optIdx) => {
              const isSelected = selectedAnswers[currentQuestionIdx] === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left p-4 sm:p-4.5 rounded-2xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between min-h-[4rem] h-auto cursor-pointer ${
                    isSelected
                      ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-400 dark:border-amber-500 text-slate-900 dark:text-amber-200 ring-2 ring-amber-400/30 shadow-xs font-bold'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-amber-300 dark:hover:border-amber-500 hover:bg-slate-50/80 dark:hover:bg-slate-800/80'
                  }`}
                >
                  <span className="flex items-start gap-3.5 w-full">
                    <span
                      className={`w-7 h-7 rounded-xl font-black text-xs flex items-center justify-center shrink-0 border mt-0.5 shadow-xs ${
                        isSelected
                          ? 'bg-[#ffb034] text-slate-950 border-[#ffb034]'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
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
          <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setCurrentQuestionIdx((prev) => Math.max(0, prev - 1))}
              disabled={currentQuestionIdx === 0}
              className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl border border-slate-200 dark:border-slate-700 transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs"
            >
              Kembali
            </button>

            {currentQuestionIdx < quizQuestions.length - 1 ? (
              <button
                onClick={() => setCurrentQuestionIdx((prev) => prev + 1)}
                disabled={!isAnsweredCurrent}
                className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white dark:bg-[#ffb034] dark:hover:bg-[#e09b2d] dark:text-slate-950 disabled:opacity-40 text-xs font-bold rounded-xl flex items-center gap-2 shadow-xs transition-all cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Pertanyaan Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                className="px-7 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed active:scale-95 transition-all"
              >
                <span>Selesaikan Kuis &amp; Kirim</span>
                <Award className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Quiz Results Card */
        <div className="bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 text-center shadow-sm animate-fadeIn text-slate-900 dark:text-slate-100">
          <div className="w-16 h-16 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 flex items-center justify-center mx-auto text-amber-500 shadow-sm">
            <Trophy className="w-8 h-8 animate-bounce" />
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-900 dark:text-white">
              {isPassed ? 'Luar Biasa! Anda Lulus Kuis' : 'Tetap Semangat! Coba Ulangi Kuis'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Skor Anda: <strong className="text-amber-600 dark:text-amber-400 text-base font-black">{score} / {quizQuestions.length}</strong> Benar ({Math.round((score / quizQuestions.length) * 100)}%)
            </p>
          </div>

          {/* Question Review Breakdown */}
          <div className="space-y-4 text-left border-t border-slate-100 dark:border-slate-800 pt-5">
            <h4 className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">Pembahasan Kunci Jawaban:</h4>
            {quizQuestions.map((q, idx) => {
              const userAnsId = selectedAnswers[idx];
              const isCorrect = userAnsId === q.correctOptionId;
              const userAnsText = q.options.find(o => o.id === userAnsId)?.text;
              const correctAnsText = q.options.find(o => o.id === q.correctOptionId)?.text;
              
              return (
                <div
                  key={q.id}
                  className={`p-4 sm:p-5 rounded-2xl border text-xs space-y-2.5 shadow-xs ${
                    isCorrect
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/60'
                      : 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/60'
                  }`}
                >
                  <div className="flex items-start gap-2.5 font-bold text-slate-900 dark:text-white leading-relaxed">
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    )}
                    <span>{idx + 1}. {q.question}</span>
                  </div>
                  <div className="text-slate-700 dark:text-slate-300 pl-6.5 space-y-1">
                    <div>Jawaban Anda: <strong className={isCorrect ? 'text-emerald-700 dark:text-emerald-300 font-bold' : 'text-rose-700 dark:text-rose-300 font-bold'}>{userAnsText}</strong></div>
                    {!isCorrect && (
                      <div className="text-emerald-700 dark:text-emerald-300 font-bold mt-0.5">
                        Jawaban Benar: {correctAnsText}
                      </div>
                    )}
                    <div className="text-[11px] text-slate-600 dark:text-slate-300 italic mt-2 bg-white dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800 leading-relaxed shadow-xs">
                      <span className="font-bold text-slate-800 dark:text-slate-200 not-italic">Penjelasan: </span>
                      {q.explanation}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-5 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={handleRestart}
              className="w-full sm:w-auto px-6 py-3.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs"
            >
              <RotateCcw className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Ulangi Kuis Modul Ini</span>
            </button>

            {isPassed && onNextModule && (
              <button
                onClick={onNextModule}
                className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.02]"
              >
                <span>Lanjut ke Modul Berikutnya</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
