import React, { useState } from 'react';
import {
  BookOpen,
  Plus,
  Search,
  Send,
  Check,
  Mic,
  Video,
  Layers,
  FileText,
  BrainCircuit,
  Play,
  Pause,
  X,
  PanelLeft,
  PanelRight,
  Copy,
  Award,
  Sparkles,
  AlertCircle,
} from 'lucide-react';
import { ReplicaModalShell } from './ReplicaModalShell';
import { useReplicaToast } from './simulators/useReplicaToast';

interface SourceItem {
  id: string;
  title: string;
  type: 'PDF' | 'URL Web' | 'Teks';
  checked: boolean;
  excerpt: string;
}

interface NotebookChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  citations?: Array<{ index: number; sourceId: string; sourceTitle: string; quote: string }>;
}

const INITIAL_SOURCES: SourceItem[] = [
  {
    id: 'src-1',
    title: 'Pedoman_UU_PDP_UMKM_2026.pdf',
    type: 'PDF',
    checked: true,
    excerpt: 'Pasal 20 mewajibkan persetujuan eksplisit pemilik data sebelum data pribadi diproses ke layanan eksternal.',
  },
  {
    id: 'src-2',
    title: 'SOP_Layanan_Pelanggan_V3.md',
    type: 'Teks',
    checked: true,
    excerpt: 'Semua balasan tiket keluhan wajib menyertakan nomor referensi dan batas waktu tindak lanjut 1x24 jam.',
  },
  {
    id: 'src-3',
    title: 'https://contoh-studi-kasus.id/rag-audit',
    type: 'URL Web',
    checked: false,
    excerpt: 'Grounded RAG mengurangi halusinasi dengan membatasi jawaban hanya pada dokumen tercentang.',
  },
];

