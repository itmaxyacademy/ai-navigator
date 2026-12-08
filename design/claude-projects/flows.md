# Claude Projects — Alur & Layout (`claude.ai/projects`)

> **Tanggal Pengambilan Bukti:** 2026-12-08  
> **Sumber:** `[VERIFIED-LIVE]` (`https://claude.ai/projects`, `https://claude.ai/project/<id>`) dan `[VERIFIED-DOCS]` (`https://support.claude.com/en/articles/9519177`, `https://support.claude.com/en/articles/9517075`)  
> **Catatan Versi Projects:** Pada akun uji (paket **Free**, `2026-12-08`), antarmuka yang tampil adalah **Claude Projects versi standar** (composer + daftar chat `"Terbaru"` + panel `"Pengetahuan proyek"` berisi `Instruksi`, `Memori`, `Konteks`). **Versi baru Projects (beta)** dengan *parallel cloud threads* belum muncul di akun ini dan dicatat berdasarkan `[VERIFIED-DOCS]`.

---

## 1. Peta Layout (`[VERIFIED-LIVE]`)
1. **Halaman Daftar Proyek (`https://claude.ai/projects`):**
   - Sidebar kiri sama dengan `claude.ai/new` (`Proyek` aktif).
   - Area utama (`main`):
     - Heading `"Proyek"` (`h1`)
     - Toolbar kontrol: tombol `"Cari proyek"`, `"Urutkan proyek"` (`haspopup="menu"`), tombol primer `"Proyek baru"`.
     - Daftar kartu proyek: judul proyek, tanggal pembaruan, tombol `"Opsi lainnya untuk [Proyek]"`, dan tombol toggle semat (`"Sematkan proyek, [Proyek]"`).
2. **Halaman Workspace Proyek (`https://claude.ai/project/<id>`):**
   - Header: breadcrumb link `"Proyek"` → judul proyek `h1` (`anthropic-serif`, `24px`) + tombol `"Ganti nama [Proyek]"` + `"Lepas sematan proyek"` / sematkan + `"Opsi lainnya"`.
   - Kolom kiri/utama: Composer proyek (`"Tulis prompt Anda ke Claude"`, tombol `+`, `Mode: Chat | Cowork`, pemilih model `Sonnet 5.5 Sedang`, `Dikte`, `Mikrofon`, `Gunakan mode suara`) di atas daftar riwayat chat proyek (`heading "Terbaru"`).
   - Panel kanan/sisi `region "Pengetahuan proyek"`:
     - **Instruksi:** heading `"Instruksi"`, tombol `"Edit instruksi"`, teks helper `"Tambahkan instruksi untuk menyesuaikan respons Claude"`.
     - **Memori:** heading `"Memori"`, status visibilitas (`"Hanya Anda"`), tombol `"Lihat memori"`, deskripsi `"Lihat dan kelola apa yang diingat Claude dari chat Anda."`.
     - **Konteks (Project Knowledge):** heading `"Konteks"`, tombol `"Tambahkan file"` (`haspopup="menu"`), deskripsi `"Tambahkan PDF, dokumen, atau teks lainnya sebagai referensi dalam proyek ini."`.

---

## 2. Alur Inti (`Modul 11 Tab 2 → ClaudeFeaturesReplica.tsx`)

### Alur A: Buat Proyek Baru (`New Project`)
1. Di `/projects`, klik tombol `"Proyek baru"` (`[VERIFIED-LIVE]`).
2. Terbuka modal dialog `"Buat proyek"` berisi (`[VERIFIED-LIVE]`):
   - Field 1: `"Apa yang sedang Anda kerjakan?"` (input nama proyek)
   - Field 2: `"Apa yang ingin Anda capai?"` (textarea deskripsi/tujuan proyek)
   - Aksi: `"Batalkan"` dan `"Buat proyek"`.
3. Setelah konfirmasi `"Buat proyek"`, pengguna masuk ke halaman workspace proyek baru `/project/<id>`. *(Catatan paket: pengguna Free dibatasi maksimal 5 proyek `[VERIFIED-DOCS]`.)*

### Alur B: Atur Project Knowledge (`Konteks`) & Project Instructions (`Instruksi`)
1. **Edit Instructions (`[VERIFIED-LIVE]`):** Klik `"Edit instruksi"` di `region "Pengetahuan proyek"`, tulis peran/aturan format/nada Claude untuk semua chat dalam proyek tersebut, lalu simpan.
2. **Add Project Knowledge (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`):** Klik `"Tambahkan file"` di bagian `"Konteks"` untuk mengunggah PDF, dokumen, teks, atau menempelkan snippet. Pada paket berbayar, ketika ukuran konteks mendekati batas jendela konteks, Claude otomatis mengaktifkan **RAG mode** (`[VERIFIED-DOCS]`).
3. **Kelola Memori Proyek (`[VERIFIED-LIVE]`):** Lihat status `"Hanya Anda"` dan klik `"Lihat memori"` untuk meninjau ringkasan memori proyek.

### Alur C: Chat di Dalam Proyek
1. Ketik prompt pada composer di halaman `/project/<id>` dan kirim (`[VERIFIED-LIVE]`).
2. Chat baru tersebut otomatis mewarisi **Instruksi** + **Konteks (Knowledge)** proyek, dan muncul di daftar `"Terbaru"` di dalam proyek (`[VERIFIED-LIVE] / [VERIFIED-DOCS]`).

### Alur D: Berbagi Proyek (Team / Enterprise) & Projects (Beta)
1. **Berbagi Proyek (`[VERIFIED-DOCS]` — tidak tersedia di akun Free):**
   - Pada paket **Team** dan **Enterprise**, pengguna dapat mengatur visibilitas proyek (*Private* vs *Organization-wide* bila diizinkan admin) dan mengundang anggota melalui email sehingga proyek muncul di tab *"Shared with me"*.
2. **Versi Baru Projects (Beta) (`[VERIFIED-DOCS]` — belum aktif di akun uji `2026-12-08`):**
   - Pada versi beta yang digulirkan bertahap oleh Anthropic, workspace proyek bekerja sebagai satu percakapan terpadu yang dapat memecah tugas menjadi **parallel background threads** di cloud dengan akses otomatis ke instruksi, file, repositori, dan memori proyek.

---

## 3. State Kosong, Loading, & Error
- **State Kosong:** Proyek baru menampilkan `"Tambahkan instruksi untuk menyesuaikan respons Claude"`, `"Tambahkan PDF, dokumen, atau teks lainnya sebagai referensi dalam proyek ini."`, dan daftar `"Terbaru"` kosong. `[VERIFIED-LIVE]`
- **State Loading:** Saat membuka halaman proyek, panel `Pengetahuan proyek` menampilkan elemen `busy` berlabel `"Memuat"` sebelum blok Instruksi/Memori/Konteks muncul. `[VERIFIED-LIVE]`
- **State Error / Batasan:** Akun Free dibatasi jumlah proyek (maks. 5 proyek `[VERIFIED-DOCS]`) dan opsi `Cowork` / sharing organisasi memerlukan upgrade paket.
