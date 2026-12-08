# ChatGPT

> **Sumber & Metode:** `[VERIFIED-LIVE]` — Ekstraksi manual via `chrome-devtools-mcp` (`evaluate_script` + `take_snapshot`) pada `https://chatgpt.com/` (viewport `1440x900` & `390x844`, tema gelap aktif).  
> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Catatan Privasi:** Tidak ada riwayat percakapan atau nama akun pribadi yang disimpan.

## Mission
Create implementation-ready, token-driven UI guidance for ChatGPT (`chatgpt.com`) supporting conversational chat, Canvas side-by-side editing, Projects, and Tools/Apps integration.

## Brand
- Product/brand: ChatGPT (OpenAI) `[VERIFIED-LIVE]`
- URL: `https://chatgpt.com/` `[VERIFIED-LIVE]`
- Audience: Free, Plus, Pro, Business, Enterprise, and Edu users `[VERIFIED-DOCS]`
- Product surface: Conversational AI web workspace + split Canvas & Projects `[VERIFIED-LIVE / VERIFIED-DOCS]`

## Style Foundations
- **Visual style:** High-contrast dark surface (`#000000` canvas/sidebar di mode gelap aktif pada akun uji, dengan elevated composer `#1b1b1b` / `rgb(27, 27, 27)` dan `#212121` / `#303030` alpha surface), tombol pil (`9999px`), tipografi sistem bersih. `[VERIFIED-LIVE]`
- **Main font style:**
  - `font.family.primary=-apple-system-body, ui-sans-serif, system-ui, "Segoe UI", Helvetica, Arial, sans-serif` (`--font-ui-family`) `[VERIFIED-LIVE]`
  - `font.family.mono=ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace` (`--font-code-family`) `[VERIFIED-LIVE]`
  - `font.size.base=16px` (`--font-ui-size`), `14px` (`--text-sm`), `12px` (`--text-xs`, code), `font.weight.base=400`, `500` (controls) `[VERIFIED-LIVE]`
- **Typography scale (`[VERIFIED-LIVE]`):** `12px` (`--text-xs`), `14px` (`--text-sm`), `16px` (`--text-base`), `18px` (`--text-lg`), `20px` (`--text-xl`), `24px` (`--text-2xl`), `30px` (`--text-3xl`), `36px` (`--text-4xl`).
- **Color palette (`[VERIFIED-LIVE]`):**
  - `color.bg.page=#000000` (`--wb-surface-primary`, `--app-color-background-surface`)
  - `color.bg.sidebar=#000000` (`aside` `rgb(0, 0, 0)`, lebar `340px`)
  - `color.bg.composer=#1b1b1b` (`rgb(27, 27, 27)`, radius `26px`)
  - `color.bg.surfaceElevated=#212121` (`rgb(33, 33, 33)`) / `#303030` (`--color-background-primary-soft-alpha`)
  - `color.bg.interactiveHover=rgba(255, 255, 255, 0.10)` (`--wb-interactive-secondary-hover`)
  - `color.text.primary=#ededed` (`--wb-text-primary`)
  - `color.text.secondary=#cdcdcd` (`--wb-text-secondary`)
  - `color.text.muted=#afafaf` (`--wb-text-tertiary`) / `#b4b4b4`
  - `color.accent.blue=#2c67c5` (`rgb(44, 103, 197)`) / `#63a8f8` (`rgb(99, 168, 248)`)
  - `color.border.default=rgba(255, 255, 255, 0.15)` (`--wb-border: #ffffff26`)
  - `color.error=#e02e2a` (`--color-text-execution-output-error`)
- **Spacing & Radius / Shadow (`[VERIFIED-LIVE]`):**
  - `space`: `2px`, `4px`, `6px`, `8px`, `10px`, `12px`, `16px`
  - `radius.xs=2px`, `radius.sm=4px`, `radius.md=6px`, `radius.lg=8px`, `radius.xl=12px`, `radius.card=16px`, `radius.composer=26px`, `radius.pill=9999px`
  - `shadow.thumbnail=0 0 0 .5px #ffffff33, 0 3px 7.5px #00000008, 0 0 16px #00000005`

## Accessibility
- Target: WCAG 2.2 AA
- Link `"Langsung ke konten"`, keyboard sortable items (`Space` + Arrow keys + `Escape`) pada daftar `"Terbaru"` & `"Proyek"`. `[VERIFIED-LIVE]`

## Rules: Do
- Gunakan CSS custom properties `--wb-*` / `--gpt-*` dari `DESIGN.md`; jangan hardcode warna hex di JSX.
- Jalankan seluruh alur Canvas & Projects dengan state mock (tanpa panggilan API nyata).

## Rules: Don't
- Jangan menyalin logo ChatGPT/OpenAI atau percakapan/nama pribadi pengguna.
