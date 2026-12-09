import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Search,
  Plus,
  Settings,
  Mic,
  Send,
  PanelLeft,
  Monitor,
  Smartphone,
  FileText,
  HardDrive,
  Globe,
  Image as ImageIcon,
  Layers,
  Code,
  Eye,
  Wand2,
  ExternalLink,
  Check,
  X,
  BookOpen,
  CalendarClock,
  GraduationCap,
} from 'lucide-react';
import { ReplicaModalShell } from './ReplicaModalShell';
import { useReplicaToast } from './simulators/useReplicaToast';
import { useContentLocale } from '../i18n/contentRegistry';

interface GeminiMessage {
  id: string;
  sender: 'user' | 'gemini';
  text: string;
  hasCanvas?: boolean;
}

type CanvasDocType = 'dokumen' | 'slide' | 'webapp';

export const GeminiReplica: React.FC = () => {
  const { language } = useContentLocale();
  const en = language === 'en';

  const defaultCanvasTitle = en ? 'AI Training Proposal Draft' : 'Draf Proposal Pelatihan AI';
  const defaultCanvasText = en
    ? 'Executive Summary:\nThe AI Navigator training program helps operations teams draft SOPs faster and more systematically.\n\nTarget Participants:\nAdministrative staff, business analysts, and project coordinators.\n\nImplementation Plan:\nWeek 1 focuses on prompting fundamentals; Week 2 focuses on Canvas and document collaboration.'
    : 'Ringkasan Eksekutif:\nProgram pelatihan AI Navigator membantu tim operasional menyusun SOP lebih cepat dan terstruktur.\n\nTarget Peserta:\nStaf administrasi, analis bisnis, dan koordinator proyek.\n\nRencana Implementasi:\nMinggu 1 fokus pada dasar prompting; Minggu 2 fokus pada Canvas dan kolaborasi dokumen.';
  const defaultCanvasCode = en
    ? `<div class="card">\n  <h3>Training ROI Calculator</h3>\n  <p>Estimated time saved: 4 hrs/week per staff</p>\n  <button id="calc-btn">Calculate Savings</button>\n</div>`
    : `<div class="card">\n  <h3>Kalkulator ROI Pelatihan</h3>\n  <p>Estimasi hemat waktu: 4 jam/minggu per staf</p>\n  <button id="calc-btn">Hitung Penghematan</button>\n</div>`;

  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mode, setMode] = useState<'Obrolan' | 'Tugas'>('Obrolan');
  const [modelName, setModelName] = useState('Hydrogen Tinggi');
  const [isModelMenuOpen, setIsModelMenuOpen] = useState(false);
  const [isUploadMenuOpen, setIsUploadMenuOpen] = useState(false);
  const [isMoreToolsOpen, setIsMoreToolsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [canvasEnabled, setCanvasEnabled] = useState(false);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [personalIntel, setPersonalIntel] = useState(true);

  const [promptInput, setPromptInput] = useState('');
  const [messages, setMessages] = useState<GeminiMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Panel Canvas State
  const [canvasOpen, setCanvasOpen] = useState(false);
  const [canvasType, setCanvasType] = useState<CanvasDocType>('dokumen');
  const [canvasTitle, setCanvasTitle] = useState(defaultCanvasTitle);
  const [canvasText, setCanvasText] = useState(defaultCanvasText);
  const [canvasCode, setCanvasCode] = useState(defaultCanvasCode);
  const [webPreviewTab, setWebPreviewTab] = useState<'preview' | 'code'>('preview');
  const [geminiFeatureAdded, setGeminiFeatureAdded] = useState(false);
  const [selectedSnippet, setSelectedSnippet] = useState<string | null>(null);
  const [inlineEditInstruction, setInlineEditInstruction] = useState('');
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const { toast, notify } = useReplicaToast(2800);

  const prevEnRef = useRef(en);
  useEffect(() => {
    if (prevEnRef.current === en) return;
    prevEnRef.current = en;
    if (messages.length === 0) {
      setCanvasTitle(defaultCanvasTitle);
      setCanvasText(defaultCanvasText);
      setCanvasCode(defaultCanvasCode);
    }
  }, [en, messages.length, defaultCanvasTitle, defaultCanvasText, defaultCanvasCode]);

  const handleSend = (preset?: string, forceType?: CanvasDocType) => {
    const text = (preset ?? promptInput).trim();
    if (!text || isLoading) return;

    const userMsg: GeminiMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: attachedFile ? `[File: ${attachedFile}] ${text}` : text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setPromptInput('');
    setIsLoading(true);

    window.setTimeout(() => {
      const detectedType: CanvasDocType =
        forceType ||
        (text.toLowerCase().includes('web') || text.toLowerCase().includes('kode') || text.toLowerCase().includes('code')
          ? 'webapp'
          : text.toLowerCase().includes('slide')
          ? 'slide'
          : 'dokumen');

      const shouldOpenCanvas = canvasEnabled || detectedType === 'webapp' || text.toLowerCase().includes('canvas');
      if (shouldOpenCanvas) {
        setCanvasType(detectedType);
        setCanvasOpen(true);
        if (detectedType === 'slide') {
          setCanvasTitle(en ? 'Slide Deck: Operations Automation' : 'Dek Slide: Otomasi Operasional');
          setCanvasText(
            en
              ? 'Slide 1: Background & Challenges\nSlide 2: Workflow with Gemini Canvas\nSlide 3: Export to Google Slides & Team Collaboration'
              : 'Slide 1: Latar Belakang & Tantangan\nSlide 2: Alur Kerja dengan Gemini Canvas\nSlide 3: Ekspor ke Google Slides & Kolaborasi Tim'
          );
        } else if (detectedType === 'webapp') {
          setCanvasTitle(en ? 'ROI Web App Prototype' : 'Prototipe Web App ROI');
          setWebPreviewTab('preview');
        }
      }

      const typeLabel =
        detectedType === 'webapp' ? 'Web App' : detectedType === 'slide' ? 'Slide' : en ? 'Document' : 'Dokumen';

      setMessages((prev) => [
        ...prev,
        {
          id: `g-${Date.now()}`,
          sender: 'gemini',
          text: shouldOpenCanvas
            ? en
              ? `I opened the Canvas panel (${typeLabel}) on the right so you can edit it directly or export it.`
              : `Saya membuka panel Canvas (${typeLabel}) di sebelah kanan agar Anda bisa mengedit langsung atau mengekspornya.`
            : en
            ? `Here is the response for "${text}". Enable Canvas in the Upload & tools menu to edit side-by-side.`
            : `Berikut respons untuk "${text}". Aktifkan Canvas di menu Upload & alat untuk menyunting berdampingan.`,
          hasCanvas: shouldOpenCanvas,
        },
      ]);
      setAttachedFile(null);
      setIsLoading(false);
    }, 320);
  };

  const handleApplyInlineEdit = () => {
    if (!selectedSnippet || !inlineEditInstruction.trim()) return;
    const replacement = en
      ? `${selectedSnippet} [Edited by Gemini: ${inlineEditInstruction.trim()}]`
      : `${selectedSnippet} [Disunting Gemini: ${inlineEditInstruction.trim()}]`;
    setCanvasText((prev) => prev.replace(selectedSnippet, replacement));
    setMessages((prev) => [
      ...prev,
      {
        id: `g-edit-${Date.now()}`,
        sender: 'gemini',
        text: en
          ? `The selected section in Canvas has been updated per your instruction: "${inlineEditInstruction.trim()}".`
          : `Bagian terpilih pada Canvas telah diperbarui sesuai instruksi: "${inlineEditInstruction.trim()}".`,
      },
    ]);
    setSelectedSnippet(null);
    setInlineEditInstruction('');
  };

  const handleAddGeminiFeatures = () => {
    if (geminiFeatureAdded) return;
    setGeminiFeatureAdded(true);
    setCanvasCode((prev) =>
      en
        ? `${prev}\n<!-- Gemini Feature Integration -->\n<div class="ai-insight">Automated AI Summary: Team efficiency increased 28% (simulated example).</div>`
        : `${prev}\n<!-- Integrasi Fitur Gemini -->\n<div class="ai-insight">Ringkasan AI Otomatis: Efisiensi tim naik 28% (contoh simulasi).</div>`
    );
    setMessages((prev) => [
      ...prev,
      {
        id: `g-feat-${Date.now()}`,
        sender: 'gemini',
        text: en
          ? 'Add Gemini features enabled: an automated AI summary block has been added to your web app code in the Canvas panel.'
          : 'Add Gemini features aktif: blok ringkasan AI otomatis telah ditambahkan ke kode web app Anda di panel Canvas.',
      },
    ]);
    notify(en ? 'Gemini features added to Canvas web app' : 'Fitur Gemini ditambahkan ke web app Canvas');
  };

  const isMobile = viewMode === 'mobile';

  return (
    <div
      className="theme-gemini rounded-2xl overflow-hidden border relative"
      style={{
        backgroundColor: 'var(--gem-page-bg)',
        color: 'var(--gem-text-primary)',
        borderColor: 'var(--gem-divider)',
        fontFamily: 'var(--gem-font-sans)',
      }}
    >
      {/* Simulator Viewport Bar */}
      <div
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{ backgroundColor: 'var(--gem-sidebar-bg)', borderColor: 'var(--gem-divider)' }}
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4" style={{ color: 'var(--gem-accent-link)' }} />
          <span className="font-semibold">Google Gemini</span>
          <span
            className="px-2 py-0.5 rounded-full text-[11px]"
            style={{ backgroundColor: 'var(--gem-tonal-bg)', color: 'var(--gem-tonal-text)' }}
          >
            Pro
          </span>
        </div>
        <div className="flex items-center gap-1.5" role="group" aria-label={en ? 'Select viewport size' : 'Pilih ukuran viewport'}>
          <button
            type="button"
            onClick={() => {
              setViewMode('desktop');
              setSidebarOpen(true);
            }}
            className="min-h-[44px] sm:min-h-[36px] px-2.5 rounded-full border text-xs flex items-center gap-1.5"
            style={{
              backgroundColor: viewMode === 'desktop' ? 'var(--gem-slider-bg)' : 'transparent',
              borderColor: 'var(--gem-divider)',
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
            className="min-h-[44px] sm:min-h-[36px] px-2.5 rounded-full border text-xs flex items-center gap-1.5"
            style={{
              backgroundColor: viewMode === 'mobile' ? 'var(--gem-slider-bg)' : 'transparent',
              borderColor: 'var(--gem-divider)',
            }}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile (390)</span>
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div
        className={`flex min-h-[590px] relative mx-auto ${isMobile ? 'max-w-[390px] border-x' : 'w-full'}`}
        style={{ borderColor: 'var(--gem-divider)' }}
      >
        {/* Navigasi Samping */}
        {sidebarOpen && (
          <aside
            aria-label={en ? 'Side navigation' : 'Navigasi Samping'}
            className={`${
              isMobile ? 'absolute inset-y-0 left-0 z-30 w-[260px] shadow-2xl' : 'w-[244px] shrink-0'
            } flex flex-col justify-between p-3 border-r`}
            style={{ backgroundColor: 'var(--gem-sidebar-bg)', borderColor: 'var(--gem-divider)' }}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => notify(en ? 'Search chats' : 'Telusuri percakapan')}
                  aria-label={en ? 'Search chats' : 'Telusuri percakapan'}
                  className="min-h-[44px] sm:min-h-[36px] min-w-[44px] sm:min-w-[36px] flex items-center justify-center rounded-full"
                  style={{ color: 'var(--gem-text-secondary)' }}
                >
                  <Search className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label={en ? 'Close sidebar' : 'Tutup sidebar'}
                  className="min-h-[44px] sm:min-h-[36px] min-w-[44px] sm:min-w-[36px] flex items-center justify-center rounded-full"
                  style={{ color: 'var(--gem-text-secondary)' }}
                >
                  <PanelLeft className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMessages([]);
                  setCanvasOpen(false);
                  if (isMobile) setSidebarOpen(false);
                }}
                className="w-full min-h-[40px] px-3 rounded-full flex items-center gap-2.5 text-xs font-medium"
                style={{ backgroundColor: 'var(--gem-tonal-bg)', color: 'var(--gem-tonal-text)' }}
              >
                <Plus className="w-4 h-4" />
                <span>{en ? 'New chat' : 'Percakapan baru'}</span>
              </button>

              <nav aria-label={en ? 'Additional action menu' : 'Menu tindakan tambahan'} className="space-y-0.5 text-xs">
                {[
                  { label: en ? 'Collections' : 'Koleksi', icon: Layers },
                  { label: en ? 'Images' : 'Gambar', icon: ImageIcon },
                  { label: en ? 'Scheduled' : 'Dijadwalkan', icon: CalendarClock },
                  { label: en ? 'Student' : 'Pelajar', icon: GraduationCap },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => notify(en ? `Opened "${item.label}" menu` : `Menu "${item.label}" dibuka`)}
                      className="w-full min-h-[44px] sm:min-h-[36px] px-3 rounded-full flex items-center gap-2.5 text-left"
                      style={{ color: 'var(--gem-text-secondary)' }}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="pt-2 border-t space-y-1" style={{ borderColor: 'var(--gem-divider)' }}>
                <div className="px-2 text-[11px] font-medium" style={{ color: 'var(--gem-text-muted)' }}>
                  Notebook
                </div>
                <button
                  type="button"
                  onClick={() => notify(en ? 'Shortcut to Gemini Notebook (Module 12)' : 'Pintasan ke Gemini Notebook (Modul 12)')}
                  className="w-full min-h-[44px] sm:min-h-[36px] px-3 rounded-full flex items-center gap-2 text-xs"
                  style={{ color: 'var(--gem-text-secondary)' }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{en ? 'New notebook' : 'Notebook baru'}</span>
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="w-full min-h-[40px] px-3 rounded-full flex items-center gap-2.5 text-xs"
              style={{ color: 'var(--gem-text-secondary)' }}
            >
              <Settings className="w-4 h-4" />
              <span>{en ? 'Settings' : 'Setelan'}</span>
            </button>
          </aside>
        )}

        {/* Main Chat + Split Canvas */}
        <div className={`flex-1 min-w-0 flex ${isMobile ? 'flex-col' : 'flex-row'}`}>
          <div className="flex-1 min-w-0 flex flex-col justify-between p-4 sm:p-6">
            <header className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {!sidebarOpen && (
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(true)}
                    aria-label={en ? 'Open sidebar' : 'Buka sidebar'}
                    className="min-h-[44px] sm:min-h-[36px] min-w-[44px] sm:min-w-[36px] flex items-center justify-center rounded-full"
                    style={{ backgroundColor: 'var(--gem-surface-elevated)' }}
                  >
                    <PanelLeft className="w-4 h-4" />
                  </button>
                )}
                <span className="text-sm font-medium">Gemini</span>
              </div>
              <button
                type="button"
                onClick={() => notify(en ? 'Temporary chat enabled' : 'Percakapan sementara diaktifkan')}
                className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full text-xs border"
                style={{ borderColor: 'var(--gem-divider)', color: 'var(--gem-text-secondary)' }}
              >
                {en ? 'Enable temporary chat' : 'Aktifkan percakapan sementara'}
              </button>
            </header>

            {messages.length === 0 ? (
              <div className="my-auto max-w-xl w-full mx-auto space-y-5 py-6">
                <h1 className="text-2xl sm:text-3xl font-normal text-center">
                  {en ? 'Where should we start?' : 'Sebaiknya kita mulai dari mana?'}
                </h1>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAttachedFile(en ? 'SME_Proposal_Brief.pdf' : 'Brief_Proposal_UMKM.pdf');
                      setCanvasEnabled(true);
                      handleSend(
                        en ? 'Turn this brief into a proposal in Canvas' : 'Ubah brief menjadi proposal di Canvas',
                        'dokumen'
                      );
                    }}
                    className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-full text-xs border"
                    style={{ backgroundColor: 'var(--gem-surface-elevated)', borderColor: 'var(--gem-divider)' }}
                  >
                    {en ? 'Add Files → Canvas Document' : 'Add Files → Canvas Dokumen'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCanvasEnabled(true);
                      handleSend(
                        en
                          ? 'Create an ROI calculator web app code preview'
                          : 'Buatkan pratinjau kode web app kalkulator ROI',
                        'webapp'
                      );
                    }}
                    className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-full text-xs border"
                    style={{ backgroundColor: 'var(--gem-surface-elevated)', borderColor: 'var(--gem-divider)' }}
                  >
                    Canvas Web App Preview
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-3.5 max-w-xl w-full mx-auto py-4">
                {messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className="px-4 py-2.5 rounded-2xl text-xs sm:text-sm max-w-[88%] leading-relaxed"
                      style={{
                        backgroundColor:
                          m.sender === 'user' ? 'var(--gem-switcher-bg)' : 'var(--gem-surface-elevated)',
                      }}
                    >
                      <div>{m.text}</div>
                      {m.hasCanvas && !canvasOpen && (
                        <button
                          type="button"
                          onClick={() => setCanvasOpen(true)}
                          className="mt-2 px-3 py-1 rounded-full text-xs font-medium"
                          style={{ backgroundColor: 'var(--gem-tonal-bg)', color: 'var(--gem-tonal-text)' }}
                        >
                          {en ? 'Open Canvas Panel' : 'Buka Panel Canvas'}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="text-xs animate-pulse" style={{ color: 'var(--gem-text-secondary)' }}>
                    {en ? 'Gemini is processing...' : 'Gemini sedang memproses...'}
                  </div>
                )}
              </div>
            )}

            {/* Composer Gemini */}
            <div
              className="max-w-xl w-full mx-auto rounded-3xl p-3 space-y-2.5 relative"
              style={{
                backgroundColor: 'var(--gem-surface-elevated)',
                boxShadow: 'var(--gem-shadow-composer)',
              }}
            >
              <div className="flex flex-wrap items-center gap-2">
                {attachedFile && (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs"
                    style={{ backgroundColor: 'var(--gem-chip-bg)' }}
                  >
                    <FileText className="w-3.5 h-3.5" style={{ color: 'var(--gem-accent-link)' }} />
                    <span>{attachedFile}</span>
                    <button type="button" onClick={() => setAttachedFile(null)} aria-label={en ? 'Remove file' : 'Hapus file'}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {canvasEnabled && (
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: 'var(--gem-tonal-bg)', color: 'var(--gem-tonal-text)' }}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>{en ? 'Canvas active' : 'Canvas aktif'}</span>
                    <button type="button" onClick={() => setCanvasEnabled(false)} aria-label={en ? 'Disable Canvas' : 'Nonaktifkan Canvas'}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>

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
                placeholder={en ? 'Enter a prompt for Gemini' : 'Masukkan perintah untuk Gemini'}
                aria-label={en ? 'Enter a prompt for Gemini' : 'Masukkan perintah untuk Gemini'}
                className="w-full resize-none bg-transparent text-sm px-1"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 relative">
                  <button
                    type="button"
                    onClick={() => {
                      setIsUploadMenuOpen((v) => !v);
                      setIsMoreToolsOpen(false);
                    }}
                    aria-label={en ? 'Upload & tools' : 'Upload & alat'}
                    aria-expanded={isUploadMenuOpen}
                    className="min-h-[44px] sm:min-h-[36px] px-3 rounded-full text-xs flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--gem-switcher-bg)' }}
                  >
                    <Plus className="w-4 h-4" />
                    <span>{en ? 'Upload & tools' : 'Upload & alat'}</span>
                  </button>

                  {isUploadMenuOpen && (
                    <div
                      role="menu"
                      aria-label={en ? 'Menu options' : 'Opsi menu'}
                      className="absolute bottom-11 left-0 z-30 w-64 rounded-2xl border p-1.5 space-y-0.5 text-xs"
                      style={{
                        backgroundColor: 'var(--gem-sidebar-bg)',
                        borderColor: 'var(--gem-divider)',
                      }}
                    >
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setAttachedFile(en ? 'Sales_Report.pdf' : 'Laporan_Penjualan.pdf');
                          setIsUploadMenuOpen(false);
                        }}
                        className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-xl text-left flex items-center gap-2"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>{en ? 'Upload file (documents, data, code)' : 'Upload file (dokumen, data, kode)'}</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setAttachedFile(en ? 'Drive: Training_Deck.gdoc' : 'Drive: Dek_Pelatihan.gdoc');
                          setIsUploadMenuOpen(false);
                        }}
                        className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-xl text-left flex items-center gap-2"
                      >
                        <HardDrive className="w-3.5 h-3.5" />
                        <span>{en ? 'Add from Drive' : 'Tambahkan dari Drive'}</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => setIsMoreToolsOpen((v) => !v)}
                        className="w-full min-h-[44px] sm:min-h-[36px] px-2.5 rounded-xl text-left flex items-center justify-between font-medium"
                        style={{ color: 'var(--gem-tonal-text)' }}
                      >
                        <span>{en ? 'More tools' : 'Alat lainnya'}</span>
                        <span>▸</span>
                      </button>

                      {isMoreToolsOpen && (
                        <div
                          className="pl-3 space-y-0.5 border-l ml-2"
                          style={{ borderColor: 'var(--gem-divider)' }}
                        >
                          <button
                            type="button"
                            role="menuitemcheckbox"
                            aria-checked={canvasEnabled}
                            onClick={() => {
                              setCanvasEnabled(true);
                              setCanvasOpen(true);
                              setIsUploadMenuOpen(false);
                              setIsMoreToolsOpen(false);
                            }}
                            className="w-full min-h-[44px] sm:min-h-[34px] px-2 rounded-lg text-left flex items-center justify-between"
                          >
                            <span>Canvas</span>
                            {canvasEnabled && <Check className="w-3.5 h-3.5" style={{ color: 'var(--gem-success)' }} />}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setIsUploadMenuOpen(false);
                              handleSend(
                                en ? 'Run Deep Research on 2026 AI trends' : 'Jalankan Deep Research topik tren AI 2026'
                              );
                            }}
                            className="w-full min-h-[44px] sm:min-h-[34px] px-2 rounded-lg text-left"
                          >
                            Deep Research
                          </button>
                          <button
                            type="button"
                            onClick={() => setPersonalIntel((v) => !v)}
                            className="w-full min-h-[44px] sm:min-h-[34px] px-2 rounded-lg text-left flex items-center justify-between"
                          >
                            <span>{en ? 'Personal Intelligence' : 'Kecerdasan Personal'}</span>
                            <span>{personalIntel ? (en ? 'On' : 'Aktif') : en ? 'Off' : 'Nonaktif'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  <div
                    className="flex items-center p-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--gem-switcher-bg)' }}
                  >
                    {(['Obrolan', 'Tugas'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={mode === m}
                        onClick={() => setMode(m)}
                        className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-full text-xs"
                        style={{
                          backgroundColor: mode === m ? 'var(--gem-slider-bg)' : 'transparent',
                          color: mode === m ? 'var(--gem-text-primary)' : 'var(--gem-text-secondary)',
                        }}
                      >
                        {en ? (m === 'Obrolan' ? 'Chat' : 'Tasks') : m}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 relative">
                  <button
                    type="button"
                    onClick={() => setIsModelMenuOpen((v) => !v)}
                    className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full text-xs"
                    style={{ backgroundColor: 'var(--gem-switcher-bg)', color: 'var(--gem-text-secondary)' }}
                  >
                    {en
                      ? modelName === 'Hydrogen Tinggi'
                        ? 'Hydrogen High'
                        : modelName === 'Cepat'
                        ? 'Fast'
                        : modelName
                      : modelName}{' '}
                    ▾
                  </button>
                  {isModelMenuOpen && (
                    <div
                      role="menu"
                      className="absolute bottom-11 right-8 z-30 w-48 rounded-xl border p-1 text-xs"
                      style={{ backgroundColor: 'var(--gem-sidebar-bg)', borderColor: 'var(--gem-divider)' }}
                    >
                      {['Hydrogen Tinggi', 'Auto', 'Cepat'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => {
                            setModelName(m);
                            setIsModelMenuOpen(false);
                          }}
                          className="w-full min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg text-left flex items-center justify-between"
                        >
                          <span>
                            {en ? (m === 'Hydrogen Tinggi' ? 'Hydrogen High' : m === 'Cepat' ? 'Fast' : m) : m}
                          </span>
                          {modelName === m && <Check className="w-3.5 h-3.5" style={{ color: 'var(--gem-accent-link)' }} />}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => notify(en ? 'Voice dictation active (^⇧D)' : 'Dikte suara aktif (^⇧D)')}
                    aria-label={en ? 'Dictate' : 'Dikte'}
                    className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-full"
                    style={{ color: 'var(--gem-text-secondary)' }}
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSend()}
                    disabled={!promptInput.trim() || isLoading}
                    aria-label={en ? 'Send' : 'Kirim'}
                    className="min-h-[44px] sm:min-h-[34px] min-w-[44px] sm:min-w-[34px] flex items-center justify-center rounded-full disabled:opacity-40"
                    style={{ backgroundColor: 'var(--gem-tonal-bg)', color: 'var(--gem-tonal-text)' }}
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Panel Canvas Gemini */}
          {canvasOpen && (
            <section
              aria-label={en ? 'Gemini Canvas Panel' : 'Panel Canvas Gemini'}
              className={`${
                isMobile ? 'w-full border-t' : 'w-[48%] border-l'
              } flex flex-col`}
              style={{ backgroundColor: 'var(--gem-surface)', borderColor: 'var(--gem-divider)' }}
            >
              <div
                className="px-3.5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2"
                style={{ backgroundColor: 'var(--gem-sidebar-bg)', borderColor: 'var(--gem-divider)' }}
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">{canvasTitle}</div>
                  <div className="flex items-center gap-1 mt-1">
                    {(['dokumen', 'slide', 'webapp'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setCanvasType(t)}
                        className="px-2 py-0.5 rounded-full text-[11px]"
                        style={{
                          backgroundColor: canvasType === t ? 'var(--gem-tonal-bg)' : 'transparent',
                          color: canvasType === t ? 'var(--gem-tonal-text)' : 'var(--gem-text-muted)',
                        }}
                      >
                        {t === 'dokumen' ? (en ? 'Document' : 'Dokumen') : t === 'slide' ? 'Slide' : 'Web App'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 relative">
                  {canvasType === 'webapp' && (
                    <div className="flex rounded-full p-0.5 border" style={{ borderColor: 'var(--gem-divider)' }}>
                      <button
                        type="button"
                        onClick={() => setWebPreviewTab('preview')}
                        className="px-2 py-0.5 rounded-full text-[11px] flex items-center gap-1"
                        style={{
                          backgroundColor: webPreviewTab === 'preview' ? 'var(--gem-slider-bg)' : 'transparent',
                        }}
                      >
                        <Eye className="w-3 h-3" /> Preview
                      </button>
                      <button
                        type="button"
                        onClick={() => setWebPreviewTab('code')}
                        className="px-2 py-0.5 rounded-full text-[11px] flex items-center gap-1"
                        style={{
                          backgroundColor: webPreviewTab === 'code' ? 'var(--gem-slider-bg)' : 'transparent',
                        }}
                      >
                        <Code className="w-3 h-3" /> Code
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsExportMenuOpen((v) => !v)}
                    className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-full text-xs flex items-center gap-1"
                    style={{ backgroundColor: 'var(--gem-tonal-bg)', color: 'var(--gem-tonal-text)' }}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Share &amp; export</span>
                  </button>
                  {isExportMenuOpen && (
                    <div
                      role="menu"
                      className="absolute right-8 top-9 z-30 w-44 rounded-xl border p-1 text-xs"
                      style={{ backgroundColor: 'var(--gem-sidebar-bg)', borderColor: 'var(--gem-divider)' }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setIsExportMenuOpen(false);
                          notify(en ? 'Exported to Google Docs (simulated)' : 'Diekspor ke Google Docs (simulasi)');
                        }}
                        className="w-full px-2.5 py-2 rounded-lg text-left"
                      >
                        Export to Docs
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsExportMenuOpen(false);
                          notify(en ? 'Exported to Google Slides (simulated)' : 'Diekspor ke Google Slides (simulasi)');
                        }}
                        className="w-full px-2.5 py-2 rounded-lg text-left"
                      >
                        Export to Slides
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setCanvasOpen(false)}
                    aria-label={en ? 'Close Canvas' : 'Tutup Canvas'}
                    className="min-h-[44px] sm:min-h-[32px] min-w-[44px] sm:min-w-[32px] flex items-center justify-center rounded-full"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 p-4 overflow-y-auto space-y-3 flex flex-col justify-between">
                {canvasType === 'webapp' ? (
                  <div className="space-y-3">
                    {webPreviewTab === 'preview' ? (
                      <div
                        className="p-4 rounded-2xl border space-y-3"
                        style={{ backgroundColor: 'var(--gem-surface-elevated)', borderColor: 'var(--gem-divider)' }}
                      >
                        <div className="text-sm font-semibold">
                          {en ? 'Training ROI Calculator' : 'Kalkulator ROI Pelatihan'}
                        </div>
                        <p className="text-xs" style={{ color: 'var(--gem-text-secondary)' }}>
                          {en
                            ? 'Estimated time savings: 4 hours/week per team member.'
                            : 'Estimasi penghematan waktu: 4 jam/minggu per anggota tim.'}
                        </p>
                        {geminiFeatureAdded && (
                          <div
                            className="p-2.5 rounded-xl text-xs"
                            style={{ backgroundColor: 'var(--gem-tonal-bg)', color: 'var(--gem-tonal-text)' }}
                          >
                            {en
                              ? 'Automated AI Summary: Team efficiency increased 28% after adopting Canvas (simulated example).'
                              : 'Ringkasan AI Otomatis: Efisiensi tim naik 28% setelah mengadopsi Canvas (contoh simulasi).'}
                          </div>
                        )}
                      </div>
                    ) : (
                      <pre
                        className="p-3 rounded-xl border text-xs overflow-x-auto"
                        style={{
                          backgroundColor: 'var(--gem-page-bg)',
                          borderColor: 'var(--gem-divider)',
                          fontFamily: 'var(--gem-font-mono)',
                        }}
                      >
                        {canvasCode}
                      </pre>
                    )}

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleAddGeminiFeatures}
                        className="min-h-[44px] sm:min-h-[36px] px-3.5 rounded-full text-xs font-medium flex items-center gap-1.5"
                        style={{
                          backgroundColor: geminiFeatureAdded ? 'var(--gem-slider-bg)' : 'var(--gem-tonal-bg)',
                          color: 'var(--gem-tonal-text)',
                        }}
                      >
                        <Wand2 className="w-3.5 h-3.5" />
                        <span>
                          {geminiFeatureAdded
                            ? en
                              ? 'Gemini features active ✓'
                              : 'Gemini features aktif ✓'
                            : 'Add Gemini features'}
                        </span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <textarea
                      rows={7}
                      value={canvasText}
                      onChange={(e) => setCanvasText(e.target.value)}
                      aria-label={en ? 'Canvas document editor' : 'Editor dokumen Canvas'}
                      className="w-full p-3 rounded-xl border bg-transparent text-xs leading-relaxed"
                      style={{ borderColor: 'var(--gem-divider)' }}
                    />
                    {/* Simulasi Select & Ask [VERIFIED-DOCS] */}
                    <div
                      className="p-3 rounded-xl border space-y-2 text-xs"
                      style={{ backgroundColor: 'var(--gem-surface-elevated)', borderColor: 'var(--gem-divider)' }}
                    >
                      <div className="font-medium" style={{ color: 'var(--gem-accent-link)' }}>
                        {en
                          ? 'Select Text & Ask Gemini to Edit (Select & Ask)'
                          : 'Pilih Teks & Minta Gemini Mengedit (Select & Ask)'}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedSnippet(
                            canvasText.split('\n').find((line) => line.trim().length > 10) || canvasText
                          )
                        }
                        className="px-2.5 py-1 rounded-full border text-[11px]"
                        style={{ borderColor: 'var(--gem-divider)' }}
                      >
                        {en ? 'Highlight first paragraph' : 'Sorot paragraf pertama'}
                      </button>
                      {selectedSnippet && (
                        <div className="space-y-2 pt-1">
                          <div className="text-[11px] italic" style={{ color: 'var(--gem-text-muted)' }}>
                            {en ? 'Selected:' : 'Terseleksi:'} "{selectedSnippet.slice(0, 65)}..."
                          </div>
                          <div className="flex gap-1.5">
                            <input
                              type="text"
                              value={inlineEditInstruction}
                              onChange={(e) => setInlineEditInstruction(e.target.value)}
                              placeholder={en ? 'e.g. make it more concise & formal' : 'Mis. buat lebih ringkas & formal'}
                              className="flex-1 min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border bg-transparent text-xs"
                              style={{ borderColor: 'var(--gem-divider)' }}
                            />
                            <button
                              type="button"
                              onClick={handleApplyInlineEdit}
                              className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg text-xs font-medium"
                              style={{ backgroundColor: 'var(--gem-tonal-bg)', color: 'var(--gem-tonal-text)' }}
                            >
                              {en ? 'Apply' : 'Terapkan'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Modal Setelan */}
      {isSettingsOpen && (
        <ReplicaModalShell
          onClose={() => setIsSettingsOpen(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--gem-sidebar-bg)',
            borderColor: 'var(--gem-divider)',
            color: 'var(--gem-text-primary)',
          }}
        >
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">{en ? 'Settings and help' : 'Setelan dan bantuan'}</h2>
              <button type="button" onClick={() => setIsSettingsOpen(false)} aria-label={en ? 'Close' : 'Tutup'}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(en
                ? ['Usage limits', 'Manage subscription', 'Personal Intelligence', 'Gems', 'Theme', 'Gemini History']
                : ['Batas penggunaan', 'Kelola langganan', 'Kecerdasan Personal', 'Gem', 'Tema', 'Histori Gemini']
              ).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => notify(en ? `Opened "${item}" settings` : `Setelan "${item}" dibuka`)}
                  className="p-2 rounded-lg border text-left cursor-pointer hover:opacity-90"
                  style={{ borderColor: 'var(--gem-divider)', color: 'var(--gem-text-primary)' }}
                >
                  {item}
                </button>
              ))}
            </div>
            <div className="p-2.5 rounded-xl border" style={{ borderColor: 'var(--gem-divider)', color: 'var(--gem-text-secondary)' }}>
              {en ? (
                <>
                  <strong>Access Note [VERIFIED-LIVE / DOCS]:</strong> The <em>Custom apps</em> menu does not appear on Indonesian-language accounts in Indonesia (restricted to US, 18+, English).
                </>
              ) : (
                <>
                  <strong>Catatan Akses [VERIFIED-LIVE / DOCS]:</strong> Menu <em>Custom apps</em> tidak muncul di akun Indonesia berbahasa Indonesia (terbatas AS, 18+, Bahasa Inggris).
                </>
              )}
            </div>
          </div>
        </ReplicaModalShell>
      )}

      {toast && (
        <div
          role="status"
          className="absolute bottom-3 right-3 z-40 px-3 py-2 rounded-full border text-xs"
          style={{
            backgroundColor: 'var(--gem-sidebar-bg)',
            borderColor: 'var(--gem-divider)',
            color: 'var(--gem-tonal-text)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};
