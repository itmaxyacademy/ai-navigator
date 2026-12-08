# Agent Skills — Alur & Lokasi Lintas Platform

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-DOCS]` (`agentskills.io`, `platform.claude.com`, `code.claude.com/docs/en/skills`, `developers.openai.com/docs/build-skills`, `geminicli.com/docs/cli/creating-skills/`)  
> **Target:** Modul 15 → `SkillAndWorkflowLab.tsx` (`mode="skill-builder"`)

---

## 1. Struktur File `SKILL.md` (`[VERIFIED-DOCS]`)
- **YAML Frontmatter (wajib):**
  - `name`: huruf kecil, angka, dan tanda hubung (`-`), maksimal 64 karakter, sesuai nama folder skill.
  - `description`: deskripsi jelas mengenai *apa* fungsi skill dan *kapan* agen harus memicunya (beserta batasan pengecualian agar tidak salah pemicu).
- **Body Markdown:** Instruksi prosedural langkah demi langkah, aturan validasi, format output, serta referensi opsional ke subdirektori `scripts/`, `references/`, `assets/`.

---

## 2. Alur Progressive Disclosure 3-Tahap (`[VERIFIED-DOCS]`)
1. **Tier 1 — Discovery (Startup):** Agen hanya memuat `name` dan `description` dari frontmatter ke system prompt (~30–100 token per skill), menjaga context window tetap hemat.
2. **Tier 2 — Activation (On-Demand):** Ketika prompt pengguna cocok secara semantik dengan `description` (Trigger Tester), barulah isi penuh `SKILL.md` dimuat ke konteks. Untuk prompt negatif/tidak relevan, isi penuh tetap tidak dimuat (*skipped*).
3. **Tier 3 — Execution (Conditional):** File tambahan di `scripts/`, `references/`, atau `assets/` hanya dibuka bila instruksi `SKILL.md` membutuhkannya saat eksekusi.

---

## 3. Lokasi Penyimpanan Resmi Tiap Platform (`[VERIFIED-DOCS]`)
- **Claude / Claude Code:**
  - Global user: `~/.claude/skills/<skill-name>/SKILL.md`
  - Project/Workspace: `.claude/skills/<skill-name>/SKILL.md` (juga dapat diaktifkan eksplisit lewat `/skill-name`)
- **ChatGPT / OpenAI Codex:**
  - Global / Project Codex: `~/.codex/skills/<skill-name>/SKILL.md` dan/atau `.agents/skills/<skill-name>/SKILL.md` (standar terbuka Agent Skills)
- **Gemini CLI:**
  - Global user: `~/.gemini/skills/<skill-name>/SKILL.md`
  - Project/Workspace: `.gemini/skills/<skill-name>/SKILL.md` (serta fallback `.agents/skills/<skill-name>/SKILL.md`)

---

## 4. State Kosong, Loading, & Error
- **Validasi Frontmatter:** Peringatan jika `name` mengandung karakter ilegal / > 64 karakter atau `description` terlalu pendek tanpa kondisi pemicu (`when to use`).
- **Trigger Tester:** Menampilkan skor kecocokan untuk prompt positif (status *Loaded Tier 2*) dan prompt negatif (status *Metadata Only / Skipped*).
