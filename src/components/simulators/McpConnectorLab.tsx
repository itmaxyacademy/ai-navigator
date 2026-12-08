import React, { useState } from 'react';
import {
  Link2,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Play,
  Lock,
  Unlock,
  Plus,
  Check,
  X,
  Trash2,
} from 'lucide-react';
import { PlatformEntryShell } from './PlatformEntryShell';

interface McpConnectorLabProps {
  onInteract?: () => void;
}

type PlatformKey = 'claude' | 'chatgpt' | 'gemini';
type ScopeMode = 'read_only' | 'read_write';

interface McpServerItem {
  id: string;
  name: string;
  url: string;
  oauthDone: boolean;
  connected: boolean;
  tools: Array<{ name: string; type: 'read' | 'write'; enabled: boolean }>;
}

const PLATFORM_META: Record<
  PlatformKey,
  {
    title: string;
    menuPath: string;
    themeClass: string;
    bgVar: string;
    cardVar: string;
    textVar: string;
    mutedVar: string;
    accentVar: string;
    borderVar: string;
    invokeHint: string;
    constraintBadge: string;
    statusTag: string;
  }
> = {
  claude: {
    title: 'Claude Custom Connectors',
    menuPath: 'claude.ai → Plugin Anda → Tambahkan → Tambahkan konektor kustom',
    themeClass: 'theme-claude',
    bgVar: 'var(--cds-page-bg)',
    cardVar: 'var(--cds-composer-bg)',
    textVar: 'var(--cds-text-primary)',
    mutedVar: 'var(--cds-text-secondary)',
    accentVar: 'var(--cds-clay)',
    borderVar: 'var(--cds-border-line)',
    invokeHint: 'Menu + ("Tambahkan file, konektor, dan lainnya") → Plugin',
    constraintBadge: 'Free: maks. 1 konektor kustom; Team/Enterprise diatur Owner [VERIFIED-LIVE/DOCS]',
    statusTag: '[VERIFIED-LIVE + DOCS]',
  },
  chatgpt: {
    title: 'ChatGPT Apps (Developer Mode)',
    menuPath: 'chatgpt.com → Settings → Apps (Developer Mode)',
    themeClass: 'theme-chatgpt',
    bgVar: 'var(--gpt-page-bg)',
    cardVar: 'var(--gpt-composer-bg)',
    textVar: 'var(--gpt-text-primary)',
    mutedVar: 'var(--gpt-text-secondary)',
    accentVar: 'var(--gpt-accent-text)',
    borderVar: 'var(--gpt-border)',
    invokeHint: 'Menu + ("Tambahkan file dan lainnya") atau @mention app',
    constraintBadge: 'Terbatas Business (Admin), Enterprise, & Edu (RBAC). Tidak tampil di Free/Plus [VERIFIED-DOCS]',
    statusTag: '[VERIFIED-DOCS]',
  },
  gemini: {
    title: 'Gemini Custom Apps',
    menuPath: 'gemini.google.com → Settings → Connected Apps → Custom apps',
    themeClass: 'theme-gemini',
    bgVar: 'var(--gem-page-bg)',
    cardVar: 'var(--gem-surface-elevated)',
    textVar: 'var(--gem-text-primary)',
    mutedVar: 'var(--gem-text-secondary)',
    accentVar: 'var(--gem-accent-link)',
    borderVar: 'var(--gem-divider)',
    invokeHint: '@mention app atau Upload & alat di composer',
    constraintBadge: 'Terbatas 18+, lokasi AS, akun pribadi, Bahasa Inggris, Keep Activity aktif [VERIFIED-DOCS]',
    statusTag: '[VERIFIED-DOCS]',
  },
};

const INITIAL_SERVERS: Record<PlatformKey, McpServerItem[]> = {
  claude: [
    {
      id: 'cl-drive',
      name: 'Google Drive Connector',
      url: 'https://mcp.example-workspace.id/drive/mcp',
      oauthDone: true,
      connected: true,
      tools: [
        { name: 'drive_search_files', type: 'read', enabled: true },
        { name: 'drive_read_doc', type: 'read', enabled: true },
        { name: 'drive_share_file', type: 'write', enabled: false },
      ],
    },
  ],
  chatgpt: [
    {
      id: 'gpt-crm',
      name: 'CRM Sandbox MCP',
      url: 'https://mcp.example-crm.id/mcp',
      oauthDone: true,
      connected: true,
      tools: [
        { name: 'crm_lookup_ticket', type: 'read', enabled: true },
        { name: 'crm_update_status', type: 'write', enabled: false },
      ],
    },
  ],
  gemini: [
    {
      id: 'gem-kb',
      name: 'Knowledge Base MCP',
      url: 'https://mcp.example-kb.id/mcp',
      oauthDone: true,
      connected: true,
      tools: [
        { name: 'kb_search_policy', type: 'read', enabled: true },
        { name: 'kb_append_note', type: 'write', enabled: false },
      ],
    },
  ],
};

