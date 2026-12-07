import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Plus,
  Search,
  Trash2,
  Save,
  Download,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Code2,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Undo2,
  Redo2,
  Minus,
  FileText,
  NotebookPen,
  CheckCircle2,
  Cloud,
  Loader2,
  ChevronDown,
  LayoutTemplate,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import { CourseModule, UserLearningNote } from '../types';
import { useEscapeKey } from '../hooks/useEscapeKey';
import {
  exportNoteAsMarkdown,
  exportNoteAsPdf,
  exportNoteAsWord,
  getNotePlainStats,
  sanitizeNoteHtml,
} from '../lib/noteExport';

interface NotesModalProps {
  isOpen: boolean;
  onClose: () => void;
  notes: UserLearningNote[];
  modules: CourseModule[];
  initialModuleId?: number | null;
  authorName?: string;
  onUpsertNote: (note: UserLearningNote) => void;
  onDeleteNote: (noteId: string) => void;
  onSyncDatabase: () => Promise<'cloud' | 'local' | 'error'>;
}

type ExportFormat = 'doc' | 'pdf' | 'md';
type ToolbarIcon = React.ComponentType<{ className?: string }>;
type ToolbarItem = {
  id: string;
  title: string;
  icon: ToolbarIcon;
  cmd?: string;
  blockTag?: 'BLOCKQUOTE' | 'PRE';
  toggleable?: boolean;
};

const EXPORT_OPTIONS: { format: ExportFormat; label: string; ext: string }[] = [
  { format: 'doc', label: 'Microsoft Word', ext: '.doc' },
  { format: 'pdf', label: 'Dokumen PDF', ext: '.pdf' },
  { format: 'md', label: 'Markdown', ext: '.md' },
];

const TOOLBAR_GROUPS: ToolbarItem[][] = [
  [
    { id: 'bold', cmd: 'bold', title: 'Tebal (Ctrl+B)', icon: Bold, toggleable: true },
    { id: 'italic', cmd: 'italic', title: 'Miring (Ctrl+I)', icon: Italic, toggleable: true },
    { id: 'underline', cmd: 'underline', title: 'Garis Bawah (Ctrl+U)', icon: Underline, toggleable: true },
    { id: 'strikeThrough', cmd: 'strikeThrough', title: 'Coret', icon: Strikethrough, toggleable: true },
  ],
  [
    { id: 'justifyLeft', cmd: 'justifyLeft', title: 'Rata Kiri', icon: AlignLeft, toggleable: true },
    { id: 'justifyCenter', cmd: 'justifyCenter', title: 'Rata Tengah', icon: AlignCenter, toggleable: true },
    { id: 'justifyRight', cmd: 'justifyRight', title: 'Rata Kanan', icon: AlignRight, toggleable: true },
  ],
  [
    { id: 'insertUnorderedList', cmd: 'insertUnorderedList', title: 'Daftar Poin', icon: List, toggleable: true },
    { id: 'insertOrderedList', cmd: 'insertOrderedList', title: 'Daftar Bernomor', icon: ListOrdered, toggleable: true },
    { id: 'blockquote', blockTag: 'BLOCKQUOTE', title: 'Kutipan', icon: Quote, toggleable: true },
    { id: 'pre', blockTag: 'PRE', title: 'Blok Kode / Prompt', icon: Code2, toggleable: true },
    { id: 'insertHorizontalRule', cmd: 'insertHorizontalRule', title: 'Garis Pemisah', icon: Minus },
  ],
  [
    { id: 'undo', cmd: 'undo', title: 'Undo', icon: Undo2 },
    { id: 'redo', cmd: 'redo', title: 'Redo', icon: Redo2 },
  ],
];

const STUDY_TEMPLATE_HTML = `
<h2>Ringkasan Konsep Utama</h2>
<p>Tuliskan inti pemahaman Anda dari materi ini dengan bahasa sendiri...</p>
<h2>Poin Kunci &amp; Istilah Penting</h2>
<ul>
  <li><strong>Konsep 1:</strong> ...</li>
  <li><strong>Konsep 2:</strong> ...</li>
</ul>
<h2>Contoh Prompt / Praktik yang Dicoba</h2>
<pre>[Role]: ...
[Context]: ...
[Task]: ...</pre>
<h2>Pertanyaan atau Rencana Terapkan</h2>
<p>Langkah lanjut yang ingin dicoba di pekerjaan/proyek: ...</p>
`.trim();

