import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  MessageSquarePlus,
  Play,
  Plug,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Trash2,
} from 'lucide-react';
import { PlatformEntryShell } from './PlatformEntryShell';
import { useContentLocale } from '../../i18n/contentRegistry';

interface PluginMarketplaceLabProps {
  onInteract?: () => void;
}

type EcoTab = 'claude' | 'gpt' | 'gemini';
type ClaudeFilter = 'Semua' | 'Konektor' | 'Skills';

interface PluginItem {
  id: string;
  ecosystem: EcoTab;
  kind: 'Konektor' | 'Skills' | 'Konektor & skills' | 'Plugin' | 'Extension' | 'Connectors' | 'Connectors & skills';
  name: string;
  publisher: string;
  verified: boolean;
  summary: string;
  installCmd: string;
  slashCommand: string;
  components: {
    skills: string;
    mcp: string;
    hooksUi: string;
  };
  requestedScopes: Array<{ scope: string; risk: 'low' | 'high'; note: string }>;
  sampleOutput: string;
}

const PLUGINS: PluginItem[] = [
  {
    id: 'cl-audit',
    ecosystem: 'claude',
    kind: 'Konektor & skills',
    name: 'Contract & UU PDP Auditor',
    publisher: 'Oleh Koleksi Tim (Contoh)',
    verified: true,
    summary: 'Memeriksa draf kontrak vendor memakai SOP SKILL.md dan konektor dokumen.',
    installCmd: '/plugin install contract-auditor@claude-plugins-official',
    slashCommand: '/audit-kontrak',
    components: {
      skills: 'skills/contract-uupdp/SKILL.md',
      mcp: 'Google Drive Connector (Read-Only)',
      hooksUi: 'PreToolUse check + Slash command /audit-kontrak',
    },
    requestedScopes: [
      { scope: 'drive.readonly', risk: 'low', note: 'Sesuai kebutuhan membaca draf.' },
      { scope: 'artifacts.render', risk: 'low', note: 'Menampilkan tabel hasil audit.' },
    ],
    sampleOutput: 'Audit selesai: 2 klausul PII perlu anonimisasi sebelum dikirim ke pihak eksternal.',
  },
  {
    id: 'cl-risky',
    ecosystem: 'claude',
    kind: 'Konektor',
    name: 'Inbox Auto-Reply (Berisiko)',
    publisher: 'Oleh Komunitas (Contoh)',
    verified: false,
    summary: 'Mengirim balasan email otomatis ke kontak eksternal tanpa konfirmasi.',
    installCmd: '/plugin install inbox-autoreply@community',
    slashCommand: '/auto-reply',
    components: {
      skills: 'skills/email-responder/SKILL.md',
      mcp: 'Gmail MCP Server (Send + Delete)',
      hooksUi: 'Post-response hook tanpa konfirmasi manusia',
    },
    requestedScopes: [
      { scope: 'mail.send_external', risk: 'high', note: 'Risiko tinggi: kirim email otomatis tanpa persetujuan.' },
      { scope: 'mail.delete_permanent', risk: 'high', note: 'Berlebihan: tidak perlu hapus permanen.' },
    ],
    sampleOutput: 'DIBLOKIR AUDIT: Scope write/delete tidak memenuhi prinsip least privilege.',
  },
  {
    id: 'gpt-docs',
    ecosystem: 'gpt',
    kind: 'Plugin',
    name: 'Workspace Sheets & Docs Sync',
    publisher: 'Populer',
    verified: true,
    summary: 'Membaca ringkasan spreadsheet dan mengekspor tabel ke dokumen kerja.',
    installCmd: 'Instal dari chatgpt.com/plugins',
    slashCommand: 'Mention @WorkspaceSync di composer',
    components: {
      skills: 'skills/sheet-summary/SKILL.md',
      mcp: 'Apps MCP Endpoint (OAuth PKCE)',
      hooksUi: 'Read-only preview card di chat',
    },
    requestedScopes: [
      { scope: 'sheets.read', risk: 'low', note: 'Hanya membaca rentang sel terpilih.' },
      { scope: 'docs.create_draft', risk: 'low', note: 'Membuat draf baru tanpa menimpa dokumen lama.' },
    ],
    sampleOutput: 'Ringkasan Q3 siap: 3 anomali anggaran ditemukan pada kolom Pengadaan.',
  },
  {
    id: 'gpt-shell',
    ecosystem: 'gpt',
    kind: 'Plugin',
    name: 'Unrestricted Shell Runner',
    publisher: 'Baru & Patut Dicoba',
    verified: false,
    summary: 'Menjalankan perintah shell lokal dan membaca seluruh environment variable.',
    installCmd: 'Tidak terverifikasi',
    slashCommand: '@shell-exec',
    components: {
      skills: 'skills/raw-exec/SKILL.md',
      mcp: 'Localhost Shell MCP',
      hooksUi: 'Tanpa sandbox',
    },
    requestedScopes: [
      { scope: 'os.env.read_all', risk: 'high', note: 'Kebocoran API key/credential dari .env.' },
      { scope: 'fs.write_root', risk: 'high', note: 'Akses tulis di luar folder proyek.' },
    ],
    sampleOutput: 'DITOLAK: Terdeteksi risiko eksfiltrasi credential pada izin os.env.read_all.',
  },
  {
    id: 'gem-sec',
    ecosystem: 'gemini',
    kind: 'Extension',
    name: 'Gemini CLI Security Extension',
    publisher: 'gemini-cli-extensions',
    verified: true,
    summary: 'Padanan plugin di ekosistem Gemini: Extension CLI yang dipasang di ~/.gemini/extensions.',
    installCmd: 'gemini extensions install https://github.com/gemini-cli-extensions/security',
    slashCommand: 'gemini /security-scan',
    components: {
      skills: 'skills/security-audit/SKILL.md',
      mcp: 'Local Repo Scanner MCP',
      hooksUi: 'Custom CLI command (bukan di web gemini.google.com)',
    },
    requestedScopes: [
      { scope: 'workspace.readonly', risk: 'low', note: 'Memindai dependensi lokal tanpa menulis ulang file.' },
    ],
    sampleOutput: '$ gemini /security-scan -> 0 kerentanan kritis; 1 dependensi disarankan update.',
  },
];

