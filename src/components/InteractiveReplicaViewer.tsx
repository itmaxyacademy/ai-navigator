import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles, Info, Check, ChevronLeft, ChevronRight, Target, Layers
} from 'lucide-react';
import { CourseModule } from '../types';
import { MiniQuizCheckpoint } from './MiniQuizCheckpoint';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { isCaseStudyModule } from '../data/simulatorScenarios';
import { useTranslation } from '../i18n/translations';
import { TokenPlaygroundSimulator } from './simulators/TokenPlaygroundSimulator';
import { MatrixDecisionLab } from './simulators/MatrixDecisionLab';
import { PromptBuilderLab } from './simulators/PromptBuilderLab';
import { SkillAndWorkflowLab } from './simulators/SkillAndWorkflowLab';
import { McpConnectorLab } from './simulators/McpConnectorLab';
import { PluginMarketplaceLab } from './simulators/PluginMarketplaceLab';

const GeminiReplica = React.lazy(() => import('./GeminiReplica').then((m) => ({ default: m.GeminiReplica })));
const ChatGPTReplica = React.lazy(() => import('./ChatGPTReplica').then((m) => ({ default: m.ChatGPTReplica })));
const ClaudeReplica = React.lazy(() => import('./ClaudeReplica').then((m) => ({ default: m.ClaudeReplica })));
const ClaudeFeaturesReplica = React.lazy(() => import('./ClaudeFeaturesReplica').then((m) => ({ default: m.ClaudeFeaturesReplica })));
const GeminiNotebookReplica = React.lazy(() => import('./GeminiNotebookReplica').then((m) => ({ default: m.GeminiNotebookReplica })));
const GoogleAIStudioReplica = React.lazy(() => import('./GoogleAIStudioReplica').then((m) => ({ default: m.GoogleAIStudioReplica })));
const GoogleFlowReplica = React.lazy(() => import('./GoogleFlowReplica').then((m) => ({ default: m.GoogleFlowReplica })));

const ReplicaLoadingFallback = () => (
  <div className="p-8 rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-center flex flex-col items-center justify-center min-h-[320px] shadow-sm">
    <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-3">
      <Sparkles className="w-5 h-5 text-[#A94F00] dark:text-[#FFC15C] animate-spin" />
    </div>
    <p className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">Memuat Simulator Interaktif...</p>
    <p className="text-xs text-[#475569] dark:text-[#C0CAD8] mt-1">Menyiapkan ruang praktik modul</p>
  </div>
);

interface InteractiveReplicaViewerProps {
  module: CourseModule;
  onAdvanceToQuiz: () => void;
  canAdvance?: boolean;
  completedCheckpoints?: string[];
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
}

const PRACTICE_MISSIONS: Record<number, string> = {
  1: 'Kelompokkan 3 studi kasus ke kategori AI Prediktif atau AI Generatif untuk menguji pemahaman konsep evolusi AI.',
  2: 'Ketik kalimat bahasa Indonesia atau Inggris dan geser slider Temperature (0.1 - 1.2) untuk mengamati pecahan token dan distribusi kandidat kata.',
  3: 'Uji 3 skenario jebakan LLM dan bandingkan hasil tanpa mitigasi dengan hasil sesudah mitigasi untuk melatih kepercayaan terkalibrasi.',
  4: 'Periksa skenario prompt berisi data pribadi/identitas di Simulator Triase Data sesuai UU PDP, UU ITE 2024, dan SE Menkominfo No. 9/2023.',
  5: 'Selesaikan triase 4D (Delegation, Description, Discernment, Diligence) untuk menyeimbangkan porsi AI dan kendali manusia.',
  6: 'Aktifkan blok Target Audiens, Few-Shot, dan Batasan Negatif di Before-After Prompt Lab lalu bandingkan hasilnya.',
  7: 'Lengkapi kelima kolom RCTF-A (Role, Context, Task, Format, Action/Aim) dan jalankan simulasi untuk melihat pemetaan ke 4D.',
  8: 'Diagnosis 3 kasus kegagalan output AI dengan memasangkan pilar 4D yang bocor beserta komponen RCTF-A yang harus diubah.',
  9: 'Uji antarmuka Gemini: coba Canvas, Deep Research, Gems/Skills, dan sintaks @Workspace di ruang simulasi.',
  10: 'Kelola memori terisolasi di Projects ChatGPT, sunting bagian spesifik di Canvas, dan uji mode Deep Research.',
  11: 'Uji Claude Projects dan panel Artifacts (Preview & Code), serta bandingkan alur kerja multi-tahap di tab Claude Features.',
  12: 'Centang sumber dokumen di NotebookLM Studio, ajukan pertanyaan tersitasi, dan uji Audio Overview serta Mind Map.',
  13: 'Uji System Instructions, Search Grounding, dan alur penurunan PRD menjadi skema JSON & Build Mode di Google AI Studio.',
  14: 'Hubungkan server MCP/Connector di tab UI Claude, ChatGPT, atau Gemini, atur izin Read-Only vs Write, lalu uji Elicitation dan serangan Prompt Injection.',
  15: 'Susun metadata frontmatter dan SOP SKILL.md, lalu jalankan uji trigger positif/negatif dan lihat trace Progressive Loading.',
  16: 'Jelajahi Marketplace Claude/GPT/Gemini, periksa 3 lapisan Plugin (MCP + SKILL.md + UI), jalankan audit least privilege, dan uji /slash-command.',
  17: 'Cocokkan kebutuhan privasi, video, biaya API, dan coding agen ke platform Lanskap AI 2027 (termasuk tab Google Flow Studio).',
  18: 'Petakan 3 tugas rutin mingguan Anda, beri kontrol UU PDP/human-in-the-loop, dan ekspor Rencana Aksi 30-60-90 Hari.',
};

