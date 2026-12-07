export type DiagramTone = 'amber' | 'sky' | 'emerald' | 'rose';

export interface DiagramNode {
  label: string;
  sub: string;
  tag?: string;
  tone?: DiagramTone;
}

export interface CompareColumn {
  heading: string;
  badge: string;
  tone: DiagramTone;
  points: string[];
}

export type LessonDiagramSpec =
  | {
      kind: 'flow';
      title: string;
      caption: string;
      steps: DiagramNode[];
    }
  | {
      kind: 'pillars';
      title: string;
      caption: string;
      items: DiagramNode[];
    }
  | {
      kind: 'compare';
      title: string;
      caption: string;
      columns: CompareColumn[];
    }
  | {
      kind: 'u-curve';
      title: string;
      caption: string;
      startLabel: string;
      midLabel: string;
      endLabel: string;
      cliffNote: string;
    }
  | {
      kind: 'quadrant';
      title: string;
      caption: string;
      xAxis: string;
      yAxis: string;
      cells: [DiagramNode, DiagramNode, DiagramNode, DiagramNode];
    };

/** Visual diagrams paired 1-to-1 with each (moduleId, sectionIndex) lesson card. */
export const LESSON_DIAGRAMS: Record<string, LessonDiagramSpec> = {
  // Module 1: Sejarah AI (4 sections)
  '1-0': {
    kind: 'flow',
    title: 'Alur Pergeseran Paradigma AI (1950 → 2012+)',
    caption: 'Klik atau ikuti alur animasi: dari aturan kaku tulisan tangan menuju pembelajaran pola lewat data & GPU.',
    steps: [
      { label: 'Sistem Pakar', sub: 'Aturan manual "Jika A → B"', tag: '1950-1980', tone: 'sky' },
      { label: 'Machine Learning', sub: 'Cari pola statistik dari data', tag: '1990s-2012', tone: 'amber' },
      { label: 'Deep Learning + GPU', sub: 'Jaringan saraf paralel berlapis', tag: '2012+', tone: 'emerald' },
    ],
  },
  '1-1': {
    kind: 'compare',
    title: 'Tiga Terobosan Pembentuk AI Modern (2015-2020)',
    caption: 'Tiga pendekatan besar yang membuat komputer mampu belajar pola dan bahasa.',
    columns: [
      { heading: 'DeepMind', badge: 'Belajar Coba-Coba (RL)', tone: 'sky', points: ['Belajar lewat hadiah & penalti', 'Unggul di game strategi (Go & Catur)', 'Tidak perlu diajari trik satu per satu'] },
      { heading: 'Google Brain', badge: 'Transformer (2017)', tone: 'amber', points: ['Baca hubungan kata sekaligus', 'Paham teks panjang lebih baik', 'Fondasi GPT, Gemini & Claude'] },
      { heading: 'OpenAI', badge: 'Tahapan GPT + RLHF', tone: 'emerald', points: ['GPT-1: tebak pola kalimat awal', 'GPT-2/3: perbesar data & GPU', 'RLHF: diselaraskan penilai manusia'] },
    ],
  },
  '1-2': {
    kind: 'flow',
    title: '3 Faktor Besar + Umpan Balik Manusia (RLHF)',
    caption: 'Ukuran besar memberi kelancaran bahasa; umpan balik manusia membuatnya membantu dan aman.',
    steps: [
      { label: 'Data + GPU + Transformer', sub: 'Tiga pemicu lonjakan AI modern', tag: 'Skala Besar', tone: 'sky' },
      { label: 'Bandingkan Jawaban A vs B', sub: 'Penilai manusia memilih yang paling pas', tag: 'Umpan Balik', tone: 'amber' },
      { label: 'Model Lebih Selaras', sub: 'Lebih aman, sopan & patuh perintah', tag: 'RLHF', tone: 'emerald' },
    ],
  },
  '1-3': {
    kind: 'compare',
    title: 'Spektrum AI Modern: Pilih Solusi Sesuai Pekerjaan',
    caption: 'Acuan 3 kelompok (Biru, Kuning, Hijau) agar tidak memakai AI mahal untuk pekerjaan rumus biasa.',
    columns: [
      { heading: 'Aturan Pasti 100%', badge: 'Rumus / Kode Biasa', tone: 'sky', points: ['Pajak PPh & potongan gaji', 'Validasi 10 digit rekening', 'Akurat mutlak & hemat biaya'] },
      { heading: 'Pola Historis', badge: 'AI Prediktif / ML', tone: 'amber', points: ['Filter spam kotak masuk', 'Skor fraud & kredit bank', 'Rekomendasi e-commerce'] },
      { heading: 'Konten & Alur Baru', badge: 'AI Generatif & Agentic', tone: 'emerald', points: ['Ringkasan rapat & draf SOP', 'Asisten riset multimodal', 'Otomasi lintas alat (2022-2030)'] },
    ],
  },

  // Module 2: How AI Works (4 sections)
  '2-0': {
    kind: 'flow',
    title: 'Pipa Tokenisasi & Koordinat Makna (Embeddings)',
    caption: 'Komputer tidak membaca huruf satu per satu, melainkan pecahan sub-kata dan jarak maknanya.',
    steps: [
      { label: 'Teks Berimbuhan', sub: '"mem|per|ta|han|kan" (3-4 token)', tag: 'Input', tone: 'amber' },
      { label: 'Vektor Embeddings', sub: 'Makna serupa berada berdekatan', tag: 'Koordinat', tone: 'sky' },
      { label: 'Prediksi Token', sub: 'Pilih kata lanjutan paling pas', tag: 'Output', tone: 'emerald' },
    ],
  },
  '2-1': {
    kind: 'flow',
    title: 'Siklus Autoregresif & Efek Temperature',
    caption: 'LLM menebak satu token lalu menempelkannya kembali untuk menebak token berikutnya.',
    steps: [
      { label: 'Baca Seluruh Konteks', sub: 'Hitung peluang kandidat kata', tag: 'Langkah 1', tone: 'sky' },
      { label: 'Filter Temperature', sub: '0.1 fokus ketat | 0.9 ide luas', tag: 'Sampling', tone: 'amber' },
      { label: 'Tambah 1 Token & Ulangi', sub: 'Kalimat tersusun kata demi kata', tag: 'Autoregresif', tone: 'emerald' },
    ],
  },
  '2-2': {
    kind: 'flow',
    title: 'Corong 3 Tahap Pelatihan Model Bahasa',
    caption: 'Mengapa model dasar berubah menjadi asisten yang paham aturan dan berani menolak pelanggaran.',
    steps: [
      { label: '1. Pre-Training', sub: 'Belajar pola tata bahasa triliunan kata', tag: 'Pengetahuan', tone: 'sky' },
      { label: '2. SFT (Instruksi)', sub: 'Dilatih format tanya-jawab terarah', tag: 'Kepatuhan', tone: 'amber' },
      { label: '3. Alignment (RLHF/Policy)', sub: 'Aman, santun, hindari sycophancy', tag: 'Keselamatan', tone: 'emerald' },
    ],
  },
  '2-3': {
    kind: 'compare',
    title: 'Tiga Arsitektur Infrastruktur AI Kantor',
    caption: 'Pilih lokasi pemrosesan data sesuai regulasi privasi instansi Anda.',
    columns: [
      { heading: 'Public Cloud AI', badge: 'Cepat & Praktis', tone: 'amber', points: ['Server vendor (Gemini/GPT)', 'Jangan masukkan data sensitif', 'Cocok draf non-rahasia'] },
      { heading: 'Private AI / VPC', badge: 'Kontrol Organisasi', tone: 'sky', points: ['Server internal/cloud privat', 'Tidak dipakai melatih model publik', 'Cocok dokumen operasional'] },
      { heading: 'On-Device AI (NPU)', badge: 'Lokal & Privat 100%', tone: 'emerald', points: ['LM Studio / Atomic Chat', 'Data 0% keluar perangkat', 'Chip NPU hemat daya'] },
    ],
  },

  // Module 3: Limitasi AI (4 sections)
  '3-0': {
    kind: 'compare',
    title: 'Satu Akar Kembar: Kreativitas vs Halusinasi',
    caption: 'Mekanisme prediksi kata yang sama menghasilkan puisi indah sekaligus karangan fiktif.',
    columns: [
      { heading: 'Dengan Grounding & Bukti', badge: 'Output Akurat', tone: 'emerald', points: ['Ada berkas PDF/web sumber', 'Klausul "jawab tak tahu"', 'Fakta terjaga & tersitasi'] },
      { heading: 'Tanpa Bukti + Tebakan Paksa', badge: 'Risiko Halusinasi', tone: 'rose', points: ['Knowledge Cutoff / Source Amnesia', 'Tetap fasih merangkai pasal palsu', 'Rentan menebak hitungan angka'] },
    ],
  },
  '3-1': {
    kind: 'pillars',
    title: 'Empat Sifat Dasar Mesin & Titik Tabrakannya',
    caption: 'Mengingat 4 sifat ini jauh lebih tahan lama dibanding menghafal daftar "hal yang AI tidak bisa".',
    items: [
      { label: '1. Next-Token Prediction', sub: 'Lancar merangkai kata, bukan kalkulator', tag: 'Prediksi', tone: 'sky' },
      { label: '2. Parametrik (Cutoff)', sub: 'Ada batas tanggal & Source Amnesia', tag: 'Pengetahuan', tone: 'amber' },
      { label: '3. Working Memory', sub: 'Batas Context Window & Cliff', tag: 'Memori Kerja', tone: 'rose' },
      { label: '4. Steerability', sub: 'Kepatuhan format turun saat konteks penuh', tag: 'Keterarahan', tone: 'emerald' },
    ],
  },
  '3-2': {
    kind: 'u-curve',
    title: 'Kurva Perhatian "Lost in the Middle" & Context Window Cliff',
    caption: 'Perhatikan mengapa instruksi penting yang terselip di tengah dokumen panjang kerap terabaikan AI.',
    startLabel: 'Awal Prompt (Tinggi: Front-Load)',
    midLabel: 'Bagian Tengah (Anjlok: Lost in Middle)',
    endLabel: 'Akhir Prompt (Tinggi: Recap Syarat)',
    cliffNote: 'Context Window Cliff: saat chat kelewat panjang, aturan awal terdorong keluar memori aktif.',
  },
  '3-3': {
    kind: 'flow',
    title: 'Spektrum Kepercayaan Terkalibrasi (Calibrated Trust)',
    caption: 'Sesuaikan kedalaman audit manusia menurut tingkat risiko setiap tugas.',
    steps: [
      { label: 'Risiko Rendah (Draf)', sub: 'Email rutin -> cek cepat', tag: 'Verifikasi Ringan', tone: 'emerald' },
      { label: 'Risiko Sedang (Dokumen)', sub: 'Lampirkan sumber & klausul tak tahu', tag: 'Grounding', tone: 'amber' },
      { label: 'Risiko Tinggi (Keuangan/Hukum)', sub: 'Gunakan rumus/kode + audit penuh', tag: 'Audit Ketat', tone: 'rose' },
    ],
  },

  // Module 4: Etika AI & Regulasi di Indonesia (5 sections)
  '4-0': {
    kind: 'pillars',
    title: '5 Pilar Etika AI Global (UNESCO & Komisi Eropa)',
    caption: 'Klik tiap pilar untuk melihat standar akuntabilitas manusia di setiap penerapan AI.',
    items: [
      { label: 'Accountability', sub: 'Ada pemilik tanggung jawab jelas', tag: 'Pilar 1', tone: 'amber' },
      { label: 'Fairness', sub: 'Cegah bias diskriminatif historis', tag: 'Pilar 2', tone: 'sky' },
      { label: 'Privacy', sub: 'Minimasi data & izin sadar (consent)', tag: 'Pilar 3', tone: 'emerald' },
      { label: 'Safety', sub: 'Wajib ada Human-in-the-Loop', tag: 'Pilar 4', tone: 'rose' },
      { label: 'Transparency', sub: 'Jelas kapan AI bekerja & datanya', tag: 'Pilar 5', tone: 'amber' },
    ],
  },
  '4-1': {
    kind: 'flow',
    title: 'Anatomi "Ethics Washing": Kasus ATEAC (2019) & 5 Red Flags',
    caption: 'Dewan etika tanpa kewenangan audit runtuh hanya dalam 9 hari; waspadai 5 sinyal bahaya vendor AI.',
    steps: [
      { label: 'Klaim Kabur + Hindari Bias', sub: 'Slogan "etis" tanpa data uji bias', tag: 'Flag 1-2', tone: 'amber' },
      { label: 'Klaim 100% Tanpa Audit', sub: 'Tolak uji studi independen & demo nyata', tag: 'Flag 3-4', tone: 'rose' },
      { label: 'Kotak Hitam Data (ATEAC Bubar 9 Hari)', sub: 'Tutup kebijakan retensi & asal data latih', tag: 'Flag 5', tone: 'rose' },
    ],
  },
  '4-2': {
    kind: 'compare',
    title: 'Klasifikasi Data UU PDP (No. 27/2022) & Respon Insiden',
    caption: 'Kenali kategori data sebelum dikirim ke AI, dan ikuti 3 langkah respon jika data terlanjur bocor.',
    columns: [
      { heading: 'Data Pribadi Umum vs Spesifik', badge: 'Wajib Disamarkan', tone: 'rose', points: ['Umum: Nama lengkap, KTP/NIK, HP', 'Spesifik: Medis, biometrik, keuangan, anak', 'Gunakan placeholder [Klien-A] saat prompt'] },
      { heading: '3 Langkah Respon Insiden Data', badge: 'Darurat Kebocoran', tone: 'amber', points: ['1. Hentikan berbagi di tab AI itu segera', '2. Lapor tim keamanan / DPO organisasi', '3. Audit detail akun & minta hapus salinan server'] },
    ],
  },
  '4-3': {
    kind: 'pillars',
    title: 'Payung Hukum & Peta Ancaman Siber AI (KOMDIGI–BSSN)',
    caption: 'Ringkasan aturan nasional yang memagari konten, hak cipta, dan keamanan agen otomatis.',
    items: [
      { label: 'UU ITE No. 1/2024', sub: 'Jerat hukum disinformasi, deepfake & voice cloning', tag: 'Hukum Pidana', tone: 'rose' },
      { label: 'UU Hak Cipta 28/2014', sub: 'Larangan komersialisasi karya AI tanpa izin', tag: 'Kekayaan Intelektual', tone: 'amber' },
      { label: 'Peta Jalan AI KOMDIGI (2030)', sub: '4 pilar tata kelola & target 9-12 juta talenta digital', tag: 'Peta Jalan RI', tone: 'sky' },
      { label: 'Ancaman Agen & Supply-Chain', sub: 'Awasi ekstensi palsu & izin hapus database', tag: 'BSSN Guard', tone: 'emerald' },
    ],
  },
  '4-4': {
    kind: 'flow',
    title: 'Alur Evaluasi 4 Tahap (SE Menkominfo No. 9/2023)',
    caption: 'Urutan tata kelola pengadaan hingga pemantauan AI di kantor Anda.',
    steps: [
      { label: '1. Pre-Procurement', sub: 'Cek kebutuhan & nilai dampak risiko', tag: 'Persiapan', tone: 'sky' },
      { label: '2. Procurement', sub: 'Pilih Public / Private AI / On-Device', tag: 'Seleksi', tone: 'amber' },
      { label: '3. Implementation', sub: 'Tentukan lokasi data & review manusia', tag: 'Eksekusi', tone: 'emerald' },
      { label: '4. Monitoring & Eval', sub: 'Audit berkala bias, akurasi & biaya', tag: 'Pengawasan', tone: 'rose' },
    ],
  },

  // Module 5: 4D Framework (4 sections)
  '5-0': {
    kind: 'pillars',
    title: 'Empat Pilar Kerangka Kerja 4D (Anthropic AI Fluency)',
    caption: 'AI yang produktif selalu menyeimbangkan porsi tugas AI dan kendali penuh manusia.',
    items: [
      { label: 'D1: Delegation', sub: 'Pilih bagian pekerjaan mana yang cocok untuk AI', tag: 'Pilih Tugas', tone: 'sky' },
      { label: 'D2: Description', sub: 'Berikan instruksi, konteks & format sejelas mungkin', tag: 'Komunikasi', tone: 'amber' },
      { label: 'D3: Discernment', sub: 'Uji kritis kualitas logika, bias & fakta output', tag: 'Evaluasi', tone: 'rose' },
      { label: 'D4: Diligence', sub: 'Tanggung jawab akhir keamanan & UU PDP di manusia', tag: 'Akuntabilitas', tone: 'emerald' },
    ],
  },
  '5-1': {
    kind: 'compare',
    title: 'Tiga Mode Kolaborasi Delegation (D1)',
    caption: 'Setiap tahap pekerjaan tidak harus diserahkan ke AI dengan pola yang sama.',
    columns: [
      { heading: 'Automation', badge: 'AI Jalan -> Anda Audit', tone: 'amber', points: ['Tugas terstruktur berulang', 'Contoh: Ekstrak 50 nota ke tabel', 'Manusia cek hasil akhir'] },
      { heading: 'Augmentation', badge: 'Kerja Paralel Bersama', tone: 'sky', points: ['Kolaborasi ide & draf bolak-balik', 'Contoh: Susun kerangka materi', 'Manusia arahkan revisi bertahap'] },
      { heading: 'Agency', badge: 'Agen Lintas Alat Terpagar', tone: 'emerald', points: ['AI jalankan langkah berurutan', 'Contoh: Riset web & susun file', 'Wajib batas izin ketat & persetujuan'] },
    ],
  },
  '5-2': {
    kind: 'flow',
    title: '3 Lapis Deskripsi (D2) + 3 Fokus Discernment (D3)',
    caption: 'Komunikasi presisi di depan (D2) memotong beban revisi dan audit kesalahan di akhir (D3).',
    steps: [
      { label: 'Product + Process + Performance', sub: 'Apa hasilnya, langkahnya, & gaya bahasanya', tag: 'D2 Description', tone: 'sky' },
      { label: 'Audit Product & Process', sub: 'Cek fakta angka & alur penalaran AI', tag: 'D3 Cek Hasil', tone: 'amber' },
      { label: 'Audit Performance (Diligence)', sub: 'Nilai apakah pesan patuh etika & privasi (D4)', tag: 'D4 Tanggung Jawab', tone: 'emerald' },
    ],
  },
  '5-3': {
    kind: 'quadrant',
    title: 'Matriks Dampak vs Kemudahan Implementasi',
    caption: 'Gunakan peta 4 kuadran untuk menentukan proyek AI pertama tim Anda.',
    xAxis: 'Kemudahan Implementasi →',
    yAxis: 'Dampak Kerja ↑',
    cells: [
      { label: 'Quick Wins', sub: 'Dampak Tinggi · Mudah (Prioritas #1)', tag: 'Mulai Di Sini', tone: 'emerald' },
      { label: 'Major Projects', sub: 'Dampak Tinggi · Kompleks (Bertahap)', tag: 'Tahap 2', tone: 'amber' },
      { label: 'Fill-Ins', sub: 'Dampak Rendah · Mudah (Opsional)', tag: 'Sela Waktu', tone: 'sky' },
      { label: 'Hindari', sub: 'Dampak Rendah · Rumit (Jangan Dulu)', tag: 'Tunda', tone: 'rose' },
    ],
  },

  // Module 6: Effective Prompting (3 sections)
  '6-0': {
    kind: 'compare',
    title: 'Zero-Shot vs Few-Shot vs Iterasi Terstruktur',
    caption: 'Mengapa menaruh 2 contoh konkret jauh lebih ampuh daripada menulis paragraf larangan panjang.',
    columns: [
      { heading: 'Zero-Shot (Tanpa Contoh)', badge: 'Cepat tapi Umum', tone: 'sky', points: ['Cukup untuk tugas ringan', 'AI menebak gaya bahasanya sendiri', 'Sering butuh revisi format'] },
      { heading: 'Few-Shot (2-3 Contoh)', badge: 'Presisi Tinggi', tone: 'emerald', points: ['Berikan pasangan Input -> Output', 'Meniru nada, panjang & tabel persis', 'Minim salah tafsir'] },
    ],
  },
  '6-1': {
    kind: 'flow',
    title: 'Pola Penalaran CoT & Rantai Prompt (Prompt Chaining)',
    caption: 'Untuk analisis rumit, pecah pekerjaan menjadi beberapa tahap berurutan yang bisa diaudit.',
    steps: [
      { label: 'Prompt 1: Ekstrak Fakta', sub: 'Ambil data kunci dari dokumen mentah', tag: 'Audit #1', tone: 'sky' },
      { label: 'Prompt 2: Penalaran (CoT)', sub: 'Bandingkan opsi langkah demi langkah', tag: 'Audit #2', tone: 'amber' },
      { label: 'Prompt 3: Finalisasi Draf', sub: 'Kemasan ke format email / slide / tabel', tag: 'Hasil Akhir', tone: 'emerald' },
    ],
  },
  '6-2': {
    kind: 'pillars',
    title: '5 Penjaga Mutu Prompt (PREP & Batasan Negatif)',
    caption: 'Gabungkan kejelasan tujuan dan pagar larangan agar jawaban AI tidak melenceng.',
    items: [
      { label: 'Target Audiens', sub: 'Siapa yang akan membaca output?', tag: 'Konteks Pembaca', tone: 'sky' },
      { label: 'Batasan Negatif', sub: 'Tulis hal yang dilarang dilakukan AI', tag: 'Pagar Ketat', tone: 'rose' },
      { label: 'Pemisah (Delimiter)', sub: 'Gunakan ``` atau <tag> pisahkan data', tag: 'Anti-Campur', tone: 'amber' },
      { label: 'Klausul Tak Tahu', sub: 'Izinkan menjawab data tidak tersedia', tag: 'Anti-Halusinasi', tone: 'emerald' },
    ],
  },

  // Module 7: RCTF-A Prompting (2 sections)
  '7-0': {
    kind: 'flow',
    title: 'Anatomi 5 Blok Formula RCTF-A',
    caption: 'Klik tiap blok untuk memahami fungsi setiap elemen saat menyusun instruksi kelas profesional.',
    steps: [
      { label: 'R: Role', sub: 'Sudut pandang keahlian AI', tag: 'Peran', tone: 'sky' },
      { label: 'C: Context', sub: 'Latar kondisi, batasan & data aman', tag: 'Situasi', tone: 'amber' },
      { label: 'T: Task', sub: 'Kata kerja perintah spesifik', tag: 'Aksi', tone: 'sky' },
      { label: 'F: Format', sub: 'Tabel, JSON, atau jumlah poin', tag: 'Bentuk', tone: 'amber' },
      { label: 'A: Action / Aim', sub: 'Keputusan nyata sesudah hasil terbit', tag: 'Tujuan Akhir', tone: 'emerald' },
    ],
  },
  '7-1': {
    kind: 'compare',
    title: 'Perbandingan Dampak Prompt Sebelum vs Sesudah RCTF-A',
    caption: 'Penambahan Context & Action/Aim mengubah jawaban generik menjadi draf siap pakai.',
    columns: [
      { heading: 'Prompt Biasa (Tanpa RCTF-A)', badge: 'Terlalu Generik', tone: 'rose', points: ['"Buatkan SOP absensi staf toko"', 'Isi klise & panjang bertele-tele', 'Tidak cocok kondisi operasional kafe'] },
      { heading: 'Dengan 5 Blok RCTF-A', badge: 'Tajam & Siap Pakai', tone: 'emerald', points: ['Peran Konsultan HR · 4 staf mal', 'Checklist 4 kolom maks 10 baris', 'Siap diputuskan kepala shift sore ini'] },
    ],
  },

  // Module 8: Hubungan RCTF-A & 4D (2 sections)
  '8-0': {
    kind: 'compare',
    title: 'Jembatan Peta: Bagaimana RCTF-A Mengisi Kerangka 4D',
    caption: '4D adalah peta strategi Anda, sedangkan RCTF-A adalah struktur kalimat untuk mewujudkannya.',
    columns: [
      { heading: 'R + C + T + F', badge: 'Mewujudkan D2 (Description)', tone: 'sky', points: ['Role & Task tentukan Product + Process', 'Context menyaring data aman UU PDP', 'Format mengunci struktur siap periksa'] },
      { heading: 'A (Action/Aim) + Audit', badge: 'Memicu D3 & D4 (Discernment & Diligence)', tone: 'emerald', points: ['Action/Aim jelaskan risiko keputusan nyata', 'Memaksa verifikasi angka sebelum kirim', 'Menjaga tanggung jawab tetap di manusia'] },
    ],
  },
  '8-1': {
    kind: 'flow',
    title: 'Alur Diagnosa Cepat Saat Output AI Gagal',
    caption: 'Lacak kegagalan ke pilar 4D yang bocor lalu perbaiki blok RCTF-A yang bersangkutan.',
    steps: [
      { label: 'Gejala: Data Bocor / Asal Kirim', sub: 'Bocor di D4 (Diligence) -> Anonimkan Context (C)', tag: 'Privasi', tone: 'rose' },
      { label: 'Gejala: Nada / Format Kacau', sub: 'Bocor di D2 -> Pertajam Role (R) & Format (F)', tag: 'Struktur', tone: 'amber' },
      { label: 'Gejala: Analisis Mengada-ada', sub: 'Bocor di D3 -> Perkuat Task (T) & Action/Aim (A)', tag: 'Verifikasi', tone: 'emerald' },
    ],
  },

  // Module 9: Gemini Environment (2 sections)
  '9-0': {
    kind: 'pillars',
    title: 'Ekosistem Fitur Utama Google Gemini',
    caption: 'Pilih mode yang tepat sebelum menulis prompt agar proses kerja jauh lebih efisien.',
    items: [
      { label: 'Thinking vs Fast', sub: 'Thinking untuk logika kompleks; Fast untuk cek kilat', tag: 'Penalaran', tone: 'sky' },
      { label: 'Deep Research', sub: 'Riset puluhan situs web otomatis bersitasi', tag: 'Riset Mendalam', tone: 'amber' },
      { label: 'Canvas', sub: 'Panel editor berdampingan untuk sunting draf', tag: 'Editor Live', tone: 'emerald' },
      { label: '@Workspace & Gems', sub: 'Panggil Docs/Drive & simpan asisten berulang', tag: 'Terintegrasi', tone: 'rose' },
    ],
  },
  '9-1': {
    kind: 'flow',
    title: 'Alur Kerja Terpadu di Gemini (@Workspace → Canvas → Ekspor)',
    caption: 'Mengubah riset file internal Google Drive menjadi laporan rapi dalam hitungan menit.',
    steps: [
      { label: '1. Panggil @Drive / @Gmail', sub: 'Tarik acuan rapat atau dokumen internal', tag: 'Grounding', tone: 'sky' },
      { label: '2. Olah di Canvas', sub: 'Revisi bagian tertentu tanpa mengulang semua', tag: 'Iterasi', tone: 'amber' },
      { label: '3. Ekspor ke Docs / Sheets', sub: 'Siapkan dokumen akhir & audit manusia', tag: 'Final', tone: 'emerald' },
    ],
  },

  // Module 10: GPT Environment (2 sections)
  '10-0': {
    kind: 'compare',
    title: 'Isolasi Projects vs Memory Global ChatGPT',
    caption: 'Pisahkan aturan kerja antar-klien agar konteks proyek tidak saling bercampur.',
    columns: [
      { heading: 'Projects (Terisolasi)', badge: 'Rekomendasi Kerja Klien', tone: 'emerald', points: ['Memori & file terpisah per proyek', 'Instruksi khusus tidak bocor ke chat lain', 'Ideal untuk SOP per departemen'] },
      { heading: 'Chat Biasa + Global Memory', badge: 'Asisten Pribadi Umum', tone: 'amber', points: ['Preferensi gaya dibawa ke semua tab', 'Berisiko mencampur konteks lintas klien', 'Aktifkan Data Controls untuk privasi'] },
    ],
  },
  '10-1': {
    kind: 'flow',
    title: 'Alur Eksekusi Tugas ChatGPT (Canvas · Deep Research · Tasks)',
    caption: 'Memadukan pengeditan teks paralel, riset ilmiah, dan penjadwalan terarah.',
    steps: [
      { label: 'Deep Research', sub: 'Riset web terstruktur arXiv / sumber resmi', tag: 'Kumpul Bukti', tone: 'sky' },
      { label: 'Canvas Editor', sub: 'Blok paragraf & ubah panjang/nada instan', tag: 'Revisi Lokal', tone: 'amber' },
      { label: 'Tasks / Audit Data', sub: 'Pantau pengingat & matikan training data', tag: 'Kontrol', tone: 'emerald' },
    ],
  },

  // Module 11: Claude Environment (2 sections)
  '11-0': {
    kind: 'pillars',
    title: 'Keunggulan Ruang Kerja Anthropic Claude',
    caption: 'Dirancang untuk ketelitian dokumen panjang, pemisahan visual Artifacts, dan instruksi presisi.',
    items: [
      { label: 'Claude Projects', sub: 'Knowledge Base terstruktur per proyek', tag: 'Konteks Bersih', tone: 'sky' },
      { label: 'Artifacts Live', sub: 'Render HTML, diagram SVG & React langsung', tag: 'Pratinjau UI', tone: 'amber' },
      { label: 'Tag XML (<rules>)', sub: 'Pisahkan instruksi dari isi dokumen mentah', tag: 'Anti-Injection', tone: 'rose' },
      { label: 'Styles & Prompt Cache', sub: 'Nada konsisten + hemat biaya konteks berulang', tag: 'Efisiensi', tone: 'emerald' },
    ],
  },
  '11-1': {
    kind: 'flow',
    title: 'Pola Kerja Bersih di Claude Projects & Artifacts',
    caption: 'Cara membungkus instruksi pakai tag XML lalu memisahkan output visual ke Artifacts.',
    steps: [
      { label: '1. Bungkus <context> & <rules>', sub: 'Cegah perintah palsu di berkas terbaca', tag: 'XML Guard', tone: 'sky' },
      { label: '2. Gunakan Project Cache', sub: 'Tempel pedoman panjang di Knowledge', tag: 'Hemat Token', tone: 'amber' },
      { label: '3. Iterasi Artifacts', sub: 'Sunting diagram/kode & ekspor versi final', tag: 'Hasil Nyata', tone: 'emerald' },
    ],
  },

  // Module 12: NotebookLM & Grounded AI (2 sections)
  '12-0': {
    kind: 'flow',
    title: 'Cara Kerja Grounded AI di NotebookLM',
    caption: 'Berbeda dari chatbot bebas: jawaban dikunci hanya pada sumber yang Anda centang aktif.',
    steps: [
      { label: '1. Pilih Sumber Aktif', sub: 'Centang hanya PDF/peraturan terbaru relevan', tag: 'Filter Sumber', tone: 'sky' },
      { label: '2. Tanya & Klik Sitasi [1]', sub: 'Verifikasi langsung kutipan halaman asli', tag: 'Grounded', tone: 'amber' },
      { label: '3. Audio Overview / Mind Map', sub: 'Ubah berkas padat jadi ringkasan audio & peta', tag: 'Multi-Format', tone: 'emerald' },
    ],
  },
  '12-1': {
    kind: 'compare',
    title: 'Chatbot Bebas vs Grounded NotebookLM',
    caption: 'Kapan memakai ingatan umum model vs kunci sumber mutlak.',
    columns: [
      { heading: 'Chatbot Umum', badge: 'Pengetahuan Terbuka', tone: 'amber', points: ['Cocok ide & draf awal kreatif', 'Rentan Source Amnesia tanpa lampiran', 'Perlu cek fakta manual di luar'] },
      { heading: 'NotebookLM (Grounded)', badge: 'Terkunci pada Sumber', tone: 'emerald', points: ['Wajib menyertakan angka sitasi persis', 'Matikan aturan lama yang tak dicentang', 'Optimal untuk riset SOP & hukum'] },
    ],
  },

  // Module 13: Google AI Studio, PRD & Turunannya (2 sections)
  '13-0': {
    kind: 'flow',
    title: 'Dari Ide → PRD → JSON Schema & Build Mode (AI Studio)',
    caption: 'Menjembatani bahasa manusia ke struktur teknis dan prototipe siap uji.',
    steps: [
      { label: 'System Instructions', sub: 'Kunci peran sistem & larangan tebak data', tag: 'Fondasi', tone: 'sky' },
      { label: 'PRD & Edge Cases', sub: 'Rinci alur utama beserta skenario gagal', tag: 'Spesifikasi', tone: 'amber' },
      { label: 'Structured JSON / Build', sub: 'Keluaran terprediksi + kunci rahasia di server', tag: 'Produksi', tone: 'emerald' },
    ],
  },
  '13-1': {
    kind: 'compare',
    title: 'Batas Keamanan Saat Meluncurkan Aplikasi AI Studio',
    caption: 'Jangan pernah menaruh kunci rahasia API di kode browser client-side.',
    columns: [
      { heading: 'Frontend (Browser User)', badge: 'Publik & Terbuka', tone: 'rose', points: ['Semua kode bisa diintip user', 'DILARANG taruh API Key / Secret', 'Cukup kirim request ke backend aman'] },
      { heading: 'Backend Server / Cloud', badge: 'Privat & Terkunci', tone: 'emerald', points: ['Simpan GEMINI_API_KEY aman', 'Terapkan validasi & rate limit', 'Gunakan Search Grounding sesuai butuh'] },
    ],
  },

  // Module 14: Connector & MCP (2 sections)
  '14-0': {
    kind: 'flow',
    title: 'Arsitektur Aman Model Context Protocol (MCP / Connector)',
    caption: 'Bagaimana AI membaca alat kantor secara terstandar lewat batas Read-Only dan persetujuan manusia.',
    steps: [
      { label: 'Host AI (Claude/GPT/Gemini)', sub: 'Meminta data lewat protokol MCP', tag: 'Klien', tone: 'sky' },
      { label: 'MCP Server (Read-Only dulu)', sub: 'Membaca Gmail/Database secara terbatas', tag: 'Least Privilege', tone: 'amber' },
      { label: 'Elicitation (Konfirmasi Aksi)', sub: 'Wajib klik Setuju sebelum Write/Hapus', tag: 'Human Gate', tone: 'emerald' },
    ],
  },
  '14-1': {
    kind: 'compare',
    title: 'Mencegah Bencana Agen & Prompt Injection Tidak Langsung',
    caption: 'Pelajaran insiden DataTalks (Feb-Mar 2026) dan cara memagari Connector.',
    columns: [
      { heading: 'Izin Bebas Tanpa Rem', badge: 'Bahaya Tinggi', tone: 'rose', points: ['Hak Write/Delete terbuka otomatis', 'Email luar memicu aksi berbahaya', 'Risiko database produksi terhapus'] },
      { heading: 'Least Privilege + Untrusted Guard', badge: 'Standar Aman', tone: 'emerald', points: ['Default Read-Only; Write perlu konfirmasi', 'Pisahkan data eksternal sebagai tak tepercaya', 'Catat seluruh log aktivitas Connector'] },
    ],
  },

  // Module 15: Skills (2 sections)
  '15-0': {
    kind: 'flow',
    title: 'Progressive Loading pada SKILL.md (Hemat Kuota Token)',
    caption: 'Mengapa ratusan Skill bisa terpasang tanpa langsung membebani memori awal obrolan.',
    steps: [
      { label: '1. Frontmatter (~100 token)', sub: 'AI hanya memindai nama & deskripsi pemicu', tag: 'Selalu Ringan', tone: 'sky' },
      { label: '2. Muat SOP Inti Saat Cocok', sub: 'Isi instruksi lengkap ditarik bila terpicu', tag: 'Tepat Sasaran', tone: 'amber' },
      { label: '3. Tarik Skrip / Referensi', sub: 'Aset tambahan diambil hanya bila perlu', tag: 'On-Demand', tone: 'emerald' },
    ],
  },
  '15-1': {
    kind: 'compare',
    title: 'Merancang Deskripsi Trigger Positif vs Negatif di YAML',
    caption: 'Deskripsi frontmatter menentukan kapan Skill aktif dan kapan wajib diam.',
    columns: [
      { heading: 'Trigger Positif (Kapan Aktif)', badge: 'Harus Terpanggil', tone: 'emerald', points: ['Cantumkan kata kunci tugas spesifik', 'Contoh: "Rekap faktur pajak CSV"', 'Uji dengan 3 variasi kalimat user'] },
      { heading: 'Negative Trigger (Kapan Diam)', badge: 'Cegah False Trigger', tone: 'rose', points: ['Cantumkan pengecualian eksplisit', 'Contoh: "JANGAN aktif untuk chat umum"', 'Cegah Skill membajak topik lain'] },
    ],
  },

  // Module 16: Plugin (2 sections)
  '16-0': {
    kind: 'flow',
    title: 'Anatomi Plugin: Gabungan 3 Lapis Dalam Satu Paket',
    caption: 'Jika Skill memberi SOP dan MCP menyambung data, Plugin mengemas semuanya siap instal.',
    steps: [
      { label: 'Lapis 1: MCP Connector', sub: 'Sambungan akses baca/tulis alat luar', tag: 'Integrasi', tone: 'sky' },
      { label: 'Lapis 2: SKILL.md SOP', sub: 'Aturan prosedur & alur kerja otomatis', tag: 'Instruksi', tone: 'amber' },
      { label: 'Lapis 3: UI & /slash-command', sub: 'Tombol cepat siap pakai untuk seluruh tim', tag: 'Pengalaman', tone: 'emerald' },
    ],
  },
  '16-1': {
    kind: 'pillars',
    title: 'Audit Keamanan Plugin Sebelum Instal (Anti Supply-Chain Attack)',
    caption: 'Berkaca pada insiden ekstensi Okt-Nov 2026: selalu verifikasi sebelum klik Install.',
    items: [
      { label: 'Penerbit Resmi', sub: 'Cek lencana verified publisher marketplace', tag: 'Autentikasi', tone: 'sky' },
      { label: 'Cakupan Izin (Least Privilege)', sub: 'Tolak ekstensi catatan yang minta akses SSH/file', tag: 'Audit Hak', tone: 'rose' },
      { label: 'Tinjau Sumber & Versi', sub: 'Periksa changelog & repositori sebelum update', tag: 'Integritas', tone: 'amber' },
      { label: 'Cabut Akses Tak Terpakai', sub: 'Audit rutin plugin tim tiap kuartal', tag: 'Higiene Tim', tone: 'emerald' },
    ],
  },

  // Module 17: Lanskap AI Terkini (2 sections)
  '17-0': {
    kind: 'pillars',
    title: 'Peta Platform Spesialis & Arah Ekosistem (2026–2030)',
    caption: 'Cocokkan kekuatan tiap ekosistem dengan prioritas tugas harian tim Anda.',
    items: [
      { label: 'Google Flow & Muse AI', sub: 'Video sinematik konsisten & agen VM privat', tag: 'Visual & Agen', tone: 'rose' },
      { label: 'Duck.ai', sub: 'Riset teks privat nol-retensi tanpa login', tag: 'Privasi Web', tone: 'emerald' },
      { label: 'Qwen / Hugging Face Hub', sub: 'Model open-weight untuk server privat internal', tag: 'Mandiri Data', tone: 'sky' },
      { label: 'Antigravity & OpenRouter', sub: 'IDE multi-agen coding & router satu API hemat biaya', tag: 'Teknologi & Biaya', tone: 'amber' },
    ],
  },
  '17-1': {
    kind: 'compare',
    title: 'Memilih Strategi Multi-Model & Membaca Metrik Nyata',
    caption: 'Jangan terkecoh angka unduhan mentah di Hugging Face maupun harga model flagship.',
    columns: [
      { heading: 'Model Flash / OpenRouter Fallback', badge: 'Skala Volume Tinggi', tone: 'emerald', points: ['Cocok ekstraksi/klasifikasi ribuan baris', 'Hemat biaya per juta token', 'Cadangkan model frontier untuk tugas berat'] },
      { heading: 'Audit Angka Hugging Face', badge: 'Cermati Jenis Model', tone: 'amber', points: ['Unduhan tinggi sering milik model Embedding RAG', 'Cek lisensi komersial sebelum adopsi kantor', 'Uji akurasi bahasa Indonesia pada sampel nyata'] },
    ],
  },

  // Module 18: AI for Productivity (4 sections)
  '18-0': {
    kind: 'flow',
    title: 'Siklus Human-in-the-Loop ("Reclaim the Clock")',
    caption: 'AI menyerap beban draf dan sortir awal; Anda merebut kembali waktu untuk keputusan bernilai tinggi.',
    steps: [
      { label: '1. Audit 4 Tugas Rutin', sub: 'Pilih beban administratif berulang mingguan', tag: 'Inspeksi', tone: 'sky' },
      { label: '2. AI Susun Draf Awal', sub: 'Meringkas, mengklasifikasi & menyusun draf', tag: 'Akselerasi', tone: 'amber' },
      { label: '3. Audit Empati & Fakta', sub: 'Manusia memutuskan etika, nada & validitas', tag: 'Human Control', tone: 'emerald' },
    ],
  },
  '18-1': {
    kind: 'compare',
    title: 'Equality vs Equity + Komunikasi Inklusif (CLEAR & PREP)',
    caption: 'Gunakan AI untuk menyesuaikan media & kejelasan pesan agar merangkul seluruh audiens.',
    columns: [
      { heading: 'Equality vs Equity', badge: 'Universal Design', tone: 'sky', points: ['Equality: beri alat persis sama ke semua', 'Equity: sesuaikan dukungan dengan kebutuhan', 'Contoh: ringkasan visual + teks terstruktur + audio'] },
      { heading: 'Kerangka CLEAR + PREP', badge: 'Pesan Aksesibel', tone: 'emerald', points: ['CLEAR: Context, Level, End Goal, Activity, Response Tone', 'PREP: Point, Reason, Example, Point', 'Bahasa jelas, ramah semua tingkat literasi'] },
    ],
  },
  '18-2': {
    kind: 'flow',
    title: 'Rantai Otomasi Kerja Tanpa Coding Rumit',
    caption: 'Merangkai alat AI harian agar hasil riset langsung mengalir menjadi presentasi & dokumen massal.',
    steps: [
      { label: 'NotebookLM', sub: 'Ekstrak temuan riset PDF tersitasi akurat', tag: 'Sumber Valid', tone: 'sky' },
      { label: 'Gamma / Gemini Canvas', sub: 'Ubah ringkasan menjadi slide & draf surat', tag: 'Visual & Draf', tone: 'amber' },
      { label: 'Sheets + Autocrat', sub: 'Gabungkan baris data menjadi sertifikat/laporan otomatis', tag: 'Distribusi', tone: 'emerald' },
    ],
  },
  '18-3': {
    kind: 'flow',
    title: 'Peta Jalan Adopsi 30–60–90 Hari & Gerbang 3P',
    caption: 'Terapkan bertahap sambil menguji setiap alur lewat 3 pertanyaan wajib: Purpose, Privacy, Design.',
    steps: [
      { label: '30 Hari: Uji 1 Tugas Harian', sub: 'Cek UU PDP & hitung menit yang terhemat', tag: 'Pondasi Aman', tone: 'sky' },
      { label: '60 Hari: Standardisasi Tim', sub: 'Dokumentasikan Prompt Library / SKILL.md', tag: 'Konsistensi', tone: 'amber' },
      { label: '90 Hari: Skala + Cek 3P', sub: 'Audit Purpose · Privacy · Universal Design rutin', tag: 'Berkelanjutan', tone: 'emerald' },
    ],
  },

  // Module 19: MAXY AI Compendium (5 sections covering 50 AI Terms)
  '19-0': {
    kind: 'compare',
    title: 'Pilar Dasar AI (01-08): ANI vs AGI & Kendali Manusia',
    caption: 'Memahami batas nyata Sistem AI agar tidak terjebak ekspektasi fiksi ilmiah.',
    columns: [
      { heading: 'Sistem AI & ANI Saat Ini', badge: 'Nyata & Spesifik', tone: 'sky', points: ['Model + Data + Aplikasi + Aturan', 'ANI fokus satu bidang tugas spesifik', 'Kalkulator pola: input salah -> output salah'] },
      { heading: 'AGI & Human-in-the-Loop', badge: 'Peran Manusia', tone: 'emerald', points: ['AGI serbaguna masih bersifat hipotetis', 'AI tidak memiliki emosi maupun kesadaran', 'Manusia meninjau & menyetujui draf'] },
    ],
  },
  '19-1': {
    kind: 'flow',
    title: 'Rantai Data Menuju Neural Network (09-17)',
    caption: 'Kualitas dan keragaman data menentukan keadilan serta ketajaman pola Machine Learning.',
    steps: [
      { label: 'Data & Dataset Berlabel', sub: 'Teks, gambar, audio & label terkurasi', tag: 'Kualitas & Adil', tone: 'sky' },
      { label: 'Algoritma & ML', sub: 'Komputer belajar pola tanpa aturan manual 1-per-1', tag: 'Pola Data', tone: 'amber' },
      { label: 'Deep Learning & Neural Net', sub: 'Lapisan simpul bertingkat mengenali ciri kompleks', tag: 'Arsitektur', tone: 'emerald' },
    ],
  },
  '19-2': {
    kind: 'flow',
    title: 'Siklus Training, Validasi, Test Data & Inference (18-27)',
    caption: 'Pemisahan ketat data belajar, try-out, dan ujian akhir sebelum dipakai pengguna nyata.',
    steps: [
      { label: 'Training Data', sub: 'Melatih & menyetel jutaan parameter model', tag: 'Latihan', tone: 'sky' },
      { label: 'Validation & Test Data', sub: 'Try-out penyetelan & ujian akhir terisolasi', tag: 'Evaluasi Jujur', tone: 'amber' },
      { label: 'Inference Produksi', sub: 'Model menjawab pertanyaan/input pengguna baru', tag: 'Eksekusi', tone: 'emerald' },
    ],
  },
  '19-3': {
    kind: 'flow',
    title: 'Alur Generative AI, Embedding, Vector DB & RAG (28-37)',
    caption: 'Cara kerja LLM modern menjawab berbasis fakta dokumen tanpa mengarang.',
    steps: [
      { label: 'Prompt & Token', sub: 'Brief instruksi dipecah jadi keping token di Context Window', tag: 'Input Terstruktur', tone: 'sky' },
      { label: 'Embedding & Vector DB', sub: 'Mencari dokumen paling mirip secara makna', tag: 'Pencarian Semantik', tone: 'amber' },
      { label: 'RAG / Fine-Tuning', sub: 'LLM merangkai jawaban berdasar rujukan terpercaya', tag: 'Output Akurat', tone: 'emerald' },
    ],
  },
  '19-4': {
    kind: 'flow',
    title: 'Peta Besar Kompendium: Data -> Model -> Manusia -> Masa Depan (38-50)',
    caption: 'Rantai penerapan Multimodal AI & Agent yang wajib dikawal AI Safety & Human Oversight.',
    steps: [
      { label: 'Multimodal & AI Agent', sub: 'NLP, Vision, Speech + Tool Use sesuai izin', tag: 'Aksi Agen', tone: 'sky' },
      { label: 'Evaluasi & Anti-Hallucination', sub: 'Uji akurasi, cek sumber & telusuri Explainability', tag: 'Verifikasi', tone: 'amber' },
      { label: 'AI Ethics, Safety & Oversight', sub: 'Keadilan, pagar pengaman & tombol Review/Stop manusia', tag: 'Tanggung Jawab', tone: 'emerald' },
    ],
  },

  // Module 20: AI Tools Terbaik untuk 20 Bidang (5 sections)
  '20-0': {
    kind: 'flow',
    title: 'Pipeline Riset Akurat (Bidang 01-05)',
    caption: 'Jangan andalkan satu chatbot untuk semua hal; hubungkan pencarian bersitasi, sumber PDF, dan penyuntingan.',
    steps: [
      { label: 'Web & Academic Search', sub: 'Perplexity, Consensus & Elicit mencari temuan bersitasi', tag: 'Cek Sumber Asli', tone: 'sky' },
      { label: 'PDF & Knowledge Base', sub: 'NotebookLM & SciSpace mengunci jawaban pada file Anda', tag: 'Anti-Halusinasi', tone: 'amber' },
      { label: 'Writing & Proofread', sub: 'LanguageTool & Grammarly poles tata bahasa tanpa ubah suara', tag: 'Siap Terbit', tone: 'emerald' },
    ],
  },
  '20-1': {
    kind: 'compare',
    title: 'Produksi Kreatif & Multimedia (Bidang 06-11)',
    caption: 'Bandingkan kemampuan kreatif paket gratis terhadap batasan komersial sebelum menerbitkan aset.',
    columns: [
      { heading: 'Slide, Desain, Gambar & Video', badge: 'Cek Watermark & Ekspor', tone: 'sky', points: ['Slide: Canva, Gamma, Slides+Gemini, Pitch', 'Gambar: Leonardo, Firefly, Ideogram', 'Video: CapCut, Runway, Pika, Clipchamp'] },
      { heading: 'Audio, Transkripsi & Musik', badge: 'Cek Izin & Lisensi', tone: 'amber', points: ['Transkripsi/Suara: Whisper, Otter, ElevenLabs', 'Musik: Suno, Udio, BandLab, Soundraw', 'Minta izin rekam & cek lisensi komersial'] },
    ],
  },
  '20-2': {
    kind: 'flow',
    title: 'Alur Builder, Rapat & Data Teknis (Bidang 12-16)',
    caption: 'Percepatan teknis tetap membutuhkan uji kode, persetujuan rapat, dan validasi angka manusia.',
    steps: [
      { label: 'Coding & No-Code', sub: 'Cursor/Copilot & Lovable/Bolt/v0 percepat prototipe', tag: 'Uji & Audit Kode', tone: 'sky' },
      { label: 'Produktivitas & Rapat', sub: 'Notion/ClickUp & Fathom/tl;dv rapikan aksi tim', tag: 'Izin Rekam Wajib', tone: 'amber' },
      { label: 'Analisis Data', sub: 'Google Colab, Julius AI & Datawrapper visualkan insight', tag: 'Cek Rumus & Asumsi', tone: 'emerald' },
    ],
  },
  '20-3': {
    kind: 'compare',
    title: 'Distribusi Pasar, Bahasa & Belajar Mandiri (Bidang 17-20)',
    caption: 'Menjaga ketepatan pasar, nuansa istilah lintas bahasa, dan pembelajaran bertahap.',
    columns: [
      { heading: 'Marketing & Medsos (17-18)', badge: 'Uji Data Primer', tone: 'sky', points: ['Trends, HubSpot, Perplexity untuk riset pasar', 'Buffer & Metricool untuk kalender sosial', 'Cek fakta & hak penggunaan aset per platform'] },
      { heading: 'Bahasa & Belajar (19-20)', badge: 'Konteks & Latihan', tone: 'emerald', points: ['DeepL & LanguageTool jaga presisi istilah', 'Khanmigo, Quizlet, NotebookLM untuk latihan', 'Cocokkan penjelasan AI dengan materi resmi'] },
    ],
  },
  '20-4': {
    kind: 'flow',
    title: 'Alur 4 Langkah Memilih AI Tool & Cek Sebelum Upgrade',
    caption: 'Pilih berdasarkan pekerjaan nyata; upgrade hanya jika batas gratis menghambat kinerja.',
    steps: [
      { label: '01-02 · Kebutuhan -> Uji Gratis', sub: 'Tentukan pekerjaan lalu tes memakai kuota freemium', tag: 'Hemat Biaya', tone: 'sky' },
      { label: '03 · Verifikasi Hasil', sub: 'Pastikan akurasi, format & kualitas memenuhi standar', tag: 'Audit Mutu', tone: 'amber' },
      { label: '04 · 4 Cek Sebelum Upgrade', sub: 'Tinjau Kuota, Fitur Ekspor, Lisensi & Wilayah', tag: 'Keputusan Tepat', tone: 'emerald' },
    ],
  },
};

export function getLessonDiagram(moduleId: number, sectionIndex: number): LessonDiagramSpec | undefined {
  return LESSON_DIAGRAMS[`${moduleId}-${sectionIndex}`];
}
