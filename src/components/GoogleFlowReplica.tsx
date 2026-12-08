import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Clapperboard,
  Coins,
  Download,
  Film,
  FolderPlus,
  Image as ImageIcon,
  Layers,
  Menu,
  Monitor,
  MoreHorizontal,
  PanelLeftClose,
  Pause,
  Play,
  Plus,
  Scissors,
  Search,
  Settings,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
  Wand2,
} from 'lucide-react';

type SidebarNav =
  | 'Semua media'
  | 'Gambar'
  | 'Video'
  | 'Karakter'
  | 'Adegan'
  | 'Upload'
  | 'Koleksi'
  | 'Alat'
  | 'Sampah';

type AspectRatio = '21:9' | '16:9' | '4:3' | '9:16' | '1:1';

interface FlowMediaItem {
  id: string;
  projectId: string;
  title: string;
  prompt: string;
  kind: 'Gambar' | 'Video' | 'Karakter' | 'Upload';
  resolution: '360p' | '1080p';
  aspectRatio: AspectRatio;
  model: string;
  durationSec: number;
  previewUrl: string;
  inTrash?: boolean;
}

interface FlowSceneClip {
  clipId: string;
  mediaId: string;
  title: string;
  aspectRatio: AspectRatio;
  originalSec: number;
  trimStart: number;
  trimEnd: number;
}

interface FlowProject {
  id: string;
  title: string;
  updatedAt: string;
  coverUrl: string;
}

const FLOW_MEDIA_URLS = {
  espresso: `${import.meta.env.BASE_URL}flow-media/espresso-studio.jpg`,
  packaging: `${import.meta.env.BASE_URL}flow-media/eco-packaging.jpg`,
  presenter: `${import.meta.env.BASE_URL}flow-media/studio-presenter.jpg`,
};

const INITIAL_PROJECTS: FlowProject[] = [
  {
    id: 'proj-01',
    title: 'Kampanye Katalog Produk Lokal',
    updatedAt: 'Diperbarui hari ini',
    coverUrl: FLOW_MEDIA_URLS.espresso,
  },
  {
    id: 'proj-02',
    title: 'Teaser Modul Belajar AI Navigator',
    updatedAt: 'Diperbarui kemarin',
    coverUrl: FLOW_MEDIA_URLS.packaging,
  },
];

const INITIAL_MEDIA: FlowMediaItem[] = [
  {
    id: 'm-1',
    projectId: 'proj-01',
    title: 'Klip Pembuka Studio Kopi',
    prompt: 'Slow dolly shot meja kayu hangat dengan cangkir espresso pagi hari',
    kind: 'Video',
    resolution: '1080p',
    aspectRatio: '16:9',
    model: 'Omni Flash',
    durationSec: 6,
    previewUrl: FLOW_MEDIA_URLS.espresso,
  },
  {
    id: 'm-2',
    projectId: 'proj-01',
    title: 'Visual Kemasan Ramah Lingkungan',
    prompt: 'Foto produk minimalis di atas batu travertine dengan cahaya alami',
    kind: 'Gambar',
    resolution: '1080p',
    aspectRatio: '16:9',
    model: 'Nano Banana 2',
    durationSec: 5,
    previewUrl: FLOW_MEDIA_URLS.packaging,
  },
  {
    id: 'm-3',
    projectId: 'proj-01',
    title: 'Karakter Pembawa Acara Studio',
    prompt: 'Referensi karakter netral dengan blazer kasual untuk konsistensi adegan',
    kind: 'Karakter',
    resolution: '360p',
    aspectRatio: '9:16',
    model: 'Character Seed',
    durationSec: 5,
    previewUrl: FLOW_MEDIA_URLS.presenter,
  },
];

const MODEL_COSTS: Record<string, number> = {
  'Omni Flash (Video · 20 kredit)': 20,
  'Veo Fast (Video · 40 kredit)': 40,
  'Imagen Studio (Gambar · 5 kredit)': 5,
};

