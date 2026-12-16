export interface CapstoneTopic {
  id: string;
  title: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  objectives: string[];
  recommendedTools: string[];
  deliverables: string[];
}

export const CAPSTONE_BANK: CapstoneTopic[] = [
  {
    id: 'social-media-planner',
    title: 'Rencana Konten Medsos 1 Bulan dengan AI',
    category: 'Marketing & Konten',
    difficulty: 'Beginner',
    description: 'Buat jadwal posting 30 hari untuk usaha atau akun Anda: ide konten, caption Instagram, dan naskah video pendek. Cukup minta AI dengan format RCTF-A, tanpa perlu keahlian desain.',
    objectives: [
      'Menulis perintah (prompt) RCTF-A agar hasil AI sesuai gaya brand Anda',
      'Membuat jadwal 30 hari berisi ide, caption, dan naskah video',
      'Mengecek dan merapikan hasil AI sebelum dipakai (prinsip Diligence)',
    ],
    recommendedTools: ['ChatGPT / Claude / Gemini', 'Google Docs atau Sheets'],
    deliverables: ['Tabel jadwal konten 30 hari (Docs/Sheets)', 'Prompt RCTF-A yang Anda pakai', 'Contoh 5 caption hasil akhir'],
  },
  {
    id: 'chat-reply-assistant',
    title: 'Asisten Balas Chat Pelanggan dengan AI',
    category: 'Layanan Pelanggan',
    difficulty: 'Beginner',
    description: 'Siapkan asisten AI pribadi yang hafal FAQ, harga, dan aturan toko Anda, sehingga bisa membantu menyusun balasan chat pelanggan dengan cepat, sopan, dan konsisten.',
    objectives: [
      'Menyusun daftar FAQ dan aturan usaha sebagai bahan asisten',
      'Membuat asisten khusus (Custom GPT, Gem, atau Claude Project)',
      'Menguji 10 pertanyaan pelanggan dan memperbaiki jawabannya',
    ],
    recommendedTools: ['Custom GPT / Gemini Gem / Claude Projects', 'Google Docs (untuk FAQ)'],
    deliverables: ['Dokumen FAQ & aturan usaha', 'Tautan atau tangkapan layar asisten Anda', 'Hasil uji 10 pertanyaan pelanggan'],
  },
  {
    id: 'study-companion',
    title: 'Tutor Belajar Pribadi dari Catatan Sendiri',
    category: 'Pendidikan & Belajar',
    difficulty: 'Beginner',
    description: 'Ubah catatan, modul, atau PDF Anda menjadi teman belajar: ringkasan, kartu hafalan, dan latihan soal. Jawaban hanya berasal dari bahan Anda, jadi lebih bisa dipercaya.',
    objectives: [
      'Mengunggah bahan belajar ke NotebookLM sebagai sumber tepercaya',
      'Membuat ringkasan, kartu hafalan, dan 10 soal latihan',
      'Membandingkan jawaban AI dengan sumber untuk menangkap kesalahan',
    ],
    recommendedTools: ['NotebookLM', 'ChatGPT / Gemini (pembanding)'],
    deliverables: ['Tautan notebook atau tangkapan layar', 'Ringkasan 1 halaman', '10 soal latihan beserta kunci jawaban'],
  },
  {
    id: 'meeting-to-actions',
    title: 'Rangkuman Rapat & Daftar Tugas dengan AI',
    category: 'Produktivitas Kerja',
    difficulty: 'Beginner',
    description: 'Ubah catatan atau transkrip rapat yang berantakan menjadi risalah rapi, daftar tugas lengkap dengan penanggung jawab dan tenggat, serta draf email tindak lanjut.',
    objectives: [
      'Membuat template prompt yang bisa dipakai ulang tiap rapat',
      'Mengekstrak keputusan, tugas, penanggung jawab, dan tenggat',
      'Menyusun draf email tindak lanjut yang siap kirim',
    ],
    recommendedTools: ['ChatGPT / Claude / Gemini', 'Google Docs / Notion'],
    deliverables: ['Template prompt rangkuman rapat', 'Contoh risalah dan daftar tugas dari 1 rapat', 'Draf email tindak lanjut'],
  },
  {
    id: 'fair-hiring-assistant',
    title: 'Lowongan & Penilaian CV yang Adil dengan AI',
    category: 'HR & Rekrutmen',
    difficulty: 'Intermediate',
    description: 'Susun lowongan kerja yang jelas dan inklusif, lalu buat rubrik penilaian CV yang adil. AI membantu menyaring, tetapi keputusan akhir tetap di tangan manusia.',
    objectives: [
      'Menulis lowongan dengan kerangka inklusif PREP dan RCTF-A',
      'Membuat rubrik penilaian CV yang objektif dan seragam',
      'Menjaga data pelamar dan menghindari bias (etika & UU PDP)',
    ],
    recommendedTools: ['ChatGPT / Claude / Gemini', 'Google Sheets'],
    deliverables: ['Draf lowongan kerja', 'Rubrik penilaian CV', 'Hasil uji pada 3 CV contoh (data fiktif)'],
  },
  {
    id: 'research-to-slides',
    title: 'Dari Riset ke Presentasi dengan AI',
    category: 'Riset & Presentasi',
    difficulty: 'Intermediate',
    description: 'Kumpulkan sumber tentang satu topik, biarkan AI merangkumnya dengan rujukan jelas, lalu ubah jadi presentasi siap tampil dalam hitungan menit.',
    objectives: [
      'Mengumpulkan 3-5 sumber dan merangkumnya di NotebookLM',
      'Menyusun alur presentasi 8-10 slide',
      'Membuat slide di Gamma dan mengecek faktanya satu per satu',
    ],
    recommendedTools: ['NotebookLM', 'Gamma', 'ChatGPT / Gemini'],
    deliverables: ['Tautan presentasi (Gamma/Slides)', 'Daftar sumber yang dipakai', 'Catatan hasil cek fakta'],
  },
  {
    id: 'safe-ai-guideline',
    title: 'Panduan Pakai AI yang Aman untuk Tim',
    category: 'Etika & Keamanan AI',
    difficulty: 'Intermediate',
    description: 'Tulis panduan 1-2 halaman yang mudah dipahami: data apa yang boleh dan tidak boleh dimasukkan ke AI, cara mengecek hasil, dan apa yang dilakukan jika terjadi kebocoran.',
    objectives: [
      'Memetakan risiko AI di tempat kerja (halusinasi, bias, kebocoran data)',
      'Menerapkan 5 prinsip etika AI dan aturan UU PDP',
      'Membuat daftar "boleh" dan "jangan" beserta langkah jika ada insiden',
    ],
    recommendedTools: ['ChatGPT / Claude / Gemini', 'Google Docs'],
    deliverables: ['Dokumen panduan 1-2 halaman', 'Daftar boleh/jangan (checklist)', 'Alur penanganan jika data bocor'],
  },
  {
    id: 'no-code-app-blueprint',
    title: 'Rancang Aplikasi Sederhana Tanpa Coding',
    category: 'Membangun Produk dengan AI',
    difficulty: 'Advanced',
    description: 'Wujudkan ide aplikasi kecil (misalnya kalkulator, kuis, atau pencatat) tanpa menulis kode: tulis kebutuhannya dalam PRD, lalu minta AI membangun prototipenya.',
    objectives: [
      'Menulis PRD sederhana: masalah, pengguna, dan fitur utama',
      'Membuat prototipe yang bisa dicoba di Google AI Studio',
      'Menguji prototipe dan memeriksa keamanannya dengan 5 red flags',
    ],
    recommendedTools: ['Google AI Studio', 'Gemini / ChatGPT'],
    deliverables: ['Dokumen PRD', 'Tautan prototipe aplikasi', 'Catatan hasil uji dan perbaikan'],
  },
];
