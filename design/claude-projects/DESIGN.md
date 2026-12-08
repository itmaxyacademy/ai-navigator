# Claude Projects

> **Sumber & Metode:** `[VERIFIED-LIVE]` — Ekstraksi manual via `chrome-devtools-mcp` (`evaluate_script` + `take_snapshot`) pada `https://claude.ai/projects` dan `https://claude.ai/project/<id>`, menggunakan sistem token Claude Design System (`--cds-*`) yang sama dengan `/design/claude/DESIGN.md`.  
> **Tanggal Pengambilan Bukti:** 2026-12-08

## Mission
Create implementation-ready, token-driven UI guidance for Claude Projects (`claude.ai/projects`) that supports organized knowledge bases, custom instructions, and project-scoped conversations.

## Brand
- Product/brand: Claude Projects (Anthropic) `[VERIFIED-LIVE]`
- URL: `https://claude.ai/projects` `[VERIFIED-LIVE]`
- Audience: Individual Free/Pro/Max and Team/Enterprise collaborators `[VERIFIED-LIVE / VERIFIED-DOCS]`
- Product surface: Project hub & two-column project workspace (`main` chat/threads + `Pengetahuan proyek` panel) `[VERIFIED-LIVE]`

## Style Foundations
- **Visual style:** Mengikuti `--cds-*` dark charcoal palette dari [Claude DESIGN.md](../claude/DESIGN.md): canvas `#191919`, sidebar `#1f1f1f`, composer card `#303030`, aksen terakota `--cds-clay: #d97757`, aksen fokus `#257de0`. `[VERIFIED-LIVE]`
- **Main font style:**
  - `font.family.primary=anthropic-sans` (`14px` body/controls, `15px` composer) `[VERIFIED-LIVE]`
  - `font.family.voice=anthropic-serif` (`24px` project page `h1` title) `[VERIFIED-LIVE]`
  - `font.family.mono=anthropic-mono` `[VERIFIED-LIVE]`
- **Color & Surface tokens:** Mewarisi seluruh `--cds-*` semantic tokens dari `/design/claude/DESIGN.md` (`#191919`, `#1f1f1f`, `#303030`, `#ffffffed`, `#ffffff91`, `#ffffff0a`, `#d97757`, `#ba5b3c`, `#257de0`, `#6aabf1`). `[VERIFIED-LIVE]`
- **Spacing / Radius / Shadow / Motion:** Sama dengan `/design/claude/DESIGN.md` (`--rail: 288px`, `--cds-radius: 8px`, `--cds-radius-composer: 14px`, `--cds-shadow-popover`, `--cds-focus-shadow`, `60ms` instant transition). `[VERIFIED-LIVE]`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard navigation pada daftar proyek, modal `"Buat proyek"`, editor instruksi, dan `region "Pengetahuan proyek"`.
- Focus-visible rules required.

## Rules: Do
- Gunakan token semantik `--cds-*`, bukan hardcode hex di komponen.
- Tandai dengan jelas perbedaan fitur akun Free vs Team/Enterprise (`[VERIFIED-DOCS]`) dan versi standar vs Projects Beta.

## Rules: Don't
- Jangan menyalin nama proyek atau isi dokumen pribadi pengguna; gunakan contoh proyek fiktif untuk kursus.
