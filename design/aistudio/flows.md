# Google AI Studio (Build Mode & App Gallery) — Alur & Layout (`aistudio.google.com`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://aistudio.google.com/apps`, `https://aistudio.google.com/apps/<id>?showPreview=true&showAssistant=true`, `https://aistudio.google.com/api-keys`) dan `[VERIFIED-DOCS]` (`https://ai.google.dev/gemini-api/docs/aistudio-build-mode`)

---

## 1. Peta Layout (`[VERIFIED-LIVE]`)
- **Navigasi Samping Kiri:**
  - `EXPLORE`: `"Playground"` (`/prompts/new_chat`), `"History"` (`/library`).
  - `BUILD`: `"New app"` (`/apps`), `"My apps"` (`?source=user`), `"Gallery"` (`?source=showcase`).
  - `MANAGE`: `"Dashboard"` (`/api-keys`), `"Documentation"` (`/docs`).
  - Bawah: `"Claim monthly credits"`, `"What's new"`, `"Settings"`, `"Search (Ctrl /)"`, `"Get API key"`, akun.
- **Halaman Build Start (`aistudio.google.com/apps`):**
  - Badge model (`"Gemini 4 Neon is here"`), heading `"Build your ideas with Gemini"`, textarea `"Describe an app and let Gemini do the rest"`, tombol `"Add files"`, `"Select mode"` (`Default mode`), `"Speech to text"`, `"I'm feeling lucky"`.
  - Chip kapabilitas cepat (horizontal scroll): `"Build an Android app"`, `"Sort, score & decide"`, `"Google Maps"`, `"Add database and auth"`, `"Add a SQL database"`, `"Use Google Search data"`, `"Add Gemini intelligence"`, dll.
  - Tab filter di bawah: `"My apps"`, `"Shared with me"`, `"Gallery apps"`, link `"Browse all"`.
- **Workspace Split-Screen Build (`?showPreview=true&showAssistant=true`):**
  - **Top Header:** `"Back to start"`, nama app `h1` + `"Edit app name and description"`, **`"Copy app"`**, `"Open sharing settings"`, **`"Open publish settings"`** (deploy Cloud Run), `"Changes from GitHub are available to pull"`, `"Submit bug"`, `"Settings"`.
  - **Panel Kiri (Asisten / Chat Iterasi):** `"New chat"`, daftar file terbuka (`package.json`, `src/App.tsx`, dll.), `"Action history"`, `"View changes"`, `"Restore to this version"`, composer `"Make changes, add new features, ask for anything"`.
  - **Panel Kanan (Preview & Code):** radio `"Preview"` | radio `"Code"`, `"More views"`, `"Select device preview"`, `"Reload the app"`, `"Full screen"`, **`"Edit"`** (Annotation mode).

---

## 2. Alur Inti (`Modul 13 → GoogleAIStudioReplica.tsx`)

### Alur A: Build Mode → Prompt → Preview + Tab Code
1. Buka `"New app"` (`aistudio.google.com/apps`), tulis ide aplikasi di `"Describe an app and let Gemini do the rest"` (atau pilih chip kapabilitas / `"Import from GitHub"` dari menu `+`) `[VERIFIED-LIVE] / [VERIFIED-DOCS]`.
2. Sistem menghasilkan proyek (React + Vite / full-stack) dan membuka workspace split-screen dengan tab **`"Preview"`** aktif di kanan dan ringkasan file + `"Action history"` di kiri `[VERIFIED-LIVE]`.
3. Klik radio **`"Code"`** untuk meninjau struktur file (`package.json`, `src/App.tsx`, `src/index.css`) atau kembali ke **`"Preview"`** + `"Select device preview"` (`Desktop` / `Mobile`) `[VERIFIED-LIVE]`.

### Alur B: Annotation Mode (`"Edit"`) & Chat Iterasi
1. Di toolbar panel Preview, klik tombol **`"Edit"`** (Annotation mode) `[VERIFIED-LIVE] / [VERIFIED-DOCS]`.
2. Pengguna menandai area UI langsung pada pratinjau (kotak/panah/coretan) dan menulis catatan perbaikan di chat (mis. ubah tata letak atau warna komponen) `[VERIFIED-DOCS]`.
3. Chat iterasi menampilkan status `"Thought for N seconds"`, `"Ran for ..."`, tombol `"View changes"`, dan `"Restore to this version"` untuk rollback checkpoint `[VERIFIED-LIVE]`.

### Alur C: GitHub Sync / Download ZIP → Deploy ke Cloud Run
1. **GitHub Sync / ZIP:** Melalui ikon GitHub (`"Changes from GitHub are available to pull"`) dan menu `"More views"` / `"Settings"`, proyek dapat disinkronkan dua arah dengan repositori GitHub atau diunduh sebagai ZIP `[VERIFIED-LIVE] / [VERIFIED-DOCS]`.
2. **Deploy Cloud Run:** Klik **`"Open publish settings"`** (Publish) untuk mengemas aplikasi full-stack dan mendeploy-nya ke **Google Cloud Run** (memerlukan proyek Google Cloud / billing aktif untuk produksi) `[VERIFIED-LIVE] / [VERIFIED-DOCS]`.

### Alur D: App Gallery → Copy App
1. Pilih tab **`"Gallery apps"`** (atau menu `"Gallery"`) dan buka aplikasi showcase `[VERIFIED-LIVE]`.
2. Klik tombol **`"Copy app"`** di header untuk menyalin/remix aplikasi tersebut ke ruang `"My apps"` milik pengguna `[VERIFIED-LIVE] / [VERIFIED-DOCS]`.

---

## 3. State Kosong, Loading, & Error
- **State Loading:** Pratinjau menampilkan `"Loading your app"` dengan tombol `"Select device preview"`, `"Reload the app"`, `"Full screen"`, `"Edit"` dalam kondisi `disabled` sampai build selesai `[VERIFIED-LIVE]`.
- **State Error:** Panel chat menampilkan log build/runtime (mis. `"The app failed to build..."` atau alert runtime `[vite] failed to connect to websocket`) serta checkpoint `"Restore to this version"` `[VERIFIED-LIVE]`.
