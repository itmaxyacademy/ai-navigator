import React, { useState } from 'react';
import {
  Sparkles,
  Search,
  PanelLeft,
  Folder,
  Code,
  Plus,
  Mic,
  ChevronDown,
  FileText,
  Globe,
  X,
  Copy,
  Check,
  Send,
  Monitor,
  Smartphone,
  Layers,
  Download,
  Share2,
  Eye,
  Edit3,
  BookOpen,
  Plug,
  Volume2,
  Lock,
  Sparkle,
} from 'lucide-react';
import { ReplicaModalShell } from './ReplicaModalShell';
import { useReplicaToast } from './simulators/useReplicaToast';
import { useContentLocale } from '../i18n/contentRegistry';

interface ArtifactVersion {
  version: number;
  label: string;
  labelEn?: string;
  code: string;
  codeEn?: string;
  previewTitle: string;
  previewTitleEn?: string;
  previewBody: string;
  previewBodyEn?: string;
  metrics: Array<{ label: string; value: string }>;
  metricsEn?: Array<{ label: string; value: string }>;
}

interface ArtifactItem {
  id: string;
  title: string;
  titleEn?: string;
  type: 'Dokumen' | 'Kode Web' | 'Slide';
  date: string;
  dateEn?: string;
  visibility: 'Pribadi' | 'Dipublikasikan';
  versions: ArtifactVersion[];
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'claude';
  text: string;
  textEn?: string;
  artifactId?: string;
  artifactVersion?: number;
}

const SAMPLE_ARTIFACTS: ArtifactItem[] = [
  {
    id: 'art-hpp',
    title: 'Kalkulator HPP & Margin UMKM',
    titleEn: 'MSME COGS & Margin Calculator',
    type: 'Kode Web',
    date: 'Hari ini',
    dateEn: 'Today',
    visibility: 'Pribadi',
    versions: [
      {
        version: 1,
        label: 'v1',
        code: `// Kalkulator HPP Sederhana\nexport function hitungMargin(modal: number, jual: number) {\n  const laba = jual - modal;\n  const persen = ((laba / jual) * 100).toFixed(1);\n  return { laba, persen };\n}`,
        codeEn: `// Simple COGS Calculator\nexport function calcMargin(cost: number, price: number) {\n  const profit = price - cost;\n  const percent = ((profit / price) * 100).toFixed(1);\n  return { profit, percent };\n}`,
        previewTitle: 'Kalkulator Margin Usaha (v1)',
        previewTitleEn: 'Business Margin Calculator (v1)',
        previewBody: 'Simulasi cepat perhitungan harga pokok penjualan dan margin bersih per unit.',
        previewBodyEn: 'Quick simulation of cost of goods sold and net margin per unit.',
        metrics: [
          { label: 'Modal / Unit', value: 'Rp 18.000' },
          { label: 'Harga Jual', value: 'Rp 30.000' },
          { label: 'Margin Bersih', value: '40.0%' },
        ],
        metricsEn: [
          { label: 'Cost / Unit', value: 'Rp 18,000' },
          { label: 'Selling Price', value: 'Rp 30,000' },
          { label: 'Net Margin', value: '40.0%' },
        ],
      },
      {
        version: 2,
        label: 'v2 · Terbaru',
        labelEn: 'v2 · Latest',
        code: `// Kalkulator HPP + Biaya Kemasan & Pajak\nexport function hitungMarginLengkap(bahan: number, kemasan: number, jual: number) {\n  const hpp = bahan + kemasan;\n  const laba = jual - hpp;\n  const persen = ((laba / jual) * 100).toFixed(1);\n  return { hpp, laba, persen };\n}`,
        codeEn: `// COGS Calculator + Packaging & Tax\nexport function calcFullMargin(materials: number, packaging: number, price: number) {\n  const cogs = materials + packaging;\n  const profit = price - cogs;\n  const percent = ((profit / price) * 100).toFixed(1);\n  return { cogs, profit, percent };\n}`,
        previewTitle: 'Kalkulator Margin Lengkap (v2)',
        previewTitleEn: 'Complete Margin Calculator (v2)',
        previewBody: 'Sudah memasukkan komponen biaya kemasan & target margin minimal 35%.',
        previewBodyEn: 'Includes packaging costs & a minimum 35% margin target.',
        metrics: [
          { label: 'Total HPP', value: 'Rp 20.500' },
          { label: 'Harga Jual', value: 'Rp 32.000' },
          { label: 'Margin Bersih', value: '35.9%' },
        ],
        metricsEn: [
          { label: 'Total COGS', value: 'Rp 20,500' },
          { label: 'Selling Price', value: 'Rp 32,000' },
          { label: 'Net Margin', value: '35.9%' },
        ],
      },
    ],
  },
  {
    id: 'art-sop',
    title: 'SOP Audit Kontrak Vendor',
    titleEn: 'Vendor Contract Audit SOP',
    type: 'Dokumen',
    date: '2 hari lalu',
    dateEn: '2 days ago',
    visibility: 'Pribadi',
    versions: [
      {
        version: 1,
        label: 'v1 · Terbaru',
        labelEn: 'v1 · Latest',
        code: `# SOP Audit Kontrak Vendor\n1. Cek klausul retensi data sesuai UU PDP.\n2. Pastikan SLA waktu respons maksimal 24 jam.\n3. Wajib ada persetujuan tertulis sebelum sub-kontrak.`,
        codeEn: `# Vendor Contract Audit SOP\n1. Check data retention clauses per PDP Law.\n2. Ensure maximum 24-hour response time SLA.\n3. Require written approval before subcontracting.`,
        previewTitle: 'SOP Audit Kontrak Vendor',
        previewTitleEn: 'Vendor Contract Audit SOP',
        previewBody: 'Daftar periksa 3 langkah sebelum penandatanganan kerja sama vendor eksternal.',
        previewBodyEn: '3-step checklist before signing external vendor agreements.',
        metrics: [
          { label: 'Poin Audit', value: '3 Kriteria' },
          { label: 'Kepatuhan', value: 'UU PDP' },
          { label: 'Status', value: 'Siap Pakai' },
        ],
        metricsEn: [
          { label: 'Audit Points', value: '3 Criteria' },
          { label: 'Compliance', value: 'PDP Law' },
          { label: 'Status', value: 'Ready to Use' },
        ],
      },
    ],
  },
  {
    id: 'art-slide',
    title: 'Ringkasan Kurikulum AI Navigator',
    titleEn: 'AI Navigator Curriculum Summary',
    type: 'Slide',
    date: '5 hari lalu',
    dateEn: '5 days ago',
    visibility: 'Dipublikasikan',
    versions: [
      {
        version: 1,
        label: 'v1 · Terbaru',
        labelEn: 'v1 · Latest',
        code: `---\nslide: 1\ntitle: Peta Ekosistem AI 2026\n---\n- Fondasi Prompting (4D & RCTF-A)\n- Workspace Kolaborasi (Canvas, Artifacts, Projects)\n- Agent Skills, MCP & Plugins`,
        codeEn: `---\nslide: 1\ntitle: AI Ecosystem Map 2026\n---\n- Prompting Foundations (4D & RCTF-A)\n- Collaborative Workspaces (Canvas, Artifacts, Projects)\n- Agent Skills, MCP & Plugins`,
        previewTitle: 'Dek Slide: Peta Ekosistem AI',
        previewTitleEn: 'Slide Deck: AI Ecosystem Map',
        previewBody: 'Ringkasan 3 pilar pembelajaran peserta dari prompting hingga automasi agen.',
        previewBodyEn: 'Summary of 3 learning pillars from prompting to agent automation.',
        metrics: [
          { label: 'Jumlah Slide', value: '8 Slide' },
          { label: 'Format Ekspor', value: 'PPTX / Link' },
          { label: 'Visibilitas', value: 'Publik' },
        ],
        metricsEn: [
          { label: 'Slide Count', value: '8 Slides' },
          { label: 'Export Format', value: 'PPTX / Link' },
          { label: 'Visibility', value: 'Public' },
        ],
      },
    ],
  },
];

