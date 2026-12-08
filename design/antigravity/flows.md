# Google Antigravity — Alur & Permukaan (`[VERIFIED-DOCS]`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://antigravity.google/download/`) dan `[VERIFIED-DOCS]` (`https://antigravity.google/docs/mcp.md`, `skills.md`, `ide`, `app`)  
> **Batasan:** Aplikasi desktop (Antigravity App `v2.39.0` & IDE) serta CLI (`v1.5.16`) tidak dapat diotomasi oleh Chrome; seluruh alur dalam-aplikasi ditandai `[VERIFIED-DOCS]`.

---

## 1. Portal Distribusi (`antigravity.google/download/`) `[VERIFIED-LIVE]`
- Pilihan platform: `Pilih macOS`, `Pilih Windows`, `Pilih Linux`, `Pilih Googlebook`.
- **Antigravity App (`v2.39.0`):** Unduh installer `x64` / `ARM64`.
- **Antigravity CLI (`v1.5.16`):** Perintah instalasi (`irm https://antigravity.google/cli/install.ps1 | iex` di Windows PowerShell).
- **Antigravity untuk IDE:** Ekstensi resmi untuk `Visual Studio Code` (`v1.14.0`), `Visual Studio`, `JetBrains`, `Zed`, dan `Xcode`.

## 2. Alur Kerja Agen (`[VERIFIED-DOCS]`)
1. **Antigravity IDE / Extensions:**
   - *Passive:* **Antigravity Tab** (Autocomplete, Supercomplete, Tab to Jump, Tab to Import).
   - *Instructive:* **Inline Command** (`Ctrl+I` / `Cmd+I`) untuk edit terarah pada blok kode terpilih.
   - *Collaborative:* **Sidebar Chat & Agent Mode / Planning Mode** dengan Inline Code Lenses, Visual Diff Overlays, dan Diagnostic Auto-Fix.
2. **Antigravity 2.0 App:** Sidebar proyek, tugas terjadwal, Chat Canvas (`/` slash command, `@` mention, upload media), dan panel bantu HTML (Subagents, Artifacts, Terminals, Files Changed).
3. **Kustomisasi & MCP:** Mendukung `.agents/` (workspace) dan `~/.gemini/config/` (global) untuk `SKILL.md`, `GEMINI.md`/`AGENTS.md`, plugins, hooks, serta `mcp_config.json` (Stdio & Streamable HTTP).
