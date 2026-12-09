import React, { useState } from 'react';
import {
  Folder,
  FolderPlus,
  Search,
  Plus,
  FileText,
  Edit3,
  Send,
  Pin,
  Share2,
  X,
  Trash2,
  BookOpen,
  Lock,
  Sparkles,
  Check,
  Info,
} from 'lucide-react';
import { ReplicaModalShell } from './ReplicaModalShell';
import { useReplicaToast } from './simulators/useReplicaToast';
import { useContentLocale } from '../i18n/contentRegistry';

interface ProjectThread {
  id: string;
  title: string;
  titleEn?: string;
  date: string;
  dateEn?: string;
  messages: Array<{ sender: 'user' | 'claude'; text: string; textEn?: string }>;
}

interface ProjectKnowledgeFile {
  id: string;
  name: string;
  nameEn?: string;
  size: string;
}

interface ClaudeProject {
  id: string;
  name: string;
  nameEn?: string;
  goal: string;
  goalEn?: string;
  updatedAt: string;
  updatedAtEn?: string;
  pinned: boolean;
  instructions: string;
  instructionsEn?: string;
  files: ProjectKnowledgeFile[];
  threads: ProjectThread[];
}

const INITIAL_PROJECTS: ClaudeProject[] = [
  {
    id: 'proj-reimburse',
    name: 'Proyek Contoh: SOP Reimburse',
    nameEn: 'Sample Project: Reimbursement SOP',
    goal: 'Standarisasi dokumen pengajuan dan persetujuan klaim biaya tim.',
    goalEn: 'Standardize team expense claim submission and approval documents.',
    updatedAt: 'Hari ini',
    updatedAtEn: 'Today',
    pinned: true,
    instructions:
      'Selalu susun respons dalam format tabel ringkas dengan kolom: Kriteria, Batas Maksimal, dan Dokumen Pendukung.',
    instructionsEn:
      'Always structure responses as a concise table with columns: Criteria, Maximum Limit, and Supporting Documents.',
    files: [
      { id: 'f-1', name: 'Kebijakan_Reimburse_2026.pdf', nameEn: 'Reimbursement_Policy_2026.pdf', size: '420 KB' },
      { id: 'f-2', name: 'Matriks_Approval_Divisi.md', nameEn: 'Division_Approval_Matrix.md', size: '18 KB' },
    ],
    threads: [
      {
        id: 't-1',
        title: 'FRD fitur pengajuan dan approval',
        titleEn: 'Submission and approval feature FRD',
        date: '2 hari lalu',
        dateEn: '2 days ago',
        messages: [
          {
            sender: 'user',
            text: 'Rangkum alur approval klaim perjalanan dinas berdasarkan dokumen proyek.',
            textEn: 'Summarize the business travel claim approval flow based on the project documents.',
          },
          {
            sender: 'claude',
            text: 'Berdasarkan Kebijakan_Reimburse_2026.pdf & instruksi proyek:\n1. Pengajuan ≤ Rp 1.000.000 disetujui Manajer Langsung.\n2. Pengajuan > Rp 1.000.000 memerlukan verifikasi Finance.',
            textEn: 'Based on Reimbursement_Policy_2026.pdf & project instructions:\n1. Claims ≤ Rp 1,000,000 are approved by the Direct Manager.\n2. Claims > Rp 1,000,000 require Finance verification.',
          },
        ],
      },
    ],
  },
];

