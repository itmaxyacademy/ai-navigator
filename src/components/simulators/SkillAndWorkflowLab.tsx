import React, { useMemo, useState } from 'react';
import { Wand2, CheckCircle2, AlertTriangle, Calendar, Copy, Check, Play } from 'lucide-react';

interface SkillAndWorkflowLabProps {
  mode: 'skill-builder' | 'productivity-planner';
  onInteract?: () => void;
}

export const SkillAndWorkflowLab: React.FC<SkillAndWorkflowLabProps> = ({ mode, onInteract }) => {
  // Modul 15: SKILL.md Builder & Trigger Tester
  const [skillName, setSkillName] = useState('audit-invoice');
  const [skillDesc, setSkillDesc] = useState(
    'Periksa kelengkapan komponen faktur vendor (nomor, NPWP/identitas, nominal, jatuh tempo) menjadi tabel audit. Gunakan saat pengguna mengunggah data faktur atau meminta cek tagihan; jangan gunakan untuk menulis artikel pemasaran.'
  );
  const [skillSteps, setSkillSteps] = useState(
    '1. Ekstrak nomor faktur, tanggal, nama vendor samaran, dan total tagihan.\n2. Tandai jika salah satu field kosong.\n3. Sajikan dalam tabel ringkas dan tunggu konfirmasi manusia sebelum pembayaran.'
  );
  const [targetPlatform, setTargetPlatform] = useState<'Gemini Workspace' | 'ChatGPT / Codex' | 'Claude Agent Skills'>('Claude Agent Skills');
  const [positivePrompt, setPositivePrompt] = useState('Tolong cek 3 tagihan vendor bulan November ini apakah sudah lengkap datanya.');
  const [negativePrompt, setNegativePrompt] = useState('Buatkan 5 ide judul artikel blog tentang kopi arabika.');
  const [triggerTested, setTriggerTested] = useState(false);

  // Modul 18: Workflow & 30-60-90 Day Planner
  const [tasks, setTasks] = useState([
    { name: 'Ringkas notulen rapat mingguan', hoursPerWeek: 3, hasSensitiveData: false, tool: 'NotebookLM + Canvas' },
    { name: 'Susun draf umpan balik peserta/klien', hoursPerWeek: 4, hasSensitiveData: true, tool: 'RCTF-A (Anonim) + Claude' },
    { name: 'Siapkan bahan kuis & slide materi', hoursPerWeek: 3, hasSensitiveData: false, tool: 'Gemini Workspace Skills' },
  ]);
  const [copied, setCopied] = useState(false);

  const skillMarkdown = useMemo(() => {
    const cleanName = skillName.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-') || 'custom-skill';
    return `---\nname: ${cleanName}\ndescription: "${skillDesc.trim()}"\n---\n\n# ${cleanName}\n\n## Prosedur Eksekusi\n${skillSteps.trim()}\n`;
  }, [skillName, skillDesc, skillSteps]);

  const skillEvaluation = useMemo(() => {
    const descLower = skillDesc.toLowerCase();
    const keywords = descLower
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length >= 4 && !['untuk', 'yang', 'saat', 'atau', 'dengan', 'gunakan', 'jangan', 'data'].includes(w));

    const matchScore = (p: string) => {
      const pLower = p.toLowerCase();
      return keywords.filter((kw) => pLower.includes(kw)).length;
    };

    const hasExclusion = /jangan gunakan|bukan untuk|kecuali/i.test(skillDesc);
    const posHits = matchScore(positivePrompt);
    const negHits = matchScore(negativePrompt);
    const posTriggered = posHits >= 1;
    const negTriggered = !hasExclusion && negHits >= 1;

    return { posTriggered, negTriggered, hasExclusion, posHits };
  }, [skillDesc, positivePrompt, negativePrompt]);

  const plannerOutput = useMemo(() => {
    const totalHours = tasks.reduce((acc, t) => acc + t.hoursPerWeek, 0);
    const sensitiveCount = tasks.filter((t) => t.hasSensitiveData).length;
    const estimatedSaved = (totalHours * 0.4).toFixed(1);

    return `# Rencana Aksi Produktivitas AI (30-60-90 Hari)\n\n` +
      `## Audit Tugas Mingguan (${totalHours} jam/minggu -> estimasi hemat ~${estimatedSaved} jam/minggu setelah verifikasi)\n` +
      tasks
        .map(
          (t, i) =>
            `${i + 1}. **${t.name}** (${t.hoursPerWeek} jam/minggu) | Alat: ${t.tool} | Kontrol: ${
              t.hasSensitiveData ? 'Wajib Anonimisasi PII (UU PDP) + Review Manusia' : 'Checklist Discernment Standar'
            }`
        )
        .join('\n') +
      `\n\n## Cek Keseimbangan Intel (Purpose, Privacy, Design)\n` +
      `- **Purpose:** Masalah rutin apa yang diselesaikan, dan apakah human judgment tetap jadi penentu?\n` +
      `- **Privacy:** Semua data pribadi (UU PDP) sudah dianonimkan atau diproses di alat berizin.\n` +
      `- **Design:** Alur kerja menjaga manusia sebagai pengendali kreatif dan pengambil keputusan.\n\n` +
      `## Peta Jalan Implementasi 3 Fase\n` +
      `- **Phase 1: Plan & Initiate (Hari 1-30):** Uji 1 tugas rutin berisiko rendah memakai RCTF-A / CLEAR; catat waktu awal vs waktu + verifikasi. ${
        sensitiveCount > 0 ? 'Terapkan aturan anonimisasi PII pada tugas yang mengandung data pribadi.' : ''
      }\n` +
      `- **Phase 2: Monitor & Adapt (Hari 31-60):** Pantau akurasi output dan ubah template paling berhasil menjadi Prompt Library / SKILL.md tim.\n` +
      `- **Phase 3: Evaluate & Sustain (Hari 61-90):** Evaluasi penghematan jam kerja bersih, nol insiden data, dan jadikan kebiasaan berkelanjutan.`;
  }, [tasks]);

  const handleCopyText = (content: string) => {
    navigator.clipboard?.writeText(content)?.catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (mode === 'skill-builder') {
    return (
      <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 bg-[#F8FAFC] dark:bg-[#222D3D] border-b border-[#D7DEE7] dark:border-[#344154] flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wand2 className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
            <span className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">SKILL.md Builder &amp; Trigger Tester</span>
          </div>
          <select
            aria-label="Target platform Skill"
            value={targetPlatform}
            onChange={(e) => {
              setTargetPlatform(e.target.value as typeof targetPlatform);
              onInteract?.();
            }}
            className="min-h-[36px] px-2.5 py-1 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#111722] text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9]"
          >
            <option>Claude Agent Skills</option>
            <option>ChatGPT / Codex</option>
            <option>Gemini Workspace</option>
          </select>
        </div>

        <div className="p-5 space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="skill-name" className="font-bold text-[#17212F] dark:text-[#F1F5F9]">Nama Skill (slug)</label>
              <input
                id="skill-name"
                type="text"
                value={skillName}
                onChange={(e) => { setSkillName(e.target.value); onInteract?.(); }}
                className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
              />
            </div>
            <div className="space-y-1">
              <span className="font-bold text-[#17212F] dark:text-[#F1F5F9] block">Cara Pemanggilan di {targetPlatform}</span>
              <div className="p-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]">
                {targetPlatform === 'Gemini Workspace'
                  ? `Ketik @${skillName} atau /${skillName} di Docs, Gmail, atau Workspace Studio`
                  : 'Dimuat otomatis secara progresif saat deskripsi cocok dengan permintaan'}
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="skill-desc" className="font-bold text-[#17212F] dark:text-[#F1F5F9]">
              Deskripsi Pemicu (kapan aktif dan kapan tidak boleh aktif)
            </label>
            <textarea
              id="skill-desc"
              rows={2}
              value={skillDesc}
              onChange={(e) => { setSkillDesc(e.target.value); onInteract?.(); }}
              className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="skill-steps" className="font-bold text-[#17212F] dark:text-[#F1F5F9]">Langkah Prosedur SOP</label>
            <textarea
              id="skill-steps"
              rows={3}
              value={skillSteps}
              onChange={(e) => { setSkillSteps(e.target.value); onInteract?.(); }}
              className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <label htmlFor="pos-prompt" className="font-bold text-emerald-800 dark:text-emerald-300">Prompt Uji Positif (Harus Terpicu)</label>
              <input
                id="pos-prompt"
                type="text"
                value={positivePrompt}
                onChange={(e) => setPositivePrompt(e.target.value)}
                className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="neg-prompt" className="font-bold text-rose-800 dark:text-rose-300">Prompt Uji Negatif (Tidak Boleh Terpicu)</label>
              <input
                id="neg-prompt"
                type="text"
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-2.5 text-[#17212F] dark:text-[#F1F5F9]"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setTriggerTested(true);
                onInteract?.();
              }}
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Jalankan Uji Trigger</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopyText(skillMarkdown)}
              className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] font-semibold text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Tersalin' : 'Salin SKILL.md'}</span>
            </button>
          </div>

          {triggerTested && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154] space-y-2">
                <div className="flex items-center gap-2">
                  {skillEvaluation.posTriggered ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  )}
                  <span>
                    Prompt Positif: <strong>{skillEvaluation.posTriggered ? 'TERPICU TEPAT' : 'GAGAL TERPICU'}</strong> ({skillEvaluation.posHits} kata kunci cocok)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {!skillEvaluation.negTriggered ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  )}
                  <span>
                    Prompt Negatif: <strong>{!skillEvaluation.negTriggered ? 'TIDAK TERPICU (AMAN)' : 'FALSE TRIGGER'}</strong>{' '}
                    {!skillEvaluation.hasExclusion && '(Tambahkan klausul pengecualian "jangan gunakan untuk..." di deskripsi)'}
                  </span>
                </div>
              </div>

              {/* Official Host Progressive Loading UI Trace */}
              <div className="p-4 rounded-xl bg-[#111722] border border-[#344154] text-slate-100 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#FFC15C]">
                  <span>Simulasi Eksekusi di {targetPlatform} (Progressive Loading)</span>
                  <span className="font-mono text-emerald-300">~95 token awal</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                  <div className="p-2.5 rounded-lg bg-[#1A2230] border border-emerald-500/40">
                    <span className="font-bold text-emerald-300 block">1. Tier 1 Metadata</span>
                    <span className="text-slate-300">Memindai name: "{skillName}" &amp; description.</span>
                  </div>
                  <div className={`p-2.5 rounded-lg border ${skillEvaluation.posTriggered ? 'bg-[#1A2230] border-[#FFB034]' : 'bg-[#1A2230]/50 border-[#344154] opacity-60'}`}>
                    <span className="font-bold text-[#FFC15C] block">2. Tier 2 SOP Body</span>
                    <span className="text-slate-300">{skillEvaluation.posTriggered ? 'Kecocokan terdeteksi -> memuat SOP penuh!' : 'Tidak dimuat (hemat token).'}</span>
                  </div>
                  <div className={`p-2.5 rounded-lg border ${skillEvaluation.posTriggered ? 'bg-[#1A2230] border-sky-400/50' : 'bg-[#1A2230]/50 border-[#344154] opacity-60'}`}>
                    <span className="font-bold text-sky-300 block">3. Output Sesuai Skill</span>
                    <span className="text-slate-300">{skillEvaluation.posTriggered ? 'Menjalankan langkah SOP #1-#3 terstruktur.' : 'Menjawab sebagai chat reguler.'}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154]">
            <div className="text-[11px] font-bold text-[#475569] dark:text-[#C0CAD8] mb-1">Pratinjau File SKILL.md:</div>
            <pre className="whitespace-pre-wrap font-mono text-[11px] text-[#17212F] dark:text-[#F1F5F9]">{skillMarkdown}</pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#F8FAFC] dark:bg-[#222D3D] border-b border-[#D7DEE7] dark:border-[#344154] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
          <span className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">Perancang Workflow &amp; Rencana 30-60-90 Hari</span>
        </div>
      </div>

      <div className="p-5 space-y-4 text-xs">
        <div className="space-y-3">
          {tasks.map((task, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-[#17212F] dark:text-[#F1F5F9] mb-1">Tugas Rutin {idx + 1}</label>
                  <input
                    type="text"
                    value={task.name}
                    onChange={(e) => {
                      const next = [...tasks];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setTasks(next);
                      onInteract?.();
                    }}
                    className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#111722] p-2 text-[#17212F] dark:text-[#F1F5F9]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#17212F] dark:text-[#F1F5F9] mb-1">Jam / Minggu</label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={task.hoursPerWeek}
                    onChange={(e) => {
                      const next = [...tasks];
                      next[idx] = { ...next[idx], hoursPerWeek: Math.max(1, Number(e.target.value) || 1) };
                      setTasks(next);
                      onInteract?.();
                    }}
                    className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#111722] p-2 text-[#17212F] dark:text-[#F1F5F9]"
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <input
                  type="text"
                  aria-label={`Pilihan alat tugas ${idx + 1}`}
                  value={task.tool}
                  onChange={(e) => {
                    const next = [...tasks];
                    next[idx] = { ...next[idx], tool: e.target.value };
                    setTasks(next);
                    onInteract?.();
                  }}
                  className="flex-1 min-w-[180px] rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#111722] p-2 text-[#17212F] dark:text-[#F1F5F9]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = [...tasks];
                    next[idx] = { ...next[idx], hasSensitiveData: !next[idx].hasSensitiveData };
                    setTasks(next);
                    onInteract?.();
                  }}
                  className={`min-h-[44px] px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                    task.hasSensitiveData
                      ? 'bg-amber-100 dark:bg-amber-950/50 border-amber-400 text-[#8A4B00] dark:text-[#FFC15C]'
                      : 'bg-white dark:bg-[#111722] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}
                >
                  {task.hasSensitiveData ? 'Memuat Data Pribadi (Wajib Anonimisasi)' : 'Data Umum'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154] space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#17212F] dark:text-[#F1F5F9]">Blueprint Workflow &amp; Rencana 30-60-90 Hari</span>
            <button
              type="button"
              onClick={() => handleCopyText(plannerOutput)}
              className="min-h-[36px] px-3 py-1 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Tersalin' : 'Salin Markdown'}</span>
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-mono text-[11px] text-[#17212F] dark:text-[#F1F5F9]">{plannerOutput}</pre>
        </div>
      </div>
    </div>
  );
};
