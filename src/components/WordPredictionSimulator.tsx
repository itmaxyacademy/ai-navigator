import React, { useMemo, useState } from 'react';
import { Dices, RefreshCw, Sparkles } from 'lucide-react';

interface WordPredictionSimulatorProps {
  en?: boolean;
}

interface BaseToken {
  id: string;
  wordId: string;
  wordEn: string;
  baseProb: number;
  barClass: string;
}

interface ModeConfig {
  id: 'safe' | 'balanced' | 'creative';
  labelId: string;
  labelEn: string;
  temp: number;
  tempLabelId: string;
  tempLabelEn: string;
  whenToUseId: string;
  whenToUseEn: string;
}

const BASE_TOKENS: BaseToken[] = [
  { id: 'kopi', wordId: 'kopi', wordEn: 'coffee', baseProb: 0.55, barClass: 'bg-emerald-500' },
  { id: 'teh', wordId: 'teh', wordEn: 'tea', baseProb: 0.30, barClass: 'bg-[#FFB034]' },
  { id: 'susu', wordId: 'susu', wordEn: 'milk', baseProb: 0.10, barClass: 'bg-sky-500' },
  { id: 'jamu', wordId: 'jamu', wordEn: 'herbal tea', baseProb: 0.04, barClass: 'bg-violet-500' },
  { id: 'semangat', wordId: 'semangat', wordEn: 'enthusiasm', baseProb: 0.01, barClass: 'bg-rose-500' },
];

const MODES: ModeConfig[] = [
  {
    id: 'safe',
    labelId: 'Main Aman',
    labelEn: 'Play Safe',
    temp: 0.3,
    tempLabelId: 'T=0,3',
    tempLabelEn: 'T=0.3',
    whenToUseId: 'Cocok untuk fakta pasti, ringkasan dokumen, kode, atau SOP yang harus konsisten.',
    whenToUseEn: 'Best for factual answers, document summaries, code, or SOPs requiring consistency.',
  },
  {
    id: 'balanced',
    labelId: 'Seimbang',
    labelEn: 'Balanced',
    temp: 0.8,
    tempLabelEn: 'T=0.8',
    tempLabelId: 'T=0,8',
    whenToUseId: 'Cocok untuk penulisan sehari-hari, email kerja, dan penjelasan yang natural.',
    whenToUseEn: 'Best for everyday writing, work emails, and natural-sounding explanations.',
  },
  {
    id: 'creative',
    labelId: 'Kreatif',
    labelEn: 'Creative',
    temp: 2.0,
    tempLabelId: 'T=2,0',
    tempLabelEn: 'T=2.0',
    whenToUseId: 'Cocok untuk brainstorming ide segar, slogan, atau metafora yang tak terduga.',
    whenToUseEn: 'Best for brainstorming fresh ideas, slogans, or unexpected metaphors.',
  },
];

function computeDistribution(temp: number): Array<BaseToken & { prob: number; pct: number }> {
  const powered = BASE_TOKENS.map((t) => ({
    ...t,
    raw: Math.pow(t.baseProb, 1 / temp),
  }));
  const sum = powered.reduce((acc, item) => acc + item.raw, 0);
  return powered.map((item) => {
    const prob = item.raw / sum;
    return {
      id: item.id,
      wordId: item.wordId,
      wordEn: item.wordEn,
      baseProb: item.baseProb,
      barClass: item.barClass,
      prob,
      pct: Math.round(prob * 1000) / 10,
    };
  });
}

function sampleFromDistribution(dist: Array<BaseToken & { prob: number }>): BaseToken {
  const r = Math.random();
  let cum = 0;
  for (const item of dist) {
    cum += item.prob;
    if (r <= cum) return item;
  }
  return dist[dist.length - 1];
}

