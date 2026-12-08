# Google AI Studio

> **Sumber & Metode:** `[VERIFIED-LIVE]` — Ekstraksi manual via `chrome-devtools-mcp` (`evaluate_script` + `take_snapshot`) pada `https://aistudio.google.com/apps` dan `https://aistudio.google.com/apps/<id>?showPreview=true&showAssistant=true` (tema gelap aktif).  
> **Tanggal Pengambilan Bukti:** 2026-12-08

## Mission
Create implementation-ready, token-driven UI guidance for Google AI Studio Build Mode & App Gallery (`aistudio.google.com/apps`), emphasizing split-screen prompt iteration, live preview/code tabs, visual annotation, and deployment.

## Brand
- Product/brand: Google AI Studio `[VERIFIED-LIVE]`
- URL: `https://aistudio.google.com/apps` `[VERIFIED-LIVE]`
- Product surface: Developer IDE-lite & Build Mode web studio `[VERIFIED-LIVE]`

## Style Foundations
- **Visual style:** Minimal dark developer surface (`--color-v3-surface: #191919`, `--color-v3-surface-container: #1f1f1f`, elevated `#252525` / `#2a2a2a`), thin `1px` borders (`#262626` / `#333333`), rounded `12px`–`15px` control surfaces & `9999px` pills. `[VERIFIED-LIVE]`
- **Main font style:**
  - `font.family.primary=Inter, system-ui, sans-serif` `[VERIFIED-LIVE]`
  - `font.size.base=14px` (`body` & buttons) `[VERIFIED-LIVE]`
- **Color palette (Dark Mode `[VERIFIED-LIVE]`):**
  - `color.bg.surface=#191919` (`--color-v3-surface`)
  - `color.bg.container=#1f1f1f` (`--color-v3-surface-container`, `body` `rgb(31, 31, 31)`)
  - `color.bg.containerHigh=#252525` (`--color-v3-surface-container-high`)
  - `color.bg.containerHighest=#2a2a2a` (`--color-v3-surface-container-highest`)
  - `color.bg.button=#323232` (`--color-v3-button-container`, hover `#424242`)
  - `color.border.subtle=#262626` (`--color-v3-outline-var`)
  - `color.border.default=#333333` (`--color-v3-outline`)
  - `color.text.primary=#d4d4d4` (`--color-v3-text`)
  - `color.text.onButton=#fcfcfc` (`--color-v3-text-on-button`)
  - `color.text.muted=#8c8c8c` (`--color-v3-text-var`)
  - `color.text.disabled=#575757` (`--color-v3-text-disable`)
  - `color.text.link=#87a9ff` (`--color-v3-text-link`, light `#0b6dd3`)
  - `color.accent.primary=#0842a0` (cookie/primary action)
- **Radius (`[VERIFIED-LIVE]`):** `12px` (settings/account pill), `15px` (credits chip), `50%` (icon buttons), `9999px` (model badge pill).

## Accessibility
- Target: WCAG 2.2 AA
- Shortcut `"Search (Ctrl /)"`, `"Skip to main content"`, radio group `Preview` | `Code`. `[VERIFIED-LIVE]`

## Rules: Do
- Gunakan token `--color-v3-*` dari `DESIGN.md` tanpa hardcode warna.

## Rules: Don't
- Jangan menyalin API key, project ID, atau nama repo pribadi pengguna.
