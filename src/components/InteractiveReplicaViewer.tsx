import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import {
  Bookmark, CheckCircle2, Info, Check, ChevronDown, ChevronRight, Layers, Loader2
} from 'lucide-react';
import { CourseModule } from '../types';
import { MiniQuizCheckpoint } from './MiniQuizCheckpoint';
import { LessonSectionDiagram } from './LessonSectionDiagram';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { isCaseStudyModule } from '../data/simulatorScenarios';
import { useTranslation } from '../i18n/translations';
import { TokenPlaygroundSimulator } from './simulators/TokenPlaygroundSimulator';
import { MatrixDecisionLab } from './simulators/MatrixDecisionLab';
import { PromptBuilderLab } from './simulators/PromptBuilderLab';
import { SkillAndWorkflowLab } from './simulators/SkillAndWorkflowLab';
import { McpConnectorLab } from './simulators/McpConnectorLab';
import { PluginMarketplaceLab } from './simulators/PluginMarketplaceLab';
import { ReplicaGuidePanel } from './simulators/ReplicaGuidePanel';

const GeminiReplica = React.lazy(() => import('./GeminiReplica').then((m) => ({ default: m.GeminiReplica })));
const ChatGPTReplica = React.lazy(() => import('./ChatGPTReplica').then((m) => ({ default: m.ChatGPTReplica })));
const ClaudeReplica = React.lazy(() => import('./ClaudeReplica').then((m) => ({ default: m.ClaudeReplica })));
const ClaudeFeaturesReplica = React.lazy(() => import('./ClaudeFeaturesReplica').then((m) => ({ default: m.ClaudeFeaturesReplica })));
const GeminiNotebookReplica = React.lazy(() => import('./GeminiNotebookReplica').then((m) => ({ default: m.GeminiNotebookReplica })));
const GoogleAIStudioReplica = React.lazy(() => import('./GoogleAIStudioReplica').then((m) => ({ default: m.GoogleAIStudioReplica })));
const GoogleFlowReplica = React.lazy(() => import('./GoogleFlowReplica').then((m) => ({ default: m.GoogleFlowReplica })));
const MuseReplica = React.lazy(() => import('./MuseReplica').then((m) => ({ default: m.MuseReplica })));

const ReplicaLoadingFallback = () => {
  const { language } = useTranslation();
  const en = language === 'en';
  return (
    <div className="p-8 rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-center flex flex-col items-center justify-center min-h-[320px] shadow-sm">
      <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center mb-3">
        <Loader2 className="w-5 h-5 text-[#A94F00] dark:text-[#FFC15C] animate-spin" />
      </div>
      <p className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">
        {en ? 'Loading Interactive Simulator...' : 'Memuat Simulator Interaktif...'}
      </p>
      <p className="text-xs text-[#475569] dark:text-[#C0CAD8] mt-1">
        {en ? 'Preparing module practice workspace' : 'Menyiapkan ruang praktik modul'}
      </p>
    </div>
  );
};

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
  17: 'Cocokkan kebutuhan privasi, video, biaya API, dan coding agen ke platform Lanskap AI & Proyeksi Ekosistem (termasuk tab Google Flow Studio).',
  18: 'Petakan 3 tugas rutin mingguan Anda, beri kontrol UU PDP/human-in-the-loop, dan ekspor Rencana Aksi 30-60-90 Hari.',
  19: 'Uji pemahaman 50 kosakata AI Compendium melalui 4 studi kasus pemetaan Dataset split, RAG, AI Agent Tool Use, dan Human Oversight.',
  20: 'Cocokkan 4 skenario pemilihan 100+ AI Tools (Edisi 2026) serta evaluasi kapan perlu upgrade dari paket gratis ke berbayar.',
};