export const WordPredictionSimulator: React.FC<WordPredictionSimulatorProps> = ({ en = false }) => {
  const [activeModeId, setActiveModeId] = useState<ModeConfig['id']>('safe');

  const distributions = useMemo(() => {
    return {
      safe: computeDistribution(0.3),
      balanced: computeDistribution(0.8),
      creative: computeDistribution(2.0),
    };
  }, []);

  const [sampledByMode, setSampledByMode] = useState<Record<ModeConfig['id'], BaseToken>>(() => ({
    safe: sampleFromDistribution(distributions.safe),
    balanced: sampleFromDistribution(distributions.balanced),
    creative: sampleFromDistribution(distributions.creative),
  }));

  const [fiveTriesByMode, setFiveTriesByMode] = useState<Record<ModeConfig['id'], BaseToken[]>>(() => ({
    safe: Array.from({ length: 5 }, () => sampleFromDistribution(distributions.safe)),
    balanced: Array.from({ length: 5 }, () => sampleFromDistribution(distributions.balanced)),
    creative: Array.from({ length: 5 }, () => sampleFromDistribution(distributions.creative)),
  }));

  const activeMode = MODES.find((m) => m.id === activeModeId) || MODES[0];
  const activeDist = distributions[activeModeId];
  const activeSampled = sampledByMode[activeModeId];

  const handleSelectMode = (modeId: ModeConfig['id']) => {
    setActiveModeId(modeId);
    const pick = sampleFromDistribution(distributions[modeId]);
    setSampledByMode((prev) => ({ ...prev, [modeId]: pick }));
  };

  const handleTryFiveTimes = () => {
    const nextFive: Record<ModeConfig['id'], BaseToken[]> = {
      safe: Array.from({ length: 5 }, () => sampleFromDistribution(distributions.safe)),
      balanced: Array.from({ length: 5 }, () => sampleFromDistribution(distributions.balanced)),
      creative: Array.from({ length: 5 }, () => sampleFromDistribution(distributions.creative)),
    };
    setFiveTriesByMode(nextFive);
    setSampledByMode({
      safe: nextFive.safe[0],
      balanced: nextFive.balanced[0],
      creative: nextFive.creative[0],
    });
  };

  const getWord = (t: BaseToken) => (en ? t.wordEn : t.wordId);

  return (
    <div className="space-y-5">
      {/* Header badge + sentence */}
      <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800/60 text-[11px] font-bold text-[#A94F00] dark:text-[#FFC15C]">
            <Sparkles className="w-3 h-3" aria-hidden="true" />
            <span>{en ? 'Simulation' : 'Simulasi'}</span>
          </span>
          <span className="text-[11px] font-mono text-[#475569] dark:text-[#C0CAD8]">
            {en ? 'Formula: pᵢ^(1/T) / Σ pⱼ^(1/T)' : 'Rumus: pᵢ^(1/T) / Σ pⱼ^(1/T)'}
          </span>
        </div>

        <p className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white leading-relaxed">
          {en ? 'This morning I drank a cup of ' : 'Pagi ini saya minum secangkir '}
          <span className="inline-block px-2.5 py-0.5 mx-0.5 rounded-lg bg-[#FFB034] text-[#17212F] font-mono font-extrabold">
            {getWord(activeSampled)}
          </span>
          .
        </p>
      </div>

      {/* 3 Mode Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {MODES.map((mode) => {
          const isSelected = mode.id === activeModeId;
          return (
            <button
              key={mode.id}
              type="button"
              onClick={() => handleSelectMode(mode.id)}
              className={`min-h-[44px] p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                  : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white hover:border-[#94A3B8]'
              }`}
            >
              <span className="text-xs font-bold block">
                {en ? mode.labelEn : mode.labelId} ({en ? mode.tempLabelEn : mode.tempLabelId})
              </span>
              <span className={`text-[11px] ${isSelected ? 'text-[#17212F]/80' : 'text-[#475569] dark:text-[#C0CAD8]'}`}>
                {en ? `Sampled: ${getWord(sampledByMode[mode.id])}` : `Terpilih: ${getWord(sampledByMode[mode.id])}`}
              </span>
            </button>
          );
        })}
      </div>

      {/* Probability Bars for Active Mode */}
      <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#17212F] dark:text-white">
            {en
              ? `Probability Distribution (${activeMode.labelEn}, ${activeMode.tempLabelEn})`
              : `Distribusi Probabilitas (${activeMode.labelId}, ${activeMode.tempLabelId})`}
          </span>
          <button
            type="button"
            onClick={handleTryFiveTimes}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Dices className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{en ? 'Try 5 times' : 'Coba 5 kali'}</span>
          </button>
        </div>

        <div className="space-y-2.5">
          {activeDist.map((row) => {
            const isPicked = row.id === activeSampled.id;
            return (
              <div key={row.id} className="flex items-center gap-3 text-xs">
                <span
                  className={`w-24 font-mono font-bold shrink-0 truncate ${
                    isPicked ? 'text-[#A94F00] dark:text-[#FFC15C]' : 'text-[#17212F] dark:text-white'
                  }`}
                >
                  {getWord(row)}
                </span>
                <div className="flex-1 h-2.5 rounded-full bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] overflow-hidden">
                  <div
                    className={`h-full rounded-full ${row.barClass} transition-all duration-300`}
                    style={{ width: `${Math.min(100, row.pct)}%` }}
                  />
                </div>
                <span className="w-12 text-right font-mono font-bold text-[#475569] dark:text-[#C0CAD8] tabular-nums">
                  {row.pct.toFixed(1)}%
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Comparison Panel: 3 modes side-by-side (vertical on mobile) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-[#475569] dark:text-[#C0CAD8]">
            {en ? 'Comparison Panel (3 Modes)' : 'Panel Perbandingan (3 Mode)'}
          </h4>
          <button
            type="button"
            onClick={handleTryFiveTimes}
            className="text-[11px] font-semibold text-[#A94F00] dark:text-[#FFC15C] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" aria-hidden="true" />
            <span>{en ? 'Re-roll all' : 'Acak ulang semua'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {MODES.map((mode) => {
            const pick = sampledByMode[mode.id];
            const tries = fiveTriesByMode[mode.id];
            return (
              <div
                key={mode.id}
                className={`rounded-xl border p-3.5 space-y-2.5 ${
                  mode.id === activeModeId
                    ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-300 dark:border-amber-700/70'
                    : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#17212F] dark:text-white">
                    {en ? mode.labelEn : mode.labelId}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[#A94F00] dark:text-[#FFC15C]">
                    {en ? mode.tempLabelEn : mode.tempLabelId}
                  </span>
                </div>

                <p className="text-xs text-[#17212F] dark:text-[#F1F5F9] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-lg px-2.5 py-2">
                  {en ? 'This morning I drank a cup of ' : 'Pagi ini saya minum secangkir '}
                  <strong className="text-[#A94F00] dark:text-[#FFC15C]">{getWord(pick)}</strong>.
                </p>

                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#475569] dark:text-[#C0CAD8]">
                    {en ? '5 Trial Results:' : '5 Hasil Percobaan:'}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {tries.map((t, i) => (
                      <span
                        key={`${mode.id}-${i}`}
                        className="px-2 py-0.5 rounded bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[11px] font-mono text-[#17212F] dark:text-[#F1F5F9]"
                      >
                        {getWord(t)}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed pt-1 border-t border-[#D7DEE7]/70 dark:border-[#344154]">
                  {en ? mode.whenToUseEn : mode.whenToUseId}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
