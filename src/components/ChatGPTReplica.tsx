import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  PanelLeft,
  Image as ImageIcon,
  BookOpen,
  Plug,
  Folder,
  FolderPlus,
  MoreHorizontal,
  Plus,
  Mic,
  Code,
  FileText,
  Globe,
  Brain,
  X,
  Copy,
  Check,
  Send,
  Monitor,
  Smartphone,
  Wand2,
  Volume2,
  ArrowRight,
  Trash2,
} from 'lucide-react';
import { ReplicaModalShell } from './ReplicaModalShell';
import { useReplicaToast } from './simulators/useReplicaToast';
import { useContentLocale } from '../i18n/contentRegistry';

interface ChatThread {
  id: string;
  title: string;
  projectId: string | null;
  isCustomGpt?: boolean;
  messages: Array<{ sender: 'user' | 'ai'; text: string }>;
}

interface ChatProject {
  id: string;
  name: string;
  instructions: string;
  files: string[];
}

const getInitialThreads = (en: boolean): ChatThread[] =>
  en
    ? [
        {
          id: 'th-1',
          title: 'Product Launch Email Draft',
          projectId: null,
          messages: [
            { sender: 'user', text: 'Help draft a new feature launch email for B2B customers.' },
            {
              sender: 'ai',
              text: 'Subject: Save 3 Hours/Week with Q4 Report Automation\n\nHi Team,\nWe just launched automated report summaries and a 1-click approval flow.\n\n• Setup < 5 minutes without data re-migration\n• Try it directly in the Projects menu or click "Write or edit" to edit in Canvas.',
            },
          ],
        },
        {
          id: 'th-2',
          title: 'JSON Data Structure Analysis',
          projectId: null,
          messages: [
            { sender: 'user', text: 'Check JSON schema validation for this transaction report endpoint: { id, amount, status }.' },
            {
              sender: 'ai',
              text: 'The basic structure is valid, but there are 2 recommended improvements before production:\n1. Add `created_at` (ISO-8601 UTC) for chronological auditing.\n2. Constrain `amount` >= 0 and use an enum for `status` (`pending` | `paid` | `failed`).\n\nYou can open Coding Canvas to apply these validations directly.',
            },
          ],
        },
        {
          id: 'th-3',
          title: 'B2B Copywriting Editor (Custom GPT)',
          projectId: null,
          isCustomGpt: true,
          messages: [
            { sender: 'user', text: 'Please polish our landing page opening line to focus more on business value.' },
            {
              sender: 'ai',
              text: 'Suggested opening revision:\n"Automate invoice recaps and team reporting in seconds, without changing your spreadsheet workflow."\n\nNote: This chat originated from a Custom GPT session. If you try moving it via `... -> Move to project`, ChatGPT will reject it because Custom GPT chats are separated from standard Projects.',
            },
          ],
        },
      ]
    : [
        {
          id: 'th-1',
          title: 'Draf Email Peluncuran Produk',
          projectId: null,
          messages: [
            { sender: 'user', text: 'Bantu buat draf email peluncuran fitur baru untuk pelanggan B2B.' },
            {
              sender: 'ai',
              text: 'Subjek: Hemat 3 Jam/Minggu dengan Otomatisasi Laporan Q4\n\nHalo Tim,\nKami baru merilis ringkasan laporan otomatis dan alur persetujuan 1-klik.\n\n• Setup < 5 menit tanpa migrasi ulang data\n• Coba langsung di menu Proyek atau klik "Tulis atau edit" untuk menyunting di Canvas.',
            },
          ],
        },
        {
          id: 'th-2',
          title: 'Analisis Struktur Data JSON',
          projectId: null,
          messages: [
            { sender: 'user', text: 'Periksa validasi skema JSON untuk endpoint laporan transaksi berikut: { id, nominal, status }.' },
            {
              sender: 'ai',
              text: 'Struktur dasar sudah valid, tetapi ada 2 perbaikan yang disarankan sebelum produksi:\n1. Tambahkan `created_at` (ISO-8601 UTC) untuk audit kronologis.\n2. Batasi `nominal` >= 0 dan gunakan enum pada `status` (`pending` | `paid` | `failed`).\n\nAnda dapat membuka Canvas Coding untuk langsung menerapkan validasi ini.',
            },
          ],
        },
        {
          id: 'th-3',
          title: 'Editor Copywriting B2B (Custom GPT)',
          projectId: null,
          isCustomGpt: true,
          messages: [
            { sender: 'user', text: 'Tolong rapikan kalimat pembuka halaman landing kami agar lebih fokus ke nilai bisnis.' },
            {
              sender: 'ai',
              text: 'Saran revisi pembuka:\n"Otomatiskan rekap faktur dan pelaporan tim dalam hitungan detik, tanpa mengubah alur spreadsheet Anda."\n\nInfo: Obrolan ini berasal dari sesi Custom GPT. Jika dicoba dipindahkan lewat menu `... -> Move to project`, ChatGPT akan menolaknya karena chat Custom GPT terpisah dari Project standar.',
            },
          ],
        },
      ];

