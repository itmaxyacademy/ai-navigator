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
import { useContentLocale } from '../i18n/contentRegistry';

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
  titleEn?: string;
  prompt: string;
  promptEn?: string;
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
  titleEn?: string;
  aspectRatio: AspectRatio;
  originalSec: number;
  trimStart: number;
  trimEnd: number;
}

interface FlowProject {
  id: string;
  title: string;
  titleEn?: string;
  updatedAt: string;
  updatedAtEn?: string;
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
    titleEn: 'Local Product Catalog Campaign',
    updatedAt: 'Diperbarui hari ini',
    updatedAtEn: 'Updated today',
    coverUrl: FLOW_MEDIA_URLS.espresso,
  },
  {
    id: 'proj-02',
    title: 'Teaser Modul Belajar AI Navigator',
    titleEn: 'AI Navigator Learning Module Teaser',
    updatedAt: 'Diperbarui kemarin',
    updatedAtEn: 'Updated yesterday',
    coverUrl: FLOW_MEDIA_URLS.packaging,
  },
];

const INITIAL_MEDIA: FlowMediaItem[] = [
  {
    id: 'm-1',
    projectId: 'proj-01',
    title: 'Klip Pembuka Studio Kopi',
    titleEn: 'Coffee Studio Opening Clip',
    prompt: 'Slow dolly shot meja kayu hangat dengan cangkir espresso pagi hari',
    promptEn: 'Slow dolly shot of a warm wooden table with a morning espresso cup',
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
    titleEn: 'Eco-Friendly Packaging Visual',
    prompt: 'Foto produk minimalis di atas batu travertine dengan cahaya alami',
    promptEn: 'Minimalist product photo on travertine stone with natural lighting',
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
    titleEn: 'Studio Host Character',
    prompt: 'Referensi karakter netral dengan blazer kasual untuk konsistensi adegan',
    promptEn: 'Neutral character reference in a casual blazer for scene consistency',
    kind: 'Karakter',
    resolution: '360p',
    aspectRatio: '9:16',
    model: 'Character Seed',
    durationSec: 5,
    previewUrl: FLOW_MEDIA_URLS.presenter,
  },
];

type FlowModelKey = 'omni-flash' | 'veo-fast' | 'imagen-studio';

const FLOW_MODELS: Record<FlowModelKey, { cost: number; labelId: string; labelEn: string; shortName: string; isImage: boolean }> = {
  'omni-flash': {
    cost: 20,
    labelId: 'Omni Flash (Video · 20 kredit)',
    labelEn: 'Omni Flash (Video · 20 credits)',
    shortName: 'Omni Flash',
    isImage: false,
  },
  'veo-fast': {
    cost: 40,
    labelId: 'Veo Fast (Video · 40 kredit)',
    labelEn: 'Veo Fast (Video · 40 credits)',
    shortName: 'Veo Fast',
    isImage: false,
  },
  'imagen-studio': {
    cost: 5,
    labelId: 'Imagen Studio (Gambar · 5 kredit)',
    labelEn: 'Imagen Studio (Image · 5 credits)',
    shortName: 'Imagen Studio',
    isImage: true,
  },
};

