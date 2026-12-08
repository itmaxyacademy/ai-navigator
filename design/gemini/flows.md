# Google Gemini — Alur & Layout (`gemini.google.com`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://gemini.google.com/app`) dan `[VERIFIED-DOCS]` (`https://support.google.com/gemini/answer/16047321`, `https://blog.google/products/gemini/gemini-collaboration-features/`)  
> **Catatan Akses:** Diamati pada akun Google AI Pro (antarmuka Bahasa Indonesia). Menu **Custom apps** di Setelan tidak tampil di akun Indonesia ini (terbatas AS, 18+, Bahasa Inggris `[VERIFIED-DOCS]`).

---

## 1. Peta Layout (`[VERIFIED-LIVE]`)
- **Sidebar Kiri (`region "Navigasi Samping"`, bg `#1e1f20`):**
  - Header: `"Telusuri percakapan"`, `"Tutup sidebar"`.
  - Menu utama: `"Percakapan baru"`.
  - Menu tambahan: `"Koleksi"`, `"Gambar"`, `"Dijadwalkan"`, `"Pelajar"`, `"Selengkapnya"`.
  - Bagian `"Notebook"`: `"Notebook baru"`, daftar notebook, `"Semua notebook"`.
  - Bagian `"Percakapan terbaru"` (`Filter`) + footer akun & `"Setelan"`.
- **Header & Kanvas Utama (`main`):**
  - Logo link `"Gemini"`, `"Download aplikasi"`, `"Aktifkan percakapan sementara"`.
  - Heading `"Sebaiknya kita mulai dari mana?"`.
  - Composer: tombol `"Upload & alat"` (`+`), textbox `"Masukkan perintah untuk Gemini"`, pemilih mode/model (`"Buka pemilih mode, saat ini [Model]"` / `^⇧M`), `"Dikte (^⇧D)"`, toggle `"Obrolan"` | `"Tugas"`.

---

## 2. Alur Inti (`Modul 9 → GeminiReplica.tsx`)

### Alur A: Add Files → Canvas (`Upload & alat` → `Alat lainnya` → `Canvas`)
1. Klik tombol `"Upload & alat"` di kiri bawah composer (`[VERIFIED-LIVE]`).
2. Menu menampilkan (`[VERIFIED-LIVE]`):
   - `"Upload file. File dokumen, data, kode"`
   - `"Tambahkan dari Drive. Spreadsheet, Dokumen, Slide"`
   - `"Upload lainnya"` (submenu)
   - Checkbox `"Telusuri Google"`, `"Buat gambar"` (`Visualisasikan dan edit`)
   - Submenu `"Alat lainnya"` → berisi: `"Buat video"`, `"Buat musik"`, **`"Canvas"`** (`Buat kode, tulis, atau buat slide`), `"Deep Research"`, `"Pembelajaran terpandu"`, switch `"Kecerdasan Personal"`.
3. Pilih file/Drive dan aktifkan `"Canvas"`, lalu kirim prompt untuk membuka panel **Canvas** berdampingan dengan chat (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`).

### Alur B: Edit Dokumen di Panel Canvas & Pilih Teks Lalu Minta Gemini Mengedit
1. **Panel Canvas (`[VERIFIED-DOCS]`):** Menampilkan editor dokumen/kode di kanan dan thread chat di kiri. Pengguna dapat mengetik/mengedit isi dokumen langsung di panel Canvas.
2. **Select & Ask (`[VERIFIED-DOCS]`):** Pengguna menyorot paragraf atau blok kode tertentu di Canvas lalu menulis instruksi edit spesifik (mis. ubah nada, panjang, atau perbaiki bagian terpilih) tanpa menulis ulang seluruh dokumen.

### Alur C: Export to Docs / Slides & Pratinjau Kode Web App
1. **Export (`[VERIFIED-DOCS]`):**
   - Untuk dokumen teks: menu **Share & export → Export to Docs** mengirim draf langsung ke Google Docs.
   - Untuk presentasi/slide: menu **Share & export → Export to Slides** (atau PDF).
   - Untuk blok Python: opsi ekspor ke Google Colab.
2. **Pratinjau Kode Web App (`[VERIFIED-DOCS]`):** Untuk artefak HTML/CSS/React single-page, Canvas menyediakan toggle tab **Code** dan **Preview** interaktif secara langsung.

### Alur D: Add Gemini Features (`[VERIFIED-DOCS]`)
1. Saat melakukan prototyping aplikasi web/game di Canvas (pengguna 18+ pada wilayah didukung), di pojok kanan bawah panel Canvas tersedia tombol **`Add Gemini features`**.
2. Mengklik tombol ini menyuntikkan kapabilitas Gemini API (seperti generasi teks/gambar atau ringkasan cerdas) ke kode aplikasi secara otomatis dan mencatat perubahannya di chat.

---

## 3. State Kosong, Loading, Error, & Batasan
- **State Kosong:** Menampilkan sapaan `"Sebaiknya kita mulai dari mana?"` dan composer terpusat. `[VERIFIED-LIVE]`
- **State Loading / Error:** Indikator streaming pada respons & fallback pesan bila ekspor Drive/Docs atau fitur 18+ dibatasi wilayah. `[VERIFIED-DOCS]`
- **Menu Setelan Teramati (`[VERIFIED-LIVE]`):** `Batas penggunaan`, `Kelola langganan`, `Upgrade ke Google AI Ultra`, `Kecerdasan Personal`, `Gem`, `Tema`, `Setelan Tugas`, `Browser`, `Watermark media`, `Pintasan keyboard Ctrl+/`, `Impor memori ke Gemini`, `Link publik Anda`, `Histori Gemini`.
