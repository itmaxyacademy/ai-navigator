# Claude Chat & Artifacts — Alur & Layout (`claude.ai`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://claude.ai/new`, `https://claude.ai/artifacts`, `https://claude.ai/chat/<id>?artifactId=...`) dan `[VERIFIED-DOCS]` (`https://support.claude.com/en/articles/9487310`)  
> **Catatan Akun & Privasi:** Diamati pada akun paket **Free** (antarmuka Bahasa Indonesia). Data pribadi dan konten chat asli diganti placeholder netral.

---

## 1. Peta Layout Utama (`[VERIFIED-LIVE]`)

### Desktop (`1440x900`)
- **Sidebar Kiri (`aside` `"Bilah sisi"`, lebar `--rail: 288px`, dapat diubah `232px–420px`):**
  - Header: tombol `"Sembunyikan bilah sisi"` (`Control+b`), link `"Claude"`.
  - Navigasi utama: `"Buat baru"` (`Control+Shift+o`), `"Cari"` (`Control+Shift+k`), `"Proyek"` (`/projects`), `"Artefak"` (`/artifacts`), `"Code"` (lencana `"Tingkatkan"` → `/upgrade?feature=code`), `"Plugin"` (`/plugins`).
  - Bagian daftar: `"Disematkan"` (expandable), `"Chat dan tugas"` (expandable + `"Kelompokkan dan urutkan"`).
  - Footer sidebar: tombol akun `"[Pengguna] · Free"`, link `"Dapatkan aplikasi dan ekstensi"` (`/downloads`).
- **Header Area Utama (`main`):**
  - Tombol `"Gunakan mode samaran"`, pil status `"Paket Free"` + link `"Tingkatkan"`.
- **Kanvas Awal (`claude.ai/new`):**
  - Greeting tengah (`anthropic-serif`, `38px`): ikon starburst terakota + `"Selamat [waktu], [Pengguna]"`.
  - Composer (`form`, lebar `656px`, kartu `#303030`, radius `14px`):
    - Input multiline `"Tulis prompt Anda ke Claude"` (`15px`).
    - Bar kontrol bawah: tombol `"Tambahkan file, konektor, dan lainnya"` (`+`), radiogroup `"Mode"` (`"Chat"` | `"Cowork"` dengan deskripsi upgrade paket untuk Cowork), tombol `"Model: Sonnet 5.5 Sedang"` (opsi menu: `Fable 5.2` [Pro/Max/Ultra], `Opus 5.5` [Pro], `Sonnet 5.5`, `Haiku 5.5`, submenu `Upaya`, submenu `Model lainnya`), `"Dikte"`, `"Mikrofon"`, `"Gunakan mode suara"`.

### Mobile (`390x844`)
- Sidebar otomatis terlipat; muncul tombol `"Tampilkan bilah sisi"` (`Control+b`) di pojok kiri atas. Composer memenuhi lebar layar dengan padding horizontal rapi tanpa scroll horizontal. `[VERIFIED-LIVE]`

---

## 2. Alur Inti (`Modul 11 Tab 1 → ClaudeReplica.tsx`)

### Alur A: Minta Claude Membuat Artifact → Panel Artifact di Samping Chat
1. **Prompt Awal (`[VERIFIED-LIVE]`):** Pengguna mengetik permintaan di `"Tulis prompt Anda ke Claude"` (misalnya membuat kode Python/HTML atau dokumen) dan menekan Enter / kirim.
2. **State Loading (`[VERIFIED-LIVE]`):** Pesan pengguna tampil di `feed "Pesan chat"`, diikuti blok respons Claude yang menghasilkan kartu artifact interaktif `"Lihat [Judul Artefak]"` beserta lencana versi (`"Versi N"`).
3. **Buka Panel Artifact (`[VERIFIED-LIVE]`):** Mengklik kartu `"Lihat [Judul Artefak]"` (status `pressed`) membuka **Split View** dengan `region "Panel artifact: [Judul]"` di sisi kanan berdampingan dengan chat.

### Alur B: Kontrol Panel Artifact (Edit / Versi / Salin / Unduh / Publikasikan)
1. **Header Panel Artifact (`[VERIFIED-LIVE]`):**
   - Heading `"Panel artifact"`
   - Tombol `"Ganti versi artefak, vN, Terbaru"` (`haspopup="menu"`) untuk berpindah antar versi (mis. v1 → v2 → Terbaru).
   - Tombol `"Salin"` (menyalin isi artefak ke clipboard) dan `"Opsi salin"` (`haspopup="menu"`, berisi opsi salin/unduh format file) `[VERIFIED-LIVE] / [VERIFIED-DOCS]`.
   - Tombol `"Terbitkan"` (pada paket Free/Pro/Max/Ultra mempublikasikan link publik; pada Team/Enterprise membagikan ke organisasi `[VERIFIED-DOCS]`).
   - Tombol `"Tutup artefak"` untuk menutup panel samping dan kembali ke tampilan chat penuh `[VERIFIED-LIVE]`.
2. **Edit via Chat Iterasi (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`):** Pengguna meminta perubahan di composer chat; Claude menghasilkan versi baru (`Versi N+1`) di panel yang sama tanpa menulis ulang konteks chat dari nol.
3. **Pratinjau & Kode (`[VERIFIED-DOCS]`):** Untuk artifact renderable (HTML/React/SVG/Mermaid/Dokumen), panel mendukung pergantian tampilan pratinjau vs kode sumber serta unduh file.

### Alur C: Tab Artefak di Sidebar (`https://claude.ai/artifacts`)
1. **Akses (`[VERIFIED-LIVE]`):** Klik `"Artefak"` di sidebar navigasi (`url="/artifacts"`).
2. **Kontrol Filter & Tampilan (`[VERIFIED-LIVE]`):**
   - Tab: `"Semua"`, `"Milik Anda"`, `"Dibagikan dengan Anda"`.
   - Tombol `"Cari artefak Anda"`, `"Filter dan urutkan"`, `"Tampilan daftar"` (toggle grid/list), dan `"Buat baru"`.
3. **Kartu Template `"Buat sesuatu yang baru"` (`[VERIFIED-LIVE]`):**
   - `"Dokumen"` — dokumen yang dibaca, dikomentari, dan diedit langsung oleh tim (`?create=pages`).
   - `"Slide"` — kumpulan slide presentasi dengan sistem desain & ekspor PowerPoint (`?create=slides`).
   - `"Desain"` — layar, alur, dan grafis sebagai artboard di satu kanvas (`?create=design`).
4. **Daftar Artefak Tersimpan (`[VERIFIED-LIVE]`):** Menampilkan kartu judul, cuplikan/tipe, tanggal, status visibilitas (`"Pribadi"`), dan tombol `"Opsi lainnya untuk [Judul]"`.

---

## 3. State Kosong, Loading, Error, & Batasan Paket
- **State Kosong:** Pada `claude.ai/new`, menampilkan greeting + composer tanpa feed pesan. Pada tab `"Dibagikan dengan Anda"` bila kosong, menampilkan state kosong tanpa item. `[VERIFIED-LIVE]`
- **State Loading:** Atribut `busy` pada `feed "Pesan chat"` dan indikator status `"polite"` selama generasi/pemuatan pesan. `[VERIFIED-LIVE]`
- **Batasan Paket (`[VERIFIED-LIVE]`):** Pada akun **Free**, model `Fable 5.2` (Pro/Max/Ultra), `Opus 5.5` (Pro), fitur `Cowork`, dan `Code` menampilkan lencana/tautan `"Tingkatkan"` (`Upgrade`).
