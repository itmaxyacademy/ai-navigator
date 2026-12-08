# ChatGPT — Alur & Layout (`chatgpt.com`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://chatgpt.com/`) dan `[VERIFIED-DOCS]` (`https://help.openai.com/en/articles/9930697`, `10169521`, `12584461`)  
> **Catatan Akun:** Diamati pada akun paket **Free** (antarmuka Bahasa Indonesia). Fitur **Developer Mode / Apps MCP** terbatas pada **Business, Enterprise, dan Edu** (`[VERIFIED-DOCS]`).

---

## 1. Peta Layout (`[VERIFIED-LIVE]`)
- **Sidebar Kiri (`complementary`, lebar `340px`):**
  - Header: ikon/label `"ChatGPT"`, tombol `"Cari"`, `"Sembunyikan sidebar"`.
  - Menu utama: `"Obrolan baru"`, `"Gambar"` (`/images`), `"Pustaka"`, `"Plugin"`, `"Lainnya"`.
  - Bagian `"Terbaru"` (sortable): daftar obrolan dengan tombol `"Sematkan obrolan"` dan `"Tindakan obrolan"` (`•••`).
  - Bagian `"Proyek"` (sortable): `"Opsi sidebar proyek"`, tombol `"Tambahkan proyek baru"`, daftar proyek.
  - Footer: `"Buka menu profil"`, `"Klaim penawaran"`.
- **Area Utama (`main`):**
  - Header: `"Penawaran gratis"`, `"Obrolan sementara"`.
  - Sapaan: `"Apa yang bisa saya bantu, [Pengguna]?"`.
  - Composer (`form`, kartu `#1b1b1b`, radius `26px`): tombol **`"Tambahkan file dan lainnya"`** (`+`), textbox `"Tanya ChatGPT"`, toggle **`"Berpikir"`**, `"Dikte"`, `"Mulai Suara"`.
  - Chip saran cepat di bawah composer: `"Buat gambar atau stiker"`, **`"Tulis atau edit"`**, `"Cari di web"`.

---

## 2. Alur Inti (`Modul 10 → ChatGPTReplica.tsx`)

### Alur A: Buka Canvas via Menu `+` / Tools atau `"use canvas"` / `"Tulis atau edit"`
1. Klik **`"Tambahkan file dan lainnya"`** (`+`) untuk melihat menu alat (`[VERIFIED-LIVE]`):
   - `"Tambahkan foto & file"`, `"Tambahkan dari pustaka"`, `"Buat gambar"`, `"Pencarian web"`, **`"Kerja di proyek"`**, `"Riset mendalam"`, `"Sketsa"`, `"Pikirkan"`, OpenAI Platform / plugin, atau ketik `"use canvas"` / klik chip **`"Tulis atau edit"`**.
2. ChatGPT membuka panel **Canvas** berdampingan dengan chat untuk menulis atau coding (`[VERIFIED-DOCS]`).

### Alur B: Shortcut Menulis & Coding di Canvas (`[VERIFIED-DOCS]`)
1. **Shortcut Menulis (Writing):**
   - **Suggest edits:** tinjauan & komentar inline.
   - **Adjust length:** perpendek atau perpanjang teks (slider/step).
   - **Reading level:** ubah kompleksitas bahasa dari tingkat dasar (*Kindergarten*) hingga pascasarjana (*Graduate school*).
   - **Add final polish** & **Add emojis**.
2. **Shortcut Coding:**
   - **Review code**, **Fix bugs**, **Add logs**, **Add comments**, **Port to a language** (JavaScript, TypeScript, Python, Java, C++, PHP).
3. Pengguna juga dapat menyorot bagian teks/kode tertentu di Canvas untuk meminta edit terarah, serta berpindah antar versi Canvas.

### Alur C: Buat Project, Tambah File & Instruksi, Pindahkan Chat ke Project (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`)
1. **Buat Project:** Klik `"Tambahkan proyek baru"` di sidebar `"Proyek"` atau pilih `"Kerja di proyek"` dari menu `+` (`[VERIFIED-LIVE]`).
2. **Tambah File & Instruksi:** Di dalam workspace Project, unggah file referensi (PDF, dokumen, spreadsheet, gambar — batas file bergantung paket) dan atur **Project instructions** agar seluruh obrolan di dalamnya mengikuti konteks & aturan proyek (`[VERIFIED-DOCS]`).
3. **Pindahkan Chat ke Project:** Dari menu tindakan obrolan (`•••` / `"Tindakan obrolan"`) atau drag-and-drop ke sidebar proyek, pilih **Move to project** (atau **Remove from project**). Catatan: obrolan yang dibuat dengan custom GPT tidak dapat dipindahkan ke Project standar (`[VERIFIED-DOCS]`).

---

## 3. State Kosong, Loading, Error, & Batasan
- **State Kosong:** Daftar Proyek menampilkan `"Tidak ada Proyek"`; area utama menampilkan sapaan dan 3 chip saran yang dapat ditutup (`"Tutup saran"`). `[VERIFIED-LIVE]`
- **State Loading / Error:** Indikator thinking/streaming pada tombol `"Berpikir"` serta pesan batasan unggah file atau akses Developer Mode pada paket non-Business/Enterprise/Edu (`[VERIFIED-DOCS]`).
