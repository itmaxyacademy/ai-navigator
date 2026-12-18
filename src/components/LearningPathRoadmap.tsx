import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  MessageSquare, Feather, Search, Bot, Share2, BrainCircuit, BookOpen,
  CheckCircle2, Lock, ArrowRight, Trophy, Clock, Star, Award, Compass,
  Gift, X, ChevronRight, Check, Video, Music, Terminal, Gem,
  Download, ShieldCheck, Cpu, AlertTriangle, Layers, PenTool, Workflow, Code, Link, Wand2, Store, Globe
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CourseModule, UserProgress } from '../types';
import { SectionSyncBadge } from './CloudSyncStatus';
import { useTierAccess, isLocalDevEnv } from '../hooks/useTierAccess';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { calculateRemainingTimeMinutes, getUserLevelInfo, normalizeModuleScore } from '../lib/gamification';
import { Language, translate } from '../i18n/translations';
import { useContentLocale, useLocalizedModules } from '../i18n/contentRegistry';

interface LearningPathRoadmapProps {
  language: Language;
  modules: CourseModule[];
  progress: UserProgress;
  onSelectModule: (moduleId: number) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenStreakModal?: () => void;
  onOpenAchievements?: () => void;
  onAwardXp?: (amount: number, label: string) => void;
  onOpenChest?: (chestId: number, xpReward: number, chestTitle: string) => void;
  onOpenUpgradeModal?: (targetModuleId?: number) => void;
  onOpenCapstoneModal?: () => void;
  onOpenCertificateModal?: (certType?: 'capstone' | 'completion') => void;
}

// Kelompok 5 modul utama
interface GroupData {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  moduleRange: [number, number];
  solidColor: string;
  borderColor: string;
  badgeBg: string;
  iconName: string;
}

const PATH_GROUPS: GroupData[] = [
  {
    id: 1,
    title: "KELOMPOK 1: Fondasi & Batasan AI",
    subtitle: "Sejarah AI, How AI Works (Token & Temperature), dan Limitasi AI",
    badge: "Free Trial (Modul 1-3)",
    moduleRange: [1, 3],
    solidColor: "bg-blue-600",
    borderColor: "border-blue-500/40",
    badgeBg: "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30",
    iconName: "Compass",
  },
  {
    id: 2,
    title: "KELOMPOK 2: Etika Indonesia, 4D & RCTF-A Prompting",
    subtitle: "UU PDP, UU ITE, SE Menkominfo 9/2023, 4D Framework, Effective & RCTF-A Prompting",
    badge: "Tier 1 Fondasi Kerja (Modul 4-8)",
    moduleRange: [4, 8],
    solidColor: "bg-emerald-600",
    borderColor: "border-emerald-500/40",
    badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30",
    iconName: "ShieldCheck",
  },
  {
    id: 3,
    title: "KELOMPOK 3: Ekosistem Gemini, GPT & Claude",
    subtitle: "Perbandingan Workspace, Canvas, Projects, Artifacts, Deep Research & Skills",
    badge: "Lingkungan Utama (Modul 9-11)",
    moduleRange: [9, 11],
    solidColor: "bg-amber-500",
    borderColor: "border-amber-500/40",
    badgeBg: "bg-amber-50 text-amber-900 border-amber-200 dark:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/30",
    iconName: "Layers",
  },
  {
    id: 4,
    title: "KELOMPOK 4: Grounded AI, PRD & Ekstensibilitas",
    subtitle: "NotebookLM Studio, Google AI Studio & PRD, Connector (MCP), Skills & Plugin",
    badge: "Tier 2 Spesialisasi (Modul 12-16)",
    moduleRange: [12, 16],
    solidColor: "bg-purple-600",
    borderColor: "border-purple-500/40",
    badgeBg: "bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-500/20 dark:text-purple-300 dark:border-purple-500/30",
    iconName: "Bot",
  },
  {
    id: 5,
    title: "KELOMPOK 5: Lanskap Terkini, Produktivitas, Kompendium & AI Tools",
    subtitle: "Muse AI, Google Flow, Qwen, Antigravity, Duck.ai, Hugging Face, OpenRouter, AI for Productivity, 50 Kosakata AI & 100+ AI Tools (20 Bidang)",
    badge: "Strategi & Kompendium (Modul 17-20)",
    moduleRange: [17, 20],
    solidColor: "bg-slate-700",
    borderColor: "border-slate-500/40",
    badgeBg: "bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700",
    iconName: "Trophy",
  },
];

// Data peti harta karun milestone
interface TreasureChestData {
  id: number;
  afterModuleId: number;
  title: string;
  bonusToolName: string;
  xpReward: number;
  badgeReward: string;
  icon: string;
  description: string;
  miniTutorial: {
    overview: string;
    keyTips: string[];
    samplePrompt: string;
  };
}

const TREASURE_CHESTS: TreasureChestData[] = [
  {
    id: 1,
    afterModuleId: 3,
    title: "Bonus Toolkit 1: Checklist Calibrated Trust",
    bonusToolName: "Audit Cepat 4 Sifat LLM",
    xpReward: 100,
    badgeReward: "Calibrated Explorer",
    icon: "Gift",
    description: "Bonus spesial setelah Free Trial! Gunakan checklist 4 pertanyaan ini sebelum memakai output AI di tugas nyata.",
    miniTutorial: {
      overview: "Memahami spektrum batasan AI membantu Anda tahu kapan cukup pakai draf langsung dan kapan wajib verifikasi dokumen sumber.",
      keyTips: [
        "Cek apakah pertanyaan membutuhkan fakta pasca-pelatihan; jika iya, lampirkan dokumen atau aktifkan pencarian web.",
        "Untuk perhitungan uang atau pajak, minta model menulis rumus spreadsheet atau kode, bukan menebak angka akhir.",
        "Jika chat sudah panjang dan aturan format terlewat, rangkum konteks lalu buka sesi bersih."
      ],
      samplePrompt: "Jawab hanya dari teks terlampir di bawah. Jika angkanya tidak tercantum, tulis 'Data belum tersedia' tanpa menebak."
    }
  },
  {
    id: 2,
    afterModuleId: 6,
    title: "Bonus Toolkit 2: Sanitasi Data UU PDP",
    bonusToolName: "Template Placeholder Aman",
    xpReward: 150,
    badgeReward: "Privacy Steward",
    icon: "Gift",
    description: "Bonus spesial! Amankan NIK, nama nasabah, dan angka rahasia dengan token samaran sebelum memproses data di AI publik.",
    miniTutorial: {
      overview: "Anonimisasi menjaga struktur analisis tetap berjalan tanpa memindahkan data pribadi teridentifikasi ke layanan publik.",
      keyTips: [
        "Ganti nama lengkap, NIK, email, dan nomor telepon menjadi kode seperti [Pelanggan-01] atau [Staf-A].",
        "Hapus kolom pengenal dari tabel spreadsheet sebelum mengunggah sampel data.",
        "Gunakan akun Workspace/Enterprise berizin atau alat nol-retensi untuk dokumen internal."
      ],
      samplePrompt: "Analisis tren keluhan dari tabel teranonim ini (Kolom: ID_Tiket, Kategori, Hari_Selesai). Jangan menebak identitas pemilik data."
    }
  },
  {
    id: 3,
    afterModuleId: 8,
    title: "Bonus Toolkit 3: Template Master RCTF-A + 4D",
    bonusToolName: "RCTF-A Action Blueprint",
    xpReward: 200,
    badgeReward: "Prompt Architect",
    icon: "Gift",
    description: "Bonus spesial! Template siap salin yang menyatukan Role, Context, Task, Format, dan Action/Aim dengan pagar 4D.",
    miniTutorial: {
      overview: "Menuliskan Action/Aim di akhir prompt mengarahkan model agar menyusun informasi yang langsung mendukung keputusan nyata Anda.",
      keyTips: [
        "Tulis Role dan batas Task agar wewenang keputusan tetap di tangan manusia (Delegation).",
        "Isi Context dengan ukuran tim, anggaran, dan audiens nyata di Indonesia (Description & Diligence).",
        "Selalu periksa fakta dan nada hasil sebelum mengeksekusi Action/Aim (Discernment)."
      ],
      samplePrompt: "[ROLE]: Analis operasional ritel.\n[CONTEXT]: Toko cabang Bandung, 5 staf, stok akhir pekan sering telat kirim.\n[TASK]: Susun 5 indikator peringatan dini keterlambatan supplier.\n[FORMAT]: Tabel 4 kolom.\n[ACTION/AIM]: Dipakai kepala gudang setiap Kamis untuk menilai kontrak supplier."
    }
  },
  {
    id: 4,
    afterModuleId: 10,
    title: "Bonus Toolkit 4: Perbandingan Gemini vs ChatGPT",
    bonusToolName: "Matriks Pilih Platform Tier 1",
    xpReward: 250,
    badgeReward: "Workspace Navigator",
    icon: "Gift",
    description: "Bonus Tier 1! Panduan cepat menentukan kapan memilih ekosistem Google Gemini atau ChatGPT.",
    miniTutorial: {
      overview: "Keduanya memiliki Canvas dan Deep Research, tetapi kekuatan integrasinya berbeda tergantung alur kerja harian Anda.",
      keyTips: [
        "Pilih Gemini bila pekerjaan harian Anda bertumpu pada Gmail, Docs, Drive, dan Sheets lewat sintaks @.",
        "Pilih ChatGPT Projects bila Anda menangani banyak klien paralel yang butuh memori terisolasi per proyek.",
        "Selalu pindahkan draf panjang ke Canvas agar mudah direvisi sebagian tanpa mengulang seluruh percakapan."
      ],
      samplePrompt: "Bandingkan kebutuhan proyek kami: [tulis 3 aplikasi utama tim] -> rekomendasikan apakah lebih efisien di Gemini Workspace atau ChatGPT Projects."
    }
  },
  {
    id: 5,
    afterModuleId: 13,
    title: "Bonus Toolkit 5: PRD ke JSON Schema Checklist",
    bonusToolName: "AI Studio Product Pack",
    xpReward: 300,
    badgeReward: "AI Product Builder",
    icon: "Gift",
    description: "Bonus spesial! Ubah dokumen PRD menjadi kontrak data JSON yang aman sebelum dijalankan di Build Mode.",
    miniTutorial: {
      overview: "Prototipe yang rapi dimulai dari PRD yang jelas dan skema data yang pasti, bukan menebak-nebak langsung di antarmuka.",
      keyTips: [
        "Tulis alur utama, status kosong/error, dan peran pengguna di PRD.",
        "Gunakan Structured Outputs agar payload JSON tidak meleset dari tipe data.",
        "Simpan API key selalu di backend atau server secrets, jangan pernah di kode browser."
      ],
      samplePrompt: "Berdasarkan PRD terlampir, turunkan User Flow 5 langkah dan skema JSON tervalidasi beserta 3 skenario error yang wajib ditangani."
    }
  },
  {
    id: 6,
    afterModuleId: 16,
    title: "Bonus Toolkit 6: Audit Keamanan MCP & SKILL.md",
    bonusToolName: "Connector & Skill Pack",
    xpReward: 350,
    badgeReward: "Extensibility Guardian",
    icon: "Gift",
    description: "Bonus spesial! Daftar periksa keamanan sebelum menghubungkan Connector, SKILL.md, atau Plugin ke akun kerja tim.",
    miniTutorial: {
      overview: "Ekstensibilitas mempercepat kerja hanya jika hak akses dibatasi seperlunya dan pemicu Skill tidak bertabrakan.",
      keyTips: [
        "Terapkan prinsip least privilege: beri izin Read-Only bila tidak perlu menulis.",
        "Wajibkan konfirmasi manusia (Elicitation) sebelum mengirim pesan atau mengubah data produksi.",
        "Tulis syarat pengecualian di deskripsi SKILL.md agar tidak terjadi false trigger."
      ],
      samplePrompt: "Audit daftar izin plugin berikut terhadap risiko indirect prompt injection dan tentukan izin mana yang harus diturunkan ke Read-Only."
    }
  },
];

