import React, { useEffect, useMemo, useState } from 'react';
import { Sparkles, CheckCircle2, AlertCircle, Send, Copy, Check, ArrowRightLeft } from 'lucide-react';
import { generateWithGemini } from '../../services/gemini';
import { FormattedOutput } from '../FormattedOutput';
import { useContentLocale } from '../../i18n/contentRegistry';

interface PromptBuilderLabProps {
  mode: 'before-after' | 'rctfa';
  onInteract?: () => void;
}

const getRctfaPresets = (en: boolean) => [
  {
    label: en ? 'Culinary SME (Stock)' : 'UMKM Kuliner (Stok)',
    role: en ? 'Culinary SME operations consultant' : 'Konsultan operasional UMKM kuliner',
    context: en
      ? 'Small cafe in Surabaya with 4 staff, frequently running out of raw ingredients on weekends.'
      : 'Kafe kecil di Surabaya dengan 4 staf, sering kehabisan bahan baku saat akhir pekan.',
    task: en
      ? 'Create a daily stock checklist and minimum reorder thresholds for 8 core ingredients.'
      : 'Susun checklist stok harian dan batas minimum pemesanan ulang untuk 8 bahan utama.',
    format: en
      ? '4-column table (Ingredient, Unit, Minimum Threshold, Check Schedule), maximum 10 rows.'
      : 'Tabel 4 kolom (Bahan, Satuan, Batas Minimum, Jadwal Cek) maksimal 10 baris.',
    action: en
      ? 'Used by the shift lead every Thursday afternoon to decide weekend supply orders.'
      : 'Dipakai kepala shift setiap Kamis sore untuk memutuskan order belanja akhir pekan.',
  },
  {
    label: en ? 'HR (Safe Evaluation)' : 'HRD (Evaluasi Aman)',
    role: en ? 'HR development analyst' : 'Analis pengembangan SDM',
    context: en
      ? 'Quarterly performance notes for 5 anonymized staff codes [Staff-A through Staff-E] without ID numbers or real names.'
      : 'Catatan kinerja kuartalan untuk 5 kode staf teranonim [Staf-A s.d. Staf-E] tanpa NIK maupun nama asli.',
    task: en
      ? 'Summarize key strengths and 1 relevant training recommendation for each staff code.'
      : 'Rangkum kekuatan utama dan 1 usulan pelatihan relevan untuk masing-masing kode staf.',
    format: en
      ? 'Numbered list per staff code, max 70 words per point, objective tone.'
      : 'Daftar bernomor per kode staf, maksimal 70 kata per poin, nada objektif.',
    action: en
      ? 'Serves as material for 1-on-1 coaching discussions between the manager and each team member.'
      : 'Menjadi bahan diskusi pembinaan empat mata manajer dengan masing-masing anggota tim.',
  },
  {
    label: 'B2B Marketing',
    role: en ? 'B2B digital marketing strategist' : 'Strategis pemasaran digital B2B',
    context: en
      ? 'Task management app for remote teams in Indonesia, Rp 0 ad budget this month, 2-person team.'
      : 'Aplikasi manajemen tugas untuk tim remote di Indonesia, anggaran iklan Rp 0 bulan ini, tim beranggotakan 2 orang.',
    task: en
      ? 'Propose 3 organic early-user acquisition channels executable within 14 days.'
      : 'Usulkan 3 kanal akuisisi pengguna awal organik yang bisa dieksekusi dalam 14 hari.',
    format: en
      ? 'Table (Channel, Execution Steps, Hours/Week, Success Metric).'
      : 'Tabel (Kanal, Langkah Eksekusi, Jam Kerja/Minggu, Indikator Keberhasilan).',
    action: en
      ? 'Used in Monday morning meeting by 2 co-founders to pick 1 primary channel this week.'
      : 'Dipakai rapat Senin pagi oleh 2 co-founder untuk memilih 1 kanal utama minggu ini.',
  },
  {
    label: en ? 'Operations & Policy (Pakuwon)' : 'Operasional & Kebijakan (Pakuwon)',
    role: en ? 'Operations / Internal Communications Staff' : 'Staf Operasional / Komunikasi Internal',
    context: en
      ? 'Collection of 4 weekly meeting minutes (security, housekeeping, engineering) with no tenant or employee personal data.'
      : 'Kumpulan 4 notulen rapat mingguan (keamanan, kebersihan, teknisi) tanpa data pribadi penghuni maupun karyawan.',
    task: en
      ? 'Summarize key achievements, urgent operational issues, SOP compliance status, and follow-up recommendations.'
      : 'Ringkas pencapaian utama, isu operasional mendesak, status kepatuhan SOP, dan rekomendasi tindak lanjut.',
    format: en
      ? '5 executive summary bullet points + 1 key data table ready for slides; formal yet warm tone.'
      : '5 poin ringkasan eksekutif + 1 tabel data kunci siap diubah ke slide; nada formal namun hangat.',
    action: en
      ? 'Used by mall management (Audience: Board of Directors & Division Heads) to decide next month’s SOP improvements.'
      : 'Dipakai manajemen mal (Audience: Direksi & Kepala Divisi) untuk keputusan perbaikan SOP bulan depan.',
  },
];

