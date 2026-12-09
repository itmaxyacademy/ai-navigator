import React, { useState } from 'react';
import { ArrowRight, Copy, Check } from 'lucide-react';
import { CourseModule } from '../types';
import { MiniQuizCheckpoint } from './MiniQuizCheckpoint';
import { LessonSectionDiagram } from './LessonSectionDiagram';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { useTranslation } from '../i18n/translations';

interface PromptingGuideSectionProps {
  module: CourseModule;
  onAdvanceToQuiz: () => void;
  canAdvance?: boolean;
  completedCheckpoints?: string[];
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
}

export const PromptingGuideSection: React.FC<PromptingGuideSectionProps> = ({
  module,
  onAdvanceToQuiz,
  canAdvance = true,
  completedCheckpoints,
  onCompleteCheckpoint,
}) => {
  const { language, t } = useTranslation();
  const guide = module.content.promptingGuide;
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const promptingQuestion = getSectionCheckpointQuestion(module, 'prompting', language);

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard?.writeText(text)?.catch(() => {});
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  if (!guide) {
    return (
      <div className="p-6 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-sm text-[#475569] dark:text-[#C0CAD8]">
        {language === 'en'
          ? 'Practice guide for this module is not available yet.'
          : 'Panduan praktik untuk modul ini belum tersedia.'}
      </div>
    );
  }

  return (
    <article className="space-y-10 text-[#17212F] dark:text-[#F1F5F9]">
      {/* Editorial Header */}
      <header className="space-y-3 pb-8 border-b border-[#D7DEE7] dark:border-[#344154]">
        <p className="text-xs font-semibold text-[#A94F00] dark:text-[#FFC15C]">
          {t('guide.partLabel')}
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17212F] dark:text-white">
          {t('guide.effectivePractice')}: {guide.llmName}
        </h2>
        <p className="font-reading text-[15px] sm:text-base text-[#475569] dark:text-[#C0CAD8] leading-[1.7]">
          {guide.summary}
        </p>
        <p className="text-xs sm:text-[13px] font-medium text-[#475569] dark:text-[#C0CAD8] bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] rounded-xl px-3.5 py-2.5">
          {language === 'en'
            ? `Connecting from the simulation lab: translate those behaviors into core rules (01), copy-ready templates (02), and the final checkpoint (03) before the Quiz.`
            : `Menyambung dari tahap Simulasi: terapkan temuan praktik tadi menjadi prinsip inti (01), contoh prompt siap pakai (02), dan checkpoint akhir (03) sebelum Kuis.`}
        </p>
      </header>

      {/* Best Practices: Connected Timeline List */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
              01
            </span>
            <h3 className="text-lg font-bold text-[#17212F] dark:text-white shrink-0">
              {t('guide.corePrinciples')}
            </h3>
            <div className="flex-1 h-px bg-[#D7DEE7] dark:bg-[#344154]" aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] pl-9">
            {language === 'en'
              ? `Key guardrails to apply before drafting prompts in ${guide.llmName}.`
              : `Pegangan utama sebelum Anda menyusun atau menyesuaikan prompt untuk ${module.title}.`}
          </p>
        </div>
        <ol className="relative space-y-3 pl-4">
          <div
            className="absolute left-[29px] top-4 bottom-4 w-px bg-[#D7DEE7] dark:bg-[#344154]"
            aria-hidden="true"
          />
          {guide.bestPractices.map((practice, idx) => (
            <li
              key={idx}
              className="relative flex items-start gap-4 p-3.5 rounded-xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[15px] leading-[1.7] text-[#475569] dark:text-[#C0CAD8]"
            >
              <span className="relative z-10 w-7 h-7 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-700 font-mono text-xs font-bold text-[#A94F00] dark:text-[#FFC15C] flex items-center justify-center shrink-0 tabular-nums">
                0{idx + 1}
              </span>
              <span className="font-reading">{practice}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Prompt Examples */}
      <section className="space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
              02
            </span>
            <h3 className="text-lg font-bold text-[#17212F] dark:text-white shrink-0">
              {t('guide.readyExamples')}
            </h3>
            <div className="flex-1 h-px bg-[#D7DEE7] dark:bg-[#344154]" aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] pl-9">
            {language === 'en'
              ? 'Applying the core principles above into copy-ready templates and field notes:'
              : 'Menerapkan prinsip-prinsip pada Bagian 01 ke dalam skenario kerja dan template siap salin:'}
          </p>
        </div>

        <LessonSectionDiagram
          moduleId={module.id}
          diagramKey={`guide-${module.id}`}
        />

        <div className="space-y-6">
          {guide.tips.map((tip, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154]"
            >
              <div className="h-1 w-full bg-[#FFB034]" aria-hidden="true" />
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#D7DEE7] dark:border-[#344154]">
                  <h4 className="text-base font-bold text-[#17212F] dark:text-white">
                    {tip.title}
                  </h4>
                  <span className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]">
                    {tip.featureName}
                  </span>
                </div>

                <p className="font-reading text-sm sm:text-[15px] text-[#475569] dark:text-[#C0CAD8] leading-[1.7]">
                  {tip.explanation}
                </p>

                <div className="rounded-xl overflow-hidden border border-[#344154] bg-[#111722]">
                  <div className="px-3.5 py-2 bg-[#1A2230] border-b border-[#344154] flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[#C0CAD8]">
                      {t('guide.promptTemplate')}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(tip.promptExample, index)}
                      className="min-h-[44px] px-3 py-1 rounded-lg border border-[#344154] bg-[#222D3D] hover:border-[#FFB034] focus-visible:outline-2 focus-visible:outline-[#FFB034] text-xs font-semibold text-[#F1F5F9] flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#64D6A1]" />
                          <span>{t('guide.copied')}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>{t('guide.copy')}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <pre className="p-4 text-[#F1F5F9] font-mono text-xs sm:text-[13px] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                    {tip.promptExample}
                  </pre>
                </div>

                <div className="font-reading pl-3.5 py-1.5 border-l-3 border-[#FFB034] bg-amber-50/40 dark:bg-amber-950/20 rounded-r-lg text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8]">
                  <strong className="text-[#17212F] dark:text-white">{t('guide.practicalNote')}</strong>
                  {tip.proTip}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {onCompleteCheckpoint && (
        <section className="space-y-4">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
                03
              </span>
              <h3 className="text-lg font-bold text-[#17212F] dark:text-white shrink-0">
                {language === 'en' ? 'Quiz Readiness Checkpoint' : 'Checkpoint Persiapan Kuis'}
              </h3>
              <div className="flex-1 h-px bg-[#D7DEE7] dark:bg-[#344154]" aria-hidden="true" />
            </div>
            <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] pl-9">
              {language === 'en'
                ? `Verify your grasp of these templates to start the Final Quiz for ${module.title}.`
                : `Pastikan pola penggunaan prompt di atas sudah dipahami untuk membuka Kuis Akhir ${module.title}.`}
            </p>
          </div>
          <MiniQuizCheckpoint
            checkpointId={promptingQuestion.id}
            title={promptingQuestion.title}
            question={promptingQuestion}
            completedCheckpoints={completedCheckpoints}
            onCompleteCheckpoint={onCompleteCheckpoint}
          />
        </section>
      )}

      {/* Clean Footer CTA */}
      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#D7DEE7] dark:border-[#344154]">
        <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
          {canAdvance
            ? (language === 'en'
                ? `Practice guide complete. Start the Final Quiz to test Material + Lab + Prompting together.`
                : `Panduan praktik selesai. Lanjut ke Kuis Akhir untuk menguji pemahaman Materi, Simulasi, dan Prompting secara utuh.`)
            : t('guide.lockedQuiz')}
        </p>
        <button
          onClick={onAdvanceToQuiz}
          disabled={!canAdvance}
          className="min-h-[44px] w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FFB034] hover:bg-amber-400 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-[#17212F] dark:disabled:text-slate-400 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
        >
          <span>{t('guide.startQuiz')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
};
