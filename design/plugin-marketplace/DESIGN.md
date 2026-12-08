# Plugin Marketplaces & CLI Extensions

> **Sumber & Metode:** `[VERIFIED-LIVE]` (`https://claude.ai/plugins`, `https://chatgpt.com/plugins`) dan `[VERIFIED-DOCS]` (`code.claude.com/docs/en/plugin-marketplaces`, `developers.openai.com/plugins/concepts/plugins.md`, `help.openai.com/en/articles/20001256-plugins-in-chatgpt-and-codex`, `blog.google/.../gemini-cli-extensions/`).  
> **Tanggal Pengambilan Bukti:** 2026-12-08

## Mission
Provide token-driven UI specifications for `PluginMarketplaceLab.tsx` covering marketplace browsing, 3-layer plugin auditing (skills, MCP, hooks/UI), installation, and management across Claude, ChatGPT/Codex, and Gemini CLI Extensions.

## Brand
- Ecosystems: Claude (`claude.ai/plugins` + Claude Code `/plugin`), ChatGPT/Codex (`chatgpt.com/plugins`), Gemini CLI Extensions (`geminicli.com`) `[VERIFIED-LIVE / VERIFIED-DOCS]`

## Style Foundations
- Mengikuti token shell AI Navigator (`DESIGN.md` root) serta badge/status per ekosistem dari `/design/claude/DESIGN.md`, `/design/chatgpt/DESIGN.md`, dan `/design/gemini/DESIGN.md` tanpa hardcode warna di JSX.

## Accessibility
- Target: WCAG 2.2 AA
- Tab ekosistem, filter kepemilikan/kategori, dan tombol audit/install harus dapat diakses penuh lewat keyboard.
