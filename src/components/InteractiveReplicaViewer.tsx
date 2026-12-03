import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { generateWithGemini } from '../services/gemini';
import { 
  Sparkles, Info, Send, Copy, Check, ChevronLeft, ChevronRight, RefreshCw,
  Code2, Brain, Terminal, Eye, ExternalLink, Target
} from 'lucide-react';
import { CourseModule, RCTFState } from '../types';
import { MiniQuizCheckpoint } from './MiniQuizCheckpoint';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { FormattedOutput } from './FormattedOutput';

// Lazy loaded AI Tool Replicas for optimal initial page load speed
const ChatGPTReplica = React.lazy(() => import('./ChatGPTReplica').then(m => ({ default: m.ChatGPTReplica })));
const ClaudeReplica = React.lazy(() => import('./ClaudeReplica').then(m => ({ default: m.ClaudeReplica })));
const GeminiReplica = React.lazy(() => import('./GeminiReplica').then(m => ({ default: m.GeminiReplica })));
const PerplexityReplica = React.lazy(() => import('./PerplexityReplica').then(m => ({ default: m.PerplexityReplica })));
const CopilotReplica = React.lazy(() => import('./CopilotReplica').then(m => ({ default: m.CopilotReplica })));
const MetaAIReplica = React.lazy(() => import('./MetaAIReplica').then(m => ({ default: m.MetaAIReplica })));
const DeepSeekReplica = React.lazy(() => import('./DeepSeekReplica').then(m => ({ default: m.DeepSeekReplica })));
const GeminiNotebookReplica = React.lazy(() => import('./GeminiNotebookReplica').then(m => ({ default: m.GeminiNotebookReplica })));
const GoogleFlowReplica = React.lazy(() => import('./GoogleFlowReplica').then(m => ({ default: m.GoogleFlowReplica })));
const LeonardoAIReplica = React.lazy(() => import('./LeonardoAIReplica').then(m => ({ default: m.LeonardoAIReplica })));
const GoogleStitchReplica = React.lazy(() => import('./GoogleStitchReplica').then(m => ({ default: m.GoogleStitchReplica })));
const StableDiffusionReplica = React.lazy(() => import('./StableDiffusionReplica').then(m => ({ default: m.StableDiffusionReplica })));
const OpenArtReplica = React.lazy(() => import('./OpenArtReplica').then(m => ({ default: m.OpenArtReplica })));
const CraiyonReplica = React.lazy(() => import('./CraiyonReplica').then(m => ({ default: m.CraiyonReplica })));
const ElevenLabsReplica = React.lazy(() => import('./ElevenLabsReplica').then(m => ({ default: m.ElevenLabsReplica })));
const SunoReplica = React.lazy(() => import('./SunoReplica').then(m => ({ default: m.SunoReplica })));
const GoogleAIStudioReplica = React.lazy(() => import('./GoogleAIStudioReplica').then(m => ({ default: m.GoogleAIStudioReplica })));
const TrebloReplica = React.lazy(() => import('./TrebloReplica').then(m => ({ default: m.TrebloReplica })));
const FathomReplica = React.lazy(() => import('./FathomReplica').then(m => ({ default: m.FathomReplica })));
const GeminiGemsReplica = React.lazy(() => import('./GeminiGemsReplica').then(m => ({ default: m.GeminiGemsReplica })));
const MistralVibeReplica = React.lazy(() => import('./MistralVibeReplica').then(m => ({ default: m.MistralVibeReplica })));
const ClaudeFeaturesReplica = React.lazy(() => import('./ClaudeFeaturesReplica').then(m => ({ default: m.ClaudeFeaturesReplica })));
const KimiAiReplica = React.lazy(() => import('./KimiAiReplica').then(m => ({ default: m.KimiAiReplica })));
const LumoReplica = React.lazy(() => import('./LumoReplica').then(m => ({ default: m.LumoReplica })));
const LovableReplica = React.lazy(() => import('./LovableReplica').then(m => ({ default: m.LovableReplica })));
const GammaReplica = React.lazy(() => import('./GammaReplica').then(m => ({ default: m.GammaReplica })));
const ManusReplica = React.lazy(() => import('./ManusReplica').then(m => ({ default: m.ManusReplica })));
const NotionAiReplica = React.lazy(() => import('./NotionAiReplica').then(m => ({ default: m.NotionAiReplica })));

