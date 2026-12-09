import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, CheckCircle2, Compass, ChevronDown, ChevronLeft, ChevronRight, Info, ListChecks, Navigation, X } from 'lucide-react';
import { useContentLocale } from '../../i18n/contentRegistry';

interface MissionStep {
  action: string;
  result: string;
  exampleOutput: string;
  explanation: string;
  targetMatchers: string[];
}

interface ModuleGuide {
  title: string;
  steps: MissionStep[];
  freeRoamTips: string[];
}

const MODULE_GUIDES: Record<number, ModuleGuide> = {
  9: {
    title: 'Google Gemini (`gemini.google.com`)',
    steps: [
      {
        action: 'Klik "+ Upload & alat" di kotak perintah -> pilih "Canvas" (atau klik chip "Add Files -> Canvas Dokumen").',
        result: 'Layar terbelah: panel chat di kiri dan editor dokumen/kode Canvas di kanan.',
        exampleOutput: 'Panel kanan menampilkan draf Proposal Q3 terstruktur yang bisa langsung disunting per bagian.',
        explanation: 'Canvas dipakai untuk menulis dokumen panjang atau aplikasi web interaktif tanpa harus scroll chat berulang.',
        targetMatchers: ['Upload & alat', 'Add Files', 'Canvas Dokumen'],
      },
      {
        action: 'Di dalam panel Canvas, sorot/pilih bagian teks lalu jalankan aksi edit atau klik "Export".',
        result: 'Gemini merevisi hanya paragraf terpilih atau menyiapkan ekspor ke Google Docs/Slides.',
        exampleOutput: 'Status: "Diekspor ke Google Docs (simulasi)" dengan format heading tetap rapi.',
        explanation: 'Mempercepat alur kerja ke ekosistem Google Workspace tanpa copy-paste manual.',
        targetMatchers: ['Sorot paragraf pertama', 'Share & export', 'Canvas Web App Preview'],
      },
      {
        action: 'Coba mode kode: klik chip "Canvas Web App Preview" lalu klik "Add Gemini features".',
        result: 'Tab pratinjau aplikasi web interaktif muncul bersama opsi integrasi fitur AI Gemini.',
        exampleOutput: 'Pratinjau kalkulator/UI berjalan langsung di panel kanan.',
        explanation: 'Cocok untuk membuat prototipe aplikasi web cepat langsung dari prompt.',
        targetMatchers: ['Add Gemini features', 'Web App', 'Canvas Web App Preview'],
      },
    ],
    freeRoamTips: [
      'Klik pemilih model ("Hydrogen Tinggi") dan toggle "Obrolan | Tugas" di kotak perintah.',
      'Jelajahi sidebar: "Percakapan baru", "Koleksi", "Gambar", "Dijadwalkan", "Pelajar", "Notebook baru", "Setelan".',
      'Uji tombol "Desktop (1440)" <-> "Mobile (390)" dan "Aktifkan percakapan sementara".',
    ],
  },
  10: {
    title: 'ChatGPT (`chatgpt.com`)',
    steps: [
      {
        action: 'Klik chip "Tulis atau edit (Canvas)" atau "Coding di Canvas" untuk membuka editor split-screen.',
        result: 'Membuka editor Canvas di sebelah kanan lengkap dengan shortcut menulis/coding di pojok kanan bawah.',
        exampleOutput: 'Shortcut "Suggest edits", "Adjust length", dan "Reading level" langsung memoles draf email/artikel.',
        explanation: 'Memudahkan revisi terarah tanpa menulis ulang seluruh prompt dari awal.',
        targetMatchers: ['Suggest edits', 'Tulis atau edit (Canvas)', 'Coding di Canvas'],
      },
      {
        action: 'Klik tombol "+" ("Tambahkan proyek baru") atau buka "Operasional Kampanye Q4" di sidebar Proyek.',
        result: 'Chat berjalan dengan instruksi dan file konteks khusus proyek tersebut.',
        exampleOutput: 'Jawaban mengacu pada file proyek, bukan pengetahuan umum saja.',
        explanation: 'Projects memisahkan konteks per klien atau pekerjaan agar tidak bercampur.',
        targetMatchers: ['Tambah file', 'Tambahkan proyek baru', 'Operasional Kampanye Q4'],
      },
      {
        action: 'Klik salah satu obrolan di "Terbaru" atau tombol "..." untuk mencoba "Pindahkan ke Proyek".',
        result: 'Riwayat chat masuk ke folder Proyek (sedangkan obrolan Custom GPT tetap terpisah sesuai aturan ChatGPT).',
        exampleOutput: 'Notifikasi status pemindahan chat ke proyek tampil rapi di atas.',
        explanation: 'Menjaga riwayat riset tetap terorganisir setelah sesi obrolan selesai.',
        targetMatchers: ['Pindahkan ke Proyek', 'Tindakan obrolan Draf Email', 'Draf Email Peluncuran Produk'],
      },
    ],
    freeRoamTips: [
      'Coba seluruh menu sidebar: "Obrolan baru", "Gambar", "Pustaka", "Plugin", "Proyek", dan "Terbaru".',
      'Klik "Obrolan sementara" di kanan atas untuk menguji sesi tanpa menyimpan riwayat.',
      'Uji menu "+" ("Tambahkan file dan lainnya"), toggle "Berpikir", "Dikte", dan "Mulai Suara".',
    ],
  },
  11: {
    title: 'Claude (`claude.ai`): Chat, Artifacts & Projects',
    steps: [
      {
        action: 'Di tab "Claude Chat & Artifacts", klik chip "Buatkan kalkulator HPP UMKM interaktif".',
        result: 'Panel Artifact muncul di sebelah kanan menampilkan kode/pratinjau interaktif.',
        exampleOutput: 'Artifact v1 muncul lengkap dengan tombol ganti versi (v1/v2), Salin, Unduh, dan Publikasikan.',
        explanation: 'Artifact memisahkan hasil karya (kode, diagram, dokumen) dari alur diskusi chat.',
        targetMatchers: ['Publikasikan', 'Buatkan kalkulator HPP UMKM', 'Simulasi Kalkulator HPP', 'Claude Chat & Artifacts'],
      },
      {
        action: 'Klik menu "Artefak" di bilah sisi kiri untuk membuka galeri artefak tersimpan.',
        result: 'Menampilkan daftar artefak yang pernah dibuat beserta pratinjaunya.',
        exampleOutput: 'Anda bisa membuka kembali artefak lama tanpa mencari di scroll chat.',
        explanation: 'Mempermudah penggunaan ulang komponen atau dokumen kerja.',
        targetMatchers: ['Artefak', 'Buat baru', 'Claude Chat & Artifacts'],
      },
      {
        action: 'Pindah ke tab "Projects & Workflow Studio" -> uji "Buat proyek", "Instruksi", dan "Konteks".',
        result: 'Memisahkan Knowledge, Instruksi sistem, dan Memori per proyek.',
        exampleOutput: 'Prompt di dalam proyek langsung mengikuti format tabel dari Instruksi proyek.',
        explanation: 'Wajib untuk SOP tim agar gaya dan referensi jawaban selalu konsisten.',
        targetMatchers: ['Edit instruksi', 'Projects & Workflow Studio', 'Tambahkan file'],
      },
    ],
    freeRoamTips: [
      'Uji pemilih model ("Sonnet 5.5 Sedang"), toggle "Chat | Cowork", dan tombol "Gunakan mode samaran".',
      'Coba seluruh menu bilah sisi: "Buat baru", "Cari", "Proyek", "Artefak", "Code", dan "Plugin".',
      'Di tab Projects, klik "Info Projects (Beta)" untuk melihat perbedaan paket Free vs Team/Enterprise.',
    ],
  },
  12: {
    title: 'Gemini Notebook / NotebookLM (`notebook.google.com`)',
    steps: [
      {
        action: 'Di kolom kiri "Sumber", klik "+ Tambah sumber" atau centang/hapus centang sumber.',
        result: 'Hanya sumber yang dicentang yang dipakai sebagai dasar jawaban (grounded AI).',
        exampleOutput: 'Dengan 2 sumber tercentang, chat menampilkan jawaban + angka sitasi [1], [2] yang bisa diklik.',
        explanation: 'Mengurangi halusinasi karena AI dipaksa menjawab hanya dari dokumen Anda.',
        targetMatchers: ['Tambah sumber', 'Pilih semua sumber'],
      },
      {
        action: 'Klik salah satu pertanyaan cepat di kolom tengah "Chat" lalu klik angka sitasi pada jawabannya.',
        result: 'Dialog kutipan sumber terbuka menampilkan paragraf asli tempat jawaban diambil.',
        exampleOutput: 'Kutipan halaman/pasal dokumen asli muncul untuk verifikasi instan.',
        explanation: 'Memungkinkan audit kebenaran jawaban dalam hitungan detik.',
        targetMatchers: ['Apa kewajiban persetujuan data', 'Berapa batas waktu SLA'],
      },
      {
        action: 'Di kolom kanan "Studio", klik "Ringkasan Audio", "Peta Pikiran", atau "Slide Presentasi".',
        result: 'Menghasilkan ringkasan podcast 2-host, peta cabang topik, atau dek slide dari sumber terpilih.',
        exampleOutput: 'Pemutar Audio Overview / Mind Map interaktif muncul di panel Studio.',
        explanation: 'Mengubah dokumen tebal menjadi format belajar visual/audio secara otomatis.',
        targetMatchers: ['Ringkasan Audio', 'Peta Pikiran', 'Slide Presentasi'],
      },
    ],
    freeRoamTips: [
      'Coba semua 8 kartu Studio: Ringkasan Audio, Slide Presentasi, Ringkasan Video, Peta Pikiran, Laporan, Kartu tanya jawab, Kuis, Infografis.',
      'Hapus semua centang sumber untuk melihat state kosong/peringatan tanpa sumber.',
      'Klik "+ Buat notebook" di kanan atas untuk simulasi notebook baru.',
    ],
  },
  13: {
    title: 'Google AI Studio (`aistudio.google.com/apps`)',
    steps: [
      {
        action: 'Klik chip "Add Gemini intelligence" lalu klik "Build app".',
        result: 'Masuk ke Build Workspace dengan panel chat iterasi di kiri dan Preview/Code di kanan.',
        exampleOutput: 'Tab "Preview" menampilkan prototipe UI berjalan; tab "Code" menampilkan struktur file.',
        explanation: 'Build Mode mengubah spesifikasi/PRD menjadi aplikasi web fungsional dengan cepat.',
        targetMatchers: ['Add Gemini intelligence', 'Build app', 'New app'],
      },
      {
        action: 'Klik tombol "Edit" (Annotation mode) atau tab "Code" di workspace Build.',
        result: 'Perubahan diterapkan terarah ke bagian UI yang ditandai di panel chat.',
        exampleOutput: 'Iterasi UI memperbarui komponen tanpa merusak bagian lain.',
        explanation: 'Lebih presisi daripada menjelaskan posisi elemen lewat teks panjang.',
        targetMatchers: ['Edit (Annotate)', 'Code', 'Build workspace'],
      },
      {
        action: 'Buka tab "Gallery" untuk mencoba "Copy app" atau klik "Open publish settings" untuk Cloud Run.',
        result: 'Menampilkan alur duplikasi aplikasi contoh atau pengaturan ekspor ZIP / GitHub / Cloud Run.',
        exampleOutput: 'Ringkasan status deploy Cloud Run & URL pratinjau muncul.',
        explanation: 'Menjembatani prototipe AI Studio menuju deployment produksi.',
        targetMatchers: ['Copy app', 'Open publish settings', 'Gallery'],
      },
    ],
    freeRoamTips: [
      'Berpindah antar tab "New app", "Build workspace", dan "Gallery" di kanan atas.',
      'Toggle radio "Preview" vs "Code" dan jelajahi file kode di panel kanan.',
      'Coba tombol "Use Google Search data" dan "Add database and auth" pada halaman awal.',
    ],
  },
  14: {
    title: 'MCP Connectors: Claude, ChatGPT, Gemini',
    steps: [
      {
        action: 'Ikuti panduan klik dari layar awal (Claude: klik "Plugin" -> "Konektor" / ChatGPT: "Buka menu profil" -> "Pengaturan").',
        result: 'Membuka panel manajemen server MCP / konektor kustom.',
        exampleOutput: 'Daftar konektor aktif dan form URL server MCP (HTTPS) siap diisi.',
        explanation: 'Menunjukkan letak menu asli di tiap platform agar tidak bingung saat praktik langsung.',
        targetMatchers: ['Plugin Klik', 'Buka menu profil', 'Setelan', 'Langsung ke fitur'],
      },
      {
        action: 'Pilih batas izin "Read-Only", masukkan URL HTTPS, klik "Tambah Server" lalu setujui OAuth.',
        result: 'Konektor tersambung dengan tool tulis ("write") terkunci demi prinsip least privilege.',
        exampleOutput: 'Log: "Autentikasi OAuth disetujui. Tool baca aktif; tool tulis terkunci."',
        explanation: 'Mencegah agen menghapus/mengirim data sensitif tanpa izin.',
        targetMatchers: ['Read-Only', 'Tambah Server', 'Langsung ke fitur'],
      },
      {
        action: 'Klik "Pakai di Chat" untuk menjalankan prompt "@connector" dan mengamati hasil tool MCP.',
        result: 'Menampilkan hasil pemanggilan tool MCP di kartu "Contoh Output Pemanggilan Tool MCP".',
        exampleOutput: 'Tool `drive_read_doc` mengembalikan ringkasan tiket tanpa izin kirim eksternal.',
        explanation: 'Membuktikan cara kerja pemanggilan data real-time lewat MCP.',
        targetMatchers: ['Pakai di Chat', 'Cabut Akses', 'Langsung ke fitur'],
      },
    ],
    freeRoamTips: [
      'Coba ganti tab ke "ChatGPT Apps" dan "Gemini Custom Apps" untuk membandingkan batasan paket/wilayah.',
      'Di layar awal, klik menu sidebar lain ("Buat baru", "Proyek", "Gambar", "Setelan") untuk melihat fungsinya.',
      'Uji tombol "Cabut Akses" untuk memutus koneksi OAuth dengan aman.',
    ],
  },
  15: {
    title: 'Agent Skills (`SKILL.md` · `agentskills.io`)',
    steps: [
      {
        action: 'Ikuti panduan klik dari layar awal ("Plugin" -> "Skills" atau "Buka Codex/Gemini CLI") menuju editor SKILL.md.',
        result: 'Menampilkan lokasi folder resmi platform (`.claude/skills/`, `~/.codex/skills/`, `~/.gemini/skills/`).',
        exampleOutput: 'Pratinjau YAML frontmatter `name` + `description` + body SOP diperbarui real-time.',
        explanation: 'Standar terbuka `agentskills.io` memungkinkan satu format `SKILL.md` dipakai lintas agen.',
        targetMatchers: ['Plugin Klik', 'Buka Codex', 'Buka Gemini CLI', 'Skills', 'Langsung ke fitur'],
      },
      {
        action: 'Klik "Jalankan Uji Trigger" untuk menguji Prompt Positif vs Prompt Negatif.',
        result: 'Menampilkan Progressive Disclosure 3-Tahap serta blok "Contoh Output Nyata".',
        exampleOutput: 'Prompt positif memuat Tier 2 (tabel audit); prompt negatif tetap Metadata Only (hemat token).',
        explanation: 'Menjaga context window tetap hemat karena SOP penuh hanya dimuat saat relevan.',
        targetMatchers: ['Jalankan Uji Trigger', 'Salin SKILL.md', 'Langsung ke fitur'],
      },
      {
        action: 'Ubah deskripsi atau toggle checkbox Tier 3 lalu jalankan uji lagi untuk melihat perbedaannya.',
        result: 'Menunjukkan perubahan kondisi Tier 2 & Tier 3 serta risiko False Trigger bila tanpa pengecualian.',
        exampleOutput: 'Peringatan False Trigger muncul sebagai panduan perbaikan `description`.',
        explanation: 'Melatih penulisan `description` yang presisi agar agen tidak salah memicu skill.',
        targetMatchers: ['Jalankan Uji Trigger', 'Langsung ke fitur', 'Target platform Skill'],
      },
    ],
    freeRoamTips: [
      'Uji validasi `name` slug (ketik spasi atau huruf besar untuk melihat normalisasi slug otomatis).',
      'Klik menu sidebar pada layar awal untuk menjelajahi menu selain Plugin/Skills.',
      'Klik "Salin SKILL.md" untuk menyalin format file siap pakai.',
    ],
  },
  16: {
    title: 'Plugin Marketplaces: Claude, ChatGPT, Gemini CLI',
    steps: [
      {
        action: 'Dari layar awal, klik menu yang ditunjuk ("Plugin" di Claude/ChatGPT atau "Setelan" di Gemini) menuju katalog.',
        result: 'Membuka katalog asli platform (`claude.ai/plugins`, `chatgpt.com/plugins`, atau terminal Gemini CLI).',
        exampleOutput: 'Katalog tampil dengan filter `Semua | Konektor | Skills` (Claude) atau `Plugin | Skills` (ChatGPT).',
        explanation: 'Plugin membundel Skills + MCP + Hooks/UI agar tim tidak perlu memasang satu per satu.',
        targetMatchers: ['Plugin Klik', 'Setelan', 'Tambahkan', 'Langsung ke fitur'],
      },
      {
        action: 'Pilih plugin aman lalu klik "1. Audit Izin" -> "2. Tambahkan / Instal" (atau "2. Pasang Plugin") -> "Uji".',
        result: 'Scope diperiksa dulu sebelum instalasi; setelah terpasang, perintah slash dapat dijalankan.',
        exampleOutput: 'Kartu "Contoh Fungsi & Output" menampilkan hasil `/audit-kontrak` secara penuh.',
        explanation: 'Audit izin sebelum instalasi mencegah kebocoran token atau aksi destruktif.',
        targetMatchers: ['1. Audit Izin', '2. Tambahkan / Instal', '2. Pasang Plugin', 'Uji (', 'Langsung ke fitur'],
      },
      {
        action: 'Pilih plugin berisiko ("Inbox Auto-Reply (Berisiko)") dan lihat hasil audit keamanannya.',
        result: 'Tombol instal otomatis diblokir karena meminta scope berisiko tinggi.',
        exampleOutput: 'Status: "Diblokir (Risiko Tinggi)" dengan alasan keamanan per scope.',
        explanation: 'Menunjukkan cara menolak plugin komunitas yang melanggar prinsip least privilege.',
        targetMatchers: ['Inbox Auto-Reply (Berisiko)', 'Unrestricted Shell Runner', '2. Pasang Plugin', 'Langsung ke fitur'],
      },
    ],
    freeRoamTips: [
      'Di Claude `/plugins`, klik tombol "Tambahkan" dan seluruh menu sidebar ("Buat baru", "Cari", "Proyek", "Artefak").',
      'Di ChatGPT `/plugins`, klik tab "Skills" untuk melihat pesan resmi pada akun Gratis (`"Skills tidak tersedia untuk akun ini"`).',
      'Coba tab "Gemini CLI Extensions" untuk melihat padanan plugin di ekosistem Gemini.',
    ],
  },
  17: {
    title: 'Lanskap AI: 7 Ekosistem, Google Flow & Meta Muse',
    steps: [
      {
        action: 'Di tab "Navigator Model & Platform", selesaikan 3 kasus pemetaan 7 ekosistem.',
        result: 'Umpan balik langsung menjelaskan kelebihan, privasi, dan batasan biaya tiap ekosistem.',
        exampleOutput: 'Skor kasus "Tuntas 3/3" terbuka setelah memilih platform paling optimal.',
        explanation: 'Membantu memilih kombinasi platform tepat untuk kebutuhan pribadi maupun tim.',
        targetMatchers: ['Duck.ai', 'Kasus 1', 'Navigator Model & Platform'],
      },
      {
        action: 'Pindah ke tab "Pratinjau Studio Google Flow" -> isi prompt -> "Mulai pembuatan" -> "Adegan" -> "Ekspor MP4".',
        result: 'Pembuatan klip memotong kredit; klip bisa disusun ulang/trim di "Adegan" dan diekspor tanpa kredit tambahan.',
        exampleOutput: 'Notifikasi: "Ekspor MP4 gabungan siap diunduh (0 kredit dipotong saat ekspor)."',
        explanation: 'Memahami alur kerja generasi klip, manajemen kredit, dan perakitan Scenebuilder.',
        targetMatchers: ['Mulai pembuatan', 'Apa yang ingin Anda buat', 'Adegan', 'Ekspor MP4', 'Pratinjau Studio Google Flow'],
      },
      {
        action: 'Pindah ke tab "Pratinjau Agen Meta Muse" -> uji Chat / Feed / Ideas / Goals / Persetujuan.',
        result: 'Agen berhenti di tab Persetujuan (Human-in-the-Loop) sebelum menjalankan aksi sensitif di Secure VM.',
        exampleOutput: 'Setelah Anda klik "Setujui", tugas tercatat selesai pada daftar "Today".',
        explanation: 'Memahami konsep agen otonom pribadi dengan persetujuan manusia dan memori `SOUL.md`/`MEMORY.md`.',
        targetMatchers: ['Persetujuan', 'Ideas', 'Goals', 'Pratinjau Agen Meta Muse'],
      },
    ],
    freeRoamTips: [
      'Di Google Flow: coba semua item sidebar, "Beranda Proyek", "Flow Music", "Flow TV", "Urutkan project", dan "Pemicu setelan".',
      'Di Meta Muse: jelajahi semua 6 tab kiri, tombol tambah lampiran "+", dan 4 tab panel Assistant kanan.',
      'Uji toggle "1440px" <-> "390px" pada Flow dan Muse untuk melihat responsivitas mobile.',
    ],
  },
};