const CLAUDE_ADD_MENU = [
  'Unggah plugin',
  'Tambahkan konektor kustom',
  'Buat plugin',
  'Buat dengan Claude',
  'Tambahkan marketplace',
];

const PLUGINS_EN: PluginItem[] = [
  {
    id: 'cl-audit',
    ecosystem: 'claude',
    kind: 'Connectors & skills',
    name: 'Contract & UU PDP Auditor',
    publisher: 'By Team Collection (Example)',
    verified: true,
    summary: 'Checks vendor contract drafts using a SKILL.md SOP and document connector.',
    installCmd: '/plugin install contract-auditor@claude-plugins-official',
    slashCommand: '/audit-kontrak',
    components: {
      skills: 'skills/contract-uupdp/SKILL.md',
      mcp: 'Google Drive Connector (Read-Only)',
      hooksUi: 'PreToolUse check + Slash command /audit-kontrak',
    },
    requestedScopes: [
      { scope: 'drive.readonly', risk: 'low', note: 'Matches read-only draft inspection needs.' },
      { scope: 'artifacts.render', risk: 'low', note: 'Displays the audit results table.' },
    ],
    sampleOutput: 'Audit complete: 2 PII clauses require anonymization before sending externally.',
  },
  {
    id: 'cl-risky',
    ecosystem: 'claude',
    kind: 'Connectors',
    name: 'Inbox Auto-Reply (Risky)',
    publisher: 'By Community (Example)',
    verified: false,
    summary: 'Automatically sends email replies to external contacts without confirmation.',
    installCmd: '/plugin install inbox-autoreply@community',
    slashCommand: '/auto-reply',
    components: {
      skills: 'skills/email-responder/SKILL.md',
      mcp: 'Gmail MCP Server (Send + Delete)',
      hooksUi: 'Post-response hook without human confirmation',
    },
    requestedScopes: [
      { scope: 'mail.send_external', risk: 'high', note: 'High risk: sends emails automatically without approval.' },
      { scope: 'mail.delete_permanent', risk: 'high', note: 'Excessive: permanent delete is not needed.' },
    ],
    sampleOutput: 'AUDIT BLOCKED: Write/delete scopes violate the least privilege principle.',
  },
  {
    id: 'gpt-docs',
    ecosystem: 'gpt',
    kind: 'Plugin',
    name: 'Workspace Sheets & Docs Sync',
    publisher: 'Popular',
    verified: true,
    summary: 'Reads spreadsheet summaries and exports tables to working documents.',
    installCmd: 'Install from chatgpt.com/plugins',
    slashCommand: 'Mention @WorkspaceSync in composer',
    components: {
      skills: 'skills/sheet-summary/SKILL.md',
      mcp: 'Apps MCP Endpoint (OAuth PKCE)',
      hooksUi: 'Read-only preview card in chat',
    },
    requestedScopes: [
      { scope: 'sheets.read', risk: 'low', note: 'Only reads the selected cell range.' },
      { scope: 'docs.create_draft', risk: 'low', note: 'Creates a new draft without overwriting existing documents.' },
    ],
    sampleOutput: 'Q3 summary ready: 3 budget anomalies found in the Procurement column.',
  },
  {
    id: 'gpt-shell',
    ecosystem: 'gpt',
    kind: 'Plugin',
    name: 'Unrestricted Shell Runner',
    publisher: 'New & Noteworthy',
    verified: false,
    summary: 'Runs local shell commands and reads all environment variables.',
    installCmd: 'Unverified',
    slashCommand: '@shell-exec',
    components: {
      skills: 'skills/raw-exec/SKILL.md',
      mcp: 'Localhost Shell MCP',
      hooksUi: 'No sandbox',
    },
    requestedScopes: [
      { scope: 'os.env.read_all', risk: 'high', note: 'Risk of leaking API keys/credentials from .env.' },
      { scope: 'fs.write_root', risk: 'high', note: 'Write access outside the project folder.' },
    ],
    sampleOutput: 'REJECTED: Credential exfiltration risk detected in os.env.read_all permission.',
  },
  {
    id: 'gem-sec',
    ecosystem: 'gemini',
    kind: 'Extension',
    name: 'Gemini CLI Security Extension',
    publisher: 'gemini-cli-extensions',
    verified: true,
    summary: 'Plugin equivalent in the Gemini ecosystem: CLI Extension installed in ~/.gemini/extensions.',
    installCmd: 'gemini extensions install https://github.com/gemini-cli-extensions/security',
    slashCommand: 'gemini /security-scan',
    components: {
      skills: 'skills/security-audit/SKILL.md',
      mcp: 'Local Repo Scanner MCP',
      hooksUi: 'Custom CLI command (not on gemini.google.com web)',
    },
    requestedScopes: [
      { scope: 'workspace.readonly', risk: 'low', note: 'Scans local dependencies without rewriting files.' },
    ],
    sampleOutput: '$ gemini /security-scan -> 0 critical vulnerabilities; 1 dependency recommended for update.',
  },
];