const ReplicaLoadingFallback = () => (
  <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center flex flex-col items-center justify-center min-h-[350px] shadow-lg animate-pulse">
    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center mb-3">
      <Sparkles className="w-6 h-6 text-indigo-500 animate-spin" />
    </div>
    <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Memuat Simulator Interactive AI...</p>
    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Menyiapkan antarmuka modul yang dipilih</p>
  </div>
);

interface InteractiveReplicaViewerProps {
  module: CourseModule;
  onAdvanceToQuiz: () => void;
 canAdvance?: boolean;
  completedCheckpoints?: string[];
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
}

export const InteractiveReplicaViewer: React.FC<InteractiveReplicaViewerProps> = ({
  module,
  onAdvanceToQuiz,
 canAdvance = true,
  completedCheckpoints,
  onCompleteCheckpoint,
}) => {
  const replica = module.content.interactiveReplica;
  const replicaQuestion = getSectionCheckpointQuestion(module, 'replica');
 const practiceCheckpointId = `m${module.id}-replica-practice`;
 const isPracticeVerified = completedCheckpoints?.includes(practiceCheckpointId) ?? false;

  // Helper to build 4-line RCTF prompt string
  const buildRCTFPromptString = (r: RCTFState) => {
    return `[ROLE]: ${r.role}\n[CONTEXT]: ${r.context}\n[TASK]: ${r.task}\n[FORMAT]: ${r.format}`;
  };

  // Special UI states per LLM
  // Module 1 (RCTF)
  const [rctf, setRctf] = useState<RCTFState>({
    role: 'Pakar Komunikasi & Edukasi AI',
    context: 'Untuk mahasiswa yang baru belajar AI',
    task: 'Jelaskan cara kerja dasar LLM dalam 2 kalimat ringkas',
    format: 'Poin-poin sederhana dengan analogi koki restoran',
  });

  // Prompt execution state
  const [userPrompt, setUserPrompt] = useState<string>('');
  const [currentResponse, setCurrentResponse] = useState<string>(replica.simulatedResponse);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [rightTab, setRightTab] = useState<'features' | 'checkpoint'>('features');
  const [hotspotPage, setHotspotPage] = useState(0);
  const HOTSPOTS_PER_PAGE = 3;
  const isCheckpointDone = completedCheckpoints?.includes(replicaQuestion.id) ?? false;

  const triggerPracticeVerified = () => {
 if (!isPracticeVerified && onCompleteCheckpoint) {
 onCompleteCheckpoint(practiceCheckpointId, 50);
      try {
        confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
      } catch (e) {}
    }
  };

  // Sync prompt on module change or initial load
  useEffect(() => {
    if (module.id === 1) {
      setUserPrompt(buildRCTFPromptString(rctf));
    } else {
      setUserPrompt(replica.initialPrompt);
    }
    setCurrentResponse(replica.simulatedResponse);
    setHotspotPage(0);
    setRightTab('features');
  }, [module.id]);

  // Handler for RCTF input updates with real-time prompt sync
  const handleRctfChange = (field: keyof RCTFState, value: string) => {
    const updated = { ...rctf, [field]: value };
    setRctf(updated);
    if (module.id === 1) {
      setUserPrompt(buildRCTFPromptString(updated));
    }
  };

  // Module 3 (Claude Artifacts)
  const [showArtifactPanel, setShowArtifactPanel] = useState(true);

  // Module 6 (Copilot Styles)
  const [copilotStyle, setCopilotStyle] = useState<'creative' | 'balanced' | 'precise'>('balanced');

  // Module 8 (DeepSeek Reasoning)
  const [showThoughtAccordion, setShowThoughtAccordion] = useState(true);

  // Execute Prompt Handler (Offline Mode)
  const handleExecutePrompt = async () => {
    setIsLoading(true);
    
    try {
      const realAiResponse = await generateWithGemini(userPrompt);
      if (realAiResponse) {
        if (module.id === 1) {
          setCurrentResponse(`[Respon Live AI Prompt Terstruktur RCTF]\n\n${realAiResponse}`);
        } else {
          setCurrentResponse(`[Respon Live AI (${replica.llmName})]\n\n${realAiResponse}`);
        }
      } else {
        // Fallback jika API habis atau gagal
        if (module.id === 1) {
          setCurrentResponse(
            `[Respon Simulasi AI Prompt Terstruktur RCTF]\n\nHalo! Bertindak sebagai ${rctf.role || 'Asisten AI'}:\n\nBerdasarkan situasi (${rctf.context || 'Konteks Umum'}), berikut adalah solusi tugas "${rctf.task || 'Tugas Utama'}":\n\n1. **Poin Utama**: Large Language Model bekerja dengan memprediksi kata berikutnya paling logis berdasarkan ribuan data yang telah dipelajari.\n2. **Analogi Koki**: Bayangkan LLM seperti koki handal yang meracik masakan (jawaban) berdasarkan resep dan pesanan khusus (prompt) yang Anda berikan.\n\n(Hasil disusun rapi sesuai format: ${rctf.format || 'Poin-poin sederhana'})`
          );
        } else {
          setCurrentResponse(
            `[Respon Simulasi ${replica.llmName}]\n\nInstruksi "${userPrompt}" berhasil diproses secara instan!\n\nBerikut adalah respon terstruktur sesuai fitur utama ${replica.llmName}. Eksperimen dengan variasi kata kunci untuk melihat perubahan hasil.`
          );
        }
      }
    } catch (err) {
      if (module.id === 1) {
        setCurrentResponse(
          `[Respon Simulasi AI Prompt Terstruktur RCTF]\n\nHalo! Bertindak sebagai ${rctf.role || 'Asisten AI'}:\n\nBerdasarkan situasi (${rctf.context || 'Konteks Umum'}), berikut adalah solusi tugas "${rctf.task || 'Tugas Utama'}":\n\n1. **Poin Utama**: Large Language Model bekerja dengan memprediksi kata berikutnya paling logis berdasarkan ribuan data yang telah dipelajari.\n2. **Analogi Koki**: Bayangkan LLM seperti koki handal yang meracik masakan (jawaban) berdasarkan resep dan pesanan khusus (prompt) yang Anda berikan.\n\n(Hasil disusun rapi sesuai format: ${rctf.format || 'Poin-poin sederhana'})`
        );
      } else {
        setCurrentResponse(
          `[Respon Simulasi ${replica.llmName}]\n\nInstruksi "${userPrompt}" berhasil diproses secara instan!\n\nBerikut adalah respon terstruktur sesuai fitur utama ${replica.llmName}. Eksperimen dengan variasi kata kunci untuk melihat perubahan hasil.`
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(userPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getModulePracticeMission = (modId: number, modTitle: string): string => {
    switch (modId) {
      case 1:
        return 'Lengkapi 4 parameter kerangka RCTF (Role, Context, Task, Format) di bawah untuk memicu pembuat prompt terstruktur!';
      case 2:
        return 'Eksplorasi perintah percakapan, beralih model GPT-4o / Reasoning, atau klik sampel prompt ChatGPT di dalam simulator!';
      case 3:
        return 'Uji fitur Artifacts dengan membuat komponen kode React/SVG dan perhatikan bagaimana panel pratinjau muncul di sisi kanan!';
      case 4:
        return 'Coba fitur pemrosesan multimodal Gemini dengan memasukkan teks atau mengunggah sampel gambar untuk dianalisis!';
      case 5:
        return 'Ketik topik pencarian untuk melihat bagaimana Perplexity AI menyajikan jawaban terstruktur dengan sitasi sumber klaim!';
      case 6:
        return 'Jelajahi antarmuka Copilot dan klik tiap bagian untuk melihat fungsinya.';
      case 7:
        return 'Jelajahi antarmuka Meta AI dan klik tiap bagian untuk melihat fungsinya.';
      case 8:
        return 'Aktifkan mode "Reasoning Chain R1" untuk melihat langkah penalaran terperinci AI sebelum memberikan jawaban akhir!';
      case 9:
        return 'Unggah sampel dokumen/PDF ke NotebookLM untuk membuat ringkasan rangkuman, FAQ otomatis, serta draf skrip Audio Overview!';
      case 10:
        return 'Susun rantai alur kerja otomatisasi Google Flow dengan menghubungkan node pemicu, analisis AI, dan tindakan output!';
      case 11:
        return 'Ketik deskripsi prompt visual dan atur gaya artistik (PhotoReal, Anime, Alchemy) untuk menghasilkan karya seni digital!';
      case 12:
        return 'Gabungkan komponen UI React dan Tailwind CSS menggunakan Google Stitch untuk membangun tata letak aplikasi cerdas!';
      case 13:
        return 'Uji pengaturan Sampler, CFG Scale, dan Negative Prompt pada Stable Diffusion untuk mengontrol detail sintesis gambar!';
      case 14:
        return 'Gunakan canvas OpenArt untuk melatih gaya visual, menerapkan Inpainting, atau mengubah sketsa draf menjadi lukisan realistis!';
      case 15:
        return 'Ketik deskripsi gambar visual dan klik "Generate Image (Offline AI Engine)" untuk memproses 4 variasi gambar secara instan!';
      case 16:
        return 'Ketik naskah teks, pilih karakter suara (Rachel/Adam), lalu klik "Generate Voice Audio" untuk mendengarkan audio suara sintetis!';
      case 17:
        return 'Ketik judul lagu dan genre musik, lalu klik "Generate 2 Song Versions" untuk memutar lagu lengkap dengan lirik instan!';
      case 18:
        return 'Uji pembuatan System Instructions, atur parameter Temperature & Top-P, serta dapatkan kode cURL/Python API secara langsung!';
      case 19:
        return 'Komposisikan trek musik latar dan efek audio AI dengan menyesuaikan Tempo, Instrumen, serta Mood di studio Treblo!';
      case 20:
        return 'Pilih sampel notulensi rapat Fathom AI dan jalankan analisis otomatis untuk menghasilkan poin aksi & ringkasan eksekutif!';
      case 21:
        return 'Pilih persona Gem spesialis (Marketing Pro, Coding Coach, Study Buddy) dan mulailah konsultasi terfokus sesuai topik!';
      case 22:
        return 'Ketik instruksi tugas pengembangan perangkat lunak dan saksikan agen Mistral Vibe merencanakan serta mengeksekusi kode secara mandiri!';
      case 23:
        return 'Jelajahi integrasi Claude Studio mulai dari tahap Pembuatan Proyek, Manajemen Pengetahuan, hingga Penulisan Dokumen Artefak!';
      case 24:
        return 'Uji kapasitas analisis dokumen konteks 2 Juta Token dengan beralih di antara mode Kimi AI (Chat, Work, Code, Claw)!';
      case 25:
        return 'Jalankan asisten Lumo AI multimodal untuk pencarian jawaban presisi tinggi, pemrosesan dokumen visual, dan pembuatan gambar!';
      case 26:
        return 'Klik salah satu chip prompt cepat atau ketik deskripsi aplikasi web Anda untuk melihat keajaiban pembuatan antarmuka React instan!';
      case 27:
        return 'Ketik topik presentasi dan biarkan Gamma AI menyusun slide presentasi, dokumen, atau halaman web terstruktur secara otomatis!';
      case 28:
        return 'Jalankan agen mandiri Manus AI untuk mengeksekusi riset mendalam, navigasi web, dan penyusunan laporan kompleks tanpa henti!';
      case 29:
        return 'Manfaatkan Notion AI untuk meringkas catatan rapat, memformat tabel database otomatis, dan menyusun draf dokumen kerja!';
      default:
        return `Uji coba interaksi di dalam simulator di bawah untuk memahami fitur utama dari platform ${modTitle}!`;
    }
  };

  return (
 <div className="brand-simulator space-y-6 text-slate-900 dark:text-slate-100">
      {/* Top Banner Guide (Dark Navy matching Roadmap Group Banner) */}
      <div className="bg-[#0d1322] border border-slate-800 rounded-3xl p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 shadow-xl text-white">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-black bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 shadow-sm">
              Bagian 2 Dari 4
            </span>
            <span className="text-xs text-slate-400 font-bold">Simulasi Tampilan &amp; Praktik Fitur</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
            Tampilan Interaktif {replica.llmName}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Pelajari panduan fitur utama dan coba simulasi instruksi secara interaktif di bawah ini.
          </p>
        </div>

        <button
          onClick={onAdvanceToQuiz}
 disabled={!canAdvance}
 className="shrink-0 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-600 disabled:hover:bg-slate-600 text-white font-black text-xs rounded-2xl shadow-md flex items-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 active:scale-95"
        >
          <span>Lanjut ke Panduan Prompting</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Micro-Mission Banner */}
      <div className="p-5 rounded-3xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-slate-900 dark:text-white">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-purple-100 dark:bg-purple-900/60 border border-purple-200 dark:border-purple-700 flex items-center justify-center shrink-0 shadow-xs">
            <Target className="w-5 h-5 text-purple-700 dark:text-purple-300" />
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] font-black text-purple-700 dark:text-purple-300 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Misi Praktik Modul {module.id}
            </span>
            <p className="text-xs sm:text-sm font-black text-slate-900 dark:text-white leading-snug">
              {getModulePracticeMission(module.id, module.title)}
            </p>
          </div>
        </div>

        {isPracticeVerified ? (
          <span className="shrink-0 px-4 py-2 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 text-xs font-black flex items-center gap-1.5 shadow-xs animate-fadeIn">
            <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Praktik Terverifikasi (+50 XP)
          </span>
        ) : (
          <span className="shrink-0 px-4 py-2 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 text-xs font-black shadow-xs">
            Uji Coba Simulator
          </span>
        )}
      </div>

      {/* Main Interactive Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Simulated Interface Replica (8 cols) */}
 <div className="lg:col-span-8 space-y-4" onClick={triggerPracticeVerified}>
          <React.Suspense fallback={<ReplicaLoadingFallback />}>
          {module.id === 2 ? (
            <ChatGPTReplica />
          ) : module.id === 3 ? (
            <ClaudeReplica />
          ) : module.id === 4 ? (
            <GeminiReplica />
          ) : module.id === 5 ? (
            <PerplexityReplica />
          ) : module.id === 6 ? (
            <CopilotReplica />
          ) : module.id === 7 ? (
            <MetaAIReplica />
          ) : module.id === 8 || module.slug === 'deepseek' ? (
            <DeepSeekReplica />
          ) : module.id === 9 || module.slug === 'gemini-notebook' ? (
            <GeminiNotebookReplica />
          ) : module.id === 10 || module.slug === 'google-flow' ? (
            <GoogleFlowReplica />
          ) : module.id === 11 || module.slug === 'leonardo-ai' ? (
            <LeonardoAIReplica />
          ) : module.id === 12 || module.slug === 'google-stitch' ? (
            <GoogleStitchReplica />
          ) : module.id === 13 || module.slug === 'stable-diffusion' ? (
            <StableDiffusionReplica />
          ) : module.id === 14 || module.slug === 'openart' ? (
            <OpenArtReplica />
          ) : module.id === 15 || module.slug === 'craiyon' ? (
            <CraiyonReplica />
          ) : module.id === 16 || module.slug === 'elevenlabs' ? (
            <ElevenLabsReplica />
          ) : module.id === 17 || module.slug === 'suno' ? (
            <SunoReplica />
          ) : module.id === 18 || module.slug === 'google-ai-studio' ? (
            <GoogleAIStudioReplica />
          ) : module.id === 19 || module.slug === 'sonauto' || module.slug === 'treblo' ? (
            <TrebloReplica />
          ) : module.id === 20 || module.slug === 'fathom' ? (
            <FathomReplica />
          ) : module.id === 21 || module.slug === 'gemini-gems' ? (
            <GeminiGemsReplica />
          ) : module.id === 22 || module.slug === 'mistral-vibe' ? (
            <MistralVibeReplica />
          ) : module.id === 23 || module.slug === 'claude-features' ? (
            <ClaudeFeaturesReplica />
          ) : module.id === 24 || module.slug === 'kimi-ai' ? (
            <KimiAiReplica />
          ) : module.id === 25 || module.slug === 'lumo-ai' || module.slug === 'lumo' || (replica?.llmName && replica.llmName.toLowerCase().includes('lumo')) ? (
            <LumoReplica />
          ) : module.id === 26 || module.slug === 'lovable' || module.slug === 'lovable-ai' || (replica?.llmName && replica.llmName.toLowerCase().includes('lovable')) ? (
            <LovableReplica />
          ) : module.id === 27 || module.slug === 'gamma' || module.slug === 'gamma-ai' || (replica?.llmName && replica.llmName.toLowerCase().includes('gamma')) ? (
            <GammaReplica />
          ) : module.id === 28 || module.slug === 'manus' || module.slug === 'manus-ai' || (replica?.llmName && replica.llmName.toLowerCase().includes('manus')) ? (
            <ManusReplica />
          ) : module.id === 29 || module.slug === 'notion' || module.slug === 'notion-ai' || (replica?.llmName && replica.llmName.toLowerCase().includes('notion')) ? (
            <NotionAiReplica />
          ) : (
            <div className="relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1322] overflow-hidden shadow-sm">
              {/* Top Bar Replica Header */}
              <div className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-xs font-black text-slate-800 dark:text-slate-100 flex items-center gap-2 ml-2">
                    <Terminal className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    {replica.llmName} Simulator
                  </span>
                </div>

                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white dark:bg-slate-800 text-indigo-700 dark:text-indigo-300 border border-slate-200 dark:border-slate-700">
                  {replica.badgeText}
                </span>
              </div>

            {/* Special Interactive Controls Section per Module */}
            {module.id === 1 && (
              <div className="p-5 sm:p-6 bg-slate-50 dark:bg-slate-900/70 border-b border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs sm:text-sm font-black text-amber-700 dark:text-amber-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-500" /> Formula RCTF Interactive Builder
                  </span>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                    Edit parameter untuk memperbarui prompt box
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-[11px] text-amber-800 dark:text-amber-300 font-bold block">[R] ROLE (Peran AI):</label>
                    <input
                      type="text"
                      value={rctf.role}
                      onChange={(e) => handleRctfChange('role', e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-amber-500 focus:outline-none transition-colors shadow-xs"
                      placeholder="Peran AI..."
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-sky-800 dark:text-sky-300 font-bold block">[C] CONTEXT (Konteks Situasi):</label>
                    <input
                      type="text"
                      value={rctf.context}
                      onChange={(e) => handleRctfChange('context', e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-sky-500 focus:outline-none transition-colors shadow-xs"
                      placeholder="Konteks situasi..."
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-emerald-800 dark:text-emerald-300 font-bold block">[T] TASK (Tugas Utama):</label>
                    <input
                      type="text"
                      value={rctf.task}
                      onChange={(e) => handleRctfChange('task', e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition-colors shadow-xs"
                      placeholder="Tugas utama..."
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] text-purple-800 dark:text-purple-300 font-bold block">[F] FORMAT (Format Output):</label>
                    <input
                      type="text"
                      value={rctf.format}
                      onChange={(e) => handleRctfChange('format', e.target.value)}
                      className="w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:border-purple-500 focus:outline-none transition-colors shadow-xs"
                      placeholder="Format output..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Special Controls: Claude Artifacts Toggle (Module 3) */}
            {module.id === 3 && (
              <div className="p-3.5 bg-amber-50 border-b border-amber-200 flex items-center justify-between text-xs">
                <span className="text-amber-800 font-bold flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-amber-600" /> Mode Artifacts Active (Anthropic Jendela Terpisah)
                </span>
                <button
                  onClick={() => setShowArtifactPanel(!showArtifactPanel)}
                  className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-colors cursor-pointer shadow-xs"
                >
                  {showArtifactPanel ? 'Sembunyikan Panel' : 'Tampilkan Panel Preview'}
                </button>
              </div>
            )}

            {/* Special Controls: Copilot Styles (Module 6) */}
            {module.id === 6 && (
              <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-xs">
                <span className="text-slate-700 font-bold">Pilih Conversation Style:</span>
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-slate-200">
                  <button
                    onClick={() => setCopilotStyle('creative')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black ${copilotStyle === 'creative' ? 'bg-pink-600 text-white' : 'text-slate-500'}`}
                  >
                    Creative
                  </button>
                  <button
                    onClick={() => setCopilotStyle('balanced')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black ${copilotStyle === 'balanced' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}
                  >
                    Balanced
                  </button>
                  <button
                    onClick={() => setCopilotStyle('precise')}
                    className={`px-3 py-1.5 rounded-lg text-xs font-black ${copilotStyle === 'precise' ? 'bg-emerald-600 text-white' : 'text-slate-500'}`}
                  >
                    Precise
                  </button>
                </div>
              </div>
            )}

            {/* Special Controls: DeepSeek Reasoning Thought Accordion (Module 8) */}
            {module.id === 8 && (
              <div className="p-3.5 bg-blue-50 border-b border-blue-200 flex items-center justify-between text-xs">
                <span className="text-blue-800 font-bold flex items-center gap-2">
                  <Brain className="w-4 h-4 text-blue-600" /> DeepSeek-R1 Thought Chain Mode
                </span>
                <button
                  onClick={() => setShowThoughtAccordion(!showThoughtAccordion)}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-xl transition-colors cursor-pointer"
                >
                  {showThoughtAccordion ? 'Tutup <thought>' : 'Buka <thought>'}
                </button>
              </div>
            )}

            {/* Main Interactive Chat Area */}
            <div className="p-6 space-y-4 min-h-[360px] max-h-[480px] overflow-y-auto relative bg-slate-50/60 dark:bg-slate-950/60">
              {/* User Prompt Bubble */}
              <div className="flex justify-end">
                <div className="bg-indigo-600 text-white rounded-3xl rounded-tr-none px-5 py-3.5 max-w-lg text-xs leading-relaxed shadow-md">
                  <p className="font-bold text-[10px] text-indigo-200 mb-1 uppercase tracking-wider">
                    {module.id === 1 ? 'Formula Prompt RCTF:' : 'Instruksi Pengguna:'}
                  </p>
                  <div className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed">
                    {userPrompt}
                  </div>
                </div>
              </div>

              {/* AI Thought Accordion for DeepSeek (Module 8) */}
              {module.id === 8 && showThoughtAccordion && (
                <div className="bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-800 rounded-2xl p-4 text-xs space-y-2 shadow-xs">
                  <div className="flex items-center justify-between text-blue-700 dark:text-blue-300 font-mono text-[11px] font-bold">
                    <span className="flex items-center gap-1.5">
                      <Brain className="w-4 h-4" /> &lt;thought&gt; (Proses Berpikir R1 - 4.2 Detik)
                    </span>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">MoE Activated</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 font-mono text-[11px] leading-relaxed italic bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                    1. Menganalisis batasan teka-teki: Kotak Apel, Jeruk, dan Campuran. All labels are wrong.<br />
                    2. Menguji pilihan kotak pertama: Jika membuka &apos;Campuran&apos;, isinya tidak mungkin campuran (karena label salah). Maka isinya 100% murni.<br />
                    3. Menarik deduksi logis secara berantai untuk sisa 2 kotak lainnya...
                  </p>
                </div>
              )}

              {/* AI Response Bubble */}
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 rounded-3xl rounded-tl-none p-5 sm:p-6 max-w-xl text-xs leading-relaxed space-y-3 shadow-md">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
                    <span className="font-black text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      Respon {replica.llmName}
                    </span>
                    <button
                      onClick={handleCopyPrompt}
                      className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 text-[11px] font-bold cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      {copied ? 'Tersalin' : 'Salin Respon'}
                    </button>
                  </div>

                  <FormattedOutput
                    text={currentResponse}
                    className="text-slate-700 dark:text-slate-200 font-normal leading-relaxed text-xs sm:text-sm"
                  />

                  {/* Claude Artifacts Window Panel Mockup inside */}
                  {module.id === 3 && showArtifactPanel && (
                    <div className="mt-3 p-4 bg-slate-50 border border-amber-300 rounded-2xl space-y-3">
                      <div className="flex items-center justify-between text-amber-800 text-[11px] font-bold">
                        <span className="flex items-center gap-1.5">
                          <Eye className="w-4 h-4" /> Artifacts Preview: React Button Component
                        </span>
                        <span className="text-[10px] bg-amber-100 text-amber-800 px-2.5 py-0.5 rounded-full border border-amber-300">
                          Live Render
                        </span>
                      </div>
                      <div className="p-5 bg-white rounded-xl text-center flex items-center justify-center border border-slate-200">
                        <button className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black rounded-xl shadow-md active:scale-95 transition-all text-xs cursor-pointer">
                          Tombol Interaktif Claude
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Perplexity Citations Box (Module 5) */}
                  {module.id === 5 && (
                    <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-2">
                      <span className="text-[10px] font-bold text-sky-700 uppercase tracking-wider block">
                        Rujukan Sitasi Real-time:
                      </span>
                      <div className="grid grid-cols-2 gap-2 text-[10px]">
                        <a href="#cit1" className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 text-slate-700 flex items-center gap-1.5 transition-colors">
                          <ExternalLink className="w-3.5 h-3.5 text-sky-600" /> [1] TechReport AI 2026
                        </a>
                        <a href="#cit2" className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl border border-slate-200 text-slate-700 flex items-center gap-1.5 transition-colors">
                          <ExternalLink className="w-3.5 h-3.5 text-sky-600" /> [2] Statista Report
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom Interactive Prompt Input Box */}
            <div className="bg-white dark:bg-[#0d1322] border-t border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3">
              {module.id === 1 ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-black text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      Hasil Prompt Box (Terupdate Otomatis 4 Baris):
                    </label>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                      Format Baris Terpisah [R, C, T, F]
                    </span>
                  </div>
                  <textarea
                    rows={4}
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    placeholder="Hasil prompt terstruktur..."
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-2xl p-4 text-xs font-mono text-slate-900 dark:text-white leading-relaxed focus:outline-none focus:border-indigo-500 resize-none shadow-inner"
                  />
                  <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
                    <button
                      onClick={handleCopyPrompt}
                      className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center gap-2 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer"
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />}
                      {copied ? 'Tersalin!' : 'Salin Prompt Box'}
                    </button>
                    <button
                      onClick={handleExecutePrompt}
                      disabled={isLoading}
                      className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-xl flex items-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                      Proses Ke Simulator
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <input
                    type="text"
                    value={userPrompt}
                    onChange={(e) => setUserPrompt(e.target.value)}
                    placeholder={`Tulis atau ubah instruksi untuk ${replica.llmName}...`}
                    className="flex-1 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 rounded-2xl px-4 py-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white dark:focus:bg-slate-900"
                  />
                  <button
                    onClick={handleExecutePrompt}
                    disabled={isLoading}
                    className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs rounded-2xl flex items-center gap-2 transition-all shadow-md shrink-0 cursor-pointer"
                  >
                    {isLoading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                    Kirim
                  </button>
                </div>
              )}
            </div>
          </div>
          )}
          </React.Suspense>
        </div>

        {/* Right Column: Feature Breakdown & Checkpoint (4 cols, Tabbed + Paginated) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4 shadow-sm text-slate-900 dark:text-slate-100">
            {/* Compact Tab Switcher */}
            {onCompleteCheckpoint ? (
              <div className="grid grid-cols-2 gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => setRightTab('features')}
                  className={`py-2 px-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    rightTab === 'features'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Info className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  <span>Fitur ({replica.hotspots.length})</span>
                </button>
                <button
                  onClick={() => setRightTab('checkpoint')}
                  className={`py-2 px-2.5 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    rightTab === 'checkpoint'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Sparkles className={`w-3.5 h-3.5 shrink-0 ${isCheckpointDone ? 'text-emerald-500' : 'text-purple-500'}`} />
                  <span>Checkpoint</span>
                  {isCheckpointDone && <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                <h3 className="font-black text-sm sm:text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-amber-500" />
                  Panduan Fitur Platform
                </h3>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono font-bold">
                  {replica.hotspots.length} Fitur Utama
                </span>
              </div>
            )}

            {/* Tab 1: Paginated Feature Cards List */}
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
                        className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-1.5 transition-all hover:border-slate-300 dark:hover:border-slate-700"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-1.5 min-w-0">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                            <span className="truncate">{hotspot.title}</span>
                          </h4>
                          {hotspot.tag && (
                            <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shrink-0">
                              {hotspot.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                          {hotspot.description}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Pagination Controls */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between pt-1">
                      <button
                        onClick={() => setHotspotPage((p) => Math.max(0, p - 1))}
                        disabled={safePage === 0}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 dark:text-slate-200 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-3.5 h-3.5" />
                        <span>Sebelumnya</span>
                      </button>

                      <span className="text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400">
                        Hal {safePage + 1} / {totalPages}
                      </span>

                      <button
                        onClick={() => setHotspotPage((p) => Math.min(totalPages - 1, p + 1))}
                        disabled={safePage >= totalPages - 1}
                        className="px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-700 dark:text-slate-200 text-[11px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>Berikutnya</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {onCompleteCheckpoint && (
                    <button
                      onClick={() => setRightTab('checkpoint')}
                      className="w-full py-2 px-3 rounded-xl bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 dark:hover:bg-purple-900/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <span>Buka Mid-Module Checkpoint</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })()}

            {/* Tab 2: Mid-Module Checkpoint */}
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

            {/* Advance Button */}
            <button
              onClick={onAdvanceToQuiz}
              disabled={!canAdvance}
              className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-600 disabled:hover:bg-slate-600 text-white font-black text-xs sm:text-sm rounded-2xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 active:scale-95"
            >
              <span>Saya Paham, Siap Uji Kuis Modul</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            {!canAdvance && (
              <p className="text-xs text-amber-700 dark:text-amber-300 text-center">
                Coba simulasi dan jawab checkpoint dengan benar untuk melanjutkan.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