// Data milestone sertifikat & pencapaian
interface CheckpointMilestone {
  afterModuleId: number;
  title: string;
  levelBadge: string;
  message: string;
}

const CHECKPOINT_MILESTONES: CheckpointMilestone[] = [
  {
    afterModuleId: 3,
    title: "Level Up: Fondasi & Batasan AI Selesai",
    levelBadge: "AI Foundation Explorer",
    message: "Bagus! Anda telah menuntaskan 3 modul Free Trial: Sejarah AI, How AI Works, dan Limitasi AI.",
  },
  {
    afterModuleId: 8,
    title: "Level Up: Etika, 4D & RCTF-A Mastered",
    levelBadge: "Prompt & Governance Practitioner",
    message: "Mantap! Anda menguasai regulasi AI Indonesia, 4D Framework, Effective Prompting, dan pemetaan RCTF-A.",
  },
  {
    afterModuleId: 11,
    title: "Level Up: Tiga Ekosistem Utama",
    levelBadge: "Multi-Platform Navigator",
    message: "Hebat! Anda telah membandingkan alur kerja lengkap Gemini, ChatGPT, dan Claude secara langsung.",
  },
  {
    afterModuleId: 16,
    title: "Level Up: Builder & Ekstensibilitas AI",
    levelBadge: "AI Workflow Architect",
    message: "Luar biasa! Anda menuntaskan NotebookLM, AI Studio & PRD, Connector, Skills, hingga audit Plugin.",
  },
];

// Helper pemetaan ikon modul
const getModuleIcon = (iconName: string) => {
  switch (iconName) {
    case 'MessageSquare':
      return <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-700 dark:text-emerald-300" />;
    case 'Feather':
      return <Feather className="w-6 h-6 sm:w-7 sm:h-7 text-amber-700 dark:text-amber-300" />;
    case 'Search':
      return <Search className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-800 dark:text-cyan-300" />;
    case 'Bot':
      return <Bot className="w-6 h-6 sm:w-7 sm:h-7 text-purple-800 dark:text-purple-300" />;
    case 'Share2':
      return <Share2 className="w-6 h-6 sm:w-7 sm:h-7 text-pink-700 dark:text-pink-300" />;
    case 'BrainCircuit':
      return <BrainCircuit className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-700 dark:text-indigo-300" />;
    case 'BookOpen':
      return <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 text-blue-700 dark:text-blue-300" />;
    case 'Video':
      return <Video className="w-6 h-6 sm:w-7 sm:h-7 text-rose-700 dark:text-rose-300" />;
    case 'Music':
      return <Music className="w-6 h-6 sm:w-7 sm:h-7 text-pink-700 dark:text-pink-300" />;
    case 'Terminal':
      return <Terminal className="w-6 h-6 sm:w-7 sm:h-7 text-blue-700 dark:text-blue-300" />;
    case 'Gem':
      return <Gem className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-800 dark:text-cyan-300" />;
    case 'Compass':
      return <Compass className="w-6 h-6 sm:w-7 sm:h-7 text-blue-700 dark:text-blue-300" />;
    case 'Cpu':
      return <Cpu className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-700 dark:text-indigo-300" />;
    case 'AlertTriangle':
      return <AlertTriangle className="w-6 h-6 sm:w-7 sm:h-7 text-rose-700 dark:text-rose-300" />;
    case 'ShieldCheck':
      return <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 text-emerald-700 dark:text-emerald-300" />;
    case 'Layers':
      return <Layers className="w-6 h-6 sm:w-7 sm:h-7 text-amber-700 dark:text-amber-300" />;
    case 'PenTool':
      return <PenTool className="w-6 h-6 sm:w-7 sm:h-7 text-sky-700 dark:text-sky-300" />;
    case 'Workflow':
      return <Workflow className="w-6 h-6 sm:w-7 sm:h-7 text-purple-700 dark:text-purple-300" />;
    case 'Code':
      return <Code className="w-6 h-6 sm:w-7 sm:h-7 text-blue-700 dark:text-blue-300" />;
    case 'Link':
      return <Link className="w-6 h-6 sm:w-7 sm:h-7 text-cyan-800 dark:text-cyan-300" />;
    case 'Wand2':
      return <Wand2 className="w-6 h-6 sm:w-7 sm:h-7 text-violet-700 dark:text-violet-300" />;
    case 'Store':
      return <Store className="w-6 h-6 sm:w-7 sm:h-7 text-amber-700 dark:text-amber-300" />;
    case 'Globe':
      return <Globe className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-700 dark:text-indigo-300" />;
    case 'Trophy':
      return <Trophy className="w-6 h-6 sm:w-7 sm:h-7 text-amber-700 dark:text-amber-300" />;
    default:
      return <Cpu className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-700 dark:text-indigo-300" />;
  }
};

