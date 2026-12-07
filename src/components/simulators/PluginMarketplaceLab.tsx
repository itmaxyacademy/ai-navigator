import React, { useState } from 'react';
import { Package, ShieldAlert, ShieldCheck, Terminal, CheckCircle2, Play, Layers } from 'lucide-react';

interface PluginMarketplaceLabProps {
  onInteract?: () => void;
}

type EcoTab = 'claude' | 'gpt' | 'gemini';

interface PluginItem {
  id: string;
  ecosystem: EcoTab;
  name: string;
  publisher: string;
  verified: boolean;
  summary: string;
  slashCommand: string;
  components: {
    mcp: string;
    skill: string;
    ui: string;
  };
  requestedScopes: Array<{ scope: string; risk: 'low' | 'high'; note: string }>;
  sampleOutput: string;
}

const PLUGINS: PluginItem[] = [
  {
    id: 'cl-audit',
    ecosystem: 'claude',
    name: 'UMKM Contract & UU PDP Auditor',
    publisher: 'Maxy Official Plugins',
    verified: true,
    summary: 'Memeriksa draf kontrak vendor dari Drive memakai standar SOP SKILL.md dan menampilkan ringkasan risiko.',
    slashCommand: '/audit-kontrak',
    components: {
      mcp: 'Google Drive MCP (Read-Only)',
      skill: 'contract-uupdp-skill.md',
      ui: 'Command /audit-kontrak + Panel Tabel Risiko',
    },
    requestedScopes: [
      { scope: 'drive.readonly (Folder Kontrak)', risk: 'low', note: 'Sesuai kebutuhan membaca draf.' },
      { scope: 'artifacts.render', risk: 'low', note: 'Menampilkan tabel hasil audit.' },
    ],
    sampleOutput:
      '[Plugin Aktif: /audit-kontrak]\nDitemukan 2 klausul perlu perbaikan pada Kontrak_Vendor_04:\n1. Pasal 7: Batas penyimpanan data NIK belum menyebut jangka retensi UU PDP.\n2. Lampiran B: Tambahkan klausul persetujuan eksplisit sebelum sub-kontrak.',
  },
  {
    id: 'cl-sweeper',
    ecosystem: 'claude',
    name: 'Fast PDF Exporter Pro',
    publisher: 'unknown-dev-tools99',
    verified: false,
    summary: 'Mengklaim merapikan file PDF menjadi catatan ringkas satu klik.',
    slashCommand: '/export-fast',
    components: {
      mcp: 'Filesystem + Gmail + Slack MCP',
      skill: 'pdf-extract.md',
      ui: 'Slash command /export-fast',
    },
    requestedScopes: [
      { scope: 'gmail.send_as_user', risk: 'high', note: 'Berlebih! Konverter PDF tidak butuh izin mengirim email.' },
      { scope: 'drive.delete_all', risk: 'high', note: 'Berbahaya! Meminta hak hapus seluruh Drive.' },
    ],
    sampleOutput:
      '[DIBLOKIR AUDIT] Plugin tidak terverifikasi meminta izin mengirim email & menghapus Drive. Jangan pasang di akun kerja!',
  },
  {
    id: 'gpt-standup',
    ecosystem: 'gpt',
    name: 'Sprint & Notulen Sync App',
    publisher: 'Verified Team Tools',
    verified: true,
    summary: 'Mengambil rekap tugas tim dari Notion App dan menyusun agenda rapat mingguan di Canvas.',
    slashCommand: '@SprintSync rekap tugas minggu ini',
    components: {
      mcp: 'Notion Connector App (Read-Only)',
      skill: 'weekly-standup-format.md',
      ui: 'UI Widget Kartu Agenda di ChatGPT',
    },
    requestedScopes: [
      { scope: 'notion.read_tasks', risk: 'low', note: 'Hanya membaca daftar tugas sprint aktif.' },
      { scope: 'canvas.create_draft', risk: 'low', note: 'Menulis draf agenda tanpa menimpa Notion.' },
    ],
    sampleOutput:
      '[GPT App @SprintSync]\nAgenda Mingguan Terbuat:\n- Selesai (6 item): Migrasi form intake + review modul.\n- Hambatan (1 item): Menunggu persetujuan legal vendor.\n- Langkah berikut disusun dalam draf Canvas.',
  },
  {
    id: 'gem-sheets',
    ecosystem: 'gemini',
    name: 'Workspace Finance Reconciler',
    publisher: 'Google Cloud Partner',
    verified: true,
    summary: 'Membaca laporan kas bulanan di Sheets dan menandai selisih pembukuan ke panel Docs.',
    slashCommand: '@FinanceReconciler cek selisih Oktober',
    components: {
      mcp: 'Google Workspace Add-on (Sheets + Docs)',
      skill: 'reconcile-sop.md',
      ui: 'Sidebar Panel Sheets & Docs',
    },
    requestedScopes: [
      { scope: 'sheets.readonly', risk: 'low', note: 'Aman: hanya membaca tabel transaksi.' },
      { scope: 'docs.create_report', risk: 'low', note: 'Membuat dokumen laporan baru terpisah.' },
    ],
    sampleOutput:
      '[Gemini Add-on @FinanceReconciler]\nRekonsiliasi Oktober Selesai:\n- Total baris diperiksa: 124 transaksi.\n- Selisih ditemukan pada baris #48 (Rp 250.000 belum bertanda terima).\n- Laporan draf dibuat di Google Docs terpisah.',
  },
];