const MODEL_OPTIONS = [
  { id: 'fable-5.2', name: 'Fable 5.2', desc: 'Pro, Max, atau Ultra: untuk tantangan terberat Anda', descEn: 'Pro, Max, or Ultra: for your toughest challenges', locked: true, badge: 'Upgrade' },
  { id: 'opus-5.5', name: 'Opus 5.5', desc: 'Pro: untuk pekerjaan kompleks dan tugas sehari-hari', descEn: 'Pro: for complex work and everyday tasks', locked: true, badge: 'Upgrade' },
  { id: 'sonnet-5.5', name: 'Sonnet 5.5', desc: 'Paling efisien untuk tugas yang lebih sederhana', descEn: 'Most efficient for simpler tasks', locked: false },
  { id: 'haiku-5.5', name: 'Haiku 5.5', desc: 'Tercepat untuk jawaban cepat', descEn: 'Fastest for quick answers', locked: false },
];

export const ClaudeReplica: React.FC = () => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState<'chat' | 'artifacts'>('chat');
  const [artifactTab, setArtifactTab] = useState<'Semua' | 'Milik Anda' | 'Dibagikan dengan Anda'>('Semua');
  const [artifactViewLayout, setArtifactViewLayout] = useState<'grid' | 'list'>('grid');
  const [artifactSearch, setArtifactSearch] = useState('');

  const [incognito, setIncognito] = useState(false);
  const [chatMode, setChatMode] = useState<'Chat' | 'Cowork'>('Chat');
  const [selectedModelName, setSelectedModelName] = useState('Sonnet 5.5');
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false);
  const [isPlusMenuOpen, setIsPlusMenuOpen] = useState(false);
  const [webSearchOn, setWebSearchOn] = useState(true);
  const [memoryOn, setMemoryOn] = useState(true);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);

  const [promptInput, setPromptInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const [artifacts, setArtifacts] = useState<ArtifactItem[]>(SAMPLE_ARTIFACTS);
  const [openArtifactId, setOpenArtifactId] = useState<string | null>(null);
  const [activeVersionNum, setActiveVersionNum] = useState<number>(2);
  const [artifactDisplayMode, setArtifactDisplayMode] = useState<'preview' | 'code'>('preview');
  const [isEditingArtifact, setIsEditingArtifact] = useState(false);
  const [editedCodeDraft, setEditedCodeDraft] = useState('');
  const [isCopyMenuOpen, setIsCopyMenuOpen] = useState(false);
  const [isVersionMenuOpen, setIsVersionMenuOpen] = useState(false);
  const [copiedFeedback, setCopiedFeedback] = useState(false);
  const [publishModalOpen, setPublishModalOpen] = useState(false);
  const { toast, notify } = useReplicaToast(2800);

  const activeArtifact = artifacts.find((a) => a.id === openArtifactId) || null;
  const activeVersion =
    activeArtifact?.versions.find((v) => v.version === activeVersionNum) ||
    activeArtifact?.versions[activeArtifact.versions.length - 1] ||
    null;

  const openArtifactPanel = (artifactId: string, version?: number) => {
    const target = artifacts.find((a) => a.id === artifactId);
    if (!target) return;
    const ver = version ?? target.versions[target.versions.length - 1].version;
    setOpenArtifactId(artifactId);
    setActiveVersionNum(ver);
    setIsEditingArtifact(false);
    setActivePage('chat');
  };

  const handleSendPrompt = (presetText?: string) => {
    const text = (presetText ?? promptInput).trim();
    if (!text || isGenerating) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: attachedFile ? `${en ? '[Attachment:' : '[Lampiran:'} ${attachedFile}] ${text}` : text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setPromptInput('');
    setAttachedFile(null);
    setIsGenerating(true);

    window.setTimeout(() => {
      if (openArtifactId && activeArtifact) {
        const nextVerNum = activeArtifact.versions.length + 1;
        const baseCode = (en && activeVersion?.codeEn) || activeVersion?.code || '';
        const updatedCode = `${baseCode}\n// ${en ? 'Iteration' : 'Iterasi'} v${nextVerNum}: ${text}`;
        const artTitle = (en && activeArtifact.titleEn) || activeArtifact.title;
        const newVersion: ArtifactVersion = {
          version: nextVerNum,
          label: `v${nextVerNum} · Terbaru`,
          labelEn: `v${nextVerNum} · Latest`,
          code: updatedCode,
          previewTitle: `${artTitle} (v${nextVerNum})`,
          previewBody: `Diperbarui berdasarkan instruksi: "${text}"`,
          previewBodyEn: `Updated based on instruction: "${text}"`,
          metrics: [
            { label: 'Versi Aktif', value: `v${nextVerNum}` },
            { label: 'Status', value: 'Diperbarui' },
            { label: 'Mode', value: chatMode },
          ],
          metricsEn: [
            { label: 'Active Version', value: `v${nextVerNum}` },
            { label: 'Status', value: 'Updated' },
            { label: 'Mode', value: chatMode },
          ],
        };
        setArtifacts((prev) =>
          prev.map((a) =>
            a.id === activeArtifact.id
              ? {
                  ...a,
                  versions: [
                    ...a.versions.map((v) => ({ ...v, label: `v${v.version}`, labelEn: `v${v.version}` })),
                    newVersion,
                  ],
                }
              : a
          )
        );
        setActiveVersionNum(nextVerNum);
        setMessages((prev) => [
          ...prev,
          {
            id: `c-${Date.now()}`,
            sender: 'claude',
            text: `Saya sudah memperbarui artefak ke Versi ${nextVerNum} sesuai permintaan Anda.`,
            textEn: `I have updated the artifact to Version ${nextVerNum} as requested.`,
            artifactId: activeArtifact.id,
            artifactVersion: nextVerNum,
          },
        ]);
      } else {
        const targetId = text.toLowerCase().includes('sop') ? 'art-sop' : 'art-hpp';
        const targetArt = artifacts.find((a) => a.id === targetId) || artifacts[0];
        const latest = targetArt.versions[targetArt.versions.length - 1];
        setMessages((prev) => [
          ...prev,
          {
            id: `c-${Date.now()}`,
            sender: 'claude',
            text: `Berikut artefak "${targetArt.title}" yang dapat Anda pratinjau, edit, salin, atau terbitkan di panel samping.`,
            textEn: `Here is the "${(en && targetArt.titleEn) || targetArt.title}" artifact that you can preview, edit, copy, or publish in the side panel.`,
            artifactId: targetArt.id,
            artifactVersion: latest.version,
          },
        ]);
        openArtifactPanel(targetArt.id, latest.version);
      }
      setIsGenerating(false);
    }, 350);
  };

  const handleSaveManualEdit = () => {
    if (!activeArtifact || !activeVersion) return;
    const nextVerNum = activeArtifact.versions.length + 1;
    const nextVer: ArtifactVersion = {
      ...activeVersion,
      version: nextVerNum,
      label: `v${nextVerNum} · Terbaru`,
      labelEn: `v${nextVerNum} · Latest`,
      code: editedCodeDraft,
      codeEn: undefined,
      previewBody: 'Disimpan dari suntingan manual di Panel Artifact.',
      previewBodyEn: 'Saved from manual edit in the Artifact Panel.',
    };
    setArtifacts((prev) =>
      prev.map((a) =>
        a.id === activeArtifact.id
          ? {
              ...a,
              versions: [...a.versions.map((v) => ({ ...v, label: `v${v.version}`, labelEn: `v${v.version}` })), nextVer],
            }
          : a
      )
    );
    setActiveVersionNum(nextVerNum);
    setIsEditingArtifact(false);
    notify(en ? `Changes saved as Version ${nextVerNum}` : `Perubahan disimpan sebagai Versi ${nextVerNum}`);
  };

  const handleCopyArtifact = () => {
    if (!activeVersion) return;
    try {
      navigator.clipboard?.writeText((en && activeVersion.codeEn) || activeVersion.code);
    } catch {
      // Ignore clipboard permission errors
    }
    setCopiedFeedback(true);
    window.setTimeout(() => setCopiedFeedback(false), 1800);
    notify(en ? 'Artifact content copied to clipboard' : 'Isi artefak disalin ke clipboard');
  };

  const handleDownloadArtifact = () => {
    if (!activeArtifact || !activeVersion) return;
    setIsCopyMenuOpen(false);
    const title = (en && activeArtifact.titleEn) || activeArtifact.title;
    const slug = `${title.toLowerCase().replace(/\s+/g, '-')}-v${activeVersion.version}.txt`;
    notify(en ? `Downloading ${slug}` : `Mengunduh ${slug}`);
  };

  const handlePublishArtifact = () => {
    if (!activeArtifact) return;
    setArtifacts((prev) =>
      prev.map((a) => (a.id === activeArtifact.id ? { ...a, visibility: 'Dipublikasikan' } : a))
    );
    setPublishModalOpen(false);
    notify(en ? 'Artifact published with a public preview link' : 'Artefak diterbitkan dengan tautan pratinjau publik');
  };

  const filteredArtifacts = artifacts.filter((item) => {
    const matchTab =
      artifactTab === 'Semua'
        ? true
        : artifactTab === 'Milik Anda'
        ? item.visibility === 'Pribadi' || item.visibility === 'Dipublikasikan'
        : false; // State kosong pada "Dibagikan dengan Anda" untuk akun Free
    const itemTitle = (en && item.titleEn) || item.title;
    const matchQuery = itemTitle.toLowerCase().includes(artifactSearch.trim().toLowerCase());
    return matchTab && matchQuery;
  });

  const artifactTabLabel = (tab: 'Semua' | 'Milik Anda' | 'Dibagikan dengan Anda') => {
    if (!en) return tab;
    if (tab === 'Semua') return 'All';
    if (tab === 'Milik Anda') return 'Yours';
    return 'Shared with you';
  };

  const artifactTypeLabel = (type: ArtifactItem['type']) => {
    if (!en) return type;
    if (type === 'Dokumen') return 'Document';
    if (type === 'Kode Web') return 'Web Code';
    return 'Slides';
  };

  const artifactVisibilityLabel = (vis: ArtifactItem['visibility']) => {
    if (!en) return vis;
    return vis === 'Dipublikasikan' ? 'Published' : 'Private';
  };

  const isMobile = viewMode === 'mobile';

  return (
    <div
      className="theme-claude rounded-2xl overflow-hidden border relative"
      style={{
        backgroundColor: 'var(--cds-page-bg)',
        color: 'var(--cds-text-primary)',
        borderColor: 'var(--cds-border-line)',
        fontFamily: 'var(--cds-font-sans)',
      }}
    >
      {/* Top Simulator Bar (Viewport & Context Info) */}
      <div
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{
          backgroundColor: 'var(--cds-sidebar-bg)',
          borderColor: 'var(--cds-border-subtle)',
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: 'var(--cds-clay)' }}
            aria-hidden="true"
          />
          <span className="font-semibold">Claude Chat &amp; Artifacts</span>
          <span
            className="px-2 py-0.5 rounded-full text-[11px]"
            style={{ backgroundColor: 'var(--cds-bg-neutral)', color: 'var(--cds-text-secondary)' }}
          >
            {en ? 'Free Plan' : 'Paket Free'}
          </span>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label={en ? 'Select viewport size' : 'Pilih ukuran viewport'}>
          <button
            type="button"
            onClick={() => {
              setViewMode('desktop');
              setSidebarOpen(true);
            }}
            className="min-h-[44px] sm:min-h-[36px] px-2.5 py-1 rounded-lg flex items-center gap-1.5 border text-xs transition-colors"
            style={{
              backgroundColor: viewMode === 'desktop' ? 'var(--cds-segmented-thumb)' : 'transparent',
              borderColor: viewMode === 'desktop' ? 'var(--cds-border-strong)' : 'var(--cds-border-subtle)',
              color: 'var(--cds-text-primary)',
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
            className="min-h-[44px] sm:min-h-[36px] px-2.5 py-1 rounded-lg flex items-center gap-1.5 border text-xs transition-colors"
            style={{
              backgroundColor: viewMode === 'mobile' ? 'var(--cds-segmented-thumb)' : 'transparent',
              borderColor: viewMode === 'mobile' ? 'var(--cds-border-strong)' : 'var(--cds-border-subtle)',
              color: 'var(--cds-text-primary)',
            }}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile (390)</span>
          </button>
        </div>
      </div>

      {/* Main Claude Shell */}
      <div
        className={`flex min-h-[600px] relative mx-auto transition-all ${
          isMobile ? 'max-w-[390px] border-x' : 'w-full'
        }`}
        style={{ borderColor: 'var(--cds-border-line)', backgroundColor: 'var(--cds-page-bg)' }}
      >
        {/* Sidebar ("Bilah sisi") */}
        {sidebarOpen && (
          <aside
            aria-label={en ? 'Sidebar' : 'Bilah sisi'}
            className={`${
              isMobile ? 'absolute inset-y-0 left-0 z-30 w-[264px] shadow-2xl' : 'w-[250px] shrink-0'
            } flex flex-col justify-between border-r p-3`}
            style={{
              backgroundColor: 'var(--cds-sidebar-bg)',
              borderColor: 'var(--cds-border-subtle)',
            }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => {
                    setActivePage('chat');
                    setMessages([]);
                    setOpenArtifactId(null);
                  }}
                  className="font-semibold text-sm flex items-center gap-2 min-h-[44px] sm:min-h-[36px]"
                  style={{ color: 'var(--cds-text-primary)' }}
                >
                  <Sparkles className="w-4 h-4" style={{ color: 'var(--cds-clay)' }} />
                  <span>Claude</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label={en ? 'Hide sidebar' : 'Sembunyikan bilah sisi'}
                  title={en ? 'Hide sidebar (Control+b)' : 'Sembunyikan bilah sisi (Control+b)'}
                  className="min-h-[44px] sm:min-h-[36px] min-w-[44px] sm:min-w-[36px] flex items-center justify-center rounded-lg"
                  style={{ color: 'var(--cds-text-secondary)' }}
                >
                  <PanelLeft className="w-4 h-4" />
                </button>
              </div>

              <nav aria-label={en ? 'Navigation' : 'Navigasi'} className="space-y-1 text-[13px]">
                <button
                  type="button"
                  onClick={() => {
                    setActivePage('chat');
                    setMessages([]);
                    setOpenArtifactId(null);
                    if (isMobile) setSidebarOpen(false);
                  }}
                  className="w-full min-h-[40px] px-2.5 rounded-lg flex items-center gap-2.5 text-left transition-colors"
                  style={{
                    backgroundColor: activePage === 'chat' ? 'var(--cds-bg-neutral-hover)' : 'transparent',
                    color: 'var(--cds-text-primary)',
                  }}
                >
                  <Plus className="w-4 h-4" />
                  <span>{en ? 'New chat' : 'Buat baru'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => notify(en ? 'Search chats shortcut: Control+Shift+K' : 'Pintasan Cari percakapan: Control+Shift+K')}
                  className="w-full min-h-[40px] px-2.5 rounded-lg flex items-center gap-2.5 text-left"
                  style={{ color: 'var(--cds-text-secondary)' }}
                >
                  <Search className="w-4 h-4" />
                  <span>{en ? 'Search' : 'Cari'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => notify(en ? 'Open the "Projects & Workflow Studio" tab above for Claude Projects' : 'Buka tab "Projects & Workflow Studio" di atas untuk Claude Projects')}
                  className="w-full min-h-[40px] px-2.5 rounded-lg flex items-center gap-2.5 text-left"
                  style={{ color: 'var(--cds-text-secondary)' }}
                >
                  <Folder className="w-4 h-4" />
                  <span>{en ? 'Projects' : 'Proyek'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActivePage('artifacts');
                    if (isMobile) setSidebarOpen(false);
                  }}
                  className="w-full min-h-[40px] px-2.5 rounded-lg flex items-center gap-2.5 text-left transition-colors"
                  style={{
                    backgroundColor: activePage === 'artifacts' ? 'var(--cds-bg-neutral-hover)' : 'transparent',
                    color: activePage === 'artifacts' ? 'var(--cds-text-primary)' : 'var(--cds-text-secondary)',
                  }}
                >
                  <Layers className="w-4 h-4" />
                  <span>{en ? 'Artifacts' : 'Artefak'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => notify(en ? 'Claude Code on web & CLI is available on paid plans (Pro/Max)' : 'Claude Code di web & CLI tersedia untuk paket berbayar (Pro/Max)')}
                  className="w-full min-h-[40px] px-2.5 rounded-lg flex items-center justify-between text-left cursor-pointer"
                >
                  <span className="flex items-center gap-2.5 text-[13px]" style={{ color: 'var(--cds-text-secondary)' }}>
                    <Code className="w-4 h-4" />
                    <span>Code</span>
                  </span>
                  <span
                    className="text-[11px] px-1.5 py-0.5 rounded border"
                    style={{
                      color: 'var(--cds-text-accent)',
                      borderColor: 'var(--cds-border-line)',
                    }}
                  >
                    {en ? 'Upgrade' : 'Tingkatkan'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => notify(en ? 'Plugin & Connector directory is available in Modules 14 & 16' : 'Direktori Plugin & Konektor tersedia di Modul 14 & 16')}
                  className="w-full min-h-[40px] px-2.5 rounded-lg flex items-center gap-2.5 text-left"
                  style={{ color: 'var(--cds-text-secondary)' }}
                >
                  <Plug className="w-4 h-4" />
                  <span>{en ? 'Plugins' : 'Plugin'}</span>
                </button>
              </nav>

              <div className="pt-3 border-t space-y-1.5" style={{ borderColor: 'var(--cds-border-subtle)' }}>
                <div className="px-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--cds-text-muted)' }}>
                  {en ? 'Chats and tasks' : 'Chat dan tugas'}
                </div>
                <button
                  type="button"
                  onClick={() => openArtifactPanel('art-hpp', 2)}
                  className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-lg text-left text-xs truncate"
                  style={{ color: 'var(--cds-text-secondary)' }}
                >
                  {en ? 'COGS Calculator Simulation' : 'Simulasi Kalkulator HPP'}
                </button>
                <button
                  type="button"
                  onClick={() => openArtifactPanel('art-sop', 1)}
                  className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-lg text-left text-xs truncate"
                  style={{ color: 'var(--cds-text-secondary)' }}
                >
                  {en ? 'Vendor Contract Audit SOP' : 'SOP Audit Kontrak Vendor'}
                </button>
              </div>
            </div>

            <div className="pt-3 border-t space-y-2 text-xs" style={{ borderColor: 'var(--cds-border-subtle)' }}>
              <div
                className="px-2.5 py-2 rounded-lg flex items-center justify-between"
                style={{ backgroundColor: 'var(--cds-bg-neutral)', color: 'var(--cds-text-primary)' }}
              >
                <span>{en ? 'Learner · Free' : 'Peserta · Free'}</span>
                <span style={{ color: 'var(--cds-text-accent)' }}>{en ? 'Active' : 'Aktif'}</span>
              </div>
              <div className="px-2 text-[11px]" style={{ color: 'var(--cds-text-muted)' }}>
                {en ? 'Get apps and extensions' : 'Dapatkan aplikasi dan ekstensi'}
              </div>
            </div>
          </aside>
        )}

        {/* Main Area + Optional Split Artifact Panel */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Header bar */}
          <header
            className="px-4 py-2.5 border-b flex items-center justify-between gap-2"
            style={{ borderColor: 'var(--cds-border-subtle)' }}
          >
            <div className="flex items-center gap-2">
              {!sidebarOpen && (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label={en ? 'Show sidebar' : 'Tampilkan bilah sisi'}
                  className="min-h-[44px] sm:min-h-[36px] min-w-[44px] sm:min-w-[36px] flex items-center justify-center rounded-lg border"
                  style={{
                    borderColor: 'var(--cds-border-subtle)',
                    color: 'var(--cds-text-primary)',
                  }}
                >
                  <PanelLeft className="w-4 h-4" />
                </button>
              )}
              <span className="text-xs font-medium" style={{ color: 'var(--cds-text-secondary)' }}>
                {activePage === 'artifacts' ? (en ? 'Artifacts' : 'Artefak') : (en ? 'New chat' : 'Chat baru')}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setIncognito((v) => !v)}
                className="min-h-[44px] sm:min-h-[36px] px-2.5 py-1 rounded-lg border text-xs"
                style={{
                  backgroundColor: incognito ? 'var(--cds-segmented-thumb)' : 'transparent',
                  borderColor: 'var(--cds-border-line)',
                  color: 'var(--cds-text-secondary)',
                }}
              >
                {incognito
                  ? (en ? 'Incognito mode active' : 'Mode samaran aktif')
                  : (en ? 'Use incognito mode' : 'Gunakan mode samaran')}
              </button>
              <span
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs"
                style={{ backgroundColor: 'var(--cds-bg-neutral)', color: 'var(--cds-text-secondary)' }}
              >
                {en ? 'Free Plan · ' : 'Paket Free · '}<span style={{ color: 'var(--cds-text-accent)' }}>{en ? 'Upgrade' : 'Tingkatkan'}</span>
              </span>
            </div>
          </header>

          {activePage === 'artifacts' ? (
            /* Tab Artefak (/artifacts) */
            <main className="flex-1 p-5 space-y-5 overflow-y-auto">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-xl font-semibold" style={{ fontFamily: 'var(--cds-font-voice)' }}>
                  {en ? 'Artifacts' : 'Artefak'}
                </h1>
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="tablist"
                    aria-label={en ? 'Filter artifacts' : 'Filter artefak'}
                    className="flex rounded-lg p-0.5 border"
                    style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-subtle)' }}
                  >
                    {(['Semua', 'Milik Anda', 'Dibagikan dengan Anda'] as const).map((tab) => (
                      <button
                        key={tab}
                        role="tab"
                        aria-selected={artifactTab === tab}
                        type="button"
                        onClick={() => setArtifactTab(tab)}
                        className="min-h-[44px] sm:min-h-[36px] px-3 py-1 rounded-md text-xs font-medium transition-colors"
                        style={{
                          backgroundColor: artifactTab === tab ? 'var(--cds-segmented-thumb)' : 'transparent',
                          color: artifactTab === tab ? 'var(--cds-text-primary)' : 'var(--cds-text-secondary)',
                        }}
                      >
                        {artifactTabLabel(tab)}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setArtifactViewLayout((v) => (v === 'grid' ? 'list' : 'grid'))}
                    className="min-h-[44px] sm:min-h-[36px] px-3 py-1 rounded-lg border text-xs"
                    style={{ borderColor: 'var(--cds-border-line)', color: 'var(--cds-text-secondary)' }}
                  >
                    {artifactViewLayout === 'grid'
                      ? (en ? 'List view' : 'Tampilan daftar')
                      : (en ? 'Grid view' : 'Tampilan grid')}
                  </button>
                </div>
              </div>

              {/* Search */}
              <div className="relative max-w-sm">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--cds-text-muted)' }} />
                <input
                  type="search"
                  value={artifactSearch}
                  onChange={(e) => setArtifactSearch(e.target.value)}
                  placeholder={en ? 'Search your artifacts' : 'Cari artefak Anda'}
                  aria-label={en ? 'Search your artifacts' : 'Cari artefak Anda'}
                  className="w-full min-h-[44px] sm:min-h-[40px] pl-9 pr-3 rounded-lg border text-xs bg-transparent"
                  style={{
                    borderColor: 'var(--cds-border-line)',
                    color: 'var(--cds-text-primary)',
                  }}
                />
              </div>

              {/* Buat sesuatu yang baru */}
              <section aria-label={en ? 'Create something new' : 'Buat sesuatu yang baru'} className="space-y-2.5">
                <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--cds-text-muted)' }}>
                  {en ? 'Create something new' : 'Buat sesuatu yang baru'}
                </h2>
                <div className={`grid gap-3 ${isMobile ? 'grid-cols-1' : 'grid-cols-3'}`}>
                  {(en
                    ? [
                        { name: 'Document', desc: 'Documents that your team reads, comments on, and edits directly.', prompt: 'Create a Vendor Contract Audit SOP document' },
                        { name: 'Slides', desc: 'Presentation slide decks with design systems & PowerPoint export.', prompt: 'Create an AI curriculum summary slide deck' },
                        { name: 'Design', desc: 'Screens, flows, and interactive components on a single canvas.', prompt: 'Create an interactive MSME COGS calculator' },
                      ]
                    : [
                        { name: 'Dokumen', desc: 'Dokumen yang dibaca, dikomentari, dan diedit langsung oleh tim.', prompt: 'Buatkan dokumen SOP Audit Kontrak Vendor' },
                        { name: 'Slide', desc: 'Kumpulan slide presentasi dengan sistem desain & ekspor PowerPoint.', prompt: 'Buatkan dek slide ringkasan kurikulum AI' },
                        { name: 'Desain', desc: 'Layar, alur, dan komponen interaktif di satu kanvas.', prompt: 'Buatkan kalkulator HPP UMKM interaktif' },
                      ]
                  ).map((tpl) => (
                    <button
                      key={tpl.name}
                      type="button"
                      onClick={() => {
                        setActivePage('chat');
                        handleSendPrompt(tpl.prompt);
                      }}
                      className="p-3.5 rounded-xl border text-left transition-colors"
                      style={{
                        backgroundColor: 'var(--cds-composer-bg)',
                        borderColor: 'var(--cds-border-subtle)',
                      }}
                    >
                      <div className="text-sm font-semibold mb-1">{tpl.name}</div>
                      <p className="text-xs leading-relaxed" style={{ color: 'var(--cds-text-secondary)' }}>
                        {tpl.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </section>

              {/* Saved Artifacts List */}
              {filteredArtifacts.length === 0 ? (
                <div
                  className="p-8 rounded-xl border text-center text-xs"
                  style={{ borderColor: 'var(--cds-border-subtle)', color: 'var(--cds-text-muted)' }}
                >
                  {en
                    ? `No artifacts in the "${artifactTabLabel(artifactTab)}" category yet.`
                    : `Belum ada artefak pada kategori "${artifactTab}".`}
                </div>
              ) : (
                <div
                  className={
                    artifactViewLayout === 'grid' && !isMobile
                      ? 'grid grid-cols-1 md:grid-cols-3 gap-3'
                      : 'space-y-2'
                  }
                >
                  {filteredArtifacts.map((art) => {
                    const latestVer = art.versions[art.versions.length - 1];
                    return (
                      <button
                        key={art.id}
                        type="button"
                        onClick={() => openArtifactPanel(art.id)}
                        className="w-full p-3.5 rounded-xl border text-left flex flex-col justify-between gap-2 transition-colors"
                        style={{
                          backgroundColor: 'var(--cds-sidebar-bg)',
                          borderColor: 'var(--cds-border-line)',
                        }}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold truncate">{(en && art.titleEn) || art.title}</span>
                            <span
                              className="text-[11px] px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: 'var(--cds-bg-neutral)', color: 'var(--cds-text-secondary)' }}
                            >
                              {artifactTypeLabel(art.type)}
                            </span>
                          </div>
                          <p className="text-[11px] line-clamp-2 font-mono" style={{ color: 'var(--cds-text-muted)' }}>
                            {(en && latestVer.codeEn) || latestVer.code}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--cds-text-secondary)' }}>
                          <span>{(en && art.dateEn) || art.date}</span>
                          <span>{artifactVisibilityLabel(art.visibility)}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </main>
          ) : (
            /* Chat + Split Artifact Panel */
            <div className={`flex-1 min-h-0 flex ${isMobile ? 'flex-col' : 'flex-row'}`}>
              {/* Chat Column */}
              <div className={`flex-1 min-w-0 flex flex-col justify-between p-4 sm:p-6 ${openArtifactId && !isMobile ? 'border-r' : ''}`} style={{ borderColor: 'var(--cds-border-subtle)' }}>
                {messages.length === 0 ? (
                  <div className="my-auto max-w-[656px] w-full mx-auto space-y-6 py-6">
                    <div className="text-center space-y-2">
                      <div className="inline-flex items-center gap-2.5">
                        <Sparkle className="w-6 h-6" style={{ color: 'var(--cds-clay)' }} />
                        <h1
                          className="text-2xl sm:text-[34px] font-light tracking-tight"
                          style={{ fontFamily: 'var(--cds-font-voice)' }}
                        >
                          {en ? 'Good afternoon, Learner' : 'Selamat siang, Peserta'}
                        </h1>
                      </div>
                      <p className="text-xs" style={{ color: 'var(--cds-text-secondary)' }}>
                        {en
                          ? 'Test the flow of creating an artifact, opening the side panel, switching versions, and publishing.'
                          : 'Uji alur membuat artifact, membuka panel samping, mengganti versi, dan menerbitkan.'}
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-2">
                      {(en
                        ? [
                            'Create an interactive MSME COGS calculator',
                            'Create a Vendor Contract Audit SOP document',
                          ]
                        : [
                            'Buatkan kalkulator HPP UMKM interaktif',
                            'Buat dokumen SOP Audit Kontrak Vendor',
                          ]
                      ).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleSendPrompt(preset)}
                          className="min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-full border text-xs transition-colors"
                          style={{
                            backgroundColor: 'var(--cds-bg-neutral)',
                            borderColor: 'var(--cds-border-line)',
                            color: 'var(--cds-text-primary)',
                          }}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto space-y-4 max-w-[656px] w-full mx-auto pb-4" role="feed" aria-label={en ? 'Chat messages' : 'Pesan chat'} aria-busy={isGenerating}>
                    {messages.map((msg) => (
                      <div key={msg.id} className="space-y-2">
                        {msg.sender === 'user' ? (
                          <div className="flex justify-end">
                            <div
                              className="px-4 py-2.5 rounded-2xl text-sm max-w-[85%]"
                              style={{ backgroundColor: 'var(--cds-bg-neutral)' }}
                            >
                              {msg.text}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2.5 text-sm leading-relaxed">
                            <p>{(en && msg.textEn) || msg.text}</p>
                            {msg.artifactId && (() => {
                              const linkedArt = artifacts.find((a) => a.id === msg.artifactId);
                              const linkedTitle = linkedArt ? ((en && linkedArt.titleEn) || linkedArt.title) : '';
                              return (
                                <button
                                  type="button"
                                  onClick={() => openArtifactPanel(msg.artifactId!, msg.artifactVersion)}
                                  className="w-full max-w-sm p-3 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors"
                                  style={{
                                    backgroundColor: 'var(--cds-composer-bg)',
                                    borderColor:
                                      openArtifactId === msg.artifactId ? 'var(--cds-clay)' : 'var(--cds-border-line)',
                                  }}
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--cds-clay)' }} />
                                    <div className="min-w-0">
                                      <div className="text-xs font-semibold truncate">
                                        {en ? `View ${linkedTitle}` : `Lihat ${linkedTitle}`}
                                      </div>
                                      <div className="text-[11px]" style={{ color: 'var(--cds-text-secondary)' }}>
                                        {en ? `Version ${msg.artifactVersion}` : `Versi ${msg.artifactVersion}`}
                                      </div>
                                    </div>
                                  </div>
                                  <span className="text-xs" style={{ color: 'var(--cds-text-accent)' }}>
                                    {openArtifactId === msg.artifactId
                                      ? (en ? 'Opened' : 'Terbuka')
                                      : (en ? 'Open' : 'Buka')}
                                  </span>
                                </button>
                              );
                            })()}
                          </div>
                        )}
                      </div>
                    ))}
                    {isGenerating && (
                      <div className="text-xs animate-pulse" style={{ color: 'var(--cds-text-secondary)' }}>
                        {en ? 'Claude is building the artifact...' : 'Claude sedang menyusun artifact...'}
                      </div>
                    )}
                  </div>
                )}

                {/* Composer Card */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendPrompt();
                  }}
                  className="max-w-[656px] w-full mx-auto relative"
                >
                  <div
                    className="rounded-[14px] p-3 space-y-3"
                    style={{
                      backgroundColor: 'var(--cds-composer-bg)',
                      boxShadow: 'var(--cds-shadow-composer)',
                    }}
                  >
                    {attachedFile && (
                      <div
                        className="inline-flex items-center gap-2 px-2.5 py-1 rounded-lg text-xs border"
                        style={{ backgroundColor: 'var(--cds-bg-neutral)', borderColor: 'var(--cds-border-line)' }}
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{attachedFile}</span>
                        <button type="button" onClick={() => setAttachedFile(null)} aria-label={en ? 'Remove attachment' : 'Hapus lampiran'}>
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                    <textarea
                      rows={2}
                      value={promptInput}
                      onChange={(e) => setPromptInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleSendPrompt();
                        }
                      }}
                      placeholder={en ? 'Write your prompt to Claude' : 'Tulis prompt Anda ke Claude'}
                      aria-label={en ? 'Write your prompt to Claude' : 'Tulis prompt Anda ke Claude'}
                      className="w-full resize-none bg-transparent text-[15px] leading-[21px]"
                      style={{ color: 'var(--cds-text-primary)' }}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 relative">
                        <button
                          type="button"
                          onClick={() => {
                            setIsPlusMenuOpen((v) => !v);
                            setIsModelMenuOpen(false);
                          }}
                          aria-label={en ? 'Add files, connectors, and more' : 'Tambahkan file, konektor, dan lainnya'}
                          aria-expanded={isPlusMenuOpen}
                          className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-lg border"
                          style={{ borderColor: 'var(--cds-border-subtle)', color: 'var(--cds-text-secondary)' }}
                        >
                          <Plus className="w-4 h-4" />
                        </button>

                        {isPlusMenuOpen && (
                          <div
                            role="menu"
                            aria-label={en ? 'Add files, connectors, and more' : 'Tambahkan file, konektor, dan lainnya'}
                            className="absolute bottom-11 left-0 z-30 w-64 rounded-xl border p-1.5 space-y-0.5 text-xs"
                            style={{
                              backgroundColor: 'var(--cds-sidebar-bg)',
                              borderColor: 'var(--cds-border-line)',
                              boxShadow: 'var(--cds-shadow-popover)',
                            }}
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setAttachedFile(en ? 'msme-product-data.csv' : 'data-produk-umkm.csv');
                                setIsPlusMenuOpen(false);
                              }}
                              className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-lg text-left flex items-center justify-between"
                            >
                              <span>{en ? 'Upload or add a file' : 'Unggah atau tambahkan file'}</span>
                              <span style={{ color: 'var(--cds-text-muted)' }}>Ctrl+U</span>
                            </button>
                            <button
                              type="button"
                              role="menuitemcheckbox"
                              aria-checked={webSearchOn}
                              onClick={() => setWebSearchOn((v) => !v)}
                              className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-lg text-left flex items-center justify-between"
                            >
                              <span className="flex items-center gap-2">
                                <Globe className="w-3.5 h-3.5" /> {en ? 'Web search' : 'Pencarian web'}
                              </span>
                              {webSearchOn && <Check className="w-3.5 h-3.5" style={{ color: 'var(--cds-text-accent)' }} />}
                            </button>
                            <button
                              type="button"
                              role="menuitemcheckbox"
                              aria-checked={memoryOn}
                              onClick={() => setMemoryOn((v) => !v)}
                              className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-lg text-left flex items-center justify-between"
                            >
                              <span className="flex items-center gap-2">
                                <BookOpen className="w-3.5 h-3.5" /> {en ? 'Memory' : 'Memori'}
                              </span>
                              {memoryOn && <Check className="w-3.5 h-3.5" style={{ color: 'var(--cds-text-accent)' }} />}
                            </button>
                          </div>
                        )}

                        <div
                          role="radiogroup"
                          aria-label="Mode"
                          className="flex items-center p-0.5 rounded-[7px] border"
                          style={{ borderColor: 'var(--cds-border-subtle)' }}
                        >
                          {(['Chat', 'Cowork'] as const).map((m) => (
                            <button
                              key={m}
                              type="button"
                              role="radio"
                              aria-checked={chatMode === m}
                              onClick={() => {
                                if (m === 'Cowork') {
                                  notify(
                                    en
                                      ? 'Cowork requires a plan upgrade (Pro/Max) for long-running tasks'
                                      : 'Cowork memerlukan peningkatan paket (Pro/Max) untuk tugas panjang'
                                  );
                                  return;
                                }
                                setChatMode(m);
                              }}
                              className="h-[26px] px-2.5 rounded-[6px] text-xs font-medium flex items-center gap-1"
                              style={{
                                backgroundColor: chatMode === m ? 'var(--cds-segmented-thumb)' : 'transparent',
                                boxShadow: chatMode === m ? '0 0 0 1px var(--cds-border-strong)' : 'none',
                                color: chatMode === m ? 'var(--cds-text-primary)' : 'var(--cds-text-secondary)',
                              }}
                            >
                              {m === 'Cowork' && <Lock className="w-3 h-3" />}
                              <span>{m}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 relative">
                        <button
                          type="button"
                          onClick={() => {
                            setIsModelMenuOpen((v) => !v);
                            setIsPlusMenuOpen(false);
                          }}
                          aria-expanded={isModelMenuOpen}
                          className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg text-xs flex items-center gap-1"
                          style={{ color: 'var(--cds-text-secondary)' }}
                        >
                          <span>Model: {selectedModelName} {en ? 'Medium' : 'Sedang'}</span>
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>

                        {isModelMenuOpen && (
                          <div
                            role="menu"
                            aria-label={en ? 'Choose Claude model' : 'Pilih model Claude'}
                            className="absolute bottom-11 right-0 z-30 w-72 rounded-xl border p-1.5 space-y-1 text-xs"
                            style={{
                              backgroundColor: 'var(--cds-sidebar-bg)',
                              borderColor: 'var(--cds-border-line)',
                              boxShadow: 'var(--cds-shadow-popover)',
                            }}
                          >
                            {MODEL_OPTIONS.map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                role="menuitem"
                                onClick={() => {
                                  if (opt.locked) {
                                    notify(
                                      en
                                        ? `${opt.name} requires a paid plan (${opt.badge})`
                                        : `${opt.name} membutuhkan paket berbayar (${opt.badge})`
                                    );
                                    return;
                                  }
                                  setSelectedModelName(opt.name);
                                  setIsModelMenuOpen(false);
                                }}
                                className="w-full p-2 rounded-lg text-left flex items-start justify-between gap-2"
                                style={{
                                  backgroundColor: selectedModelName === opt.name ? 'var(--cds-bg-neutral-hover)' : 'transparent',
                                }}
                              >
                                <div>
                                  <div className="font-semibold flex items-center gap-1.5">
                                    <span>{opt.name}</span>
                                    {opt.badge && (
                                      <span
                                        className="text-[10px] px-1.5 py-0.5 rounded border"
                                        style={{ color: 'var(--cds-text-accent)', borderColor: 'var(--cds-border-line)' }}
                                      >
                                        {opt.badge}
                                      </span>
                                    )}
                                  </div>
                                  <div className="text-[11px]" style={{ color: 'var(--cds-text-muted)' }}>
                                    {en ? opt.descEn : opt.desc}
                                  </div>
                                </div>
                                {selectedModelName === opt.name && (
                                  <Check className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--cds-text-accent)' }} />
                                )}
                              </button>
                            ))}
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => notify(en ? 'Dictation mode ready (simulation)' : 'Mode Dikte siap (simulasi)')}
                          aria-label={en ? 'Dictate' : 'Dikte'}
                          className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-lg"
                          style={{ color: 'var(--cds-text-secondary)' }}
                        >
                          <Mic className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => notify(en ? 'Voice mode active (simulation)' : 'Mode suara aktif (simulasi)')}
                          aria-label={en ? 'Use voice mode' : 'Gunakan mode suara'}
                          className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-lg"
                          style={{ color: 'var(--cds-text-secondary)' }}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                        <button
                          type="submit"
                          disabled={!promptInput.trim() || isGenerating}
                          aria-label={en ? 'Send prompt' : 'Kirim prompt'}
                          className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-lg disabled:opacity-40"
                          style={{
                            backgroundColor: 'var(--cds-fill-brand)',
                            color: 'var(--cds-text-primary)',
                          }}
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>

              {/* Split Panel Artifact */}
              {activeArtifact && activeVersion && (() => {
                const activeArtTitle = (en && activeArtifact.titleEn) || activeArtifact.title;
                const activeVerLabel = (en && activeVersion.labelEn) || activeVersion.label;
                const activeVerCode = (en && activeVersion.codeEn) || activeVersion.code;
                const activeVerPreviewTitle = (en && activeVersion.previewTitleEn) || activeVersion.previewTitle;
                const activeVerPreviewBody = (en && activeVersion.previewBodyEn) || activeVersion.previewBody;
                const activeVerMetrics = (en && activeVersion.metricsEn) || activeVersion.metrics;
                return (
                  <section
                    aria-label={en ? `Artifact panel: ${activeArtTitle}` : `Panel artifact: ${activeArtTitle}`}
                    className={`${
                      isMobile ? 'w-full border-t' : 'w-[46%] min-w-[320px]'
                    } flex flex-col`}
                    style={{ backgroundColor: 'var(--cds-editor-canvas)', borderColor: 'var(--cds-border-line)' }}
                  >
                    <div
                      className="px-3.5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2"
                      style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-subtle)' }}
                    >
                      <div className="min-w-0">
                        <h2 className="text-xs font-semibold truncate">{activeArtTitle}</h2>
                        <div className="relative inline-block">
                          <button
                            type="button"
                            onClick={() => setIsVersionMenuOpen((v) => !v)}
                            className="text-[11px] flex items-center gap-1"
                            style={{ color: 'var(--cds-text-secondary)' }}
                          >
                            <span>{en ? `Switch artifact version, ${activeVerLabel}` : `Ganti versi artefak, ${activeVerLabel}`}</span>
                            <ChevronDown className="w-3 h-3" />
                          </button>
                          {isVersionMenuOpen && (
                            <div
                              role="menu"
                              className="absolute left-0 top-6 z-30 w-44 rounded-lg border p-1 space-y-0.5 text-xs"
                              style={{
                                backgroundColor: 'var(--cds-sidebar-bg)',
                                borderColor: 'var(--cds-border-line)',
                                boxShadow: 'var(--cds-shadow-popover)',
                              }}
                            >
                              {activeArtifact.versions.map((ver) => (
                                <button
                                  key={ver.version}
                                  type="button"
                                  role="menuitem"
                                  onClick={() => {
                                    setActiveVersionNum(ver.version);
                                    setIsVersionMenuOpen(false);
                                  }}
                                  className="w-full px-2.5 py-1.5 rounded text-left flex items-center justify-between"
                                >
                                  <span>{en ? `Version ${ver.version}` : `Versi ${ver.version}`}</span>
                                  {ver.version === activeVersion.version && (
                                    <Check className="w-3.5 h-3.5" style={{ color: 'var(--cds-clay)' }} />
                                  )}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-1 relative">
                        <button
                          type="button"
                          onClick={() => setArtifactDisplayMode((m) => (m === 'preview' ? 'code' : 'preview'))}
                          className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg border text-[11px] flex items-center gap-1"
                          style={{ borderColor: 'var(--cds-border-line)', color: 'var(--cds-text-secondary)' }}
                        >
                          {artifactDisplayMode === 'preview' ? <Code className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>
                            {artifactDisplayMode === 'preview'
                              ? (en ? 'Code' : 'Kode')
                              : (en ? 'Preview' : 'Pratinjau')}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditedCodeDraft(activeVerCode);
                            setIsEditingArtifact((v) => !v);
                            setArtifactDisplayMode('code');
                          }}
                          className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg border text-[11px] flex items-center gap-1"
                          style={{ borderColor: 'var(--cds-border-line)', color: 'var(--cds-text-secondary)' }}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleCopyArtifact}
                          className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg border text-[11px] flex items-center gap-1"
                          style={{ borderColor: 'var(--cds-border-line)' }}
                        >
                          {copiedFeedback ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{en ? 'Copy' : 'Salin'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsCopyMenuOpen((v) => !v)}
                          aria-label={en ? 'Copy options' : 'Opsi salin'}
                          className="min-h-[44px] sm:min-h-[32px] min-w-[44px] sm:min-w-[32px] flex items-center justify-center rounded-lg border"
                          style={{ borderColor: 'var(--cds-border-line)', color: 'var(--cds-text-secondary)' }}
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        {isCopyMenuOpen && (
                          <div
                            role="menu"
                            className="absolute right-0 top-9 z-30 w-44 rounded-lg border p-1 text-xs"
                            style={{
                              backgroundColor: 'var(--cds-sidebar-bg)',
                              borderColor: 'var(--cds-border-line)',
                              boxShadow: 'var(--cds-shadow-popover)',
                            }}
                          >
                            <button
                              type="button"
                              role="menuitem"
                              onClick={handleDownloadArtifact}
                              className="w-full px-2.5 py-2 rounded text-left flex items-center gap-2"
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>{en ? 'Download file' : 'Unduh file'}</span>
                            </button>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => setPublishModalOpen(true)}
                          className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg text-[11px] font-semibold flex items-center gap-1"
                          style={{ backgroundColor: 'var(--cds-fill-brand)', color: 'var(--cds-text-primary)' }}
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          <span>{en ? 'Publish' : 'Terbitkan'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setOpenArtifactId(null)}
                          aria-label={en ? 'Close artifact' : 'Tutup artefak'}
                          className="min-h-[44px] sm:min-h-[32px] min-w-[44px] sm:min-w-[32px] flex items-center justify-center rounded-lg"
                          style={{ color: 'var(--cds-text-secondary)' }}
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Artifact Body */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-4">
                      {isEditingArtifact ? (
                        <div className="space-y-2.5">
                          <textarea
                            rows={10}
                            value={editedCodeDraft}
                            onChange={(e) => setEditedCodeDraft(e.target.value)}
                            aria-label={en ? 'Artifact code editor' : 'Editor kode artefak'}
                            className="w-full p-3 rounded-xl border text-xs font-mono"
                            style={{
                              backgroundColor: 'var(--cds-nested-bg)',
                              borderColor: 'var(--cds-border-line)',
                              color: 'var(--cds-text-primary)',
                              fontFamily: 'var(--cds-font-mono)',
                            }}
                          />
                          <div className="flex justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => setIsEditingArtifact(false)}
                              className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg border text-xs"
                              style={{ borderColor: 'var(--cds-border-line)' }}
                            >
                              {en ? 'Cancel' : 'Batalkan'}
                            </button>
                            <button
                              type="button"
                              onClick={handleSaveManualEdit}
                              className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg text-xs font-semibold"
                              style={{ backgroundColor: 'var(--cds-fill-brand)', color: 'var(--cds-text-primary)' }}
                            >
                              {en ? 'Save New Version' : 'Simpan Versi Baru'}
                            </button>
                          </div>
                        </div>
                      ) : artifactDisplayMode === 'code' ? (
                        <pre
                          className="p-3.5 rounded-xl border text-xs overflow-x-auto leading-relaxed"
                          style={{
                            backgroundColor: 'var(--cds-nested-bg)',
                            borderColor: 'var(--cds-border-subtle)',
                            fontFamily: 'var(--cds-font-mono)',
                          }}
                        >
                          {activeVerCode}
                        </pre>
                      ) : (
                        <div
                          className="p-4 rounded-xl border space-y-4"
                          style={{
                            backgroundColor: 'var(--cds-composer-bg)',
                            borderColor: 'var(--cds-border-line)',
                          }}
                        >
                          <div>
                            <div className="text-[11px] uppercase tracking-wider" style={{ color: 'var(--cds-clay)' }}>
                              {en ? 'Interactive Preview' : 'Pratinjau Interaktif'} · {artifactVisibilityLabel(activeArtifact.visibility)}
                            </div>
                            <h3 className="text-base font-semibold mt-0.5">{activeVerPreviewTitle}</h3>
                            <p className="text-xs mt-1" style={{ color: 'var(--cds-text-secondary)' }}>
                              {activeVerPreviewBody}
                            </p>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {activeVerMetrics.map((m) => (
                              <div
                                key={m.label}
                                className="p-2.5 rounded-lg border"
                                style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-subtle)' }}
                              >
                                <div className="text-[11px]" style={{ color: 'var(--cds-text-muted)' }}>
                                  {m.label}
                                </div>
                                <div className="text-xs font-semibold mt-0.5">{m.value}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </section>
                );
              })()}
            </div>
          )}
        </div>
      </div>

      {/* Publish Modal */}
      {publishModalOpen && activeArtifact && (
        <ReplicaModalShell
          onClose={() => setPublishModalOpen(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--cds-sidebar-bg)',
            borderColor: 'var(--cds-border-line)',
            color: 'var(--cds-text-primary)',
          }}
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">{en ? 'Publish Artifact' : 'Terbitkan Artefak'}</h3>
              <button type="button" onClick={() => setPublishModalOpen(false)} aria-label={en ? 'Close' : 'Tutup'}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <p style={{ color: 'var(--cds-text-secondary)' }}>
              {en ? (
                <>
                  On Free/Pro/Max plans, <strong>Publish</strong> creates a read-only public link for{' '}
                  <strong>{(en && activeArtifact.titleEn) || activeArtifact.title}</strong>. On Team/Enterprise plans [VERIFIED-DOCS], artifacts can be shared exclusively with organization members.
                </>
              ) : (
                <>
                  Pada paket Free/Pro/Max, <strong>Terbitkan</strong> membuat tautan publik baca-saja untuk{' '}
                  <strong>{activeArtifact.title}</strong>. Pada paket Team/Enterprise [VERIFIED-DOCS], artefak dapat dibagikan khusus ke anggota organisasi.
                </>
              )}
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setPublishModalOpen(false)}
                className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border"
                style={{ borderColor: 'var(--cds-border-line)' }}
              >
                {en ? 'Cancel' : 'Batalkan'}
              </button>
              <button
                type="button"
                onClick={handlePublishArtifact}
                className="min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg font-semibold"
                style={{ backgroundColor: 'var(--cds-fill-brand)', color: 'var(--cds-text-primary)' }}
              >
                {en ? 'Publish Public Link' : 'Terbitkan Link Publik'}
              </button>
            </div>
          </div>
        </ReplicaModalShell>
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="absolute bottom-3 right-3 z-40 px-3 py-2 rounded-lg border text-xs"
          style={{
            backgroundColor: 'var(--cds-tooltip-bg)',
            borderColor: 'var(--cds-border-strong)',
            color: 'var(--cds-text-primary)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};
