import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Wand2, CheckCircle2, AlertTriangle, Calendar, Copy, Check, Play, FolderTree } from 'lucide-react';
import { PlatformEntryShell, EntryPlatform } from './PlatformEntryShell';
import { useContentLocale } from '../../i18n/contentRegistry';

interface SkillAndWorkflowLabProps {
  mode: 'skill-builder' | 'productivity-planner';
  onInteract?: () => void;
}

type SkillPlatform = 'Claude Code / Claude' | 'ChatGPT / OpenAI Codex' | 'Gemini CLI';

const PLATFORM_PATHS: Record<SkillPlatform, { global: string; project: string; invoke: string }> = {
  'Claude Code / Claude': {
    global: '~/.claude/skills/<skill-name>/SKILL.md',
    project: '.claude/skills/<skill-name>/SKILL.md',
    invoke: 'Otomatis via semantic match description, atau eksplisit dengan /<skill-name> [VERIFIED-DOCS]',
  },
  'ChatGPT / OpenAI Codex': {
    global: '~/.codex/skills/<skill-name>/SKILL.md',
    project: '.agents/skills/<skill-name>/SKILL.md',
    invoke: 'Auto-discovery standar terbuka Agent Skills saat prompt cocok dengan description [VERIFIED-DOCS]',
  },
  'Gemini CLI': {
    global: '~/.gemini/skills/<skill-name>/SKILL.md',
    project: '.gemini/skills/<skill-name>/SKILL.md (fallback: .agents/skills/)',
    invoke: 'Progressive disclosure otomatis dari Tier 1 metadata saat sesi Gemini CLI berjalan [VERIFIED-DOCS]',
  },
};

const PLATFORM_PATHS_EN: Record<SkillPlatform, { global: string; project: string; invoke: string }> = {
  'Claude Code / Claude': {
    global: '~/.claude/skills/<skill-name>/SKILL.md',
    project: '.claude/skills/<skill-name>/SKILL.md',
    invoke: 'Automatic via semantic description match, or explicitly with /<skill-name> [VERIFIED-DOCS]',
  },
  'ChatGPT / OpenAI Codex': {
    global: '~/.codex/skills/<skill-name>/SKILL.md',
    project: '.agents/skills/<skill-name>/SKILL.md',
    invoke: 'Open Agent Skills standard auto-discovery when prompt matches description [VERIFIED-DOCS]',
  },
  'Gemini CLI': {
    global: '~/.gemini/skills/<skill-name>/SKILL.md',
    project: '.gemini/skills/<skill-name>/SKILL.md (fallback: .agents/skills/)',
    invoke: 'Automatic progressive disclosure from Tier 1 metadata while Gemini CLI session runs [VERIFIED-DOCS]',
  },
};

const DEFAULT_SKILL_DESC_ID =
  'Periksa kelengkapan komponen faktur vendor (nomor, NPWP/identitas, nominal, jatuh tempo) menjadi tabel audit. Gunakan saat pengguna mengunggah data faktur atau meminta cek tagihan; jangan gunakan untuk menulis artikel pemasaran.';
const DEFAULT_SKILL_DESC_EN =
  'Check completeness of vendor invoice components (number, tax ID/identity, amount, due date) into an audit table. Use when the user uploads invoice data or asks to check bills; do not use for writing marketing articles.';

const DEFAULT_SKILL_STEPS_ID =
  '1. Ekstrak nomor faktur, tanggal, nama vendor samaran, dan total tagihan.\n2. Tandai jika salah satu field kosong.\n3. Sajikan dalam tabel ringkas dan tunggu konfirmasi manusia sebelum pembayaran.';
const DEFAULT_SKILL_STEPS_EN =
  '1. Extract invoice number, date, anonymized vendor name, and total bill.\n2. Flag if any field is empty.\n3. Present in a concise table and await human confirmation before payment.';

const DEFAULT_POS_PROMPT_ID = 'Tolong cek 3 tagihan vendor bulan November ini apakah sudah lengkap datanya.';
const DEFAULT_POS_PROMPT_EN = 'Please check these 3 November vendor bills to see if the data is complete.';

const DEFAULT_NEG_PROMPT_ID = 'Buatkan 5 ide judul artikel blog tentang kopi arabika.';
const DEFAULT_NEG_PROMPT_EN = 'Generate 5 blog article title ideas about arabica coffee.';

