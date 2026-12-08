# Google Flow

> **Sumber & Metode:** `[VERIFIED-LIVE]` — Ekstraksi manual via `chrome-devtools-mcp` (`evaluate_script` + `take_snapshot`) pada `https://flow.google.com/` dan `https://flow.google.com/project/<id>` (redirect resmi dari `https://labs.google/fx/tools/flow`).  
> **Tanggal Pengambilan Bukti:** 2026-12-08

## Mission
Create implementation-ready, token-driven UI guidance for Google Flow (`flow.google.com`), a dark-canvas AI creative studio for video, image, character consistency, and Scenebuilder assembly.

## Brand
- Product/brand: Google Flow `[VERIFIED-LIVE]`
- URL: `https://labs.google/fx/tools/flow` → `https://flow.google.com/` `[VERIFIED-LIVE]`
- Product surface: Dark creative studio & timeline Scenebuilder `[VERIFIED-LIVE / VERIFIED-DOCS]`

## Style Foundations
- **Visual style:** Cinema-grade dark UI (`rgba(22, 23, 24, 0.9)` / `#161718` & glass tile `linear-gradient(180deg, rgba(28,28,28,0.8), rgba(45,45,45,0.8))`), teks putih kontras tinggi (`#ffffff`, `rgba(255,255,255,0.9)`, `rgba(255,255,255,0.75)`), tombol CTA kontras tinggi putih (`#ffffff` + teks `#000000`, radius `999px`) dan Google blue (`#1a73e8` / `#2b6ad2`). `[VERIFIED-LIVE]`
- **Main font style:**
  - `font.family.primary="Google Sans Text", "Google Sans", sans-serif` `[VERIFIED-LIVE]`
  - `font.size.base=14px`–`16px` (`body: 16px`, buttons `14px`–`16px`) `[VERIFIED-LIVE]`
- **Color palette (`[VERIFIED-LIVE]`):**
  - `color.bg.page=#161718` (`--color-grey-90: rgba(22,23,24,0.9)`)
  - `color.bg.tileGlass=linear-gradient(180deg, rgba(28,28,28,0.8), rgba(45,45,45,0.8))`
  - `color.bg.emptyTile=linear-gradient(1deg, #333 0.49%, #4e4e4e 99.15%)`
  - `color.text.primary=#ffffff` / `rgba(255,255,255,0.9)`
  - `color.text.secondary=rgba(255,255,255,0.75)` / `rgba(218,220,224,0.9)`
  - `color.text.muted=rgba(255,255,255,0.5)`
  - `color.cta.whiteBg=#ffffff`, `color.cta.whiteText=#000000`
  - `color.accent.blue=#1a73e8` / `#2b6ad2`
  - `color.danger=#fe6e6e`, `color.success=#207737`
- **Layout / Radius (`[VERIFIED-LIVE]`):**
  - `layout.sidebar.width=232px`
  - `radius.sm=8px`, `radius.md=12px`, `radius.pill=999px` (CTA & icon buttons)

## Accessibility
- Target: WCAG 2.2 AA
- `"Skip to main content"`, label tombol deskriptif pada seluruh item grid (`Edit judul`, `Hapus project`). `[VERIFIED-LIVE]`

## Rules: Do
- Gunakan token warna Flow dark studio dari `DESIGN.md` tanpa hardcode hex di JSX.
- Tampilkan indikator kredit dan batasan langganan Google AI / wilayah secara jelas.

## Rules: Don't
- Jangan menyalin gambar/video atau judul proyek asli milik pengguna.
