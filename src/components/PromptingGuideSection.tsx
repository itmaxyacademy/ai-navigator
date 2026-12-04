import React, { useState } from 'react';
import { ArrowRight, Copy, Check } from 'lucide-react';
import { CourseModule } from '../types';
import { MiniQuizCheckpoint } from './MiniQuizCheckpoint';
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
  const { t } = useTranslation();
  const guide = module.content.promptingGuide;
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const promptingQuestion = getSectionCheckpointQuestion(module, 'prompting');

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard?.writeText(text)?.catch(() => {});
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  if (!guide) {
    return (
      <div className="p-6 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-sm text-[#475569] dark:text-[#C0CAD8]">
        Panduan praktik untuk modul ini belum tersedia.
      </div>
    );
  }

  return (
    <article className="space-y-10 text-[#17212F] dark:text-[#F1F5F9]">
      {/* Editorial Header */}
      <header className="space-y-3 pb-8 border-b border-[#D7DEE7] dark:border-[#344154]">
        <p className="text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
          {t('guide.partLabel')}
        </p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#17212F] dark:text-white">
          {t('guide.effectivePractice')}: {guide.llmName}
        </h2>
        <p className="text-[15px] sm:text-base text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
          {guide.summary}
        </p>
      </header>

      {/* Best Practices: Clean Numbered List */}
      <section className="space-y-4">
        <h3 className="text-lg font-bold text-[#17212F] dark:text-white">
          {t('guide.corePrinciples')}
        </h3>
        <ol className="divide-y divide-[#D7DEE7] dark:divide-[#344154] border-y border-[#D7DEE7] dark:border-[#344154]">
          {guide.bestPractices.map((practice, idx) => (
            <li key={idx} className="py-4 flex items-start gap-4 text-[15px] leading-relaxed text-[#475569] dark:text-[#C0CAD8]">
              <span className="font-mono text-xs font-bold text-[#A94F00] dark:text-[#FFC15C] pt-1 shrink-0 w-6">
                0{idx + 1}
              </span>
              <span>{practice}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Prompt Examples */}
      <section className="space-y-6">
        <h3 className="text-lg font-bold text-[#17212F] dark:text-white">
          {t('guide.readyExamples')}
        </h3>

        <div className="space-y-6">
          {guide.tips.map((tip, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-bold text-[#17212F] dark:text-white">
                  {tip.title}
                </h4>
                <span className="text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
                  {tip.featureName}
                </span>
              </div>

              <p className="text-sm sm:text-[15px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                {tip.explanation}
              </p>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
                    {t('guide.promptTemplate')}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(tip.promptExample, index)}
                    className="min-h-[36px] px-3 py-1 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-amber-50 dark:hover:bg-amber-950/30 text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1]" />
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

                <pre className="p-4 rounded-xl bg-[#111722] text-[#F1F5F9] border border-[#344154] font-mono text-xs sm:text-[13px] whitespace-pre-wrap leading-relaxed overflow-x-auto">
                  {tip.promptExample}
                </pre>
              </div>

              <div className="pl-3.5 border-l-2 border-[#A94F00] dark:border-[#FFC15C] text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8]">
                <strong className="text-[#17212F] dark:text-white">{t('guide.practicalNote')}</strong>
                {tip.proTip}
              </div>
            </div>
          ))}
        </div>
      </section>

      {onCompleteCheckpoint && (
        <MiniQuizCheckpoint
          checkpointId={promptingQuestion.id}
          title={promptingQuestion.title}
          question={promptingQuestion}
          completedCheckpoints={completedCheckpoints}
          onCompleteCheckpoint={onCompleteCheckpoint}
        />
      )}

      {/* Clean Footer CTA */}
      <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#D7DEE7] dark:border-[#344154]">
        <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
          {canAdvance
            ? t('guide.readyQuiz')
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
