# Google Flow — Alur & Layout (`flow.google.com`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://flow.google.com/`, `https://flow.google.com/project/<id>`) dan `[VERIFIED-DOCS]` (`https://support.google.com/flow`, `https://support.google.com/flow/answer/16353334`)  
> **Batasan Akses (`[VERIFIED-DOCS]`):** Memerlukan akun Google + kuota kredit (paket Free mendapat kredit harian terbatas, paket Google AI Plus/Pro/Ultra mendapat alokasi kredit bulanan lebih besar) serta hanya tersedia di wilayah yang didukung.

---

## 1. Peta Layout (`[VERIFIED-LIVE]`)
- **Beranda Proyek (`https://flow.google.com/`):**
  - Header: logo `"Google Flow"`, `"Flow Music"`, `"Flow TV"`, link komunitas, `"Bantuan produk"`, `"Opsi lainnya"`, `"Aplikasi Google"`, `"Akun Google"`.
  - Banner promosi model terbaru (mis. `"Introducing Gemini Omni 1.2 Flash"`, `"Try it now!"`).
  - Toolbar `"Urutkan project"`, grid kartu proyek (`thumbnail`, timestamp, `"Edit judul project"`, `"Hapus project"`), tombol CTA **`"Project baru"`**.
- **Workspace Proyek (`https://flow.google.com/project/<id>`):**
  - Top bar: `"Beranda"`, judul proyek editable, `"Opsi lainnya untuk project"`, `"Telusuri"`, `"Opsi pemfilteran dan pengurutan"`, `"Menu tambahkan media"`, `"Bantuan produk"`, `"Setelan"`, `"Opsi lainnya"`.
  - Sidebar Kiri (`Navigasi project`, lebar `232px`, collapsible via `"Ciutkan"`): `"Semua media"`, `"Gambar"`, `"Video"`, `"Karakter"`, **`"Adegan"`** (*Scenebuilder*), `"Upload"`, `"Koleksi"` (`"Buat koleksi"`), `"Alat"` (`"Buat alat"` — split-screen side-by-side tools), `"Sampah"`.
  - Area Grid Tengah: kartu media hasil generate dengan badge resolusi (`"360p"` / `"1080p"`).
  - Prompt Bar Bawah: input `"Apa yang ingin Anda buat?"`, tombol `"Tambahkan bahan ke kotak perintah"`, `"Pemicu setelan"` (rasio aspek `21:9`, `16:9`, `4:3`, `9:16`, `1:1`, dll. + model/batch), toggle `"Agen Flow"`, tombol **`"Mulai pembuatan"`**.

---

## 2. Alur Inti (`Modul 17 Tab 2 → GoogleFlowReplica.tsx`)

### Alur A: Buat Proyek Baru (`Project baru`)
1. Di beranda `flow.google.com`, klik **`"Project baru"`** (`[VERIFIED-LIVE]`).
2. Masuk ke workspace `/project/<id>` dengan grid kosong, navigasi kiri (`Semua media`, `Gambar`, `Video`, `Karakter`, `Adegan`, `Upload`), dan prompt bar aktif (`[VERIFIED-LIVE]`).

### Alur B: Prompt → Generate (Konsumsi Kredit)
1. Masukkan deskripsi video/gambar pada `"Apa yang ingin Anda buat?"` (opsional: klik `"Tambahkan bahan ke kotak perintah"` untuk referensi karakter/gambar dan `"Pemicu setelan"` untuk rasio aspek/model) `[VERIFIED-LIVE]`.
2. Klik **`"Mulai pembuatan"`** (tombol disabled saat prompt kosong) `[VERIFIED-LIVE]`.
3. Generasi klip memotong **kredit** sesuai model, durasi, dan resolusi; klip hasil muncul di grid media proyek `[VERIFIED-LIVE] / [VERIFIED-DOCS]`.

### Alur C: Scene Builder (`Adegan`) / Edit → Ekspor
1. Pada klip yang lolos seleksi, pilih **`More → Add to Scene`** (atau buka tab **`"Adegan"`** / Scenebuilder) untuk menyusun klip di timeline `[VERIFIED-LIVE] / [VERIFIED-DOCS]`.
2. Atur urutan klip dengan drag/susun ulang, pangkas awal/akhir (*trim*) klip, lalu putar pratinjau rangkaian adegan `[VERIFIED-DOCS]`.
3. Klik **Export / Download** untuk mengunduh video gabungan (MP4) tanpa memotong kredit tambahan (`[VERIFIED-DOCS]`).

---

## 3. State Kosong, Loading, & Error / Kredit Habis
- **State Kosong:** Grid proyek kosong menampilkan placeholder kartu sebelum generasi pertama; tombol `"Mulai pembuatan"` dalam state `disabled` saat textarea kosong. `[VERIFIED-LIVE]`
- **State Loading:** Kartu placeholder menampilkan progress generasi klip sebelum thumbnail + badge resolusi muncul. `[VERIFIED-DOCS]`
- **State Kredit Habis / Batasan Wilayah:** Menampilkan pesan kuota kredit habis atau layanan belum tersedia di wilayah pengguna (`[VERIFIED-DOCS]`).