const MODULE_GUIDES_EN: Record<number, ModuleGuide> = {
  9: {
    title: 'Google Gemini (`gemini.google.com`)',
    steps: [
      {
        action: 'Click "+ Upload & tools" in the prompt box -> select "Canvas" (or click the "Add Files -> Canvas Document" chip).',
        result: 'Split-screen view: chat panel on the left and Canvas document/code editor on the right.',
        exampleOutput: 'The right panel displays a structured Q3 Proposal draft ready to edit section by section.',
        explanation: 'Canvas is used to write long documents or interactive web apps without scrolling up and down through chat.',
        targetMatchers: ['Upload & tools', 'Add Files', 'Canvas Document', 'Upload & alat', 'Canvas Dokumen'],
      },
      {
        action: 'Inside the Canvas panel, highlight/select a text section then run an edit action or click "Export".',
        result: 'Gemini revises only the selected paragraph or prepares an export to Google Docs/Slides.',
        exampleOutput: 'Status: "Exported to Google Docs (simulation)" with heading formatting preserved cleanly.',
        explanation: 'Speeds up workflows into the Google Workspace ecosystem without manual copy-pasting.',
        targetMatchers: ['Highlight first paragraph', 'Share & export', 'Canvas Web App Preview', 'Sorot paragraf pertama'],
      },
      {
        action: 'Try code mode: click the "Canvas Web App Preview" chip then click "Add Gemini features".',
        result: 'An interactive web app preview tab appears along with options to integrate Gemini AI features.',
        exampleOutput: 'A calculator/UI preview runs directly in the right-hand panel.',
        explanation: 'Ideal for rapidly prototyping interactive web apps straight from a prompt.',
        targetMatchers: ['Add Gemini features', 'Web App', 'Canvas Web App Preview'],
      },
    ],
    freeRoamTips: [
      'Click the model selector ("Hydrogen High") and toggle "Chat | Tasks" in the prompt box.',
      'Explore the sidebar: "New chat", "Collections", "Images", "Scheduled", "Students", "New notebook", "Settings".',
      'Test the "Desktop (1440)" <-> "Mobile (390)" buttons and "Enable temporary chat".',
    ],
  },
  10: {
    title: 'ChatGPT (`chatgpt.com`)',
    steps: [
      {
        action: 'Click the "Write or edit (Canvas)" or "Code in Canvas" chip to open the split-screen editor.',
        result: 'Opens the Canvas editor on the right complete with writing/coding shortcuts in the bottom-right corner.',
        exampleOutput: '"Suggest edits", "Adjust length", and "Reading level" shortcuts polish the email/article draft right away.',
        explanation: 'Enables targeted revisions without rewriting the entire prompt from scratch.',
        targetMatchers: ['Suggest edits', 'Write or edit (Canvas)', 'Code in Canvas', 'Tulis atau edit (Canvas)', 'Coding di Canvas'],
      },
      {
        action: 'Click the "+" ("Add new project") button or open "Q4 Campaign Operations" in the Projects sidebar.',
        result: 'Chat runs with custom instructions and context files dedicated to that project.',
        exampleOutput: 'Responses reference project files rather than relying on general knowledge alone.',
        explanation: 'Projects isolate context per client or workstream so topics never mix.',
        targetMatchers: ['Add files', 'Add new project', 'Q4 Campaign Operations', 'Tambah file', 'Tambahkan proyek baru', 'Operasional Kampanye Q4'],
      },
      {
        action: 'Click a chat under "Recent" or the "..." button to try "Move to Project".',
        result: 'The chat history moves into the Project folder (while Custom GPT chats remain separate per ChatGPT rules).',
        exampleOutput: 'A status notification confirming the chat move to the project appears cleanly at the top.',
        explanation: 'Keeps research history organized after a chat session wraps up.',
        targetMatchers: ['Move to Project', 'Product Launch Email Draft', 'Pindahkan ke Proyek', 'Tindakan obrolan Draf Email', 'Draf Email Peluncuran Produk'],
      },
    ],
    freeRoamTips: [
      'Try every sidebar menu item: "New chat", "Images", "Library", "Plugins", "Projects", and "Recent".',
      'Click "Temporary chat" in the top right to test a session without saving history.',
      'Test the "+" ("Add files and more") menu, "Think" toggle, "Dictate", and "Start Voice".',
    ],
  },
  11: {
    title: 'Claude (`claude.ai`): Chat, Artifacts & Projects',
    steps: [
      {
        action: 'In the "Claude Chat & Artifacts" tab, click the "Create an interactive SME COGS calculator" chip.',
        result: 'The Artifact panel appears on the right displaying interactive code/preview.',
        exampleOutput: 'Artifact v1 appears with version switcher buttons (v1/v2), Copy, Download, and Publish.',
        explanation: 'Artifacts separate deliverables (code, diagrams, documents) from the chat discussion thread.',
        targetMatchers: ['Publish', 'Create an interactive SME COGS calculator', 'SME COGS Calculator', 'Claude Chat & Artifacts', 'Publikasikan', 'Buatkan kalkulator HPP UMKM', 'Simulasi Kalkulator HPP'],
      },
      {
        action: 'Click the "Artifacts" menu in the left sidebar to open the saved artifacts gallery.',
        result: 'Displays the list of previously created artifacts along with their previews.',
        exampleOutput: 'You can reopen past artifacts without scrolling back through old chat threads.',
        explanation: 'Makes it easy to reuse working components or documents.',
        targetMatchers: ['Artifacts', 'New chat', 'Claude Chat & Artifacts', 'Artefak', 'Buat baru'],
      },
      {
        action: 'Switch to the "Projects & Workflow Studio" tab -> test "Create project", "Instructions", and "Context".',
        result: 'Separates Knowledge, System Instructions, and Memory per project.',
        exampleOutput: 'Prompts inside the project automatically follow the table format from Project Instructions.',
        explanation: 'Essential for team SOPs so tone and reference answers stay consistent.',
        targetMatchers: ['Edit instructions', 'Projects & Workflow Studio', 'Add files', 'Edit instruksi', 'Tambahkan file'],
      },
    ],
    freeRoamTips: [
      'Test the model selector ("Sonnet 5.5 Medium"), "Chat | Cowork" toggle, and "Use incognito mode" button.',
      'Try all sidebar items: "New chat", "Search", "Projects", "Artifacts", "Code", and "Plugins".',
      'In the Projects tab, click "Projects Info (Beta)" to compare Free vs Team/Enterprise plans.',
    ],
  },
  12: {
    title: 'Gemini Notebook / NotebookLM (`notebook.google.com`)',
    steps: [
      {
        action: 'In the left "Sources" column, click "+ Add sources" or check/uncheck sources.',
        result: 'Only checked sources are used as the basis for answers (grounded AI).',
        exampleOutput: 'With 2 sources checked, the chat displays an answer + clickable citation numbers [1], [2].',
        explanation: 'Reduces hallucinations because the AI is constrained to answer strictly from your documents.',
        targetMatchers: ['Add sources', 'Select all sources', 'Tambah sumber', 'Pilih semua sumber'],
      },
      {
        action: 'Click a quick question in the center "Chat" column, then click a citation number in the answer.',
        result: 'The source quote dialog opens showing the exact original paragraph where the answer came from.',
        exampleOutput: 'Original document page/clause quotes appear for instant verification.',
        explanation: 'Lets you audit answer accuracy in seconds.',
        targetMatchers: ['data consent obligations', 'SLA time limit', 'Apa kewajiban persetujuan data', 'Berapa batas waktu SLA'],
      },
      {
        action: 'In the right "Studio" column, click "Audio Overview", "Mind Map", or "Slide Deck".',
        result: 'Generates a 2-host podcast summary, topic branch map, or slide deck from selected sources.',
        exampleOutput: 'An interactive Audio Overview player / Mind Map appears in the Studio panel.',
        explanation: 'Automatically transforms dense documents into visual/audio learning formats.',
        targetMatchers: ['Audio Overview', 'Mind Map', 'Slide Deck', 'Ringkasan Audio', 'Peta Pikiran', 'Slide Presentasi'],
      },
    ],
    freeRoamTips: [
      'Try all 8 Studio cards: Audio Overview, Slide Deck, Video Overview, Mind Map, Reports, Flashcards, Quiz, Infographic.',
      'Uncheck all sources to see the empty/warning state with no active sources.',
      'Click "+ Create notebook" in the top right to simulate creating a new notebook.',
    ],
  },
  13: {
    title: 'Google AI Studio (`aistudio.google.com/apps`)',
    steps: [
      {
        action: 'Click the "Add Gemini intelligence" chip then click "Build app".',
        result: 'Enters the Build Workspace with an iteration chat panel on the left and Preview/Code on the right.',
        exampleOutput: 'The "Preview" tab displays the running UI prototype; the "Code" tab shows the file structure.',
        explanation: 'Build Mode quickly turns specs/PRDs into functional web applications.',
        targetMatchers: ['Add Gemini intelligence', 'Build app', 'New app'],
      },
      {
        action: 'Click the "Edit" (Annotation mode) button or the "Code" tab in the Build workspace.',
        result: 'Changes are applied specifically to the UI section marked in the chat panel.',
        exampleOutput: 'UI iterations update the target component without breaking other sections.',
        explanation: 'More precise than describing element positions through long text prompts.',
        targetMatchers: ['Edit (Annotate)', 'Code', 'Build workspace'],
      },
      {
        action: 'Open the "Gallery" tab to try "Copy app" or click "Open publish settings" for Cloud Run.',
        result: 'Shows the sample app duplication flow or ZIP / GitHub / Cloud Run export settings.',
        exampleOutput: 'Cloud Run deploy status summary & preview URL appear.',
        explanation: 'Bridges AI Studio prototypes toward production deployment.',
        targetMatchers: ['Copy app', 'Open publish settings', 'Gallery'],
      },
    ],
    freeRoamTips: [
      'Switch between the "New app", "Build workspace", and "Gallery" tabs in the top right.',
      'Toggle the "Preview" vs "Code" radio and browse the code files in the right panel.',
      'Try the "Use Google Search data" and "Add database and auth" buttons on the start page.',
    ],
  },
  14: {
    title: 'MCP Connectors: Claude, ChatGPT, Gemini',
    steps: [
      {
        action: 'Follow the click guide from the home screen (Claude: click "Plugins" -> "Connectors" / ChatGPT: "Open profile menu" -> "Settings").',
        result: 'Opens the MCP server / custom connector management panel.',
        exampleOutput: 'The active connectors list and HTTPS MCP server URL form are ready to fill in.',
        explanation: 'Shows the real menu locations in each platform so you never get lost in live practice.',
        targetMatchers: ['Plugins', 'Connectors', 'Open profile menu', 'Settings', 'Skip to feature', 'Plugin Klik', 'Buka menu profil', 'Setelan', 'Langsung ke fitur'],
      },
      {
        action: 'Choose the "Read-Only" permission limit, enter an HTTPS URL, click "Add Server", then approve OAuth.',
        result: 'The connector links with write tools locked under the least privilege principle.',
        exampleOutput: 'Log: "OAuth authentication approved. Read tools active; write tools locked."',
        explanation: 'Prevents agents from deleting or sending sensitive data without permission.',
        targetMatchers: ['Read-Only', 'Add Server', 'Skip to feature', 'Tambah Server', 'Langsung ke fitur'],
      },
      {
        action: 'Click "Use in Chat" to run an "@connector" prompt and inspect the MCP tool result.',
        result: 'Displays the MCP tool call result in the "Example MCP Tool Call Output" card.',
        exampleOutput: 'Tool `drive_read_doc` returns a ticket summary without external send permissions.',
        explanation: 'Demonstrates how real-time data retrieval works via MCP.',
        targetMatchers: ['Use in Chat', 'Revoke Access', 'Skip to feature', 'Pakai di Chat', 'Cabut Akses', 'Langsung ke fitur'],
      },
    ],
    freeRoamTips: [
      'Switch tabs to "ChatGPT Apps" and "Gemini Custom Apps" to compare plan/region limitations.',
      'On the home screen, click other sidebar items ("New chat", "Projects", "Images", "Settings") to see what they do.',
      'Test the "Revoke Access" button to safely disconnect OAuth.',
    ],
  },
  15: {
    title: 'Agent Skills (`SKILL.md` · `agentskills.io`)',
    steps: [
      {
        action: 'Follow the click guide from the home screen ("Plugins" -> "Skills" or "Open Codex/Gemini CLI") to reach the SKILL.md editor.',
        result: 'Displays official platform folder locations (`.claude/skills/`, `~/.codex/skills/`, `~/.gemini/skills/`).',
        exampleOutput: 'YAML frontmatter `name` + `description` + SOP body preview updates in real time.',
        explanation: 'The open `agentskills.io` standard lets one `SKILL.md` format work across agents.',
        targetMatchers: ['Plugins', 'Open Codex', 'Open Gemini CLI', 'Skills', 'Skip to feature', 'Plugin Klik', 'Buka Codex', 'Buka Gemini CLI', 'Langsung ke fitur'],
      },
      {
        action: 'Click "Run Trigger Test" to test Positive Prompt vs Negative Prompt.',
        result: 'Displays 3-Stage Progressive Disclosure and the "Real Output Example" block.',
        exampleOutput: 'Positive prompt loads Tier 2 (audit table); negative prompt stays Metadata Only (saves tokens).',
        explanation: 'Keeps the context window lean because full SOPs are only loaded when relevant.',
        targetMatchers: ['Run Trigger Test', 'Copy SKILL.md', 'Skip to feature', 'Jalankan Uji Trigger', 'Salin SKILL.md', 'Langsung ke fitur'],
      },
      {
        action: 'Edit the description or toggle the Tier 3 checkbox, then run the test again to see the difference.',
        result: 'Shows changes in Tier 2 & Tier 3 states plus False Trigger risks when exclusions are missing.',
        exampleOutput: 'A False Trigger warning appears as guidance to refine `description`.',
        explanation: 'Trains writing precise `description` fields so agents do not misfire skills.',
        targetMatchers: ['Run Trigger Test', 'Skip to feature', 'Skill target platform', 'Jalankan Uji Trigger', 'Langsung ke fitur', 'Target platform Skill'],
      },
    ],
    freeRoamTips: [
      'Test `name` slug validation (type spaces or uppercase letters to see automatic slug normalization).',
      'Click sidebar items on the home screen to explore menus beyond Plugins/Skills.',
      'Click "Copy SKILL.md" to copy the ready-to-use file format.',
    ],
  },
  16: {
    title: 'Plugin Marketplaces: Claude, ChatGPT, Gemini CLI',
    steps: [
      {
        action: 'From the home screen, click the highlighted menu ("Plugins" in Claude/ChatGPT or "Settings" in Gemini) to enter the catalog.',
        result: 'Opens the native platform catalog (`claude.ai/plugins`, `chatgpt.com/plugins`, or Gemini CLI terminal).',
        exampleOutput: 'Catalog displays with `All | Connectors | Skills` filter (Claude) or `Plugins | Skills` (ChatGPT).',
        explanation: 'Plugins bundle Skills + MCP + Hooks/UI so teams do not have to install pieces one by one.',
        targetMatchers: ['Plugins', 'Settings', 'Add', 'Skip to feature', 'Plugin Klik', 'Setelan', 'Tambahkan', 'Langsung ke fitur'],
      },
      {
        action: 'Select a safe plugin then click "1. Audit Permissions" -> "2. Add / Install" (or "2. Install Plugin") -> "Test".',
        result: 'Scopes are inspected before installation; once installed, slash commands can be executed.',
        exampleOutput: 'The "Example Function & Output" card displays the full `/audit-kontrak` output.',
        explanation: 'Auditing permissions before installation prevents token leaks or destructive actions.',
        targetMatchers: ['1. Audit Permissions', '2. Add / Install', 'Test (', 'Skip to feature', '1. Audit Izin', '2. Tambahkan / Instal', '2. Pasang Plugin', 'Uji (', 'Langsung ke fitur'],
      },
      {
        action: 'Select a risky plugin ("Inbox Auto-Reply (Risky)") and inspect its security audit result.',
        result: 'The install button is automatically blocked because it requests high-risk scopes.',
        exampleOutput: 'Status: "Blocked (High Risk)" with per-scope security reasoning.',
        explanation: 'Shows how to reject community plugins that violate the least privilege principle.',
        targetMatchers: ['Inbox Auto-Reply (Risky)', 'Unrestricted Shell Runner', 'Inbox Auto-Reply (Berisiko)', '2. Pasang Plugin', 'Skip to feature', 'Langsung ke fitur'],
      },
    ],
    freeRoamTips: [
      'In Claude `/plugins`, click the "Add" button and all sidebar menus ("New chat", "Search", "Projects", "Artifacts").',
      'In ChatGPT `/plugins`, click the "Skills" tab to see the official message on Free accounts (`"Skills are not available for this account"`).',
      'Try the "Gemini CLI Extensions" tab to see the plugin equivalent in the Gemini ecosystem.',
    ],
  },
  17: {
    title: 'AI Landscape: 7 Ecosystems, Google Flow & Meta Muse',
    steps: [
      {
        action: 'In the "Model & Platform Navigator" tab, complete all 3 mapping cases across the 7 ecosystems.',
        result: 'Instant feedback explains the strengths, privacy trade-offs, and cost limits of each ecosystem.',
        exampleOutput: 'The "Completed 3/3" score unlocks after choosing the most optimal platform.',
        explanation: 'Helps choose the right platform mix for personal and team workflows.',
        targetMatchers: ['Duck.ai', 'Case 1', 'Model & Platform Navigator', 'Kasus 1', 'Navigator Model & Platform'],
      },
      {
        action: 'Switch to the "Google Flow Studio Preview" tab -> enter prompt -> "Start creating" -> "Scenes" -> "Export MP4".',
        result: 'Clip generation deducts credits; clips can be reordered/trimmed in "Scenes" and exported at zero extra credits.',
        exampleOutput: 'Notification: "Combined MP4 export ready to download (0 credits deducted on export)."',
        explanation: 'Explains the clip generation workflow, credit management, and Scenebuilder assembly.',
        targetMatchers: ['Start creating', 'What would you like to create', 'Scenes', 'Export MP4', 'Google Flow Studio Preview', 'Mulai pembuatan', 'Apa yang ingin Anda buat', 'Adegan', 'Ekspor MP4', 'Pratinjau Studio Google Flow'],
      },
      {
        action: 'Switch to the "Meta Muse Agent Preview" tab -> test Chat / Feed / Ideas / Goals / Approvals.',
        result: 'The agent pauses on the Approvals tab (Human-in-the-Loop) before executing sensitive actions in Secure VM.',
        exampleOutput: 'Once you click "Approve", the task is marked complete on the "Today" list.',
        explanation: 'Demonstrates an autonomous personal agent with human approval and `SOUL.md`/`MEMORY.md` memory.',
        targetMatchers: ['Approvals', 'Ideas', 'Goals', 'Meta Muse Agent Preview', 'Persetujuan', 'Pratinjau Agen Meta Muse'],
      },
    ],
    freeRoamTips: [
      'In Google Flow: try all sidebar items, "Project Home", "Flow Music", "Flow TV", "Sort projects", and "Settings trigger".',
      'In Meta Muse: explore all 6 left tabs, the "+" attachment button, and 4 right Assistant tabs.',
      'Test the "1440px" <-> "390px" toggle in Flow and Muse to inspect mobile responsiveness.',
    ],
  },
};

