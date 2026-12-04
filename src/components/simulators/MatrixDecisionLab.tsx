import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, ShieldCheck, ArrowRight, RotateCcw } from 'lucide-react';
import { MATRIX_LAB_CONFIGS } from '../../data/simulatorScenarios';

interface MatrixDecisionLabProps {
  moduleId: number;
  onInteract?: () => void;
}

export const MatrixDecisionLab: React.FC<MatrixDecisionLabProps> = ({ moduleId, onInteract }) => {
  const config = MATRIX_LAB_CONFIGS[moduleId];
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedByScenario, setSelectedByScenario] = useState<Record<string, string>>({});

  const shuffledScenarios = useMemo(() => {
    if (!config) return [];
    return config.scenarios.map((sc) => {
      const opts = [...sc.options];
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      return { ...sc, options: opts };
    });
  }, [config, moduleId]);

  if (!config || shuffledScenarios.length === 0) {
    return (
      <div className="p-5 rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-xs text-[#475569] dark:text-[#C0CAD8]">
        Skenario latihan untuk modul ini belum tersedia.
      </div>
    );
  }

  const scenario = shuffledScenarios[Math.min(scenarioIdx, shuffledScenarios.length - 1)];
  const pickedId = selectedByScenario[scenario.id];
  const pickedOption = scenario.options.find((o) => o.id === pickedId);
  const completedCount = shuffledScenarios.filter((s) => {
    const pick = selectedByScenario[s.id];
    return s.options.some((o) => o.id === pick && o.isOptimal);
  }).length;

  return (
    <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#F8FAFC] dark:bg-[#222D3D] border-b border-[#D7DEE7] dark:border-[#344154] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
          <div>
            <div className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">{config.labTitle}</div>
            <div className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">{config.labSubtitle}</div>
          </div>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9]">
          Tepat: {completedCount}/{shuffledScenarios.length}
        </span>
      </div>

      {/* Scenario tabs */}
      <div className="px-5 pt-4 flex flex-wrap gap-2">
        {shuffledScenarios.map((sc, idx) => {
          const pick = selectedByScenario[sc.id];
          const isSolved = sc.options.some((o) => o.id === pick && o.isOptimal);
          const isActive = idx === scenarioIdx;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => setScenarioIdx(idx)}
              className={`min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                  : isSolved
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                  : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
              }`}
            >
              {isSolved ? '✓ ' : ''}Kasus {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="p-5 space-y-4 text-xs">
        <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154] space-y-2">
          <h4 className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">{scenario.title}</h4>
          <p className="text-[#475569] dark:text-[#C0CAD8] leading-relaxed">{scenario.inputSummary}</p>
          {scenario.sanitizedVersion && (
            <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-mono text-[11px]">
              {scenario.sanitizedVersion}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="font-bold text-[#17212F] dark:text-[#F1F5F9]">{scenario.questionPrompt}</div>
          <div className="space-y-2">
            {scenario.options.map((opt) => {
              const isSelected = pickedId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    const nextSelected = { ...selectedByScenario, [scenario.id]: opt.id };
                    setSelectedByScenario(nextSelected);
                    const nextCompletedCount = shuffledScenarios.filter((s) =>
                      s.options.some((o) => o.id === nextSelected[s.id] && o.isOptimal)
                    ).length;
                    if (nextCompletedCount === shuffledScenarios.length) {
                      onInteract?.();
                    }
                  }}
                  className={`w-full min-h-[44px] p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex items-start gap-2.5 ${
                    isSelected
                      ? opt.isOptimal
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-100'
                        : 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-100'
                      : 'bg-white dark:bg-[#111722] border-[#D7DEE7] dark:border-[#344154] hover:border-[#A94F00] dark:hover:border-[#FFC15C] text-[#17212F] dark:text-[#F1F5F9]'
                  }`}
                >
                  {isSelected &&
                    (opt.isOptimal ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                    ))}
                  <span className="font-medium leading-relaxed">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {pickedOption && (
          <div
            className={`p-4 rounded-xl border space-y-2 ${
              pickedOption.isOptimal
                ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-950 dark:text-rose-200'
            }`}
          >
            <div className="font-mono text-[11px] p-2.5 rounded-lg bg-white/80 dark:bg-[#111722]/80 border border-current/15">
              {pickedOption.outputPreview}
            </div>
            <div>
              <strong>Umpan balik:</strong> {pickedOption.feedback}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setSelectedByScenario({})}
            className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-semibold text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Skenario</span>
          </button>

          {scenarioIdx < shuffledScenarios.length - 1 && (
            <button
              type="button"
              onClick={() => setScenarioIdx((i) => Math.min(config.scenarios.length - 1, i + 1))}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <span>Kasus Berikutnya</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