export const InteractiveReplicaViewer: React.FC<InteractiveReplicaViewerProps> = ({
  module,
  onAdvanceToQuiz,
  canAdvance = true,
  completedCheckpoints,
  onCompleteCheckpoint,
}) => {
  const { t } = useTranslation();
  const replica = module.content.interactiveReplica;
  const replicaQuestion = getSectionCheckpointQuestion(module, 'replica');
  const practiceCheckpointId = `m${module.id}-replica-practice`;
  const isPracticeVerified = completedCheckpoints?.includes(practiceCheckpointId) ?? false;

  const isCaseStudy = isCaseStudyModule(module.id);

  const [rightTab, setRightTab] = useState<'features' | 'checkpoint'>('features');
  const [hotspotPage, setHotspotPage] = useState(0);
  const [claudeViewTab, setClaudeViewTab] = useState<'workspace' | 'features'>('workspace');
  const [landscapeTab, setLandscapeTab] = useState<'selector' | 'flow'>('selector');
  const [extensionLabTab, setExtensionLabTab] = useState<'official' | 'matrix'>('official');
  const HOTSPOTS_PER_PAGE = 3;
  const isCheckpointDone = completedCheckpoints?.includes(replicaQuestion.id) ?? false;

  const triggerPracticeVerified = () => {
    if (!isPracticeVerified && onCompleteCheckpoint) {
      onCompleteCheckpoint(practiceCheckpointId, 50);
      try {
        confetti({ particleCount: 30, spread: 55, origin: { y: 0.8 } });
      } catch {
        // Ignore confetti failures in headless environments
      }
    }
  };

  const handleSimulatorInteraction = (e: React.SyntheticEvent) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    const interactiveEl = target.closest(
      'button, input, select, textarea, summary, a, [role="button"], [role="slider"], [role="tab"], [role="switch"]'
    );
    if (interactiveEl) {
      triggerPracticeVerified();
    }
  };

  useEffect(() => {
    setHotspotPage(0);
    setRightTab('features');
    setClaudeViewTab('workspace');
    setLandscapeTab('selector');
    setExtensionLabTab('official');
  }, [module.id]);

  const wrapReplicaInteraction = (node: React.ReactNode) => (
    <div onClick={handleSimulatorInteraction} onChange={triggerPracticeVerified}>
      {node}
    </div>
  );

  const renderSimulator = () => {
    const controlType = replica.specialControls?.type;

    switch (controlType) {
      case 'token-playground':
        return <TokenPlaygroundSimulator onInteract={triggerPracticeVerified} />;
      case 'before-after-prompt':
        return <PromptBuilderLab mode="before-after" onInteract={triggerPracticeVerified} />;
      case 'rctfa-builder':
        return <PromptBuilderLab mode="rctfa" onInteract={triggerPracticeVerified} />;
      case 'skill-builder':
        return <SkillAndWorkflowLab mode="skill-builder" onInteract={triggerPracticeVerified} />;
      case 'productivity-planner':
        return <SkillAndWorkflowLab mode="productivity-planner" onInteract={triggerPracticeVerified} />;
      case 'gemini-workspace':
        return wrapReplicaInteraction(<GeminiReplica />);
      case 'chatgpt-workspace':
        return wrapReplicaInteraction(<ChatGPTReplica />);
      case 'claude-workspace':
        return (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setClaudeViewTab('workspace')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                  claudeViewTab === 'workspace'
                    ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                    : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                }`}
              >
                Claude Chat &amp; Artifacts
              </button>
              <button
                type="button"
                onClick={() => setClaudeViewTab('features')}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                  claudeViewTab === 'features'
                    ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                    : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                }`}
              >
                Projects &amp; Workflow Studio
              </button>
            </div>
            {wrapReplicaInteraction(
              claudeViewTab === 'workspace' ? <ClaudeReplica /> : <ClaudeFeaturesReplica />
            )}
          </div>
        );
      case 'notebooklm-studio':
        return wrapReplicaInteraction(<GeminiNotebookReplica />);
      case 'google-ai-studio':
        return wrapReplicaInteraction(<GoogleAIStudioReplica />);
      case 'matrix-lab':
      default:
        if (module.id === 14 || module.id === 16) {
          return (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setExtensionLabTab('official')}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    extensionLabTab === 'official'
                      ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                      : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}
                >
                  {module.id === 14
                    ? 'Simulasi Resmi UI: Cara Sambungkan MCP'
                    : 'Simulasi Marketplace & Audit Plugin'}
                </button>
                <button
                  type="button"
                  onClick={() => setExtensionLabTab('matrix')}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    extensionLabTab === 'matrix'
                      ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                      : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}
                >
                  Latihan Skenario Keputusan (Matrix Lab)
                </button>
              </div>
              {extensionLabTab === 'official' ? (
                module.id === 14 ? (
                  <McpConnectorLab onInteract={triggerPracticeVerified} />
                ) : (
                  <PluginMarketplaceLab onInteract={triggerPracticeVerified} />
                )
              ) : (
                <MatrixDecisionLab moduleId={module.id} onInteract={triggerPracticeVerified} />
              )}
            </div>
          );
        }
        if (module.id === 17) {
          return (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setLandscapeTab('selector')}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    landscapeTab === 'selector'
                      ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                      : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 inline mr-1.5" />
                  Navigator Model &amp; Platform (7 Ekosistem)
                </button>
                <button
                  type="button"
                  onClick={() => setLandscapeTab('flow')}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    landscapeTab === 'flow'
                      ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                      : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}
                >
                  Pratinjau Studio Google Flow
                </button>
              </div>
              {landscapeTab === 'selector' ? (
                <MatrixDecisionLab moduleId={module.id} onInteract={triggerPracticeVerified} />
              ) : (
                wrapReplicaInteraction(<GoogleFlowReplica />)
              )}
            </div>
          );
        }
        return <MatrixDecisionLab moduleId={module.id} onInteract={triggerPracticeVerified} />;
    }
  };

  return (
    <div className="brand-simulator space-y-6 text-[#17212F] dark:text-[#F1F5F9]">
      {/* Compact Workspace Header */}
      <div className="pb-5 border-b border-[#D7DEE7] dark:border-[#344154] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
            <span>{isCaseStudy ? t('replica.partConcept') : t('replica.partPractice')}</span>
            <span aria-hidden="true">·</span>
            {isPracticeVerified ? (
              <span className="inline-flex items-center gap-1 text-[#13734D] dark:text-[#64D6A1] font-bold">
                <Check className="w-3.5 h-3.5" /> {isCaseStudy ? t('replica.caseStudyDone') : t('replica.practiceDone')}
              </span>
            ) : (
              <span className="text-[#8A4B00] dark:text-[#FFC15C]">{isCaseStudy ? t('replica.caseStudyTodo') : t('replica.practiceTodo')}</span>
            )}
          </div>
          <h2 className="text-2xl font-bold text-[#17212F] dark:text-white tracking-tight">
            {replica.llmName}
          </h2>
          <p className="text-sm text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
            {PRACTICE_MISSIONS[module.id] || replica.specialControls?.description}
          </p>
        </div>

        <button
          onClick={onAdvanceToQuiz}
          disabled={!canAdvance}
          className="shrink-0 min-h-[44px] px-5 py-2.5 bg-[#FFB034] hover:bg-amber-400 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-[#17212F] dark:disabled:text-slate-400 font-bold text-xs sm:text-sm rounded-xl flex items-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
        >
          <span>{t('replica.nextGuide')}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Interactive Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <React.Suspense fallback={<ReplicaLoadingFallback />}>
            {renderSimulator()}
          </React.Suspense>
        </div>

        {/* Right Column: Feature Breakdown & Checkpoint */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-2xl p-5 space-y-4 shadow-xs">
            {onCompleteCheckpoint ? (
              <div className="grid grid-cols-2 gap-1.5 bg-[#F8FAFC] dark:bg-[#222D3D] p-1 rounded-2xl border border-[#D7DEE7] dark:border-[#344154]">
                <button
                  onClick={() => setRightTab('features')}
                  className={`min-h-[44px] py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    rightTab === 'features'
                      ? 'bg-white dark:bg-[#1A2230] text-[#17212F] dark:text-[#F1F5F9] shadow-xs'
                      : 'text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                  }`}
                >
                  <Info className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                  <span>{t('replica.conceptsTab')} ({replica.hotspots.length})</span>
                </button>
                <button
                  onClick={() => setRightTab('checkpoint')}
                  className={`min-h-[44px] py-2 px-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    rightTab === 'checkpoint'
                      ? 'bg-white dark:bg-[#1A2230] text-[#17212F] dark:text-[#F1F5F9] shadow-xs'
                      : 'text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                  }`}
                >
                  <Sparkles className={`w-3.5 h-3.5 shrink-0 ${isCheckpointDone ? 'text-[#13734D] dark:text-[#64D6A1]' : 'text-[#A94F00] dark:text-[#FFC15C]'}`} />
                  <span>{t('replica.checkpointTab')}</span>
                  {isCheckpointDone && <Check className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1] shrink-0" />}
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between border-b border-[#D7DEE7] dark:border-[#344154] pb-3">
                <h3 className="font-bold text-sm sm:text-base text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-2">
                  <Info className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
                  {t('replica.keyPoints')}
                </h3>
                <span className="text-[11px] text-[#475569] dark:text-[#C0CAD8] font-mono font-bold">
                  {replica.hotspots.length} {t('replica.pointsSuffix')}
                </span>
              </div>
            )}

            {(rightTab === 'features' || !onCompleteCheckpoint) && (() => {
              const totalPages = Math.max(1, Math.ceil(replica.hotspots.length / HOTSPOTS_PER_PAGE));
              const safePage = Math.min(hotspotPage, totalPages - 1);
              const pagedHotspots = replica.hotspots.slice(
                safePage * HOTSPOTS_PER_PAGE,
                (safePage + 1) * HOTSPOTS_PER_PAGE
              );

              return (
                <div className="space-y-3">
                  <div className="space-y-2.5">
                    {pagedHotspots.map((hotspot) => (
                      <div
                        key={hotspot.id}
                        className="bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] rounded-2xl p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs font-bold text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-1.5 min-w-0">
                            <Sparkles className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                            <span className="truncate">{hotspot.title}</span>
                          </h4>
                          {hotspot.tag && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-[#1A2230] text-[#A94F00] dark:text-[#FFC15C] border border-[#D7DEE7] dark:border-[#344154] shrink-0">
                              {hotspot.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                          {hotspot.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setHotspotPage((p) => Math.max(0, p - 1))}
                        disabled={safePage === 0}
                        className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-[#17212F] dark:text-[#F1F5F9] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>{t('replica.prev')}</span>
                      </button>

                      <span className="text-[11px] font-mono font-bold text-[#475569] dark:text-[#C0CAD8]">
                        {t('replica.page')} {safePage + 1} / {totalPages}
                      </span>

                      <button
                        onClick={() => setHotspotPage((p) => Math.min(totalPages - 1, p + 1))}
                        disabled={safePage >= totalPages - 1}
                        className="min-h-[44px] px-3 py-1.5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-[#17212F] dark:text-[#F1F5F9] text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>{t('replica.next')}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {onCompleteCheckpoint && (
                    <button
                      onClick={() => setRightTab('checkpoint')}
                      className="w-full min-h-[44px] py-2 px-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/50 border border-amber-300 dark:border-amber-700 text-[#8A4B00] dark:text-[#FFC15C] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>{t('replica.openCheckpoint')}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })()}

            {onCompleteCheckpoint && rightTab === 'checkpoint' && (
              <div className="pt-1">
                <MiniQuizCheckpoint
                  checkpointId={replicaQuestion.id}
                  title={replicaQuestion.title}
                  question={replicaQuestion}
                  completedCheckpoints={completedCheckpoints}
                  onCompleteCheckpoint={onCompleteCheckpoint}
                />
              </div>
            )}

            <button
              onClick={onAdvanceToQuiz}
              disabled={!canAdvance}
              className="w-full min-h-[44px] py-3.5 bg-[#FFB034] hover:bg-amber-400 disabled:bg-slate-400 dark:disabled:bg-slate-700 text-[#17212F] font-bold text-xs sm:text-sm rounded-2xl shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{t('replica.nextWorkGuide')}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            {!canAdvance && (
              <p className="text-xs text-[#8A4B00] dark:text-[#FFC15C] text-center">
                {isCaseStudy ? t('replica.lockedCaseStudyHint') : t('replica.lockedHint')}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