const PRACTICE_MISSIONS_EN: Record<number, string> = {
  1: 'Classify 3 case studies as Predictive AI or Generative AI to test your grasp of AI paradigm evolution.',
  2: 'Type an Indonesian or English sentence and drag the Temperature slider (0.1 - 1.2) to observe token splits and candidate word probabilities.',
  3: 'Test 3 LLM failure traps and compare unmitigated vs. mitigated outputs to practice calibrated trust.',
  4: 'Inspect prompt scenarios containing personal/identity data in the Data Triage Simulator under UU PDP, UU ITE 2024, and SE Menkominfo No. 9/2023.',
  5: 'Complete the 4D triage (Delegation, Description, Discernment, Diligence) to balance AI assistance and human oversight.',
  6: 'Toggle Target Audience, Few-Shot, and Negative Constraints in the Before-After Prompt Lab and compare the outputs.',
  7: 'Fill in all five RCTF-A fields (Role, Context, Task, Format, Action/Aim) and run the simulation to inspect how they map to 4D.',
  8: 'Diagnose 3 AI output failure cases by pairing the leaked 4D pillar with the RCTF-A component that must be revised.',
  9: 'Test the Gemini workspace: explore Canvas, Deep Research, Gems/Skills, and @Workspace mentions in the simulator.',
  10: 'Manage isolated memory in ChatGPT Projects, edit sections inline in Canvas, and test Deep Research mode.',
  11: 'Test Claude Projects and the Artifacts panel (Preview & Code), and compare multi-step workflows in the Claude Features tab.',
  12: 'Check source documents in NotebookLM Studio, ask citation-grounded questions, and test Audio Overview and Mind Map.',
  13: 'Test System Instructions, Search Grounding, and turning a PRD into JSON Schema & Build Mode in Google AI Studio.',
  14: 'Connect an MCP server/Connector in Claude, ChatGPT, or Gemini UI tabs, set Read-Only vs Write permissions, and test Elicitation & Prompt Injection defense.',
  15: 'Compose frontmatter metadata and SKILL.md SOPs, run positive/negative trigger tests, and inspect the Progressive Loading trace.',
  16: 'Browse the Claude/GPT/Gemini Marketplace, inspect the 3 Plugin layers (MCP + SKILL.md + UI), run a least-privilege audit, and test /slash-commands.',
  17: 'Match privacy, video, API cost, and agentic coding needs to the AI Landscape & Ecosystem platforms (including Google Flow Studio & Meta Muse tabs).',
  18: 'Map 3 weekly recurring tasks, apply UU PDP / human-in-the-loop safeguards, and export a 30-60-90 Day Action Plan.',
  19: 'Test your command of the 50-term AI Compendium across 4 case studies: dataset splits, RAG, AI Agent tool use, and human oversight.',
  20: 'Match 4 scenarios across 100+ AI Tools (2026 Edition) and evaluate when to upgrade from free plans to paid tiers.',
};