export const McpConnectorLab: React.FC<McpConnectorLabProps> = ({ onInteract }) => {
  const [platform, setPlatform] = useState<PlatformKey>('claude');
  const [serversByPlatform, setServersByPlatform] = useState<Record<PlatformKey, McpServerItem[]>>(INITIAL_SERVERS);
  const [newUrl, setNewUrl] = useState('https://mcp.contoh-internal.id/mcp');
  const [pendingOAuthId, setPendingOAuthId] = useState<string | null>(null);
  const [scopeMode, setScopeMode] = useState<ScopeMode>('read_only');
  const [invokeInput, setInvokeInput] = useState('@connector ringkas status tiket terakhir');
  const [logs, setLogs] = useState<string[]>([
    '[Siap] Pilih platform (Claude, ChatGPT, atau Gemini), tambah URL MCP server, lakukan OAuth, pilih tool, lalu uji atau cabut akses.',
  ]);

  const meta = PLATFORM_META[platform];
  const servers = serversByPlatform[platform];

  const appendLog = (line: string) => {
    setLogs((prev) => [...prev.slice(-5), line]);
    onInteract?.();
  };

  const handleAddServer = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUrl = newUrl.trim();
    if (!cleanUrl.startsWith('https://')) {
      appendLog('[Error] URL server MCP harus memakai HTTPS yang valid.');
      return;
    }
    const id = `srv-${Date.now()}`;
    const item: McpServerItem = {
      id,
      name: `Custom MCP (${new URL(cleanUrl).hostname})`,
      url: cleanUrl,
      oauthDone: false,
      connected: false,
      tools: [
        { name: 'fetch_records', type: 'read', enabled: true },
        { name: 'write_record', type: 'write', enabled: false },
      ],
    };
    setServersByPlatform((prev) => ({ ...prev, [platform]: [item, ...prev[platform]] }));
    setPendingOAuthId(id);
    appendLog(`[Langkah 1/2] Server "${cleanUrl}" ditambahkan. Menunggu persetujuan OAuth...`);
  };

  const handleApproveOAuth = (id: string) => {
    setServersByPlatform((prev) => ({
      ...prev,
      [platform]: prev[platform].map((s) => (s.id === id ? { ...s, oauthDone: true, connected: true } : s)),
    }));
    setPendingOAuthId(null);
    appendLog('[Langkah 2/2] Autentikasi OAuth (PKCE) disetujui. Tool siap dipilih.');
  };

  const handleToggleTool = (serverId: string, toolName: string) => {
    setServersByPlatform((prev) => ({
      ...prev,
      [platform]: prev[platform].map((s) => {
        if (s.id !== serverId) return s;
        return {
          ...s,
          tools: s.tools.map((t) => {
            if (t.name !== toolName) return t;
            if (t.type === 'write' && scopeMode === 'read_only') {
              appendLog(`[Ditolak] Tool tulis "${t.name}" terkunci saat mode izin Read-Only aktif.`);
              return t;
            }
            return { ...t, enabled: !t.enabled };
          }),
        };
      }),
    }));
  };

  const handleInvoke = () => {
    const active = servers.find((s) => s.connected);
    if (!active) {
      appendLog('[Kosong] Belum ada server MCP terhubung pada platform ini.');
      return;
    }
    const enabledTools = active.tools.filter((t) => t.enabled).map((t) => t.name);
    if (enabledTools.length === 0) {
      appendLog('[Error] Pilih minimal 1 tool aktif sebelum memanggil konektor.');
      return;
    }
    appendLog(`[Eksekusi via ${meta.invokeHint}] "${invokeInput}" → memanggil [${enabledTools.join(', ')}] (sukses).`);
  };

  const handleRevoke = (serverId: string) => {
    setServersByPlatform((prev) => ({
      ...prev,
      [platform]: prev[platform].filter((s) => s.id !== serverId),
    }));
    if (pendingOAuthId === serverId) setPendingOAuthId(null);
    appendLog('[Dicabut] Akses OAuth & token server MCP dicabut.');
  };

  return (
    <div
      className={`${meta.themeClass} rounded-2xl overflow-hidden border`}
      style={{
        backgroundColor: meta.bgVar,
        color: meta.textVar,
        borderColor: meta.borderVar,
      }}
    >
      {/* Platform Selector Tabs */}
      <div
        className="p-3 border-b flex flex-wrap items-center justify-between gap-2"
        style={{ borderColor: meta.borderVar }}
      >
        <div role="tablist" aria-label="Pilih UI platform MCP" className="flex flex-wrap gap-1.5">
          {(['claude', 'chatgpt', 'gemini'] as const).map((key) => (
            <button
              key={key}
              role="tab"
              aria-selected={platform === key}
              type="button"
              onClick={() => setPlatform(key)}
              className="min-h-[44px] sm:min-h-[38px] px-3 rounded-lg border text-xs font-semibold capitalize"
              style={{
                backgroundColor: platform === key ? meta.cardVar : 'transparent',
                borderColor: platform === key ? meta.accentVar : meta.borderVar,
                color: meta.textVar,
              }}
            >
              {key === 'claude' ? 'Claude Connectors' : key === 'chatgpt' ? 'ChatGPT Apps' : 'Gemini Custom Apps'}
            </button>
          ))}
        </div>

        <span className="text-[11px] font-mono" style={{ color: meta.accentVar }}>
          {meta.statusTag}
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4 text-xs">
        <PlatformEntryShell platform={platform} goal="connector" onUnlock={onInteract}>
        {/* Path & Access Constraint Banner */}
        <div className="p-3 rounded-xl border space-y-1" style={{ backgroundColor: meta.cardVar, borderColor: meta.borderVar }}>
          <div className="font-semibold flex items-center gap-1.5">
            <Link2 className="w-4 h-4" style={{ color: meta.accentVar }} />
            <span>{meta.title}</span>
          </div>
          <div style={{ color: meta.mutedVar }}>Jalur UI: {meta.menuPath}</div>
          <div className="flex items-start gap-1.5 pt-1" style={{ color: meta.mutedVar }}>
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: meta.accentVar }} />
            <span>{meta.constraintBadge}</span>
          </div>
        </div>

        {/* Step 1: Tambah URL MCP + Scope Mode */}
        <form onSubmit={handleAddServer} className="grid grid-cols-1 md:grid-cols-12 gap-2 items-end">
          <div className="md:col-span-6 space-y-1">
            <label htmlFor="mcp-url-input" className="block font-medium" style={{ color: meta.mutedVar }}>
              1. URL Server MCP (Streamable HTTP)
            </label>
            <input
              id="mcp-url-input"
              type="url"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              className="w-full min-h-[44px] sm:min-h-[38px] px-3 rounded-lg border bg-transparent text-xs"
              style={{ borderColor: meta.borderVar, color: meta.textVar }}
            />
          </div>

          <div className="md:col-span-3 space-y-1">
            <span className="block font-medium" style={{ color: meta.mutedVar }}>
              Batas Izin (Least Privilege)
            </span>
            <div className="flex rounded-lg border p-0.5" style={{ borderColor: meta.borderVar }}>
              <button
                type="button"
                onClick={() => setScopeMode('read_only')}
                className="flex-1 min-h-[44px] sm:min-h-[32px] rounded text-[11px] flex items-center justify-center gap-1"
                style={{
                  backgroundColor: scopeMode === 'read_only' ? meta.cardVar : 'transparent',
                  color: meta.textVar,
                }}
              >
                <Lock className="w-3 h-3" /> Read-Only
              </button>
              <button
                type="button"
                onClick={() => setScopeMode('read_write')}
                className="flex-1 min-h-[44px] sm:min-h-[32px] rounded text-[11px] flex items-center justify-center gap-1"
                style={{
                  backgroundColor: scopeMode === 'read_write' ? meta.cardVar : 'transparent',
                  color: meta.textVar,
                }}
              >
                <Unlock className="w-3 h-3" /> Read+Write
              </button>
            </div>
          </div>

          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full min-h-[44px] sm:min-h-[38px] px-3 rounded-lg font-semibold flex items-center justify-center gap-1.5 border"
              style={{ backgroundColor: meta.cardVar, borderColor: meta.accentVar, color: meta.textVar }}
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Server</span>
            </button>
          </div>
        </form>

        {/* Step 2 & 3: Server List, OAuth Approval, Tool Selection & Revoke */}
        <div className="space-y-2.5">
          {servers.length === 0 ? (
            <div className="p-4 rounded-xl border text-center" style={{ borderColor: meta.borderVar, color: meta.mutedVar }}>
              Belum ada konektor MCP aktif pada {meta.title}. Tambahkan URL server di atas.
            </div>
          ) : (
            servers.map((srv) => (
              <div
                key={srv.id}
                className="p-3.5 rounded-xl border space-y-2.5"
                style={{ backgroundColor: meta.cardVar, borderColor: meta.borderVar }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold flex items-center gap-1.5">
                      {srv.connected ? (
                        <CheckCircle2 className="w-3.5 h-3.5" style={{ color: meta.accentVar }} />
                      ) : (
                        <ShieldCheck className="w-3.5 h-3.5" style={{ color: meta.mutedVar }} />
                      )}
                      <span>{srv.name}</span>
                    </div>
                    <div className="text-[11px] font-mono" style={{ color: meta.mutedVar }}>
                      {srv.url}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {!srv.oauthDone && (
                      <button
                        type="button"
                        onClick={() => handleApproveOAuth(srv.id)}
                        className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg border font-semibold text-[11px]"
                        style={{ borderColor: meta.accentVar, color: meta.accentVar }}
                      >
                        2. Setujui OAuth
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRevoke(srv.id)}
                      className="min-h-[44px] sm:min-h-[32px] px-2.5 rounded-lg border text-[11px] flex items-center gap-1"
                      style={{ borderColor: meta.borderVar, color: meta.mutedVar }}
                    >
                      <Trash2 className="w-3 h-3" />
                      <span>Cabut Akses</span>
                    </button>
                  </div>
                </div>

                {/* Tool Toggles */}
                <div className="flex flex-wrap gap-1.5">
                  {srv.tools.map((tool) => (
                    <button
                      key={tool.name}
                      type="button"
                      disabled={!srv.connected}
                      onClick={() => handleToggleTool(srv.id, tool.name)}
                      className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-full border text-[11px] flex items-center gap-1.5 disabled:opacity-40"
                      style={{
                        borderColor: tool.enabled ? meta.accentVar : meta.borderVar,
                      }}
                    >
                      {tool.enabled ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                      <span className="font-mono">{tool.name}</span>
                      <span style={{ color: meta.mutedVar }}>({tool.type})</span>
                    </button>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Step 4: Use in Chat */}
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={invokeInput}
            onChange={(e) => setInvokeInput(e.target.value)}
            aria-label="Prompt uji pemanggilan tool MCP"
            className="flex-1 min-w-[200px] min-h-[44px] sm:min-h-[38px] px-3 rounded-lg border bg-transparent text-xs"
            style={{ borderColor: meta.borderVar, color: meta.textVar }}
          />
          <button
            type="button"
            onClick={handleInvoke}
            className="min-h-[44px] sm:min-h-[38px] px-3.5 rounded-lg border font-semibold flex items-center gap-1.5"
            style={{ backgroundColor: meta.cardVar, borderColor: meta.accentVar, color: meta.textVar }}
          >
            <Play className="w-3.5 h-3.5" />
            <span>Pakai di Chat</span>
          </button>
        </div>

        {/* Contoh Pemakaian & Output Tool di Chat */}
        <div
          className="p-3 rounded-xl border space-y-2 text-[11px]"
          style={{ backgroundColor: meta.cardVar, borderColor: meta.borderVar }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold" style={{ color: meta.textVar }}>
              Contoh Output Pemanggilan Tool MCP
            </span>
            <span className="font-mono text-[10px]" style={{ color: meta.accentVar }}>
              Prompt -&gt; Tool Read-Only/Write -&gt; Hasil di Chat
            </span>
          </div>
          <div
            className="p-2.5 rounded-lg border font-mono space-y-1"
            style={{ backgroundColor: meta.bgVar, borderColor: meta.borderVar, color: meta.textVar }}
          >
            {logs.map((l, idx) => (
              <div key={idx}>{l}</div>
            ))}
            {logs.length === 1 && (
              <div style={{ color: meta.mutedVar }}>
                Contoh hasil: `drive_read_doc` mengembalikan 3 butir ringkasan tiket tanpa memberi izin hapus/kirim eksternal.
              </div>
            )}
          </div>
        </div>
        </PlatformEntryShell>
      </div>
    </div>
  );
};
