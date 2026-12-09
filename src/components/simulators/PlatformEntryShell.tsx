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
import { useContentLocale } from '../../i18n/contentRegistry';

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
  const { language } = useContentLocale();
  const en = language === 'en';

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
            <span>{en ? `Navigated from home UI to ${GOAL_TITLE[goal]}` : `Berhasil masuk dari UI awal ke ${GOAL_TITLE[goal]}`}</span>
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
            <span>{en ? 'Replay from Home' : 'Ulangi dari Layar Awal'}</span>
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
            {en ? `Click Guide · ${badge}` : `Panduan Klik · ${badge}`}
          </span>
          <span className="font-semibold">{instruction}</span>
        </div>
        <button
          type="button"
          onClick={completeNavigation}
          className="text-[11px] font-semibold underline cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {en ? 'Jump to feature' : 'Langsung ke fitur'}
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
        ? (en
            ? 'Step 1/2: In the left sidebar of Claude home, click the "Plugins" menu.'
            : 'Langkah 1/2: Di bilah sisi kiri beranda Claude, klik menu "Plugin".')
        : goal === 'connector'
        ? (en
            ? 'Step 2/2: Click the "Connectors" filter or the "+ Add" button to add a custom connector.'
            : 'Langkah 2/2: Klik filter "Konektor" atau tombol "Tambahkan" untuk menambah konektor kustom.')
        : goal === 'skills'
        ? (en
            ? 'Step 2/2: Click the "Skills" filter or "+ Add" button to manage SKILL.md.'
            : 'Langkah 2/2: Klik filter "Skills" atau tombol "Tambahkan" untuk mengelola SKILL.md.')
        : (en
            ? 'Step 2/2: Click "Show all" or open the Plugin catalog.'
            : 'Langkah 2/2: Klik "Tampilkan semua" atau buka katalog Plugin.');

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
                { label: en ? 'New chat' : 'Buat baru', icon: <MessageSquarePlus className="w-3.5 h-3.5" />, desc: en ? 'Starts a new Claude chat session (Ctrl+Shift+O).' : 'Memulai sesi chat Claude baru (Ctrl+Shift+O).' },
                { label: en ? 'Search' : 'Cari', icon: <Search className="w-3.5 h-3.5" />, desc: en ? 'Searches chat history and projects (Ctrl+Shift+K).' : 'Mencari riwayat chat dan proyek (Ctrl+Shift+K).' },
                { label: en ? 'Projects' : 'Proyek', icon: <FolderOpen className="w-3.5 h-3.5" />, desc: en ? 'Opens Claude Projects for persistent knowledge & instructions.' : 'Membuka Claude Projects untuk knowledge & instruksi tetap.' },
                { label: en ? 'Artifacts' : 'Artefak', icon: <Layers className="w-3.5 h-3.5" />, desc: en ? 'Gallery of saved code, docs, and interactive components.' : 'Galeri artefak kode, dokumen, dan komponen tersimpan.' },
                { label: 'Code', icon: <Terminal className="w-3.5 h-3.5" />, tag: en ? 'Upgrade' : 'Tingkatkan', desc: en ? 'Claude Code in web/CLI (requires paid plan).' : 'Claude Code di web/CLI (memerlukan paket berbayar).' },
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
                <span>{en ? 'Plugins' : 'Plugin'}</span>
                {step === 0 && (
                  <span className="ml-auto text-[10px] font-bold" style={{ color: 'var(--cds-clay)' }}>
                    {en ? 'Click →' : 'Klik →'}
                  </span>
                )}
              </button>
            </div>

            <div
              className="px-2.5 py-2 rounded-lg flex items-center justify-between text-[11px]"
              style={{ backgroundColor: 'var(--cds-bg-neutral)', color: 'var(--cds-text-secondary)' }}
            >
              <span>{en ? 'Learner · Free' : 'Peserta · Free'}</span>
            </div>
          </aside>

          {/* Area Utama Claude */}
          <div className="flex-1 p-5 flex flex-col justify-between">
            {step === 0 ? (
              <div className="my-auto max-w-lg mx-auto w-full space-y-5 text-center">
                <div className="text-2xl" style={{ fontFamily: 'var(--cds-font-voice)' }}>
                  {en ? 'Evening, how is it going?' : 'Malam, gimana kabarnya?'}
                </div>
                <div
                  className="p-3.5 rounded-2xl border text-left space-y-3"
                  style={{ backgroundColor: 'var(--cds-composer-bg)', borderColor: 'var(--cds-border-subtle)' }}
                >
                  <div style={{ color: 'var(--cds-text-muted)' }}>{en ? 'Write your prompt to Claude' : 'Tulis prompt Anda ke Claude'}</div>
                  <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--cds-text-secondary)' }}>
                    <span>{en ? '+ Add files, connectors, and more' : '+ Tambahkan file, konektor, dan lainnya'}</span>
                    <span>{en ? 'Sonnet 4.5 Medium' : 'Sonnet 5.5 Sedang'}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-lg font-bold">{en ? 'Plugins (`claude.ai/plugins`)' : 'Plugin (`claude.ai/plugins`)'}</h4>
                  <button
                    type="button"
                    onClick={completeNavigation}
                    className="px-3 py-1.5 rounded-lg border font-bold cursor-pointer"
                    style={highlightStyle(true, 'var(--cds-fill-brand)', 'var(--cds-clay)')}
                  >
                    {en ? '+ Add' : '+ Tambahkan'}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    { id: en ? 'All' : 'Semua', active: goal === 'plugin' },
                    { id: en ? 'Connectors' : 'Konektor', active: goal === 'connector' },
                    { id: 'Skills', active: goal === 'skills' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={completeNavigation}
                      className="px-3 py-1.5 rounded-full border font-semibold cursor-pointer"
                      style={highlightStyle(f.active, 'var(--cds-bg-neutral)', 'var(--cds-border-line)')}
                    >
                      {f.id} {f.active ? (en ? '← Click' : '← Klik') : ''}
                    </button>
                  ))}
                </div>

                <div
                  className="p-3 rounded-xl border space-y-1"
                  style={{ backgroundColor: 'var(--cds-nested-bg)', borderColor: 'var(--cds-border-subtle)' }}
                >
                  <div className="font-bold">{en ? 'Your Plugins & Most Used' : 'Plugin Anda & Paling banyak digunakan'}</div>
                  <div style={{ color: 'var(--cds-text-muted)' }}>
                    {en ? (
                      <>Click a filter tab or the <strong>+ Add</strong> button above to open the {GOAL_TITLE[goal]} simulator.</>
                    ) : (
                      <>Klik tab filter atau tombol <strong>+ Tambahkan</strong> di atas untuk membuka simulator {GOAL_TITLE[goal]}.</>
                    )}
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
        ? (en
            ? 'Step 1/1: In ChatGPT left sidebar, click "Plugins" (chatgpt.com/plugins).'
            : 'Langkah 1/1: Di sidebar kiri ChatGPT, klik "Plugin" (chatgpt.com/plugins).')
        : step === 0
        ? (en
            ? 'Step 1/3: In the bottom-left corner of ChatGPT, click "Open profile menu".'
            : 'Langkah 1/3: Di pojok kiri bawah ChatGPT, klik "Buka menu profil".')
        : step === 1
        ? (en
            ? 'Step 2/3: In the opened profile menu, click "Settings".'
            : 'Langkah 2/3: Pada menu profil yang terbuka, klik "Pengaturan".')
        : goal === 'connector'
        ? (en
            ? 'Step 3/3: In Settings → "Integrations" section, click "Plugins" (or Developer Mode [VERIFIED-DOCS]).'
            : 'Langkah 3/3: Di Pengaturan → bagian "Integrasi", klik "Plugin" (atau Developer Mode [VERIFIED-DOCS]).')
        : (en
            ? 'Step 3/3: ChatGPT web has no separate Skills menu; click "Open Codex CLI (~/.codex/skills/)".'
            : 'Langkah 3/3: Di ChatGPT web belum ada menu Skills terpisah, klik "Buka Codex CLI (~/.codex/skills/)".');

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
                { label: en ? 'New chat' : 'Obrolan baru', icon: <MessageSquarePlus className="w-3.5 h-3.5" />, desc: en ? 'Starts a new ChatGPT session.' : 'Memulai sesi chat ChatGPT baru.' },
                { label: en ? 'Images' : 'Gambar', icon: <ImageIcon className="w-3.5 h-3.5" />, desc: en ? 'Opens ChatGPT image gallery & creation.' : 'Membuka galeri & pembuatan gambar ChatGPT.' },
                { label: en ? 'Library' : 'Pustaka', icon: <BookOpen className="w-3.5 h-3.5" />, desc: en ? 'Displays all your saved images and library files.' : 'Menampilkan semua gambar dan file pustaka Anda.' },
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
                <span>{en ? 'Plugins' : 'Plugin'}</span>
                {goal === 'plugin' && (
                  <span className="ml-auto text-[10px] font-bold" style={{ color: 'var(--gpt-accent-text)' }}>
                    {en ? 'Click →' : 'Klik →'}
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
                  <div className="px-2 py-1 opacity-70">{en ? 'Personalization' : 'Personalisasi'}</div>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="w-full text-left px-2 py-1.5 rounded-lg border font-bold flex items-center justify-between cursor-pointer"
                    style={highlightStyle(true, 'var(--gpt-surface-soft)', 'var(--gpt-border)')}
                  >
                    <span>{en ? 'Settings' : 'Pengaturan'}</span>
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
                <span>{en ? 'Open profile menu' : 'Buka menu profil'}</span>
                {goal !== 'plugin' && step === 0 && (
                  <span className="ml-auto text-[10px]" style={{ color: 'var(--gpt-accent-text)' }}>
                    {en ? 'Click ↑' : 'Klik ↑'}
                  </span>
                )}
              </button>
            </div>
          </aside>

          {/* Area Utama ChatGPT */}
          <div className="flex-1 p-5 flex flex-col justify-center">
            {step < 2 ? (
              <div className="max-w-lg mx-auto w-full space-y-4 text-center">
                <div className="text-xl font-semibold">{en ? 'Where should we start?' : 'Mulai dari mana?'}</div>
                <div
                  className="p-3.5 rounded-2xl border text-left space-y-2"
                  style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                >
                  <div style={{ color: 'var(--gpt-text-muted)' }}>{en ? 'Ask ChatGPT' : 'Tanya ChatGPT'}</div>
                  <div className="text-[11px]" style={{ color: 'var(--gpt-text-secondary)' }}>
                    {en ? '+ Add files and more · Thinking' : '+ Tambahkan file dan lainnya · Berpikir'}
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-md mx-auto w-full space-y-3">
                <div className="font-bold text-sm">{en ? 'ChatGPT Settings (`chatgpt.com/settings`)' : 'Pengaturan ChatGPT (`chatgpt.com/settings`)'}</div>
                <div
                  className="p-3 rounded-xl border space-y-2"
                  style={{ backgroundColor: 'var(--gpt-composer-bg)', borderColor: 'var(--gpt-border)' }}
                >
                  <div className="text-[11px] font-bold" style={{ color: 'var(--gpt-text-muted)' }}>
                    {en ? 'Integrations & Extensibility' : 'Integrasi & Ekstensibilitas'}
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
                      <span>{en ? 'Open Codex CLI (`~/.codex/skills/`) [VERIFIED-DOCS]' : 'Buka Codex CLI (`~/.codex/skills/`) [VERIFIED-DOCS]'}</span>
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
      ? (en
          ? 'Step 1/2: In the bottom-left sidebar of Gemini, click "Settings".'
          : 'Langkah 1/2: Di sidebar kiri bawah Gemini, klik "Setelan".')
      : goal === 'connector'
      ? (en
          ? 'Step 2/2: On ID accounts, Custom apps may be hidden (18+ US [VERIFIED-DOCS]). Click simulated "Custom apps" in the menu.'
          : 'Langkah 2/2: Di akun ID, Custom apps belum tampil (khusus 18+ AS [VERIFIED-DOCS]). Klik simulasi "Custom apps" di menu.')
      : goal === 'skills'
      ? (en
          ? 'Step 2/2: Web offers "Gems"; for standard SKILL.md click "Open Gemini CLI (~/.gemini/skills/)".'
          : 'Langkah 2/2: Di web tersedia "Gem"; untuk standar SKILL.md klik "Buka Gemini CLI (~/.gemini/skills/)".')
      : (en
          ? 'Step 2/2: Gemini web has no Plugin Store; click "Open Gemini CLI Extensions" for the equivalent.'
          : 'Langkah 2/2: Web Gemini tidak punya Plugin Store; padanannya klik "Buka Gemini CLI Extensions".');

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
              { label: en ? 'New chat' : 'Percakapan baru', icon: <MessageSquarePlus className="w-3.5 h-3.5" />, desc: en ? 'Starts a new Gemini conversation.' : 'Memulai obrolan Gemini baru.' },
              { label: en ? 'Saved items' : 'Koleksi', icon: <FolderOpen className="w-3.5 h-3.5" />, desc: en ? 'Displays all saved assets & documents.' : 'Menampilkan semua aset & dokumen yang disimpan.' },
              { label: en ? 'Images' : 'Gambar', icon: <ImageIcon className="w-3.5 h-3.5" />, desc: en ? 'Gallery of Gemini-generated images.' : 'Galeri gambar hasil generasi Gemini.' },
              { label: en ? 'Study' : 'Pelajar', icon: <Compass className="w-3.5 h-3.5" />, desc: en ? 'Guided study tools & practice quizzes.' : 'Alat belajar terpandu & latihan soal.' },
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
                  {en ? 'Settings & help (live ID)' : 'Setelan dan bantuan (live ID)'}
                </div>
                <div className="px-2 py-1 opacity-75">{en ? 'Personal Intelligence' : 'Kecerdasan Personal'}</div>
                <div className="px-2 py-1 opacity-75">Gems</div>
                <button
                  type="button"
                  onClick={completeNavigation}
                  className="w-full text-left px-2.5 py-1.5 rounded-lg border font-bold flex items-center justify-between cursor-pointer"
                  style={highlightStyle(true, 'var(--gem-tonal-bg)', 'var(--gem-accent-link)')}
                >
                  <span>
                    {goal === 'connector'
                      ? (en ? 'Custom apps (US Simulation)' : 'Custom apps (Simulasi AS)')
                      : goal === 'skills'
                      ? (en ? 'Open Gemini CLI Skills' : 'Buka Gemini CLI Skills')
                      : (en ? 'Open Gemini CLI Extensions' : 'Buka Gemini CLI Extensions')}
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
              <span>{en ? 'Settings' : 'Setelan'}</span>
              {step === 0 && (
                <span className="ml-auto text-[10px]" style={{ color: 'var(--gem-accent-link)' }}>
                  {en ? 'Click ↑' : 'Klik ↑'}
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
              <span>{en ? 'Where should we start?' : 'Sebaiknya kita mulai dari mana?'}</span>
            </div>
            <div
              className="p-3.5 rounded-2xl border text-left space-y-2"
              style={{ backgroundColor: 'var(--gem-surface)', borderColor: 'var(--gem-divider)' }}
            >
              <div style={{ color: 'var(--gem-text-muted)' }}>{en ? 'Enter a prompt for Gemini' : 'Masukkan perintah untuk Gemini'}</div>
              <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--gem-text-secondary)' }}>
                <span>{en ? '+ Upload & tools · Chat | Tasks' : '+ Upload & alat · Obrolan | Tugas'}</span>
                <span>Hydrogen High</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