export const InteractiveReplicaViewer: React.FC<InteractiveReplicaViewerProps> = ({
  module,
  onAdvanceToQuiz,
  canAdvance = true,
  completedCheckpoints,
  onCompleteCheckpoint,
}) => {
  const { language, t } = useTranslation();
  const replica = module.content.interactiveReplica;
  const replicaQuestion = getSectionCheckpointQuestion(module, 'replica', language);
  const practiceCheckpointId = `m${module.id}-replica-practice`;
  const isPracticeVerified = completedCheckpoints?.includes(practiceCheckpointId) ?? false;

  const isCaseStudy = isCaseStudyModule(module.id);

  const [claudeViewTab, setClaudeViewTab] = useState<'workspace' | 'features'>('workspace');
  const [landscapeTab, setLandscapeTab] = useState<'selector' | 'flow' | 'muse'>('selector');
  const [extensionLabTab, setExtensionLabTab] = useState<'official' | 'matrix'>('official');
  const conceptsRef = useRef<HTMLDivElement>(null);
  const checkpointRef = useRef<HTMLDivElement>(null);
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
        if (isCaseStudy) {
          return (
            <div className="space-y-4">
              <LessonSectionDiagram
                moduleId={module.id}
                diagramKey={`practice-${module.id}`}
              />
              <MatrixDecisionLab moduleId={module.id} onInteract={triggerPracticeVerified} />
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
                  {language === 'en' ? 'Model & Platform Navigator (7 Ecosystems)' : 'Navigator Model & Platform (7 Ekosistem)'}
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
                  {language === 'en' ? 'Google Flow Studio Preview' : 'Pratinjau Studio Google Flow'}
                </button>
                <button
                  type="button"
                  onClick={() => setLandscapeTab('muse')}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                    landscapeTab === 'muse'
                      ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                      : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}
                >
                  {language === 'en' ? 'Meta Muse Agent Preview' : 'Pratinjau Agen Meta Muse'}
                </button>
              </div>
              {landscapeTab === 'selector' ? (
                <MatrixDecisionLab moduleId={module.id} onInteract={triggerPracticeVerified} />
              ) : landscapeTab === 'flow' ? (
                wrapReplicaInteraction(<GoogleFlowReplica />)
              ) : (
                wrapReplicaInteraction(<MuseReplica />)
              )}
            </div>
          );
        }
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
                  ? (language === 'en' ? 'Official UI Simulation: How to Connect MCP' : 'Simulasi Resmi UI: Cara Sambungkan MCP')
                  : (language === 'en' ? 'Marketplace & Plugin Audit Simulation' : 'Simulasi Marketplace & Audit Plugin')}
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
                {language === 'en' ? 'Decision Scenario Practice (Matrix Lab)' : 'Latihan Skenario Keputusan (Matrix Lab)'}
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
            {(language === 'en' ? PRACTICE_MISSIONS_EN[module.id] : PRACTICE_MISSIONS[module.id]) || replica.specialControls?.description}
          </p>
          <p className="text-xs text-[#475569] dark:text-[#C0CAD8] pt-1">
            {language === 'en'
              ? `Bridging from Overview (${module.title}): complete the interactive mission below, review key concepts & finish the Checkpoint underneath to unlock Prompting Guide.`
              : `Jembatan dari tahap Materi (${module.title}): jalankan misi praktik di ruang simulator penuh di bawah, lalu cocokkan Poin Konsep dan selesaikan Checkpoint di bagian bawah halaman.`}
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

      {/* Full-Width Interactive Workspace */}
      <div className="space-y-4">
        {!(module.id >= 9 && module.id <= 17) && (
          <div className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-xs text-[#475569] dark:text-[#C0CAD8] flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="font-bold text-[#A94F00] dark:text-[#FFC15C]">
                {language === 'en' ? 'Quick Guide:' : 'Cara Pakai:'}
              </span>
              <span>
                {language === 'en'
                  ? '1) Test a template or control below -> 2) Inspect the live output -> 3) Review Key Points & finish Checkpoint below.'
                  : '1) Klik template atau skenario di bawah -> 2) Amati output penuh di layar -> 3) Cocokkan Poin Konsep & selesaikan Checkpoint di bawah.'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => conceptsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#222D3D] hover:border-[#A94F00] dark:hover:border-[#FFB034] text-[11px] font-bold text-[#17212F] dark:text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Info className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" aria-hidden="true" />
                <span>{t('replica.conceptsTab')} ({replica.hotspots.length})</span>
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {onCompleteCheckpoint && (
                <button
                  type="button"
                  onClick={() => checkpointRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#222D3D] hover:border-[#A94F00] dark:hover:border-[#FFB034] text-[11px] font-bold text-[#17212F] dark:text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <CheckCircle2 className={`w-3.5 h-3.5 ${isCheckpointDone ? 'text-[#13734D] dark:text-[#64D6A1]' : 'text-[#A94F00] dark:text-[#FFC15C]'}`} aria-hidden="true" />
                  <span>{t('replica.checkpointTab')}</span>
                  {isCheckpointDone && <Check className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1]" aria-hidden="true" />}
                </button>
              )}
            </div>
          </div>
        )}

        <ReplicaGuidePanel
          moduleId={module.id}
          conceptsCount={replica.hotspots.length}
          conceptsLabel={t('replica.conceptsTab')}
          checkpointLabel={t('replica.checkpointTab')}
          isCheckpointDone={isCheckpointDone}
          onJumpConcepts={() => conceptsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          onJumpCheckpoint={
            onCompleteCheckpoint
              ? () => checkpointRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              : undefined
          }
        />

        <div data-simulator-stage="true">
          <React.Suspense fallback={<ReplicaLoadingFallback />}>
            {renderSimulator()}
          </React.Suspense>
        </div>
      </div>

      {/* Key Concepts & Points Row (Full-Width Horizontal Grid Below Simulator) */}
      <section
        ref={conceptsRef}
        aria-label={t('replica.keyPoints')}
        className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-2xl p-5 space-y-4 shadow-xs scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D7DEE7] dark:border-[#344154] pb-3">
          <div>
            <h3 className="font-bold text-sm sm:text-base text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-2">
              <Info className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" aria-hidden="true" />
              <span>{t('replica.keyPoints')}</span>
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#C0CAD8] mt-0.5">
              {language === 'en'
                ? 'Compare what you tested in the simulator above with these core concepts:'
                : 'Cocokkan hasil uji Anda pada simulator di atas dengan poin penting berikut:'}
            </p>
          </div>
          <span className="text-[11px] text-[#475569] dark:text-[#C0CAD8] font-mono font-bold">
            {replica.hotspots.length} {t('replica.pointsSuffix')}
          </span>
        </div>

        <div
          className={`grid grid-cols-1 gap-3 ${
            replica.hotspots.length === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'
          }`}
        >
          {replica.hotspots.map((hotspot) => (
            <div
              key={hotspot.id}
              className="bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] rounded-2xl p-4 space-y-2 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-xs sm:text-[13px] font-bold text-[#17212F] dark:text-[#F1F5F9] flex items-start gap-1.5 leading-snug">
                    <Bookmark className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{hotspot.title}</span>
                  </h4>
                  {hotspot.tag && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-white dark:bg-[#1A2230] text-[#A94F00] dark:text-[#FFC15C] border border-[#D7DEE7] dark:border-[#344154] shrink-0">
                      {hotspot.tag}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                  {hotspot.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Checkpoint & Next Action Row */}
      <div ref={checkpointRef} className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch scroll-mt-24">
        {onCompleteCheckpoint && (
          <div className="lg:col-span-8 bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-2xl p-5 shadow-xs">
            <MiniQuizCheckpoint
              checkpointId={replicaQuestion.id}
              title={replicaQuestion.title}
              question={replicaQuestion}
              completedCheckpoints={completedCheckpoints}
              onCompleteCheckpoint={onCompleteCheckpoint}
            />
          </div>
        )}

        <div
          className={`${
            onCompleteCheckpoint ? 'lg:col-span-4' : 'lg:col-span-12'
          } bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs`}
        >
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#475569] dark:text-[#C0CAD8] block">
              {language === 'en' ? 'Next Step' : 'Langkah Selanjutnya'}
            </span>
            {canAdvance ? (
              <p className="text-xs sm:text-sm text-[#13734D] dark:text-[#64D6A1] font-medium leading-relaxed">
                {language === 'en'
                  ? 'Practice verified. Continue to Prompting Guide for ready-to-use templates.'
                  : 'Simulasi terverifikasi. Lanjut ke Panduan Prompting untuk aturan main & contoh template siap pakai.'}
              </p>
            ) : (
              <p className="text-xs sm:text-sm text-[#8A4B00] dark:text-[#FFC15C] leading-relaxed">
                {isCaseStudy ? t('replica.lockedCaseStudyHint') : t('replica.lockedHint')}
              </p>
            )}
          </div>

          <button
            onClick={onAdvanceToQuiz}
            disabled={!canAdvance}
            className="w-full min-h-[44px] py-3.5 px-5 bg-[#FFB034] hover:bg-amber-400 disabled:bg-slate-400 dark:disabled:bg-slate-700 text-[#17212F] font-bold text-xs sm:text-sm rounded-2xl shadow-sm flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{t('replica.nextWorkGuide')}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