export const ClaudeFeaturesReplica: React.FC = () => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const [projects, setProjects] = useState<ClaudeProject[]>(INITIAL_PROJECTS);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(INITIAL_PROJECTS[0].id);
  const [view, setView] = useState<'hub' | 'workspace'>('workspace');
  const [searchQuery, setSearchQuery] = useState('');
  const [projectsBetaView, setProjectsBetaView] = useState(false);

  const [newProjectModal, setNewProjectModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newGoal, setNewGoal] = useState('');

  const [editInstructionsOpen, setEditInstructionsOpen] = useState(false);
  const [instructionsDraft, setInstructionsDraft] = useState('');
  const [memoryModalOpen, setMemoryModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const [activeThreadId, setActiveThreadId] = useState<string>(INITIAL_PROJECTS[0].threads[0].id);
  const [promptInput, setPromptInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast, notify } = useReplicaToast(2800);

  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];
  const activeThread = activeProject?.threads.find((t) => t.id === activeThreadId) || null;
  const activeProjectName = (en && activeProject.nameEn) || activeProject.name;
  const activeProjectInstructions = (en && activeProject.instructionsEn) || activeProject.instructions;

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    if (projects.length >= 5) {
      notify(en ? 'Free plan limit reached: maximum 5 projects [VERIFIED-DOCS]' : 'Batas paket Free tercapai: maksimal 5 proyek [VERIFIED-DOCS]');
      return;
    }
    const created: ClaudeProject = {
      id: `proj-${Date.now()}`,
      name: newName.trim(),
      goal: newGoal.trim() || (en ? 'New project workspace.' : 'Ruang kerja proyek baru.'),
      updatedAt: 'Baru saja',
      updatedAtEn: 'Just now',
      pinned: false,
      instructions: '',
      files: [],
      threads: [],
    };
    setProjects((prev) => [created, ...prev]);
    setSelectedProjectId(created.id);
    setActiveThreadId('');
    setNewProjectModal(false);
    setNewName('');
    setNewGoal('');
    setView('workspace');
    notify(en ? `Project "${created.name}" created` : `Proyek "${created.name}" dibuat`);
  };

  const handleAddSampleFile = () => {
    const sampleNames = en
      ? ['Writing_Style_Guide.md', 'Q4_Budget_Data.csv', 'Product_Meeting_Notes.txt']
      : ['Panduan_Gaya_Penulisan.md', 'Data_Anggaran_Q4.csv', 'Catatan_Rapat_Produk.txt'];
    const nextName = sampleNames[activeProject.files.length % sampleNames.length];
    setProjects((prev) =>
      prev.map((p) =>
        p.id === activeProject.id
          ? {
              ...p,
              files: [...p.files, { id: `f-${Date.now()}`, name: nextName, size: '64 KB' }],
            }
          : p
      )
    );
    notify(en ? `Added "${nextName}" to Project Context` : `Menambahkan "${nextName}" ke Konteks proyek`);
  };

  const handleRemoveFile = (fileId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === activeProject.id ? { ...p, files: p.files.filter((f) => f.id !== fileId) } : p
      )
    );
  };

  const handleSaveInstructions = () => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === activeProject.id
          ? { ...p, instructions: instructionsDraft.trim(), instructionsEn: undefined }
          : p
      )
    );
    setEditInstructionsOpen(false);
    notify(en ? 'Project instructions saved' : 'Instruksi proyek disimpan');
  };

  const handleSendProjectPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    const text = promptInput.trim();
    if (!text || isLoading) return;
    setPromptInput('');
    setIsLoading(true);

    window.setTimeout(() => {
      const ctxList = activeProject.files.map((f) => (en && f.nameEn) || f.name).join(', ') || (en ? 'No files yet' : 'Belum ada file');
      const reply = en
        ? `[Project Context: ${activeProjectName}]\n• Reference files: ${ctxList}\n• Active instructions: ${
            activeProjectInstructions ? 'Applied' : 'Default'
          }\n\nSimulated response for "${text}": Summary tailored to your project rules.`
        : `[Konteks Proyek: ${activeProject.name}]\n• File rujukan: ${ctxList}\n• Instruksi aktif: ${
            activeProject.instructions ? 'Diterapkan' : 'Default'
          }\n\nJawaban simulasi untuk "${text}": Ringkasan disesuaikan dengan aturan proyek Anda.`;

      if (activeThread) {
        setProjects((prev) =>
          prev.map((p) =>
            p.id === activeProject.id
              ? {
                  ...p,
                  threads: p.threads.map((t) =>
                    t.id === activeThread.id
                      ? {
                          ...t,
                          messages: [
                            ...t.messages,
                            { sender: 'user', text },
                            { sender: 'claude', text: reply },
                          ],
                        }
                      : t
                  ),
                }
              : p
          )
        );
      } else {
        const newThread: ProjectThread = {
          id: `t-${Date.now()}`,
          title: text.slice(0, 42),
          date: 'Baru saja',
          dateEn: 'Just now',
          messages: [
            { sender: 'user', text },
            { sender: 'claude', text: reply },
          ],
        };
        setProjects((prev) =>
          prev.map((p) =>
            p.id === activeProject.id ? { ...p, threads: [newThread, ...p.threads] } : p
          )
        );
        setActiveThreadId(newThread.id);
      }
      setIsLoading(false);
    }, 300);
  };

  const filteredProjects = projects.filter((p) =>
    ((en && p.nameEn) || p.name).toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <div
      className="theme-claude-projects rounded-2xl overflow-hidden border relative"
      style={{
        backgroundColor: 'var(--cds-page-bg)',
        color: 'var(--cds-text-primary)',
        borderColor: 'var(--cds-border-line)',
        fontFamily: 'var(--cds-font-sans)',
      }}
    >
      {/* Top Bar */}
      <div
        className="px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 text-xs"
        style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setView('hub')}
            className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border font-medium flex items-center gap-1.5"
            style={{
              backgroundColor: view === 'hub' ? 'var(--cds-segmented-thumb)' : 'transparent',
              borderColor: 'var(--cds-border-subtle)',
            }}
          >
            <Folder className="w-3.5 h-3.5" style={{ color: 'var(--cds-clay)' }} />
            <span>{en ? 'Projects' : 'Proyek'}</span>
          </button>
          <span
            className="px-2 py-0.5 rounded-full text-[11px]"
            style={{ backgroundColor: 'var(--cds-bg-neutral)', color: 'var(--cds-text-secondary)' }}
          >
            {en ? 'Observed version: Standard (Free Account)' : 'Versi diamati: Standar (Akun Free)'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setProjectsBetaView((v) => !v)}
          className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-[11px] flex items-center gap-1.5"
          style={{
            backgroundColor: projectsBetaView ? 'var(--cds-bg-pro)' : 'transparent',
            borderColor: 'var(--cds-border-line)',
            color: projectsBetaView ? 'var(--cds-text-pro)' : 'var(--cds-text-secondary)',
          }}
        >
          <Info className="w-3.5 h-3.5" />
          <span>
            {projectsBetaView
              ? (en ? 'Close Projects (Beta) info' : 'Tutup info Projects (Beta)')
              : (en ? 'Projects (Beta) Info [VERIFIED-DOCS]' : 'Info Projects (Beta) [VERIFIED-DOCS]')}
          </span>
        </button>
      </div>

      {projectsBetaView && (
        <div
          className="px-4 py-2.5 border-b text-xs flex items-start gap-2"
          style={{
            backgroundColor: 'var(--cds-bg-pro)',
            borderColor: 'var(--cds-border-line)',
            color: 'var(--cds-text-primary)',
          }}
        >
          <Sparkles className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--cds-text-pro)' }} />
          <div>
            {en ? (
              <>
                <strong>Version Note [VERIFIED-DOCS]:</strong> Anthropic is gradually rolling out <em>Projects (Beta)</em> with unified conversations and <em>parallel background threads</em> in the cloud. On the Free test account (`2026-12-08`), the interface shown is the standard version (project composer + Recent list + Project Knowledge panel).
              </>
            ) : (
              <>
                <strong>Catatan Versi [VERIFIED-DOCS]:</strong> Anthropic merilis bertahap <em>Projects (Beta)</em> dengan percakapan terpadu dan <em>parallel background threads</em> di cloud. Pada akun uji Free (`2026-12-08`), antarmuka yang tampil adalah versi standar (composer proyek + daftar Terbaru + panel Pengetahuan proyek).
              </>
            )}
          </div>
        </div>
      )}

      {view === 'hub' ? (
        /* Halaman Daftar Proyek (/projects) */
        <div className="p-5 sm:p-6 space-y-5 min-h-[520px]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-normal" style={{ fontFamily: 'var(--cds-font-voice)' }}>
              {en ? 'Projects' : 'Proyek'}
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--cds-text-muted)' }} />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={en ? 'Search projects' : 'Cari proyek'}
                  aria-label={en ? 'Search projects' : 'Cari proyek'}
                  className="min-h-[44px] sm:min-h-[38px] pl-8 pr-3 rounded-lg border text-xs bg-transparent"
                  style={{ borderColor: 'var(--cds-border-line)', color: 'var(--cds-text-primary)' }}
                />
              </div>
              <button
                type="button"
                onClick={() => setNewProjectModal(true)}
                className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                style={{ backgroundColor: 'var(--cds-fill-brand)', color: 'var(--cds-text-primary)' }}
              >
                <FolderPlus className="w-4 h-4" />
                <span>{en ? 'New project' : 'Proyek baru'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredProjects.map((proj) => {
              const pName = (en && proj.nameEn) || proj.name;
              const pGoal = (en && proj.goalEn) || proj.goal;
              const pUpdated = (en && proj.updatedAtEn) || proj.updatedAt;
              return (
                <div
                  key={proj.id}
                  className="p-4 rounded-xl border flex flex-col justify-between gap-3"
                  style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-line)' }}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedProjectId(proj.id);
                          setActiveThreadId(proj.threads[0]?.id || '');
                          setView('workspace');
                        }}
                        className="text-sm font-semibold text-left hover:underline"
                      >
                        {pName}
                      </button>
                      <button
                        type="button"
                        aria-label={en ? `Pin project, ${pName}` : `Sematkan proyek, ${pName}`}
                        onClick={() =>
                          setProjects((prev) =>
                            prev.map((p) => (p.id === proj.id ? { ...p, pinned: !p.pinned } : p))
                          )
                        }
                        style={{ color: proj.pinned ? 'var(--cds-clay)' : 'var(--cds-text-muted)' }}
                      >
                        <Pin className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs" style={{ color: 'var(--cds-text-secondary)' }}>
                      {pGoal}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--cds-text-muted)' }}>
                    <span>
                      {en
                        ? `${proj.files.length} files · ${proj.threads.length} chats`
                        : `${proj.files.length} file · ${proj.threads.length} obrolan`}
                    </span>
                    <span>{pUpdated}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Halaman Workspace Proyek (/project/<id>) */
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[540px]">
          {/* Kolom Kiri: Composer & Chat di dalam proyek */}
          <div className="lg:col-span-8 p-4 sm:p-6 flex flex-col justify-between gap-4 border-b lg:border-b-0 lg:border-r" style={{ borderColor: 'var(--cds-border-subtle)' }}>
            <div className="space-y-4">
              {/* Project Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="space-y-0.5">
                  <button
                    type="button"
                    onClick={() => setView('hub')}
                    className="text-xs hover:underline"
                    style={{ color: 'var(--cds-text-secondary)' }}
                  >
                    {en ? '← Projects' : '← Proyek'}
                  </button>
                  <h1 className="text-xl font-normal" style={{ fontFamily: 'var(--cds-font-voice)' }}>
                    {activeProjectName}
                  </h1>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShareModalOpen(true)}
                    className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border text-xs flex items-center gap-1.5"
                    style={{ borderColor: 'var(--cds-border-line)', color: 'var(--cds-text-primary)' }}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{en ? 'Share' : 'Bagikan'}</span>
                  </button>
                </div>
              </div>

              {/* Project Composer */}
              <form
                onSubmit={handleSendProjectPrompt}
                className="rounded-[14px] p-3 space-y-2.5"
                style={{
                  backgroundColor: 'var(--cds-composer-bg)',
                  boxShadow: 'var(--cds-shadow-composer)',
                }}
              >
                <textarea
                  rows={2}
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder={en ? 'Write your prompt to Claude' : 'Tulis prompt Anda ke Claude'}
                  aria-label={en ? 'Write your prompt to Claude' : 'Tulis prompt Anda ke Claude'}
                  className="w-full resize-none bg-transparent text-[15px]"
                  style={{ color: 'var(--cds-text-primary)' }}
                />
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--cds-text-muted)' }}>
                    {en
                      ? `Connected to ${activeProject.files.length} context files · Model: Sonnet 5.5 Medium`
                      : `Terhubung ke ${activeProject.files.length} file konteks · Model: Sonnet 5.5 Sedang`}
                  </span>
                  <button
                    type="submit"
                    disabled={!promptInput.trim() || isLoading}
                    aria-label={en ? 'Send project prompt' : 'Kirim prompt proyek'}
                    className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg font-semibold flex items-center gap-1.5 disabled:opacity-40"
                    style={{ backgroundColor: 'var(--cds-fill-brand)', color: 'var(--cds-text-primary)' }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{en ? 'Send' : 'Kirim'}</span>
                  </button>
                </div>
              </form>

              {/* Terbaru / Chat Thread inside Project */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--cds-text-muted)' }}>
                    {en ? 'Recent' : 'Terbaru'} ({activeProject.threads.length})
                  </h2>
                  {activeThread && (
                    <button
                      type="button"
                      onClick={() => setActiveThreadId('')}
                      className="text-xs"
                      style={{ color: 'var(--cds-text-accent)' }}
                    >
                      {en ? '+ New project chat' : '+ Obrolan proyek baru'}
                    </button>
                  )}
                </div>

                {activeThread ? (
                  <div
                    className="p-3.5 rounded-xl border space-y-3"
                    style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-subtle)' }}
                  >
                    <div className="text-xs font-semibold">{(en && activeThread.titleEn) || activeThread.title}</div>
                    <div className="space-y-2.5 text-xs">
                      {activeThread.messages.map((m, i) => (
                        <div
                          key={i}
                          className="p-2.5 rounded-lg whitespace-pre-wrap leading-relaxed"
                          style={{
                            backgroundColor: m.sender === 'user' ? 'var(--cds-bg-neutral)' : 'var(--cds-editor-canvas)',
                          }}
                        >
                          <span className="font-semibold block mb-0.5" style={{ color: m.sender === 'claude' ? 'var(--cds-clay)' : 'var(--cds-text-secondary)' }}>
                            {m.sender === 'user' ? (en ? 'You' : 'Anda') : 'Claude'}
                          </span>
                          {(en && m.textEn) || m.text}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : activeProject.threads.length > 0 ? (
                  <div className="space-y-1.5">
                    {activeProject.threads.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveThreadId(t.id)}
                        className="w-full p-3 rounded-xl border text-left flex items-center justify-between text-xs"
                        style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-subtle)' }}
                      >
                        <span className="font-medium">{(en && t.titleEn) || t.title}</span>
                        <span style={{ color: 'var(--cds-text-muted)' }}>{(en && t.dateEn) || t.date}</span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div
                    className="p-4 rounded-xl border text-xs text-center"
                    style={{ borderColor: 'var(--cds-border-subtle)', color: 'var(--cds-text-muted)' }}
                  >
                    {en ? 'No chats in this project yet. Send a prompt above to start.' : 'Belum ada obrolan di proyek ini. Kirim prompt di atas untuk memulai.'}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Pengetahuan proyek */}
          <aside
            aria-label={en ? 'Project knowledge' : 'Pengetahuan proyek'}
            className="lg:col-span-4 p-4 sm:p-5 space-y-5"
            style={{ backgroundColor: 'var(--cds-sidebar-bg)' }}
          >
            {/* Instruksi */}
            <div className="space-y-2 pb-4 border-b" style={{ borderColor: 'var(--cds-border-subtle)' }}>
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold">{en ? 'Instructions' : 'Instruksi'}</h3>
                <button
                  type="button"
                  onClick={() => {
                    setInstructionsDraft(activeProjectInstructions);
                    setEditInstructionsOpen(true);
                  }}
                  className="text-xs flex items-center gap-1"
                  style={{ color: 'var(--cds-text-accent)' }}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>{en ? 'Edit instructions' : 'Edit instruksi'}</span>
                </button>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--cds-text-secondary)' }}>
                {activeProjectInstructions || (en ? 'Add instructions to tailor Claude’s responses' : 'Tambahkan instruksi untuk menyesuaikan respons Claude')}
              </p>
            </div>

            {/* Memori */}
            <div className="space-y-2 pb-4 border-b" style={{ borderColor: 'var(--cds-border-subtle)' }}>
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold">{en ? 'Memory' : 'Memori'}</h3>
                <span className="text-[11px]" style={{ color: 'var(--cds-text-muted)' }}>
                  {en ? 'Only you' : 'Hanya Anda'}
                </span>
              </div>
              <p className="text-xs" style={{ color: 'var(--cds-text-secondary)' }}>
                {en ? 'View and manage what Claude remembers from your chats.' : 'Lihat dan kelola apa yang diingat Claude dari chat Anda.'}
              </p>
              <button
                type="button"
                onClick={() => setMemoryModalOpen(true)}
                className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg border text-xs"
                style={{ borderColor: 'var(--cds-border-line)' }}
              >
                {en ? 'View memory' : 'Lihat memori'}
              </button>
            </div>

            {/* Konteks (Project Knowledge) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold">{en ? 'Context' : 'Konteks'}</h3>
                <button
                  type="button"
                  onClick={handleAddSampleFile}
                  className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-xs flex items-center gap-1"
                  style={{ borderColor: 'var(--cds-border-line)' }}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{en ? 'Add file' : 'Tambahkan file'}</span>
                </button>
              </div>
              <p className="text-[11px]" style={{ color: 'var(--cds-text-muted)' }}>
                {en ? 'Add PDFs, documents, or other text as references in this project.' : 'Tambahkan PDF, dokumen, atau teks lainnya sebagai referensi dalam proyek ini.'}
              </p>
              <div className="space-y-1.5">
                {activeProject.files.map((file) => {
                  const fileName = (en && file.nameEn) || file.name;
                  return (
                    <div
                      key={file.id}
                      className="p-2.5 rounded-lg border flex items-center justify-between gap-2 text-xs"
                      style={{ backgroundColor: 'var(--cds-page-bg)', borderColor: 'var(--cds-border-subtle)' }}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--cds-clay)' }} />
                        <span className="truncate">{fileName}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[11px]" style={{ color: 'var(--cds-text-muted)' }}>
                          {file.size}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveFile(file.id)}
                          aria-label={en ? `Remove ${fileName}` : `Hapus ${fileName}`}
                          style={{ color: 'var(--cds-text-muted)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="text-[11px]" style={{ color: 'var(--cds-text-muted)' }}>
                {en
                  ? 'Info: On paid plans, RAG activates automatically when file sizes approach the context limit [VERIFIED-DOCS].'
                  : 'Info: Pada paket berbayar, RAG otomatis aktif saat ukuran file mendekati batas konteks [VERIFIED-DOCS].'}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* Dialog "Buat proyek" */}
      {newProjectModal && (
        <ReplicaModalShell
          onClose={() => setNewProjectModal(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--cds-sidebar-bg)',
            borderColor: 'var(--cds-border-line)',
            color: 'var(--cds-text-primary)',
          }}
        >
          <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">{en ? 'Create project' : 'Buat proyek'}</h2>
              <button type="button" onClick={() => setNewProjectModal(false)} aria-label={en ? 'Close' : 'Tutup'}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              <label className="block font-medium" htmlFor="claude-proj-name">
                {en ? 'What are you working on?' : 'Apa yang sedang Anda kerjakan?'}
              </label>
              <input
                id="claude-proj-name"
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder={en ? 'e.g., AI Curriculum Guide' : 'Mis. Panduan Kurikulum AI'}
                className="w-full min-h-[44px] sm:min-h-[38px] px-3 rounded-lg border bg-transparent"
                style={{ borderColor: 'var(--cds-border-line)' }}
              />
            </div>
            <div className="space-y-1">
              <label className="block font-medium" htmlFor="claude-proj-goal">
                {en ? 'What are you trying to achieve?' : 'Apa yang ingin Anda capai?'}
              </label>
              <textarea
                id="claude-proj-goal"
                rows={3}
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder={en ? 'Summary of project goals...' : 'Ringkasan tujuan proyek...'}
                className="w-full p-3 rounded-lg border bg-transparent"
                style={{ borderColor: 'var(--cds-border-line)' }}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setNewProjectModal(false)}
                className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border"
                style={{ borderColor: 'var(--cds-border-line)' }}
              >
                {en ? 'Cancel' : 'Batalkan'}
              </button>
              <button
                type="submit"
                className="min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg font-semibold"
                style={{ backgroundColor: 'var(--cds-fill-brand)', color: 'var(--cds-text-primary)' }}
              >
                {en ? 'Create project' : 'Buat proyek'}
              </button>
            </div>
          </form>
        </ReplicaModalShell>
      )}

      {/* Modal Edit Instruksi */}
      {editInstructionsOpen && (
        <ReplicaModalShell
          onClose={() => setEditInstructionsOpen(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--cds-sidebar-bg)',
            borderColor: 'var(--cds-border-line)',
            color: 'var(--cds-text-primary)',
          }}
        >
          <div className="space-y-3 text-xs">
            <h3 className="text-sm font-semibold">{en ? 'Edit instructions' : 'Edit instruksi'}</h3>
            <textarea
              rows={5}
              value={instructionsDraft}
              onChange={(e) => setInstructionsDraft(e.target.value)}
              aria-label={en ? 'Project instructions' : 'Instruksi proyek'}
              className="w-full p-3 rounded-lg border bg-transparent"
              style={{ borderColor: 'var(--cds-border-line)' }}
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditInstructionsOpen(false)}
                className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border"
                style={{ borderColor: 'var(--cds-border-line)' }}
              >
                {en ? 'Cancel' : 'Batalkan'}
              </button>
              <button
                type="button"
                onClick={handleSaveInstructions}
                className="min-h-[44px] sm:min-h-[36px] px-3.5 rounded-lg font-semibold flex items-center gap-1"
                style={{ backgroundColor: 'var(--cds-fill-brand)', color: 'var(--cds-text-primary)' }}
              >
                <Check className="w-3.5 h-3.5" />
                <span>{en ? 'Save' : 'Simpan'}</span>
              </button>
            </div>
          </div>
        </ReplicaModalShell>
      )}

      {/* Modal Memori */}
      {memoryModalOpen && (
        <ReplicaModalShell
          onClose={() => setMemoryModalOpen(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--cds-sidebar-bg)',
            borderColor: 'var(--cds-border-line)',
            color: 'var(--cds-text-primary)',
          }}
        >
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: 'var(--cds-clay)' }} />
                <span>{en ? 'Project Memory (Only you)' : 'Memori Proyek (Hanya Anda)'}</span>
              </h3>
              <button type="button" onClick={() => setMemoryModalOpen(false)} aria-label={en ? 'Close' : 'Tutup'}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <p style={{ color: 'var(--cds-text-secondary)' }}>
              {en ? (
                <>Isolated memory summary specific to project <strong>{activeProjectName}</strong>.</>
              ) : (
                <>Ringkasan memori terisolasi khusus untuk proyek <strong>{activeProjectName}</strong>.</>
              )}
            </p>
            <div className="p-3 rounded-lg border" style={{ borderColor: 'var(--cds-border-subtle)' }}>
              {en
                ? `Format preference: concise table + active Context file references (${activeProject.files.length} documents).`
                : `Preferensi format: tabel ringkas + rujukan file Konteks aktif (${activeProject.files.length} dokumen).`}
            </div>
          </div>
        </ReplicaModalShell>
      )}

      {/* Modal Berbagi (Team/Enterprise [VERIFIED-DOCS]) */}
      {shareModalOpen && (
        <ReplicaModalShell
          onClose={() => setShareModalOpen(false)}
          cardClassName="rounded-2xl border p-5"
          cardStyle={{
            backgroundColor: 'var(--cds-sidebar-bg)',
            borderColor: 'var(--cds-border-line)',
            color: 'var(--cds-text-primary)',
          }}
        >
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold">{en ? 'Share Project' : 'Berbagi Proyek'}</h3>
              <button type="button" onClick={() => setShareModalOpen(false)} aria-label={en ? 'Close' : 'Tutup'}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div
              className="p-3 rounded-lg border flex items-start gap-2"
              style={{ backgroundColor: 'var(--cds-bg-pro)', borderColor: 'var(--cds-border-line)' }}
            >
              <Lock className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--cds-text-pro)' }} />
              <div>
                {en ? (
                  <>
                    <strong>Locked on Free Plan [VERIFIED-DOCS]:</strong> <em>Organization-wide</em> visibility and email collaborator invitations in the <em>Shared with me</em> tab are only available on <strong>Team &amp; Enterprise</strong> plans.
                  </>
                ) : (
                  <>
                    <strong>Terkunci pada Paket Free [VERIFIED-DOCS]:</strong> Visibilitas <em>Organization-wide</em> dan undangan kolaborator email di tab <em>Shared with me</em> hanya tersedia pada paket <strong>Team &amp; Enterprise</strong>.
                  </>
                )}
              </div>
            </div>
          </div>
        </ReplicaModalShell>
      )}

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