export const GeminiNotebookReplica: React.FC = () => {
  const [notebookTitle, setNotebookTitle] = useState('Riset Kepatuhan AI & Operasional');
  const [newNotebookModal, setNewNotebookModal] = useState(false);
  const [newNotebookName, setNewNotebookName] = useState('');

  const [sources, setSources] = useState<SourceItem[]>(INITIAL_SOURCES);
  const [sourcesCollapsed, setSourcesCollapsed] = useState(false);
  const [studioCollapsed, setStudioCollapsed] = useState(false);
  const [addSourceModal, setAddSourceModal] = useState(false);
  const [newSourceTitle, setNewSourceTitle] = useState('');

  const [queryInput, setQueryInput] = useState('');
  const [messages, setMessages] = useState<NotebookChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCitation, setActiveCitation] = useState<{ title: string; quote: string } | null>(null);
  const [savedNotesCount, setSavedNotesCount] = useState(0);

  // Studio Outputs
  const [activeStudioOutput, setActiveStudioOutput] = useState<
    null | 'audio' | 'video' | 'mindmap' | 'slides' | 'error'
  >(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioLang, setAudioLang] = useState<'Bahasa Indonesia' | 'English'>('Bahasa Indonesia');
  const [slideIdx, setSlideIdx] = useState(0);
  const [expandedNode, setExpandedNode] = useState<string>('UU PDP');
  const { toast, notify } = useReplicaToast(2800);

  const checkedSources = sources.filter((s) => s.checked);
  const allChecked = sources.length > 0 && checkedSources.length === sources.length;

  const toggleAllSources = () => {
    const next = !allChecked;
    setSources((prev) => prev.map((s) => ({ ...s, checked: next })));
  };

  const toggleSource = (id: string) => {
    setSources((prev) => prev.map((s) => (s.id === id ? { ...s, checked: !s.checked } : s)));
  };

  const handleAddSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSourceTitle.trim()) return;
    const item: SourceItem = {
      id: `src-${Date.now()}`,
      title: newSourceTitle.trim(),
      type: newSourceTitle.startsWith('http') ? 'URL Web' : 'PDF',
      checked: true,
      excerpt: `Kutipan terverifikasi dari ${newSourceTitle.trim()} untuk menjawab pertanyaan berbasis sumber.`,
    };
    setSources((prev) => [...prev, item]);
    setNewSourceTitle('');
    setAddSourceModal(false);
    notify(`Sumber "${item.title}" ditambahkan`);
  };

  const handleAsk = (preset?: string) => {
    const q = (preset ?? queryInput).trim();
    if (!q || checkedSources.length === 0 || isLoading) return;
    setQueryInput('');
    setIsLoading(true);

    window.setTimeout(() => {
      const citations = checkedSources.slice(0, 2).map((src, idx) => ({
        index: idx + 1,
        sourceId: src.id,
        sourceTitle: src.title,
        quote: src.excerpt,
      }));
      const answerText = `Berdasarkan ${checkedSources.length} sumber tercentang: ${citations
        .map((c) => `${c.quote} [${c.index}]`)
        .join(' ')}`;

      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, sender: 'user', text: q },
        { id: `a-${Date.now()}`, sender: 'ai', text: answerText, citations },
      ]);
      setIsLoading(false);
    }, 320);
  };

  const STUDIO_CARDS = [
    { id: 'audio', label: 'Ringkasan Audio', desc: 'Podcast AI 2-host', icon: Mic },
    { id: 'slides', label: 'Slide Presentasi', desc: 'Dek slide ringkas', icon: Layers },
    { id: 'video', label: 'Ringkasan Video', desc: 'Video penjelasan visual', icon: Video },
    { id: 'mindmap', label: 'Peta Pikiran', desc: 'Cabang topik interaktif', icon: BrainCircuit },
    { id: 'report', label: 'Laporan', desc: 'Panduan belajar', icon: FileText },
    { id: 'flashcards', label: 'Kartu tanya jawab', desc: 'Latihan hafalan', icon: BookOpen },
    { id: 'quiz', label: 'Kuis', desc: 'Uji pemahaman (simulasi)', icon: Award },
    { id: 'infographic', label: 'Infografis', desc: 'Ringkasan visual', icon: Sparkles },
  ] as const;

  const SLIDES = [
    { title: 'Slide 1: Kepatuhan Data UU PDP', body: 'Wajib meminta persetujuan eksplisit sebelum memproses data ke alat pihak ketiga.' },
    { title: 'Slide 2: SLA Layanan Pelanggan', body: 'Setiap balasan wajib mencantumkan nomor tiket dan SLA maksimal 1x24 jam.' },
    { title: 'Slide 3: Grounding Sitasi Notebook', body: 'Setiap jawaban terhubung langsung ke sumber tercentang untuk mencegah halusinasi.' },
  ];

  return (
    <div
      className="theme-notebooklm rounded-2xl overflow-hidden border relative"
      style={{
        backgroundColor: 'var(--nlm-page-bg)',
        color: 'var(--nlm-text-primary)',
        borderColor: 'var(--nlm-outline)',
        fontFamily: 'var(--nlm-font-sans)',
      }}
    >
      {/* Header Bar */}
      <header
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{ backgroundColor: 'var(--nlm-surface)', borderColor: 'var(--nlm-outline)' }}
      >
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-4 h-4" style={{ color: 'var(--nlm-accent)' }} />
          <span className="font-semibold">Gemini Notebook</span>
          <span
            className="px-1.5 py-0.5 rounded text-[10px] font-semibold"
            style={{ backgroundColor: 'var(--nlm-accent-container)', color: 'var(--nlm-accent-on-container)' }}
          >
            PRO
          </span>
          <span className="hidden sm:inline" style={{ color: 'var(--nlm-text-secondary)' }}>
            · {notebookTitle}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNewNotebookModal(true)}
            className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full border text-xs flex items-center gap-1"
            style={{ borderColor: 'var(--nlm-outline)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Buat notebook</span>
          </button>
        </div>
      </header>

      {/* 3-Column Layout: Sumber / Chat / Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
        {/* Kolom 1: Sumber */}
        <section
          aria-label="Sumber"
          className={`${sourcesCollapsed ? 'lg:col-span-1' : 'lg:col-span-3'} border-b lg:border-b-0 lg:border-r p-3.5 flex flex-col gap-3`}
          style={{ backgroundColor: 'var(--nlm-surface)', borderColor: 'var(--nlm-outline)' }}
        >
          <div className="flex items-center justify-between">
            {!sourcesCollapsed && <h2 className="text-sm font-semibold">Sumber</h2>}
            <button
              type="button"
              onClick={() => setSourcesCollapsed((v) => !v)}
              aria-label="Ciutkan panel sumber"
              className="min-h-[44px] sm:min-h-[32px] min-w-[44px] sm:min-w-[32px] flex items-center justify-center rounded-full"
              style={{ color: 'var(--nlm-text-secondary)' }}
            >
              <PanelLeft className="w-4 h-4" />
            </button>
          </div>

          {!sourcesCollapsed && (
            <>
              <button
                type="button"
                onClick={() => setAddSourceModal(true)}
                className="w-full min-h-[44px] sm:min-h-[38px] px-3 rounded-full border text-xs font-medium flex items-center justify-center gap-1.5"
                style={{ borderColor: 'var(--nlm-outline)', color: 'var(--nlm-accent)' }}
              >
                <Plus className="w-4 h-4" />
                <span>Tambah sumber</span>
              </button>

              <label className="flex items-center justify-between text-xs px-1 cursor-pointer">
                <span>Pilih semua sumber</span>
                <input
                  type="checkbox"
                  checked={allChecked}
                  onChange={toggleAllSources}
                  aria-label="Pilih semua sumber"
                />
              </label>

              <div className="space-y-2 overflow-y-auto">
                {sources.map((src) => (
                  <label
                    key={src.id}
                    className="p-2.5 rounded-xl border flex items-start justify-between gap-2 text-xs cursor-pointer"
                    style={{
                      backgroundColor: 'var(--nlm-surface-container)',
                      borderColor: src.checked ? 'var(--nlm-accent)' : 'var(--nlm-outline)',
                    }}
                  >
                    <div className="min-w-0">
                      <div className="font-medium truncate">{src.title}</div>
                      <div className="text-[10px]" style={{ color: 'var(--nlm-text-secondary)' }}>
                        {src.type}
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={src.checked}
                      onChange={() => toggleSource(src.id)}
                      aria-label={`Pilih ${src.title}`}
                    />
                  </label>
                ))}
              </div>
            </>
          )}
        </section>

        {/* Kolom 2: Chat dengan Sitasi */}
        <section
          aria-label="Chat Notebook"
          className={`${
            sourcesCollapsed && studioCollapsed
              ? 'lg:col-span-10'
              : sourcesCollapsed || studioCollapsed
              ? 'lg:col-span-7'
              : 'lg:col-span-5'
          } p-4 flex flex-col justify-between gap-3 border-b lg:border-b-0 lg:border-r`}
          style={{ borderColor: 'var(--nlm-outline)' }}
        >
          {messages.length === 0 ? (
            <div className="my-auto space-y-4">
              <div className="space-y-1.5">
                <h2 className="text-base font-semibold">{notebookTitle}</h2>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--nlm-text-secondary)' }}>
                  Ajukan pertanyaan hanya berdasarkan {checkedSources.length} sumber yang dicentang. Setiap jawaban menyertakan sitasi bernomor yang dapat diklik.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {[
                  'Apa kewajiban persetujuan data menurut UU PDP?',
                  'Berapa batas waktu SLA balasan keluhan pelanggan?',
                ].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={checkedSources.length === 0}
                    onClick={() => handleAsk(prompt)}
                    className="p-2.5 rounded-xl border text-left text-xs disabled:opacity-40"
                    style={{ backgroundColor: 'var(--nlm-surface)', borderColor: 'var(--nlm-outline)' }}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className="p-3 rounded-2xl text-xs leading-relaxed space-y-2"
                  style={{
                    backgroundColor: m.sender === 'user' ? 'var(--nlm-surface-elevated)' : 'var(--nlm-surface)',
                  }}
                >
                  <div>{m.text}</div>
                  {m.citations && m.citations.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {m.citations.map((cit) => (
                        <button
                          key={cit.index}
                          type="button"
                          onClick={() => setActiveCitation({ title: cit.sourceTitle, quote: cit.quote })}
                          className="px-2.5 py-1 rounded-full text-[11px] font-medium"
                          style={{
                            backgroundColor: 'var(--nlm-accent-container)',
                            color: 'var(--nlm-accent-on-container)',
                          }}
                        >
                          {cit.index}: {cit.sourceTitle}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          setSavedNotesCount((c) => c + 1);
                          notify('Jawaban disimpan ke catatan');
                        }}
                        className="px-2.5 py-1 rounded-full border text-[11px]"
                        style={{ borderColor: 'var(--nlm-outline)' }}
                      >
                        Simpan ke catatan ({savedNotesCount})
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="text-xs animate-pulse" style={{ color: 'var(--nlm-text-secondary)' }}>
                  Menelaah {checkedSources.length} sumber...
                </div>
              )}
            </div>
          )}

          {/* Query Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAsk();
            }}
            className="p-3 rounded-2xl border space-y-2"
            style={{ backgroundColor: 'var(--nlm-surface)', borderColor: 'var(--nlm-outline)' }}
          >
            <textarea
              rows={2}
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder={
                checkedSources.length === 0
                  ? 'Centang minimal 1 sumber untuk bertanya...'
                  : 'Kotak kueri: tanya berdasarkan sumber tercentang'
              }
              aria-label="Kotak kueri"
              className="w-full resize-none bg-transparent text-xs"
            />
            <div className="flex items-center justify-between text-xs">
              <span style={{ color: 'var(--nlm-text-secondary)' }}>{checkedSources.length} sumber</span>
              <button
                type="submit"
                disabled={!queryInput.trim() || checkedSources.length === 0 || isLoading}
                aria-label="Kirim"
                className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full font-medium flex items-center gap-1 disabled:opacity-40"
                style={{ backgroundColor: 'var(--nlm-accent)', color: 'var(--nlm-page-bg)' }}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim</span>
              </button>
            </div>
          </form>
        </section>

        {/* Kolom 3: Studio */}
        <section
          aria-label="Studio"
          className={`${studioCollapsed ? 'lg:col-span-1' : 'lg:col-span-4'} p-3.5 flex flex-col gap-3`}
          style={{ backgroundColor: 'var(--nlm-surface)' }}
        >
          <div className="flex items-center justify-between">
            {!studioCollapsed && <h2 className="text-sm font-semibold">Studio</h2>}
            <button
              type="button"
              onClick={() => setStudioCollapsed((v) => !v)}
              aria-label="Ciutkan panel studio"
              className="min-h-[44px] sm:min-h-[32px] min-w-[44px] sm:min-w-[32px] flex items-center justify-center rounded-full"
              style={{ color: 'var(--nlm-text-secondary)' }}
            >
              <PanelRight className="w-4 h-4" />
            </button>
          </div>

          {!studioCollapsed && (
            <>
              <div className="grid grid-cols-2 gap-2">
                {STUDIO_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      disabled={checkedSources.length === 0}
                      onClick={() => {
                        if (card.id === 'audio' || card.id === 'video' || card.id === 'mindmap' || card.id === 'slides') {
                          setActiveStudioOutput(card.id);
                        } else if (card.id === 'quiz') {
                          setActiveStudioOutput('error');
                        } else {
                          notify(`Membuat ${card.label} dari ${checkedSources.length} sumber`);
                        }
                      }}
                      className="p-2.5 rounded-xl border text-left space-y-1 disabled:opacity-40"
                      style={{
                        backgroundColor: 'var(--nlm-surface-container)',
                        borderColor:
                          activeStudioOutput === card.id ? 'var(--nlm-accent)' : 'var(--nlm-outline)',
                      }}
                    >
                      <Icon className="w-4 h-4" style={{ color: 'var(--nlm-accent)' }} />
                      <div className="text-xs font-medium">{card.label}</div>
                      <div className="text-[10px]" style={{ color: 'var(--nlm-text-secondary)' }}>
                        {card.desc}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Studio Output Viewer */}
              {!activeStudioOutput && (
                <div
                  className="p-3 rounded-xl border text-xs text-center mt-1"
                  style={{ borderColor: 'var(--nlm-outline)', color: 'var(--nlm-text-secondary)' }}
                >
                  Output studio akan disimpan di sini. Klik salah satu kartu di atas setelah memilih sumber.
                </div>
              )}

              {activeStudioOutput === 'audio' && (
                <div
                  className="p-3 rounded-xl border space-y-2.5 text-xs"
                  style={{ backgroundColor: 'var(--nlm-surface-container)', borderColor: 'var(--nlm-accent)' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Ringkasan Audio (2 Host AI)</span>
                    <button
                      type="button"
                      onClick={() =>
                        setAudioLang((l) => (l === 'Bahasa Indonesia' ? 'English' : 'Bahasa Indonesia'))
                      }
                      className="px-2 py-0.5 rounded-full border text-[10px]"
                      style={{ borderColor: 'var(--nlm-outline)' }}
                    >
                      {audioLang}
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAudioPlaying((p) => !p)}
                      className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full flex items-center gap-1.5 font-medium"
                      style={{ backgroundColor: 'var(--nlm-accent)', color: 'var(--nlm-page-bg)' }}
                    >
                      {audioPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      <span>{audioPlaying ? 'Jeda' : 'Putar Podcast'}</span>
                    </button>
                    <span style={{ color: 'var(--nlm-text-secondary)' }}>04:12 · {checkedSources.length} sumber</span>
                  </div>
                </div>
              )}

              {activeStudioOutput === 'video' && (
                <div
                  className="p-3 rounded-xl border space-y-2 text-xs"
                  style={{ backgroundColor: 'var(--nlm-surface-container)', borderColor: 'var(--nlm-accent)' }}
                >
                  <div className="font-semibold">Ringkasan Video (Slide Bernarasi)</div>
                  <div
                    className="p-4 rounded-lg border text-center space-y-1"
                    style={{ backgroundColor: 'var(--nlm-page-bg)', borderColor: 'var(--nlm-outline)' }}
                  >
                    <Video className="w-6 h-6 mx-auto" style={{ color: 'var(--nlm-accent)' }} />
                    <div className="font-medium">Visualisasi Kepatuhan &amp; SLA</div>
                    <div className="text-[11px]" style={{ color: 'var(--nlm-text-secondary)' }}>
                      Narasi otomatis berdasarkan {checkedSources.length} sumber
                    </div>
                  </div>
                </div>
              )}

              {activeStudioOutput === 'mindmap' && (
                <div
                  className="p-3 rounded-xl border space-y-2 text-xs"
                  style={{ backgroundColor: 'var(--nlm-surface-container)', borderColor: 'var(--nlm-accent)' }}
                >
                  <div className="font-semibold">Peta Pikiran (Klik node untuk tanya Chat)</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['UU PDP', 'SLA 24 Jam', 'Grounded RAG'].map((node) => (
                      <button
                        key={node}
                        type="button"
                        onClick={() => {
                          setExpandedNode(node);
                          handleAsk(`Jelaskan topik ${node} dari sumber tercentang`);
                        }}
                        className="px-2.5 py-1.5 rounded-full border text-[11px]"
                        style={{
                          backgroundColor: expandedNode === node ? 'var(--nlm-accent-container)' : 'transparent',
                          borderColor: 'var(--nlm-outline)',
                        }}
                      >
                        {node}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeStudioOutput === 'slides' && (
                <div
                  className="p-3 rounded-xl border space-y-2 text-xs"
                  style={{ backgroundColor: 'var(--nlm-surface-container)', borderColor: 'var(--nlm-accent)' }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold">Slide Presentasi ({slideIdx + 1}/{SLIDES.length})</span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                        className="px-2 py-0.5 rounded border"
                        style={{ borderColor: 'var(--nlm-outline)' }}
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={() => setSlideIdx((i) => Math.min(SLIDES.length - 1, i + 1))}
                        className="px-2 py-0.5 rounded border"
                        style={{ borderColor: 'var(--nlm-outline)' }}
                      >
                        →
                      </button>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--nlm-page-bg)', borderColor: 'var(--nlm-outline)' }}>
                    <div className="font-semibold mb-1">{SLIDES[slideIdx].title}</div>
                    <p style={{ color: 'var(--nlm-text-secondary)' }}>{SLIDES[slideIdx].body}</p>
                  </div>
                </div>
              )}

              {activeStudioOutput === 'error' && (
                <div
                  className="p-3 rounded-xl border text-xs flex items-start gap-2"
                  style={{ borderColor: 'var(--nlm-error)', color: 'var(--nlm-error)' }}
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Pembuatan kuis gagal (simulasi state error). Coba buat yang baru.</span>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* Modal Detail Sitasi */}
      {activeCitation && (
        <ReplicaModalShell
          onClose={() => setActiveCitation(null)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--nlm-surface)',
            borderColor: 'var(--nlm-outline)',
            color: 'var(--nlm-text-primary)',
          }}
        >
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">{activeCitation.title}</h3>
              <button type="button" onClick={() => setActiveCitation(null)} aria-label="Tutup">
                <X className="w-4 h-4" />
              </button>
            </div>
            <blockquote className="p-3 rounded-xl border italic" style={{ borderColor: 'var(--nlm-outline)' }}>
              "{activeCitation.quote}"
            </blockquote>
          </div>
        </ReplicaModalShell>
      )}

      {/* Modal Tambah Sumber */}
      {addSourceModal && (
        <ReplicaModalShell
          onClose={() => setAddSourceModal(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--nlm-surface)',
            borderColor: 'var(--nlm-outline)',
            color: 'var(--nlm-text-primary)',
          }}
        >
          <form onSubmit={handleAddSource} className="space-y-3 text-xs">
            <h3 className="text-sm font-semibold">Tambah Sumber</h3>
            <input
              type="text"
              required
              value={newSourceTitle}
              onChange={(e) => setNewSourceTitle(e.target.value)}
              placeholder="Nama file PDF atau URL web (https://...)"
              aria-label="Judul atau URL sumber"
              className="w-full min-h-[44px] sm:min-h-[38px] px-3 rounded-xl border bg-transparent"
              style={{ borderColor: 'var(--nlm-outline)' }}
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setAddSourceModal(false)} className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full border" style={{ borderColor: 'var(--nlm-outline)' }}>
                Batalkan
              </button>
              <button type="submit" className="min-h-[44px] sm:min-h-[34px] px-3.5 rounded-full font-semibold" style={{ backgroundColor: 'var(--nlm-accent)', color: 'var(--nlm-page-bg)' }}>
                Tambahkan
              </button>
            </div>
          </form>
        </ReplicaModalShell>
      )}

      {/* Modal Buat Notebook */}
      {newNotebookModal && (
        <ReplicaModalShell
          onClose={() => setNewNotebookModal(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--nlm-surface)',
            borderColor: 'var(--nlm-outline)',
            color: 'var(--nlm-text-primary)',
          }}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newNotebookName.trim()) return;
              setNotebookTitle(newNotebookName.trim());
              setMessages([]);
              setNewNotebookName('');
              setNewNotebookModal(false);
              notify('Notebook baru dibuat');
            }}
            className="space-y-3 text-xs"
          >
            <h3 className="text-sm font-semibold">Buat Notebook Baru</h3>
            <input
              type="text"
              required
              value={newNotebookName}
              onChange={(e) => setNewNotebookName(e.target.value)}
              placeholder="Judul notebook..."
              className="w-full min-h-[44px] sm:min-h-[38px] px-3 rounded-xl border bg-transparent"
              style={{ borderColor: 'var(--nlm-outline)' }}
            />
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setNewNotebookModal(false)} className="min-h-[44px] sm:min-h-[34px] px-3 rounded-full border" style={{ borderColor: 'var(--nlm-outline)' }}>
                Batalkan
              </button>
              <button type="submit" className="min-h-[44px] sm:min-h-[34px] px-3.5 rounded-full font-semibold" style={{ backgroundColor: 'var(--nlm-accent)', color: 'var(--nlm-page-bg)' }}>
                Buat
              </button>
            </div>
          </form>
        </ReplicaModalShell>
      )}

      {toast && (
        <div
          role="status"
          className="absolute bottom-3 right-3 z-40 px-3 py-2 rounded-full border text-xs"
          style={{ backgroundColor: 'var(--nlm-surface)', borderColor: 'var(--nlm-outline)', color: 'var(--nlm-accent)' }}
        >
          {toast}
        </div>
      )}
    </div>
  );
};
