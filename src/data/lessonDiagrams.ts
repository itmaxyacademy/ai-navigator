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
    caption: 'Acuan 3 kelompok solusi (Rumus Pasti, AI Prediktif, AI Generatif) agar tidak memakai AI mahal untuk pekerjaan hitungan biasa.',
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
    title: 'Siklus Autoregresif (Tebak Kata Berurutan) & Efek Temperature',
    caption: 'LLM (model bahasa AI) menebak satu token lalu menempelkannya kembali untuk menebak token berikutnya.',
    steps: [
      { label: 'Baca Seluruh Konteks', sub: 'Hitung peluang kandidat kata', tag: 'Langkah 1', tone: 'sky' },
      { label: 'Filter Temperature', sub: '0.1 fokus ketat | 0.9 ide luas (variasi kata)', tag: 'Sampling', tone: 'amber' },
      { label: 'Tambah 1 Token & Ulangi', sub: 'Kalimat tersusun kata demi kata (autoregresif)', tag: 'Autoregresif', tone: 'emerald' },
    ],
  },
  '2-2': {
    kind: 'flow',
    title: 'Corong 3 Tahap Pelatihan Model Bahasa',
    caption: 'Mengapa model dasar berubah menjadi asisten yang paham aturan dan berani menolak pelanggaran.',
    steps: [
      { label: '1. Pre-Training (Latih Dasar)', sub: 'Belajar pola tata bahasa dari triliunan kata', tag: 'Pengetahuan', tone: 'sky' },
      { label: '2. SFT (Latih Tanya-Jawab)', sub: 'Supervised Fine-Tuning: patuh format instruksi', tag: 'Kepatuhan', tone: 'amber' },
      { label: '3. Alignment (RLHF / Penyelarasan)', sub: 'Aman, santun, hindari sycophancy (asal setuju)', tag: 'Keselamatan', tone: 'emerald' },
    ],
  },
  '2-3': {
    kind: 'compare',
    title: 'Tiga Arsitektur Infrastruktur AI Kantor',
    caption: 'Pilih lokasi pemrosesan data sesuai regulasi privasi instansi Anda.',
    columns: [
      { heading: 'Public Cloud AI', badge: 'Cepat & Praktis', tone: 'amber', points: ['Server vendor (Gemini/GPT)', 'Jangan masukkan data sensitif', 'Cocok draf non-rahasia'] },
      { heading: 'Private AI / VPC (Cloud Privat)', badge: 'Kontrol Organisasi', tone: 'sky', points: ['Server internal/Virtual Private Cloud', 'Tidak dipakai melatih model publik', 'Cocok dokumen operasional'] },
      { heading: 'On-Device AI (NPU Lokal)', badge: 'Lokal & Privat 100%', tone: 'emerald', points: ['LM Studio / Atomic Chat', 'Data 0% keluar perangkat', 'Chip NPU (pemroses AI lokal) hemat daya'] },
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
      { label: 'Styles & Prompt Cache', sub: 'Nada konsisten + simpan konteks berulang agar hemat', tag: 'Efisiensi', tone: 'emerald' },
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
      { heading: 'Backend Server / Cloud', badge: 'Privat & Terkunci', tone: 'emerald', points: ['Simpan GEMINI_API_KEY (kunci rahasia) aman', 'Terapkan validasi & rate limit (batas permintaan)', 'Gunakan Search Grounding sesuai butuh'] },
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
    title: 'Merancang Deskripsi Trigger Positif vs Negatif di YAML (Setelan Metadata)',
    caption: 'Deskripsi frontmatter menentukan kapan Skill aktif dan kapan wajib diam.',
    columns: [
      { heading: 'Trigger Positif (Kapan Aktif)', badge: 'Harus Terpanggil', tone: 'emerald', points: ['Cantumkan kata kunci tugas spesifik', 'Contoh: "Rekap faktur pajak CSV (tabel teks)"', 'Uji dengan 3 variasi kalimat user'] },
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

  // Module 19: AI Compendium (5 sections covering 50 AI Terms)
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
      { label: 'Multimodal & AI Agent', sub: 'NLP (bahasa), Vision (gambar), Speech (suara) + Tool Use', tag: 'Aksi Agen', tone: 'sky' },
      { label: 'Evaluasi & Anti-Hallucination', sub: 'Uji akurasi, cek sumber & telusuri Explainability (alasan output)', tag: 'Verifikasi', tone: 'amber' },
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

  // Practice Lab (Tab 2) visual decision anchors for the 7 case-study modules
  'practice-1': {
    kind: 'compare',
    title: 'Peta Keputusan Kasus: Rumus vs Prediktif vs Generatif',
    caption: 'Gunakan acuan cepat ini saat menilai setiap kasus pada simulasi di bawah.',
    columns: [
      { heading: 'Aturan Pasti', badge: 'Rumus / Kode', tone: 'sky', points: ['Hitung pajak, gaji, validasi digit', 'Logika tetap 100% deterministik'] },
      { heading: 'Pola Data Lama', badge: 'AI Prediktif / ML', tone: 'amber', points: ['Filter spam, skor fraud, rekomendasi', 'Output berupa label atau angka skor'] },
      { heading: 'Konten Baru', badge: 'AI Generatif', tone: 'emerald', points: ['Draf SOP, ringkasan, dialog bahasa', 'Butuh review manusia sebelum terbit'] },
    ],
  },
  'practice-3': {
    kind: 'pillars',
    title: 'Radar Cek Limitasi LLM Saat Latihan Kasus',
    caption: 'Identifikasi sumber kegagalan AI dari 4 akar sifat mesinnya sebelum menentukan solusi.',
    items: [
      { label: 'Cutoff & Amnesia', sub: 'Tanggal latih usang & tanpa tautan sumber asli', tag: 'Fakta', tone: 'rose' },
      { label: 'Context Cliff', sub: 'Tengah dokumen panjang (>30%) sering terlewat', tag: 'Memori', tone: 'amber' },
      { label: 'Sycophancy', sub: 'Cenderung ikut setuju pada asumsi salah user', tag: 'Bias Setuju', tone: 'sky' },
      { label: 'Prompt Injection', sub: 'Teks luar menyamar jadi perintah sistem', tag: 'Keamanan', tone: 'rose' },
    ],
  },
  'practice-4': {
    kind: 'flow',
    title: 'Alur Triase Data Sebelum Masuk AI (UU PDP & ITE)',
    caption: 'Pisahkan data publik, data pribadi yang harus disamarkan, dan rahasia yang dilarang keluar.',
    steps: [
      { label: 'Data Publik', sub: 'Materi umum non-rahasia aman di Cloud AI', tag: 'Jalur Hijau', tone: 'emerald' },
      { label: 'PII (NIK, Gaji, HP)', sub: 'Ganti jadi kode samaran [Staf-01] sebelum kirim', tag: 'Sanitasi Wajib', tone: 'amber' },
      { label: 'Rahasia Ketat / Kredensial', sub: 'Password, API key & data sensitif -> Tolak / Lokal', tag: 'Blokir Cloud', tone: 'rose' },
    ],
  },
  'practice-5': {
    kind: 'pillars',
    title: '4 Pilar Kendali Kerja 4D Framework',
    caption: 'Cocokkan setiap skenario praktik dengan pilar 4D yang menjadi titik penentunya.',
    items: [
      { label: 'D1 · Delegation', sub: 'Memilah tugas layak AI vs wajib dipegang manusia', tag: 'Pembagian', tone: 'sky' },
      { label: 'D2 · Description', sub: 'Menulis instruksi, konteks, & format yang jernih', tag: 'Instruksi', tone: 'amber' },
      { label: 'D3 · Discernment', sub: 'Menguji fakta, logika & celah halusinasi hasil AI', tag: 'Verifikasi', tone: 'emerald' },
      { label: 'D4 · Diligence', sub: 'Menjaga privasi, etika, lisensi & tanggung jawab', tag: 'Tata Kelola', tone: 'rose' },
    ],
  },
  'practice-8': {
    kind: 'flow',
    title: 'Alur Diagnosis: Pilar 4D Bocor -> Perbaiki Blok RCTF-A',
    caption: 'Telusuri gejala kesalahan output ke akar pilar 4D, lalu betulkan blok RCTF-A yang tepat.',
    steps: [
      { label: '1. Deteksi Gejala', sub: 'AI mengarang fakta, salah format, atau bocor PII', tag: 'Diagnosa 4D', tone: 'rose' },
      { label: '2. Bidik Blok RCTF-A', sub: 'Ubah Role/Task (D1), Context/Format/Aim (D2-D4)', tag: 'Perbaikan', tone: 'amber' },
      { label: '3. Validasi Ulang', sub: 'Pastikan hasil bebas halusinasi & siap dipakai', tag: 'Siap Kerja', tone: 'emerald' },
    ],
  },
  'practice-19': {
    kind: 'flow',
    title: 'Peta Keputusan 50 Kosakata Kompendium',
    caption: 'Hubungkan keputusan data uji, arsitektur RAG/Fine-Tuning, dan kendali agen di kasus bawah.',
    steps: [
      { label: 'Train / Val / Test Split', sub: 'Kunci Test Data agar evaluasi jujur tanpa bocor', tag: 'Data & Uji', tone: 'sky' },
      { label: 'RAG vs Fine-Tuning', sub: 'RAG untuk fakta dokumen terbaru; FT untuk gaya', tag: 'Arsitektur', tone: 'amber' },
      { label: 'Agent + Human Oversight', sub: 'Batasi Tool Use dengan izin Review & Stop', tag: 'Keamanan', tone: 'emerald' },
    ],
  },
  'practice-20': {
    kind: 'flow',
    title: 'Alur Seleksi Tool: Kebutuhan -> Uji Gratis -> Cek Upgrade',
    caption: 'Gunakan 4 langkah seleksi ini saat menyelesaikan skenario kasus pemilihan AI tools.',
    steps: [
      { label: '01 · Pilih Kebutuhan', sub: 'Cocokkan tugas ke 20 bidang spesialisasi tool', tag: 'Fokus Tugas', tone: 'sky' },
      { label: '02-03 · Uji Gratis & Audit', sub: 'Tes kuota free lalu cek sumber, izin rapat & kode', tag: 'Verifikasi', tone: 'amber' },
      { label: '04 · Cek 4 Syarat Upgrade', sub: 'Evaluasi Kuota, Ekspor, Lisensi Komersial & Wilayah', tag: 'Keputusan', tone: 'emerald' },
    ],
  },

  // Prompting & Work Guide (Tab 3) visual blueprints for all 20 modules
  'guide-1': {
    kind: 'flow',
    title: 'Pola Evaluasi Produk AI Sebelum Memakai',
    caption: 'Pilah kebutuhan masalah sebelum memilih aturan pasti, ML prediktif, atau AI generatif.',
    steps: [
      { label: '1. Cek Sifat Masalah', sub: 'Butuh hitung pasti, skor pola, atau draf teks?', tag: 'Diagnosa', tone: 'sky' },
      { label: '2. Pilih Kelas Solusi', sub: 'Rumus Excel/kode, ML klasik, atau LLM modern', tag: 'Tepat Guna', tone: 'amber' },
      { label: '3. Tetapkan Kontrol Manusia', sub: 'Pastikan ada data uji & titik review hasil', tag: 'Anti-Hype', tone: 'emerald' },
    ],
  },
  'guide-2': {
    kind: 'compare',
    title: 'Panduan Cepat Temperature & Efisiensi Token',
    caption: 'Sesuaikan Temperature dengan jenis tugas serta ringkas prompt untuk menghemat kuota token.',
    columns: [
      { heading: 'Temperature Rendah (0.0 - 0.2)', badge: 'Presisi & Data', tone: 'sky', points: ['Ekstrak faktur, tabel, atau format JSON', 'Jawaban konsisten & minim variasi kata'] },
      { heading: 'Temperature Tinggi (0.7 - 1.0)', badge: 'Eksplorasi Ide', tone: 'amber', points: ['Brainstorming judul, slogan, sudut pandang', 'Padatkan prompt tanpa basa-basi agar hemat token'] },
    ],
  },
  'guide-3': {
    kind: 'flow',
    title: 'Formula Calibrated Grounding Anti-Halusinasi',
    caption: 'Pasang pagar sumber dan klausul ketidakpastian agar AI tidak mengarang jawaban.',
    steps: [
      { label: '1. Kunci Sumber Resmi', sub: 'Lampirkan PDF/teks rujukan di awal prompt', tag: 'Grounding', tone: 'sky' },
      { label: '2. Tambah Klausul Jujur', sub: '"Jawab tidak ditemukan jika absen dari sumber"', tag: 'Anti-Tebak', tone: 'amber' },
      { label: '3. Verifikasi Fakta Kritis', sub: 'Cek ulang angka, pasal UU & tautan eksternal', tag: 'Akurat', tone: 'emerald' },
    ],
  },
  'guide-4': {
    kind: 'flow',
    title: 'Protokol Anonimisasi PII Sebelum Prompting',
    caption: 'Samarkan identitas pribadi dan rahasia perusahaan sesuai UU PDP sebelum mengirim ke Cloud AI.',
    steps: [
      { label: '1. Deteksi Data Sensitif', sub: 'Tandai NIK, gaji, alamat, kontak & nomor rekening', tag: 'Identifikasi', tone: 'rose' },
      { label: '2. Ganti Kode Samaran', sub: 'Ubah jadi [Karyawan-01], [Vendor-A], [Nominal-X]', tag: 'Sanitasi', tone: 'amber' },
      { label: '3. Olah & Kembalikan Lokal', sub: 'Proses draf di AI lalu isi identitas asli secara offline', tag: 'Patuh UU PDP', tone: 'emerald' },
    ],
  },
  'guide-5': {
    kind: 'flow',
    title: 'Checklist Kerja 30 Detik Berbasis 4D',
    caption: 'Jalankan audit cepat dari Delegasi hingga Diligence sebelum mengirim output AI ke atasan/klien.',
    steps: [
      { label: 'Delegation & Description', sub: 'Tugas layak AI & brief konteks/format jelas', tag: 'Sebelum Kirim', tone: 'sky' },
      { label: 'Discernment (Cek Fakta)', sub: 'Audit angka, logika & asumsi di hasil draf', tag: 'Sesudah Output', tone: 'amber' },
      { label: 'Diligence (Tanggung Jawab)', sub: 'Bebas bocor PII & siap dipertanggungjawabkan', tag: 'Finalisasi', tone: 'emerald' },
    ],
  },
  'guide-6': {
    kind: 'flow',
    title: 'Anatomi Effective Prompting (Few-Shot + Guardrail)',
    caption: 'Gabungkan target audiens, 2-3 contoh pola (Few-Shot), dan larangan negatif agar hasil seragam.',
    steps: [
      { label: '1. Audiens & Tujuan', sub: 'Tetapkan siapa pembaca & ukuran panjang output', tag: 'Arah Jelas', tone: 'sky' },
      { label: '2. Beri 2-3 Contoh (Few-Shot)', sub: 'Tunjukkan pola Input -> Kategori yang diinginkan', tag: 'Kunci Pola', tone: 'amber' },
      { label: '3. Tambah Larangan Negatif', sub: 'Batasi kata/asumsi terlarang -> output konsisten', tag: 'Siap Pakai', tone: 'emerald' },
    ],
  },
  'guide-7': {
    kind: 'pillars',
    title: 'Struktur 5 Blok Formula Lengkap RCTF-A',
    caption: 'Susun prompt kerja profesional secara berurutan dari Role hingga Aim agar minim revisi.',
    items: [
      { label: 'R · Role & C · Context', sub: 'Peran ahli + situasi & batasan data kerja', tag: 'Fondasi', tone: 'sky' },
      { label: 'T · Task', sub: 'Kata kerja perintah spesifik & langkah evaluasi', tag: 'Aksi Inti', tone: 'amber' },
      { label: 'F · Format', sub: 'Bentuk tabel/JSON/poin & batas panjang', tag: 'Struktur', tone: 'emerald' },
      { label: 'A · Aim', sub: 'Tujuan akhir & standar keputusan yang disasar', tag: 'Target Mutu', tone: 'amber' },
    ],
  },
  'guide-8': {
    kind: 'flow',
    title: 'SOP Perbaikan Prompt Berisiko Tinggi (4D + RCTF-A)',
    caption: 'Ubah perintah yang terlalu berisiko ("ambil keputusan") menjadi perintah bantu analisis.',
    steps: [
      { label: '1. Cek Batas Delegation', sub: 'Hindari menyuruh AI memutus kontrak/skor mutlak', tag: 'Audit D1', tone: 'rose' },
      { label: '2. Revisi Task & Format', sub: 'Minta matriks bukti + skor draf + catatan risiko', tag: 'Ubah RCTF-A', tone: 'amber' },
      { label: '3. Keputusan Tetap di Manusia', sub: 'Manajer/tim meninjau bukti sebelum memutuskan', tag: 'Human Control', tone: 'emerald' },
    ],
  },
  'guide-9': {
    kind: 'flow',
    title: 'Alur Kerja Google Gemini: Deep Research -> Canvas',
    caption: 'Gabungkan riset bersitasi, data @Drive, dan penyuntingan split-view di Canvas.',
    steps: [
      { label: '1. Deep Research', sub: 'Kumpulkan temuan pasar & tautan sumber resmi', tag: 'Riset Web', tone: 'sky' },
      { label: '2. Tarik @Drive / Docs', sub: 'Padukan referensi internal tanpa copy-paste manual', tag: 'Workspace', tone: 'amber' },
      { label: '3. Poles di Canvas', sub: 'Revisi bagian proposal langsung lalu ekspor ke Docs', tag: 'Kolaborasi', tone: 'emerald' },
    ],
  },
  'guide-10': {
    kind: 'compare',
    title: 'Pemisahan Ruang Kerja & Privasi di ChatGPT',
    caption: 'Gunakan Projects untuk memisahkan klien/divisi dan pilih mode chat sesuai sensitivitas data.',
    columns: [
      { heading: 'Projects + Custom Instructions', badge: 'Kerja Berkelanjutan', tone: 'emerald', points: ['1 Project = 1 Klien/Proyek terisolasi', 'Simpan file referensi & aturan nada tetap', 'Gunakan Canvas untuk revisi paragraf/kode'] },
      { heading: 'Temporary Chat & Kontrol Memori', badge: 'Data Sensitif', tone: 'amber', points: ['Pakai Temporary Chat untuk topik lepas sensitif', 'Matikan opsi latihan model pada pengaturan data', 'Tetap sanitasi PII sebelum mengunggah file'] },
    ],
  },
  'guide-11': {
    kind: 'flow',
    title: 'Alur Projects + Artifacts pada Anthropic Claude',
    caption: 'Muat dokumen konteks besar di Project, atur Style, lalu bangun hasil interaktif di Artifacts.',
    steps: [
      { label: '1. Siapkan Project 200K+', sub: 'Unggah panduan data & instruksi gaya (Style)', tag: 'Konteks Utuh', tone: 'amber' },
      { label: '2. Aktifkan Extended Thinking', sub: 'Validasi alur analisis angka sebelum merender UI', tag: 'Penalaran', tone: 'sky' },
      { label: '3. Render di Artifacts', sub: 'Tinjau komponen/dasbor interaktif di panel kanan', tag: 'Live Preview', tone: 'emerald' },
    ],
  },
  'guide-12': {
    kind: 'flow',
    title: 'Alur Audit Dokumen Terikat Sumber (NotebookLM)',
    caption: 'Bandingkan versi kebijakan secara akurat dengan sitasi klik langsung ke kutipan asli.',
    steps: [
      { label: '1. Unggah Sumber Saja', sub: 'Masukkan SOP Lama, SOP Baru & regulasi terkait', tag: 'Sumber Terkunci', tone: 'sky' },
      { label: '2. Tanya Perbandingan', sub: 'Minta tabel perbedaan pasal + aturan jawab tak tahu', tag: 'Grounded Query', tone: 'amber' },
      { label: '3. Klik Sitasi [1] [2]', sub: 'Verifikasi kutipan halaman asli lalu simpan Note', tag: 'Terverifikasi', tone: 'emerald' },
    ],
  },
  'guide-13': {
    kind: 'flow',
    title: 'Alur Blueprint: AI Studio -> PRD -> Structured Output',
    caption: 'Turunkan ide fitur menjadi PRD jelas dan skema JSON ketat sebelum Build Mode.',
    steps: [
      { label: '1. System Instructions + Temp 0.1', sub: 'Kunci peran arsitek & stabilitas jawaban', tag: 'Workbench', tone: 'sky' },
      { label: '2. Susun PRD Terstruktur', sub: 'Definisikan User Flow, batasan Scope & kriteria lulus', tag: 'Blueprint', tone: 'amber' },
      { label: '3. Kunci Skema JSON & Build', sub: 'Ekspor format JSON siap API -> prototipe web', tag: 'Produksi', tone: 'emerald' },
    ],
  },
  'guide-14': {
    kind: 'flow',
    title: 'Pola Koneksi MCP Aman (Least Privilege + Elicitation)',
    caption: 'Batasi ruang lingkup baca terlebih dahulu dan wajibkan jeda izin sebelum aksi tulis.',
    steps: [
      { label: '1. Scope Folder Read-Only', sub: 'Izinkan baca folder proyek spesifik, bukan seluruh akun', tag: 'Least Privilege', tone: 'sky' },
      { label: '2. Isolasi Konten Luar', sub: 'Tolak perintah tersembunyi dari isi email/dokumen', tag: 'Anti-Injection', tone: 'rose' },
      { label: '3. Jeda Konfirmasi (Write)', sub: 'Wajib persetujuan manusia sebelum kirim/ubah data', tag: 'Elicitation', tone: 'emerald' },
    ],
  },
  'guide-15': {
    kind: 'flow',
    title: 'Pola Penulisan SKILL.md yang Hemat & Tajam',
    caption: 'Optimalkan frontmatter YAML agar Skill terpanggil tepat tanpa salah sasaran (Trigger Hygiene).',
    steps: [
      { label: '1. Frontmatter + Negative Trigger', sub: 'Tulis kapan Skill aktif & kapan TIDAK boleh aktif', tag: 'Tier 1 (~100 Token)', tone: 'emerald' },
      { label: '2. Body SOP Langkah Jelas', sub: 'Tulis prosedur ringkas + format output konsisten', tag: 'Tier 2 (On-Demand)', tone: 'amber' },
      { label: '3. Lampirkan Template/Skrip', sub: 'Panggil aset pendukung hanya saat tugas dieksekusi', tag: 'Tier 3 (Eksekusi)', tone: 'sky' },
    ],
  },
  'guide-16': {
    kind: 'pillars',
    title: 'Checklist Tata Kelola 4 Poin Sebelum Pasang Plugin',
    caption: 'Audit penerbit, izin akses, tabrakan perintah, dan isolasi akun sebelum menyetujui plugin tim.',
    items: [
      { label: '1. Verifikasi Penerbit', sub: 'Pastikan sumber resmi & reputasi developer teraudit', tag: 'Supply-Chain', tone: 'sky' },
      { label: '2. Cek Least Privilege', sub: 'Tolak plugin yang meminta akses penuh Gmail/Drive', tag: 'Izin Minimal', tone: 'rose' },
      { label: '3. Atur Namespace', sub: 'Gunakan prefix perintah agar /slash tidak bentrok', tag: 'Organisasi', tone: 'amber' },
      { label: '4. Uji Sandbox & Review', sub: 'Tes di akun terpisah lalu audit izin secara berkala', tag: 'Governance', tone: 'emerald' },
    ],
  },
  'guide-17': {
    kind: 'flow',
    title: 'Strategi Stack Multi-Model Hemat Biaya & Bebas Lock-In',
    caption: 'Padukan model open-weight privat, router API fallback, dan alat spesialis sesuai tugas.',
    steps: [
      { label: '1. Pisahkan Jalur Tugas', sub: 'Rutin/sensitif -> Open-Weight (Qwen); kompleks -> Router', tag: 'Efisiensi', tone: 'sky' },
      { label: '2. Pasang Fallback & Budget', sub: 'OpenRouter cegah downtime & batasi biaya bulanan', tag: 'Resiliensi', tone: 'amber' },
      { label: '3. Alat Spesialis + Audit', sub: 'Google Flow/Muse untuk visual, Duck.ai untuk cepat anonim', tag: 'Fleksibel', tone: 'emerald' },
    ],
  },
  'guide-18': {
    kind: 'flow',
    title: 'Alur Produktivitas Harian Human-in-the-Loop',
    caption: 'Biarkan AI menyiapkan draf di tabel/dokumen, lalu manusia memeriksa nada dan fakta sebelum kirim.',
    steps: [
      { label: '1. Input Tersanitasi', sub: 'Siapkan kolom metrik tanpa PII sensitif di Sheets', tag: 'Aman UU PDP', tone: 'sky' },
      { label: '2. AI Susun Draf Massal', sub: 'Hasilkan draf masukan terstruktur per baris', tag: '70% Hemat Waktu', tone: 'amber' },
      { label: '3. Review Manusia -> Ekspor', sub: 'Staf cek nada & akurasi sebelum Autocrat kirim PDF', tag: '30% Kendali Mutu', tone: 'emerald' },
    ],
  },
  'guide-19': {
    kind: 'flow',
    title: 'Struktur Brief Proyek Menggunakan Kosakata Kompendium',
    caption: 'Gunakan istilah presisi agar tim teknis & AI memahami arsitektur, evaluasi, dan kontrolnya.',
    steps: [
      { label: '1. Data & Evaluasi', sub: 'Tetapkan Dataset, Validation/Test Split & metrik akurasi', tag: 'Hulu Data', tone: 'sky' },
      { label: '2. Arsitektur Jawaban', sub: 'Pilih Embedding + Vector DB + RAG atau Fine-Tuning', tag: 'Desain LLM', tone: 'amber' },
      { label: '3. Safety & Oversight', sub: 'Antisipasi Hallucination & tetapkan titik Review/Stop', tag: 'Tata Kelola', tone: 'emerald' },
    ],
  },
  'guide-20': {
    kind: 'flow',
    title: 'Alur Audit Stack 2-4 Tool Spesialis Tanpa FOMO',
    caption: 'Gabungkan 2-4 tool gratis/freemium terbaik per alur kerja sambil menjaga cek sumber & lisensi.',
    steps: [
      { label: '1. Riset -> Dokumen', sub: 'Perplexity/Consensus (cek sitasi) -> NotebookLM', tag: 'Akurasi', tone: 'sky' },
      { label: '2. Produksi -> Bahasa', sub: 'Gamma/Canva/Cursor -> LanguageTool/DeepL', tag: 'Eksekusi', tone: 'amber' },
      { label: '3. Audit Paket Gratis', sub: 'Cek watermark, izin rekam rapat, lisensi & kuota', tag: 'Hemat Anggaran', tone: 'emerald' },
    ],
  },
};

export function getLessonDiagram(keyOrModuleId: number | string, sectionIndex = 0): LessonDiagramSpec | undefined {
  return typeof keyOrModuleId === 'string'
    ? LESSON_DIAGRAMS[keyOrModuleId]
    : LESSON_DIAGRAMS[`${keyOrModuleId}-${sectionIndex}`];
}