export const PromptBuilderLab: React.FC<PromptBuilderLabProps> = ({ mode, onInteract }) => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const rctfaPresets = useMemo(() => getRctfaPresets(en), [en]);

  // Before-After state (Modul 6)
  const rawPrompt = en ? 'Write a coffee sales caption.' : 'Buat caption jualan kopi.';
  const [addAudience, setAddAudience] = useState(true);
  const [addFewShot, setAddFewShot] = useState(false);
  const [addNegativeConstraint, setAddNegativeConstraint] = useState(false);

  // RCTF-A state (Modul 7)
  const [selectedPresetIdx, setSelectedPresetIdx] = useState<number | null>(0);
  const [role, setRole] = useState(() => getRctfaPresets(en)[0].role);
  const [context, setContext] = useState(() => getRctfaPresets(en)[0].context);
  const [task, setTask] = useState(() => getRctfaPresets(en)[0].task);
  const [format, setFormat] = useState(() => getRctfaPresets(en)[0].format);
  const [action, setAction] = useState(() => getRctfaPresets(en)[0].action);

  const [aiResult, setAiResult] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedPresetIdx === null) return;
    const p = rctfaPresets[selectedPresetIdx];
    if (p) {
      setRole(p.role);
      setContext(p.context);
      setTask(p.task);
      setFormat(p.format);
      setAction(p.action);
    }
  }, [selectedPresetIdx, rctfaPresets]);

  const combinedBeforeAfterPrompt = useMemo(() => {
    const parts = [rawPrompt];
    if (addAudience) {
      parts.push(
        en
          ? 'Target audience: office workers aged 23-35 in Jakarta who need convenient coffee before morning meetings.'
          : 'Target audiens: pekerja kantoran usia 23-35 tahun di Jakarta yang butuh kopi praktis sebelum rapat pagi.'
      );
    }
    if (addFewShot) {
      parts.push(
        en
          ? 'Follow this concise style:\nExample 1: "9 AM meeting? 250ml palm sugar iced coffee ready to keep you focused with zero queue."\nExample 2: "Brew in 10 seconds, power through until evening."'
          : 'Ikuti gaya ringkas ini:\nContoh 1: "Rapat jam 9? Es kopi gula aren 250ml siap temani fokusmu tanpa antre."\nContoh 2: "Seduh 10 detik, kerja tuntas sampai sore."'
      );
    }
    if (addNegativeConstraint) {
      parts.push(
        en
          ? 'Constraints: max 35 words per option, do not use words like "revolutionary", "world’s best", or invent discount promos.'
          : 'Batasan: maksimal 35 kata per opsi, jangan pakai kata "revolusioner", "terbaik di dunia", atau mengarang promo diskon.'
      );
    }
    return parts.join('\n');
  }, [rawPrompt, addAudience, addFewShot, addNegativeConstraint, en]);

  const combinedRctfaPrompt = useMemo(() => {
    const emptyText = en ? '(empty)' : '(kosong)';
    return [
      `[ROLE]: ${role || emptyText}`,
      `[CONTEXT]: ${context || emptyText}`,
      `[TASK]: ${task || emptyText}`,
      `[FORMAT]: ${format || emptyText}`,
      `[ACTION/AIM]: ${action || emptyText}`,
    ].join('\n');
  }, [role, context, task, format, action, en]);

  const rctfaChecks = useMemo(() => {
    const items = [
      {
        key: 'R',
        label: 'Role -> Delegation',
        ok: role.trim().length >= 8,
        hint: en ? 'Specify a clear role along with its domain.' : 'Sebutkan peran spesifik beserta bidangnya.',
      },
      {
        key: 'C',
        label: 'Context -> Description & Diligence',
        ok: context.trim().length >= 15,
        hint: en
          ? 'Include audience, situation, and constraints without personal data.'
          : 'Sertakan audiens, situasi, dan batasan tanpa data pribadi.',
      },
      {
        key: 'T',
        label: 'Task -> Delegation & Description',
        ok: task.trim().length >= 12,
        hint: en ? 'Start with a clear operational action verb.' : 'Mulai dengan kata kerja operasional yang jelas.',
      },
      {
        key: 'F',
        label: 'Format -> Description & Discernment',
        ok: format.trim().length >= 10,
        hint: en
          ? 'Specify output shape (table, bullets, word limit).'
          : 'Tentukan bentuk output (tabel, poin, batas kata).',
      },
      {
        key: 'A',
        label: 'Action/Aim -> Discernment & Diligence',
        ok: action.trim().length >= 15,
        hint: en
          ? 'Explain the real decision made after receiving the output.'
          : 'Jelaskan keputusan nyata sesudah output diterima.',
      },
    ];
    const hasPiiWarning = /\b\d{16}\b|nik\s*:|@gmail\.com|password/i.test(context);
    const score = Math.round((items.filter((i) => i.ok).length / items.length) * 100);
    return { items, score, hasPiiWarning };
  }, [role, context, task, format, action, en]);

  const handleRunSimulation = async () => {
    onInteract?.();
    setIsLoading(true);
    const promptToSend = mode === 'before-after' ? combinedBeforeAfterPrompt : combinedRctfaPrompt;
    try {
      const live = await generateWithGemini(promptToSend);
      if (live) {
        setAiResult(live);
        return;
      }
    } catch {
      // Fall back to deterministic simulator response below when offline
    } finally {
      setIsLoading(false);
    }

    if (mode === 'before-after') {
      const improved = [
        addAudience
          ? en
            ? '1. Stay sharp for your 9 AM meeting: ready-to-drink coffee delivered to your office lobby before the call starts.'
            : '1. Fokus jam 9 pagi tinggal selangkah: botol kopi siap minum antar ke lobi kantormu sebelum rapat mulai.'
          : en
          ? '1. Enjoy fresh coffee every day with your friends and family!'
          : '1. Nikmati kopi segar setiap hari bersama teman dan keluarga Anda!',
        addFewShot
          ? en
            ? '2. Tight deadline? Grab a 250ml cold brew to stay locked in until evening.'
            : '2. Deadline mepet? Seduh dingin 250ml biar tetap fokus sampai sore.'
          : en
          ? '2. Quality coffee to brighten your wonderful day.'
          : '2. Kopi berkualitas untuk menemani hari yang menyenangkan.',
        addNegativeConstraint
          ? en
            ? '(Free of hyperbole and fabricated promo claims per negative constraints).'
            : '(Bebas kata hiperbola dan bebas klaim promo fiktif sesuai batasan negatif).'
          : en
          ? '(Note: no negative constraints set yet, so the model tends to use cliché phrasing).'
          : '(Catatan: belum ada batasan negatif sehingga model cenderung memakai kalimat klise).',
      ].join('\n');
      setAiResult(improved);
    } else {
      setAiResult(
        en
          ? `RCTF-A Output Simulation (Completeness Score ${rctfaChecks.score}%)\n\n` +
              `Perspective (${role || 'General'}): output tailored for context "${context || 'not filled'}".\n\n` +
              `1. Task Execution Summary: ${task || 'Task not detailed yet'}\n` +
              `2. Output Presentation per Format: ${format || 'Format not specified yet'}\n` +
              `3. Action/Aim Readiness: ${action || 'Real decision goal not filled yet'}\n\n` +
              `Discernment Checklist: verify numbers/assumptions before using in the Action/Aim step.`
          : `Simulasi Output RCTF-A (Skor Kelengkapan ${rctfaChecks.score}%)\n\n` +
              `Sudut pandang (${role || 'Umum'}): hasil disusun untuk konteks "${context || 'belum diisi'}".\n\n` +
              `1. Ringkasan Eksekusi Task: ${task || 'Tugas belum dirinci'}\n` +
              `2. Penyajian sesuai Format: ${format || 'Format belum ditentukan'}\n` +
              `3. Kesiapan Action/Aim: ${action || 'Tujuan keputusan nyata belum diisi'}\n\n` +
              `Checklist Discernment: periksa angka/asumsi sebelum dipakai pada langkah Action/Aim.`
      );
    }
  };

  const handleCopy = () => {
    const textToCopy = mode === 'before-after' ? combinedBeforeAfterPrompt : combinedRctfaPrompt;
    navigator.clipboard?.writeText(textToCopy)?.catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (mode === 'before-after') {
    return (
      <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 bg-[#F8FAFC] dark:bg-[#222D3D] border-b border-[#D7DEE7] dark:border-[#344154] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ArrowRightLeft className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
            <span className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">Before-After Prompt Lab</span>
          </div>
          <span className="text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
            {en ? 'Toggle technique blocks' : 'Aktifkan blok teknik'}
          </span>
        </div>

        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {[
              {
                id: 'aud',
                label: en ? '+ Target Audience' : '+ Target Audiens',
                checked: addAudience,
                toggle: () => setAddAudience((v) => !v),
              },
              {
                id: 'few',
                label: en ? '+ Few-Shot Examples' : '+ Contoh Few-Shot',
                checked: addFewShot,
                toggle: () => setAddFewShot((v) => !v),
              },
              {
                id: 'neg',
                label: en ? '+ Negative Constraints' : '+ Batasan Negatif',
                checked: addNegativeConstraint,
                toggle: () => setAddNegativeConstraint((v) => !v),
              },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  item.toggle();
                  onInteract?.();
                }}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-bold border text-left transition-colors cursor-pointer ${
                  item.checked
                    ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                    : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                }`}
              >
                {item.checked ? '✓ ' : '+ '}
                {item.label.replace('+ ', '')}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 space-y-1.5">
              <div className="font-bold text-rose-800 dark:text-rose-300">
                {en ? 'Initial Prompt (Before)' : 'Prompt Awal (Before)'}
              </div>
              <p className="font-mono text-[#17212F] dark:text-[#F1F5F9]">{rawPrompt}</p>
              <p className="text-[#475569] dark:text-[#C0CAD8] pt-1 border-t border-rose-200 dark:border-rose-900/60">
                {en
                  ? 'Generic output: "Enjoy the best cup of coffee for your extraordinary day!" (cliché and unfocused).'
                  : 'Output umum: "Nikmati secangkir kopi terbaik untuk harimu yang luar biasa!" (klise dan tidak terarah).'}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 space-y-1.5">
              <div className="font-bold text-emerald-800 dark:text-emerald-300">
                {en ? 'Structured Prompt (After)' : 'Prompt Terstruktur (After)'}
              </div>
              <pre className="whitespace-pre-wrap font-mono text-[11px] text-[#17212F] dark:text-[#F1F5F9]">
                {combinedBeforeAfterPrompt}
              </pre>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleRunSimulation}
              disabled={isLoading}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs flex items-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isLoading ? (en ? 'Running...' : 'Menjalankan...') : en ? 'Compare Output' : 'Bandingkan Output'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (en ? 'Copied' : 'Tersalin') : en ? 'Copy After Prompt' : 'Salin Prompt After'}</span>
            </button>
          </div>

          {aiResult && (
            <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154] text-xs">
              <div className="font-bold text-[#17212F] dark:text-[#F1F5F9] mb-2">
                {en ? 'After Simulation Result:' : 'Hasil Simulasi After:'}
              </div>
              <FormattedOutput text={aiResult} />
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#F8FAFC] dark:bg-[#222D3D] border-b border-[#D7DEE7] dark:border-[#344154] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
          <span className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">RCTF-A Interactive Prompt Builder</span>
        </div>
        <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-amber-100 dark:bg-amber-950/50 text-[#8A4B00] dark:text-[#FFC15C]">
          {en ? 'Completeness:' : 'Kelengkapan:'} {rctfaChecks.score}%
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {rctfaPresets.map((preset, idx) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setSelectedPresetIdx(idx);
                setRole(preset.role);
                setContext(preset.context);
                setTask(preset.task);
                setFormat(preset.format);
                setAction(preset.action);
                onInteract?.();
              }}
              className="min-h-[44px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-amber-50 dark:hover:bg-amber-950/30 border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9] cursor-pointer"
            >
              Preset: {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1">
            <label htmlFor="rctfa-r" className="font-bold text-[#17212F] dark:text-[#F1F5F9] flex justify-between">
              <span>{en ? '[R] Role' : '[R] Role (Peran)'}</span>
              <span className="text-[11px] font-normal text-[#475569] dark:text-[#C0CAD8]">Delegation</span>
            </label>
            <input
              id="rctfa-r"
              type="text"
              value={role}
              onChange={(e) => {
                setSelectedPresetIdx(null);
                setRole(e.target.value);
                onInteract?.();
              }}
              className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="rctfa-f" className="font-bold text-[#17212F] dark:text-[#F1F5F9] flex justify-between">
              <span>{en ? '[F] Output Format' : '[F] Format Output'}</span>
              <span className="text-[11px] font-normal text-[#475569] dark:text-[#C0CAD8]">Description / Discernment</span>
            </label>
            <input
              id="rctfa-f"
              type="text"
              value={format}
              onChange={(e) => {
                setSelectedPresetIdx(null);
                setFormat(e.target.value);
                onInteract?.();
              }}
              className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label htmlFor="rctfa-c" className="font-bold text-[#17212F] dark:text-[#F1F5F9] flex justify-between">
              <span>{en ? '[C] Context (Situation & Constraints)' : '[C] Context (Situasi & Batasan)'}</span>
              <span className="text-[11px] font-normal text-[#475569] dark:text-[#C0CAD8]">Description / Diligence</span>
            </label>
            <textarea
              id="rctfa-c"
              rows={2}
              value={context}
              onChange={(e) => {
                setSelectedPresetIdx(null);
                setContext(e.target.value);
                onInteract?.();
              }}
              className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label htmlFor="rctfa-t" className="font-bold text-[#17212F] dark:text-[#F1F5F9] flex justify-between">
              <span>{en ? '[T] Task (Specific AI Task)' : '[T] Task (Tugas Spesifik AI)'}</span>
              <span className="text-[11px] font-normal text-[#475569] dark:text-[#C0CAD8]">Delegation / Description</span>
            </label>
            <input
              id="rctfa-t"
              type="text"
              value={task}
              onChange={(e) => {
                setSelectedPresetIdx(null);
                setTask(e.target.value);
                onInteract?.();
              }}
              className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label htmlFor="rctfa-a" className="font-bold text-[#17212F] dark:text-[#F1F5F9] flex justify-between">
              <span>
                {en
                  ? '[A] Action / Aim (Real Decision After Output)'
                  : '[A] Action / Aim (Keputusan Nyata Setelah Output)'}
              </span>
              <span className="text-[11px] font-normal text-[#475569] dark:text-[#C0CAD8]">Discernment / Diligence</span>
            </label>
            <input
              id="rctfa-a"
              type="text"
              value={action}
              onChange={(e) => {
                setSelectedPresetIdx(null);
                setAction(e.target.value);
                onInteract?.();
              }}
              className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
            />
          </div>
        </div>

        {/* Validation feedback pills */}
        <div className="flex flex-wrap gap-1.5">
          {rctfaChecks.items.map((item) => (
            <span
              key={item.key}
              title={item.hint}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border ${
                item.ok
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 border-amber-200 dark:border-amber-800'
              }`}
            >
              {item.ok ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
              {item.label}
            </span>
          ))}
        </div>

        {rctfaChecks.hasPiiWarning && (
          <div className="p-3 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-900 dark:text-rose-200">
            {en ? (
              <>
                <strong>Diligence Warning (PDP Law):</strong> Sensitive data pattern (16-digit ID/email/password)
                detected in Context. Replace with anonymized codes before sending.
              </>
            ) : (
              <>
                <strong>Peringatan Diligence (UU PDP):</strong> Terdeteksi pola data sensitif (16 digit
                angka/email/password) di Context. Ganti dengan kode samaran sebelum dikirim.
              </>
            )}
          </div>
        )}

        <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154]">
          <div className="text-[11px] font-bold text-[#475569] dark:text-[#C0CAD8] mb-1">
            {en ? 'Combined Prompt Preview:' : 'Pratinjau Prompt Gabungan:'}
          </div>
          <pre className="whitespace-pre-wrap font-mono text-xs text-[#17212F] dark:text-[#F1F5F9]">{combinedRctfaPrompt}</pre>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleRunSimulation}
            disabled={isLoading}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs flex items-center gap-2 cursor-pointer disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{isLoading ? (en ? 'Processing...' : 'Memproses...') : en ? 'Run RCTF-A Prompt' : 'Jalankan Prompt RCTF-A'}</span>
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-1.5 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? (en ? 'Copied' : 'Tersalin') : en ? 'Copy Prompt' : 'Salin Prompt'}</span>
          </button>
        </div>

        {aiResult && (
          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154] text-xs">
            <div className="font-bold text-[#17212F] dark:text-[#F1F5F9] mb-2">
              {en ? 'Simulation Result:' : 'Hasil Simulasi:'}
            </div>
            <FormattedOutput text={aiResult} />
          </div>
        )}
      </div>
    </div>
  );
};