const DEFAULT_TASKS_ID = [
  { name: 'Ringkas notulen rapat mingguan', hoursPerWeek: 3, hasSensitiveData: false, tool: 'NotebookLM + Canvas' },
  { name: 'Susun draf umpan balik peserta/klien', hoursPerWeek: 4, hasSensitiveData: true, tool: 'RCTF-A (Anonim) + Claude' },
  { name: 'Siapkan bahan kuis & slide materi', hoursPerWeek: 3, hasSensitiveData: false, tool: 'Agent Skills + Gemini' },
];
const DEFAULT_TASKS_EN = [
  { name: 'Summarize weekly meeting notes', hoursPerWeek: 3, hasSensitiveData: false, tool: 'NotebookLM + Canvas' },
  { name: 'Draft participant/client feedback', hoursPerWeek: 4, hasSensitiveData: true, tool: 'RCTF-A (Anonymous) + Claude' },
  { name: 'Prepare quiz materials & slide decks', hoursPerWeek: 3, hasSensitiveData: false, tool: 'Agent Skills + Gemini' },
];

export const SkillAndWorkflowLab: React.FC<SkillAndWorkflowLabProps> = ({ mode, onInteract }) => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const prevEnRef = useRef(en);

  // Modul 15: SKILL.md Builder & Trigger Tester ([VERIFIED-DOCS] agentskills.io, Claude Code, Codex, Gemini CLI)
  const [skillName, setSkillName] = useState('audit-invoice');
  const [skillDesc, setSkillDesc] = useState(en ? DEFAULT_SKILL_DESC_EN : DEFAULT_SKILL_DESC_ID);
  const [skillSteps, setSkillSteps] = useState(en ? DEFAULT_SKILL_STEPS_EN : DEFAULT_SKILL_STEPS_ID);
  const [includeTier3Assets, setIncludeTier3Assets] = useState(true);
  const [targetPlatform, setTargetPlatform] = useState<SkillPlatform>('Claude Code / Claude');
  const [positivePrompt, setPositivePrompt] = useState(en ? DEFAULT_POS_PROMPT_EN : DEFAULT_POS_PROMPT_ID);
  const [negativePrompt, setNegativePrompt] = useState(en ? DEFAULT_NEG_PROMPT_EN : DEFAULT_NEG_PROMPT_ID);
  const [triggerTested, setTriggerTested] = useState(false);

  // Modul 18: Workflow & 30-60-90 Day Planner
  const [tasks, setTasks] = useState(en ? DEFAULT_TASKS_EN : DEFAULT_TASKS_ID);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prevEnRef.current === en) return;
    prevEnRef.current = en;
    setSkillDesc((prev) =>
      en ? (prev === DEFAULT_SKILL_DESC_ID ? DEFAULT_SKILL_DESC_EN : prev) : prev === DEFAULT_SKILL_DESC_EN ? DEFAULT_SKILL_DESC_ID : prev
    );
    setSkillSteps((prev) =>
      en ? (prev === DEFAULT_SKILL_STEPS_ID ? DEFAULT_SKILL_STEPS_EN : prev) : prev === DEFAULT_SKILL_STEPS_EN ? DEFAULT_SKILL_STEPS_ID : prev
    );
    setPositivePrompt((prev) =>
      en ? (prev === DEFAULT_POS_PROMPT_ID ? DEFAULT_POS_PROMPT_EN : prev) : prev === DEFAULT_POS_PROMPT_EN ? DEFAULT_POS_PROMPT_ID : prev
    );
    setNegativePrompt((prev) =>
      en ? (prev === DEFAULT_NEG_PROMPT_ID ? DEFAULT_NEG_PROMPT_EN : prev) : prev === DEFAULT_NEG_PROMPT_EN ? DEFAULT_NEG_PROMPT_ID : prev
    );
    setTasks((prev) =>
      prev.map((t, idx) => {
        const idDef = DEFAULT_TASKS_ID[idx];
        const enDef = DEFAULT_TASKS_EN[idx];
        if (!idDef || !enDef) return t;
        return {
          ...t,
          name: en ? (t.name === idDef.name ? enDef.name : t.name) : t.name === enDef.name ? idDef.name : t.name,
          tool: en ? (t.tool === idDef.tool ? enDef.tool : t.tool) : t.tool === enDef.tool ? idDef.tool : t.tool,
        };
      })
    );
  }, [en]);

  const normalizedSlug = useMemo(
    () => skillName.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || 'custom-skill',
    [skillName]
  );

  const frontmatterValidation = useMemo(() => {
    const trimmed = skillName.trim();
    const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(trimmed) && trimmed.length > 0 && trimmed.length <= 64;
    const lengthOk = trimmed.length > 0 && trimmed.length <= 64;
    const descOk = skillDesc.trim().length >= 24 && /gunakan|saat|when|untuk|cek|audit|use|check/i.test(skillDesc);
    return {
      validSlug,
      lengthOk,
      descOk,
      isValid: validSlug && descOk,
    };
  }, [skillName, skillDesc]);

  const skillMarkdown = useMemo(() => {
    const tier3Section = includeTier3Assets
      ? en
        ? `\n\n## Optional Resources (Tier 3)\n- \`scripts/validate_fields.py\`: validate invoice column formats\n- \`references/audit_checklist.md\`: completeness criteria checklist\n- \`assets/report_template.md\`: output table format`
        : `\n\n## Sumber Daya Opsional (Tier 3)\n- \`scripts/validate_fields.py\`: validasi format kolom faktur\n- \`references/audit_checklist.md\`: daftar kriteria kelengkapan\n- \`assets/report_template.md\`: format tabel keluaran`
      : '';
    return en
      ? `---\nname: ${normalizedSlug}\ndescription: "${skillDesc.trim()}"\n---\n\n# ${normalizedSlug}\n\n## Execution Procedure\n${skillSteps.trim()}${tier3Section}\n`
      : `---\nname: ${normalizedSlug}\ndescription: "${skillDesc.trim()}"\n---\n\n# ${normalizedSlug}\n\n## Prosedur Eksekusi\n${skillSteps.trim()}${tier3Section}\n`;
  }, [normalizedSlug, skillDesc, skillSteps, includeTier3Assets, en]);

  const skillEvaluation = useMemo(() => {
    const descLower = skillDesc.toLowerCase();
    const keywords = descLower
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter(
        (w) =>
          w.length >= 4 &&
          !['untuk', 'yang', 'saat', 'atau', 'dengan', 'gunakan', 'jangan', 'data', 'when', 'with', 'that', 'this', 'from', 'into', 'user', 'asks'].includes(w)
      );

    const matchScore = (p: string) => {
      const pLower = p.toLowerCase();
      return keywords.filter((kw) => pLower.includes(kw)).length;
    };

    const hasExclusion = /jangan gunakan|bukan untuk|kecuali|do not use|don't use|never use/i.test(skillDesc);
    const posHits = matchScore(positivePrompt);
    const negHits = matchScore(negativePrompt);
    const posTriggered = posHits >= 1;
    const negTriggered = !hasExclusion && negHits >= 1;
    const discoveryTokens = Math.max(30, Math.min(100, Math.round((normalizedSlug.length + skillDesc.trim().length) / 4)));

    return { posTriggered, negTriggered, hasExclusion, posHits, negHits, discoveryTokens };
  }, [skillDesc, positivePrompt, negativePrompt, normalizedSlug]);

  const plannerOutput = useMemo(() => {
    const totalHours = tasks.reduce((acc, t) => acc + t.hoursPerWeek, 0);
    const sensitiveCount = tasks.filter((t) => t.hasSensitiveData).length;
    const estimatedSaved = (totalHours * 0.4).toFixed(1);

    if (en) {
      return (
        `# AI Productivity Action Plan (30-60-90 Days)\n\n` +
        `## Weekly Task Audit (${totalHours} hrs/week -> illustrative estimate ~${estimatedSaved} hrs/week saved after verification [SIMULATION EXAMPLE])\n` +
        tasks
          .map(
            (t, i) =>
              `${i + 1}. **${t.name}** (${t.hoursPerWeek} hrs/week) | Tool: ${t.tool} | Control: ${
                t.hasSensitiveData ? 'Mandatory PII Anonymization (UU PDP) + Human Review' : 'Standard Discernment Checklist'
              }`
          )
          .join('\n') +
        `\n\n## Intel Balance Check (Purpose, Privacy, Design)\n` +
        `- **Purpose:** Which routine problem is solved, and does human judgment remain the final arbiter?\n` +
        `- **Privacy:** All personal data (UU PDP) is anonymized or processed in authorized tools.\n` +
        `- **Design:** The workflow keeps humans as the creative driver and decision-maker.\n\n` +
        `## 3-Phase Implementation Roadmap\n` +
        `- **Phase 1: Plan & Initiate (Days 1-30):** Test 1 low-risk routine task using RCTF-A / CLEAR; record baseline time vs time + verification. ${
          sensitiveCount > 0 ? 'Apply PII anonymization rules to tasks containing personal data.' : ''
        }\n` +
        `- **Phase 2: Monitor & Adapt (Days 31-60):** Track output accuracy and turn the most successful templates into a team Prompt Library / SKILL.md.\n` +
        `- **Phase 3: Evaluate & Sustain (Days 61-90):** Evaluate net hours saved, zero data incidents, and make it a sustainable habit.`
      );
    }

    return (
      `# Rencana Aksi Produktivitas AI (30-60-90 Hari)\n\n` +
      `## Audit Tugas Mingguan (${totalHours} jam/minggu -> estimasi ilustrasi hemat ~${estimatedSaved} jam/minggu setelah verifikasi [CONTOH SIMULASI])\n` +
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
      `- **Phase 3: Evaluate & Sustain (Hari 61-90):** Evaluasi penghematan jam kerja bersih, nol insiden data, dan jadikan kebiasaan berkelanjutan.`
    );
  }, [tasks, en]);

  const handleCopyText = (content: string) => {
    navigator.clipboard?.writeText(content)?.catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (mode === 'skill-builder') {
    const platformMeta = (en ? PLATFORM_PATHS_EN : PLATFORM_PATHS)[targetPlatform];
    const renderPath = (template: string) => template.replace('<skill-name>', normalizedSlug);
    const entryPlatform: EntryPlatform =
      targetPlatform === 'Claude Code / Claude'
        ? 'claude'
        : targetPlatform === 'ChatGPT / OpenAI Codex'
        ? 'chatgpt'
        : 'gemini';

    return (
      <div
        className="rounded-2xl overflow-hidden shadow-sm border"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
          color: 'var(--color-text)',
        }}
      >
        <div
          className="px-5 py-3.5 border-b flex flex-wrap items-center justify-between gap-2"
          style={{
            backgroundColor: 'var(--color-surface-raised)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center gap-2">
            <Wand2 className="w-4 h-4" style={{ color: 'var(--color-brand)' }} />
            <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
              SKILL.md Builder &amp; Trigger Tester
            </span>
            <span
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full border"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text-muted)',
              }}
            >
              agentskills.io [VERIFIED-DOCS]
            </span>
          </div>
          <select
            aria-label={en ? 'Skill target platform' : 'Target platform Skill'}
            value={targetPlatform}
            onChange={(e) => {
              setTargetPlatform(e.target.value as SkillPlatform);
              onInteract?.();
            }}
            className="min-h-[44px] sm:min-h-[36px] px-2.5 py-1 rounded-lg border text-xs font-semibold"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <option value="Claude Code / Claude">Claude Code / Claude</option>
            <option value="ChatGPT / OpenAI Codex">ChatGPT / OpenAI Codex</option>
            <option value="Gemini CLI">Gemini CLI</option>
          </select>
        </div>

        <div className="p-5 space-y-4 text-xs">
          <PlatformEntryShell platform={entryPlatform} goal="skills" onUnlock={onInteract}>
          <div
            className={`${
              entryPlatform === 'claude'
                ? 'theme-claude'
                : entryPlatform === 'chatgpt'
                ? 'theme-chatgpt'
                : 'theme-aistudio'
            } p-4 rounded-2xl border space-y-4`}
            style={{
              backgroundColor:
                entryPlatform === 'claude'
                  ? 'var(--cds-page-bg)'
                  : entryPlatform === 'chatgpt'
                  ? 'var(--gpt-page-bg)'
                  : 'var(--ais-surface)',
              borderColor:
                entryPlatform === 'claude'
                  ? 'var(--cds-border-line)'
                  : entryPlatform === 'chatgpt'
                  ? 'var(--gpt-border)'
                  : 'var(--ais-outline)',
              color:
                entryPlatform === 'claude'
                  ? 'var(--cds-text-primary)'
                  : entryPlatform === 'chatgpt'
                  ? 'var(--gpt-text-primary)'
                  : 'var(--ais-text-on-btn)',
            }}
          >
          {entryPlatform === 'chatgpt' && (
            <div
              className="p-2.5 rounded-xl border text-[11px]"
              style={{
                backgroundColor: 'var(--gpt-composer-bg)',
                borderColor: 'var(--gpt-border)',
                color: 'var(--gpt-text-secondary)',
              }}
            >
              {en ? (
                <>
                  <strong>ChatGPT Web (`chatgpt.com/skills`):</strong> on Free accounts it displays{' '}
                  <em>&quot;Skills are not available for this account&quot;</em> <code>[VERIFIED-LIVE]</code>;{' '}
                  <code>SKILL.md</code> creation runs in <strong>Codex CLI</strong> (<code>~/.codex/skills/</code>).
                </>
              ) : (
                <>
                  <strong>ChatGPT Web (`chatgpt.com/skills`):</strong> pada akun Gratis tampil{' '}
                  <em>&quot;Skills tidak tersedia untuk akun ini&quot;</em> <code>[VERIFIED-LIVE]</code>; pembuatan{' '}
                  <code>SKILL.md</code> dijalankan di <strong>Codex CLI</strong> (<code>~/.codex/skills/</code>).
                </>
              )}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="skill-name" className="font-bold block" style={{ color: 'var(--color-text)' }}>
                {en
                  ? 'Frontmatter `name` (lowercase, numbers, hyphens, max 64)'
                  : 'Frontmatter `name` (huruf kecil, angka, tanda hubung, maks 64)'}
              </label>
              <input
                id="skill-name"
                type="text"
                value={skillName}
                onChange={(e) => {
                  setSkillName(e.target.value);
                  onInteract?.();
                }}
                className="w-full rounded-lg border p-2.5 font-mono"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  borderColor: frontmatterValidation.validSlug ? 'var(--color-border)' : 'var(--color-warning)',
                  color: 'var(--color-text)',
                }}
              />
              {!frontmatterValidation.validSlug && (
                <p className="text-[11px] font-medium" style={{ color: 'var(--color-warning)' }}>
                  {en
                    ? `Use lowercase letters, numbers, or \`-\` (max 64 characters). Preview normalized to \`${normalizedSlug}\`.`
                    : `Gunakan huruf kecil, angka, atau \`-\` (maks 64 karakter). Pratinjau dinormalkan menjadi \`${normalizedSlug}\`.`}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <span className="font-bold flex items-center gap-1.5" style={{ color: 'var(--color-text)' }}>
                <FolderTree className="w-3.5 h-3.5" style={{ color: 'var(--color-brand)' }} />
                <span>{en ? `Official Location in ${targetPlatform}` : `Lokasi Resmi di ${targetPlatform}`}</span>
              </span>
              <div
                className="p-2.5 rounded-lg border space-y-1"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-muted)',
                }}
              >
                <div className="font-mono text-[11px]" style={{ color: 'var(--color-text)' }}>
                  User: {renderPath(platformMeta.global)}
                </div>
                <div className="font-mono text-[11px]" style={{ color: 'var(--color-text)' }}>
                  Project: {renderPath(platformMeta.project)}
                </div>
                <div className="text-[11px]">{platformMeta.invoke}</div>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label htmlFor="skill-desc" className="font-bold block" style={{ color: 'var(--color-text)' }}>
              {en
                ? 'Frontmatter `description` (skill purpose, trigger conditions, and exclusions)'
                : 'Frontmatter `description` (fungsi skill, kondisi pemicu, dan pengecualian)'}
            </label>
            <textarea
              id="skill-desc"
              rows={2}
              value={skillDesc}
              onChange={(e) => {
                setSkillDesc(e.target.value);
                onInteract?.();
              }}
              className="w-full rounded-lg border p-2.5"
              style={{
                backgroundColor: 'var(--color-surface-raised)',
                borderColor: frontmatterValidation.descOk ? 'var(--color-border)' : 'var(--color-warning)',
                color: 'var(--color-text)',
              }}
            />
            {!frontmatterValidation.descOk && (
              <p className="text-[11px] font-medium" style={{ color: 'var(--color-warning)' }}>
                {en
                  ? 'Add a description of at least 24 characters explaining when the agent should trigger the skill (`Use when...`).'
                  : 'Tambahkan deskripsi minimal 24 karakter yang menjelaskan kapan agen harus memicu skill (`Gunakan saat...`).'}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="skill-steps" className="font-bold" style={{ color: 'var(--color-text)' }}>
                {en ? 'Markdown Body: SOP Procedure Instructions' : 'Body Markdown: Instruksi Prosedur SOP'}
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer select-none" style={{ color: 'var(--color-text-muted)' }}>
                <input
                  type="checkbox"
                  checked={includeTier3Assets}
                  onChange={(e) => {
                    setIncludeTier3Assets(e.target.checked);
                    onInteract?.();
                  }}
                />
                <span>
                  {en
                    ? 'Include `scripts/`, `references/`, `assets/` references (Tier 3)'
                    : 'Sertakan referensi `scripts/`, `references/`, `assets/` (Tier 3)'}
                </span>
              </label>
            </div>
            <textarea
              id="skill-steps"
              rows={3}
              value={skillSteps}
              onChange={(e) => {
                setSkillSteps(e.target.value);
                onInteract?.();
              }}
              className="w-full rounded-lg border p-2.5"
              style={{
                backgroundColor: 'var(--color-surface-raised)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <label htmlFor="pos-prompt" className="font-bold block" style={{ color: 'var(--color-success)' }}>
                {en ? 'Positive Test Prompt (Should Load Tier 2)' : 'Prompt Uji Positif (Harus Memuat Tier 2)'}
              </label>
              <input
                id="pos-prompt"
                type="text"
                value={positivePrompt}
                onChange={(e) => setPositivePrompt(e.target.value)}
                className="w-full rounded-lg border p-2.5"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              />
            </div>
            <div className="space-y-1">
              <label htmlFor="neg-prompt" className="font-bold block" style={{ color: 'var(--color-error)' }}>
                {en ? 'Negative Test Prompt (Should Stay Metadata Only)' : 'Prompt Uji Negatif (Harus Tetap Metadata Only)'}
              </label>
              <input
                id="neg-prompt"
                type="text"
                value={negativePrompt}
                onChange={(e) => setNegativePrompt(e.target.value)}
                className="w-full rounded-lg border p-2.5"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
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
              className="min-h-[44px] px-4 py-2 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-90"
              style={{
                backgroundColor: 'var(--color-brand-action)',
                color: 'var(--color-on-brand-action)',
              }}
            >
              <Play className="w-3.5 h-3.5" />
              <span>{en ? 'Run Trigger Test' : 'Jalankan Uji Trigger'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopyText(skillMarkdown)}
              className="min-h-[44px] px-3.5 py-2 rounded-lg border font-semibold flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--color-surface-raised)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" style={{ color: 'var(--color-success)' }} />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copied ? (en ? 'Copied' : 'Tersalin') : en ? 'Copy SKILL.md' : 'Salin SKILL.md'}</span>
            </button>
          </div>

          {triggerTested && (
            <div className="space-y-3">
              <div
                className="p-3.5 rounded-xl border space-y-2"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <div className="flex items-center gap-2">
                  {skillEvaluation.posTriggered ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--color-success)' }} />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--color-warning)' }} />
                  )}
                  <span>
                    {en ? 'Positive Prompt:' : 'Prompt Positif:'}{' '}
                    <strong>
                      {skillEvaluation.posTriggered
                        ? en
                          ? 'Loaded Tier 2 (ACCURATELY TRIGGERED)'
                          : 'Loaded Tier 2 (TERPICU TEPAT)'
                        : en
                        ? 'FAILED TO TRIGGER'
                        : 'GAGAL TERPICU'}
                    </strong>{' '}
                    ({skillEvaluation.posHits} {en ? 'keywords matched' : 'kata kunci cocok'})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {!skillEvaluation.negTriggered ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--color-success)' }} />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--color-error)' }} />
                  )}
                  <span>
                    {en ? 'Negative Prompt:' : 'Prompt Negatif:'}{' '}
                    <strong>
                      {!skillEvaluation.negTriggered
                        ? en
                          ? 'Metadata Only / Skipped (SAFE)'
                          : 'Metadata Only / Skipped (AMAN)'
                        : 'FALSE TRIGGER'}
                    </strong>{' '}
                    {!skillEvaluation.hasExclusion &&
                      (en
                        ? '(Add an exclusion clause "do not use for..." in description)'
                        : '(Tambahkan klausul pengecualian "jangan gunakan untuk..." di description)')}
                  </span>
                </div>
              </div>

              {/* Progressive Disclosure 3-Tahap ([VERIFIED-DOCS]) */}
              <div
                className="theme-aistudio p-4 rounded-xl border space-y-2.5"
                style={{
                  backgroundColor: 'var(--ais-surface)',
                  borderColor: 'var(--ais-outline)',
                  color: 'var(--ais-text)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                  <span style={{ color: 'var(--ais-warning)' }}>
                    {en
                      ? `3-Stage Progressive Disclosure in ${targetPlatform}`
                      : `Progressive Disclosure 3-Tahap di ${targetPlatform}`}
                  </span>
                  <span className="font-mono" style={{ color: 'var(--ais-success)' }}>
                    {en
                      ? `Tier 1: ~${skillEvaluation.discoveryTokens} initial tokens (context-efficient)`
                      : `Tier 1: ~${skillEvaluation.discoveryTokens} token awal (hemat konteks)`}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                  <div
                    className="p-2.5 rounded-lg border"
                    style={{
                      backgroundColor: 'var(--ais-container)',
                      borderColor: 'var(--ais-success)',
                    }}
                  >
                    <span className="font-bold block" style={{ color: 'var(--ais-success)' }}>
                      1. Tier 1: Discovery (Startup)
                    </span>
                    <span style={{ color: 'var(--ais-text-muted)' }}>
                      {en
                        ? `Loads frontmatter \`name: ${normalizedSlug}\` & \`description\` into the system prompt.`
                        : `Memuat frontmatter \`name: ${normalizedSlug}\` & \`description\` ke system prompt.`}
                    </span>
                  </div>
                  <div
                    className="p-2.5 rounded-lg border"
                    style={{
                      backgroundColor: 'var(--ais-container)',
                      borderColor: skillEvaluation.posTriggered ? 'var(--ais-warning)' : 'var(--ais-outline)',
                      opacity: skillEvaluation.posTriggered ? 1 : 0.6,
                    }}
                  >
                    <span className="font-bold block" style={{ color: 'var(--ais-warning)' }}>
                      2. Tier 2: Activation (On-Demand)
                    </span>
                    <span style={{ color: 'var(--ais-text-muted)' }}>
                      {skillEvaluation.posTriggered
                        ? en
                          ? 'Positive prompt matched -> full SKILL.md body loaded into context.'
                          : 'Prompt positif cocok -> isi penuh SKILL.md dimuat ke konteks.'
                        : en
                        ? 'No match -> full body skipped (Skipped).'
                        : 'Tidak cocok -> isi penuh dilewati (Skipped).'}
                    </span>
                  </div>
                  <div
                    className="p-2.5 rounded-lg border"
                    style={{
                      backgroundColor: 'var(--ais-container)',
                      borderColor:
                        skillEvaluation.posTriggered && includeTier3Assets ? 'var(--ais-link)' : 'var(--ais-outline)',
                      opacity: skillEvaluation.posTriggered ? 1 : 0.6,
                    }}
                  >
                    <span className="font-bold block" style={{ color: 'var(--ais-link)' }}>
                      3. Tier 3: Execution (Conditional)
                    </span>
                    <span style={{ color: 'var(--ais-text-muted)' }}>
                      {skillEvaluation.posTriggered && includeTier3Assets
                        ? en
                          ? 'Opens scripts/, references/, or assets/ as needed by steps.'
                          : 'Membuka scripts/, references/, atau assets/ sesuai kebutuhan langkah.'
                        : en
                        ? 'Supporting files not opened or not included.'
                        : 'File pendukung belum dibuka atau tidak disertakan.'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Contoh Output Nyata: Dengan Skill vs Chat Biasa */}
              <div
                className="p-3.5 rounded-xl border space-y-2 text-[11px]"
                style={{
                  backgroundColor: 'var(--color-surface-raised)',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text)',
                }}
              >
                <div className="font-bold">
                  {en ? `Real Output Example in ${targetPlatform}` : `Contoh Output Nyata di ${targetPlatform}`}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div
                    className="p-2.5 rounded-lg border space-y-1"
                    style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-success)' }}
                  >
                    <div className="font-bold" style={{ color: 'var(--color-success)' }}>
                      {en
                        ? `Positive Prompt (Skill \`${normalizedSlug}\` Active)`
                        : `Prompt Positif (Skill \`${normalizedSlug}\` Aktif)`}
                    </div>
                    <pre className="whitespace-pre-wrap font-mono text-[10px] leading-relaxed">
{skillEvaluation.posTriggered
  ? en
    ? `| Invoice No | Vendor   | Total      | Status        |\n|------------|----------|------------|---------------|\n| INV-101    | Vendor A | Rp 4.5M    | Complete      |\n| INV-102    | Vendor B | Rp 2.1M    | Missing TaxID |\n\n[Awaiting human confirmation before payment]`
    : `| No Faktur | Vendor   | Total      | Status     |\n|-----------|----------|------------|------------|\n| INV-101   | Vendor A | Rp 4,5 jt  | Lengkap    |\n| INV-102   | Vendor B | Rp 2,1 jt  | NPWP kosong|\n\n[Menunggu konfirmasi manusia sebelum pembayaran]`
  : en
  ? 'Skill not triggered yet: adjust keywords in description.'
  : 'Skill belum terpicu: sesuaikan kata kunci pada description.'}
                    </pre>
                  </div>
                  <div
                    className="p-2.5 rounded-lg border space-y-1"
                    style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
                  >
                    <div className="font-bold" style={{ color: 'var(--color-text-muted)' }}>
                      {en
                        ? 'Negative Prompt (Skill Skipped / Token-Efficient)'
                        : 'Prompt Negatif (Skill Dilewati / Hemat Token)'}
                    </div>
                    <div className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                      {!skillEvaluation.negTriggered
                        ? en
                          ? 'Replies directly as a normal chat (e.g., 5 arabica coffee article title ideas) without loading the invoice audit SOP.'
                          : 'Menjawab langsung sebagai obrolan biasa (contoh: 5 ide judul artikel kopi arabika) tanpa memuat isi SOP audit faktur.'
                        : en
                        ? 'WARNING: False trigger! The invoice audit skill was loaded on a coffee topic.'
                        : 'PERINGATAN: False trigger! Skill audit faktur ikut termuat pada topik kopi.'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            className="theme-aistudio p-3.5 rounded-xl border"
            style={{
              backgroundColor: 'var(--ais-surface)',
              borderColor: 'var(--ais-outline)',
              color: 'var(--ais-text)',
            }}
          >
            <div className="text-[11px] font-bold mb-1.5" style={{ color: 'var(--ais-text-muted)' }}>
              {en ? `File Preview \`${renderPath(platformMeta.project)}\`:` : `Pratinjau File \`${renderPath(platformMeta.project)}\`:`}
            </div>
            <pre
              className="whitespace-pre-wrap text-[11px] leading-relaxed"
              style={{ fontFamily: 'var(--ais-font-mono)', color: 'var(--ais-text-on-btn)' }}
            >
              {skillMarkdown}
            </pre>
          </div>
          </div>
          </PlatformEntryShell>
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl border overflow-hidden shadow-sm"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-text)',
      }}
    >
      <div
        className="px-5 py-3.5 border-b flex items-center justify-between gap-2"
        style={{
          backgroundColor: 'var(--color-surface-raised)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" style={{ color: 'var(--color-brand)' }} />
          <span className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
            {en ? 'Workflow & 30-60-90 Day Action Planner' : 'Perancang Workflow & Rencana 30-60-90 Hari'}
          </span>
        </div>
      </div>

      <div className="p-5 space-y-4 text-xs">
        <div className="space-y-3">
          {tasks.map((task, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border space-y-2.5"
              style={{
                backgroundColor: 'var(--color-surface-raised)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                    {en ? `Routine Task ${idx + 1}` : `Tugas Rutin ${idx + 1}`}
                  </label>
                  <input
                    type="text"
                    value={task.name}
                    onChange={(e) => {
                      const next = [...tasks];
                      next[idx] = { ...next[idx], name: e.target.value };
                      setTasks(next);
                      onInteract?.();
                    }}
                    className="w-full rounded-lg border p-2"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>
                <div>
                  <label className="block font-bold mb-1" style={{ color: 'var(--color-text)' }}>
                    {en ? 'Hours / Week' : 'Jam / Minggu'}
                  </label>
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
                    className="w-full rounded-lg border p-2"
                    style={{
                      backgroundColor: 'var(--color-surface)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  />
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <input
                  type="text"
                  aria-label={en ? `Tool choice for task ${idx + 1}` : `Pilihan alat tugas ${idx + 1}`}
                  value={task.tool}
                  onChange={(e) => {
                    const next = [...tasks];
                    next[idx] = { ...next[idx], tool: e.target.value };
                    setTasks(next);
                    onInteract?.();
                  }}
                  className="flex-1 min-w-[180px] rounded-lg border p-2"
                  style={{
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = [...tasks];
                    next[idx] = { ...next[idx], hasSensitiveData: !next[idx].hasSensitiveData };
                    setTasks(next);
                    onInteract?.();
                  }}
                  className="min-h-[44px] px-3 py-1.5 rounded-lg font-semibold border cursor-pointer"
                  style={{
                    backgroundColor: task.hasSensitiveData ? 'var(--color-surface)' : 'var(--color-surface)',
                    borderColor: task.hasSensitiveData ? 'var(--color-warning)' : 'var(--color-border)',
                    color: task.hasSensitiveData ? 'var(--color-warning)' : 'var(--color-text-muted)',
                  }}
                >
                  {task.hasSensitiveData
                    ? en
                      ? 'Contains Personal Data (Anonymization Required)'
                      : 'Memuat Data Pribadi (Wajib Anonimisasi)'
                    : en
                    ? 'General Data'
                    : 'Data Umum'}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          className="p-3.5 rounded-xl border space-y-2"
          style={{
            backgroundColor: 'var(--color-surface-raised)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold" style={{ color: 'var(--color-text)' }}>
              {en ? 'Workflow Blueprint & 30-60-90 Day Plan' : 'Blueprint Workflow & Rencana 30-60-90 Hari'}
            </span>
            <button
              type="button"
              onClick={() => handleCopyText(plannerOutput)}
              className="min-h-[44px] sm:min-h-[36px] px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--color-brand-action)',
                color: 'var(--color-on-brand-action)',
              }}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? (en ? 'Copied' : 'Tersalin') : en ? 'Copy Markdown' : 'Salin Markdown'}</span>
            </button>
          </div>
          <pre
            className="whitespace-pre-wrap font-mono text-[11px]"
            style={{ color: 'var(--color-text)' }}
          >
            {plannerOutput}
          </pre>
        </div>
      </div>
    </div>
  );
};