const getInitialProjects = (en: boolean): ChatProject[] =>
  en
    ? [
        {
          id: 'prj-1',
          name: 'Q4 Campaign Operations',
          instructions: 'Use a professional, concise tone, and always include an action checklist.',
          files: ['Q4_Brand_Guidelines.pdf'],
        },
      ]
    : [
        {
          id: 'prj-1',
          name: 'Operasional Kampanye Q4',
          instructions: 'Gunakan nada profesional, ringkas, dan selalu sertakan checklist tindakan.',
          files: ['Panduan_Brand_Q4.pdf'],
        },
      ];

export const ChatGPTReplica: React.FC = () => {
  const { language } = useContentLocale();
  const en = language === 'en';

  const defaultCanvasTitle = en ? 'AI Navigator Launch Article' : 'Artikel Peluncuran AI Navigator';
  const defaultCanvasContent = en
    ? 'Welcome to this quarterly update. Our team is introducing a new collaboration workflow so every member can draft materials faster and more consistently.'
    : 'Selamat datang di pembaruan kuartal ini. Tim kami menghadirkan alur kerja kolaborasi baru agar setiap anggota dapat menyusun materi lebih cepat dan konsisten.';
  const defaultCanvasCode = en
    ? `function calculateDiscount(price: number, percent: number) {\n  return price - (price * percent) / 100;\n}`
    : `function hitungDiskon(harga: number, persen: number) {\n  return harga - (harga * persen) / 100;\n}`;

  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [plusMenuOpen, setPlusMenuOpen] = useState(false);
  const [thinkMode, setThinkMode] = useState(false);

  const [threads, setThreads] = useState<ChatThread[]>(() => getInitialThreads(en));
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [projects, setProjects] = useState<ChatProject[]>(() => getInitialProjects(en));
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [newProjectModal, setNewProjectModal] = useState(false);
  const [newProjectName, setNewProjectName] = useState('');
  const [moveMenuThreadId, setMoveMenuThreadId] = useState<string | null>(null);

  const [promptInput, setPromptInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Canvas state
  const [canvasOpen, setCanvasOpen] = useState(false);
  const [canvasMode, setCanvasMode] = useState<'writing' | 'coding'>('writing');
  const [canvasTitle, setCanvasTitle] = useState(defaultCanvasTitle);
  const [canvasContent, setCanvasContent] = useState(defaultCanvasContent);
  const [canvasCode, setCanvasCode] = useState(defaultCanvasCode);
  const [readingLevel, setReadingLevel] = useState('Umum');
  const [copied, setCopied] = useState(false);
  const { toast, notify } = useReplicaToast(2800);

  const prevEnRef = useRef(en);
  useEffect(() => {
    if (prevEnRef.current === en) return;
    prevEnRef.current = en;
    const nextThreads = getInitialThreads(en);
    setThreads((prev) =>
      prev.map((t) => {
        const match = nextThreads.find((nt) => nt.id === t.id && t.messages.length === 2);
        return match ? { ...match, projectId: t.projectId } : t;
      })
    );
    const nextProjects = getInitialProjects(en);
    setProjects((prev) =>
      prev.map((p) => (p.id === 'prj-1' && p.files.length === 1 ? nextProjects[0] : p))
    );
    setCanvasTitle(defaultCanvasTitle);
    setCanvasContent(defaultCanvasContent);
    setCanvasCode(defaultCanvasCode);
  }, [en, defaultCanvasTitle, defaultCanvasContent, defaultCanvasCode]);

  const activeThread = threads.find((t) => t.id === activeThreadId) || null;
  const activeProject = projects.find((p) => p.id === activeProjectId) || null;

  const openCanvasFlow = (mode: 'writing' | 'coding') => {
    setCanvasMode(mode);
    setCanvasOpen(true);
    setPlusMenuOpen(false);
  };

  const handleSend = (preset?: string) => {
    const text = (preset ?? promptInput).trim();
    if (!text || isLoading) return;
    const triggersCanvas = /canvas|tulis atau edit|write or edit|kode|code/i.test(text);
    const targetMode: 'writing' | 'coding' = /kode|code|bug|python|ts/i.test(text) ? 'coding' : 'writing';

    setPromptInput('');
    setIsLoading(true);

    window.setTimeout(() => {
      const reply = triggersCanvas
        ? en
          ? `Canvas panel (${targetMode === 'coding' ? 'Coding' : 'Writing'}) has been opened on the right.`
          : `Panel Canvas (${targetMode === 'coding' ? 'Coding' : 'Menulis'}) telah dibuka di sebelah kanan.`
        : activeProject
        ? en
          ? `[Project Context: ${activeProject.name} · ${activeProject.files.length} file(s)] Simulated response for "${text}".`
          : `[Konteks Proyek: ${activeProject.name} · ${activeProject.files.length} file] Jawaban simulasi untuk "${text}".`
        : en
        ? `${thinkMode ? '[Deep thinking] ' : ''}Simulated response for "${text}". Type "use canvas" to open Canvas.`
        : `${thinkMode ? '[Berpikir mendalam] ' : ''}Respons simulasi untuk "${text}". Ketik "use canvas" untuk membuka Canvas.`;

      if (activeThread) {
        setThreads((prev) =>
          prev.map((t) =>
            t.id === activeThread.id
              ? { ...t, messages: [...t.messages, { sender: 'user', text }, { sender: 'ai', text: reply }] }
              : t
          )
        );
      } else {
        const created: ChatThread = {
          id: `th-${Date.now()}`,
          title: text.slice(0, 38),
          projectId: activeProjectId,
          messages: [
            { sender: 'user', text },
            { sender: 'ai', text: reply },
          ],
        };
        setThreads((prev) => [created, ...prev]);
        setActiveThreadId(created.id);
      }

      if (triggersCanvas) {
        setCanvasMode(targetMode);
        setCanvasOpen(true);
      }
      setIsLoading(false);
    }, 300);
  };

  const applyWritingShortcut = (action: 'suggest' | 'shorter' | 'longer' | 'polish' | 'emoji', level?: string) => {
    if (action === 'suggest') {
      setCanvasContent((c) =>
        en
          ? `${c}\n\n[Inline edit suggestion: Add a clear CTA in the closing sentence.]`
          : `${c}\n\n[Saran edit inline: Tambahkan CTA jelas di kalimat penutup.]`
      );
      notify(en ? 'Suggest edits applied to Canvas' : 'Suggest edits diterapkan ke Canvas');
    } else if (action === 'shorter') {
      setCanvasContent(
        en
          ? 'This quarterly update brings a fast collaboration workflow for the whole team.'
          : 'Pembaruan kuartal ini menghadirkan alur kolaborasi cepat untuk seluruh tim.'
      );
      notify(en ? 'Adjust length: Shortened' : 'Adjust length: Dipersingkat');
    } else if (action === 'longer') {
      setCanvasContent((c) =>
        en
          ? `${c} In addition, teams can review drafts side by side and adjust tone in a single click.`
          : `${c} Selain itu, tim dapat meninjau draf secara berdampingan dan menyesuaikan gaya bahasa dalam satu klik.`
      );
      notify(en ? 'Adjust length: Lengthened' : 'Adjust length: Diperpanjang');
    } else if (action === 'polish') {
      setCanvasContent((c) => c.replace(/\s+/g, ' ').trim());
      notify(en ? 'Add final polish applied' : 'Add final polish diterapkan');
    } else if (action === 'emoji') {
      setCanvasContent((c) => `✨ ${c} 🚀`);
      notify(en ? 'Add emojis applied' : 'Add emojis diterapkan');
    }
    if (level) {
      setReadingLevel(level);
      const displayLevel = en ? (level === 'Pascasarjana' ? 'Graduate' : level === 'Umum' ? 'General' : level) : level;
      notify(en ? `Reading level changed to: ${displayLevel}` : `Reading level diubah ke: ${level}`);
    }
  };

  const applyCodingShortcut = (action: 'review' | 'fix' | 'logs' | 'comments' | 'port') => {
    if (action === 'review') {
      notify(en ? 'Review code: Add percent validation (0–100)' : 'Review code: Tambahkan validasi persen (0–100)');
    } else if (action === 'fix') {
      setCanvasCode(
        en
          ? `function calculateDiscount(price: number, percent: number) {\n  const valid = Math.max(0, Math.min(100, percent));\n  return price - (price * valid) / 100;\n}`
          : `function hitungDiskon(harga: number, persen: number) {\n  const valid = Math.max(0, Math.min(100, persen));\n  return harga - (harga * valid) / 100;\n}`
      );
      notify(en ? 'Fix bugs: Percent bounds guard added' : 'Fix bugs: Guard batas persen ditambahkan');
    } else if (action === 'logs') {
      setCanvasCode((c) =>
        c.replace(
          'return ',
          en ? `console.log('[Discount]', { price, percent });\n  return ` : `console.log('[Diskon]', { harga, persen });\n  return `
        )
      );
      notify(en ? 'Add logs applied' : 'Add logs diterapkan');
    } else if (action === 'comments') {
      setCanvasCode((c) =>
        en ? `// Calculates final price after discount\n${c}` : `// Menghitung harga akhir setelah diskon\n${c}`
      );
      notify(en ? 'Add comments applied' : 'Add comments diterapkan');
    } else if (action === 'port') {
      setCanvasCode(
        en
          ? `def calculate_discount(price: float, percent: float) -> float:\n    return price - (price * percent) / 100`
          : `def hitung_diskon(harga: float, persen: float) -> float:\n    return harga - (harga * persen) / 100`
      );
      notify(en ? 'Port to Python complete' : 'Port to Python selesai');
    }
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    const p: ChatProject = {
      id: `prj-${Date.now()}`,
      name: newProjectName.trim(),
      instructions: '',
      files: [],
    };
    setProjects((prev) => [...prev, p]);
    setActiveProjectId(p.id);
    setActiveThreadId(null);
    setNewProjectName('');
    setNewProjectModal(false);
    notify(en ? `Project "${p.name}" created` : `Proyek "${p.name}" dibuat`);
  };

  const handleMoveChatToProject = (threadId: string, projectId: string) => {
    const th = threads.find((t) => t.id === threadId);
    if (!th) return;
    if (th.isCustomGpt) {
      notify(
        en
          ? 'Custom GPT chats cannot be moved to a standard Project (official ChatGPT limitation)'
          : 'Obrolan Custom GPT tidak dapat dipindahkan ke Project standar (batasan resmi ChatGPT)'
      );
      setMoveMenuThreadId(null);
      return;
    }
    setThreads((prev) => prev.map((t) => (t.id === threadId ? { ...t, projectId } : t)));
    setMoveMenuThreadId(null);
    setActiveProjectId(projectId);
    setActiveThreadId(threadId);
    notify(en ? 'Chat moved to Project' : 'Obrolan dipindahkan ke Proyek');
  };

  const isMobile = viewMode === 'mobile';

  return (
    <div
      className="theme-chatgpt rounded-2xl overflow-hidden border relative"
      style={{
        backgroundColor: 'var(--gpt-page-bg)',
        color: 'var(--gpt-text-primary)',
        borderColor: 'var(--gpt-border)',
        fontFamily: 'var(--gpt-font-sans)',
      }}
    >
      {/* Top Simulator Bar */}
      <div
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
      >
        <div className="flex items-center gap-2">
          <span className="font-semibold">ChatGPT</span>
          <span
            className="px-2 py-0.5 rounded-full text-[11px]"
            style={{ backgroundColor: 'var(--gpt-hover)', color: 'var(--gpt-text-secondary)' }}
          >
            Canvas &amp; Projects
          </span>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label={en ? 'Select viewport size' : 'Pilih ukuran viewport'}>
          <button
            type="button"
            onClick={() => {
              setViewMode('desktop');
              setSidebarOpen(true);
            }}
            className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-full border text-xs flex items-center gap-1.5"
            style={{
              backgroundColor: viewMode === 'desktop' ? 'var(--gpt-hover)' : 'transparent',
              borderColor: 'var(--gpt-border)',
            }}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop (1440)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setViewMode('mobile');
              setSidebarOpen(false);
            }}
            className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-full border text-xs flex items-center gap-1.5"
            style={{
              backgroundColor: viewMode === 'mobile' ? 'var(--gpt-hover)' : 'transparent',
              borderColor: 'var(--gpt-border)',
            }}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile (390)</span>
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div
        className={`flex min-h-[590px] relative mx-auto ${isMobile ? 'max-w-[390px] border-x' : 'w-full'}`}
        style={{ borderColor: 'var(--gpt-border)' }}
      >
        {/* Sidebar */}
        {sidebarOpen && (
          <aside
            aria-label={en ? 'Chat history' : 'Riwayat obrolan'}
            className={`${
              isMobile ? 'absolute inset-y-0 left-0 z-30 w-[264px] shadow-2xl' : 'w-[260px] shrink-0'
            } flex flex-col justify-between p-3 border-r`}
            style={{ backgroundColor: 'var(--gpt-sidebar-bg)', borderColor: 'var(--gpt-border)' }}
          >
            <div className="space-y-3 overflow-y-auto">
              <div className="flex items-center justify-between px-1">
                <span className="text-sm font-semibold">ChatGPT</span>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label={en ? 'Hide sidebar' : 'Sembunyikan sidebar'}
                  className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-lg"
                  style={{ color: 'var(--gpt-text-secondary)' }}
                >
                  <PanelLeft className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setActiveThreadId(null);
                    setActiveProjectId(null);
                    setCanvasOpen(false);
                  }}
                  className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-lg flex items-center gap-2 text-left"
                  style={{ backgroundColor: 'var(--gpt-hover)' }}
                >
                  <Plus className="w-4 h-4" />
                  <span>{en ? 'New chat' : 'Obrolan baru'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveThreadId(null);
                    setActiveProjectId(null);
                    setCanvasOpen(false);
                    notify(
                      en
                        ? 'ChatGPT Image Gallery: view all your generated images.'
                        : 'Galeri Gambar ChatGPT: tempat melihat seluruh gambar hasil generasi.'
                    );
                  }}
                  className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg flex items-center gap-2 text-left cursor-pointer"
                  style={{ color: 'var(--gpt-text-secondary)' }}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>{en ? 'Images' : 'Gambar'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    notify(
                      en
                        ? 'Library: collection of images and files you have created or uploaded.'
                        : 'Pustaka: kumpulan gambar dan file yang pernah Anda buat atau unggah.'
                    )
                  }
                  className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg flex items-center gap-2 text-left cursor-pointer"
                  style={{ color: 'var(--gpt-text-secondary)' }}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{en ? 'Library' : 'Pustaka'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    notify(
                      en
                        ? 'Full Plugins & Apps directory is available in Modules 14 & 16.'
                        : 'Direktori Plugin & Apps tersedia lengkap di Modul 14 & 16.'
                    )
                  }
                  className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg flex items-center gap-2 text-left cursor-pointer"
                  style={{ color: 'var(--gpt-text-secondary)' }}
                >
                  <Plug className="w-4 h-4" />
                  <span>{en ? 'Plugins' : 'Plugin'}</span>
                </button>
              </div>

              {/* Proyek Section */}
              <div className="pt-2 border-t space-y-1.5" style={{ borderColor: 'var(--gpt-border)' }}>
                <div className="flex items-center justify-between px-1">
                  <span className="text-[11px] font-semibold uppercase" style={{ color: 'var(--gpt-text-muted)' }}>
                    {en ? 'Projects' : 'Proyek'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNewProjectModal(true)}
                    aria-label={en ? 'Add new project' : 'Tambahkan proyek baru'}
                    className="p-1 rounded"
                    style={{ color: 'var(--gpt-text-secondary)' }}
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                  </button>
                </div>
                {projects.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setActiveProjectId(p.id);
                      setActiveThreadId(null);
                      if (isMobile) setSidebarOpen(false);
                    }}
                    className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg flex items-center justify-between text-xs text-left"
                    style={{
                      backgroundColor: activeProjectId === p.id ? 'var(--gpt-hover)' : 'transparent',
                      color: 'var(--gpt-text-primary)',
                    }}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Folder className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{p.name}</span>
                    </span>
                    <span className="text-[10px]" style={{ color: 'var(--gpt-text-muted)' }}>
                      {p.files.length}
                    </span>
                  </button>
                ))}
              </div>

              {/* Terbaru Section */}
              <div className="pt-2 border-t space-y-1" style={{ borderColor: 'var(--gpt-border)' }}>
                <div className="px-1 text-[11px] font-semibold uppercase" style={{ color: 'var(--gpt-text-muted)' }}>
                  {en ? 'Recent' : 'Terbaru'}
                </div>
                {threads
                  .filter((t) => t.projectId === null)
                  .map((t) => (
                    <div key={t.id} className="relative flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveThreadId(t.id);
                          setActiveProjectId(null);
                          if (isMobile) setSidebarOpen(false);
                        }}
                        className="flex-1 min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg text-left text-xs truncate"
                        style={{
                          backgroundColor: activeThreadId === t.id ? 'var(--gpt-hover)' : 'transparent',
                          color: 'var(--gpt-text-secondary)',
                        }}
                      >
                        {t.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => setMoveMenuThreadId(moveMenuThreadId === t.id ? null : t.id)}
                        aria-label={en ? `Chat actions ${t.title}` : `Tindakan obrolan ${t.title}`}
                        className="p-1.5 rounded"
                        style={{ color: 'var(--gpt-text-muted)' }}
                      >
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </button>

                      {moveMenuThreadId === t.id && (
                        <div
                          className="absolute right-0 top-8 z-30 w-48 rounded-xl border p-1 text-xs space-y-0.5"
                          style={{ backgroundColor: 'var(--gpt-surface-elevated)', borderColor: 'var(--gpt-border)' }}
                        >
                          <div className="px-2 py-1 text-[10px]" style={{ color: 'var(--gpt-text-muted)' }}>
                            {en ? 'Move to Project:' : 'Pindahkan ke Proyek:'}
                          </div>
                          {projects.map((p) => (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => handleMoveChatToProject(t.id, p.id)}
                              className="w-full px-2 py-1.5 rounded-lg text-left flex items-center gap-1.5"
                            >
                              <ArrowRight className="w-3 h-3" />
                              <span className="truncate">{p.name}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>

            <div className="pt-2 border-t text-xs flex items-center justify-between" style={{ borderColor: 'var(--gpt-border)', color: 'var(--gpt-text-muted)' }}>
              <span>{en ? 'Learner · Free' : 'Peserta · Free'}</span>
              <span style={{ color: 'var(--gpt-accent-text)' }}>{en ? 'Offers' : 'Penawaran'}</span>
            </div>
          </aside>
        )}

        {/* Main Workspace + Split Canvas */}
        <div className={`flex-1 min-w-0 flex ${isMobile ? 'flex-col' : 'flex-row'}`}>
          <div className="flex-1 min-w-0 flex flex-col justify-between p-4 sm:p-6">
            <header className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {!sidebarOpen && (
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(true)}
                    aria-label={en ? 'Open sidebar' : 'Buka sidebar'}
                    className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-lg border"
                    style={{ borderColor: 'var(--gpt-border)' }}
                  >
                    <PanelLeft className="w-4 h-4" />
                  </button>
                )}
                <span className="text-xs font-medium" style={{ color: 'var(--gpt-text-secondary)' }}>
                  {activeProject ? `${en ? 'Project' : 'Proyek'}: ${activeProject.name}` : 'ChatGPT'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => notify(en ? 'Temporary chat active' : 'Obrolan sementara aktif')}
                className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-full border text-xs"
                style={{ borderColor: 'var(--gpt-border)', color: 'var(--gpt-text-secondary)' }}
              >
                {en ? 'Temporary chat' : 'Obrolan sementara'}
              </button>
            </header>

            {/* Project Workspace Panel */}
            {activeProject && !activeThread && (
              <div className="my-auto max-w-xl w-full mx-auto space-y-4 py-4">
                <div
                  className="p-4 rounded-2xl border space-y-3"
                  style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-semibold flex items-center gap-2">
                      <Folder className="w-4 h-4" style={{ color: 'var(--gpt-accent-text)' }} />
                      <span>{activeProject.name}</span>
                    </h2>
                    <button
                      type="button"
                      onClick={() =>
                        setProjects((prev) =>
                          prev.map((p) =>
                            p.id === activeProject.id
                              ? {
                                  ...p,
                                  files: [
                                    ...p.files,
                                    `${en ? 'Attachment' : 'Lampiran'}_${p.files.length + 1}.pdf`,
                                  ],
                                }
                              : p
                          )
                        )
                      }
                      className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-full border text-xs flex items-center gap-1"
                      style={{ borderColor: 'var(--gpt-border)' }}
                    >
                      <Plus className="w-3.5 h-3.5" /> {en ? 'Add files' : 'Tambah file'}
                    </button>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <label className="block font-medium" style={{ color: 'var(--gpt-text-secondary)' }}>
                      {en ? 'Project Instructions:' : 'Instruksi Proyek:'}
                    </label>
                    <textarea
                      rows={2}
                      value={activeProject.instructions}
                      onChange={(e) =>
                        setProjects((prev) =>
                          prev.map((p) => (p.id === activeProject.id ? { ...p, instructions: e.target.value } : p))
                        )
                      }
                      placeholder={
                        en
                          ? 'Write custom instructions for all chats in this project...'
                          : 'Tulis instruksi khusus untuk semua chat di proyek ini...'
                      }
                      className="w-full p-2.5 rounded-xl border bg-transparent text-xs"
                      style={{ borderColor: 'var(--gpt-border)' }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.files.map((f) => (
                      <span
                        key={f}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border"
                        style={{ borderColor: 'var(--gpt-border)', backgroundColor: 'var(--gpt-surface-elevated)' }}
                      >
                        <FileText className="w-3 h-3" />
                        <span>{f}</span>
                        <button
                          type="button"
                          aria-label={en ? `Remove ${f}` : `Hapus ${f}`}
                          onClick={() =>
                            setProjects((prev) =>
                              prev.map((p) =>
                                p.id === activeProject.id ? { ...p, files: p.files.filter((x) => x !== f) } : p
                              )
                            )
                          }
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Chats inside Project */}
                  <div className="pt-2 border-t space-y-1.5" style={{ borderColor: 'var(--gpt-border)' }}>
                    <div className="text-[11px]" style={{ color: 'var(--gpt-text-muted)' }}>
                      {en
                        ? `Chats in this project (${threads.filter((t) => t.projectId === activeProject.id).length}):`
                        : `Obrolan di dalam proyek ini (${threads.filter((t) => t.projectId === activeProject.id).length}):`}
                    </div>
                    {threads
                      .filter((t) => t.projectId === activeProject.id)
                      .map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveThreadId(t.id)}
                          className="w-full p-2.5 rounded-xl border text-left text-xs flex items-center justify-between"
                          style={{ borderColor: 'var(--gpt-border)' }}
                        >
                          <span>{t.title}</span>
                          <span style={{ color: 'var(--gpt-accent-text)' }}>{en ? 'Open' : 'Buka'}</span>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* Empty Greeting or Messages */}
            {!activeProject && !activeThread && (
              <div className="my-auto max-w-xl w-full mx-auto space-y-5 py-6 text-center">
                <h1 className="text-2xl font-normal">
                  {en ? 'What can I help with, Learner?' : 'Apa yang bisa saya bantu, Peserta?'}
                </h1>
                <div className="flex flex-wrap justify-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => openCanvasFlow('writing')}
                    className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-full border"
                    style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                  >
                    {en ? 'Write or edit (Canvas)' : 'Tulis atau edit (Canvas)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => openCanvasFlow('coding')}
                    className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-full border"
                    style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                  >
                    {en ? 'Coding in Canvas' : 'Coding di Canvas'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleSend(en ? 'Search the web: SME AI adoption summary' : 'Cari di web: ringkasan adopsi AI UMKM')
                    }
                    className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-full border"
                    style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                  >
                    {en ? 'Search the web' : 'Cari di web'}
                  </button>
                </div>
              </div>
            )}

            {activeThread && (
              <div className="flex-1 overflow-y-auto space-y-3 max-w-xl w-full mx-auto py-4">
                {activeThread.messages.map((m, i) => (
                  <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className="px-4 py-2.5 rounded-2xl text-xs sm:text-sm max-w-[88%] leading-relaxed whitespace-pre-wrap"
                      style={{
                        backgroundColor: m.sender === 'user' ? 'var(--gpt-surface-soft)' : 'var(--gpt-composer-bg)',
                      }}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="text-xs animate-pulse" style={{ color: 'var(--gpt-text-muted)' }}>
                    {en ? 'ChatGPT is replying...' : 'ChatGPT sedang membalas...'}
                  </div>
                )}
              </div>
            )}

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="max-w-xl w-full mx-auto relative"
            >
              <div
                className="rounded-[26px] p-3 border space-y-2"
                style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
              >
                <textarea
                  rows={2}
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={en ? 'Ask ChatGPT (or type "use canvas")' : 'Tanya ChatGPT (atau ketik "use canvas")'}
                  aria-label={en ? 'Ask ChatGPT' : 'Tanya ChatGPT'}
                  className="w-full resize-none bg-transparent text-sm px-2 focus-visible:outline-2"
                />

                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 relative">
                    <button
                      type="button"
                      onClick={() => setPlusMenuOpen((v) => !v)}
                      aria-label={en ? 'Add files and more' : 'Tambahkan file dan lainnya'}
                      aria-expanded={plusMenuOpen}
                      className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-full"
                      style={{ backgroundColor: 'var(--gpt-hover)' }}
                    >
                      <Plus className="w-4 h-4" />
                    </button>

                    {plusMenuOpen && (
                      <div
                        role="menu"
                        className="absolute bottom-11 left-0 z-30 w-60 rounded-2xl border p-1.5 space-y-0.5 text-xs"
                        style={{ backgroundColor: 'var(--gpt-surface-elevated)', borderColor: 'var(--gpt-border)' }}
                      >
                        <button
                          type="button"
                          onClick={() => openCanvasFlow('writing')}
                          className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-xl text-left flex items-center gap-2"
                        >
                          <Wand2 className="w-3.5 h-3.5" />
                          <span>{en ? 'Canvas (Write / Code)' : 'Canvas (Tulis / Kode)'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPlusMenuOpen(false);
                            setNewProjectModal(true);
                          }}
                          className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-xl text-left flex items-center gap-2"
                        >
                          <Folder className="w-3.5 h-3.5" />
                          <span>{en ? 'Work in a project' : 'Kerja di proyek'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPlusMenuOpen(false);
                            handleSend(
                              en
                                ? 'Run web search on CRM automation trends'
                                : 'Jalankan pencarian web tren otomasi CRM'
                            );
                          }}
                          className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-xl text-left flex items-center gap-2"
                        >
                          <Globe className="w-3.5 h-3.5" />
                          <span>{en ? 'Web search' : 'Pencarian web'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setPlusMenuOpen(false);
                            handleSend(
                              en
                                ? 'Deep research comparing agent architectures'
                                : 'Riset mendalam perbandingan arsitektur agen'
                            );
                          }}
                          className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-xl text-left flex items-center gap-2"
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>{en ? 'Deep research' : 'Riset mendalam'}</span>
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => setThinkMode((v) => !v)}
                      aria-pressed={thinkMode}
                      className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full text-xs border flex items-center gap-1.5"
                      style={{
                        backgroundColor: thinkMode ? 'var(--gpt-accent)' : 'transparent',
                        borderColor: 'var(--gpt-border)',
                      }}
                    >
                      <Brain className="w-3.5 h-3.5" />
                      <span>{en ? 'Think' : 'Berpikir'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => notify(en ? 'Dictation ready (simulated)' : 'Dikte siap (simulasi)')}
                      aria-label={en ? 'Dictate' : 'Dikte'}
                      className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-full"
                      style={{ color: 'var(--gpt-text-secondary)' }}
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => notify(en ? 'Voice mode ready (simulated)' : 'Mode Suara siap (simulasi)')}
                      aria-label={en ? 'Start Voice' : 'Mulai Suara'}
                      className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-full"
                      style={{ color: 'var(--gpt-text-secondary)' }}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="submit"
                      disabled={!promptInput.trim() || isLoading}
                      aria-label={en ? 'Send' : 'Kirim'}
                      className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-full disabled:opacity-40"
                      style={{
                        backgroundColor: 'var(--gpt-text-primary)',
                        color: 'var(--gpt-page-bg)',
                      }}
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Canvas Side Panel */}
          {canvasOpen && (
            <section
              aria-label={en ? 'ChatGPT Canvas Panel' : 'Panel Canvas ChatGPT'}
              className={`${isMobile ? 'w-full border-t' : 'w-[48%] border-l'} flex flex-col`}
              style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
            >
              <div
                className="px-3.5 py-2.5 border-b flex items-center justify-between gap-2"
                style={{ borderColor: 'var(--gpt-border)' }}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">{canvasTitle}</div>
                  <div className="flex gap-1.5 mt-1">
                    <button
                      type="button"
                      onClick={() => setCanvasMode('writing')}
                      className="px-2 py-0.5 rounded-full text-[11px]"
                      style={{
                        backgroundColor: canvasMode === 'writing' ? 'var(--gpt-hover)' : 'transparent',
                      }}
                    >
                      Writing
                    </button>
                    <button
                      type="button"
                      onClick={() => setCanvasMode('coding')}
                      className="px-2 py-0.5 rounded-full text-[11px] flex items-center gap-1"
                      style={{
                        backgroundColor: canvasMode === 'coding' ? 'var(--gpt-hover)' : 'transparent',
                      }}
                    >
                      <Code className="w-3 h-3" /> Coding
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setCopied(true);
                      window.setTimeout(() => setCopied(false), 1500);
                    }}
                    className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-full border text-[11px] flex items-center gap-1"
                    style={{ borderColor: 'var(--gpt-border)' }}
                  >
                    {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{en ? 'Copy' : 'Salin'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCanvasOpen(false)}
                    aria-label={en ? 'Close Canvas' : 'Tutup Canvas'}
                    className="min-h-[44px] sm:min-h-[30px] min-w-[44px] sm:min-w-[30px] flex items-center justify-center rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                {canvasMode === 'writing' ? (
                  <>
                    <textarea
                      rows={6}
                      value={canvasContent}
                      onChange={(e) => setCanvasContent(e.target.value)}
                      aria-label={en ? 'Canvas writing editor' : 'Editor Canvas menulis'}
                      className="w-full p-3 rounded-xl border bg-transparent text-xs leading-relaxed"
                      style={{ borderColor: 'var(--gpt-border)' }}
                    />
                    <div className="space-y-2 text-xs">
                      <div className="font-medium" style={{ color: 'var(--gpt-text-secondary)' }}>
                        {en ? 'Writing Shortcuts' : 'Shortcut Menulis'} (Level:{' '}
                        {en
                          ? readingLevel === 'Pascasarjana'
                            ? 'Graduate'
                            : readingLevel === 'Umum'
                            ? 'General'
                            : readingLevel
                          : readingLevel}
                        )
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => applyWritingShortcut('suggest')}
                          className="px-2.5 py-1.5 rounded-full border text-[11px]"
                          style={{ borderColor: 'var(--gpt-border)' }}
                        >
                          Suggest edits
                        </button>
                        <button
                          type="button"
                          onClick={() => applyWritingShortcut('shorter')}
                          className="px-2.5 py-1.5 rounded-full border text-[11px]"
                          style={{ borderColor: 'var(--gpt-border)' }}
                        >
                          {en ? 'Adjust length: Shorter' : 'Adjust length: Pendek'}
                        </button>
                        <button
                          type="button"
                          onClick={() => applyWritingShortcut('longer')}
                          className="px-2.5 py-1.5 rounded-full border text-[11px]"
                          style={{ borderColor: 'var(--gpt-border)' }}
                        >
                          {en ? 'Adjust length: Longer' : 'Adjust length: Panjang'}
                        </button>
                        <button
                          type="button"
                          onClick={() => applyWritingShortcut('polish', 'Pascasarjana')}
                          className="px-2.5 py-1.5 rounded-full border text-[11px]"
                          style={{ borderColor: 'var(--gpt-border)' }}
                        >
                          {en ? 'Reading level: Graduate' : 'Reading level: Pascasarjana'}
                        </button>
                        <button
                          type="button"
                          onClick={() => applyWritingShortcut('emoji')}
                          className="px-2.5 py-1.5 rounded-full border text-[11px]"
                          style={{ borderColor: 'var(--gpt-border)' }}
                        >
                          Add emojis
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <textarea
                      rows={6}
                      value={canvasCode}
                      onChange={(e) => setCanvasCode(e.target.value)}
                      aria-label={en ? 'Canvas code editor' : 'Editor Canvas kode'}
                      className="w-full p-3 rounded-xl border bg-transparent text-xs font-mono"
                      style={{ borderColor: 'var(--gpt-border)', fontFamily: 'var(--gpt-font-mono)' }}
                    />
                    <div className="space-y-2 text-xs">
                      <div className="font-medium" style={{ color: 'var(--gpt-text-secondary)' }}>
                        {en ? 'Coding Shortcuts' : 'Shortcut Coding'}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        <button type="button" onClick={() => applyCodingShortcut('review')} className="px-2.5 py-1.5 rounded-full border text-[11px]" style={{ borderColor: 'var(--gpt-border)' }}>
                          Review code
                        </button>
                        <button type="button" onClick={() => applyCodingShortcut('fix')} className="px-2.5 py-1.5 rounded-full border text-[11px]" style={{ borderColor: 'var(--gpt-border)' }}>
                          Fix bugs
                        </button>
                        <button type="button" onClick={() => applyCodingShortcut('logs')} className="px-2.5 py-1.5 rounded-full border text-[11px]" style={{ borderColor: 'var(--gpt-border)' }}>
                          Add logs
                        </button>
                        <button type="button" onClick={() => applyCodingShortcut('comments')} className="px-2.5 py-1.5 rounded-full border text-[11px]" style={{ borderColor: 'var(--gpt-border)' }}>
                          Add comments
                        </button>
                        <button type="button" onClick={() => applyCodingShortcut('port')} className="px-2.5 py-1.5 rounded-full border text-[11px]" style={{ borderColor: 'var(--gpt-border)' }}>
                          Port to Python
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* New Project Modal */}
      {newProjectModal && (
        <ReplicaModalShell
          onClose={() => setNewProjectModal(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--gpt-surface-elevated)',
            borderColor: 'var(--gpt-border)',
            color: 'var(--gpt-text-primary)',
          }}
        >
          <form onSubmit={handleCreateProject} className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">{en ? 'Add new project' : 'Tambahkan proyek baru'}</h2>
              <button type="button" onClick={() => setNewProjectModal(false)} aria-label={en ? 'Close' : 'Tutup'}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              required
              value={newProjectName}
              onChange={(e) => setNewProjectName(e.target.value)}
              placeholder={en ? 'Project name...' : 'Nama proyek...'}
              aria-label={en ? 'Project name' : 'Nama proyek'}
              className="w-full min-h-[44px] sm:min-h-[38px] px-3 rounded-xl border bg-transparent"
              style={{ borderColor: 'var(--gpt-border)' }}
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setNewProjectModal(false)} className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full border" style={{ borderColor: 'var(--gpt-border)' }}>
                {en ? 'Cancel' : 'Batalkan'}
              </button>
              <button type="submit" className="min-h-[44px] sm:min-h-[34px] px-3.5 rounded-full font-semibold" style={{ backgroundColor: 'var(--gpt-text-primary)', color: 'var(--gpt-page-bg)' }}>
                {en ? 'Create Project' : 'Buat Proyek'}
              </button>
            </div>
          </form>
        </ReplicaModalShell>
      )}

      {toast && (
        <div
          role="status"
          className="absolute bottom-3 right-3 z-40 px-3 py-2 rounded-full border text-xs"
          style={{
            backgroundColor: 'var(--gpt-surface-elevated)',
            borderColor: 'var(--gpt-border)',
            color: 'var(--gpt-text-primary)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};