export const GoogleFlowReplica: React.FC = () => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [surface, setSurface] = useState<'hub' | 'workspace'>('workspace');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState<SidebarNav>('Semua media');

  const [projects, setProjects] = useState<FlowProject[]>(INITIAL_PROJECTS);
  const [activeProjectId, setActiveProjectId] = useState<string>('proj-01');
  const [editingTitle, setEditingTitle] = useState(false);

  const [sortOrder, setSortOrder] = useState<'Terbaru' | 'Nama A-Z'>('Terbaru');
  const [hubNotice, setHubNotice] = useState<{ idText: string; enText: string } | null>(null);
  const [credits, setCredits] = useState<number>(60);
  const [regionBlockedSim, setRegionBlockedSim] = useState(false);

  const [mediaItems, setMediaItems] = useState<FlowMediaItem[]>(INITIAL_MEDIA);
  const [sceneClips, setSceneClips] = useState<FlowSceneClip[]>([
    {
      clipId: 'sc-1',
      mediaId: 'm-1',
      title: 'Klip Pembuka Studio Kopi',
      titleEn: 'Coffee Studio Opening Clip',
      aspectRatio: '16:9',
      originalSec: 6,
      trimStart: 0,
      trimEnd: 6,
    },
  ]);

  const [prompt, setPrompt] = useState('');
  const [attachedMaterial, setAttachedMaterial] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [selectedModel, setSelectedModel] = useState<FlowModelKey>('omni-flash');
  const [resolution, setResolution] = useState<'360p' | '1080p'>('1080p');
  const [flowAgentOn, setFlowAgentOn] = useState(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openMoreId, setOpenMoreId] = useState<string | null>(null);
  const [playingMediaId, setPlayingMediaId] = useState<string | null>(null);
  const [scenePreviewPlaying, setScenePreviewPlaying] = useState(false);
  const [exportNotice, setExportNotice] = useState<{ idText: string; enText: string } | null>(null);
  const [errorNotice, setErrorNotice] = useState<{ idText: string; enText: string } | null>(null);

  const activeProject = projects.find((p) => p.id === activeProjectId) || projects[0];
  const activeProjectTitle = (en && activeProject.titleEn) || activeProject.title;
  const activeModelMeta = FLOW_MODELS[selectedModel];
  const generationCost = activeModelMeta.cost;
  const attachedMaterialLabel = en ? 'Studio Character Reference' : 'Referensi Karakter Studio';

  const navLabel = (nav: SidebarNav) => {
    if (!en) return nav;
    const map: Record<SidebarNav, string> = {
      'Semua media': 'All media',
      Gambar: 'Images',
      Video: 'Videos',
      Karakter: 'Characters',
      Adegan: 'Scenes',
      Upload: 'Uploads',
      Koleksi: 'Collections',
      Alat: 'Tools',
      Sampah: 'Trash',
    };
    return map[nav];
  };

  const kindLabel = (kind: FlowMediaItem['kind']) => {
    if (!en) return kind;
    if (kind === 'Gambar') return 'Image';
    if (kind === 'Karakter') return 'Character';
    return kind;
  };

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
      const itemTitle = (en && item.titleEn) || item.title;
      const itemPrompt = (en && item.promptEn) || item.prompt;
      return itemTitle.toLowerCase().includes(q) || itemPrompt.toLowerCase().includes(q);
    });
  }, [mediaItems, activeProjectId, activeNav, searchQuery, en]);

  const handleCreateProject = () => {
    const idx = projects.length + 1;
    const newId = `proj-0${idx}-${Date.now().toString(36).slice(-3)}`;
    const newProj: FlowProject = {
      id: newId,
      title: `Proyek Flow #${idx}`,
      titleEn: `Flow Project #${idx}`,
      updatedAt: 'Baru dibuat',
      updatedAtEn: 'Just created',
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
      setErrorNotice({
        idText: 'Layanan Google Flow belum tersedia pada simulasi wilayah ini ([VERIFIED-DOCS]).',
        enText: 'Google Flow service is not yet available in this simulated region ([VERIFIED-DOCS]).',
      });
      return;
    }

    if (credits < generationCost) {
      setErrorNotice({
        idText: `Kuota kredit tidak mencukupi (butuh ${generationCost} kredit, tersisa ${credits}). Gunakan simulasi isi ulang kredit di Setelan.`,
        enText: `Insufficient credit quota (needs ${generationCost} credits, ${credits} remaining). Use the credit top-up simulation in Settings.`,
      });
      return;
    }

    setIsGenerating(true);
    const snapshotPrompt = prompt.trim();
    const isImage = activeModelMeta.isImage;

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
        prompt: attachedMaterial ? `[Bahan: Referensi Karakter Studio] ${snapshotPrompt}` : snapshotPrompt,
        promptEn: attachedMaterial ? `[Ingredients: Studio Character Reference] ${snapshotPrompt}` : snapshotPrompt,
        kind: isImage ? 'Gambar' : 'Video',
        resolution,
        aspectRatio,
        model: activeModelMeta.shortName,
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
        titleEn: item.titleEn,
        aspectRatio: item.aspectRatio,
        originalSec: item.durationSec,
        trimStart: 0,
        trimEnd: item.durationSec,
      },
    ]);
    setOpenMoreId(null);
    setActiveNav('Adegan');
    setExportNotice({
      idText: `"${item.title}" ditambahkan ke timeline Adegan (Scenebuilder).`,
      enText: `"${(en && item.titleEn) || item.title}" added to the Scenes timeline (Scenebuilder).`,
    });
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
    setExportNotice({
      idText: `Ekspor MP4 gabungan (${sceneClips.length} klip · ${totalSec} detik) siap diunduh: 0 kredit dipotong saat ekspor ([VERIFIED-DOCS]).`,
      enText: `Combined MP4 export (${sceneClips.length} clips · ${totalSec}s) ready to download: 0 credits deducted on export ([VERIFIED-DOCS]).`,
    });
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
            <span>{en ? 'Projects Home' : 'Beranda Proyek'}</span>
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
                      onClick={() =>
                        setHubNotice({
                          idText: 'Flow Music: studio generasi audio/musik latar untuk adegan video Flow.',
                          enText: 'Flow Music: audio/background music generation studio for Flow video scenes.',
                        })
                      }
                      className="cursor-pointer"
                      style={{ color: 'var(--flow-text-muted)' }}
                    >
                      Flow Music
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHubNotice({
                          idText: 'Flow TV: galeri inspirasi karya kreator Google Flow.',
                          enText: 'Flow TV: inspiration gallery of Google Flow creator works.',
                        })
                      }
                      className="cursor-pointer"
                      style={{ color: 'var(--flow-text-muted)' }}
                    >
                      Flow TV
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHubNotice({
                          idText: 'Bantuan produk: panduan kredit, resolusi 360p/1080p, dan Scenebuilder.',
                          enText: 'Product Help: guide to credits, 360p/1080p resolution, and Scenebuilder.',
                        })
                      }
                      className="cursor-pointer"
                      style={{ color: 'var(--flow-text-muted)' }}
                    >
                      {en ? 'Product Help' : 'Bantuan produk'}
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
                  <span>{credits} {en ? 'Credits' : 'Kredit'}</span>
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
                  <span>{en ? 'New project' : 'Project baru'}</span>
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
                    {en
                      ? 'Requires a Google account + credit quota (supported regions [VERIFIED-DOCS]).'
                      : 'Membutuhkan akun Google + kuota kredit (wilayah didukung [VERIFIED-DOCS]).'}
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
                {en ? hubNotice.enText : hubNotice.idText}
              </div>
            )}

            {/* Urutkan project + grid */}
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold" style={{ color: 'var(--flow-text-secondary)' }}>
                {en ? 'Projects List' : 'Daftar Proyek'} ({projects.length})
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
                {en
                  ? `Sort projects: ${sortOrder === 'Terbaru' ? 'Newest' : 'Name A-Z'}`
                  : `Urutkan project: ${sortOrder}`}
              </button>
            </div>

            <div className={`grid gap-3 ${viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {(sortOrder === 'Nama A-Z'
                ? [...projects].sort((a, b) =>
                    ((en && a.titleEn) || a.title).localeCompare((en && b.titleEn) || b.title)
                  )
                : projects
              ).map((proj) => {
                const pTitle = (en && proj.titleEn) || proj.title;
                const pUpdated = (en && proj.updatedAtEn) || proj.updatedAt;
                return (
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
                        alt={pTitle}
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
                        <span>{en ? 'Open Workspace' : 'Buka Ruang Kerja'}</span>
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
                          {pTitle}
                        </button>
                        <span className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                          {pUpdated}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          aria-label={en ? `Delete project ${pTitle}` : `Hapus project ${pTitle}`}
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
                );
              })}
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
                  aria-label={
                    en
                      ? (sidebarOpen ? 'Collapse project navigation' : 'Open project navigation')
                      : (sidebarOpen ? 'Ciutkan Navigasi project' : 'Buka Navigasi project')
                  }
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
                  <span>{en ? 'Home' : 'Beranda'}</span>
                </button>
                {editingTitle ? (
                  <input
                    aria-label={en ? 'Edit project title' : 'Edit judul project'}
                    type="text"
                    value={activeProjectTitle}
                    onChange={(e) =>
                      setProjects((prev) =>
                        prev.map((p) => (p.id === activeProject.id ? { ...p, title: e.target.value, titleEn: undefined } : p))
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
                    title={en ? 'Edit project title' : 'Edit judul project'}
                    className="font-bold truncate max-w-[180px] sm:max-w-[260px] cursor-pointer text-left"
                    style={{ color: 'var(--flow-text-primary)' }}
                  >
                    {activeProjectTitle}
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
                      aria-label={en ? 'Search project media' : 'Telusuri media proyek'}
                      type="text"
                      placeholder={en ? 'Search' : 'Telusuri'}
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
                  title={en ? 'Simulate out of credits or top up' : 'Simulasikan kredit habis atau isi ulang'}
                  className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-full border text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--flow-tile-bg)',
                    borderColor: credits === 0 ? 'var(--flow-danger)' : 'var(--flow-border)',
                    color: credits === 0 ? 'var(--flow-danger)' : 'var(--flow-text-secondary)',
                  }}
                >
                  <Coins className="w-3 h-3" />
                  <span>{credits} {en ? 'credits' : 'kredit'}</span>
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
                  {regionBlockedSim
                    ? (en ? 'Region Restricted' : 'Wilayah Terbatas')
                    : (en ? 'Settings' : 'Setelan')}
                </button>
              </div>
            </div>

            {/* Body: Sidebar + Grid/Scenebuilder */}
            <div className="flex-1 flex flex-col sm:flex-row min-h-0">
              {sidebarOpen && (
                <nav
                  aria-label={en ? 'Project navigation' : 'Navigasi project'}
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
                        <span>{navLabel(item.label)}</span>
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
                      {en ? errorNotice.enText : errorNotice.idText}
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
                      {en ? exportNotice.enText : exportNotice.idText}
                    </div>
                  )}

                  {activeNav === 'Adegan' ? (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold">{en ? 'Scenes (Scenebuilder)' : 'Adegan (Scenebuilder)'}</h4>
                          <p className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                            {en
                              ? 'Arrange clip order, trim duration, preview, then export MP4 with zero extra credits.'
                              : 'Susun urutan klip, pangkas durasi (trim), pratinjau, lalu ekspor MP4 tanpa kredit tambahan.'}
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
                            <span>
                              {scenePreviewPlaying
                                ? (en ? 'Pause Preview' : 'Jeda Pratinjau')
                                : (en ? 'Play Sequence' : 'Putar Rangkaian')}
                            </span>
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
                            <span>{en ? 'Export MP4' : 'Ekspor MP4'}</span>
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
                            {en ? 'Playing sequence:' : 'Memutar berurutan:'}{' '}
                            {sceneClips
                              .map((c) => `${(en && c.titleEn) || c.title} (${c.trimEnd - c.trimStart}${en ? 's' : 'd'})`)
                              .join(' -> ')}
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
                          {en
                            ? 'Scenes timeline is empty. Select "More -> Add to Scene" on a media card to assemble your video.'
                            : 'Timeline Adegan kosong. Pilih "More -> Add to Scene" dari kartu media untuk menyusun video.'}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {sceneClips.map((clip, idx) => {
                            const clipTitle = (en && clip.titleEn) || clip.title;
                            const unit = en ? 's' : 'd';
                            return (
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
                                    #{idx + 1} · {clipTitle}
                                  </span>
                                  <span className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                                    {en
                                      ? `Active duration: ${clip.trimStart}${unit} – ${clip.trimEnd}${unit} (of ${clip.originalSec}${unit}) · ${clip.aspectRatio}`
                                      : `Durasi aktif: ${clip.trimStart}${unit} – ${clip.trimEnd}${unit} (dari ${clip.originalSec}${unit}) · ${clip.aspectRatio}`}
                                  </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1">
                                  <button
                                    type="button"
                                    aria-label={en ? `Trim -1 second ${clipTitle}` : `Pangkas -1 detik ${clipTitle}`}
                                    onClick={() => handleTrimClip(clip.clipId, -1)}
                                    className="px-2 py-1 rounded-lg border text-[11px] flex items-center gap-1 cursor-pointer"
                                    style={{
                                      borderColor: 'var(--flow-border)',
                                      color: 'var(--flow-text-secondary)',
                                    }}
                                  >
                                    <Scissors className="w-3 h-3" />
                                    <span>{en ? 'Trim -1s' : 'Trim -1d'}</span>
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={en ? `Move up ${clipTitle}` : `Pindah ke atas ${clipTitle}`}
                                    onClick={() => handleMoveClip(idx, -1)}
                                    disabled={idx === 0}
                                    className="p-1.5 rounded-lg border cursor-pointer disabled:opacity-40"
                                    style={{ borderColor: 'var(--flow-border)' }}
                                  >
                                    <ArrowUp className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    aria-label={en ? `Move down ${clipTitle}` : `Pindah ke bawah ${clipTitle}`}
                                    onClick={() => handleMoveClip(idx, 1)}
                                    disabled={idx === sceneClips.length - 1}
                                    className="p-1.5 rounded-lg border cursor-pointer disabled:opacity-40"
                                    style={{ borderColor: 'var(--flow-border)' }}
                                  >
                                    <ArrowDown className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold">{navLabel(activeNav)}</span>
                        <span className="text-[11px]" style={{ color: 'var(--flow-text-muted)' }}>
                          {filteredMedia.length} {en ? (filteredMedia.length === 1 ? 'item' : 'items') : 'item'}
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
                          <span>
                            {en
                              ? `Generating new media with ${activeModelMeta.shortName} (${aspectRatio})...`
                              : `Membuat media baru dengan ${activeModelMeta.shortName} (${aspectRatio})...`}
                          </span>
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
                          <p>
                            {en
                              ? `No media in the ${navLabel(activeNav)} category yet.`
                              : `Belum ada media pada kategori ${activeNav}.`}
                          </p>
                          <p className="text-[11px]">
                            {en
                              ? 'Enter a prompt below and click "Start generating" to create your first asset.'
                              : 'Ketik prompt di bawah lalu klik "Mulai pembuatan" untuk membuat aset pertama.'}
                          </p>
                        </div>
                      ) : (
                        <div className={`grid gap-3 ${viewport === 'mobile' ? 'grid-cols-1' : 'grid-cols-2'}`}>
                          {filteredMedia.map((item) => {
                            const itemTitle = (en && item.titleEn) || item.title;
                            const itemPrompt = (en && item.promptEn) || item.prompt;
                            const unit = en ? 's' : 'd';
                            return (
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
                                      alt={itemTitle}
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
                                      {item.aspectRatio} · {kindLabel(item.kind)}
                                    </span>
                                  </div>

                                  {item.kind === 'Video' && (
                                    <button
                                      type="button"
                                      aria-label={
                                        playingMediaId === item.id
                                          ? (en ? `Pause preview ${itemTitle}` : `Jeda pratinjau ${itemTitle}`)
                                          : (en ? `Play preview ${itemTitle}` : `Putar pratinjau ${itemTitle}`)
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
                                          <span>{en ? 'Pause' : 'Jeda'} ({item.durationSec}{unit})</span>
                                        </>
                                      ) : (
                                        <>
                                          <Play className="w-3.5 h-3.5" />
                                          <span>{en ? 'Play' : 'Putar'} ({item.durationSec}{unit})</span>
                                        </>
                                      )}
                                    </button>
                                  )}

                                  <div className="flow-card-scrim absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-6">
                                    <p
                                      className="text-[11px] font-medium line-clamp-2"
                                      style={{ color: 'var(--flow-text-primary)' }}
                                    >
                                      {itemPrompt}
                                    </p>
                                  </div>
                                </div>

                                <div className="p-2.5 flex items-center justify-between gap-2 text-xs">
                                  <span className="font-semibold truncate">{itemTitle}</span>
                                  <div className="relative">
                                    <button
                                      type="button"
                                      aria-label={en ? `More options for ${itemTitle}` : `More opsi untuk ${itemTitle}`}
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
                                          {en ? 'Add to Scene' : 'Add to Scene (Adegan)'}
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
                                          {item.inTrash
                                            ? (en ? 'Restore from Trash' : 'Pulihkan dari Sampah')
                                            : (en ? 'Move to Trash' : 'Pindahkan ke Sampah')}
                                        </button>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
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
                          {en ? 'Aspect Ratio' : 'Rasio Aspek'}
                        </label>
                        <select
                          aria-label={en ? 'Select aspect ratio' : 'Pilih rasio aspek'}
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
                          {en ? 'Model & Credit Cost' : 'Model & Biaya Kredit'}
                        </label>
                        <select
                          aria-label={en ? 'Select Flow model' : 'Pilih model Flow'}
                          value={selectedModel}
                          onChange={(e) => setSelectedModel(e.target.value as FlowModelKey)}
                          className="w-full rounded-lg border px-2 py-1"
                          style={{
                            backgroundColor: 'var(--flow-tile-bg)',
                            borderColor: 'var(--flow-border)',
                            color: 'var(--flow-text-primary)',
                          }}
                        >
                          {(Object.keys(FLOW_MODELS) as FlowModelKey[]).map((key) => (
                            <option key={key} value={key}>
                              {en ? FLOW_MODELS[key].labelEn : FLOW_MODELS[key].labelId}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block font-bold mb-1" style={{ color: 'var(--flow-text-secondary)' }}>
                          {en ? 'Resolution' : 'Resolusi'}
                        </label>
                        <select
                          aria-label={en ? 'Select resolution' : 'Pilih resolusi'}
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
                      <span>{en ? 'Attached ingredient:' : 'Bahan terlampir:'} {attachedMaterialLabel}</span>
                      <button
                        type="button"
                        onClick={() => setAttachedMaterial(false)}
                        className="cursor-pointer"
                        style={{ color: 'var(--flow-danger)' }}
                      >
                        {en ? 'Remove' : 'Hapus'}
                      </button>
                    </div>
                  )}

                  <textarea
                    aria-label={en ? 'What do you want to create?' : 'Apa yang ingin Anda buat?'}
                    rows={2}
                    placeholder={en ? 'What do you want to create?' : 'Apa yang ingin Anda buat?'}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="w-full bg-transparent resize-none text-xs"
                    style={{ color: 'var(--flow-text-primary)' }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setAttachedMaterial((m) => !m)}
                        className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-full border cursor-pointer"
                        style={{
                          backgroundColor: 'var(--flow-page-bg)',
                          borderColor: 'var(--flow-border)',
                          color: 'var(--flow-text-secondary)',
                        }}
                      >
                        {en ? '+ Add ingredient to prompt' : '+ Tambahkan bahan ke kotak perintah'}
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
                        {en
                          ? `Settings (${aspectRatio} · ${resolution})`
                          : `Pemicu setelan (${aspectRatio} · ${resolution})`}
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
                        {en
                          ? `Flow Agent: ${flowAgentOn ? 'On' : 'Off'}`
                          : `Agen Flow: ${flowAgentOn ? 'Aktif' : 'Nonaktif'}`}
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
                      {en
                        ? `Start generating (${generationCost} credits)`
                        : `Mulai pembuatan (${generationCost} kredit)`}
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