export const LearningPathRoadmap: React.FC<LearningPathRoadmapProps> = React.memo(({
  language,
  modules,
  progress,
  onSelectModule,
  searchQuery,
  onSearchChange,
  onOpenStreakModal,
  onOpenAchievements,
  onAwardXp,
  onOpenChest,
  onOpenUpgradeModal,
  onOpenCapstoneModal,
  onOpenCertificateModal,
}) => {
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);
  const en = language === 'en';
  const { enBundle } = useContentLocale();
  const localizedModules = useLocalizedModules(modules);
  const localizedGroups = useMemo(() => {
    if (!en || !enBundle?.core?.roadmapGroups) return PATH_GROUPS;
    return PATH_GROUPS.map((g) => {
      const tr = enBundle.core.roadmapGroups[String(g.id)];
      return tr ? { ...g, ...tr } : g;
    });
  }, [en, enBundle]);
  const localizedChests = useMemo(() => {
    if (!en || !enBundle?.core?.treasureChests) return TREASURE_CHESTS;
    return TREASURE_CHESTS.map((ch) => {
      const tr = enBundle.core.treasureChests[String(ch.id)];
      return tr ? { ...ch, ...tr } : ch;
    });
  }, [en, enBundle]);
  const localizedMilestones = useMemo(() => {
    if (!en || !enBundle?.core?.checkpointMilestones) return CHECKPOINT_MILESTONES;
    return CHECKPOINT_MILESTONES.map((m) => {
      const tr = enBundle.core.checkpointMilestones[String(m.afterModuleId)];
      return tr ? { ...m, ...tr } : m;
    });
  }, [en, enBundle]);

  const userTier = progress.userTier || 'free';
  const hasTier2 = isLocalDevEnv || Boolean(progress.hasTier2 || progress.paidTiers?.includes('tier2') || userTier === 'tier2');
  // Capstone can be submitted by any paid tier at any progress; only the certificate needs all modules.
  const canSubmitCapstone = hasTier2 || Boolean(progress.hasTier1 || progress.paidTiers?.includes('tier1') || userTier === 'tier1');
  const { canAccessModule } = useTierAccess(userTier, progress.maxAllowedModuleId, progress.isExpired);
  const [selectedNodeModuleId, setSelectedNodeModuleId] = useState<number | null>(null);
  const selectedNodeModule = useMemo(
    () => (selectedNodeModuleId !== null ? localizedModules.find((m) => m.id === selectedNodeModuleId) ?? null : null),
    [selectedNodeModuleId, localizedModules]
  );

  // Chest and Milestone States
  const [unboxedChestId, setUnboxedChestId] = useState<number | null>(null);
  const unboxedChest = useMemo(
    () => (unboxedChestId !== null ? localizedChests.find((c) => c.id === unboxedChestId) ?? null : null),
    [unboxedChestId, localizedChests]
  );

  const allOpenedChestIds = useMemo(() => {
    return progress.openedChests || [];
  }, [progress.openedChests]);

  const [activeCheckpointId, setActiveCheckpointId] = useState<number | null>(null);
  const activeCheckpoint = useMemo(
    () => (activeCheckpointId !== null ? localizedMilestones.find((m) => m.afterModuleId === activeCheckpointId) ?? null : null),
    [activeCheckpointId, localizedMilestones]
  );
  const [showGraduationModal, setShowGraduationModal] = useState<boolean>(false);
  const [certDownloadedNotice, setCertDownloadedNotice] = useState<boolean>(false);
  const [lockedTooltip, setLockedTooltip] = useState<string | null>(null);

  useEscapeKey(
    Boolean(selectedNodeModule || unboxedChest || activeCheckpoint || showGraduationModal),
    () => {
      if (selectedNodeModule) setSelectedNodeModuleId(null);
      else if (unboxedChest) setUnboxedChestId(null);
      else if (activeCheckpoint) setActiveCheckpointId(null);
      else if (showGraduationModal) setShowGraduationModal(false);
    }
  );

  const activeNodeRef = useRef<HTMLDivElement | null>(null);
  const certBannerRef = useRef<HTMLDivElement | null>(null);

  const isTier1User = !hasTier2;
  const tierTargetModules = isTier1User ? 10 : localizedModules.length;
  const completedCount = progress.completedModules.filter((id) => id <= tierTargetModules).length;
  const totalModules = tierTargetModules;
  const progressPercent = Math.min(100, Math.round((completedCount / totalModules) * 100));

  const targetModulesSlice = useMemo(() => localizedModules.slice(0, tierTargetModules), [localizedModules, tierTargetModules]);
  const timeCalc = useMemo(() => calculateRemainingTimeMinutes(progress.completedModules, targetModulesSlice, language), [progress.completedModules, targetModulesSlice, language]);
  const levelInfo = useMemo(() => getUserLevelInfo(progress.xp), [progress.xp]);

  // Fast O(1) lookups for roadmap layout items
  const groupStartMap = useMemo(() => {
    const map = new Map<number, (typeof PATH_GROUPS)[0]>();
    localizedGroups.forEach(g => map.set(g.moduleRange[0], g));
    return map;
  }, [localizedGroups]);

  const chestAfterMap = useMemo(() => {
    const map = new Map<number, TreasureChestData>();
    localizedChests.forEach(c => map.set(c.afterModuleId, c));
    return map;
  }, [localizedChests]);

  const milestoneAfterMap = useMemo(() => {
    const map = new Map<number, CheckpointMilestone>();
    localizedMilestones.forEach(m => map.set(m.afterModuleId, m));
    return map;
  }, [localizedMilestones]);

  // Highest unlocked or currently active module (null if all completed)
  const isAllModulesCompleted = progress.completedModules.length >= totalModules;
  const currentActiveModuleId = isAllModulesCompleted
    ? null
    : (progress.currentModuleId &&
        !progress.completedModules.includes(progress.currentModuleId) &&
        (progress.currentModuleId === 1 ||
          progress.completedModules.includes(progress.currentModuleId - 1))
        ? progress.currentModuleId
        : (localizedModules.find(m => !progress.completedModules.includes(m.id))?.id || null));

  const currentActiveModule = useMemo(() => {
    if (currentActiveModuleId) {
      return localizedModules.find(m => m.id === currentActiveModuleId) || localizedModules[0];
    }
    return localizedModules.find(m => !progress.completedModules.includes(m.id)) || localizedModules[0];
  }, [currentActiveModuleId, localizedModules, progress.completedModules]);

  // Auto-scroll removed so initial load and tab switches never hijack user scrolling.

  const handleChestClick = (chest: TreasureChestData) => {
    // Check prerequisite module completion
    const prereqCompleted = progress.completedModules.includes(chest.afterModuleId);
    if (!prereqCompleted) {
      setLockedTooltip(
        en
          ? `Complete Module ${chest.afterModuleId} first to unlock ${chest.title}!`
          : `Selesaikan Modul ${chest.afterModuleId} terlebih dahulu untuk membuka ${chest.title}!`
      );
      setTimeout(() => setLockedTooltip(null), 3500);
      return;
    }

    setUnboxedChestId(chest.id);
  };

  const handleClaimChest = (chest: TreasureChestData) => {
    if (allOpenedChestIds.includes(chest.id)) {
      setUnboxedChestId(null);
      return;
    }

    if (onOpenChest) {
      onOpenChest(chest.id, chest.xpReward, chest.title);
    } else if (onAwardXp) {
      onAwardXp(chest.xpReward, chest.title);
    }
    setUnboxedChestId(null);
    setTimeout(() => {
      try {
        confetti({
          particleCount: 30,
          spread: 50,
          origin: { y: 0.5 }
        });
      } catch (_) {}
    }, 100);
  };

  const handleCheckpointClick = (cp: CheckpointMilestone) => {
    const targetGroup = localizedGroups.find(
      (g) => cp.afterModuleId >= g.moduleRange[0] && cp.afterModuleId <= g.moduleRange[1]
    );
    const requiredIds = targetGroup
      ? Array.from(
          { length: targetGroup.moduleRange[1] - targetGroup.moduleRange[0] + 1 },
          (_, i) => targetGroup.moduleRange[0] + i
        )
      : [cp.afterModuleId];
    const isUnlocked = requiredIds.every((id) => progress.completedModules.includes(id));

    if (!isUnlocked) {
      const rangeLabel = targetGroup
        ? `${en ? 'Modules' : 'Modul'} ${targetGroup.moduleRange[0]}-${targetGroup.moduleRange[1]}`
        : `${en ? 'Module' : 'Modul'} ${cp.afterModuleId}`;
      setLockedTooltip(
        en
          ? `Complete ${rangeLabel} first to unlock "${cp.levelBadge}"!`
          : `Selesaikan ${rangeLabel} terlebih dahulu untuk membuka pencapaian "${cp.levelBadge}"!`
      );
      setTimeout(() => setLockedTooltip(null), 3500);
      return;
    }

    setActiveCheckpointId(cp.afterModuleId);
    setTimeout(() => {
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (_) {}
    }, 120);
  };

  const handleGraduationClick = () => {
    if (completedCount < totalModules) {
      setLockedTooltip(
        en
          ? `Complete all ${totalModules} modules to unlock the AI Master Graduation gate! (${completedCount}/${totalModules} Completed)`
          : `Selesaikan seluruh ${totalModules} modul untuk membuka Puncak Kelulusan AI Master! (${completedCount}/${totalModules} Selesai)`
      );
      setTimeout(() => setLockedTooltip(null), 4000);
      return;
    }

    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 }
    });

    if (onOpenCertificateModal) {
      onOpenCertificateModal('completion');
    } else {
      setShowGraduationModal(true);
    }

    if (certBannerRef.current) {
      certBannerRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const queryLower = searchQuery.trim().toLocaleLowerCase();
  const visibleModules = useMemo(
    () =>
      !queryLower
        ? localizedModules
        : localizedModules.filter((m) =>
            `${m.title} ${m.subtitle} ${m.badge}`.toLocaleLowerCase().includes(queryLower)
          ),
    [localizedModules, queryLower]
  );

  return (
    <div className="space-y-8 pb-16 font-sans text-[#17212F] dark:text-[#F1F5F9]">
      {/* TOP WORKSPACE OVERVIEW */}
      <section className="rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#17212F] dark:text-white tracking-tight">
                {t('roadmap.title')}
              </h1>
              <p className="text-[#475569] dark:text-[#C0CAD8] text-sm sm:text-[15px] leading-relaxed max-w-2xl">
                {t('roadmap.description')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {completedCount < totalModules ? (
                canAccessModule(currentActiveModule.id) ? (
                  <button
                    type="button"
                    onClick={() => onSelectModule(currentActiveModule.id)}
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {completedCount === 0
                        ? `${t('roadmap.start')}: ${en ? 'Module' : 'Modul'} ${currentActiveModule.id} - ${currentActiveModule.title}`
                        : `${t('roadmap.continue')}: ${en ? 'Module' : 'Modul'} ${currentActiveModule.id} - ${currentActiveModule.title}`}
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenUpgradeModal
                        ? onOpenUpgradeModal(currentActiveModule.id)
                        : onSelectModule(currentActiveModule.id)
                    }
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                  >
                    <Lock className="w-4 h-4 shrink-0" />
                    <span className="truncate">
                      {t('roadmap.openModule')} {currentActiveModule.id} ({currentActiveModule.id <= 10 ? 'Tier 1' : 'Tier 2'})
                    </span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                )
              ) : (
                <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-[#13734D] dark:text-[#64D6A1] font-bold text-xs">
                  <Award className="w-4 h-4 shrink-0" />
                  <span>{totalModules} {t('roadmap.modulesDoneSuffix')}</span>
                </span>
              )}

              {userTier === 'free' && onOpenUpgradeModal && (
                <button
                  type="button"
                  onClick={() => onOpenUpgradeModal()}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#D7DEE7] dark:border-[#344154] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-[#17212F] dark:text-[#F1F5F9] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" />
                  <span>{t('roadmap.upgrade')}</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#475569] dark:text-[#C0CAD8] pt-1">
              <span>
                <strong className="text-[#17212F] dark:text-white">{completedCount}/{totalModules}</strong> {t('roadmap.modulesCompletedSuffix')} ({progressPercent}%)
              </span>
              <span aria-hidden="true">·</span>
              <span>{t('roadmap.estimateRemaining')} <strong className="text-[#17212F] dark:text-white">{timeCalc.formattedText}</strong></span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onOpenStreakModal}
                className="font-semibold text-[#A94F00] dark:text-[#FFC15C] hover:underline cursor-pointer"
              >
                {progress.xp} XP (Lvl {levelInfo.level})
              </button>
              {onOpenAchievements && (
                <>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={onOpenAchievements}
                    className="hover:underline cursor-pointer"
                  >
                    Bonus Toolkit: <strong className="text-[#17212F] dark:text-white">{allOpenedChestIds.length}/{TREASURE_CHESTS.length}</strong>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] p-5 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-[#17212F] dark:text-white">{t('roadmap.graduationProgress')}</span>
              <span className="font-bold text-[#A94F00] dark:text-[#FFC15C]">{progressPercent}%</span>
            </div>
            <div className="w-full bg-[#D7DEE7] dark:bg-[#111722] rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-[#FFB034] h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
              {completedCount >= totalModules
                ? (en
                    ? `All ${totalModules} modules are complete. Your graduation certificate and transcript are ready to download below.`
                    : `Seluruh ${totalModules} modul telah tuntas. Sertifikat dan transkrip kelulusan siap diunduh di bagian bawah halaman.`)
                : userTier === 'free'
                ? (en
                    ? 'Free Trial status (Modules 1-3). Upgrade to Tier 1 or Tier 2 for full access & official certificates.'
                    : 'Status Free Trial (akses Modul 1-3). Upgrade ke Tier 1 atau Tier 2 untuk akses lanjutan & sertifikat resmi.')
                : hasTier2
                ? (en
                    ? `Complete ${totalModules - completedCount} remaining modules & submit your capstone for CAAI Level 1 certification.`
                    : `Selesaikan ${totalModules - completedCount} modul tersisa & kumpulkan capstone untuk sertifikasi CAAI Level 1.`)
                : (en
                    ? `Complete ${totalModules - completedCount} remaining modules to issue your program completion certificate.`
                    : `Selesaikan ${totalModules - completedCount} modul tersisa untuk menerbitkan sertifikat penyelesaian program.`)}
            </p>
          </div>
        </div>
      </section>

      {/* STAGE MAP TOOLBAR & SEARCH */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold text-[#17212F] dark:text-white">
            {t('roadmap.stageMapView')}
          </h2>
          <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]">
            {totalModules} {en ? 'Modules' : 'Modul'}
          </span>
        </div>

        <div className="w-full sm:w-80 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#475569] dark:text-[#C0CAD8]" />
          <input
            id="roadmap-module-search"
            name="roadmap-module-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t('roadmap.searchPlaceholder')}
            className="w-full min-h-[44px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-xl pl-10 pr-4 py-2 text-xs sm:text-[13px] text-[#17212F] dark:text-white placeholder-[#475569] dark:placeholder-[#C0CAD8] focus:outline-none focus-visible:outline-2 focus-visible:outline-[#A94F00] dark:focus-visible:outline-[#FFC15C] focus:border-[#A94F00] dark:focus:border-[#FFC15C] transition-colors"
          />
        </div>
      </div>

      {lockedTooltip && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#17212F] dark:bg-[#FFB034] text-white dark:text-[#17212F] px-5 py-3 rounded-xl font-bold text-xs shadow-md border border-[#344154] dark:border-amber-400 flex items-center gap-2 max-w-md"
        >
          <Lock className="w-4 h-4 shrink-0" />
          <span>{lockedTooltip}</span>
        </div>
      )}

      {/* Main Content */}
      <div className="space-y-8">
        {/* GAME-LIKE STAGE PROGRESSION MAP (MINIMALIST MODERN) */}
        {queryLower.length > 0 ? (
            <div className="space-y-4">
              {visibleModules.length === 0 ? (
                <div className="rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-10 text-center space-y-3">
                  <p className="text-sm font-bold text-[#17212F] dark:text-white">
                    {en ? `No stages match "${searchQuery}"` : `Tidak ada stage yang cocok dengan "${searchQuery}"`}
                  </p>
                  <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
                    {en
                      ? 'Try another keyword like Prompting, Gemini, Claude, Ethics, or NotebookLM.'
                      : 'Coba kata kunci lain seperti Prompting, Gemini, Claude, Etika, atau NotebookLM.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] text-xs font-bold transition-colors cursor-pointer"
                  >
                    {t('roadmap.showAllStages')}
                  </button>
                </div>
              ) : (
                visibleModules.map((module) => {
                  const fullIndex = localizedModules.findIndex((m) => m.id === module.id);
                  const isCompleted = progress.completedModules.includes(module.id);
                  const isCurrent = currentActiveModuleId !== null && module.id === currentActiveModuleId && !isCompleted;
                  const isFreeTrialLocked = !canAccessModule(module.id);
                  const isLocked =
                    !isLocalDevEnv &&
                    fullIndex > 0 &&
                    !progress.completedModules.includes(localizedModules[fullIndex - 1].id) &&
                    !isCurrent &&
                    !isCompleted;

                  return (
                    <button
                      key={module.id}
                      type="button"
                      onClick={() => {
                        if (!isLocalDevEnv && progress.isExpired && userTier !== 'free') {
                          setLockedTooltip(
                            en
                              ? 'Your 6-month module access period has ended. Your graduation certificate and transcript remain valid for life at the bottom of this page.'
                              : 'Masa aktif akses modul telah berakhir (6 bulan). Sertifikat dan transkrip kelulusan Anda tetap berlaku seumur hidup dan dapat dicetak pada bagian bawah halaman.'
                          );
                          setTimeout(() => setLockedTooltip(null), 4500);
                        } else if (isFreeTrialLocked) {
                          onOpenUpgradeModal ? onOpenUpgradeModal(module.id) : setLockedTooltip(en ? 'Free Trial unlocks Stage 1 through Stage 3.' : 'Status Free Trial dapat mengakses Stage 1 hingga Stage 3.');
                        } else if (isLocked) {
                          const prevModule = localizedModules[fullIndex - 1];
                          setLockedTooltip(
                            en
                              ? `Complete Stage ${prevModule.id} (${prevModule.title}) first.`
                              : `Selesaikan Stage ${prevModule.id} (${prevModule.title}) terlebih dahulu.`
                          );
                          setTimeout(() => setLockedTooltip(null), 3500);
                        } else {
                          setSelectedNodeModuleId(module.id);
                        }
                      }}
                      className="w-full text-left rounded-[18px] p-4 sm:p-5 bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] hover:border-[#94A3B8] dark:hover:border-[#475569] flex items-center justify-between gap-4 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                          isCompleted
                            ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70 text-[#13734D] dark:text-[#64D6A1]'
                            : isCurrent
                            ? 'bg-[#FFB034] border-amber-400 text-[#17212F]'
                            : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                        }`}>
                          {isFreeTrialLocked || isLocked ? <Lock className="w-5 h-5" /> : isCompleted ? <CheckCircle2 className="w-5 h-5" /> : getModuleIcon(module.icon)}
                        </div>
                        <div className="min-w-0">
                          <span className="text-xs font-bold text-[#A94F00] dark:text-[#FFC15C]">
                            Stage {module.id} · {module.estimatedMinutes} mnt
                          </span>
                          <h3 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white truncate">{module.title}</h3>
                          <p className="text-xs text-[#475569] dark:text-[#C0CAD8] truncate">{module.subtitle}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0">
                        {(isCompleted ||
                          isCurrent ||
                          Boolean(progress.quizDrafts?.[module.id]) ||
                          Boolean(progress.practiceDrafts?.[module.id]) ||
                          Boolean(progress.overviewDrafts?.[module.id]) ||
                          (progress.completedCheckpoints || []).some((c) => c.startsWith(`m${module.id}-`))) && (
                          <SectionSyncBadge moduleId={module.id} compact nonInteractive />
                        )}
                        <ChevronRight className="w-4 h-4 text-[#475569] dark:text-[#C0CAD8] shrink-0" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto rounded-[24px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] px-4 sm:px-8 py-7 sm:py-9">
              <div className="flex flex-col items-center">
                {localizedGroups.map((group) => {
                  const groupModules = localizedModules.filter(
                    (m) => m.id >= group.moduleRange[0] && m.id <= group.moduleRange[1]
                  );

                  const getStageOffset = (idxInGroup: number): -1 | 0 | 1 => {
                    const mod = idxInGroup % 4;
                    if (mod === 1) return -1;
                    if (mod === 3) return 1;
                    return 0;
                  };

                  return (
                    <div key={group.id} className="w-full flex flex-col items-center mb-8 last:mb-2">
                      {/* Stage Chapter Header */}
                      <div className="w-full rounded-[18px] bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] p-4 sm:p-5 mb-6 relative overflow-hidden">
                        <div className={`absolute top-0 left-0 w-1.5 h-full ${group.solidColor}`} />
                        <div className="pl-2 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#A94F00] dark:text-[#FFC15C]">
                              {group.badge}
                            </span>
                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] tabular-nums">
                              Stage {group.moduleRange[0]} - {group.moduleRange[1]}
                            </span>
                          </div>
                          <h2 className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white tracking-tight">
                            {group.title}
                          </h2>
                          <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>

                      {/* Stage Nodes & Curved Connectors */}
                      <div className="w-full flex flex-col items-center">
                        {groupModules.map((module, idxInGroup) => {
                          const fullIndex = localizedModules.findIndex((m) => m.id === module.id);
                          const isCompleted = progress.completedModules.includes(module.id);
                          const isCurrent =
                            currentActiveModuleId !== null &&
                            module.id === currentActiveModuleId &&
                            !isCompleted;
                          const isFreeTrialLocked = !canAccessModule(module.id);
                          const isLocked =
                            !isLocalDevEnv &&
                            fullIndex > 0 &&
                            !progress.completedModules.includes(localizedModules[fullIndex - 1].id) &&
                            !isCurrent &&
                            !isCompleted;

                          const score = normalizeModuleScore(progress.moduleScores[module.id]);
                          const starCount = isCompleted
                            ? score !== undefined
                              ? Math.min(3, Math.max(1, Math.ceil((score / 10) * 3)))
                              : 3
                            : 0;

                          const offset = getStageOffset(idxInGroup);
                          const prevOffset = idxInGroup > 0 ? getStageOffset(idxInGroup - 1) : 0;
                          const isPrevCompleted =
                            idxInGroup > 0 &&
                            progress.completedModules.includes(groupModules[idxInGroup - 1].id);

                          const x1 = 90 + prevOffset * 56;
                          const x2 = 90 + offset * 56;

                          const chestAfter = chestAfterMap.get(module.id);
                          const milestoneAfter = milestoneAfterMap.get(module.id);

                          const handleStageClick = () => {
                            if (!isLocalDevEnv && progress.isExpired && userTier !== 'free') {
                              setLockedTooltip(
                                en
                                  ? 'Your 6-month module access period has ended. Your graduation certificate and transcript remain valid for life at the bottom of this page.'
                                  : 'Masa aktif akses modul telah berakhir (6 bulan). Sertifikat dan transkrip kelulusan Anda tetap berlaku seumur hidup dan dapat dicetak pada bagian bawah halaman.'
                              );
                              setTimeout(() => setLockedTooltip(null), 4500);
                            } else if (isFreeTrialLocked) {
                              if (onOpenUpgradeModal) {
                                onOpenUpgradeModal(module.id);
                              } else {
                                setLockedTooltip(
                                  en
                                    ? 'Free Trial unlocks Stage 1 through Stage 3. Please upgrade to Tier 1 or Tier 2.'
                                    : 'Status Free Trial dapat mengakses Stage 1 hingga Stage 3. Silakan upgrade ke Tier 1 atau Tier 2.'
                                );
                                setTimeout(() => setLockedTooltip(null), 3500);
                              }
                            } else if (isLocked) {
                              const prevModule = localizedModules[fullIndex - 1];
                              setLockedTooltip(
                                en
                                  ? `Complete Stage ${prevModule.id} (${prevModule.title}) first.`
                                  : `Selesaikan Stage ${prevModule.id} (${prevModule.title}) terlebih dahulu.`
                              );
                              setTimeout(() => setLockedTooltip(null), 3500);
                            } else {
                              setSelectedNodeModuleId(module.id);
                            }
                          };

                          const offsetClass =
                            offset === -1
                              ? '-translate-x-10 sm:-translate-x-14'
                              : offset === 1
                              ? 'translate-x-10 sm:translate-x-14'
                              : 'translate-x-0';

                          return (
                            <React.Fragment key={module.id}>
                              {/* Connector between stages */}
                              {idxInGroup > 0 && (
                                <svg
                                  viewBox="0 0 180 42"
                                  className="w-[180px] h-[42px] overflow-visible pointer-events-none select-none my-0.5"
                                  aria-hidden="true"
                                >
                                  <path
                                    d={`M ${x1} 0 C ${x1} 21, ${x2} 21, ${x2} 42`}
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeDasharray={isPrevCompleted ? undefined : '5 5'}
                                    className={
                                      isPrevCompleted
                                        ? 'text-emerald-500 dark:text-emerald-400'
                                        : 'text-[#D7DEE7] dark:text-[#344154]'
                                    }
                                  />
                                </svg>
                              )}

                              {/* Stage Node */}
                              <div
                                ref={isCurrent ? activeNodeRef : null}
                                className={`flex flex-col items-center transition-transform ${offsetClass} ${
                                  isCurrent ? 'pt-2' : ''
                                }`}
                              >
                                {isCurrent && (
                                  <span className="mb-2 px-3 py-1 rounded-full bg-[#17212F] dark:bg-[#FFB034] text-white dark:text-[#17212F] text-[11px] font-bold">
                                    {completedCount === 0 && module.id === 1
                                      ? (en ? 'Start Here' : 'Mulai Di Sini')
                                      : (en ? 'In Progress' : 'Sedang Dipelajari')}
                                  </span>
                                )}

                                <button
                                  type="button"
                                  onClick={handleStageClick}
                                  className="group flex flex-col items-center text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8400] focus-visible:ring-offset-2 rounded-2xl cursor-pointer"
                                >
                                  <div
                                    className={`w-[78px] h-[78px] sm:w-[84px] sm:h-[84px] rounded-[22px] flex flex-col items-center justify-center border-2 transition-colors ${
                                      isCompleted
                                        ? 'bg-emerald-600 border-emerald-400 text-white'
                                        : isCurrent
                                        ? 'bg-[#FFB034] border-amber-300 text-[#17212F] ring-4 ring-[#FFB034]/20'
                                        : isFreeTrialLocked || isLocked
                                        ? 'bg-[#F8FAFC] dark:bg-[#111722] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                                        : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] group-hover:border-[#FFB034] text-[#17212F] dark:text-white'
                                    }`}
                                  >
                                    <div>
                                      {isFreeTrialLocked || isLocked ? (
                                        <Lock className="w-5 h-5" />
                                      ) : isCompleted ? (
                                        <CheckCircle2 className="w-6 h-6 text-white" />
                                      ) : (
                                        getModuleIcon(module.icon)
                                      )}
                                    </div>
                                    <span
                                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 tabular-nums ${
                                        isCompleted
                                          ? 'bg-emerald-950/70 text-emerald-100'
                                          : isCurrent
                                          ? 'bg-[#17212F] text-[#FFB034]'
                                          : 'bg-white dark:bg-[#1A2230] text-[#475569] dark:text-[#C0CAD8] border border-[#D7DEE7] dark:border-[#344154]'
                                      }`}
                                    >
                                      Stage {module.id}
                                    </span>
                                  </div>

                                  {/* 3-Star Pill */}
                                  <div className="flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154]">
                                    {[1, 2, 3].map((starNum) => (
                                      <Star
                                        key={starNum}
                                        className={`w-3 h-3 ${
                                          isCompleted && starNum <= starCount
                                            ? 'text-amber-500 fill-amber-500'
                                            : 'text-[#CBD5E1] dark:text-[#344154]'
                                        }`}
                                      />
                                    ))}
                                    {isCompleted && score !== undefined && (
                                      <span className="text-[10px] font-bold text-[#13734D] dark:text-[#64D6A1] ml-1 tabular-nums">
                                        {score}/10
                                      </span>
                                    )}
                                  </div>

                                  {/* Stage Title */}
                                  <span
                                    className={`text-xs font-bold mt-1.5 max-w-[156px] line-clamp-2 leading-snug transition-colors ${
                                      isCurrent
                                        ? 'text-[#A94F00] dark:text-[#FFC15C]'
                                        : isCompleted
                                        ? 'text-[#17212F] dark:text-white'
                                        : 'text-[#475569] dark:text-[#C0CAD8] group-hover:text-[#17212F] dark:group-hover:text-white'
                                    }`}
                                  >
                                    {module.title}
                                  </span>
                                  <span className="text-[11px] text-[#475569] dark:text-[#C0CAD8] mt-0.5 tabular-nums">
                                    {isFreeTrialLocked
                                      ? module.id <= 10
                                        ? 'Tier 1'
                                        : 'Tier 2'
                                      : `${module.estimatedMinutes} ${en ? 'min' : 'mnt'}`}
                                  </span>
                                </button>
                              </div>

                              {/* Inline Bonus Toolkit Stage */}
                              {chestAfter && (() => {
                                const isOpened = allOpenedChestIds.includes(chestAfter.id);
                                const isPrereqDone = progress.completedModules.includes(chestAfter.afterModuleId);
                                return (
                                  <div className="flex flex-col items-center my-2">
                                    <div
                                      className={`w-0.5 h-6 mb-2 ${
                                        isPrereqDone
                                          ? 'bg-emerald-500 dark:bg-emerald-400'
                                          : 'border-l-2 border-dashed border-[#D7DEE7] dark:border-[#344154]'
                                      }`}
                                      aria-hidden="true"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => handleChestClick(chestAfter)}
                                      className="group flex flex-col items-center gap-1.5 cursor-pointer"
                                    >
                                      <div
                                        className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-colors ${
                                          isOpened
                                            ? 'bg-emerald-600 border-emerald-400 text-white'
                                            : isPrereqDone
                                            ? 'bg-[#FFB034] border-amber-300 text-[#17212F]'
                                            : 'bg-[#F8FAFC] dark:bg-[#111722] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                                        }`}
                                      >
                                        {isOpened ? (
                                          <Check className="w-6 h-6" />
                                        ) : isPrereqDone ? (
                                          <Gift className="w-6 h-6" />
                                        ) : (
                                          <Lock className="w-5 h-5" />
                                        )}
                                      </div>
                                      <span
                                        className={`text-xs font-bold ${
                                          isOpened
                                            ? 'text-[#13734D] dark:text-[#64D6A1]'
                                            : isPrereqDone
                                            ? 'text-[#A94F00] dark:text-[#FFC15C]'
                                            : 'text-[#475569] dark:text-[#C0CAD8]'
                                        }`}
                                      >
                                        {chestAfter.title} (+{chestAfter.xpReward} XP)
                                      </span>
                                    </button>
                                  </div>
                                );
                              })()}

                              {/* Chapter Level-Up Gate */}
                              {milestoneAfter && (() => {
                                const isMilestoneUnlocked = groupModules.every((m) =>
                                  progress.completedModules.includes(m.id)
                                );
                                return (
                                  <div className="w-full mt-5">
                                    <button
                                      type="button"
                                      onClick={() => handleCheckpointClick(milestoneAfter)}
                                      className={`w-full text-left rounded-[18px] p-4 border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                                        isMilestoneUnlocked
                                          ? 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] hover:border-[#A94F00] dark:hover:border-[#FFB034]'
                                          : 'bg-[#F8FAFC]/70 dark:bg-[#111722] border-[#D7DEE7] dark:border-[#344154] opacity-80'
                                      }`}
                                    >
                                      <div className="flex items-center gap-3 min-w-0">
                                        <div
                                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                            isMilestoneUnlocked
                                              ? 'bg-[#FFB034] text-[#17212F]'
                                              : 'bg-[#E2E8F0] dark:bg-[#222D3D] text-[#475569] dark:text-[#C0CAD8]'
                                          }`}
                                        >
                                          {isMilestoneUnlocked ? (
                                            <Award className="w-5 h-5" />
                                          ) : (
                                            <Lock className="w-4 h-4" />
                                          )}
                                        </div>
                                        <div className="min-w-0">
                                          <span className="text-xs sm:text-sm font-bold text-[#17212F] dark:text-white block truncate">
                                            {milestoneAfter.title}
                                          </span>
                                          <span className="text-xs text-[#475569] dark:text-[#C0CAD8]">
                                            {isMilestoneUnlocked ? (
                                              <>
                                                {en ? 'Badge unlocked:' : 'Lencana terbuka:'}{' '}
                                                <strong className="text-[#A94F00] dark:text-[#FFC15C]">
                                                  {milestoneAfter.levelBadge}
                                                </strong>
                                              </>
                                            ) : (
                                              en
                                                ? `Locked · Complete Modules ${group.moduleRange[0]}-${group.moduleRange[1]}`
                                                : `Terkunci · Selesaikan Modul ${group.moduleRange[0]}-${group.moduleRange[1]}`
                                            )}
                                          </span>
                                        </div>
                                      </div>
                                      {isMilestoneUnlocked ? (
                                        <ChevronRight className="w-4 h-4 text-[#475569] dark:text-[#C0CAD8] shrink-0" />
                                      ) : (
                                        <Lock className="w-4 h-4 text-[#475569] dark:text-[#C0CAD8] shrink-0" />
                                      )}
                                    </button>
                                  </div>
                                );
                              })()}
                            </React.Fragment>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}

                {/* Final Stage: Puncak Kelulusan AI Master */}
                <div className="flex flex-col items-center pt-4 border-t border-[#D7DEE7] dark:border-[#344154] w-full">
                  <button
                    type="button"
                    onClick={handleGraduationClick}
                    className="group flex flex-col items-center text-center cursor-pointer pt-3"
                  >
                    <div
                      className={`w-20 h-20 rounded-[22px] border-2 flex items-center justify-center transition-colors ${
                        completedCount >= totalModules
                          ? 'bg-[#FFB034] border-amber-300 text-[#17212F] ring-4 ring-[#FFB034]/20'
                          : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] group-hover:border-[#94A3B8]'
                      }`}
                    >
                      <Trophy className="w-9 h-9" />
                    </div>
                    <span
                      className={`text-sm font-bold mt-2.5 ${
                        completedCount >= totalModules
                          ? 'text-[#A94F00] dark:text-[#FFC15C]'
                          : 'text-[#17212F] dark:text-white'
                      }`}
                    >
                      {t('roadmap.finalStageTitle')}
                    </span>
                    <span className="text-xs text-[#475569] dark:text-[#C0CAD8] mt-0.5">
                      {completedCount >= totalModules
                        ? t('roadmap.finalStageReady')
                        : t('roadmap.finalStageLocked').replace('{total}', String(totalModules))}
                    </span>
                  </button>
                </div>
              </div>
            </div>
        )}

        {/* CERTIFICATION & GRADUATION SECTION */}
        {(() => {
          const requiredModulesCount = hasTier2 ? 20 : 10;
          const isFullyCompleted = completedCount >= requiredModulesCount;
          const certPercent = Math.min(100, Math.round((completedCount / requiredModulesCount) * 100));
          const rawCapStatus = (progress.capstoneStatus || (progress.capstoneSubmission ? 'submitted' : 'not_started')).toLowerCase();
          const isCapApproved = rawCapStatus === 'approved';
          const isCapRevision = rawCapStatus === 'revision' || rawCapStatus === 'rejected';
          const isCapInReview = rawCapStatus === 'in_review' || rawCapStatus === 'submitted';
          const capTitle = progress.capstoneTitle || progress.capstoneSubmission?.title;

          return (
            <section
              ref={certBannerRef}
              id="certificate-section"
              className="rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-6 sm:p-7 space-y-4 scroll-mt-24"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#475569] dark:text-[#C0CAD8]">
                      {hasTier2
                        ? 'Program Tier 2 VIP Master'
                        : userTier === 'tier1'
                        ? 'Program Tier 1 Basic'
                        : (en ? 'Free Trial · Certificates Start at Tier 1' : 'Free Trial · Sertifikat Tersedia Mulai Tier 1')} · {completedCount}/{requiredModulesCount} {en ? 'Modules' : 'Modul'} ({certPercent}%)
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white tracking-tight">
                      {isFullyCompleted
                        ? (en ? `Official Graduation Certification (${requiredModulesCount} Modules Completed)` : `Sertifikasi Kelulusan Resmi (${requiredModulesCount} Modul Selesai)`)
                        : t('roadmap.certTitle')}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] max-w-2xl leading-relaxed">
                      {userTier === 'free'
                        ? (en
                            ? 'Graduation certificates are available starting with Tier 1 (10 Modules) and Tier 2 (20 Modules + Capstone). Upgrade your plan for full access.'
                            : 'Sertifikat kelulusan tersedia mulai Paket Tier 1 (10 Modul) dan Tier 2 (20 Modul + Capstone). Upgrade paket Anda untuk membuka akses penuh.')
                        : isFullyCompleted
                        ? (en
                            ? 'The entire curriculum is complete. You can print your accredited digital certificate and academic transcript.'
                            : 'Seluruh kurikulum telah selesai. Anda dapat mencetak sertifikat digital dan transkrip akademik terakreditasi.')
                        : (en
                            ? 'Finish all modules for the Completion certificate, or get your capstone approved for the CAAI certificate.'
                            : 'Selesaikan semua modul untuk Sertifikat Penyelesaian, atau dapatkan persetujuan capstone untuk Sertifikat CAAI.')}
                    </p>
                  </div>
                </div>

                {userTier === 'free' && onOpenUpgradeModal && (
                  <button
                    type="button"
                    onClick={() => onOpenUpgradeModal(4)}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs inline-flex items-center gap-2 cursor-pointer sm:shrink-0 transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>{t('roadmap.certUpgradeBtn')}</span>
                  </button>
                )}
              </div>

              {userTier !== 'free' && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {/* 1. Completion certificate: finish every module */}
                  <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] flex flex-col gap-3">
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-[#475569] dark:text-[#C0CAD8]">
                        {en ? 'Certificate 1' : 'Sertifikat 1'}
                      </span>
                      <h4 className="text-sm font-bold text-[#17212F] dark:text-white">
                        {en ? 'Certificate of Completion' : 'Sertifikat Penyelesaian'}
                      </h4>
                      <p className="text-xs text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                        {isFullyCompleted
                          ? (en ? 'All modules are complete. Your certificate and transcript are ready.' : 'Semua modul selesai. Sertifikat dan transkrip Anda siap dicetak.')
                          : (en ? `Finish all ${requiredModulesCount} modules (${completedCount}/${requiredModulesCount} done).` : `Selesaikan seluruh ${requiredModulesCount} modul (${completedCount}/${requiredModulesCount} selesai).`)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleGraduationClick()}
                      className={`mt-auto min-h-[44px] px-4 py-2.5 rounded-xl font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                        isFullyCompleted
                          ? 'bg-[#FFB034] hover:bg-amber-400 text-[#17212F]'
                          : 'bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                      }`}
                    >
                      {isFullyCompleted ? <Award className="w-4 h-4" /> : <Lock className="w-3.5 h-3.5" />}
                      <span>
                        {isFullyCompleted
                          ? (en ? 'Download Completion Certificate' : 'Unduh Sertifikat Penyelesaian')
                          : t('roadmap.certLockedBtn')}
                      </span>
                    </button>
                  </div>

                  {/* 2. CAAI certificate: capstone approved by mentor (no module requirement) */}
                  {canSubmitCapstone && onOpenCapstoneModal && (
                    <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] flex flex-col gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span className="text-[11px] font-bold text-[#475569] dark:text-[#C0CAD8]">
                            {en ? 'Certificate 2' : 'Sertifikat 2'}
                          </span>
                          <SectionSyncBadge sectionId="capstone" compact />
                        </div>
                        <h4 className="text-sm font-bold text-[#17212F] dark:text-white">
                          {en ? 'CAAI Certificate (Capstone)' : 'Sertifikat CAAI (Capstone)'}
                        </h4>
                        <p className="text-xs text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                          {isCapApproved
                            ? (en ? 'Your capstone is approved by the mentor. You can print your CAAI certificate now.' : 'Capstone Anda disetujui mentor. Sertifikat CAAI siap dicetak.')
                            : isCapRevision
                            ? (en ? 'Your mentor asked for revisions. Update and resubmit your capstone.' : 'Mentor meminta revisi. Perbaiki dan kumpulkan ulang capstone Anda.')
                            : isCapInReview
                            ? (en ? 'Your capstone is being reviewed. The certificate unlocks once it is approved.' : 'Capstone Anda sedang direview. Sertifikat terbuka setelah disetujui mentor.')
                            : (en ? 'Submit your capstone anytime, no need to finish the modules first. The certificate unlocks after mentor approval.' : 'Kumpulkan capstone kapan saja, tanpa harus menyelesaikan modul dulu. Sertifikat terbuka setelah disetujui mentor.')}
                        </p>
                      </div>
                      {isCapApproved ? (
                        <div className="mt-auto flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenCertificateModal?.('capstone')}
                            className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                          >
                            <Award className="w-4 h-4" />
                            <span>{en ? 'Print CAAI Certificate' : 'Cetak Sertifikat CAAI'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenCapstoneModal()}
                            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white font-bold text-xs cursor-pointer"
                          >
                            {en ? 'View Capstone' : 'Lihat Capstone'}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onOpenCapstoneModal()}
                          className="mt-auto min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <Award className="w-4 h-4" />
                          <span>
                            {isCapRevision
                              ? (en ? 'Revise Capstone' : 'Perbaiki Capstone')
                              : isCapInReview
                              ? (en ? 'Capstone Review Status' : 'Status Review Capstone')
                              : (en ? 'Submit CAAI Capstone' : 'Kumpulkan Capstone CAAI')}
                          </span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {canSubmitCapstone && (capTitle || isCapApproved || isCapInReview || isCapRevision) && (
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569] dark:text-[#C0CAD8]">
                  <span>
                    {en ? 'Capstone Project:' : 'Proyek Capstone:'}{' '}
                    <strong className="text-[#17212F] dark:text-white">
                      {capTitle ? `"${capTitle}"` : (isCapApproved ? (en ? 'Approved by Mentor' : 'Disetujui Mentor') : (en ? 'In Review' : 'Dalam Review'))}
                    </strong>
                  </span>
                  {progress.capstoneScore != null && (
                    <span className="font-bold text-[#13734D] dark:text-[#64D6A1]">
                      {en ? `Evaluation Score: ${progress.capstoneScore}/100` : `Nilai Evaluasi: ${progress.capstoneScore}/100`}
                    </span>
                  )}
                  {isCapRevision && progress.capstoneNotes && (
                    <span className="text-rose-600 dark:text-rose-400">
                      {en ? `Mentor Notes: "${progress.capstoneNotes}"` : `Catatan Mentor: "${progress.capstoneNotes}"`}
                    </span>
                  )}
                </div>
              )}
            </section>
          );
        })()}
      </div>
      {/* NODE CLICK PREVIEW MODAL                                                  */}
      {selectedNodeModule && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80"
          onClick={() => setSelectedNodeModuleId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 sm:p-7 shadow-xl space-y-5 text-[#17212F] dark:text-[#F1F5F9]"
          >
              <button
                type="button"
                aria-label={en ? 'Close dialog' : 'Tutup dialog'}
                onClick={() => setSelectedNodeModuleId(null)}
                className="absolute top-4 right-4 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1.5 pr-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#A94F00] dark:text-[#FFC15C]">
                    <span>{en ? `Module ${selectedNodeModule.id}` : `Modul ${selectedNodeModule.id}`}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedNodeModule.badge}</span>
                  </div>
                  <SectionSyncBadge moduleId={selectedNodeModule.id} compact />
                </div>
                <h3 className="text-xl font-bold text-[#17212F] dark:text-white">{selectedNodeModule.title}</h3>
                <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">{selectedNodeModule.subtitle}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] space-y-2.5 text-xs">
                <div className="font-bold text-[#A94F00] dark:text-[#FFC15C]">
                  {t('roadmap.previewFocus')}
                </div>
                <p className="text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                  {selectedNodeModule.content.overview.tagline}
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#475569] dark:text-[#C0CAD8] pt-2 border-t border-[#D7DEE7] dark:border-[#344154] text-[11px] font-medium">
                  <span>{en ? `Est.: ${selectedNodeModule.estimatedMinutes} min` : `Estimasi: ${selectedNodeModule.estimatedMinutes} menit`}</span>
                  <span>{en ? 'Quiz: 10 questions (15 bank)' : 'Kuis: 10 soal (bank 15)'}</span>
                  <span>{en ? 'Reward: +100 XP' : 'Hadiah: +100 XP'}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const id = selectedNodeModule.id;
                  setSelectedNodeModuleId(null);
                  if (!canAccessModule(id)) {
                    if (onOpenUpgradeModal) {
                      onOpenUpgradeModal(id);
                    }
                  } else {
                    onSelectModule(id);
                  }
                }}
                className="w-full min-h-[44px] py-3 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {progress.completedModules.includes(selectedNodeModule.id)
                    ? t('roadmap.previewReview')
                    : t('roadmap.previewStart')}
                </span>
              </button>
          </div>
        </div>
      )}

      {/* TREASURE CHEST UNBOXING MODAL                                             */}
      {unboxedChest && (() => {
        const isClaimed = allOpenedChestIds.includes(unboxedChest.id);
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17212F]/70"
            onClick={() => setUnboxedChestId(null)}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 sm:p-8 shadow-lg space-y-5 text-center text-[#17212F] dark:text-[#F1F5F9]"
            >
                <button
                  type="button"
                  aria-label={en ? 'Close bonus modal' : 'Tutup modal bonus'}
                  onClick={() => setUnboxedChestId(null)}
                  className="absolute top-4 right-4 p-2 text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center border ${
                  isClaimed
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70 text-[#13734D] dark:text-[#64D6A1]'
                    : 'bg-[#FFB034] border-amber-400 text-[#17212F]'
                }`}>
                  <Gift className="w-7 h-7" />
                </div>

                <div className="space-y-1">
                  <span className={`text-xs font-bold ${isClaimed ? 'text-[#13734D] dark:text-[#64D6A1]' : 'text-[#A94F00] dark:text-[#FFC15C]'}`}>
                    {isClaimed ? (en ? 'Bonus Claimed' : 'Bonus Telah Diklaim') : 'Bonus Toolkit'}
                  </span>
                  <h3 className="text-xl font-bold text-[#17212F] dark:text-white">{unboxedChest.title}</h3>
                  <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8]">
                    {unboxedChest.description}
                  </p>
                </div>

                {/* Bonus Mini Tutorial Preview */}
                <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-left space-y-3 text-xs">
                  <div className="font-bold text-[#17212F] dark:text-white flex items-center justify-between border-b border-[#D7DEE7] dark:border-[#344154] pb-2 gap-2">
                    <span>Mini Tutorial: {unboxedChest.bonusToolName}</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded-md font-bold shrink-0 ${
                      isClaimed
                        ? 'bg-emerald-50 text-[#13734D] dark:bg-emerald-950/50 dark:text-[#64D6A1]'
                        : 'bg-amber-50 text-[#A94F00] dark:bg-amber-950/50 dark:text-[#FFC15C]'
                    }`}>
                      {isClaimed ? (en ? `Claimed (+${unboxedChest.xpReward} XP)` : `Diklaim (+${unboxedChest.xpReward} XP)`) : `+${unboxedChest.xpReward} XP`}
                    </span>
                  </div>

                  <p className="text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                    {unboxedChest.miniTutorial.overview}
                  </p>

                  <div className="space-y-1 pt-1">
                    <span className="font-bold text-[#17212F] dark:text-white block">{en ? 'Practical Tips:' : 'Tips Praktis:'}</span>
                    <ul className="list-disc list-inside space-y-1 text-[#475569] dark:text-[#C0CAD8]">
                      {unboxedChest.miniTutorial.keyTips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-lg bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] font-mono text-[11px] text-[#17212F] dark:text-[#F1F5F9] select-all">
                    <span className="text-[10px] text-[#475569] dark:text-[#C0CAD8] font-sans block mb-1">{en ? 'Sample Prompt:' : 'Contoh Prompt:'}</span>
                    {unboxedChest.miniTutorial.samplePrompt}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (isClaimed) {
                      setUnboxedChestId(null);
                    } else {
                      handleClaimChest(unboxedChest);
                    }
                  }}
                  className={`w-full min-h-[44px] py-3 rounded-xl font-bold text-xs transition-colors cursor-pointer ${
                    isClaimed
                      ? 'bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white'
                      : 'bg-[#FFB034] hover:bg-amber-400 text-[#17212F]'
                  }`}
                >
                  {isClaimed ? (en ? 'Close Tutorial' : 'Tutup Tutorial') : (en ? `Claim Bonus (+${unboxedChest.xpReward} XP)` : `Klaim Bonus (+${unboxedChest.xpReward} XP)`)}
                </button>
            </div>
          </div>
        );
      })()}

      {/* CHECKPOINT MILESTONE MODAL                                                */}
      {activeCheckpoint && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17212F]/70"
          onClick={() => setActiveCheckpointId(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 sm:p-8 shadow-lg text-center space-y-4 text-[#17212F] dark:text-[#F1F5F9]"
          >
              <button
                type="button"
                aria-label={en ? 'Close checkpoint modal' : 'Tutup modal checkpoint'}
                onClick={() => setActiveCheckpointId(null)}
                className="absolute top-4 right-4 p-2 text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FFB034] text-[#17212F] flex items-center justify-center">
                <Award className="w-7 h-7" />
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-[#A94F00] dark:text-[#FFC15C] block">
                  {en ? 'Stage Achievement' : 'Pencapaian Tahap'}
                </span>
                <h3 className="text-xl font-bold text-[#17212F] dark:text-white">{activeCheckpoint.title}</h3>
                <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                  {activeCheckpoint.message}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#13734D] dark:text-[#64D6A1] flex items-center justify-center gap-2">
                <Award className="w-4 h-4" />
                <span>{en ? 'Badge:' : 'Lencana:'} {activeCheckpoint.levelBadge}</span>
              </div>

              <button
                type="button"
                onClick={() => setActiveCheckpointId(null)}
                className="w-full min-h-[44px] py-3 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs transition-colors cursor-pointer"
              >
                {en ? 'Continue Learning' : 'Lanjutkan Belajar'}
              </button>
          </div>
        </div>
      )}

      {/* FINAL GRADUATION CELEBRATION MODAL (CERTIFICATE)                         */}
      {showGraduationModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17212F]/75 overflow-y-auto"
          onClick={() => setShowGraduationModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 sm:p-8 shadow-lg text-center space-y-6 text-[#17212F] dark:text-[#F1F5F9] my-8"
          >
              <button
                type="button"
                aria-label={en ? 'Close certificate preview' : 'Tutup pratinjau sertifikat'}
                onClick={() => setShowGraduationModal(false)}
                className="absolute top-4 right-4 p-2 text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Certificate Canvas Preview */}
              <div className="relative p-6 sm:p-8 rounded-[18px] bg-[#111722] border border-[#344154] space-y-4 text-center text-white">
                <div className="flex justify-between items-center border-b border-[#344154] pb-4 gap-3">
                  <div className="flex items-center gap-2.5 text-left">
                    <Award className="w-7 h-7 text-[#FFB034] shrink-0" />
                    <div>
                      <span className="text-[11px] font-bold text-[#FFC15C] block">
                        AI Navigator Academy
                      </span>
                      <span className="text-xs font-bold text-white">{en ? 'Official Graduation Certificate' : 'Sertifikat Kelulusan Resmi'}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-md bg-[#FFB034] text-[#17212F] shrink-0">
                    AI Master 2026
                  </span>
                </div>

                <div className="py-3 space-y-2">
                  <span className="text-xs text-[#C0CAD8] block">{en ? 'This certificate is awarded to:' : 'Sertifikat ini diberikan kepada:'}</span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#FFC15C] tracking-tight">
                    {en ? 'LLM Master Practitioner' : 'Praktisi LLM Master'}
                  </h2>
                  <p className="text-xs text-[#C0CAD8] max-w-lg mx-auto leading-relaxed">
                    {en ? (
                      <>For completing all <strong className="text-white">20 AI Navigator Learning Modules</strong> and interactive assessments in the AI Navigator program.</>
                    ) : (
                      <>Atas penyelesaian seluruh <strong className="text-white">20 Modul Pembelajaran AI Navigator</strong> serta asesmen interaktif pada program AI Navigator.</>
                    )}
                  </p>
                </div>

                {/* Certificate Stats Grid */}
                <div className="grid grid-cols-3 gap-2 py-3 bg-[#1A2230] rounded-xl border border-[#344154] text-xs">
                  <div>
                    <span className="text-[11px] text-[#C0CAD8] block">{en ? 'Modules Completed' : 'Modul Selesai'}</span>
                    <strong className="text-[#FFC15C] font-bold text-base tabular-nums">{totalModules}/{totalModules}</strong>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#C0CAD8] block">Total XP</span>
                    <strong className="text-[#FFC15C] font-bold text-base tabular-nums">{progress.xp} XP</strong>
                  </div>
                  <div>
                    <span className="text-[11px] text-[#C0CAD8] block">{en ? 'Title Earned' : 'Status Gelar'}</span>
                    <strong className="text-[#64D6A1] font-bold text-base">AI Master</strong>
                  </div>
                </div>

                <div className="flex justify-between items-center text-[11px] text-[#C0CAD8] pt-2 border-t border-[#344154]">
                  <span>{en ? 'Verification ID: AINAV-2026-M18-CERT' : 'ID Verifikasi: AINAV-2026-M18-CERT'}</span>
                  <span>{en ? 'Issued: Dec 3, 2026' : 'Diterbitkan: 3 Desember 2026'}</span>
                </div>
              </div>

              {/* Action Buttons */}
              {certDownloadedNotice && (
                <p className="text-xs font-semibold text-[#13734D] dark:text-[#64D6A1] text-center">
                  {en ? 'Digital Certificate downloaded in PNG format.' : 'Sertifikat Digital berhasil diunduh dalam format PNG.'}
                </p>
              )}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const canvas = document.createElement('canvas');
                    canvas.width = 800;
                    canvas.height = 600;
                    const ctx = canvas.getContext('2d');
                    
                    if (ctx) {
                      ctx.fillStyle = '#0f172a';
                      ctx.fillRect(0, 0, canvas.width, canvas.height);
                      
                      ctx.strokeStyle = '#f59e0b';
                      ctx.lineWidth = 10;
                      ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
                      
                      ctx.fillStyle = '#f59e0b';
                      ctx.font = 'bold 24px Arial';
                      ctx.textAlign = 'center';
                      ctx.fillText('AI NAVIGATOR ACADEMY', canvas.width / 2, 100);
                      
                      ctx.fillStyle = '#ffffff';
                      ctx.font = 'bold 36px Arial';
                      ctx.fillText(en ? 'OFFICIAL GRADUATION CERTIFICATE' : 'SERTIFIKAT KELULUSAN RESMI', canvas.width / 2, 160);
                      
                      ctx.fillStyle = '#94a3b8';
                      ctx.font = '16px Arial';
                      ctx.fillText(en ? 'Awarded to:' : 'Diberikan kepada:', canvas.width / 2, 250);
                      
                      ctx.fillStyle = '#fcd34d';
                      ctx.font = 'bold 48px Arial';
                      ctx.fillText(en ? 'LLM Master Practitioner' : 'Praktisi LLM Master', canvas.width / 2, 320);
                      
                      ctx.fillStyle = '#94a3b8';
                      ctx.font = '14px Arial';
                      ctx.fillText(
                        en
                          ? 'For successfully completing all 20 Interactive AI Learning Modules,'
                          : 'Atas keberhasilan menyelesaikan seluruh 20 Modul Pembelajaran AI Interaktif,',
                        canvas.width / 2,
                        400
                      );
                      ctx.fillText(
                        en
                          ? 'collecting every Specialist Treasure Chest, and earning top quiz scores.'
                          : 'mengumpulkan seluruh Peti Karun Spesialis, dan meraih nilai kuis tertinggi.',
                        canvas.width / 2,
                        430
                      );
                      
                      ctx.fillStyle = '#64748b';
                      ctx.font = '12px Arial';
                      ctx.fillText(en ? 'Verification ID: AINAV-2026-M18-CERT' : 'ID Verifikasi: AINAV-2026-M18-CERT', canvas.width / 2, 520);
                      ctx.fillText(en ? 'Issued: Dec 3, 2026' : 'Diterbitkan: 3 Desember 2026', canvas.width / 2, 540);
                      
                      const dataUrl = canvas.toDataURL('image/png');
                      const link = document.createElement('a');
                      link.href = dataUrl;
                      link.download = 'Sertifikat_AI_Master_2026.png';
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      setCertDownloadedNotice(true);
                    }
                  }}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{en ? 'Download Digital Certificate (PNG)' : 'Unduh Sertifikat Digital (PNG)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowGraduationModal(false)}
                  className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  {en ? 'Close' : 'Tutup'}
                </button>
              </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default LearningPathRoadmap;