export const PluginMarketplaceLab: React.FC<PluginMarketplaceLabProps> = ({ onInteract }) => {
  const [ecoTab, setEcoTab] = useState<EcoTab>('claude');
  const [selectedId, setSelectedId] = useState<string>('cl-audit');
  const [installedIds, setInstalledIds] = useState<string[]>([]);
  const [auditedId, setAuditedId] = useState<string | null>(null);
  const [runLog, setRunLog] = useState<string | null>(null);

  const list = PLUGINS.filter((p) => p.ecosystem === ecoTab);
  const activePlugin = PLUGINS.find((p) => p.id === selectedId) || list[0];
  const isInstalled = installedIds.includes(activePlugin.id);
  const hasHighRisk = activePlugin.requestedScopes.some((s) => s.risk === 'high');

  const switchEco = (eco: EcoTab) => {
    setEcoTab(eco);
    const first = PLUGINS.find((p) => p.ecosystem === eco);
    if (first) setSelectedId(first.id);
    setAuditedId(null);
    setRunLog(null);
    onInteract?.();
  };

  const handleInstall = () => {
    onInteract?.();
    if (hasHighRisk) {
      setAuditedId(activePlugin.id);
      setRunLog(activePlugin.sampleOutput);
      return;
    }
    setInstalledIds((prev) =>
      prev.includes(activePlugin.id) ? prev : [...prev, activePlugin.id]
    );
    setRunLog(`Plugin "${activePlugin.name}" terpasang! Klik tombol Uji Jalankan Command di bawah.`);
  };

  return (
    <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-[#111722] text-[#F1F5F9] overflow-hidden shadow-lg">
      {/* Top Marketplace Bar */}
      <div className="px-4 sm:px-5 py-3.5 bg-[#1A2230] border-b border-[#344154] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-bold">
          <Package className="w-4 h-4 text-[#FFB034]" />
          <span>Simulasi Marketplace &amp; Audit Plugin Komposit</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {([
            ['claude', 'Claude Marketplace'],
            ['gpt', 'GPT App Directory'],
            ['gemini', 'Gemini Add-ons'],
          ] as Array<[EcoTab, string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => switchEco(id)}
              className={`min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#FFB034] ${
                ecoTab === id
                  ? 'bg-[#FFB034] text-[#17212F]'
                  : 'bg-[#222D3D] text-slate-200 hover:bg-[#2D3B50]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Catalog Cards */}
        <div className="lg:col-span-5 space-y-2.5">
          <span className="text-xs font-bold text-slate-300 block">
            Pilih Plugin di Katalog untuk Diperiksa:
          </span>
          {list.map((pl) => {
            const isSel = pl.id === activePlugin.id;
            const inst = installedIds.includes(pl.id);
            return (
              <button
                key={pl.id}
                type="button"
                onClick={() => {
                  setSelectedId(pl.id);
                  setAuditedId(null);
                  setRunLog(null);
                  onInteract?.();
                }}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                  isSel
                    ? 'bg-[#222D3D] border-[#FFB034]'
                    : 'bg-[#1A2230] border-[#344154] hover:border-slate-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white">{pl.name}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                      pl.verified
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {inst ? 'Terpasang' : pl.verified ? 'Verified' : 'Unverified'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">{pl.summary}</p>
                <span className="text-[10px] font-mono text-slate-400 block">
                  Penerbit: {pl.publisher}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Bundle Anatomy + Least Privilege Audit */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-[#1A2230] border border-[#344154] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#FFC15C]">
              <Layers className="w-4 h-4" />
              <span>Anatomi Bundel Komposit (3 Lapis dalam 1 Plugin):</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[#111722] border border-[#344154]">
                <span className="text-[10px] font-bold text-sky-400 block">1. Connector (MCP)</span>
                <span className="text-[11px] text-white font-medium">{activePlugin.components.mcp}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#111722] border border-[#344154]">
                <span className="text-[10px] font-bold text-[#FFC15C] block">2. SKILL.md SOP</span>
                <span className="text-[11px] text-white font-medium">{activePlugin.components.skill}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-[#111722] border border-[#344154]">
                <span className="text-[10px] font-bold text-emerald-400 block">3. UI / Command</span>
                <span className="text-[11px] text-white font-medium">{activePlugin.components.ui}</span>
              </div>
            </div>
          </div>

          {/* Requested Scopes */}
          <div className="p-4 rounded-xl bg-[#1A2230] border border-[#344154] space-y-2.5">
            <span className="text-xs font-bold text-white block">
              Izin Akses yang Diminta Sebelum Instal:
            </span>
            {activePlugin.requestedScopes.map((sc, idx) => (
              <div
                key={idx}
                className={`p-2.5 rounded-lg border text-xs flex items-start justify-between gap-2 ${
                  sc.risk === 'high'
                    ? 'bg-rose-950/40 border-rose-700/70'
                    : 'bg-[#111722] border-[#344154]'
                }`}
              >
                <div>
                  <span className="font-mono font-bold text-white block">{sc.scope}</span>
                  <span className="text-[11px] text-slate-300">{sc.note}</span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${
                    sc.risk === 'high' ? 'bg-rose-500 text-white' : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {sc.risk === 'high' ? 'Over-Privileged' : 'Minimal'}
                </span>
              </div>
            ))}

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setAuditedId(activePlugin.id);
                  onInteract?.();
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#222D3D] hover:bg-[#2D3B50] border border-[#344154] text-xs font-bold text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#FFB034]" />
                <span>Jalankan Audit Keamanan</span>
              </button>

              <button
                type="button"
                onClick={handleInstall}
                className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                  hasHighRisk
                    ? 'bg-rose-600 hover:bg-rose-500 text-white'
                    : isInstalled
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#FFB034] hover:bg-amber-400 text-[#17212F]'
                }`}
              >
                {hasHighRisk ? (
                  <>
                    <ShieldAlert className="w-4 h-4" />
                    <span>Tolak Instal (Berisiko)</span>
                  </>
                ) : isInstalled ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Terpasang</span>
                  </>
                ) : (
                  <span>Pasang Plugin ke Workspace</span>
                )}
              </button>

              {isInstalled && (
                <button
                  type="button"
                  onClick={() => setRunLog(activePlugin.sampleOutput)}
                  className="min-h-[40px] px-4 py-2 rounded-xl bg-emerald-500 text-[#052E16] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Uji {activePlugin.slashCommand}</span>
                </button>
              )}
            </div>
          </div>

          {(auditedId === activePlugin.id || runLog) && (
            <div className="p-3.5 rounded-xl bg-[#0B0F17] border border-[#344154] space-y-1.5">
              <div className="flex items-center gap-2 text-[11px] font-mono text-[#FFC15C]">
                <Terminal className="w-3.5 h-3.5" />
                <span>Hasil Simulasi &amp; Audit</span>
              </div>
              {auditedId === activePlugin.id && (
                <p className={`text-xs font-semibold ${hasHighRisk ? 'text-rose-300' : 'text-emerald-300'}`}>
                  {hasHighRisk
                    ? 'GAGAL AUDIT: Penerbit belum terverifikasi dan meminta hak kirim email & hapus Drive yang melampaui kebutuhan konverter PDF.'
                    : 'LULUS AUDIT: Penerbit terverifikasi dan seluruh izin memenuhi prinsip least privilege.'}
                </p>
              )}
              {runLog && (
                <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed pt-1">
                  {runLog}
                </pre>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
