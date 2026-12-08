# Agent Skills (`SKILL.md` & Progressive Disclosure)

> **Sumber & Metode:** `[VERIFIED-DOCS]` — Standar terbuka `https://agentskills.io/` serta dokumentasi resmi Claude (`platform.claude.com`, `code.claude.com/docs/en/skills`), OpenAI/Codex (`developers.openai.com/docs/build-skills`), dan Gemini CLI (`geminicli.com/docs/cli/creating-skills/`).  
> **Tanggal Pengambilan Bukti:** 2026-12-08

## Mission
Provide token-driven UI guidance for `SkillAndWorkflowLab.tsx` (`mode="skill-builder"`), demonstrating `SKILL.md` authoring, progressive disclosure, and platform-specific directory paths.

## Brand
- Standard: Agent Skills Open Standard (`agentskills.io`) `[VERIFIED-DOCS]`
- Platforms covered: Claude Code / Claude, OpenAI Codex / ChatGPT, Gemini CLI `[VERIFIED-DOCS]`

## Style Foundations
- **Visual style:** Mengikuti shell tokens AI Navigator (`DESIGN.md` root: `--color-surface`, `--color-surface-raised`, `--color-border`, `--color-text`, `--color-brand`, `--color-success`, `--color-warning`, `--color-error`) dengan area pratinjau kode monospasi (`--font-mono`: `JetBrains Mono`) berlatar gelap kontras tinggi (`#0f172a` / `--color-canvas` dark). `[VERIFIED-DOCS]`
- **Typography:** Sans-serif UI (`Plus Jakarta Sans`) + Monospace (`JetBrains Mono`) untuk YAML frontmatter dan trace progressive disclosure.

## Accessibility
- Target: WCAG 2.2 AA
- Editor `SKILL.md`, pemilih platform, dan trigger tester harus memiliki `<label>` eksplisit dan urutan fokus keyboard yang logis.