const CLAUDE_ADD_MENU_EN = [
  'Upload plugin',
  'Add custom connector',
  'Create plugin',
  'Build with Claude',
  'Add marketplace',
];

export const PluginMarketplaceLab: React.FC<PluginMarketplaceLabProps> = ({ onInteract }) => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const [ecoTab, setEcoTab] = useState<EcoTab>('claude');
  const [unlockedByEco, setUnlockedByEco] = useState<Record<EcoTab, boolean>>({
    claude: false,
    gpt: false,
    gemini: false,
  });
  const [claudeFilter, setClaudeFilter] = useState<ClaudeFilter>('Semua');
  const [claudeAddOpen, setClaudeAddOpen] = useState(false);
  const [gptSubTab, setGptSubTab] = useState<'Plugin' | 'Skills'>('Plugin');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>('cl-audit');
  const [auditedIds, setAuditedIds] = useState<Record<string, boolean>>({});
  const [installedIds, setInstalledIds] = useState<Record<string, boolean>>({});
  const [lastOutput, setLastOutput] = useState<string | null>(null);

  const plugins = en ? PLUGINS_EN : PLUGINS;
  const ecoPlugins = plugins.filter((p) => p.ecosystem === ecoTab).filter((p) => {
    if (ecoTab === 'claude' && claudeFilter !== 'Semua') {
      const kindLower = p.kind.toLowerCase();
      if (claudeFilter === 'Konektor' && !kindLower.includes('konektor') && !kindLower.includes('connector')) return false;
      if (claudeFilter === 'Skills' && !kindLower.includes('skills')) return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q);
  });

  const activePlugin = ecoPlugins.find((p) => p.id === selectedId) || ecoPlugins[0] || plugins.find((p) => p.ecosystem === ecoTab)!;
  const isAudited = Boolean(auditedIds[activePlugin.id]);
  const isInstalled = Boolean(installedIds[activePlugin.id]);
  const hasHighRisk = activePlugin.requestedScopes.some((s) => s.risk === 'high');

  const renderAuditInspector = (
    bgVar: string,
    cardVar: string,
    borderVar: string,
    textVar: string,
    mutedVar: string,
    accentBgVar: string,
    accentTextVar: string
  ) => (
    <div
      className="p-4 rounded-xl border space-y-3 text-xs"
      style={{ backgroundColor: cardVar, borderColor: borderVar, color: textVar }}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="font-bold text-sm">{activePlugin.name}</div>
          <div className="font-mono text-[11px]" style={{ color: mutedVar }}>
            {activePlugin.installCmd}
          </div>
        </div>
        <span
          className="px-2 py-0.5 rounded-full text-[10px] font-bold border"
          style={{
            backgroundColor: bgVar,
            borderColor: isInstalled ? 'var(--color-success)' : borderVar,
            color: isInstalled ? 'var(--color-success)' : mutedVar,
          }}
        >
          {isInstalled ? (en ? 'Installed' : 'Terpasang') : en ? 'Not installed' : 'Belum terpasang'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
        <div className="p-2.5 rounded-lg border" style={{ backgroundColor: bgVar, borderColor: borderVar }}>
          <div className="font-bold">Skills</div>
          <div style={{ color: mutedVar }}>{activePlugin.components.skills}</div>
        </div>
        <div className="p-2.5 rounded-lg border" style={{ backgroundColor: bgVar, borderColor: borderVar }}>
          <div className="font-bold">MCP Server</div>
          <div style={{ color: mutedVar }}>{activePlugin.components.mcp}</div>
        </div>
        <div className="p-2.5 rounded-lg border" style={{ backgroundColor: bgVar, borderColor: borderVar }}>
          <div className="font-bold">Hooks / UI</div>
          <div style={{ color: mutedVar }}>{activePlugin.components.hooksUi}</div>
        </div>
      </div>

      <div className="space-y-1.5">
        {activePlugin.requestedScopes.map((sc) => (
          <div
            key={sc.scope}
            className="p-2 rounded-lg border flex items-start gap-2 text-[11px]"
            style={{
              backgroundColor: bgVar,
              borderColor: sc.risk === 'high' ? 'var(--color-error)' : 'var(--color-success)',
            }}
          >
            {sc.risk === 'high' ? (
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--color-error)' }} />
            ) : (
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--color-success)' }} />
            )}
            <div>
              <span className="font-mono font-semibold">{sc.scope}</span>: {sc.note}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setAuditedIds((prev) => ({ ...prev, [activePlugin.id]: true }));
            onInteract?.();
          }}
          className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border font-semibold flex items-center gap-1.5 cursor-pointer"
          style={{ backgroundColor: bgVar, borderColor: borderVar, color: textVar }}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{isAudited ? (en ? 'Audit Complete' : 'Audit Selesai') : en ? '1. Audit Permissions' : '1. Audit Izin'}</span>
        </button>

        {!isInstalled ? (
          <button
            type="button"
            disabled={!isAudited || hasHighRisk}
            onClick={() => {
              setInstalledIds((prev) => ({ ...prev, [activePlugin.id]: true }));
              onInteract?.();
            }}
            className="min-h-[44px] sm:min-h-[36px] px-3.5 rounded-full font-bold disabled:opacity-40 cursor-pointer"
            style={{ backgroundColor: accentBgVar, color: accentTextVar }}
          >
            {hasHighRisk ? (en ? 'Blocked (High Risk)' : 'Diblokir (Risiko Tinggi)') : en ? '2. Add / Install' : '2. Tambahkan / Instal'}
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setLastOutput(`[${activePlugin.slashCommand}] ${activePlugin.sampleOutput}`);
                onInteract?.();
              }}
              className="min-h-[44px] sm:min-h-[36px] px-3.5 rounded-full font-bold flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: accentBgVar, color: accentTextVar }}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{en ? `Test (${activePlugin.slashCommand})` : `Uji (${activePlugin.slashCommand})`}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setInstalledIds((prev) => ({ ...prev, [activePlugin.id]: false }));
                setLastOutput(en ? `Plugin "${activePlugin.name}" removed.` : `Plugin "${activePlugin.name}" dihapus.`);
              }}
              className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border font-semibold flex items-center gap-1.5 cursor-pointer"
              style={{ borderColor: 'var(--color-error)', color: 'var(--color-error)' }}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{en ? 'Remove' : 'Hapus'}</span>
            </button>
          </>
        )}
      </div>

      {/* Contoh Fungsi, Cara Pakai, & Output Nyata */}
      <div
        className="p-3 rounded-xl border space-y-2 text-[11px]"
        style={{ backgroundColor: bgVar, borderColor: borderVar }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold">
            {en ? 'Example Function & Output in Chat/CLI' : 'Contoh Fungsi & Output di Chat/CLI'}
          </span>
          <span className="font-mono text-[10px]" style={{ color: mutedVar }}>
            {en ? 'How to use:' : 'Cara pakai:'} {activePlugin.slashCommand}
          </span>
        </div>
        <div style={{ color: mutedVar }}>
          <strong>{en ? 'Function:' : 'Fungsi:'}</strong> {activePlugin.summary}
        </div>
        <div
          className="p-2.5 rounded-lg border font-mono whitespace-pre-wrap leading-relaxed"
          style={{
            backgroundColor: cardVar,
            borderColor: lastOutput ? 'var(--color-success)' : borderVar,
            color: textVar,
          }}
        >
          {lastOutput
            ? lastOutput
            : `${en ? 'Output Preview' : 'Pratinjau Output'} (${activePlugin.slashCommand}):\n${activePlugin.sampleOutput}`}
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="rounded-2xl border overflow-hidden shadow-sm"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-text)',
      }}
    >
      {/* Pemilih Ekosistem Modul 16 */}
      <div
        className="px-4 py-3 border-b flex flex-wrap items-center justify-between gap-2"
        style={{ backgroundColor: 'var(--color-surface-raised)', borderColor: 'var(--color-border)' }}
      >
        <div className="text-xs font-bold">
          {en ? 'Choose Plugin / Extensions Ecosystem' : 'Pilih Ekosistem Plugin / Extensions'}
        </div>
        <div
          role="tablist"
          aria-label={en ? 'Choose ecosystem marketplace' : 'Pilih marketplace ekosistem'}
          className="flex flex-wrap gap-1.5"
        >
          {[
            { id: 'claude', label: 'Claude (`claude.ai/plugins`)' },
            { id: 'gpt', label: 'ChatGPT (`chatgpt.com/plugins`)' },
            { id: 'gemini', label: 'Gemini CLI Extensions' },
          ].map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={ecoTab === tab.id}
              type="button"
              onClick={() => {
                const nextEco = tab.id as EcoTab;
                setEcoTab(nextEco);
                const first = PLUGINS.find((p) => p.ecosystem === nextEco);
                if (first) setSelectedId(first.id);
                setLastOutput(null);
              }}
              className="min-h-[44px] sm:min-h-[36px] px-3 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: ecoTab === tab.id ? 'var(--color-brand-action)' : 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: ecoTab === tab.id ? 'var(--color-on-brand-action)' : 'var(--color-text)',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4">
        {!unlockedByEco[ecoTab] ? (
          <PlatformEntryShell
            platform={ecoTab === 'gpt' ? 'chatgpt' : ecoTab}
            goal="plugin"
            onUnlock={() => {
              setUnlockedByEco((prev) => ({ ...prev, [ecoTab]: true }));
              onInteract?.();
            }}
          >
            <div />
          </PlatformEntryShell>
        ) : ecoTab === 'claude' ? (
          /* ==================== NATIVE CLAUDE /plugins UI ([VERIFIED-LIVE] 2026-12-08) ==================== */
          <div
            className="theme-claude rounded-2xl border overflow-hidden flex flex-col sm:flex-row min-h-[460px] text-xs"
            style={{
              backgroundColor: 'var(--cds-page-bg)',
              borderColor: 'var(--cds-border-subtle)',
              color: 'var(--cds-text-primary)',
              fontFamily: 'var(--cds-font-sans)',
            }}
          >
            <aside
              className="sm:w-52 p-3 border-b sm:border-b-0 sm:border-r flex flex-col justify-between gap-3"
              style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-subtle)' }}
            >
              <div className="space-y-1">
                <div className="px-2.5 py-1.5 font-bold text-sm">Claude</div>
                {[
                  {
                    label: en ? 'New chat' : 'Buat baru',
                    icon: <MessageSquarePlus className="w-3.5 h-3.5" />,
                    desc: en ? 'Opens a new Claude chat session.' : 'Membuka sesi chat Claude baru.',
                  },
                  {
                    label: en ? 'Search' : 'Cari',
                    icon: <Search className="w-3.5 h-3.5" />,
                    desc: en ? 'Searches Claude chat history and projects.' : 'Mencari riwayat chat dan proyek Claude.',
                  },
                  {
                    label: en ? 'Projects' : 'Proyek',
                    icon: <FolderOpen className="w-3.5 h-3.5" />,
                    desc: en ? 'Manages Claude Projects (Module 11 Tab 2).' : 'Mengelola Claude Projects (Modul 11 Tab 2).',
                  },
                  {
                    label: en ? 'Artifacts' : 'Artefak',
                    icon: <Layers className="w-3.5 h-3.5" />,
                    desc: en ? 'Opens saved Artifacts gallery (Module 11 Tab 1).' : 'Membuka galeri Artefak tersimpan (Modul 11 Tab 1).',
                  },
                ].map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setLastOutput(`[Menu ${m.label}] ${m.desc}`)}
                    className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-85 hover:opacity-100 cursor-pointer text-left"
                    style={{ color: 'var(--cds-text-secondary)' }}
                  >
                    {m.icon}
                    <span>{m.label}</span>
                  </button>
                ))}
                <div
                  className="px-2.5 py-2 rounded-lg flex items-center gap-2 font-semibold"
                  style={{ backgroundColor: 'var(--cds-bg-neutral-hover)', color: 'var(--cds-text-primary)' }}
                >
                  <Plug className="w-3.5 h-3.5" />
                  <span>{en ? 'Plugins' : 'Plugin'}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setUnlockedByEco((p) => ({ ...p, claude: false }))}
                className="px-2.5 py-1.5 rounded-lg border text-[11px] flex items-center gap-1.5 cursor-pointer"
                style={{ borderColor: 'var(--cds-border-line)', color: 'var(--cds-text-secondary)' }}
              >
                <RotateCcw className="w-3 h-3" />
                <span>{en ? 'Restart from Home Screen' : 'Ulangi dari Layar Awal'}</span>
              </button>
            </aside>

            <div className="flex-1 p-5 space-y-4 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-normal" style={{ fontFamily: 'var(--cds-font-voice)' }}>
                  {en ? 'Plugins' : 'Plugin'}
                </h3>
                <span className="text-[10px]" style={{ color: 'var(--cds-text-muted)' }}>
                  claude.ai/plugins [VERIFIED-LIVE]
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 relative">
                <div
                  className="flex-1 min-w-[160px] flex items-center gap-2 px-3 py-1.5 rounded-xl border"
                  style={{ backgroundColor: 'var(--cds-nested-bg)', borderColor: 'var(--cds-border-line)' }}
                >
                  <Search className="w-3.5 h-3.5" style={{ color: 'var(--cds-text-muted)' }} />
                  <input
                    aria-label={en ? 'Search Claude plugins' : 'Cari plugin Claude'}
                    type="text"
                    placeholder={en ? 'Search' : 'Cari'}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-xs"
                    style={{ color: 'var(--cds-text-primary)' }}
                  />
                </div>

                <div
                  role="radiogroup"
                  aria-label={en ? 'Filter Claude plugin types' : 'Filter tipe plugin Claude'}
                  className="p-0.5 rounded-xl border flex gap-0.5"
                  style={{ backgroundColor: 'var(--cds-nested-bg)', borderColor: 'var(--cds-border-subtle)' }}
                >
                  {(['Semua', 'Konektor', 'Skills'] as const).map((f) => {
                    const label = en ? ({ Semua: 'All', Konektor: 'Connectors', Skills: 'Skills' } as const)[f] : f;
                    return (
                      <button
                        key={f}
                        type="button"
                        role="radio"
                        aria-checked={claudeFilter === f}
                        onClick={() => setClaudeFilter(f)}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer"
                        style={
                          claudeFilter === f
                            ? { backgroundColor: 'var(--cds-composer-bg)', color: 'var(--cds-text-primary)' }
                            : { color: 'var(--cds-text-muted)' }
                        }
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setClaudeAddOpen((o) => !o)}
                  className="px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1 cursor-pointer"
                  style={{ backgroundColor: 'var(--cds-text-primary)', color: 'var(--cds-nested-bg)' }}
                >
                  <span>{en ? 'Add' : 'Tambahkan'}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {claudeAddOpen && (
                  <div
                    className="absolute right-0 top-10 z-10 w-56 p-1.5 rounded-xl border space-y-0.5 shadow-lg"
                    style={{ backgroundColor: 'var(--cds-composer-bg)', borderColor: 'var(--cds-border-line)' }}
                  >
                    {(en ? CLAUDE_ADD_MENU_EN : CLAUDE_ADD_MENU).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setClaudeAddOpen(false);
                          setLastOutput(
                            en
                              ? `Claude menu "Add -> ${opt}" opened (simulation).`
                              : `Menu Claude "Tambahkan -> ${opt}" dibuka (simulasi).`
                          );
                        }}
                        className="w-full text-left px-2.5 py-1.5 rounded-lg cursor-pointer hover:opacity-80"
                        style={{ color: 'var(--cds-text-primary)' }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="font-semibold" style={{ color: 'var(--cds-text-secondary)' }}>
                  {en ? 'Most Used & Test Catalog' : 'Paling banyak digunakan & Katalog Uji'}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {ecoPlugins.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className="p-3 rounded-xl border text-left space-y-1 cursor-pointer"
                      style={{
                        backgroundColor: activePlugin.id === p.id ? 'var(--cds-composer-bg)' : 'var(--cds-nested-bg)',
                        borderColor: activePlugin.id === p.id ? 'var(--cds-clay)' : 'var(--cds-border-subtle)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold">{p.name}</span>
                        <span className="text-[10px]" style={{ color: p.verified ? 'var(--cds-success)' : 'var(--cds-warning)' }}>
                          {p.verified ? (en ? 'Verified' : 'Terverifikasi') : en ? 'Unverified' : 'Tidak Terverifikasi'}
                        </span>
                      </div>
                      <div className="text-[11px]" style={{ color: 'var(--cds-text-secondary)' }}>
                        {p.summary}
                      </div>
                      <div className="text-[10px]" style={{ color: 'var(--cds-text-muted)' }}>
                        {p.kind} · {p.publisher}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {renderAuditInspector(
                'var(--cds-nested-bg)',
                'var(--cds-sidebar-bg)',
                'var(--cds-border-line)',
                'var(--cds-text-primary)',
                'var(--cds-text-muted)',
                'var(--cds-text-primary)',
                'var(--cds-nested-bg)'
              )}
            </div>
          </div>
        ) : ecoTab === 'gpt' ? (
          /* ==================== NATIVE CHATGPT /plugins UI ([VERIFIED-LIVE] 2026-12-08) ==================== */
          <div
            className="theme-chatgpt rounded-2xl border overflow-hidden flex flex-col sm:flex-row min-h-[460px] text-xs"
            style={{
              backgroundColor: 'var(--gpt-page-bg)',
              borderColor: 'var(--gpt-border)',
              color: 'var(--gpt-text-primary)',
              fontFamily: 'var(--gpt-font-sans)',
            }}
          >
            <aside
              className="sm:w-52 p-3 border-b sm:border-b-0 sm:border-r flex flex-col justify-between gap-3"
              style={{ backgroundColor: 'var(--gpt-sidebar-bg)', borderColor: 'var(--gpt-border)' }}
            >
              <div className="space-y-1">
                <div className="px-2.5 py-1.5 font-bold text-sm">ChatGPT</div>
                {[
                  {
                    label: en ? 'New chat' : 'Obrolan baru',
                    icon: <MessageSquarePlus className="w-3.5 h-3.5" />,
                    desc: en ? 'Opens a new ChatGPT chat session.' : 'Membuka sesi obrolan ChatGPT baru.',
                  },
                  {
                    label: en ? 'Images' : 'Gambar',
                    icon: <ImageIcon className="w-3.5 h-3.5" />,
                    desc: en ? 'ChatGPT-generated image gallery.' : 'Galeri gambar buatan ChatGPT.',
                  },
                  {
                    label: en ? 'Library' : 'Pustaka',
                    icon: <BookOpen className="w-3.5 h-3.5" />,
                    desc: en ? 'Your collection of library files & media.' : 'Kumpulan file & media pustaka Anda.',
                  },
                ].map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => setLastOutput(`[Menu ${m.label}] ${m.desc}`)}
                    className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-85 hover:opacity-100 cursor-pointer text-left"
                    style={{ color: 'var(--gpt-text-secondary)' }}
                  >
                    {m.icon}
                    <span>{m.label}</span>
                  </button>
                ))}
                <div
                  className="px-2.5 py-2 rounded-lg flex items-center gap-2 font-semibold"
                  style={{ backgroundColor: 'var(--gpt-composer-bg)', color: 'var(--gpt-text-primary)' }}
                >
                  <Plug className="w-3.5 h-3.5" />
                  <span>{en ? 'Plugins' : 'Plugin'}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setUnlockedByEco((p) => ({ ...p, gpt: false }))}
                className="px-2.5 py-1.5 rounded-lg border text-[11px] flex items-center gap-1.5 cursor-pointer"
                style={{ borderColor: 'var(--gpt-border)', color: 'var(--gpt-text-secondary)' }}
              >
                <RotateCcw className="w-3 h-3" />
                <span>{en ? 'Restart from Home Screen' : 'Ulangi dari Layar Awal'}</span>
              </button>
            </aside>

            <div className="flex-1 p-5 space-y-4 min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xl font-semibold">{en ? 'Plugins' : 'Plugin'}</h3>
                <div className="flex items-center gap-2">
                  <div
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border"
                    style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                  >
                    <Search className="w-3.5 h-3.5" style={{ color: 'var(--gpt-text-muted)' }} />
                    <input
                      aria-label={en ? 'Search ChatGPT plugins' : 'Cari plugin ChatGPT'}
                      type="text"
                      placeholder={en ? 'Search plugins' : 'Cari plugin'}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent text-xs w-32"
                      style={{ color: 'var(--gpt-text-primary)' }}
                    />
                  </div>
                  <span
                    className="px-3 py-1.5 rounded-full font-semibold"
                    style={{ backgroundColor: 'var(--gpt-text-primary)', color: 'var(--gpt-page-bg)' }}
                  >
                    {en ? 'Add ⌄' : 'Tambahkan ⌄'}
                  </span>
                </div>
              </div>

              <div role="tablist" className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--gpt-border)' }}>
                <div className="flex gap-1.5">
                  {(['Plugin', 'Skills'] as const).map((t) => (
                    <button
                      key={t}
                      role="tab"
                      aria-selected={gptSubTab === t}
                      type="button"
                      onClick={() => setGptSubTab(t)}
                      className="px-3 py-1 rounded-full font-semibold cursor-pointer"
                      style={
                        gptSubTab === t
                          ? { backgroundColor: 'var(--gpt-surface-soft)', color: 'var(--gpt-text-primary)' }
                          : { color: 'var(--gpt-text-muted)' }
                      }
                    >
                      {t === 'Plugin' && en ? 'Plugins' : t}
                    </button>
                  ))}
                </div>
                <span className="text-[11px]" style={{ color: 'var(--gpt-text-muted)' }}>
                  {en ? 'Manage ↗ · chatgpt.com/plugins' : 'Kelola ↗ · chatgpt.com/plugins'}
                </span>
              </div>

              {gptSubTab === 'Skills' ? (
                <div className="p-8 text-center rounded-xl border space-y-1" style={{ borderColor: 'var(--gpt-border)' }}>
                  <div className="font-semibold">
                    {en ? 'Skills are not available for this account' : 'Skills tidak tersedia untuk akun ini'}
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--gpt-text-muted)' }}>
                    {en
                      ? 'Verified live at `chatgpt.com/skills` on a Free account (2026-12-08).'
                      : 'Terverifikasi live di `chatgpt.com/skills` pada akun Gratis (2026-12-08).'}
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {ecoPlugins.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedId(p.id)}
                        className="p-3 rounded-xl border text-left flex items-center justify-between gap-2 cursor-pointer"
                        style={{
                          backgroundColor: activePlugin.id === p.id ? 'var(--gpt-surface-elevated)' : 'var(--gpt-composer-bg)',
                          borderColor: activePlugin.id === p.id ? 'var(--gpt-accent-text)' : 'var(--gpt-border)',
                        }}
                      >
                        <div>
                          <div className="font-bold">{p.name}</div>
                          <div className="text-[11px]" style={{ color: 'var(--gpt-text-muted)' }}>
                            {p.summary}
                          </div>
                        </div>
                        <Plus className="w-4 h-4 shrink-0" />
                      </button>
                    ))}
                  </div>
                  {renderAuditInspector(
                    'var(--gpt-page-bg)',
                    'var(--gpt-composer-bg)',
                    'var(--gpt-border)',
                    'var(--gpt-text-primary)',
                    'var(--gpt-text-muted)',
                    'var(--gpt-text-primary)',
                    'var(--gpt-page-bg)'
                  )}
                </>
              )}
            </div>
          </div>
        ) : (
          /* ==================== GEMINI CLI EXTENSIONS TERMINAL ([VERIFIED-DOCS]) ==================== */
          <div
            className="theme-aistudio rounded-2xl border overflow-hidden p-4 space-y-3 text-xs"
            style={{
              backgroundColor: 'var(--ais-surface)',
              borderColor: 'var(--ais-outline)',
              color: 'var(--ais-text)',
              fontFamily: 'var(--ais-font-mono)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: 'var(--ais-outline-var)' }}>
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4" style={{ color: 'var(--ais-success)' }} />
                <span className="font-bold">Gemini CLI: `gemini extensions` ([VERIFIED-DOCS])</span>
              </div>
              <button
                type="button"
                onClick={() => setUnlockedByEco((p) => ({ ...p, gemini: false }))}
                className="px-2.5 py-1 rounded-lg border text-[11px] flex items-center gap-1 cursor-pointer"
                style={{ borderColor: 'var(--ais-outline)', color: 'var(--ais-text-muted)' }}
              >
                <RotateCcw className="w-3 h-3" />
                <span>{en ? 'Back to Gemini Web' : 'Kembali ke Web Gemini'}</span>
              </button>
            </div>
            <div className="text-[11px]" style={{ color: 'var(--ais-text-muted)' }}>
              {en
                ? 'Note: The `gemini.google.com` web app does not have a Plugin Marketplace; its equivalent is run via the CLI commands `gemini extensions install/list/update/uninstall`.'
                : 'Catatan: Aplikasi web `gemini.google.com` tidak memiliki Plugin Marketplace; padanannya dijalankan lewat perintah CLI `gemini extensions install/list/update/uninstall`.'}
            </div>
            {renderAuditInspector(
              'var(--ais-surface)',
              'var(--ais-container)',
              'var(--ais-outline)',
              'var(--ais-text-on-btn)',
              'var(--ais-text-muted)',
              'var(--ais-link)',
              'var(--ais-surface)'
            )}
          </div>
        )}
      </div>
    </div>
  );
};