interface ReplicaGuidePanelProps {
  moduleId: number;
  conceptsCount?: number;
  conceptsLabel?: string;
  checkpointLabel?: string;
  isCheckpointDone?: boolean;
  onJumpConcepts?: () => void;
  onJumpCheckpoint?: () => void;
}

export const ReplicaGuidePanel: React.FC<ReplicaGuidePanelProps> = ({
  moduleId,
  conceptsCount,
  conceptsLabel,
  checkpointLabel,
  isCheckpointDone,
  onJumpConcepts,
  onJumpCheckpoint,
}) => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const resolvedConceptsLabel = conceptsLabel ?? (en ? 'Concepts' : 'Konsep');
  const resolvedCheckpointLabel = checkpointLabel ?? 'Checkpoint';
  const guide = (en ? MODULE_GUIDES_EN : MODULE_GUIDES)[moduleId];
  const [mode, setMode] = useState<'guided' | 'freeroam'>('guided');
  const [stepIdx, setStepIdx] = useState(0);
  const [arrowActive, setArrowActive] = useState(false);
  const [arrowPos, setArrowPos] = useState<{ top: number; left: number; label: string } | null>(null);
  const [arrowStatus, setArrowStatus] = useState<string | null>(null);
  const highlightedElRef = useRef<HTMLElement | null>(null);

  const clearSpotlight = useCallback(() => {
    if (highlightedElRef.current) {
      highlightedElRef.current.classList.remove('mission-target-ring');
      highlightedElRef.current = null;
    }
    setArrowPos(null);
  }, []);

  const locateAndPoint = useCallback(
    (step: MissionStep, shouldScroll: boolean) => {
      clearSpotlight();
      setArrowStatus(null);
      const container = document.querySelector('[data-simulator-stage="true"]') || document.querySelector('.brand-simulator');
      if (!container) return;

      const candidates = Array.from(
        container.querySelectorAll<HTMLElement>('button, select, input, textarea, [role="tab"], [role="radio"]')
      ).filter((el) => {
        if (el.closest('.replica-guide-panel')) return false;
        if ((el as HTMLButtonElement).disabled) return false;
        const rect = el.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0 && getComputedStyle(el).visibility !== 'hidden';
      });

      let found: HTMLElement | null = null;
      for (const matcher of step.targetMatchers) {
        const mLower = matcher.toLowerCase();
        found =
          candidates.find((el) => {
            const rawText = `${el.innerText || ''} ${el.getAttribute('aria-label') || ''} ${el.getAttribute('title') || ''}`;
            const text = rawText.replace(/\s+/g, ' ').trim().toLowerCase();
            return text.includes(mLower);
          }) || null;
        if (found) break;
      }

      if (!found) {
        setArrowStatus(
          en
            ? 'Open the related tab or step below first so the target button appears on screen.'
            : 'Buka tab atau langkah terkait di bawah terlebih dahulu agar tombol target muncul di layar.'
        );
        return;
      }

      if (shouldScroll) {
        found.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      found.classList.add('mission-target-ring');
      highlightedElRef.current = found;

      const updateRect = () => {
        if (!highlightedElRef.current) return;
        const r = highlightedElRef.current.getBoundingClientRect();
        const preferBelow = r.bottom + 48 < window.innerHeight;
        const top = preferBelow ? r.bottom + 8 : Math.max(12, r.top - 40);
        const left = Math.max(16, Math.min(window.innerWidth - 190, r.left + r.width / 2 - 75));
        const label = preferBelow
          ? en
            ? '↑ Click this button'
            : '↑ Klik tombol ini'
          : en
          ? '↓ Click this button'
          : '↓ Klik tombol ini';
        setArrowPos({ top, left, label });
      };

      updateRect();
      if (shouldScroll) {
        window.setTimeout(updateRect, 350);
      }
    },
    [clearSpotlight, en]
  );

  useEffect(() => {
    setStepIdx(0);
    setMode('guided');
    setArrowActive(false);
    setArrowStatus(null);
    clearSpotlight();
  }, [moduleId, clearSpotlight]);

  useEffect(() => {
    if (!arrowActive || mode !== 'guided' || !guide) {
      clearSpotlight();
      return;
    }
    const step = guide.steps[stepIdx];
    if (step) locateAndPoint(step, true);

    const onReposition = () => {
      if (!highlightedElRef.current || !highlightedElRef.current.isConnected) {
        setArrowActive(false);
        return;
      }
      const r = highlightedElRef.current.getBoundingClientRect();
      const preferBelow = r.bottom + 48 < window.innerHeight;
      const top = preferBelow ? r.bottom + 8 : Math.max(12, r.top - 40);
      const left = Math.max(16, Math.min(window.innerWidth - 190, r.left + r.width / 2 - 75));
      const label = preferBelow
        ? en
          ? '↑ Click this button'
          : '↑ Klik tombol ini'
        : en
        ? '↓ Click this button'
        : '↓ Klik tombol ini';
      setArrowPos({ top, left, label });
    };
    const onSimClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && target.closest('.replica-guide-panel')) return;
      window.setTimeout(() => {
        if (!highlightedElRef.current || !highlightedElRef.current.isConnected) {
          setArrowActive(false);
        } else if (target && highlightedElRef.current.contains(target)) {
          setArrowActive(false);
        }
      }, 60);
    };
    window.addEventListener('scroll', onReposition, true);
    window.addEventListener('resize', onReposition);
    document.addEventListener('click', onSimClick, true);
    return () => {
      window.removeEventListener('scroll', onReposition, true);
      window.removeEventListener('resize', onReposition);
      document.removeEventListener('click', onSimClick, true);
    };
  }, [arrowActive, mode, stepIdx, guide, locateAndPoint, clearSpotlight, en]);

  useEffect(() => () => clearSpotlight(), [clearSpotlight]);

  if (!guide) return null;
  const currentStep = guide.steps[stepIdx] || guide.steps[0];

  return (
    <div
      className="replica-guide-panel rounded-xl border p-4 space-y-3 text-xs"
      style={{
        backgroundColor: 'var(--color-surface-raised)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-text)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-bold flex items-center gap-1.5">
          {mode === 'guided' ? (
            <ListChecks className="w-4 h-4" style={{ color: 'var(--color-brand)' }} />
          ) : (
            <Compass className="w-4 h-4" style={{ color: 'var(--color-brand)' }} />
          )}
          <span>{guide.title}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setMode('guided')}
            className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg border font-bold cursor-pointer"
            style={
              mode === 'guided'
                ? {
                    backgroundColor: 'var(--color-brand-action)',
                    borderColor: 'var(--color-brand-action)',
                    color: 'var(--color-on-brand-action)',
                  }
                : {
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }
            }
          >
            {en ? `Mission Guide (${stepIdx + 1}/${guide.steps.length})` : `Panduan Misi (${stepIdx + 1}/${guide.steps.length})`}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('freeroam');
              setArrowActive(false);
            }}
            className="min-h-[44px] sm:min-h-[34px] px-3 rounded-lg border font-bold cursor-pointer"
            style={
              mode === 'freeroam'
                ? {
                    backgroundColor: 'var(--color-brand-action)',
                    borderColor: 'var(--color-brand-action)',
                    color: 'var(--color-on-brand-action)',
                  }
                : {
                    backgroundColor: 'var(--color-surface)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }
            }
          >
            {en ? 'Free Roam (Explore Freely)' : 'Free Roam (Eksplorasi Bebas)'}
          </button>
          {onJumpConcepts && typeof conceptsCount === 'number' && (
            <button
              type="button"
              onClick={onJumpConcepts}
              className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <Info className="w-3.5 h-3.5" style={{ color: 'var(--color-brand)' }} />
              <span>{resolvedConceptsLabel} ({conceptsCount})</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          )}
          {onJumpCheckpoint && (
            <button
              type="button"
              onClick={onJumpCheckpoint}
              className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              style={{
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }}
            >
              <CheckCircle2
                className="w-3.5 h-3.5"
                style={{ color: isCheckpointDone ? 'var(--color-success)' : 'var(--color-brand)' }}
              />
              <span>{resolvedCheckpointLabel}</span>
              {isCheckpointDone && <Check className="w-3.5 h-3.5" style={{ color: 'var(--color-success)' }} />}
            </button>
          )}
        </div>
      </div>

      {mode === 'guided' ? (
        <div
          className="p-3.5 rounded-xl border space-y-2.5"
          style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold" style={{ color: 'var(--color-brand)' }}>
              {en
                ? `Mission Step ${stepIdx + 1} of ${guide.steps.length}`
                : `Misi Langkah ${stepIdx + 1} dari ${guide.steps.length}`}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (arrowActive) {
                    locateAndPoint(currentStep, true);
                  } else {
                    setArrowActive(true);
                  }
                }}
                className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-lg font-bold flex items-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: 'var(--color-brand-action)',
                  color: 'var(--color-on-brand-action)',
                }}
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>
                  {arrowActive
                    ? en
                      ? 'Re-highlight Arrow'
                      : 'Sorot Ulang Panah'
                    : en
                    ? 'Point Arrow to Button'
                    : 'Arahkan Panah ke Tombol'}
                </span>
              </button>
              <button
                type="button"
                disabled={stepIdx === 0}
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-lg border font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>{en ? 'Previous' : 'Sebelumnya'}</span>
              </button>
              <button
                type="button"
                disabled={stepIdx === guide.steps.length - 1}
                onClick={() => setStepIdx((i) => Math.min(guide.steps.length - 1, i + 1))}
                className="min-h-[44px] sm:min-h-[30px] px-2.5 rounded-lg border font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
              >
                <span>{en ? 'Next' : 'Berikutnya'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {arrowStatus && (
            <div className="text-[11px] font-medium" style={{ color: 'var(--color-warning)' }}>
              {arrowStatus}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            <div className="space-y-1.5">
              <div>
                <strong>{en ? 'What to click:' : 'Yang perlu diklik:'}</strong> {currentStep.action}
              </div>
              <div style={{ color: 'var(--color-text-muted)' }}>
                <strong>{en ? 'What appears:' : 'Apa yang muncul:'}</strong> {currentStep.result}
              </div>
            </div>
            <div className="space-y-1.5">
              <div>
                <strong>{en ? 'Example output:' : 'Contoh output:'}</strong> {currentStep.exampleOutput}
              </div>
              <div style={{ color: 'var(--color-success)' }}>
                <CheckCircle2 className="w-3.5 h-3.5 inline mr-1" />
                <strong>{en ? 'Purpose:' : 'Fungsi:'}</strong> {currentStep.explanation}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="p-3.5 rounded-xl border space-y-1.5"
          style={{ backgroundColor: 'var(--color-surface)', borderColor: 'var(--color-border)' }}
        >
          <div className="font-bold">
            {en
              ? 'Free Roam Mode Active: feel free to click any button in the simulator below:'
              : 'Mode Free Roam Aktif: silakan klik tombol apa saja di simulator di bawah:'}
          </div>
          <ul className="list-disc pl-5 space-y-1" style={{ color: 'var(--color-text-muted)' }}>
            {guide.freeRoamTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

      {arrowPos && (
        <div
          role="status"
          className="fixed z-50 px-3 py-1.5 rounded-full shadow-lg font-bold text-xs flex items-center gap-2 border"
          style={{
            top: arrowPos.top,
            left: arrowPos.left,
            backgroundColor: 'var(--color-brand-action)',
            borderColor: 'var(--color-on-brand-action)',
            color: 'var(--color-on-brand-action)',
          }}
        >
          <span>{arrowPos.label}</span>
          <button
            type="button"
            aria-label={en ? 'Close arrow pointer' : 'Tutup penunjuk panah'}
            onClick={() => setArrowActive(false)}
            className="p-0.5 rounded-full cursor-pointer"
            style={{ color: 'var(--color-on-brand-action)' }}
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};
