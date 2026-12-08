# Gemini Notebook (NotebookLM)

> **Sumber & Metode:** `[VERIFIED-LIVE]` — Ekstraksi manual via `chrome-devtools-mcp` (`evaluate_script` + `take_snapshot`) pada `https://notebook.google.com/` dan workspace 3-kolom `https://notebook.google.com/notebook/<id>` (redirect resmi dari `https://notebooklm.google.com`).  
> **Tanggal Pengambilan Bukti:** 2026-12-08

## Mission
Create implementation-ready, token-driven UI guidance for Gemini Notebook (NotebookLM) covering its 3-column source-grounded research and Studio generation workflow.

## Brand
- Product/brand: Gemini Notebook (sebelumnya NotebookLM, `notebooklm.google.com` → `notebook.google.com`) `[VERIFIED-LIVE]`
- URL: `https://notebooklm.google.com` / `https://notebook.google.com/` `[VERIFIED-LIVE]`
- Product surface: 3-column research workspace (`Sumber` / `Chat` / `Studio`) `[VERIFIED-LIVE]`

## Style Foundations
- **Visual style:** Material Design 3 dark/light adaptive tokens (`--mat-sys-*` & `--nlm-*`), permukaan gelap `#0f0f0f` / `#22262b` (atau `#ffffff` / `#f0f4f9` di light mode), tombol pil (`9999px`), kartu studio grid berikon warna. `[VERIFIED-LIVE]`
- **Main font style:**
  - `font.family.primary="Google Sans Flex", "Google Sans", sans-serif` (`--nlm-font-family-sans`) `[VERIFIED-LIVE]`
  - `font.size.base=15px`–`16px` (`--mat-sys-body`) `[VERIFIED-LIVE]`
- **Color palette (`[VERIFIED-LIVE]`):**
  - `color.bg.page=#0f0f0f` (dark) / `#f2f2f2` (`--nlm-background-primary`)
  - `color.bg.surface=#22262b` (dark `--mat-sys-background`) / `#ffffff` (light)
  - `color.bg.surfaceContainer=#303030` (`--mat-sys-inverse-surface`) / `#f0f4f9` (light)
  - `color.text.primary=#e6e6e6` (`--nlm-text-primary`) / `#1f1f1f` (light)
  - `color.text.secondary=rgba(255, 255, 255, 0.55)` (`--nlm-text-secondary`) / `#444746` (light)
  - `color.accent.primary=#a8c7fa` (dark `--mat-sys-inverse-primary`) / `#0b57d0` (light `--mat-sys-primary`)
  - `color.accent.container=#0842a0` / `#d3e3fd`
  - `color.border.outline=#747775` / `#c4c7c5`
  - `color.error=#b3261e`, `color.errorContainer=#f9dedc`
- **Spacing / Radius / Motion:**
  - `radius.pill=9999px` (tombol header & kontrol), `radius.card=8px`–`16px` (kartu sumber & studio). `[VERIFIED-LIVE]`

## Accessibility
- Target: WCAG 2.2 AA
- Checkbox sumber mendukung keyboard navigation dan `aria-label` per sumber; sitasi berbentuk button dengan `haspopup="dialog"`. `[VERIFIED-LIVE]`

## Rules: Do
- Gunakan token `--nlm-*` / `--mat-sys-*` tanpa hardcode hex di JSX.
- Selalu bedakan sitasi grounded terhadap sumber tercentang dari generasi bebas.

## Rules: Don't
- Jangan menyalin dokumen atau judul notebook pribadi pengguna.
