# Plugin Marketplaces & Extensions — Alur & Audit

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Target:** Modul 16 Tab 1 → `PluginMarketplaceLab.tsx`

---

## 1. Perbedaan Arsitektur 3 Ekosistem (`[VERIFIED-LIVE]` & `[VERIFIED-DOCS]`)
1. **Claude (`claude.ai/plugins` + Claude Code `/plugin`):**
   - **Web (`[VERIFIED-LIVE]`):** Sidebar `"Plugin"` (`/plugins`), pencarian `"Cari"`, filter radio `"Semua"` | `"Konektor"` | `"Skills"`, tombol `"Tambahkan"` (`Unggah plugin`, `Tambahkan konektor kustom`, `Buat plugin`, `Buat dengan Claude`, `Tambahkan marketplace`), bagian `"Plugin Anda"` dan `"Paling banyak digunakan"` dengan tombol `"Tambahkan [Nama] ke Claude"`.
   - **Claude Code CLI (`[VERIFIED-DOCS]`):** Katalog berbasis `.claude-plugin/marketplace.json` (`claude-plugins-official`, `claude-community`), perintah `/plugin marketplace add <owner>/<repo>` dan `/plugin install <plugin>@<marketplace>`.
2. **ChatGPT & Codex (`chatgpt.com/plugins`):**
   - **Web (`[VERIFIED-LIVE]`):** Sidebar `"Plugin"` (`/plugins`), `"Cari plugin"`, tab `"Plugin"` | `"Skills"`, `"Filter berdasarkan kepemilikan"`, link `"Kelola"` (`/settings/plugins-settings`), tombol `"Instal [Nama]"` (atau `"Tidak tersedia di paket Anda"` untuk item terkunci paket).
   - **Arsitektur (`[VERIFIED-DOCS]`):** Bundel terdistribusi berisi `Skills` (`SKILL.md`), `MCP Servers` (opsional), dan komponen UI/hooks opsional di ChatGPT & Codex.
3. **Gemini (`Gemini CLI Extensions` — BUKAN di aplikasi web Gemini):**
   - **Catatan Penting (`[VERIFIED-DOCS]`):** Di ekosistem Google Gemini, padanan *plugin bundle* berada di **Gemini CLI** sebagai **Extensions** (`~/.gemini/extensions`), bukan di web app `gemini.google.com`.
   - **Perintah CLI Resmi (`[VERIFIED-DOCS]`):** `gemini extensions install <URL_OR_PATH>`, `gemini extensions list` (`/extensions list`), `gemini extensions update <name>` / `--all`, `gemini extensions uninstall <name>`.

---

## 2. Alur Inti (`PluginMarketplaceLab.tsx`)
1. **Telusuri Marketplace:** Pilih ekosistem (`Claude`, `ChatGPT/Codex`, `Gemini CLI Extensions`), cari atau filter kategori (`Semua`, `Konektor`, `Skills` / `Extensions`).
2. **Audit Isi Plugin:** Sebelum memasang, periksa 3 komponen bundel (**Skills / `SKILL.md`**, **MCP Server & Scope**, **Hooks / Slash Command / UI**) serta skor risiko izin (*Read-Only* vs *Write/High Risk*).
3. **Pasang (`Install`):** Klik tombol pasang (atau jalankan simulasi `/plugin install` / `gemini extensions install`); verifikasi status izin dan batasan paket.
4. **Kelola (`Manage`):** Uji slash command/tool plugin yang sudah terpasang, perbarui, atau nonaktifkan/uninstall.
