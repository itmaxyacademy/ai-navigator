# Google Gemini

> **Sumber & Metode:** `[VERIFIED-LIVE]` — Ekstraksi manual via `chrome-devtools-mcp` (`evaluate_script` + `take_snapshot`) pada `https://gemini.google.com/app` (viewport `1440x900` & `390x844`, tema gelap aktif).  
> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Catatan Privasi:** Tidak ada riwayat percakapan atau data akun pribadi yang disimpan.

## Mission
Create implementation-ready, token-driven UI guidance for Google Gemini (`gemini.google.com`) that is optimized for clarity, multimodality, Canvas collaboration, and accessibility across desktop and mobile web.

## Brand
- Product/brand: Google Gemini `[VERIFIED-LIVE]`
- URL: `https://gemini.google.com/app` `[VERIFIED-LIVE]`
- Audience: General consumers, students, and Google AI Pro/Ultra subscribers `[VERIFIED-LIVE]`
- Product surface: Conversational AI & Canvas web workspace `[VERIFIED-LIVE / VERIFIED-DOCS]`

## Style Foundations
- **Visual style:** Deep neutral dark canvas (`#0f0f0f` / `#131314`) with tonal surface containers (`#1e1f20`, `#222327`, `#282a2c`, `#333537`), pill-shaped composer & chips (`9999px` radius), and blue/sky Google AI accents (`#d1e1ff`, `#c2e7ff`, `#a8c7fa`). `[VERIFIED-LIVE]`
- **Main font style:**
  - `font.family.primary="Google Sans Flex", "Google Sans", Roboto, Arial, sans-serif` `[VERIFIED-LIVE]`
  - `font.size.base=16px` (`body`), `14px`–`15px` (controls/menu), `font.weight.base=400`, `500` (medium actions), `320` (display greeting) `[VERIFIED-LIVE]`
- **Typography scale:** `13px`, `14px`, `16px`, `17px`, `20px`, `24px`, `36px` (greeting heading, `line-height: 48px`) `[VERIFIED-LIVE]`
- **Color palette (`[VERIFIED-LIVE]`):**
  - `color.bg.page=#0f0f0f` (`rgb(15, 15, 15)`) / `#0e0e0f` (`--bard-color-neutral-96`)
  - `color.bg.sidebar=#1e1f20` (`--bard-color-sidenav-background-desktop`)
  - `color.bg.surface=#171717` (`rgb(23, 23, 23)`) / `#1f1f1f` (`rgb(31, 31, 31)`)
  - `color.bg.surfaceElevated=#222327` (`--bard-color-custom-primary-container`) / `#282a2c` (`--bard-color-mode-switcher-container`)
  - `color.bg.slider=#333537` (`--bard-color-mode-switcher-slider`) / `#37393b` (`--bard-color-neutral-90`)
  - `color.bg.chip=#303030` (`--bard-color-draft-chip-background`)
  - `color.text.primary=#e3e3e3` (`rgb(227, 227, 227)`) / `#e6e6e6`
  - `color.text.secondary=rgba(255, 255, 255, 0.55)` / `#c4c7c5`
  - `color.text.muted=#ababab` (`--bard-color-sos-footer`)
  - `color.accent.tonalBg=rgba(209, 225, 255, 0.11)` (`--bard-color-surface-3-opacity-11`)
  - `color.accent.tonalText=#c2e7ff` (`--bard-color-on-tonal-container`)
  - `color.accent.link=#a8c7fa` (`--bard-color-share-link`) / `#d3e3fd`
  - `color.success=#1ea446` (`--bard-color-tertiary-60`), `#80da88`
  - `color.warning=#fdd663`, `#ffb683`
  - `color.border.divider=#444746` (`--mat-divider-color`)
- **Spacing & Radius / Shadow / Motion tokens (`[VERIFIED-LIVE]`):**
  - `space`: `4px`, `6px`, `8px`, `12px`, `16px`
  - `radius.pill=9999px` (buttons, composer, chips), `radius.card=16px`
  - `shadow.composer=0px 0px 20px 0px rgba(0, 0, 0, 0.4)`
  - `motion.duration=200ms` (`0.2s`), `280ms` (`0.28s`), `motion.easing=cubic-bezier(0.2, 0, 0, 1)` & `cubic-bezier(0.4, 0, 0.2, 1)`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard shortcuts: `Ctrl+Shift+M` (beralih model), `Ctrl+Shift+D` (dikte), `Ctrl+/` (pintasan keyboard). `[VERIFIED-LIVE]`
- Focus-visible rules required (`--bard-color-strong-focus-indicator: #fff`). `[VERIFIED-LIVE]`

## Rules: Do
- Gunakan CSS custom properties `--gem-*` / `--bard-*` dari `DESIGN.md`; hindari warna hex hardcode dalam JSX.
- Sediakan state default, hover, focus-visible, active, loading, empty, dan restricted/age-region gate.

## Rules: Don't
- Jangan menyalin logo Gemini/Google atau nama akun/percakapan asli pengguna.
