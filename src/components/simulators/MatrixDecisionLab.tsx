import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, XCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { MATRIX_LAB_CONFIGS } from '../../data/simulatorScenarios';
import { localizeScenario, useContentLocale } from '../../i18n/contentRegistry';

interface MatrixDecisionLabProps {
  moduleId: number;
  onInteract?: () => void;
  cloudSelectedByScenario?: Record<string, string>;
  onSelectionChange?: (selectedByScenario: Record<string, string>) => void;
}

interface EcosystemBadge {
  name: string;
  role: string;
  status: string;
  note: string;
  noteEn?: string;
  bgVar: string;
  fgVar: string;
  borderVar?: string;
}

const MODULE_17_ECOSYSTEMS: EcosystemBadge[] = [
  {
    name: 'Meta Muse',
    role: 'Personal AI Agent (Secure VM)',
    status: '[LIVE publik + THIRDPARTY]',
    note: 'Chat, Side chats, Feed, Ideas, Goals, Library; layar dari screenshot peninjau',
    noteEn: 'Chat, Side chats, Feed, Ideas, Goals, Library; UI from reviewer screenshots',
    bgVar: 'var(--muse-bg)',
    fgVar: 'var(--flow-text-primary)',
    borderVar: 'var(--muse-accent)',
  },
  {
    name: 'Google Flow',
    role: 'AI Video Studio & Scenebuilder',
    status: '[VERIFIED-LIVE]',
    note: 'flow.google.com; perlu kuota kredit & wilayah didukung',
    noteEn: 'flow.google.com; requires credits & supported region',
    bgVar: 'var(--flow-page-bg)',
    fgVar: 'var(--flow-text-primary)',
    borderVar: 'var(--flow-blue)',
  },
  {
    name: 'Qwen',
    role: 'Qwen Studio, Qwen Code & Open Weights',
    status: '[VERIFIED-LIVE + DOCS]',
    note: 'chat.qwen.ai, github.com/QwenLM/qwen-code, HF',
    noteEn: 'chat.qwen.ai, github.com/QwenLM/qwen-code, HF',
    bgVar: 'var(--qwen-btn)',
    fgVar: 'var(--qwen-bg)',
  },
  {
    name: 'Google Antigravity',
    role: 'Agentic Desktop IDE & CLI',
    status: '[VERIFIED-DOCS]',
    note: 'antigravity.google/download; docs resmi (non-browser IDE)',
    noteEn: 'antigravity.google/download; official docs (desktop IDE)',
    bgVar: 'var(--agy-text)',
    fgVar: 'var(--qwen-bg)',
    borderVar: 'var(--agy-blue)',
  },
  {
    name: 'Duck.ai',
    role: 'Zero-Login Private AI Chat',
    status: '[VERIFIED-LIVE + DOCS]',
    note: 'duck.ai tanpa akun; zero-retention terverifikasi docs',
    noteEn: 'duck.ai with no account; zero-retention verified by docs',
    bgVar: 'var(--duck-bg)',
    fgVar: 'var(--flow-text-primary)',
  },
  {
    name: 'Hugging Face',
    role: 'Open-Source Model Hub',
    status: '[VERIFIED-LIVE]',
    note: 'huggingface.co/models (3,3M+ model publik)',
    noteEn: 'huggingface.co/models (3.3M+ public models)',
    bgVar: 'var(--hf-bg)',
    fgVar: 'var(--hf-text)',
  },
  {
    name: 'OpenRouter',
    role: 'Multi-Provider API Gateway',
    status: '[VERIFIED-LIVE + DOCS]',
    note: 'openrouter.ai/models; 1 API key & fallback routing',
    noteEn: 'openrouter.ai/models; 1 API key & fallback routing',
    bgVar: 'var(--or-bg)',
    fgVar: 'var(--or-text)',
    borderVar: 'var(--or-lime)',
  },
];

