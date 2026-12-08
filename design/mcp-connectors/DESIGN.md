# MCP Connectors Lab (Claude, ChatGPT, Gemini)

> **Sumber & Metode:** `[VERIFIED-LIVE]` (untuk Claude `claude.ai/plugins/yours` → `Tambahkan konektor kustom`) dan `[VERIFIED-DOCS]` (untuk ChatGPT Settings → Apps Developer Mode & Gemini Settings → Connected Apps / Custom apps).  
> **Tanggal Pengambilan Bukti:** 2026-12-08

## Mission
Create token-driven UI specifications for comparing the three distinct official MCP server connection workflows (Claude, ChatGPT, Gemini) without exposing real user credentials or guessing gated screens.

## Brand
- Product/brand: Claude Connectors, ChatGPT Apps (Developer Mode), Gemini Custom Apps `[VERIFIED-LIVE / VERIFIED-DOCS]`
- Product surface: Multi-ecosystem connector settings & chat invocation simulator `[VERIFIED-LIVE / VERIFIED-DOCS]`

## Style Foundations
- **Token Inheritance:** Tiap tab platform dalam `McpConnectorLab.tsx` memakai token desain ekosistem masing-masing:
  - Tab **Claude:** mewarisi token `--cds-*` dari `/design/claude/DESIGN.md` (`#191919`, `#303030`, `#d97757`, `#257de0`, `#ffffffed`). `[VERIFIED-LIVE]`
  - Tab **ChatGPT:** mewarisi token `--wb-*` dari `/design/chatgpt/DESIGN.md` (`#000000`, `#1b1b1b`, `#2c67c5`, `#ededed`). `[VERIFIED-LIVE]`
  - Tab **Gemini:** mewarisi token `--bard-*` dari `/design/gemini/DESIGN.md` (`#0f0f0f`, `#1e1f20`, `#282a2c`, `#a8c7fa`, `#e3e3e3`). `[VERIFIED-LIVE]`
- **Shell Wrapper:** Mengikuti token `DESIGN.md` root AI Navigator (`--color-surface`, `--color-border`, `--color-text`) pada header navigasi lab.

## Accessibility
- Target: WCAG 2.2 AA
- Tablist antar platform mendukung `ArrowLeft` / `ArrowRight`, modal konfirmasi OAuth/revoke mendukung `Escape`, dan indikator akses paket/wilayah jelas terbaca.

## Rules: Do
- Pisahkan label aksi resmi tiap platform (`Tambahkan konektor kustom`, `Settings → Apps (Developer Mode)`, `Settings → Connected Apps → Custom apps`).
- Tampilkan peringatan keamanan & batasan paket/wilayah secara eksplisit.

## Rules: Don't
- Jangan menebak layout layar internal untuk ChatGPT Developer Mode atau Gemini Custom Apps yang tidak dapat diakses pada akun uji; tandai `[VERIFIED-DOCS]`.
