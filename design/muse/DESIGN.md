# Meta Muse

> **Sumber & Metode:** `[VERIFIED-LIVE]` (halaman publik `https://muse.ai/`) + `[VERIFIED-DOCS]` (`https://muse.ai/security-and-privacy`, `https://muse.ai/blog`).  
> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Batasan Akses:** Hanya halaman login/publik Meta Muse yang dapat diakses tanpa akun aktif; antarmuka dalam-aplikasi setelah login **tidak ditebak** dan bila ditampilkan di aplikasi belajar hanya berupa ilustrasi berlabel `[VERIFIED-DOCS]`. Jangan dicampur dengan produk Muse media/video lain.

## Mission
Document the verified visual tokens and public/documented agent workflow of Meta Muse (`muse.ai`), a personal AI agent running on a dedicated Secure VM.

## Brand
- Product/brand: Muse — Your Personal AI Agent from Meta `[VERIFIED-LIVE]`
- URL: `https://muse.ai/` `[VERIFIED-LIVE]`
- Product surface: Personal AI agent (web, mobile, WhatsApp) backed by a dedicated Linux Secure VM `[VERIFIED-LIVE]`

## Style Foundations
- **Visual style:** Dark slate canvas (`#181819`) with elevated bubble/panel surface (`#1f1f20`), high-contrast Meta blue pill CTAs (`#1793ff` / `#4b93ff` / `#0064d4`), subtle translucent dark buttons (`rgba(56, 56, 56, 0.8)`), and danger mute/end-call states (`#e7354a` / `#fa4758`). `[VERIFIED-LIVE]`
- **Main font style:**
  - `font.family.primary=optimisticAI, "optimisticAI Fallback", system-ui, sans-serif` (`--font-optimistic`) `[VERIFIED-LIVE]`
  - `font.family.text=optimisticText` (`--font-optimistic-text`) `[VERIFIED-LIVE]`
  - `font.family.mono=optimisticMono` (`--font-optimistic-mono`) `[VERIFIED-LIVE]`
  - `font.size.base=16px` (`body`), `font.size.display=62.4px` (`h1` landing) `[VERIFIED-LIVE]`
- **Color palette (`[VERIFIED-LIVE]`):**
  - `color.bg.page=#181819` (`--bg-primary`, `rgb(24, 24, 25)`)
  - `color.bg.bubble=#1f1f20` (`--hatch-agent-bubble-bg`)
  - `color.bg.secondaryBtn=rgba(56, 56, 56, 0.8)`
  - `color.text.primary=#ffffff`
  - `color.accent.primary=#1793ff` (`--accent-dark`) / `#0064d4` (`--accent`)
  - `color.accent.hatch=#4b93ff` (`--hatch-accent`, hover `#82b4ff`, border `rgba(75,147,255,0.25)`)
  - `color.danger=#e7354a` / `#fa4758`
  - `color.warning=#ffb800`
- **Radius (`[VERIFIED-LIVE]`):** `9999px` (pill CTA), sheet inset `44px` top / `58px` bottom.

## Accessibility
- Target: WCAG 2.2 AA
- Form login memiliki label eksplisit `"Mobile number or email"` + `"(required)"`; seluruh wilayah fitur memiliki heading semantik. `[VERIFIED-LIVE]`