export const MatrixDecisionLab: React.FC<MatrixDecisionLabProps> = ({
  moduleId,
  onInteract,
  cloudSelectedByScenario,
  onSelectionChange,
}) => {
  const { language, enBundle } = useContentLocale();
  const en = language === 'en';
  const config = localizeScenario(moduleId, MATRIX_LAB_CONFIGS[moduleId], language, enBundle);
  const storageKey = `ai_navigator_matrix_lab_v1_m${moduleId}`;
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedByScenario, setSelectedByScenario] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : null;
      const localMap = parsed && typeof parsed === 'object' ? parsed : {};
      return { ...(cloudSelectedByScenario || {}), ...localMap };
    } catch {
      return { ...(cloudSelectedByScenario || {}) };
    }
  });

  // Reset to the first case only when the module changes, never on a cloud draft update.
  useEffect(() => {
    setScenarioIdx(0);
    try {
      const raw = localStorage.getItem(storageKey);
      const parsed = raw ? JSON.parse(raw) : null;
      setSelectedByScenario(parsed && typeof parsed === 'object' ? parsed : {});
    } catch {
      setSelectedByScenario({});
    }
  }, [storageKey]);

  // Cloud picks from another device only fill gaps; the learner's local picks and current case stay put.
  useEffect(() => {
    if (!cloudSelectedByScenario) return;
    setSelectedByScenario((prev) => {
      const missing = Object.keys(cloudSelectedByScenario).filter((k) => !(k in prev));
      return missing.length ? { ...cloudSelectedByScenario, ...prev } : prev;
    });
  }, [cloudSelectedByScenario]);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(selectedByScenario));
    } catch {
      // ignore storage errors
    }
  }, [selectedByScenario, storageKey]);

  // Acak urutan pilihan sekali saat mount/pindah modul agar opsi optimal tidak statis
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
  }, [config]);

  if (!config || shuffledScenarios.length === 0) return null;

  const scenario = shuffledScenarios[scenarioIdx] || shuffledScenarios[0];
  const pickedId = selectedByScenario[scenario.id];
  const pickedOption = scenario.options.find((o) => o.id === pickedId);

  const completedCount = shuffledScenarios.filter((s) =>
    s.options.some((o) => o.id === selectedByScenario[s.id] && o.isOptimal)
  ).length;

  return (
    <div
      className="rounded-2xl border overflow-hidden shadow-sm"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-text)',
      }}
    >
      <div
        className="px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-2"
        style={{
          backgroundColor: 'var(--color-surface-raised)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" style={{ color: 'var(--color-brand)' }} />
          <div>
            <span className="text-sm font-bold block" style={{ color: 'var(--color-text)' }}>
              {config.labTitle}
            </span>
            <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
              {config.labSubtitle}
            </span>
          </div>
        </div>
        <span
          className="text-xs font-bold px-2.5 py-1 rounded-full border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-brand)',
          }}
        >
          {en ? `Solved ${completedCount}/${shuffledScenarios.length}` : `Tuntas ${completedCount}/${shuffledScenarios.length}`}
        </span>
      </div>

      {moduleId === 17 && (
        <div
          className="theme-ecosystems theme-flow px-5 py-3 border-b space-y-2"
          style={{
            backgroundColor: 'var(--color-surface-raised)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-bold" style={{ color: 'var(--color-text)' }}>
              {en ? 'Mapped 7 AI Ecosystems Reference (2026-12-08)' : 'Referensi 7 Ekosistem AI Terpetakan (2026-12-08)'}
            </span>
            <span style={{ color: 'var(--color-text-muted)' }}>
              {en ? 'Meta Muse = private VM agent (not a video platform)' : 'Meta Muse = agen VM privat (bukan platform video)'}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
            {MODULE_17_ECOSYSTEMS.map((eco) => (
              <div
                key={eco.name}
                className="p-2.5 rounded-xl border text-[11px] space-y-1"
                style={{
                  backgroundColor: eco.bgVar,
                  color: eco.fgVar,
                  borderColor: eco.borderVar || 'var(--color-border)',
                }}
              >
                <div className="flex items-center justify-between gap-1 font-bold">
                  <span>{eco.name}</span>
                  <span className="text-[9px] opacity-80">{eco.status}</span>
                </div>
                <div className="text-[10px] opacity-90">{eco.role}</div>
                <div className="text-[10px] opacity-75">{en && eco.noteEn ? eco.noteEn : eco.note}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab Kasus */}
      <div
        className="px-5 pt-3 flex flex-wrap gap-2 border-b pb-3"
        style={{ borderColor: 'var(--color-border)' }}
      >
        {shuffledScenarios.map((sc, idx) => {
          const pick = selectedByScenario[sc.id];
          const isSolved = sc.options.some((o) => o.id === pick && o.isOptimal);
          const isActive = idx === scenarioIdx;
          return (
            <button
              key={sc.id}
              type="button"
              onClick={() => setScenarioIdx(idx)}
              className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors"
              style={
                isActive
                  ? {
                      backgroundColor: 'var(--color-brand-action)',
                      borderColor: 'var(--color-brand-action)',
                      color: 'var(--color-on-brand-action)',
                    }
                  : isSolved
                  ? {
                      backgroundColor: 'var(--color-surface-raised)',
                      borderColor: 'var(--color-success)',
                      color: 'var(--color-success)',
                    }
                  : {
                      backgroundColor: 'var(--color-surface-raised)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text-muted)',
                    }
              }
            >
              {isSolved ? '✓ ' : ''}{en ? 'Case' : 'Kasus'} {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="p-5 space-y-4 text-xs">
        <div
          className="p-4 rounded-xl border space-y-2"
          style={{
            backgroundColor: 'var(--color-surface-raised)',
            borderColor: 'var(--color-border)',
          }}
        >
          <h4 className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            {scenario.title}
          </h4>
          <p className="leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {scenario.inputSummary}
          </p>
          {scenario.sanitizedVersion && (
            <div
              className="p-2.5 rounded-lg border font-mono text-[11px]"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-success)',
                color: 'var(--color-success)',
              }}
            >
              {scenario.sanitizedVersion}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="font-bold" style={{ color: 'var(--color-text)' }}>
            {scenario.questionPrompt}
          </div>
          <div className="space-y-2">
            {scenario.options.map((opt) => {
              const isSelected = pickedId === opt.id;
              const isScenarioLocked = Boolean(pickedOption?.isOptimal);
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={isScenarioLocked}
                  onClick={() => {
                    if (isScenarioLocked) return;
                    const nextSelected = { ...selectedByScenario, [scenario.id]: opt.id };
                    setSelectedByScenario(nextSelected);
                    onSelectionChange?.(nextSelected);
                    const nextCompletedCount = shuffledScenarios.filter((s) =>
                      s.options.some((o) => o.id === nextSelected[s.id] && o.isOptimal)
                    ).length;
                    if (nextCompletedCount === shuffledScenarios.length) {
                      onInteract?.();
                    }
                  }}
                  className={`w-full min-h-[44px] p-3.5 rounded-xl border text-left transition-colors flex items-start gap-2.5 ${
                    isScenarioLocked ? 'cursor-default' : 'cursor-pointer'
                  }`}
                  style={
                    isSelected
                      ? opt.isOptimal
                        ? {
                            backgroundColor: 'var(--color-surface-raised)',
                            borderColor: 'var(--color-success)',
                            color: 'var(--color-text)',
                          }
                        : {
                            backgroundColor: 'var(--color-surface-raised)',
                            borderColor: 'var(--color-error)',
                            color: 'var(--color-text)',
                          }
                      : {
                          backgroundColor: 'var(--color-surface)',
                          borderColor: 'var(--color-border)',
                          color: 'var(--color-text)',
                        }
                  }
                >
                  {isSelected &&
                    (opt.isOptimal ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--color-success)' }} />
                    ) : (
                      <XCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--color-error)' }} />
                    ))}
                  <span className="font-medium leading-relaxed">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {pickedOption && (
          <div
            className="p-4 rounded-xl border space-y-2"
            style={{
              backgroundColor: 'var(--color-surface-raised)',
              borderColor: pickedOption.isOptimal ? 'var(--color-success)' : 'var(--color-error)',
              color: 'var(--color-text)',
            }}
          >
            <div
              className="font-mono text-[11px] p-2.5 rounded-lg border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              {pickedOption.outputPreview}
            </div>
            <div>
              <strong>{en ? 'Feedback:' : 'Umpan balik:'}</strong> {pickedOption.feedback}
            </div>
          </div>
        )}

        <div className="flex items-center justify-end pt-1">

          {scenarioIdx < shuffledScenarios.length - 1 && (
            <button
              type="button"
              onClick={() => setScenarioIdx((i) => Math.min(shuffledScenarios.length - 1, i + 1))}
              className="min-h-[44px] px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--color-brand-action)',
                color: 'var(--color-on-brand-action)',
              }}
            >
              <span>{en ? 'Next Case' : 'Kasus Berikutnya'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
