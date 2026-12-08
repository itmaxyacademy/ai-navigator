# Meta Muse — Alur & Layout (`muse.ai`)

> **Tanggal Pengambilan Bukti:** 2026-12-08
> **Sumber:**
> - `[VERIFIED-LIVE]` halaman publik `https://muse.ai/`, `https://muse.ai/access`, `https://muse.ai/blog`, `https://muse.ai/security-and-privacy`.
> - `[VERIFIED-THIRDPARTY]` screenshot pihak ketiga (akun peninjau, bukan akun kita):
>   - memeburn — `https://memeburn.com/meta-muse-web-ui-walkthrough/` (gambar `Meta-Muse-Web-UI-memeburn.jpg`, `Meta-Muse-Web-UI-ideas-memeburn.jpg`)
>   - The Verge — `https://www.theverge.com/tech/993391/meta-muse-ai-hands-on` (gambar `muse-ai-window.png`)
>   - SmartScope — `https://smartscope.blog/en/blog/meta-muse-screen-guide-features-main-chat-feed-2026/` (panduan layar, mengutip Help Center resmi)
> - `[VERIFIED-DOCS]` Help Center resmi (dikutip SmartScope) dan blog resmi `muse.ai/blog`.
>
> **Batasan Akses:** Akun pengguna terkena pembatasan wilayah di `muse.ai/access`. Layar dalam-aplikasi diambil dari screenshot pihak ketiga (tag `[VERIFIED-THIRDPARTY]`); label bisa berbeda per wilayah/versi. Hanya Meta Muse — jangan dicampur dengan produk Muse video/media.

---

## 1. Layout Web (desktop) — `[VERIFIED-THIRDPARTY]` (memeburn)
- **Rail ikon kiri (vertikal):** Chat (gelembung), Search (kaca pembesar), Library (dokumen), Ideas (bohlam), Goals (centang kotak), Apps/Connectors (ikon bentuk-bentuk), menu `≡` di bawah.
- **Kolom percakapan:** kotak `Search` + `···`, item **`Main chat`**, grup **`Side chats`** dengan tombol `+`, daftar side chat.
- **Area chat tengah:** timestamp di atas, gelembung agen abu gelap (kiri), gelembung pengguna **hijau lime** (kanan), pill hijau `"N messages ⌄"` untuk loncat ke bawah, composer pill bawah: `+`, placeholder **`Message`**, ikon mikrofon.
- **Panel Assistant kanan:** avatar karakter bulat + tombol edit (pensil), nama asisten (contoh peninjau: `Minty`), status **`● Connected`** (titik hijau); 4 tab ikon (daftar aktivitas, perisai/approval, jam/upcoming, sidik jari/Soul & Memory); bagian **`Today`** berisi kartu aktivitas bercentang (judul tugas, deskripsi hasil, durasi `0:55`).
- **Tema:** latar hampir hitam, kartu abu gelap, aksen hijau lime untuk elemen pengguna & status.

## 2. Layout Mobile — `[VERIFIED-THIRDPARTY]` (The Verge)
- Tema terang: tombol menu bulat `≡` kiri atas, avatar karakter di tengah atas dengan kartu nama **`Muse`** + status **`Connecting…`** (ikon petir).
- Composer pill: `+`, `Message`, mikrofon.
- **Bottom nav 6 ikon:** Chat, Library, Ideas, Goals, Apps, Menu `≡`.

---

## 3. Alur Inti

### Alur A: Main Chat & Side chats
1. Aplikasi membuka tab **Chat** pertama kali. `[VERIFIED-DOCS]`
2. Agen menyapa & menjelaskan cara kerja (persetujuan sebelum aksi, komputer sendiri dengan browser). `[VERIFIED-THIRDPARTY]`
3. Buat topik terpisah lewat **`Side chats` → `+`**. `[VERIFIED-DOCS]` / `[VERIFIED-THIRDPARTY]`

### Alur B: Panel Assistant (klik avatar)
1. Klik avatar → panel "Muse is working" dengan 5 ikon (web: 4 tab terlihat). `[VERIFIED-THIRDPARTY]`
2. Tab aktivitas menampilkan **`Today`** + kartu tugas selesai (judul, hasil, durasi). `[VERIFIED-THIRDPARTY]`
3. Ikon sidik jari → kartu **`Soul`** (`SOUL.md`, kepribadian) dan **`Memory`** (`MEMORY.md`, memori jangka panjang, bisa diedit/“forget this”). `[VERIFIED-THIRDPARTY]`
4. Reminder dicek lewat **`Upcoming`** dari ikon Assistant. `[VERIFIED-DOCS]`

### Alur C: Feed, Ideas, Goals, Library
- **Feed:** kolom instruksi `"Create a feed about my interests..."`, tombol tuning kanan atas, item dengan **Thumbs Up / Thumbs Down / Discussion**. `[VERIFIED-THIRDPARTY]`
- **Ideas:** judul **`Ideas`** + subjudul *"I'm always thinking about new and different ways to help you. I'll surface my favorite ideas here."*; daftar kartu ide (ikon 3D, judul tebal, deskripsi abu, menu `···` saat hover) dikelompokkan per kategori (mis. **`Health & Fitness`**). `[VERIFIED-THIRDPARTY]`
- **Goals:** bagian **`Tracking`** + **`Create a Goal`** dengan 7 kategori: Health, Relationships, Finance, Career, Interests, Productivity, Other (tombol `+`). `[VERIFIED-THIRDPARTY]`
- **Library:** dua tab **`Artifacts`** dan **`Media`**; state kosong *"Nothing created yet"* / *"Documents, dashboards, and other creations will appear here."* `[VERIFIED-DOCS]`

### Alur D: Approval & Secure VM
1. Agen bekerja di Secure VM (komputer Linux pribadi dengan browser). `[VERIFIED-DOCS]`
2. Sebelum aksi penting (email, pembelian, kalender) muncul permintaan persetujuan; riwayat aksi selesai/terjadwal bisa ditinjau. `[VERIFIED-DOCS]`

### Alur E: Settings
- Atas: pemakaian kuota mingguan paket gratis, tanggal reset, saldo *Additional Tokens*.
- Item: Connectors, Wallet, Secure Credential Storage, Permissions, Messaging Channels, Devices, Notifications, Appearance, App Lock, Set as Default Assistant, Add to Home Screen, Redeem Referral Code, Data Controls (Import Memories), Report a Problem, Help & Support. `[VERIFIED-THIRDPARTY]`

---

## 4. State
- **Kosong:** Library "Nothing created yet"; Feed awal butuh waktu dibuat di akun baru. `[VERIFIED-DOCS]` / `[VERIFIED-THIRDPARTY]`
- **Loading:** status avatar `Connecting…`. `[VERIFIED-THIRDPARTY]`
- **Terhubung:** `● Connected`. `[VERIFIED-THIRDPARTY]`
- **Batasan wilayah:** `muse.ai/access` menolak akun dari wilayah yang tidak didukung (dialami saat uji 2026-12-08). `[VERIFIED-LIVE]`

## 5. Privasi replika
Nama/isi percakapan peninjau (mis. nama pengguna, nama asisten) TIDAK disalin; replika memakai data contoh buatan sendiri dan avatar placeholder netral (bukan karakter asli).
