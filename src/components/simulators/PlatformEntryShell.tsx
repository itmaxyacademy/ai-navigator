import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  FolderOpen,
  Image as ImageIcon,
  Layers,
  MessageSquarePlus,
  Plug,
  RotateCcw,
  Search,
  Settings,
  Sparkles,
  Terminal,
  User,
} from 'lucide-react';

export type EntryPlatform = 'claude' | 'chatgpt' | 'gemini';
export type EntryGoal = 'connector' | 'skills' | 'plugin';

interface PlatformEntryShellProps {
  platform: EntryPlatform;
  goal: EntryGoal;
  children: React.ReactNode;
  onUnlock?: () => void;
}

const GOAL_TITLE: Record<EntryGoal, string> = {
  connector: 'Connector (MCP)',
  skills: 'Agent Skills (SKILL.md)',
  plugin: 'Plugin / Extensions',
};

export const PlatformEntryShell: React.FC<PlatformEntryShellProps> = ({
  platform,
  goal,
  children,
  onUnlock,
}) => {
  const [step, setStep] = useState<number>(0);
  const [unlocked, setUnlocked] = useState<boolean>(false);
  const [freeRoamNote, setFreeRoamNote] = useState<string | null>(null);

  // Reset langkah navigasi saat peserta berpindah platform
  useEffect(() => {
    setStep(0);
    setUnlocked(false);
    setFreeRoamNote(null);
  }, [platform, goal]);

  const completeNavigation = () => {
    setUnlocked(true);
    onUnlock?.();
  };

  if (unlocked) {
    return (
      <div className="space-y-2.5">
        <div
          className="px-3.5 py-2 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs"
          style={{
            backgroundColor: 'var(--color-surface-raised)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text)',
          }}
        >
          <span className="flex items-center gap-1.5 font-semibold" style={{ color: 'var(--color-success)' }}>
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Berhasil masuk dari UI awal ke {GOAL_TITLE[goal]}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setUnlocked(false);
            }}
            className="min-h-[44px] sm:min-h-[32px] px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <RotateCcw className="w-3 h-3" />
            <span>Ulangi dari Layar Awal</span>
          </button>
        </div>
        {children}
      </div>
    );
  }

  const guideBanner = (instruction: string, badge: string) => (
    <div
      className="px-4 py-2.5 border-b space-y-1.5 text-xs"
      style={{
        backgroundColor: 'var(--color-surface-raised)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-text)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{
              backgroundColor: 'var(--color-brand-action)',
              color: 'var(--color-on-brand-action)',
            }}
          >
            Panduan Klik · {badge}
          </span>
          <span className="font-semibold">{instruction}</span>
        </div>
        <button
          type="button"
          onClick={completeNavigation}
          className="text-[11px] font-semibold underline cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Langsung ke fitur
        </button>
      </div>
      {freeRoamNote && (
        <div className="text-[11px] font-medium" style={{ color: 'var(--color-brand)' }}>
          [Free Roam] {freeRoamNote}
        </div>
      )}
    </div>
  );

  const highlightStyle = (active: boolean, baseBg: string, baseBorder: string): React.CSSProperties =>
    active
      ? {
          backgroundColor: baseBg,
          borderColor: 'var(--color-brand-action)',
          boxShadow: '0 0 0 2px var(--color-brand-action)',
        }
      : {
          backgroundColor: baseBg,
          borderColor: baseBorder,
        };

  // 1. Claude (claude.ai/new -> Plugin -> Semua/Konektor/Skills)
  if (platform === 'claude') {
    const stepText =
      step === 0
        ? `Langkah 1/2: Di bilah sisi kiri beranda Claude, klik menu "Plugin".`
        : goal === 'connector'
        ? `Langkah 2/2: Klik filter "Konektor" atau tombol "Tambahkan" untuk menambah konektor kustom.`
        : goal === 'skills'
        ? `Langkah 2/2: Klik filter "Skills" atau tombol "Tambahkan" untuk mengelola SKILL.md.`
        : `Langkah 2/2: Klik "Tampilkan semua" atau buka katalog Plugin.`;

    return (
      <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
        {guideBanner(stepText, '[VERIFIED-LIVE] claude.ai')}
        <div
          className="theme-claude flex flex-col sm:flex-row min-h-[380px] text-xs"
          style={{
            backgroundColor: 'var(--cds-page-bg)',
            color: 'var(--cds-text-primary)',
            fontFamily: 'var(--cds-font-sans)',
          }}
        >
          {/* Bilah sisi kiri Claude */}
          <aside
            className="sm:w-56 p-3 border-b sm:border-b-0 sm:border-r flex flex-col justify-between gap-3"
            style={{ backgroundColor: 'var(--cds-sidebar-bg)', borderColor: 'var(--cds-border-subtle)' }}
          >
            <div className="space-y-1">
              <div className="px-2.5 py-1.5 font-bold text-sm">Claude</div>
              {[
                { label: 'Buat baru', icon: <MessageSquarePlus className="w-3.5 h-3.5" />, desc: 'Memulai sesi chat Claude baru (Ctrl+Shift+O).' },
                { label: 'Cari', icon: <Search className="w-3.5 h-3.5" />, desc: 'Mencari riwayat chat dan proyek (Ctrl+Shift+K).' },
                { label: 'Proyek', icon: <FolderOpen className="w-3.5 h-3.5" />, desc: 'Membuka Claude Projects untuk knowledge & instruksi tetap.' },
                { label: 'Artefak', icon: <Layers className="w-3.5 h-3.5" />, desc: 'Galeri artefak kode, dokumen, dan komponen tersimpan.' },
                { label: 'Code', icon: <Terminal className="w-3.5 h-3.5" />, tag: 'Tingkatkan', desc: 'Claude Code di web/CLI (memerlukan paket berbayar).' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setFreeRoamNote(`Menu "${item.label}": ${item.desc}`)}
                  className="w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between opacity-85 hover:opacity-100 cursor-pointer text-left"
                  style={{ color: 'var(--cds-text-secondary)' }}
                >
                  <span className="flex items-center gap-2">
                    {item.icon}
                    <span>{item.label}</span>
                  </span>
                  {item.tag && (
                    <span className="text-[10px]" style={{ color: 'var(--cds-text-accent)' }}>
                      {item.tag}
                    </span>
                  )}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full px-2.5 py-2 rounded-lg border flex items-center gap-2 font-semibold cursor-pointer text-left"
                style={highlightStyle(
                  step === 0,
                  step === 1 ? 'var(--cds-bg-neutral-hover)' : 'transparent',
                  'transparent'
                )}
              >
                <Plug className="w-3.5 h-3.5" style={{ color: 'var(--cds-clay)' }} />
                <span>Plugin</span>
                {step === 0 && (
                  <span className="ml-auto text-[10px] font-bold" style={{ color: 'var(--cds-clay)' }}>
                    Klik →
                  </span>
                )}
              </button>
            </div>

            <div
              className="px-2.5 py-2 rounded-lg flex items-center justify-between text-[11px]"
              style={{ backgroundColor: 'var(--cds-bg-neutral)', color: 'var(--cds-text-secondary)' }}
            >
              <span>Peserta · Free</span>
            </div>
          </aside>

          {/* Area Utama Claude */}
          <div className="flex-1 p-5 flex flex-col justify-between">
            {step === 0 ? (
              <div className="my-auto max-w-lg mx-auto w-full space-y-5 text-center">
                <div className="text-2xl" style={{ fontFamily: 'var(--cds-font-voice)' }}>
                  Malam, gimana kabarnya?
                </div>
                <div
                  className="p-3.5 rounded-2xl border text-left space-y-3"
                  style={{ backgroundColor: 'var(--cds-composer-bg)', borderColor: 'var(--cds-border-subtle)' }}
                >
                  <div style={{ color: 'var(--cds-text-muted)' }}>Tulis prompt Anda ke Claude</div>
                  <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--cds-text-secondary)' }}>
                    <span>+ Tambahkan file, konektor, dan lainnya</span>
                    <span>Sonnet 5.5 Sedang</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-bold">Plugin (`claude.ai/plugins`)</h4>
                  <button
                    type="button"
                    onClick={completeNavigation}
                    className="px-3 py-1.5 rounded-lg border font-bold cursor-pointer"
                    style={highlightStyle(true, 'var(--cds-fill-brand)', 'var(--cds-clay)')}
                  >
                    + Tambahkan
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'Semua', active: goal === 'plugin' },
                    { id: 'Konektor', active: goal === 'connector' },
                    { id: 'Skills', active: goal === 'skills' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={completeNavigation}
                      className="px-3 py-1.5 rounded-full border font-semibold cursor-pointer"
                      style={highlightStyle(f.active, 'var(--cds-bg-neutral)', 'var(--cds-border-line)')}
                    >
                      {f.id} {f.active ? '← Klik' : ''}
                    </button>
                  ))}
                </div>

                <div
                  className="p-3 rounded-xl border space-y-1"
                  style={{ backgroundColor: 'var(--cds-nested-bg)', borderColor: 'var(--cds-border-subtle)' }}
                >
                  <div className="font-bold">Plugin Anda &amp; Paling banyak digunakan</div>
                  <div style={{ color: 'var(--cds-text-muted)' }}>
                    Klik tab filter atau tombol <strong>+ Tambahkan</strong> di atas untuk membuka simulator {GOAL_TITLE[goal]}.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 2. ChatGPT (chatgpt.com -> Plugin / Buka menu profil -> Pengaturan -> Integrasi)
  if (platform === 'chatgpt') {
    const stepText =
      goal === 'plugin'
        ? 'Langkah 1/1: Di sidebar kiri ChatGPT, klik "Plugin" (chatgpt.com/plugins).'
        : step === 0
        ? 'Langkah 1/3: Di pojok kiri bawah ChatGPT, klik "Buka menu profil".'
        : step === 1
        ? 'Langkah 2/3: Pada menu profil yang terbuka, klik "Pengaturan".'
        : goal === 'connector'
        ? 'Langkah 3/3: Di Pengaturan → bagian "Integrasi", klik "Plugin" (atau Developer Mode [VERIFIED-DOCS]).'
        : 'Langkah 3/3: Di ChatGPT web belum ada menu Skills terpisah, klik "Buka Codex CLI (~/.codex/skills/)".';

    return (
      <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
        {guideBanner(stepText, '[VERIFIED-LIVE + DOCS] chatgpt.com')}
        <div
          className="theme-chatgpt flex flex-col sm:flex-row min-h-[380px] text-xs"
          style={{
            backgroundColor: 'var(--gpt-page-bg)',
            color: 'var(--gpt-text-primary)',
            fontFamily: 'var(--gpt-font-sans)',
          }}
        >
          {/* Sidebar ChatGPT */}
          <aside
            className="sm:w-56 p-3 border-b sm:border-b-0 sm:border-r flex flex-col justify-between gap-3"
            style={{ backgroundColor: 'var(--gpt-sidebar-bg)', borderColor: 'var(--gpt-border)' }}
          >
            <div className="space-y-1">
              <div className="px-2.5 py-1.5 font-bold text-sm">ChatGPT</div>
              {[
                { label: 'Obrolan baru', icon: <MessageSquarePlus className="w-3.5 h-3.5" />, desc: 'Memulai sesi chat ChatGPT baru.' },
                { label: 'Gambar', icon: <ImageIcon className="w-3.5 h-3.5" />, desc: 'Membuka galeri & pembuatan gambar ChatGPT.' },
                { label: 'Pustaka', icon: <BookOpen className="w-3.5 h-3.5" />, desc: 'Menampilkan semua gambar dan file pustaka Anda.' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setFreeRoamNote(`Menu "${item.label}": ${item.desc}`)}
                  className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-85 hover:opacity-100 cursor-pointer text-left"
                  style={{ color: 'var(--gpt-text-secondary)' }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}

              <button
                type="button"
                onClick={() => (goal === 'plugin' ? completeNavigation() : undefined)}
                className="w-full px-2.5 py-2 rounded-lg border flex items-center gap-2 font-semibold cursor-pointer text-left"
                style={highlightStyle(goal === 'plugin', 'var(--gpt-composer-bg)', 'transparent')}
              >
                <Plug className="w-3.5 h-3.5" />
                <span>Plugin</span>
                {goal === 'plugin' && (
                  <span className="ml-auto text-[10px] font-bold" style={{ color: 'var(--gpt-accent-text)' }}>
                    Klik →
                  </span>
                )}
              </button>
            </div>

            <div className="space-y-1.5 relative">
              {step === 1 && (
                <div
                  className="p-1.5 rounded-xl border space-y-1"
                  style={{ backgroundColor: 'var(--gpt-surface-elevated)', borderColor: 'var(--gpt-border)' }}
                >
                  <div className="px-2 py-1 opacity-70">Personalisasi</div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full text-left px-2 py-1.5 rounded-lg border font-bold flex items-center justify-between cursor-pointer"
                    style={highlightStyle(true, 'var(--gpt-surface-soft)', 'var(--gpt-border)')}
                  >
                    <span>Pengaturan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => (goal !== 'plugin' ? setStep(1) : undefined)}
                className="w-full px-2.5 py-2 rounded-lg border flex items-center gap-2 font-semibold cursor-pointer text-left"
                style={highlightStyle(
                  goal !== 'plugin' && step === 0,
                  'var(--gpt-composer-bg)',
                  'var(--gpt-border)'
                )}
              >
                <User className="w-3.5 h-3.5" />
                <span>Buka menu profil</span>
                {goal !== 'plugin' && step === 0 && (
                  <span className="ml-auto text-[10px]" style={{ color: 'var(--gpt-accent-text)' }}>
                    Klik ↑
                  </span>
                )}
              </button>
            </div>
          </aside>

          {/* Area Utama ChatGPT */}
          <div className="flex-1 p-5 flex flex-col justify-center">
            {step < 2 ? (
              <div className="max-w-lg mx-auto w-full space-y-4 text-center">
                <div className="text-xl font-semibold">Mulai dari mana?</div>
                <div
                  className="p-3.5 rounded-2xl border text-left space-y-2"
                  style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                >
                  <div style={{ color: 'var(--gpt-text-muted)' }}>Tanya ChatGPT</div>
                  <div className="text-[11px]" style={{ color: 'var(--gpt-text-secondary)' }}>
                    + Tambahkan file dan lainnya · Berpikir
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-md mx-auto w-full space-y-3">
                <div className="font-bold text-sm">Pengaturan ChatGPT (`chatgpt.com/settings`)</div>
                <div
                  className="p-3 rounded-xl border space-y-2"
                  style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                >
                  <div className="text-[11px] font-bold" style={{ color: 'var(--gpt-text-muted)' }}>
                    Integrasi &amp; Ekstensibilitas
                  </div>
                  {goal === 'connector' ? (
                    <button
                      type="button"
                      onClick={completeNavigation}
                      className="w-full p-2.5 rounded-lg border text-left flex items-center justify-between font-bold cursor-pointer"
                      style={highlightStyle(true, 'var(--gpt-surface-elevated)', 'var(--gpt-border)')}
                    >
                      <span>Plugin / Apps (Developer Mode · [VERIFIED-DOCS])</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={completeNavigation}
                      className="w-full p-2.5 rounded-lg border text-left flex items-center justify-between font-bold cursor-pointer"
                      style={highlightStyle(true, 'var(--gpt-surface-elevated)', 'var(--gpt-border)')}
                    >
                      <span>Buka Codex CLI (`~/.codex/skills/`) [VERIFIED-DOCS]</span>
                      <Terminal className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 3. Gemini (gemini.google.com/app -> Setelan -> Gem / Custom apps / Gemini CLI)
  const geminiStepText =
    step === 0
      ? 'Langkah 1/2: Di sidebar kiri bawah Gemini, klik "Setelan".'
      : goal === 'connector'
      ? 'Langkah 2/2: Di akun ID, Custom apps belum tampil (khusus 18+ AS [VERIFIED-DOCS]). Klik simulasi "Custom apps" di menu.'
      : goal === 'skills'
      ? 'Langkah 2/2: Di web tersedia "Gem"; untuk standar SKILL.md klik "Buka Gemini CLI (~/.gemini/skills/)".'
      : 'Langkah 2/2: Web Gemini tidak punya Plugin Store; padanannya klik "Buka Gemini CLI Extensions".';

  return (
    <div className="rounded-2xl border overflow-hidden" style={{ borderColor: 'var(--color-border)' }}>
      {guideBanner(geminiStepText, '[VERIFIED-LIVE + DOCS] gemini.google.com')}
      <div
        className="theme-gemini flex flex-col sm:flex-row min-h-[380px] text-xs"
        style={{
          backgroundColor: 'var(--gem-page-bg)',
          color: 'var(--gem-text-primary)',
          fontFamily: 'var(--gem-font-sans)',
        }}
      >
        {/* Sidebar Gemini */}
        <aside
          className="sm:w-56 p-3 border-b sm:border-b-0 sm:border-r flex flex-col justify-between gap-3"
          style={{ backgroundColor: 'var(--gem-sidebar-bg)', borderColor: 'var(--gem-divider)' }}
        >
          <div className="space-y-1">
            <div className="px-2.5 py-1.5 font-bold text-sm">Gemini</div>
            {[
              { label: 'Percakapan baru', icon: <MessageSquarePlus className="w-3.5 h-3.5" />, desc: 'Memulai obrolan Gemini baru.' },
              { label: 'Koleksi', icon: <FolderOpen className="w-3.5 h-3.5" />, desc: 'Menampilkan semua aset & dokumen yang disimpan.' },
              { label: 'Gambar', icon: <ImageIcon className="w-3.5 h-3.5" />, desc: 'Galeri gambar hasil generasi Gemini.' },
              { label: 'Pelajar', icon: <Compass className="w-3.5 h-3.5" />, desc: 'Alat belajar terpandu & latihan soal.' },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setFreeRoamNote(`Menu "${item.label}": ${item.desc}`)}
                className="w-full px-2.5 py-1.5 rounded-lg flex items-center gap-2 opacity-85 hover:opacity-100 cursor-pointer text-left"
                style={{ color: 'var(--gem-text-secondary)' }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            {step === 1 && (
              <div
                className="p-2 rounded-xl border space-y-1.5"
                style={{ backgroundColor: 'var(--gem-surface-elevated)', borderColor: 'var(--gem-divider)' }}
              >
                <div className="px-2 py-0.5 text-[10px]" style={{ color: 'var(--gem-text-muted)' }}>
                  Setelan dan bantuan (live ID)
                </div>
                <div className="px-2 py-1 opacity-75">Kecerdasan Personal</div>
                <div className="px-2 py-1 opacity-75">Gem</div>
                <button
                  type="button"
                  onClick={completeNavigation}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg border font-bold flex items-center justify-between cursor-pointer"
                  style={highlightStyle(true, 'var(--gem-tonal-bg)', 'var(--gem-accent-link)')}
                >
                  <span>
                    {goal === 'connector'
                      ? 'Custom apps (Simulasi AS)'
                      : goal === 'skills'
                      ? 'Buka Gemini CLI Skills'
                      : 'Buka Gemini CLI Extensions'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full px-2.5 py-2 rounded-lg border flex items-center gap-2 font-semibold cursor-pointer text-left"
              style={highlightStyle(step === 0, 'var(--gem-surface)', 'var(--gem-divider)')}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Setelan</span>
              {step === 0 && (
                <span className="ml-auto text-[10px]" style={{ color: 'var(--gem-accent-link)' }}>
                  Klik ↑
                </span>
              )}
            </button>
          </div>
        </aside>

        {/* Area Utama Gemini */}
        <div className="flex-1 p-5 flex flex-col justify-center">
          <div className="max-w-lg mx-auto w-full space-y-4 text-center">
            <div className="text-xl font-semibold flex items-center justify-center gap-2">
              <Sparkles className="w-5 h-5" style={{ color: 'var(--gem-accent-link)' }} />
              <span>Sebaiknya kita mulai dari mana?</span>
            </div>
            <div
              className="p-3.5 rounded-2xl border text-left space-y-2"
              style={{ backgroundColor: 'var(--gem-surface)', borderColor: 'var(--gem-divider)' }}
            >
              <div style={{ color: 'var(--gem-text-muted)' }}>Masukkan perintah untuk Gemini</div>
              <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--gem-text-secondary)' }}>
                <span>+ Upload &amp; alat · Obrolan | Tugas</span>
                <span>Hydrogen Tinggi</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
