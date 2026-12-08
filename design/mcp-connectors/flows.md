# MCP Connectors — Alur & Batasan Lintas Platform

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Target:** Modul 14 Tab 1 → `McpConnectorLab.tsx`

---

## 1. Perbandingan Jalur Resmi (`[VERIFIED-LIVE]` & `[VERIFIED-DOCS]`)

### A. Claude (`https://claude.ai/plugins/yours` / `Customize → Connectors`) `[VERIFIED-LIVE / VERIFIED-DOCS]`
1. **Buka Menu:** Di sidebar klik `"Plugin"` → `"Plugin Anda"`, atau via `"Tambahkan"` → **`"Tambahkan konektor kustom"`** (`Langkah 1 dari 2`) `[VERIFIED-LIVE]`.
2. **Input URL MCP:** Isi field `"URL server"` (remote MCP URL); modal menampilkan peringatan keamanan bahwa Anthropic tidak mengontrol alat pihak ketiga `[VERIFIED-LIVE]`.
3. **OAuth & PKCE:** Klik `"Lanjutkan"`; Claude melakukan discovery metadata OAuth (atau pengaturan opsional Client ID/Secret) lalu mengarahkan ke persetujuan OAuth `[VERIFIED-DOCS]`.
4. **Pilih Tool & Pakai di Chat:** Melalui menu `+` (`"Tambahkan file, konektor, dan lainnya"` → `"Plugin"`) atau pengaturan konektor, pilih tool aktif lalu panggil di chat `[VERIFIED-LIVE]`.
5. **Cabut Akses:** Melalui `"Tindakan lainnya untuk [Konektor]"` → putuskan / hapus konektor (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`).
- **Batasan Paket:** Free dibatasi 1 konektor kustom; Team/Enterprise dikonfigurasi oleh Owner di *Organization settings → Connectors* `[VERIFIED-DOCS]`.

### B. ChatGPT (`https://chatgpt.com` → `Settings → Apps (Developer Mode)`) `[VERIFIED-DOCS]`
- **Batasan Teramati (`[VERIFIED-DOCS]`):** Fitur **Developer Mode** untuk custom MCP server hanya tersedia pada paket **Business** (Admin/Owner), **Enterprise**, dan **Edu** (via RBAC). Tidak tampil pada akun Free/Plus standar.
- **Alur Resmi (`[VERIFIED-DOCS]`):**
  1. Buka `Settings → Apps` dan aktifkan **Developer Mode** (bila diizinkan Admin).
  2. Masukkan URL server MCP (mendukung tool baca dan tulis/modifikasi).
  3. Selesaikan autentikasi OAuth & pilih tool yang diizinkan (pengujian privat sebelum publish ke workspace).
  4. Gunakan di composer via menu `+` (`Tambahkan file dan lainnya` / `@mention` / plugin) dengan dialog konfirmasi saat tool memicu aksi tulis (*write*).
  5. Cabut akses dari halaman `Settings → Apps` / `/settings/plugins-settings`.

### C. Gemini (`https://gemini.google.com` → `Settings → Connected Apps → Custom apps`) `[VERIFIED-DOCS]`
- **Batasan Teramati (`[VERIFIED-LIVE / VERIFIED-DOCS]`):** Pada akun uji Indonesia berbahasa Indonesia, menu *Custom apps* **tidak tampil** di `"Setelan"` (`2026-12-08`). Menurut dokumentasi resmi (`answer/17209137`), fitur ini terbatas untuk pengguna **18+**, berlokasi di **Amerika Serikat**, akun **Google pribadi** (bukan Work/School), bahasa **Inggris**, dan **Keep Activity** aktif.
- **Alur Resmi (`[VERIFIED-DOCS]`):**
  1. Buka `Settings → Connected Apps` (atau di bawah *Personal Intelligence*) → bagian **Custom apps** → **Add a custom app**.
  2. Tempel URL server MCP (Streamable HTTP) dan selesaikan OAuth bila diminta.
  3. Pilih/aktifkan tool, gunakan di prompt Gemini (`@mention` atau menu alat), dan cabut akses di menu Connected Apps.