export const GoogleFlowReplica: React.FC = () => {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [surface, setSurface] = useState<'hub' | 'workspace'>('workspace');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState<SidebarNav>('Semua media');

  const [projects, setProjects] = useState<FlowProject[]>(INITIAL_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>('proj-01');
  const [editingTitle, setEditingTitle] = useState(false);

  const [sortOrder, setSortOrder] = useState<'Terbaru' | 'Nama A-Z'>('Terbaru');
  const [hubNotice, setHubNotice] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(60);
  const [regionBlockedSim, setRegionBlockedSim] = useState(false);

  const [mediaItems, setMediaItems] = useState<FlowMediaItem[]>(INITIAL_MEDIA);
  const [sceneClips, setSceneClips] = useState<FlowSceneClip[]>([
    {
      clipId: 'sc-1',
      mediaId: 'm-1',
      title: 'Klip Pembuka Studio Kopi',
      aspectRatio: '16:9',
      originalSec: 6,
      trimStart: 0,
      trimEnd: 6,
    },
  ]);

  const [prompt, setPrompt] = useState('');
  const [attachedMaterial, setAttachedMaterial] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [selectedModel, setSelectedModel] = useState<string>('Omni Flash (Video · 20 kredit)');
  const [resolution, setResolution] = useState<'360p' | '1080p'>('1080p');
  const [flowAgentOn, setFlowAgentOn] = useState(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openMoreId, setOpenMoreId] = useState<string | null>(null);
  const [playingMediaId, setPlayingMediaId] = useState<string | null>(null);
  const [scenePreviewPlaying, setScenePreviewPlaying] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];
  const generationCost = MODEL_COSTS[selectedModel] ?? 20;

  const filteredMedia = useMemo(() => {
    return mediaItems.filter((item) => {
      if (item.projectId !== activeProjectId) return false;
      if (activeNav === 'Sampah') return Boolean(item.inTrash);
      if (item.inTrash) return false;
      if (activeNav === 'Gambar') return item.kind === 'Gambar';
      if (activeNav === 'Video') return item.kind === 'Video';
      if (activeNav === 'Karakter') return item.kind === 'Karakter';
      if (activeNav === 'Upload') return item.kind === 'Upload';
      return true;
    }).filter((item) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return item.title.toLowerCase().includes(q) || item.prompt.toLowerCase().includes(q);
    });
  }, [mediaItems, activeProjectId, activeNav, searchQuery]);

  const handleCreateProject = () => {
    const idx = projects.length + 1;
    const newId = `proj-0${idx}-${Date.now().toString(36).slice(-3)}`;
    const newProj: FlowProject = {
      id: newId,
      title: `Proyek Flow #${idx}`,
      updatedAt: 'Baru dibuat',
      coverUrl: idx % 2 === 0 ? FLOW_MEDIA_URLS.packaging : FLOW_MEDIA_URLS.espresso,
    };
    setProjects((prev) => [newProj, ...prev]);
    setActiveProjectId(newId);
    setActiveNav('Semua media');
    setSurface('workspace');
    setErrorNotice(null);
    setExportNotice(null);
  };

  const handleGenerate = () => {
    if (!prompt.trim() || isGenerating) return;
    setErrorNotice(null);
    setExportNotice(null);

    if (regionBlockedSim) {
      setErrorNotice('Layanan Google Flow belum tersedia pada simulasi wilayah ini ([VERIFIED-DOCS]).');
      return;
    }

    if (credits < generationCost) {
      setErrorNotice(
        `Kuota kredit tidak mencukupi (butuh ${generationCost} kredit, tersisa ${credits}). Gunakan simulasi isi ulang kredit di Setelan.`
      );
      return;
    }

    setIsGenerating(true);
    const snapshotPrompt = prompt.trim();
    const isImage = selectedModel.startsWith('Imagen');

    setTimeout(() => {
      setCredits((c) => Math.max(0, c - generationCost));
      const previewUrl =
        aspectRatio === '9:16'
          ? FLOW_MEDIA_URLS.presenter
          : isImage
          ? FLOW_MEDIA_URLS.packaging
          : FLOW_MEDIA_URLS.espresso;
      const newMedia: FlowMediaItem = {
        id: `m-${Date.now().toString(36)}`,
        projectId: activeProjectId,
        title: snapshotPrompt.slice(0, 34) + (snapshotPrompt.length > 34 ? '…' : ''),
        prompt: attachedMaterial ? `[Bahan: ${attachedMaterial}] ${snapshotPrompt}` : snapshotPrompt,
        kind: isImage ? 'Gambar' : 'Video',
        resolution,
        aspectRatio,
        model: selectedModel.split(' (')[0],
        durationSec: isImage ? 4 : 6,
        previewUrl,
      };
      setMediaItems((prev) => [newMedia, ...prev]);
      setPrompt('');
      setIsGenerating(false);
      if (activeNav === 'Sampah' || activeNav === 'Adegan') {
        setActiveNav('Semua media');
      }
    }, 650);
  };

  const handleAddToScene = (item: FlowMediaItem) => {
    setSceneClips((prev) => [
      ...prev,
      {
        clipId: `sc-${Date.now().toString(36)}-${prev.length}`,
        mediaId: item.id,
        title: item.title,
        aspectRatio: item.aspectRatio,
        originalSec: item.durationSec,
        trimStart: 0,
        trimEnd: item.durationSec,
      },
    ]);
    setOpenMoreId(null);
    setActiveNav('Adegan');
    setExportNotice(`"${item.title}" ditambahkan ke timeline Adegan (Scenebuilder).`);
  };

  const handleMoveClip = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= sceneClips.length) return;
    setSceneClips((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return next;
    });
  };

  const handleTrimClip = (clipId: string, deltaEnd: number) => {
    setSceneClips((prev) =>
      prev.map((c) => {
        if (c.clipId !== clipId) return c;
        const nextEnd = Math.max(c.trimStart + 2, Math.min(c.originalSec, c.trimEnd + deltaEnd));
        return { ...c, trimEnd: nextEnd };
      })
    );
  };

  const handleExportScene = () => {
    if (sceneClips.length === 0) return;
    const totalSec = sceneClips.reduce((acc, c) => acc + (c.trimEnd - c.trimStart), 0);
    setExportNotice(
      `Ekspor MP4 gabungan (${sceneClips.length} klip · ${totalSec} detik) siap diunduh: 0 kredit dipotong saat ekspor ([VERIFIED-DOCS]).`
    );
  };

  const sidebarItems: Array<{ label: SidebarNav; icon: React.ReactNode }> = [
    { label: 'Semua media', icon: <Layers className="w-4 h-4" /> },
    { label: 'Gambar', icon: <ImageIcon className="w-4 h-4" /> },
    { label: 'Video', icon: <Film className="w-4 h-4" /> },
    { label: 'Karakter', icon: <UserCheck className="w-4 h-4" /> },
    { label: 'Adegan', icon: <Clapperboard className="w-4 h-4" /> },
    { label: 'Upload', icon: <Upload className="w-4 h-4" /> },
    { label: 'Koleksi', icon: <FolderPlus className="w-4 h-4" /> },
    { label: 'Alat', icon: <Wand2 className="w-4 h-4" /> },
    { label: 'Sampah', icon: <Trash2 className="w-4 h-4" /> },
  ];

  const innerFrameClass = (ratio: AspectRatio) => {
    if (ratio === '9:16') return 'h-full aspect-[9/16] mx-auto overflow-hidden';
    if (ratio === '1:1') return 'h-full aspect-square mx-auto overflow-hidden';
    return 'w-full h-full overflow-hidden';
  };

  return (
    <div className="space-y-2">
      {/* Control strip di luar kanvas Flow */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs"
        style={{
          backgroundColor: 'var(--color-surface-raised)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
        }}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-bold">Google Flow (`flow.google.com`)</span>
          <span
            className="text-[10px] px-2 py-0.5 rounded-full border font-semibold"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            [VERIFIED-LIVE + DOCS] 2026-12-08
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSurface('hub')}
            className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer"
            style={
              surface === 'hub'
                ? {
                    backgroundColor: 'var(--color-brand-action)',
                    borderColor: 'var(--color-brand-action)',
                    color: 'var(--color-on-brand-action)',
                  }
                : {
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }
            }
          >
            Beranda Proyek
          </button>
          <button
            type="button"
            onClick={() => setSurface('workspace')}
            className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-xs font-semibold cursor-pointer"
            style={
              surface === 'workspace'
                ? {
                    backgroundColor: 'var(--color-brand-action)',
                    borderColor: 'var(--color-brand-action)',
                    color: 'var(--color-on-brand-action)',
                  }
                : {
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }
            }
          >
            Workspace `/project`
          </button>
          <button
            type="button"
            onClick={() => setViewport((v) => (v === 'desktop' ? 'mobile' : 'desktop'))}
            className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1 cursor-pointer"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            {viewport === 'desktop' ? <Monitor className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
            <span>{viewport === 'desktop' ? '1440px' : '390px'}</span>
          </button>
        </div>
      </div>

      {/* Replika Kanvas Google Flow */}
      <div
        className={`theme-flow rounded-2xl overflow-hidden border mx-auto transition-all ${
          viewport === 'mobile' ? 'max-w-[390px]' : 'w-full'
        }`}
        style={{
          backgroundColor: 'var(--flow-page-bg)',
          borderColor: 'var(--flow-border)',
          color: 'var(--flow-text-primary)',
          fontFamily: 'var(--flow-font-sans)',
        }}
      >
        {surface === 'hub' ? (
          <div className="p-4 sm:p-5 space-y-4 min-h-[480px]">
            {/* Hub Header */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b"
              style={{ borderColor: 'var(--flow-border)' }}
            >
              <div className="flex items-center gap-3 text-xs">
                <span className="font-bold text-sm">Google Flow</span>
                {viewport === 'desktop' && (
                  <>
                    <button
                      type="button"
                      onClick={() => setHubNotice('Flow Music: studio generasi audio/musik latar untuk adegan video Flow.')}
                      className="cursor-pointer"
                      style={{ color: 'var(--flow-text-muted)' }}
                    >
                      Flow Music
                    </button>
                    <button
                      type="button"
                      onClick={() => setHubNotice('Flow TV: galeri inspirasi karya kreator Google Flow.')}
                      className="cursor-pointer"
                      style={{ color: 'var(--flow-text-muted)' }}
                    >
                      Flow TV
                    </button>
                    <button
                      type="button"
                      onClick={() => setHubNotice('Bantuan produk: panduan kredit, resolusi 360p/1080p, dan Scenebuilder.')}
                      className="cursor-pointer"
                      style={{ color: 'var(--flow-text-muted)' }}
                    >
                      Bantuan produk
                    </button>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-[11px] px-2.5 py-1 rounded-full border flex items-center gap-1"
                  style={{
                    backgroundColor: 'var(--flow-tile-bg)',
                    borderColor: 'var(--flow-border)',
                    color: 'var(--flow-text-secondary)',
                  }}
                >
                  <Coins className="w-3 h-3" />
                  <span>{credits} Kredit</span>
                </span>
                <button
                  type="button"
                  onClick={handleCreateProject}
                  className="min-h-[44px] sm:min-h-[36px] px-3.5 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--flow-cta-bg)',
                    color: 'var(--flow-cta-text)',
                  }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Project baru</span>
                </button>
              </div>
            </div>

            {/* Promo Banner */}
            <div
              className="p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs"
              style={{
                backgroundColor: 'var(--flow-tile-bg)',
                borderColor: 'var(--flow-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--flow-blue)' }} />
                <div>
                  <span className="font-bold block">Introducing Gemini Omni 1.2 Flash</span>
                  <span className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                    Membutuhkan akun Google + kuota kredit (wilayah didukung [VERIFIED-DOCS]).
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSurface('workspace')}
                className="min-h-[44px] sm:min-h-[32px] px-3 rounded-full text-[11px] font-bold cursor-pointer"
                style={{
                  backgroundColor: 'var(--flow-blue)',
                  color: 'var(--flow-text-primary)',
                }}
              >
                Try it now!
              </button>
            </div>

            {hubNotice && (
              <div
                className="p-2.5 rounded-xl border text-xs"
                style={{
                  backgroundColor: 'var(--flow-tile-bg)',
                  borderColor: 'var(--flow-blue)',
                  color: 'var(--flow-text-primary)',
                }}
              >
                {hubNotice}
              </div>
            )}

            {/* Urutkan project + grid */}
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold" style={{ color: 'var(--flow-text-secondary)' }}>
                Daftar Proyek ({projects.length})
              </span>
              <button
                type="button"
                onClick={() =>
                  setSortOrder((s) => (s === 'Terbaru' ? 'Nama A-Z' : 'Terbaru'))
                }
                className="text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer"
                style={{
                  backgroundColor: 'var(--flow-tile-bg)',
                  borderColor: 'var(--flow-border)',
                  color: 'var(--flow-text-secondary)',
                }}
              >
                Urutkan project: {sortOrder}
              </button>
            </div>

            <div className={`grid gap-3 ${viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {(sortOrder === 'Nama A-Z'
                ? [...projects].sort((a, b) => a.title.localeCompare(b.title))
                : projects
              ).map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border overflow-hidden flex flex-col"
                  style={{
                    backgroundColor: 'var(--flow-tile-bg)',
                    borderColor: 'var(--flow-border)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveProjectId(proj.id);
                      setSurface('workspace');
                    }}
                    className="aspect-video w-full relative overflow-hidden border-b cursor-pointer group"
                    style={{
                      backgroundColor: 'var(--flow-empty-tile)',
                      borderColor: 'var(--flow-border)',
                      color: 'var(--flow-text-primary)',
                    }}
                  >
                    <img
                      src={proj.coverUrl}
                      alt={proj.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span
                      className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full border text-[10px] font-semibold inline-flex items-center gap-1"
                      style={{
                        backgroundColor: 'var(--flow-overlay-pill)',
                        borderColor: 'var(--flow-border)',
                      }}
                    >
                      <Film className="w-3 h-3" />
                      <span>Buka Ruang Kerja</span>
                    </span>
                  </button>
                  <div className="p-3 flex items-center justify-between gap-2 text-xs">
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveProjectId(proj.id);
                          setSurface('workspace');
                        }}
                        className="font-bold text-left block cursor-pointer"
                        style={{ color: 'var(--flow-text-primary)' }}
                      >
                        {proj.title}
                      </button>
                      <span className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                        {proj.updatedAt}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label={`Hapus project ${proj.title}`}
                        onClick={() =>
                          setProjects((prev) => (prev.length > 1 ? prev.filter((p) => p.id !== proj.id) : prev))
                        }
                        className="p-1.5 rounded-lg border cursor-pointer"
                        style={{
                          borderColor: 'var(--flow-border)',
                          color: 'var(--flow-text-muted)',
                        }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col min-h-[540px]">
            {/* Workspace Top Bar */}
            <div
              className="px-3.5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
              style={{ borderColor: 'var(--flow-border)' }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setSidebarOpen((o) => !o)}
                  aria-label={sidebarOpen ? 'Ciutkan Navigasi project' : 'Buka Navigasi project'}
                  className="p-1.5 rounded-lg border cursor-pointer"
                  style={{
                    backgroundColor: 'var(--flow-tile-bg)',
                    borderColor: 'var(--flow-border)',
                    color: 'var(--flow-text-secondary)',
                  }}
                >
                  {sidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setSurface('hub')}
                  className="px-2.5 py-1 rounded-full border text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--flow-tile-bg)',
                    borderColor: 'var(--flow-border)',
                    color: 'var(--flow-text-secondary)',
                  }}
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>Beranda</span>
                </button>
                {editingTitle ? (
                  <input
                    aria-label="Edit judul project"
                    type="text"
                    value={activeProject.title}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((p) => (p.id === activeProject.id ? { ...p, title: e.target.value } : p))
                      )
                    }
                    onBlur={() => setEditingTitle(false)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setEditingTitle(false);
                    }}
                    className="px-2 py-1 rounded border text-xs font-bold"
                    style={{
                      backgroundColor: 'var(--flow-tile-bg)',
                      borderColor: 'var(--flow-blue)',
                      color: 'var(--flow-text-primary)',
                    }}
                    autoFocus
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingTitle(true)}
                    title="Edit judul project"
                    className="font-bold truncate max-w-[180px] sm:max-w-[260px] cursor-pointer text-left"
                    style={{ color: 'var(--flow-text-primary)' }}
                  >
                    {activeProject.title}
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {viewport === 'desktop' && (
                  <div
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border"
                    style={{
                      backgroundColor: 'var(--flow-tile-bg)',
                      borderColor: 'var(--flow-border)',
                    }}
                  >
                    <Search className="w-3.5 h-3.5" style={{ color: 'var(--flow-text-muted)' }} />
                    <input
                      aria-label="Telusuri media proyek"
                      type="text"
                      placeholder="Telusuri"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent text-[11px] w-24"
                      style={{ color: 'var(--flow-text-primary)' }}
                    />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setCredits((c) => (c === 0 ? 100 : 0))}
                  title="Simulasikan kredit habis atau isi ulang"
                  className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-full border text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--flow-tile-bg)',
                    borderColor: credits === 0 ? 'var(--flow-danger)' : 'var(--flow-border)',
                    color: credits === 0 ? 'var(--flow-danger)' : 'var(--flow-text-secondary)',
                  }}
                >
                  <Coins className="w-3 h-3" />
                  <span>{credits} kredit</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRegionBlockedSim((r) => !r)}
                  className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-full border text-[11px] cursor-pointer"
                  style={{
                    backgroundColor: 'var(--flow-tile-bg)',
                    borderColor: regionBlockedSim ? 'var(--flow-danger)' : 'var(--flow-border)',
                    color: regionBlockedSim ? 'var(--flow-danger)' : 'var(--flow-text-muted)',
                  }}
                >
                  <Settings className="w-3 h-3 inline mr-1" />
                  {regionBlockedSim ? 'Wilayah Terbatas' : 'Setelan'}
                </button>
              </div>
            </div>

            {/* Body: Sidebar + Grid/Scenebuilder */}
            <div className="flex-1 flex flex-col sm:flex-row min-h-0">
              {sidebarOpen && (
                <nav
                  aria-label="Navigasi project"
                  className={`border-b sm:border-b-0 sm:border-r p-2.5 flex sm:flex-col gap-1 overflow-x-auto ${
                    viewport === 'mobile' ? 'w-full' : 'sm:w-[212px] shrink-0'
                  }`}
                  style={{ borderColor: 'var(--flow-border)' }}
                >
                  {sidebarItems.map((item) => {
                    const active = activeNav === item.label;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveNav(item.label)}
                        className="min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 whitespace-nowrap cursor-pointer text-left"
                        style={
                          active
                            ? {
                                backgroundColor: 'var(--flow-empty-tile)',
                                color: 'var(--flow-text-primary)',
                              }
                            : {
                                backgroundColor: 'transparent',
                                color: 'var(--flow-text-secondary)',
                              }
                        }
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              )}

              {/* Center Work Area */}
              <div className="flex-1 p-4 flex flex-col justify-between gap-4 min-w-0">
                <div className="space-y-3">
                  {errorNotice && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl border text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--flow-tile-bg)',
                        borderColor: 'var(--flow-danger)',
                        color: 'var(--flow-danger)',
                      }}
                    >
                      {errorNotice}
                    </div>
                  )}

                  {exportNotice && (
                    <div
                      className="p-3 rounded-xl border text-xs font-medium"
                      style={{
                        backgroundColor: 'var(--flow-tile-bg)',
                        borderColor: 'var(--flow-success)',
                        color: 'var(--flow-success)',
                      }}
                    >
                      {exportNotice}
                    </div>
                  )}

                  {activeNav === 'Adegan' ? (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold">Adegan (Scenebuilder)</h4>
                          <p className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                            Susun urutan klip, pangkas durasi (trim), pratinjau, lalu ekspor MP4 tanpa kredit tambahan.
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setScenePreviewPlaying((p) => !p)}
                            disabled={sceneClips.length === 0}
                            className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full border text-xs font-semibold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                            style={{
                              backgroundColor: 'var(--flow-tile-bg)',
                              borderColor: 'var(--flow-border)',
                              color: 'var(--flow-text-primary)',
                            }}
                          >
                            <Play className="w-3.5 h-3.5" />
                            <span>{scenePreviewPlaying ? 'Jeda Pratinjau' : 'Putar Rangkaian'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleExportScene}
                            disabled={sceneClips.length === 0}
                            className="min-h-[44px] sm:min-h-[34px] px-3.5 rounded-full text-xs font-bold flex items-center gap-1 cursor-pointer disabled:opacity-50"
                            style={{
                              backgroundColor: 'var(--flow-cta-bg)',
                              color: 'var(--flow-cta-text)',
                            }}
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Ekspor MP4</span>
                          </button>
                        </div>
                      </div>

                      {scenePreviewPlaying && sceneClips.length > 0 && (
                        <div
                          className="p-4 rounded-xl border text-xs flex items-center justify-between"
                          style={{
                            backgroundColor: 'var(--flow-empty-tile)',
                            borderColor: 'var(--flow-blue)',
                          }}
                        >
                          <span>
                            Memutar berurutan: {sceneClips.map((c) => `${c.title} (${c.trimEnd - c.trimStart}d)`).join(' -> ')}
                          </span>
                        </div>
                      )}

                      {sceneClips.length === 0 ? (
                        <div
                          className="p-6 rounded-xl border text-center text-xs"
                          style={{
                            backgroundColor: 'var(--flow-tile-bg)',
                            borderColor: 'var(--flow-border)',
                            color: 'var(--flow-text-muted)',
                          }}
                        >
                          Timeline Adegan kosong. Pilih &quot;More -&gt; Add to Scene&quot; dari kartu media untuk menyusun video.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {sceneClips.map((clip, idx) => (
                            <div
                              key={clip.clipId}
                              className="p-3 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs"
                              style={{
                                backgroundColor: 'var(--flow-tile-bg)',
                                borderColor: 'var(--flow-border)',
                              }}
                            >
                              <div>
                                <span className="font-bold block">
                                  #{idx + 1} · {clip.title}
                                </span>
                                <span className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                                  Durasi aktif: {clip.trimStart}d – {clip.trimEnd}d (dari {clip.originalSec}d) · {clip.aspectRatio}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-1">
                                <button
                                  type="button"
                                  aria-label={`Pangkas -1 detik ${clip.title}`}
                                  onClick={() => handleTrimClip(clip.clipId, -1)}
                                  className="px-2 py-1 rounded-lg border text-[11px] flex items-center gap-1 cursor-pointer"
                                  style={{
                                    borderColor: 'var(--flow-border)',
                                    color: 'var(--flow-text-secondary)',
                                  }}
                                >
                                  <Scissors className="w-3 h-3" />
                                  <span>Trim -1d</span>
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Pindah ke atas ${clip.title}`}
                                  onClick={() => handleMoveClip(idx, -1)}
                                  disabled={idx === 0}
                                  className="p-1.5 rounded-lg border cursor-pointer disabled:opacity-40"
                                  style={{ borderColor: 'var(--flow-border)' }}
                                >
                                  <ArrowUp className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Pindah ke bawah ${clip.title}`}
                                  onClick={() => handleMoveClip(idx, 1)}
                                  disabled={idx === sceneClips.length - 1}
                                  className="p-1.5 rounded-lg border cursor-pointer disabled:opacity-40"
                                  style={{ borderColor: 'var(--flow-border)' }}
                                >
                                  <ArrowDown className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold">{activeNav}</span>
                        <span className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                          {filteredMedia.length} item
                        </span>
                      </div>

                      {isGenerating && (
                        <div
                          className="p-4 rounded-xl border text-xs flex items-center justify-between"
                          style={{
                            backgroundColor: 'var(--flow-tile-bg)',
                            borderColor: 'var(--flow-blue)',
                          }}
                        >
                          <span>Membuat media baru dengan {selectedModel.split(' (')[0]} ({aspectRatio})...</span>
                          <span style={{ color: 'var(--flow-blue)' }}>Loading</span>
                        </div>
                      )}

                      {filteredMedia.length === 0 ? (
                        <div
                          className="p-8 rounded-xl border text-center text-xs space-y-2"
                          style={{
                            backgroundColor: 'var(--flow-empty-tile)',
                            borderColor: 'var(--flow-border)',
                            color: 'var(--flow-text-muted)',
                          }}
                        >
                          <p>Belum ada media pada kategori {activeNav}.</p>
                          <p className="text-[11px]">
                            Ketik prompt di bawah lalu klik &quot;Mulai pembuatan&quot; untuk membuat aset pertama.
                          </p>
                        </div>
                      ) : (
                        <div className={`grid gap-3 ${viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'}`}>
                          {filteredMedia.map((item) => (
                            <div
                              key={item.id}
                              className="rounded-xl border overflow-hidden relative"
                              style={{
                                backgroundColor: 'var(--flow-tile-bg)',
                                borderColor: 'var(--flow-border)',
                              }}
                            >
                              <div
                                className="aspect-video w-full relative overflow-hidden border-b"
                                style={{
                                  backgroundColor: 'var(--flow-empty-tile)',
                                  borderColor: 'var(--flow-border)',
                                }}
                              >
                                <div className={innerFrameClass(item.aspectRatio)}>
                                  <img
                                    src={item.previewUrl}
                                    alt={item.title}
                                    loading="lazy"
                                    className={`w-full h-full object-cover ${
                                      playingMediaId === item.id ? 'flow-dolly-playing' : ''
                                    }`}
                                  />
                                </div>

                                <div className="absolute inset-x-2.5 top-2.5 flex items-center justify-between gap-2 text-[10px]">
                                  <span
                                    className="px-2 py-0.5 rounded-full border font-semibold shrink-0"
                                    style={{
                                      backgroundColor: 'var(--flow-overlay-pill)',
                                      borderColor: 'var(--flow-border)',
                                      color: 'var(--flow-text-primary)',
                                    }}
                                  >
                                    {item.resolution}
                                  </span>
                                  <span
                                    className="px-2 py-0.5 rounded-full border font-medium truncate"
                                    style={{
                                      backgroundColor: 'var(--flow-overlay-pill)',
                                      borderColor: 'var(--flow-border)',
                                      color: 'var(--flow-text-primary)',
                                    }}
                                  >
                                    {item.aspectRatio} · {item.kind}
                                  </span>
                                </div>

                                {item.kind === 'Video' && (
                                  <button
                                    type="button"
                                    aria-label={
                                      playingMediaId === item.id
                                        ? `Jeda pratinjau ${item.title}`
                                        : `Putar pratinjau ${item.title}`
                                    }
                                    onClick={() =>
                                      setPlayingMediaId((curr) => (curr === item.id ? null : item.id))
                                    }
                                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] px-3 rounded-full border flex items-center justify-center gap-1.5 text-[11px] font-semibold cursor-pointer shadow-md"
                                    style={{
                                      backgroundColor: 'var(--flow-overlay-pill)',
                                      borderColor: 'var(--flow-border)',
                                      color: 'var(--flow-text-primary)',
                                    }}
                                  >
                                    {playingMediaId === item.id ? (
                                      <>
                                        <Pause className="w-3.5 h-3.5" />
                                        <span>Jeda ({item.durationSec}d)</span>
                                      </>
                                    ) : (
                                      <>
                                        <Play className="w-3.5 h-3.5" />
                                        <span>Putar ({item.durationSec}d)</span>
                                      </>
                                    )}
                                  </button>
                                )}

                                <div className="flow-card-scrim absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-6">
                                  <p
                                    className="text-[11px] font-medium line-clamp-2"
                                    style={{ color: 'var(--flow-text-primary)' }}
                                  >
                                    {item.prompt}
                                  </p>
                                </div>
                              </div>

                              <div className="p-2.5 flex items-center justify-between gap-2 text-xs">
                                <span className="font-semibold truncate">{item.title}</span>
                                <div className="relative">
                                  <button
                                    type="button"
                                    aria-label={`More opsi untuk ${item.title}`}
                                    onClick={() => setOpenMoreId((id) => (id === item.id ? null : item.id))}
                                    className="p-1.5 rounded-lg border cursor-pointer"
                                    style={{
                                      borderColor: 'var(--flow-border)',
                                      color: 'var(--flow-text-secondary)',
                                    }}
                                  >
                                    <MoreHorizontal className="w-3.5 h-3.5" />
                                  </button>
                                  {openMoreId === item.id && (
                                    <div
                                      className="absolute right-0 bottom-8 z-10 w-44 rounded-xl border p-1.5 shadow-lg space-y-1 text-[11px]"
                                      style={{
                                        backgroundColor: 'var(--flow-page-bg)',
                                        borderColor: 'var(--flow-border)',
                                      }}
                                    >
                                      <button
                                        type="button"
                                        onClick={() => handleAddToScene(item)}
                                        className="w-full text-left px-2.5 py-1.5 rounded-lg cursor-pointer font-semibold"
                                        style={{ color: 'var(--flow-text-primary)' }}
                                      >
                                        Add to Scene (Adegan)
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setMediaItems((prev) =>
                                            prev.map((m) => (m.id === item.id ? { ...m, inTrash: !m.inTrash } : m))
                                          );
                                          setOpenMoreId(null);
                                        }}
                                        className="w-full text-left px-2.5 py-1.5 rounded-lg cursor-pointer"
                                        style={{ color: 'var(--flow-danger)' }}
                                      >
                                        {item.inTrash ? 'Pulihkan dari Sampah' : 'Pindahkan ke Sampah'}
                                      </button>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Bottom Prompt Bar */}
                <div
                  className="rounded-2xl border p-3 space-y-2.5 relative"
                  style={{
                    backgroundColor: 'var(--flow-tile-bg)',
                    borderColor: 'var(--flow-border)',
                  }}
                >
                  {settingsOpen && (
                    <div
                      className="p-3 rounded-xl border grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]"
                      style={{
                        backgroundColor: 'var(--flow-page-bg)',
                        borderColor: 'var(--flow-border)',
                      }}
                    >
                      <div>
                        <label className="block font-bold mb-1" style={{ color: 'var(--flow-text-secondary)' }}>
                          Rasio Aspek
                        </label>
                        <select
                          aria-label="Pilih rasio aspek"
                          value={aspectRatio}
                          onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                          className="w-full rounded-lg border px-2 py-1"
                          style={{
                            backgroundColor: 'var(--flow-tile-bg)',
                            borderColor: 'var(--flow-border)',
                            color: 'var(--flow-text-primary)',
                          }}
                        >
                          <option value="21:9">21:9</option>
                          <option value="16:9">16:9</option>
                          <option value="4:3">4:3</option>
                          <option value="9:16">9:16</option>
                          <option value="1:1">1:1</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold mb-1" style={{ color: 'var(--flow-text-secondary)' }}>
                          Model &amp; Biaya Kredit
                        </label>
                        <select
                          aria-label="Pilih model Flow"
                          value={selectedModel}
                          onChange={(e) => setSelectedModel(e.target.value)}
                          className="w-full rounded-lg border px-2 py-1"
                          style={{
                            backgroundColor: 'var(--flow-tile-bg)',
                            borderColor: 'var(--flow-border)',
                            color: 'var(--flow-text-primary)',
                          }}
                        >
                          {Object.keys(MODEL_COSTS).map((m) => (
                            <option key={m} value={m}>
                              {m}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold mb-1" style={{ color: 'var(--flow-text-secondary)' }}>
                          Resolusi
                        </label>
                        <select
                          aria-label="Pilih resolusi"
                          value={resolution}
                          onChange={(e) => setResolution(e.target.value as '360p' | '1080p')}
                          className="w-full rounded-lg border px-2 py-1"
                          style={{
                            backgroundColor: 'var(--flow-tile-bg)',
                            borderColor: 'var(--flow-border)',
                            color: 'var(--flow-text-primary)',
                          }}
                        >
                          <option value="360p">360p</option>
                          <option value="1080p">1080p</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {attachedMaterial && (
                    <div className="flex items-center justify-between text-[11px] px-2.5 py-1 rounded-lg border" style={{ borderColor: 'var(--flow-border)' }}>
                      <span>Bahan terlampir: {attachedMaterial}</span>
                      <button
                        type="button"
                        onClick={() => setAttachedMaterial(null)}
                        className="cursor-pointer"
                        style={{ color: 'var(--flow-danger)' }}
                      >
                        Hapus
                      </button>
                    </div>
                  )}

                  <textarea
                    aria-label="Apa yang ingin Anda buat?"
                    rows={2}
                    placeholder="Apa yang ingin Anda buat?"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full bg-transparent resize-none text-xs"
                    style={{ color: 'var(--flow-text-primary)' }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setAttachedMaterial((m) => (m ? null : 'Referensi Karakter Studio'))
                        }
                        className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-full border cursor-pointer"
                        style={{
                          backgroundColor: 'var(--flow-page-bg)',
                          borderColor: 'var(--flow-border)',
                          color: 'var(--flow-text-secondary)',
                        }}
                      >
                        + Tambahkan bahan ke kotak perintah
                      </button>
                      <button
                        type="button"
                        onClick={() => setSettingsOpen((s) => !s)}
                        className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-full border cursor-pointer"
                        style={{
                          backgroundColor: 'var(--flow-page-bg)',
                          borderColor: settingsOpen ? 'var(--flow-blue)' : 'var(--flow-border)',
                          color: 'var(--flow-text-secondary)',
                        }}
                      >
                        Pemicu setelan ({aspectRatio} · {resolution})
                      </button>
                      <button
                        type="button"
                        onClick={() => setFlowAgentOn((a) => !a)}
                        className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-full border cursor-pointer"
                        style={{
                          backgroundColor: 'var(--flow-page-bg)',
                          borderColor: flowAgentOn ? 'var(--flow-blue)' : 'var(--flow-border)',
                          color: flowAgentOn ? 'var(--flow-text-primary)' : 'var(--flow-text-muted)',
                        }}
                      >
                        Agen Flow: {flowAgentOn ? 'Aktif' : 'Nonaktif'}
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={!prompt.trim() || isGenerating}
                      onClick={handleGenerate}
                      className="min-h-[44px] sm:min-h-[36px] px-4 rounded-full text-xs font-bold cursor-pointer disabled:opacity-40"
                      style={{
                        backgroundColor: 'var(--flow-cta-bg)',
                        color: 'var(--flow-cta-text)',
                      }}
                    >
                      Mulai pembuatan ({generationCost} kredit)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