function createBlankNote(moduleId: number | null, modules: CourseModule[]): UserLearningNote {
  const mod = moduleId ? modules.find((m) => m.id === moduleId) : null;
  return {
    id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    moduleId,
    title: mod ? `Catatan Modul ${mod.id}: ${mod.title}` : 'Catatan Belajar Baru',
    contentHtml: '',
    updatedAt: new Date().toISOString(),
  };
}

export const NotesModal: React.FC<NotesModalProps> = ({
  isOpen,
  onClose,
  notes,
  modules,
  initialModuleId = null,
  authorName,
  onUpsertNote,
  onDeleteNote,
  onSyncDatabase,
}) => {
  useEscapeKey(isOpen, onClose);

  const visibleNotes = useMemo(
    () =>
      notes
        .filter((n) => !n.deleted)
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    [notes]
  );

  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterModule, setFilterModule] = useState<'all' | 'general' | number>('all');
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [syncState, setSyncState] = useState<'idle' | 'saving' | 'cloud' | 'local' | 'error'>('idle');
  const [lastSyncTime, setLastSyncTime] = useState<string>('');
  const [mobilePane, setMobilePane] = useState<'list' | 'editor'>('editor');
  const [activeFormats, setActiveFormats] = useState<Record<string, boolean>>({});
  const [currentBlock, setCurrentBlock] = useState<'P' | 'H1' | 'H2' | 'BLOCKQUOTE' | 'PRE'>('P');

  const editorRef = useRef<HTMLDivElement | null>(null);
  const exportMenuRef = useRef<HTMLDivElement | null>(null);
  const loadedNoteIdRef = useRef<string | null>(null);

  const refreshFormatState = useCallback(() => {
    if (!isOpen || !editorRef.current) return;
    const sel = document.getSelection();
    if (!sel || !sel.anchorNode || !editorRef.current.contains(sel.anchorNode)) return;

    const nextFormats: Record<string, boolean> = {};
    for (const group of TOOLBAR_GROUPS) {
      for (const item of group) {
        if (item.toggleable && item.cmd) {
          try {
            nextFormats[item.id] = document.queryCommandState(item.cmd);
          } catch {
            nextFormats[item.id] = false;
          }
        }
      }
    }

    let blockVal = 'P';
    try {
      const rawBlock = (document.queryCommandValue('formatBlock') || '')
        .replace(/[<>]/g, '')
        .toUpperCase();
      if (rawBlock === 'H1' || rawBlock === 'H2' || rawBlock === 'BLOCKQUOTE' || rawBlock === 'PRE') {
        blockVal = rawBlock;
      }
    } catch {
      blockVal = 'P';
    }
    nextFormats.blockquote = blockVal === 'BLOCKQUOTE';
    nextFormats.pre = blockVal === 'PRE';

    setActiveFormats(nextFormats);
    setCurrentBlock(blockVal as 'P' | 'H1' | 'H2' | 'BLOCKQUOTE' | 'PRE');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleSelectionChange = () => refreshFormatState();
    document.addEventListener('selectionchange', handleSelectionChange);
    return () => document.removeEventListener('selectionchange', handleSelectionChange);
  }, [isOpen, refreshFormatState]);

  useEffect(() => {
    if (!isOpen) {
      setExportMenuOpen(false);
      setExportError(null);
      loadedNoteIdRef.current = null;
      return;
    }

    if (initialModuleId) {
      setFilterModule(initialModuleId);
      const existingForModule = visibleNotes.find((n) => n.moduleId === initialModuleId);
      if (existingForModule) {
        setSelectedNoteId(existingForModule.id);
      } else {
        const fresh = createBlankNote(initialModuleId, modules);
        onUpsertNote(fresh);
        setSelectedNoteId(fresh.id);
      }
      setMobilePane('editor');
    } else {
      setFilterModule('all');
      if (visibleNotes.length > 0) {
        setSelectedNoteId((prev) =>
          prev && visibleNotes.some((n) => n.id === prev) ? prev : visibleNotes[0].id
        );
      } else {
        const fresh = createBlankNote(null, modules);
        onUpsertNote(fresh);
        setSelectedNoteId(fresh.id);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialModuleId]);

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visibleNotes.filter((n) => {
      if (filterModule === 'general' && n.moduleId !== null) return false;
      if (typeof filterModule === 'number' && n.moduleId !== filterModule) return false;
      if (!q) return true;
      const stats = getNotePlainStats(n.contentHtml);
      return n.title.toLowerCase().includes(q) || stats.preview.toLowerCase().includes(q);
    });
  }, [visibleNotes, filterModule, searchQuery]);

  const activeNote = useMemo(
    () => visibleNotes.find((n) => n.id === selectedNoteId) || filteredNotes[0] || visibleNotes[0] || null,
    [visibleNotes, filteredNotes, selectedNoteId]
  );

  // Hydrate contentEditable DOM only when switching active note
  useEffect(() => {
    if (!isOpen || !editorRef.current) return;
    if (!activeNote) {
      editorRef.current.innerHTML = '';
      loadedNoteIdRef.current = null;
      return;
    }
    if (loadedNoteIdRef.current !== activeNote.id) {
      editorRef.current.innerHTML = sanitizeNoteHtml(activeNote.contentHtml);
      loadedNoteIdRef.current = activeNote.id;
      setExportError(null);
      setActiveFormats({});
      setCurrentBlock('P');
    }
  }, [isOpen, activeNote]);

  // Close export dropdown on outside click
  useEffect(() => {
    if (!exportMenuOpen) return;
    const handleOutside = (e: PointerEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleOutside);
    return () => document.removeEventListener('pointerdown', handleOutside);
  }, [exportMenuOpen]);

  if (!isOpen) return null;

  const getModuleLabel = (moduleId: number | null) => {
    if (!moduleId) return 'Catatan Umum';
    const mod = modules.find((m) => m.id === moduleId);
    return mod ? `Modul ${mod.id}: ${mod.title}` : `Modul ${moduleId}`;
  };

  const patchActiveNote = (patch: Partial<UserLearningNote>) => {
    if (!activeNote) return;
    onUpsertNote({
      ...activeNote,
      ...patch,
      updatedAt: new Date().toISOString(),
    });
    setSyncState('idle');
  };

  const commitEditorHtml = () => {
    if (!activeNote || !editorRef.current) return;
    patchActiveNote({ contentHtml: sanitizeNoteHtml(editorRef.current.innerHTML) });
  };

  const handleCreateNote = () => {
    const defaultMod = typeof filterModule === 'number' ? filterModule : null;
    const fresh = createBlankNote(defaultMod, modules);
    onUpsertNote(fresh);
    setSelectedNoteId(fresh.id);
    setMobilePane('editor');
    setSyncState('idle');
    setExportError(null);
    setTimeout(() => editorRef.current?.focus(), 40);
  };

  const handleDeleteNote = (noteId: string) => {
    onDeleteNote(noteId);
    if (activeNote?.id === noteId) {
      const remaining = visibleNotes.filter((n) => n.id !== noteId);
      if (remaining.length > 0) {
        setSelectedNoteId(remaining[0].id);
      } else {
        const fresh = createBlankNote(null, modules);
        onUpsertNote(fresh);
        setSelectedNoteId(fresh.id);
      }
    }
    setSyncState('idle');
  };

  const execFormat = (command: string, value?: string) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(command, false, value);
    commitEditorHtml();
    refreshFormatState();
  };

  const insertBlockTag = (tagName: 'P' | 'H1' | 'H2' | 'BLOCKQUOTE' | 'PRE') => {
    execFormat('formatBlock', `<${tagName}>`);
  };

  const handleInsertTemplate = () => {
    if (!editorRef.current || !activeNote) return;
    editorRef.current.focus();
    const currentText = (editorRef.current.textContent || '').trim();
    editorRef.current.innerHTML = currentText
      ? `${editorRef.current.innerHTML}<hr />${STUDY_TEMPLATE_HTML}`
      : STUDY_TEMPLATE_HTML;
    commitEditorHtml();
    refreshFormatState();
  };

  const handleManualSaveToDatabase = async () => {
    commitEditorHtml();
    setSyncState('saving');
    const result = await onSyncDatabase();
    setSyncState(result);
    setLastSyncTime(
      new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    );
  };

  const handleExport = async (format: ExportFormat) => {
    if (!activeNote) return;
    const latestNote: UserLearningNote = editorRef.current
      ? { ...activeNote, contentHtml: sanitizeNoteHtml(editorRef.current.innerHTML) }
      : activeNote;
    const modLabel = getModuleLabel(latestNote.moduleId);
    setExportMenuOpen(false);
    setExportError(null);

    try {
      if (format === 'md') exportNoteAsMarkdown(latestNote, modLabel);
      else if (format === 'doc') exportNoteAsWord(latestNote, modLabel, authorName);
      else {
        setIsExportingPdf(true);
        await exportNoteAsPdf(latestNote, modLabel, authorName);
      }
    } catch (err) {
      console.error('Export note failed:', err);
      setExportError(
        format === 'pdf'
          ? 'Gagal membuat file PDF. Coba unduh format Word (.doc) atau Markdown (.md).'
          : 'Gagal mengunduh file catatan. Silakan coba lagi.'
      );
    } finally {
      setIsExportingPdf(false);
    }
  };

  const activeStats = activeNote
    ? getNotePlainStats(activeNote.contentHtml)
    : { words: 0, chars: 0, preview: '' };

  const hasActiveFilter = searchQuery.trim() !== '' || filterModule !== 'all';

  const toolbarBtnClass = (isActive?: boolean) =>
    `min-h-[44px] min-w-[44px] px-2 rounded-lg border inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C] ${
      isActive
        ? 'bg-amber-50 dark:bg-amber-950/60 border-[#A94F00]/50 dark:border-[#FFC15C]/50 text-[#A94F00] dark:text-[#FFC15C]'
        : 'border-transparent hover:border-[#D7DEE7] dark:hover:border-[#344154] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-[#17212F] dark:text-[#F1F5F9]'
    }`;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#17212F]/70 flex items-center justify-center p-2 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Catatan Pembelajaran"
    >
      <div className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] max-w-6xl w-full h-[90dvh] max-h-[860px] flex flex-col overflow-hidden shadow-xl text-[#17212F] dark:text-[#F1F5F9]">
        {/* Modal Top Bar */}
        <div className="px-4 sm:px-6 py-3 border-b border-[#D7DEE7] dark:border-[#344154] flex flex-wrap items-center justify-between gap-3 bg-[#F8FAFC] dark:bg-[#111722] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center text-[#A94F00] dark:text-[#FFC15C] shrink-0">
              <NotebookPen className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-[#17212F] dark:text-white truncate">
                Catatan Hasil Pembelajaran
              </h2>
              <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8] truncate">
                Editor ringkas ala Word · Tersimpan otomatis ke akun &amp; siap ekspor Markdown, Word, PDF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile view toggle */}
            <div className="flex lg:hidden rounded-xl border border-[#D7DEE7] dark:border-[#344154] overflow-hidden text-xs font-bold">
              <button
                type="button"
                onClick={() => setMobilePane('list')}
                className={`min-h-[44px] px-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A94F00] ${
                  mobilePane === 'list'
                    ? 'bg-[#FFB034] text-[#17212F]'
                    : 'bg-white dark:bg-[#1A2230] text-[#475569] dark:text-[#C0CAD8]'
                }`}
              >
                Daftar ({visibleNotes.length})
              </button>
              <button
                type="button"
                onClick={() => setMobilePane('editor')}
                className={`min-h-[44px] px-3 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#A94F00] ${
                  mobilePane === 'editor'
                    ? 'bg-[#FFB034] text-[#17212F]'
                    : 'bg-white dark:bg-[#1A2230] text-[#475569] dark:text-[#C0CAD8]'
                }`}
              >
                Editor
              </button>
            </div>

            {/* Save to Database button */}
            <button
              type="button"
              onClick={handleManualSaveToDatabase}
              disabled={syncState === 'saving'}
              className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 disabled:opacity-60 text-[#17212F] font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
            >
              {syncState === 'saving' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Save className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">
                {syncState === 'saving' ? 'Menyimpan...' : 'Simpan ke Database'}
              </span>
              <span className="sm:hidden">Simpan</span>
            </button>

            {/* Download dropdown */}
            <div ref={exportMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setExportMenuOpen((o) => !o)}
                disabled={!activeNote || isExportingPdf}
                aria-expanded={exportMenuOpen}
                aria-haspopup="menu"
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-xs font-bold text-[#17212F] dark:text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
              >
                {isExportingPdf ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1]" />
                )}
                <span>Unduh</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {exportMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 mt-1.5 w-52 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] shadow-lg py-1 z-30 text-xs"
                >
                  {EXPORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.format}
                      type="button"
                      role="menuitem"
                      onClick={() => handleExport(opt.format)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-left hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] flex items-center justify-between cursor-pointer font-semibold focus:outline-none focus-visible:bg-[#F8FAFC] dark:focus-visible:bg-[#222D3D]"
                    >
                      <span>{opt.label}</span>
                      <span className="font-mono text-[11px] text-[#475569] dark:text-[#C0CAD8]">
                        {opt.ext}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              aria-label="Tutup modal catatan"
              onClick={onClose}
              className="min-h-[44px] min-w-[44px] rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Inline Export Error Feedback */}
        {exportError && (
          <div
            role="alert"
            className="px-4 sm:px-6 py-2.5 bg-rose-50 dark:bg-rose-950/50 border-b border-[#B42335]/30 flex items-center justify-between gap-3 text-xs text-[#B42335] dark:text-[#FDA4AF] font-semibold shrink-0"
          >
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{exportError}</span>
            </div>
            <button
              type="button"
              onClick={() => setExportError(null)}
              aria-label="Tutup pesan error ekspor"
              className="min-h-[44px] px-3 rounded-lg hover:bg-rose-100 dark:hover:bg-rose-900/40 focus-visible:outline-2 focus-visible:outline-[#B42335] cursor-pointer shrink-0"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Main 2-Pane Body */}
        <div className="flex-1 min-h-0 flex overflow-hidden">
          {/* Left Sidebar: Notes List */}
          <aside
            className={`${
              mobilePane === 'list' ? 'flex' : 'hidden'
            } lg:flex w-full lg:w-72 xl:w-80 border-r border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] flex-col shrink-0 min-h-0`}
          >
            <div className="p-3 space-y-2.5 border-b border-[#D7DEE7] dark:border-[#344154]">
              <button
                type="button"
                onClick={handleCreateNote}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#17212F] dark:bg-[#FFB034] text-white dark:text-[#17212F] font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
              >
                <Plus className="w-4 h-4" />
                <span>Catatan Baru</span>
              </button>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#475569] dark:text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari judul atau isi..."
                  aria-label="Cari catatan"
                  className="w-full min-h-[44px] pl-8 pr-3 py-2 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-xs text-[#17212F] dark:text-white placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
                />
              </div>

              <select
                aria-label="Filter modul catatan"
                value={filterModule === 'all' ? 'all' : filterModule === 'general' ? 'general' : String(filterModule)}
                onChange={(e) => {
                  const v = e.target.value;
                  setFilterModule(v === 'all' ? 'all' : v === 'general' ? 'general' : Number(v));
                }}
                className="w-full min-h-[44px] px-2.5 py-2 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-xs font-semibold text-[#17212F] dark:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
              >
                <option value="all">Semua Catatan ({visibleNotes.length})</option>
                <option value="general">Catatan Umum</option>
                {modules.map((m) => (
                  <option key={m.id} value={m.id}>
                    Modul {m.id}: {m.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
              {filteredNotes.length === 0 ? (
                <div className="text-center py-8 px-4 space-y-3">
                  <FileText className="w-7 h-7 text-[#64748B] dark:text-[#94A3B8] mx-auto" />
                  <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
                    Belum ada catatan yang cocok.
                  </p>
                  <div className="flex flex-col gap-2 pt-1">
                    {hasActiveFilter && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setFilterModule('all');
                        }}
                        className="min-h-[44px] px-3 py-2 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-xs font-bold text-[#17212F] dark:text-white inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#F5F6F7] dark:hover:bg-[#222D3D]"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Filter</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleCreateNote}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-[#FFB034] text-[#17212F] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-amber-400"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Buat Catatan Baru</span>
                    </button>
                  </div>
                </div>
              ) : (
                filteredNotes.map((note) => {
                  const isActive = activeNote?.id === note.id;
                  const stats = getNotePlainStats(note.contentHtml);
                  return (
                    <div
                      key={note.id}
                      onClick={() => {
                        setSelectedNoteId(note.id);
                        setMobilePane('editor');
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedNoteId(note.id);
                          setMobilePane('editor');
                        }
                      }}
                      className={`rounded-xl p-3 border text-left transition-colors cursor-pointer space-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C] ${
                        isActive
                          ? 'bg-white dark:bg-[#1A2230] border-[#A94F00] dark:border-[#FFB034] ring-1 ring-[#FFB034]/30'
                          : 'bg-white/70 dark:bg-[#1A2230]/60 border-[#D7DEE7] dark:border-[#344154] hover:border-[#64748B] dark:hover:border-[#94A3B8]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/60 text-[#A94F00] dark:text-[#FFC15C]">
                          {note.moduleId ? `MODUL ${String(note.moduleId).padStart(2, '0')}` : 'UMUM'}
                        </span>
                        <button
                          type="button"
                          aria-label={`Hapus catatan ${note.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteNote(note.id);
                          }}
                          className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-lg text-[#64748B] dark:text-[#94A3B8] hover:text-[#B42335] dark:hover:text-[#FDA4AF] hover:bg-rose-50 dark:hover:bg-rose-950/40 inline-flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B42335]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="text-xs font-bold text-[#17212F] dark:text-white line-clamp-1">
                        {note.title || 'Catatan Tanpa Judul'}
                      </div>
                      <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8] line-clamp-2 leading-snug">
                        {stats.preview || 'Belum ada isi catatan...'}
                      </p>
                      <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                        {new Date(note.updatedAt).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </aside>

          {/* Right Pane: Word-like Rich Text Editor */}
          <main
            className={`${
              mobilePane === 'editor' ? 'flex' : 'hidden'
            } lg:flex flex-1 flex-col min-w-0 min-h-0 bg-[#F5F6F7] dark:bg-[#0D131D]`}
          >
            {activeNote ? (
              <>
                {/* Word-Style Formatting Toolbar */}
                <div className="px-3 sm:px-5 py-2 border-b border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] flex flex-wrap items-center gap-1 shrink-0">
                  <select
                    aria-label="Gaya paragraf"
                    value={currentBlock}
                    onChange={(e) => {
                      const val = e.target.value as 'P' | 'H1' | 'H2' | 'BLOCKQUOTE' | 'PRE';
                      insertBlockTag(val);
                    }}
                    className="min-h-[44px] px-2.5 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] text-xs font-semibold text-[#17212F] dark:text-white cursor-pointer mr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
                  >
                    <option value="P">Paragraf</option>
                    <option value="H1">Judul Besar (H1)</option>
                    <option value="H2">Sub-Judul (H2)</option>
                    <option value="BLOCKQUOTE">Kutipan</option>
                    <option value="PRE">Blok Kode / Prompt</option>
                  </select>

                  {TOOLBAR_GROUPS.map((group, gIdx) => (
                    <React.Fragment key={gIdx}>
                      <div className="h-5 w-px bg-[#D7DEE7] dark:bg-[#344154] mx-0.5" aria-hidden="true" />
                      {group.map((btn) => {
                        const Icon = btn.icon;
                        const isPressed = btn.toggleable ? Boolean(activeFormats[btn.id]) : undefined;
                        return (
                          <button
                            key={btn.id}
                            type="button"
                            title={btn.title}
                            aria-label={btn.title}
                            aria-pressed={isPressed}
                            onClick={() =>
                              btn.blockTag ? insertBlockTag(btn.blockTag) : execFormat(btn.cmd!)
                            }
                            className={toolbarBtnClass(isPressed)}
                          >
                            <Icon className="w-4 h-4" />
                          </button>
                        );
                      })}
                    </React.Fragment>
                  ))}

                  <button
                    type="button"
                    onClick={handleInsertTemplate}
                    className="ml-auto min-h-[44px] px-3 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] hover:border-[#A94F00] dark:hover:border-[#FFB034] text-xs font-bold text-[#17212F] dark:text-[#F1F5F9] inline-flex items-center gap-1.5 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
                  >
                    <LayoutTemplate className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" />
                    <span>Sisipkan Templat</span>
                  </button>
                </div>

                {/* Paper Sheet Canvas */}
                <div className="flex-1 overflow-y-auto p-3 sm:p-6">
                  <div className="max-w-3xl mx-auto min-h-full rounded-2xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] shadow-xs p-5 sm:p-8 flex flex-col gap-4">
                    <div className="space-y-2.5 pb-4 border-b border-[#D7DEE7] dark:border-[#344154]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <select
                          aria-label="Kaitkan dengan modul"
                          value={activeNote.moduleId ? String(activeNote.moduleId) : 'general'}
                          onChange={(e) =>
                            patchActiveNote({
                              moduleId: e.target.value === 'general' ? null : Number(e.target.value),
                            })
                          }
                          className="min-h-[44px] px-3 py-1.5 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] font-mono text-[11px] font-bold text-[#A94F00] dark:text-[#FFC15C] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
                        >
                          <option value="general">Catatan Umum</option>
                          {modules.map((m) => (
                            <option key={m.id} value={m.id}>
                              Modul {String(m.id).padStart(2, '0')} · {m.title}
                            </option>
                          ))}
                        </select>

                        <span className="text-[11px] text-[#475569] dark:text-[#C0CAD8] inline-flex items-center gap-1.5">
                          {syncState === 'cloud' ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1]" />
                              <span>Tersimpan ke Database ({lastSyncTime})</span>
                            </>
                          ) : syncState === 'local' ? (
                            <>
                              <Cloud className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" />
                              <span>Tersimpan di Browser ({lastSyncTime})</span>
                            </>
                          ) : syncState === 'error' ? (
                            <span className="text-[#B42335] dark:text-[#FDA4AF]">
                              Gagal sinkronisasi ke cloud (tersimpan lokal)
                            </span>
                          ) : (
                            <span>Auto-simpan aktif</span>
                          )}
                        </span>
                      </div>

                      <input
                        type="text"
                        value={activeNote.title}
                        onChange={(e) => patchActiveNote({ title: e.target.value })}
                        placeholder="Judul Catatan Pembelajaran..."
                        aria-label="Judul catatan"
                        className="w-full text-xl sm:text-2xl font-extrabold tracking-tight text-[#17212F] dark:text-white bg-transparent border-none rounded-lg px-1 -mx-1 py-0.5 placeholder:text-[#64748B] dark:placeholder:text-[#94A3B8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
                      />
                    </div>

                    <div
                      ref={editorRef}
                      contentEditable
                      suppressContentEditableWarning
                      role="textbox"
                      aria-multiline="true"
                      aria-label="Isi catatan pembelajaran"
                      onInput={commitEditorHtml}
                      onBlur={commitEditorHtml}
                      onKeyUp={refreshFormatState}
                      onMouseUp={refreshFormatState}
                      onFocus={refreshFormatState}
                      data-placeholder="Mulai ketik ringkasan materi, poin penting, contoh prompt, atau klik 'Sisipkan Templat' di toolbar..."
                      className="note-editor-surface font-reading flex-1 min-h-[280px] text-[15px] leading-[1.7] text-[#17212F] dark:text-[#F1F5F9] rounded-lg p-1 -m-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]/60 dark:focus-visible:ring-[#FFC15C]/60"
                    />
                  </div>
                </div>

                {/* Bottom Status Bar */}
                <div className="px-4 sm:px-6 py-2 border-t border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#475569] dark:text-[#C0CAD8] shrink-0">
                  <span className="font-mono tabular-nums">
                    {activeStats.words} kata · {activeStats.chars} karakter
                  </span>
                  <span className="hidden sm:inline">
                    Pintasan: <kbd className="font-mono px-1 py-0.5 rounded bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154]">Ctrl+B</kbd> Tebal ·{' '}
                    <kbd className="font-mono px-1 py-0.5 rounded bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154]">Ctrl+I</kbd> Miring ·{' '}
                    <kbd className="font-mono px-1 py-0.5 rounded bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154]">Ctrl+U</kbd> Garis Bawah
                  </span>
                </div>
              </>
            ) : null}
          </main>
        </div>
      </div>
    </div>
  );
};
