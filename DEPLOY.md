# Panduan & Template Dokumentasi Deploy — AI Navigator

Dokumen ini menjadi acuan standar untuk memperbarui aplikasi **AI Navigator** ke server produksi.

---

## 1. Informasi Proyek

- **Repository GitHub:** `https://github.com/itmaxyacademy/ai-navigator`
- **Branch Produksi:** `main`
- **URL Produksi:** `https://ainavigator.maxy.academy/` (path aplikasi `/app/`, sesuai `base: '/app/'` di `vite.config.ts`)
- **Target Direktori Web:** `/var/www/html/app/` (otomatis disalin oleh skrip `npm run build` di `package.json`)
- **Entry Backend (opsional jika aktif):** `dist/server.cjs` (dijalankan via `npm start` / PM2)

---

## 2. Prasyarat Server

- Node.js & npm terpasang
- Git terpasang *(untuk Opsi A)*
- Akses tulis ke `/var/www/html/app/`
- File `.env` sudah dikonfigurasi di folder proyek (acuan: `.env.example`)

---

## 3. Cara Deploy Update

### Opsi A — Via Git Pull (Direkomendasikan)

1. Login ke server via SSH:

   ```bash
   ssh <USERNAME>@<IP_SERVER>
   ```

2. Masuk ke direktori proyek *(jika belum tahu lokasinya, cek dengan `find / -maxdepth 4 -name "ai-navigator" 2>/dev/null`)*:

   ```bash
   cd <PATH_FOLDER_AI_NAVIGATOR>
   ```

3. Tarik pembaruan terbaru dari branch `main`, pasang dependensi, dan build:

   ```bash
   git pull origin main
   npm install
   npm run build
   ```

   > Perintah `npm run build` akan menjalankan `vite build`, mem-bundle `server.ts` ke `dist/server.cjs`, lalu menyalin `dist/*` dan `dist/.htaccess` ke `/var/www/html/app/`.

4. Jika backend Node (`dist/server.cjs`) berjalan memakai PM2/systemd, restart prosesnya:

   ```bash
   pm2 list
   pm2 restart <NAMA_ATAU_ID_PROSES>
   ```

### Opsi B — Via File ZIP (`ai-navigator-source-clean.zip`)

Gunakan cara ini jika server tidak terhubung langsung ke GitHub:

1. Upload `ai-navigator-source-clean.zip` ke server, lalu ekstrak ke folder aplikasi.
2. Pastikan file `.env` tetap tersedia *(salin dari `.env.example` bila instalasi baru)*.
3. Jalankan build:

   ```bash
   npm install
   npm run build
   ```

4. Restart proses backend Node jika digunakan (`pm2 restart <NAMA_ATAU_ID_PROSES>`).

---

## 4. Konfigurasi `.env` (Referensi `.env.example`)

| Variabel | Keterangan |
| :--- | :--- |
| `GEMINI_API_KEY` | API key Gemini untuk fitur endpoint AI di `server.ts` |
| `APP_URL` | URL publik tempat aplikasi di-host |
| `PORT` | *(Opsional)* Port server Node (`server.ts`, default `5173`) |

---

## 5. Checklist Verifikasi Setelah Deploy

- [ ] Buka `https://ainavigator.maxy.academy/` lalu lakukan *hard refresh* (`Ctrl+Shift+R`)
- [ ] Cek tab modul hanya **3 tahap** (`1. Materi` → `2. Praktik/Studi Kasus` → `3. Kuis`) tanpa `Panduan`
- [ ] Cek Modul 1 & Modul 3: kartu klik & kuis checkpoint tampil di `1. Materi`, tombol `Lanjut` terkunci sampai selesai
- [ ] Cek Modul 2: simulasi interaktif **Prediksi Kata** berfungsi (3 mode + `Coba 5 kali` + panel perbandingan)
- [ ] Cek tampilan mobile & desktop tidak ada *overflow* dan tidak ada error di Console browser

---

## 6. Rollback Cepat (Jika Terjadi Masalah)

```bash
cd <PATH_FOLDER_AI_NAVIGATOR>
git log -n 5 --oneline
git checkout <COMMIT_HASH_SEBELUMNYA>
npm install
npm run build
# Restart PM2 jika backend Node aktif
```

---

## 7. Template Catatan Log Deploy

| Tanggal | Commit / Versi | Pelaksana | Ringkasan Perubahan | Status Verifikasi |
| :--- | :--- | :--- | :--- | :--- |
| `YYYY-MM-DD HH:MM` | `ded2b8c` | `<NAMA>` | Revisi 20 modul, hapus Panduan, tambah simulasi Prediksi Kata | `[ ] Lulus / [ ] Rollback` |
