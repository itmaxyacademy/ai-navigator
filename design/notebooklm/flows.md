# Gemini Notebook (NotebookLM) — Alur & Layout (`notebook.google.com`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://notebook.google.com/?pli=1`, `https://notebook.google.com/notebook/<id>`) dan `[VERIFIED-DOCS]` (`https://support.google.com/notebooklm/answer/16206563`, `16212820`, `16454555`)

---

## 1. Peta Layout (`[VERIFIED-LIVE]`)
- **Beranda (`https://notebook.google.com/`):**
  - Header: link logo `"Gemini Notebook"`, lencana `"PRO"`, tab `"Semua"`, `"Notebook saya"`, `"Temukan"`, `"Dibagikan kepada saya"`, `"Koleksi"`, tombol `"Telusuri notebook"`, toggle `"Tampilan petak"` / `"Tampilan daftar"`, `"Setelan"`.
  - Section `"Notebook unggulan"` dan `"Notebook terbaru"` dengan tombol `"+ Notebook baru"`.
- **Workspace Notebook 3 Kolom (`https://notebook.google.com/notebook/<id>`):**
  - Header: `"Halaman Beranda Gemini Notebook"`, judul notebook, tombol `"Buat notebook"`, `"Salin notebook"` (untuk notebook publik), `"Konfigurasi notebook"`, `"Setelan"`.
  - **Kolom 1 — `"Sumber"`** (collapsible via `"Ciutkan panel sumber"`): tombol `"Urutkan sumber"`, checkbox `"Pilih semua sumber"`, daftar sumber dengan checkbox per sumber (`Pilih [Sumber]`).
  - **Kolom 2 — Chat & Ringkasan:** ringkasan sumber, chip pertanyaan saran, pesan tanya-jawab dengan tombol sitasi bernomor (`[N: Nama Sumber]`, `haspopup="dialog"`), aksi `"Simpan ke catatan"`, `"Salin respons model ke papan klip"`, rating bagus/buruk, input `"Kotak kueri"` + penghitung `"N sumber"` aktif + `"Kirim"`.
  - **Kolom 3 — `"Studio"`** (collapsible via `"Ciutkan panel studio"`): 8 kartu generator Studio + daftar output tersimpan.

---

## 2. Alur Inti (`Modul 12 → GeminiNotebookReplica.tsx`)

### Alur A: Buat Notebook → Tambah Sumber (3 Kolom Sources / Chat / Studio)
1. Dari beranda, klik `"Notebook baru"` (`[VERIFIED-LIVE]`).
2. Di kolom `"Sumber"`, tambahkan sumber (PDF, teks/Markdown, Google Docs/Slides, URL web/YouTube, atau Discover sources `[VERIFIED-DOCS]`).
3. Centang/hapus centang checkbox per sumber atau `"Pilih semua sumber"`; penghitung `"N sumber"` di kotak kueri Chat otomatis diperbarui (`[VERIFIED-LIVE]`).

### Alur B: Tanya dengan Sitasi Grounded
1. Ketik pertanyaan di `"Kotak kueri"` (atau klik salah satu prompt saran) dan klik `"Kirim"` (`[VERIFIED-LIVE]`).
2. Jawaban tampil lengkap dengan tombol sitasi inline (`"N: [Judul Sumber]"`). Mengklik chip sitasi membuka detail kutipan sumber asli (`haspopup="dialog"`) (`[VERIFIED-LIVE]`).
3. Pengguna dapat mengklik `"Simpan ke catatan"` untuk menyimpan jawaban ke daftar catatan (`[VERIFIED-LIVE]`).

### Alur C: Panel Studio (Audio Overview, Video Overview, Mind Map, Slide Deck, dll.)
Tombol Studio terverifikasi live (`[VERIFIED-LIVE]`):
1. **`"Ringkasan Audio"`** (*Buat podcast AI berdasarkan sumber Anda*) — menghasilkan diskusi 2-host bergaya podcast dengan dukungan bahasa termasuk Bahasa Indonesia (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`).
2. **`"Ringkasan Video"`** (*Buat video penjelasan, yang disajikan kepada Anda oleh AI*) — menghasilkan video bernarasi + slide visual (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`).
3. **`"Peta Pikiran"`** (*Buat peta pikiran AI berdasarkan sumber Anda*) — diagram cabang interaktif (zoom, expand/collapse, klik node untuk tanya di Chat) (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`).
4. **`"Slide Presentasi"`** (*Buat slide presentasi AI berdasarkan sumber Anda*) — menghasilkan draf slide deck terstruktur (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`).
5. Kartu lain yang tampil di Studio: **`"Laporan"`**, **`"Kartu tanya jawab"`**, **`"Kuis"`**, **`"Infografis"`** (`[VERIFIED-LIVE]`).

---

## 3. State Kosong, Loading, Error, & Batasan
- **State Kosong:** `"Output studio akan disimpan di sini. Setelah menambahkan sumber, klik untuk menambahkan Ringkasan Audio, Panduan Belajar, Peta Pikiran, dan banyak lagi."` `[VERIFIED-LIVE]`
- **State Error:** Teramati pesan live `"Pembuatan kuis gagal. Coba buat yang baru."` saat generator Studio gagal. `[VERIFIED-LIVE]`
- **Notebook Publik (Read-Only):** Menyembunyikan panel grid pembuat Studio dan menampilkan `"Salin notebook"` di header. `[VERIFIED-LIVE]`
