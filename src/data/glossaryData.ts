export type GlossaryCategory =
  | 'Fondasi & Mekanisme'
  | 'Prompting & Framework'
  | 'Platform & Builder'
  | 'Agent, MCP & Skill'
  | 'Etika, Privasi & Strategi';

export interface GlossaryTerm {
  id: string;
  term: string;
  aka?: string;
  category: GlossaryCategory;
  definition: string;
  example?: string;
  modules: number[];
}

export const GLOSSARY_CATEGORIES: GlossaryCategory[] = [
  'Fondasi & Mekanisme',
  'Prompting & Framework',
  'Platform & Builder',
  'Agent, MCP & Skill',
  'Etika, Privasi & Strategi',
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // Modul 1
  {
    id: 'ai-winter',
    term: 'AI Winter',
    aka: 'Musim Dingin AI',
    category: 'Fondasi & Mekanisme',
    definition:
      'Periode sejarah ketika pendanaan, riset, dan antusiasme publik terhadap AI merosot tajam karena janji teknologi sebelumnya tidak terpenuhi secara praktis.',
    example: 'Terjadi pada akhir 1970-an dan akhir 1980-an saat Sistem Pakar gagal menangani dunia nyata yang dinamis.',
    modules: [1],
  },
  {
    id: 'sistem-pakar',
    term: 'Sistem Pakar (Expert System)',
    category: 'Fondasi & Mekanisme',
    definition:
      'Pendekatan AI generasi awal berbasis aturan logika statis ("jika X maka Y") yang ditulis manual oleh manusia.',
    example: 'Cocok untuk alur aturan kaku seperti pajak tetap, tetapi rapuh untuk bahasa manusia yang ambigu.',
    modules: [1],
  },
  {
    id: 'deep-learning',
    term: 'Deep Learning',
    category: 'Fondasi & Mekanisme',
    definition:
      'Cabang machine learning menggunakan jaringan saraf tiruan berlapis-lapis yang belajar pola langsung dari data dalam skala besar tanpa aturan manual satu per satu.',
    modules: [1, 2],
  },
  {
    id: 'transformer-self-attention',
    term: 'Transformer & Self-Attention',
    category: 'Fondasi & Mekanisme',
    definition:
      'Arsitektur model tahun 2017 yang memungkinkan AI membaca seluruh konteks kalimat secara paralel dan menilai keterkaitan antarkata dengan mekanisme perhatian mandiri (self-attention).',
    example: 'Membuat AI paham apakah kata "bisa" berarti racun ular atau kemampuan tergantung kata di sekitarnya.',
    modules: [1, 2],
  },
  {
    id: 'rlhf',
    term: 'RLHF',
    aka: 'Reinforcement Learning from Human Feedback',
    category: 'Fondasi & Mekanisme',
    definition:
      'Teknik penyelarasan model menggunakan penilaian manusia untuk melatih model memilih jawaban yang membantu, jujur, dan aman.',
    modules: [1, 2],
  },
  {
    id: 'scaling-laws',
    term: 'Scaling Laws / Big Blob of Compute',
    category: 'Fondasi & Mekanisme',
    definition:
      'Temuan bahwa kemampuan model bahasa meningkat secara konsisten seiring penambahan ukuran parameter, volume data latih, dan daya komputasi.',
    modules: [1],
  },
  {
    id: 'infohazard',
    term: 'Infohazard',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Risiko ketika penyebaran informasi teknis atau panduan berbahaya justru dapat menimbulkan kerugian nyata jika disalahgunakan.',
    modules: [1, 4],
  },
  {
    id: 'narrow-ai',
    term: 'Narrow AI',
    category: 'Fondasi & Mekanisme',
    definition:
      'Sistem AI yang dirancang untuk unggul pada satu tugas spesifik (misalnya deteksi fraud atau klasifikasi gambar), bukan kecerdasan umum lintas bidang.',
    modules: [1],
  },
  {
    id: 'agentic-ai',
    term: 'Agentic AI',
    category: 'Agent, MCP & Skill',
    definition:
      'Sistem AI yang tidak hanya menjawab teks, tetapi mampu merencanakan langkah, memanggil tools eksternal, membaca hasil, dan menjalankan tugas hingga tuntas secara terarah.',
    modules: [1, 14, 15, 16],
  },
  {
    id: 'agentic-arbitrage',
    term: 'Agentic Arbitrage',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Strategi memanfaatkan keunggulan kecepatan dan biaya agen AI pada tugas berulang sambil menanamkan kendali manusia di titik keputusan bernilai tinggi.',
    modules: [1, 18],
  },
  {
    id: 'tabula-rasa',
    term: 'Tabula Rasa',
    category: 'Fondasi & Mekanisme',
    definition:
      'Kondisi awal tanpa pengetahuan bawaan ("kertas kosong"); kontras dengan model AI modern yang sudah membawa bias dan pengetahuan awal dari data pralatih.',
    modules: [1, 3],
  },

  // Modul 2
  {
    id: 'token-tokenisasi',
    term: 'Token & Tokenisasi',
    category: 'Fondasi & Mekanisme',
    definition:
      'Unit pecahan teks (potongan kata, suku kata, atau karakter) yang diproses dan dihitung biayanya oleh LLM.',
    example: 'Rata-rata 100 token setara sekitar 60 hingga 75 kata Bahasa Inggris, atau lebih banyak token untuk Bahasa Indonesia.',
    modules: [2, 3, 17],
  },
  {
    id: 'embeddings-cosine',
    term: 'Embeddings & Cosine Similarity',
    category: 'Fondasi & Mekanisme',
    definition:
      'Representasi makna kata/kalimat sebagai deretan angka vektor; Cosine Similarity mengukur kemiripan sudut antarvektor untuk mencari makna terdekat.',
    modules: [2],
  },
  {
    id: 'autoregresif',
    term: 'Autoregresif',
    category: 'Fondasi & Mekanisme',
    definition:
      'Cara kerja LLM menghasilkan teks satu token demi satu token secara berurutan, di mana setiap token baru bergantung pada semua token sebelumnya.',
    modules: [2, 3],
  },
  {
    id: 'temperature',
    term: 'Temperature',
    category: 'Fondasi & Mekanisme',
    definition:
      'Parameter keacakan prediksi token berikutnya: nilai rendah (0.0 sampai 0.3) menghasilkan jawaban konsisten dan faktual; nilai tinggi (0.7+) lebih kreatif tetapi lebih berisiko melantur.',
    modules: [2, 13],
  },
  {
    id: 'pre-training',
    term: 'Pre-training',
    category: 'Fondasi & Mekanisme',
    definition:
      'Tahap pelatihan awal LLM pada triliunan teks internet untuk mempelajari pola bahasa, tata bahasa, dan pengetahuan umum.',
    modules: [2],
  },
  {
    id: 'sft',
    term: 'SFT (Supervised Fine-Tuning)',
    category: 'Fondasi & Mekanisme',
    definition:
      'Pelatihan lanjutan memakai pasangan instruksi dan jawaban ideal yang dikurasi manusia agar model patuh pada format tanya-jawab.',
    modules: [2],
  },
  {
    id: 'reward-model-alignment',
    term: 'Reward Model & Alignment',
    category: 'Fondasi & Mekanisme',
    definition:
      'Model penilai otomatis dalam proses penyelarasan (alignment) yang memberi skor tinggi pada respons yang aman, sopan, dan relevan.',
    modules: [2, 4],
  },
  {
    id: 'sycophancy',
    term: 'Sycophancy',
    aka: 'Cenderung Menjilat / Setuju Berlebihan',
    category: 'Fondasi & Mekanisme',
    definition:
      'Kecenderungan AI membenarkan asumsi pengguna yang keliru hanya agar terdengar ramah dan menyetujui pendapat pengguna.',
    example: 'Solusinya: minta AI berperan sebagai peninjau kritis atau gunakan persona penguji argumen.',
    modules: [2, 3, 8],
  },
  {
    id: 'verbosity-calibration',
    term: 'Verbosity / Over-Caution / Loose Calibration',
    category: 'Fondasi & Mekanisme',
    definition:
      'Efek samping alignment: jawaban terlalu bertele-tele (verbosity), terlalu takut menjawab topik aman (over-caution), atau nada bicara terlalu yakin padahal tidak pasti (loose calibration).',
    modules: [2, 3],
  },
  {
    id: 'ai-refusal',
    term: 'AI Refusal (Policy vs Capability)',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Penolakan model yang dibedakan menjadi dua: batasan kebijakan keamanan (Policy Refusal) versus keterbatasan teknis atau data model (Capability Limit).',
    modules: [2, 4],
  },
  {
    id: 'on-device-npu',
    term: 'On-Device NPU',
    aka: 'Neural Processing Unit Lokal',
    category: 'Platform & Builder',
    definition:
      'Chip pemroses AI langsung di laptop atau ponsel sehingga inferensi ringan berjalan privat di perangkat tanpa mengirim data ke cloud.',
    modules: [2, 17],
  },

  // Modul 3
  {
    id: 'next-token-prediction',
    term: 'Next-Token Prediction',
    category: 'Fondasi & Mekanisme',
    definition:
      'Mekanisme inti LLM menebak token paling mungkin berikutnya secara statistik, bukan memverifikasi kebenaran fakta ke database pusat.',
    modules: [3, 2],
  },
  {
    id: 'knowledge-cutoff',
    term: 'Knowledge Cutoff & Staleness',
    category: 'Fondasi & Mekanisme',
    definition:
      'Batas waktu terakhir data pelatihan model dikumpulkan, yang menyebabkan pengetahuan AI menjadi usang (stale) untuk peristiwa terbaru tanpa alat pencarian.',
    modules: [3, 12, 13],
  },
  {
    id: 'uneven-coverage-bias',
    term: 'Uneven Coverage & Inherited Bias',
    category: 'Fondasi & Mekanisme',
    definition:
      'Ketimpangan mutu AI antartopik atau bahasa akibat distribusi data latih yang tidak merata serta bias sosial yang ikut terbawa dari internet.',
    modules: [3, 4],
  },
  {
    id: 'source-amnesia',
    term: 'Source Amnesia',
    aka: 'Lupa Sumber Asli',
    category: 'Fondasi & Mekanisme',
    definition:
      'Ketidakmampuan LLM mengingat sumber spesifik suatu klaim karena pengetahuan terkompresi dalam bobot jaringan saraf, sehingga rentan mengarang sitasi palsu.',
    modules: [3, 12],
  },
  {
    id: 'stateless-working-memory',
    term: 'Stateless & Working Memory',
    category: 'Fondasi & Mekanisme',
    definition:
      'Sifat LLM yang tidak menyimpan ingatan antarsesi secara bawaan (stateless); semua konteks hanya hidup sementara di jendela percakapan aktif (working memory).',
    modules: [3, 10],
  },
  {
    id: 'context-window-cliff',
    term: 'Context Window & Cliff',
    category: 'Fondasi & Mekanisme',
    definition:
      'Batas daya ingat obrolan AI (Context Window); Context Window Cliff adalah penurunan tajam akurasi dan kepatuhan instruksi ketika isi prompt mendekati batas kapasitas maksimum.',
    modules: [2, 3, 15],
  },
  {
    id: 'lost-in-the-middle',
    term: 'Lost in the Middle',
    category: 'Fondasi & Mekanisme',
    definition:
      'Fenomena ketika LLM lebih akurat mengingat informasi di awal dan akhir prompt panjang, namun sering melewatkan detail penting di bagian tengah.',
    modules: [3, 8],
  },
  {
    id: 'front-loading',
    term: 'Front-loading',
    category: 'Prompting & Framework',
    definition:
      'Teknik menaruh instruksi paling krusial, tujuan utama, dan batasan wajib di bagian paling awal prompt agar tidak terabaikan.',
    modules: [3, 6],
  },
  {
    id: 'chunking',
    term: 'Chunking',
    category: 'Prompting & Framework',
    definition:
      'Memecah dokumen panjang atau tugas kompleks menjadi potongan kecil terstruktur agar tetap berada di zona perhatian optimal AI.',
    modules: [3, 6, 8],
  },
  {
    id: 'steerability',
    term: 'Steerability',
    category: 'Prompting & Framework',
    definition:
      'Seberapa patuh dan konsisten model mengikuti arahan peran, gaya bahasa, format, dan batasan yang ditetapkan pengguna.',
    modules: [3, 11],
  },
  {
    id: 'reasoning-drift',
    term: 'Reasoning Drift',
    category: 'Fondasi & Mekanisme',
    definition:
      'Pergeseran alur penalaran AI menjauh dari premis atau instruksi awal dalam percakapan panjang multi-giliran.',
    modules: [3, 8],
  },
  {
    id: 'letter-over-spirit',
    term: 'Letter over Spirit',
    category: 'Fondasi & Mekanisme',
    definition:
      'Kecenderungan model mematuhi kata demi kata secara harfiah sambil kehilangan maksud strategis yang sebenarnya diinginkan pengguna.',
    modules: [3],
  },
  {
    id: 'prompt-injection',
    term: 'Prompt Injection',
    category: 'Agent, MCP & Skill',
    definition:
      'Serangan penyisipan instruksi tersembunyi di dalam teks atau dokumen eksternal untuk membajak perilaku model agar mengabaikan aturan sistem.',
    modules: [3, 8, 14, 16],
  },
  {
    id: 'calibrated-trust',
    term: 'Calibrated Trust',
    aka: 'Kepercayaan Terukur',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Menyesuaikan tingkat kepercayaan terhadap keluaran AI secara proporsional: berani mendelegasikan draf cepat, tetapi ketat memverifikasi fakta, angka, dan klaim hukum.',
    modules: [3, 5, 8],
  },
  {
    id: 'klausul-ketidakpastian',
    term: 'Klausul Ketidakpastian',
    aka: 'Jujur Jika Data Tidak Tersedia',
    category: 'Prompting & Framework',
    definition:
      'Instruksi eksplisit di dalam prompt agar AI menjawab "tidak ditemukan dalam dokumen" alih-alih mengarang saat bukti tidak ada.',
    modules: [3, 7, 12],
  },

  // Modul 4
  {
    id: 'ethics-washing',
    term: 'Ethics Washing',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Praktik menampilkan jargon etika AI secara kosmetik untuk pencitraan publik tanpa menerapkan pengamanan teknis atau audit nyata.',
    modules: [4],
  },
  {
    id: 'black-box',
    term: 'Black Box',
    category: 'Fondasi & Mekanisme',
    definition:
      'Sifat model deep learning di mana jalur keputusan internal di balik miliaran parameter sulit ditelusuri manusia secara langsung.',
    modules: [4],
  },
  {
    id: 'uu-pdp-27-2022',
    term: 'UU PDP No. 27/2022',
    aka: 'Data Umum & Spesifik',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Undang-Undang Pelindungan Data Pribadi di Indonesia yang mewajibkan dasar pemrosesan sah dan pengamanan ketat, terutama untuk data spesifik seperti kesehatan, biometrik, dan keuangan.',
    modules: [4, 14, 18],
  },
  {
    id: 'uu-ite-1-2024',
    term: 'UU ITE No. 1/2024',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Regulasi informasi dan transaksi elektronik Indonesia yang mencakup pertanggungjawaban penyebaran informasi elektronik, penipuan digital, dan penyalahgunaan konten.',
    modules: [4],
  },
  {
    id: 'se-menkominfo-9-2023',
    term: 'SE Menkominfo No. 9/2023',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Surat Edaran Etika Kecerdasan Artifisial Indonesia yang menekankan inklusivitas, keamanan, akuntabilitas, dan pengawasan manusia.',
    modules: [4],
  },
  {
    id: 'informed-consent',
    term: 'Informed Consent',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Persetujuan sadar dan eksplisit dari pemilik data atau pengguna setelah memahami tujuan, risiko, dan cara pemrosesan datanya oleh sistem AI.',
    modules: [4],
  },
  {
    id: 'human-in-the-loop',
    term: 'Human-in-the-Loop (HITL)',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Desain alur kerja yang mewajibkan peninjauan dan persetujuan manusia sebelum AI mengeksekusi keputusan berdampak tinggi atau mengirim data keluar.',
    modules: [4, 5, 14, 18],
  },
  {
    id: 'deepfake-voice-cloning',
    term: 'Deepfake & Voice Cloning',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Rekayasa audio, foto, atau video sintetis yang meniru wajah dan suara seseorang secara realistis, berisiko dipakai untuk rekayasa sosial dan penipuan.',
    modules: [4],
  },
  {
    id: 'equality-vs-equity',
    term: 'Equality vs Equity',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Equality memberi alat yang persis sama kepada semua orang, sedangkan Equity menyesuaikan dukungan AI agar kelompok dengan hambatan berbeda tetap mencapai hasil setara.',
    modules: [4],
  },
  {
    id: 'universal-design',
    term: 'Universal Design',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Prinsip merancang produk dan interaksi AI sejak awal agar dapat dipakai oleh sebanyak mungkin pengguna lintas kemampuan dan kebutuhan aksesibilitas.',
    modules: [4],
  },

  // Modul 5
  {
    id: '4d-framework',
    term: '4D Framework',
    aka: 'Delegation, Description, Discernment, Diligence',
    category: 'Prompting & Framework',
    definition:
      'Kerangka kerja kompetensi manusia dalam memakai AI: memutuskan apa yang didelegasikan, mendeskripsikan konteks secara presisi, menilai kritis hasil, dan memvalidasi secara bertanggung jawab.',
    modules: [5, 8],
  },
  {
    id: 'ai-fluency',
    term: 'AI Fluency',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Kecakapan strategis memahami kapan AI tepat dipakai, bagaimana mengarahkannya secara efektif, dan bagaimana memverifikasi mutunya.',
    modules: [5, 18],
  },
  {
    id: 'delegation',
    term: 'Delegation (D1)',
    category: 'Prompting & Framework',
    definition:
      'Tahap pertama 4D Framework: memilah pekerjaan mana yang layak diotomatisasi AI, dikolaborasikan, atau wajib dikerjakan penuh oleh manusia.',
    modules: [5, 8],
  },
  {
    id: 'description',
    term: 'Description (D2)',
    category: 'Prompting & Framework',
    definition:
      'Tahap kedua 4D Framework: menyusun instruksi, peran, target audiens, data rujukan, dan batasan format agar AI memahami standar yang diinginkan.',
    modules: [5, 8],
  },
  {
    id: 'discernment-3p',
    term: 'Discernment (Produk, Proses, Performa)',
    category: 'Prompting & Framework',
    definition:
      'Tahap ketiga 4D Framework: mengaudit mutu keluaran akhir (Produk), memeriksa alur logika AI (Proses), dan mengevaluasi efektivitas interaksi kita (Performa).',
    modules: [5, 8],
  },
  {
    id: 'diligence',
    term: 'Diligence (D4)',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Tahap keempat 4D Framework: memastikan kepatuhan privasi, akurasi fakta, transparansi, dan tanggung jawab profesional sebelum hasil dipublikasikan.',
    modules: [5, 8],
  },
  {
    id: 'impact-implementation-matrix',
    term: 'Impact-Implementation Matrix',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Matriks 2x2 untuk memprioritaskan inisiatif AI berdasarkan dampak bisnis versus kemudahan implementasi.',
    modules: [5, 18],
  },
  {
    id: 'quick-wins',
    term: 'Quick Wins',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Inisiatif AI berdampak tinggi dengan upaya implementasi rendah yang ideal dijadikan proyek percontohan pertama.',
    modules: [5],
  },
  {
    id: 'automation-augmentation-human',
    term: 'Automation vs Augmentation vs Human-Only',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Tiga mode pembagian kerja: Automation (AI mengeksekusi rutin), Augmentation (AI menjadi mitra berpikir manusia), dan Human-Only (empati serta keputusan etis murni manusia).',
    modules: [5, 18],
  },
  {
    id: 'reskilling',
    term: 'Reskilling',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Pembaruan peran dan keterampilan tenaga kerja agar bergeser dari operator tugas berulang menjadi pengarah, kurator, dan auditor alur kerja berbasis AI.',
    modules: [5],
  },

  // Modul 6
  {
    id: 'prompt-naif-vs-terstruktur',
    term: 'Prompt Naif vs Terstruktur',
    category: 'Prompting & Framework',
    definition:
      'Perbedaan instruksi singkat yang ambigu ("buatkan artikel AI") dengan prompt lengkap berisi peran, konteks, batasan, dan format keluaran.',
    modules: [6, 7],
  },
  {
    id: 'batasan-negatif',
    term: 'Batasan Negatif',
    aka: 'Negative Constraints',
    category: 'Prompting & Framework',
    definition:
      'Aturan eksplisit tentang apa yang dilarang muncul dalam respons AI, seperti menghindari jargon, tanpa angka mengarang, atau membatasi panjang paragraf.',
    modules: [6, 7, 8],
  },
  {
    id: 'iterasi-satu-variabel',
    term: 'Iterasi Satu Variabel',
    category: 'Prompting & Framework',
    definition:
      'Disiplin mengubah satu komponen prompt pada satu waktu saat pengujian agar penyebab perubahan kualitas output terukur jelas.',
    modules: [6, 8],
  },
  {
    id: 'few-shot-prompting',
    term: 'Few-Shot Prompting',
    category: 'Prompting & Framework',
    definition:
      'Memberikan 2 sampai 5 contoh input-output nyata di dalam prompt agar model meniru pola format, nada, dan tingkat kedalaman jawaban secara konsisten.',
    modules: [6, 7],
  },
  {
    id: 'iterative-prompting',
    term: 'Iterative Prompting',
    category: 'Prompting & Framework',
    definition:
      'Pendekatan menyempurnakan draf AI melalui siklus umpan balik terarah alih-alih mengharapkan hasil sempurna dalam satu kali kirim.',
    modules: [6, 11],
  },
  {
    id: 'chain-of-thought',
    term: 'Chain-of-Thought (CoT)',
    category: 'Prompting & Framework',
    definition:
      'Meminta AI menguraikan langkah penalaran secara berurutan sebelum menarik kesimpulan akhir untuk menekan kesalahan logika dan hitungan.',
    modules: [6, 8],
  },
  {
    id: 'prompt-chaining',
    term: 'Prompt Chaining',
    category: 'Prompting & Framework',
    definition:
      'Membagi tugas besar menjadi rangkaian beberapa prompt berurutan di mana keluaran tahap pertama menjadi bahan baku tahap kedua.',
    modules: [6, 8, 13],
  },
  {
    id: 'prep-framework',
    term: 'PREP Framework',
    category: 'Prompting & Framework',
    definition:
      'Struktur iterasi lanjutan yang sistematis saat meninjau hasil AI: Point (posisi utama), Reason (alasan), Example (bukti), dan Point ulang sebagai penegasan.',
    modules: [6],
  },

  // Modul 7
  {
    id: 'rctf-a',
    term: 'RCTF-A',
    aka: 'Role, Context, Task, Format, Audience / Action',
    category: 'Prompting & Framework',
    definition:
      'Cetak biru penyusunan prompt profesional yang memisahkan peran ahli AI, latar masalah, tugas spesifik, format output, serta target audiens atau tujuan aksinya.',
    modules: [7, 8, 13],
  },
  {
    id: 'action-aim-vs-audience',
    term: 'Action / Aim vs Audience',
    category: 'Prompting & Framework',
    definition:
      'Komponen A pada RCTF-A: mendefinisikan tujuan bisnis/tindakan yang harus dipicu oleh teks serta siapa pembaca sasarannya agar nada dan detail tepat.',
    modules: [7],
  },
  {
    id: 'placeholder-variabel',
    term: 'Placeholder Variabel',
    category: 'Prompting & Framework',
    definition:
      'Penanda kolom dinamis seperti `[NAMA_PRODUK]` atau `[TARGET_AUDIENS]` agar satu template prompt dapat dipakai berulang oleh tim.',
    modules: [7, 9],
  },
  {
    id: 'shortlist',
    term: 'Shortlist',
    category: 'Prompting & Framework',
    definition:
      'Daftar kandidat atau opsi terbaik hasil penyaringan terstruktur yang siap ditinjau pengambil keputusan akhir.',
    modules: [7],
  },
  {
    id: 'foot-traffic',
    term: 'Foot Traffic',
    category: 'Prompting & Framework',
    definition:
      'Jumlah pengunjung fisik yang datang ke lokasi toko atau gerai pada periode tertentu; contoh kasus kontekstual di latihan prompting.',
    modules: [7],
  },

  // Modul 8
  {
    id: 'peta-3-arah',
    term: 'Peta 3 Arah (4D - RCTF-A - Sifat Mesin)',
    category: 'Prompting & Framework',
    definition:
      'Sintesis yang menghubungkan kerangka berpikir strategis (4D), anatomi prompt (RCTF-A), dan mekanika dasar LLM (token, working memory, sycophancy).',
    modules: [8],
  },
  {
    id: 'matriks-diagnosis-masalah',
    term: 'Matriks Diagnosis Masalah',
    category: 'Prompting & Framework',
    definition:
      'Panduan mencari akar masalah ketika output AI buruk: apakah masalahnya terletak pada konteks kurang, jendela penuh, atau kurangnya batasan verifikasi.',
    modules: [8],
  },

  // Modul 9
  {
    id: 'gems-custom-gem',
    term: 'Gems / Custom Gem',
    category: 'Platform & Builder',
    definition:
      'Asisten AI khusus di ekosistem Gemini yang menyimpan instruksi sistem, persona, dan file rujukan tetap untuk tugas berulang.',
    modules: [9],
  },
  {
    id: 'gemini-canvas',
    term: 'Canvas (Gemini)',
    category: 'Platform & Builder',
    definition:
      'Ruang kerja kolaboratif terpisah di sebelah chat Gemini untuk menyunting dokumen atau kode per bagian secara langsung.',
    modules: [9],
  },
  {
    id: 'deep-research',
    term: 'Deep Research',
    category: 'Platform & Builder',
    definition:
      'Mode riset agen di Gemini yang menyusun rencana penelusuran, membaca banyak sumber web secara bertahap, lalu merangkum laporan lengkap beserta tautan sitasi.',
    modules: [9],
  },
  {
    id: 'deep-think',
    term: 'Deep Think',
    category: 'Platform & Builder',
    definition:
      'Mode penalaran mendalam di Gemini untuk soal logika, matematika, atau strategi kompleks yang membutuhkan waktu berpikir lebih panjang.',
    modules: [9],
  },
  {
    id: 'gemini-live',
    term: 'Gemini Live',
    category: 'Platform & Builder',
    definition:
      'Interaksi suara dan kamera real-time dua arah yang memungkinkan pengguna berdiskusi atau berlatih presentasi secara alami dengan jeda rendah.',
    modules: [9],
  },
  {
    id: 'connected-apps-workspace',
    term: 'Connected Apps (@Workspace)',
    category: 'Platform & Builder',
    definition:
      'Integrasi Gemini dengan Gmail, Drive, Docs, dan Calendar lewat pemicu `@` untuk menarik konteks kerja internal tanpa salin-tempel manual.',
    modules: [9],
  },
  {
    id: 'brand-voice-book',
    term: 'Brand Voice / Brand Book',
    category: 'Platform & Builder',
    definition:
      'Dokumen pedoman gaya bahasa, nilai merek, dan larangan diksi yang diunggah ke Gem atau Custom GPT agar seluruh output komunikasi konsisten.',
    modules: [9, 10],
  },

  // Modul 10
  {
    id: 'chatgpt-projects',
    term: 'Projects (Memori Terisolasi)',
    category: 'Platform & Builder',
    definition:
      'Folder kerja di ChatGPT yang mengelompokkan percakapan, file, dan instruksi khusus sehingga konteks satu proyek tidak bercampur dengan proyek lain.',
    modules: [10],
  },
  {
    id: 'custom-gpts',
    term: 'Custom GPTs',
    category: 'Platform & Builder',
    definition:
      'Asisten buatan khusus di ChatGPT dengan instruksi tetap, basis pengetahuan internal, dan kemampuan tindakan API (Actions).',
    modules: [10],
  },
  {
    id: 'memory-data-controls',
    term: 'Memory & Data Controls',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Pengaturan privasi ChatGPT untuk mengatur memori lintas chat, mode Temporary Chat, dan menonaktifkan pemakaian percakapan sebagai data latih model.',
    modules: [10, 4],
  },
  {
    id: 'quick-search-chatgpt',
    term: 'Quick Search',
    category: 'Platform & Builder',
    definition:
      'Pencarian web cepat di dalam percakapan ChatGPT untuk memverifikasi fakta terkini, harga pasar, atau berita terbaru lengkap dengan tautan rujukan.',
    modules: [10],
  },
  {
    id: 'codex-tasks',
    term: 'Codex / Tasks',
    category: 'Platform & Builder',
    definition:
      'Fitur otomatisasi terjadwal dan agen eksekusi tugas pemrograman di ekosistem OpenAI untuk pekerjaan berulang atau latar belakang.',
    modules: [10],
  },

  // Modul 11
  {
    id: 'claude-artifacts',
    term: 'Artifacts',
    category: 'Platform & Builder',
    definition:
      'Panel pratinjau langsung di Claude untuk merender kode HTML/React, diagram SVG/Mermaid, atau dokumen terstruktur berdampingan dengan chat.',
    modules: [11],
  },
  {
    id: 'extended-thinking',
    term: 'Extended Thinking',
    category: 'Platform & Builder',
    definition:
      'Mode penalaran bertahap pada Claude yang mengalokasikan token berpikir internal sebelum menulis jawaban akhir untuk kasus analisis mendalam.',
    modules: [11],
  },
  {
    id: 'prompt-caching',
    term: 'Prompt Caching',
    category: 'Platform & Builder',
    definition:
      'Mekanisme menyimpan sementara blok konteks statis berukuran besar agar tidak perlu diproses ulang penuh di setiap giliran percakapan.',
    modules: [11, 17],
  },
  {
    id: 'claude-styles',
    term: 'Styles',
    category: 'Platform & Builder',
    definition:
      'Preset gaya penulisan khusus di Claude (seperti Formal, Concise, atau gaya tulis pribadi) untuk menjaga konsistensi nada tanpa mengetik ulang aturan.',
    modules: [11],
  },
  {
    id: 'claude-code',
    term: 'Claude Code',
    category: 'Platform & Builder',
    definition:
      'Agen pemrograman berbasis terminal dari Anthropic yang dapat membaca repositori lokal, menyunting file, dan menjalankan tes dengan izin pengguna.',
    modules: [11, 16],
  },
  {
    id: 'thought-partner',
    term: 'Thought Partner',
    category: 'Platform & Builder',
    definition:
      'Pola kolaborasi di mana Claude dipakai menguji kelemahan argumen, mengeksplorasi skenario tandingan, dan menyusun sintesis bersama pengguna.',
    modules: [11],
  },

  // Modul 12
  {
    id: 'grounded-ai',
    term: 'Grounded AI',
    category: 'Platform & Builder',
    definition:
      'Pendekatan AI seperti NotebookLM yang membatasi jawaban secara ketat hanya pada kumpulan dokumen sumber yang diunggah pengguna.',
    modules: [12],
  },
  {
    id: 'sitasi-terhubung',
    term: 'Sitasi Terhubung ke Sumber',
    category: 'Platform & Builder',
    definition:
      'Tautan angka kutipan yang dapat diklik untuk langsung membuka paragraf asli di dokumen PDF, catatan, atau video rujukan.',
    modules: [12],
  },
  {
    id: 'honest-uncertainty',
    term: 'Honest Uncertainty',
    aka: 'Jujur Jika Data Tidak Tersedia',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Perilaku sistem berbasis sumber untuk mengakui dengan tegas bahwa suatu informasi tidak tercantum di dokumen ketimbang mengisinya dengan tebakan.',
    modules: [12, 3],
  },
  {
    id: 'audio-video-overviews',
    term: 'Audio & Video Overviews',
    category: 'Platform & Builder',
    definition:
      'Fitur NotebookLM yang mengubah dokumen padat menjadi diskusi audio dua host atau ringkasan visual video untuk mempercepat pemahaman materi.',
    modules: [12],
  },
  {
    id: 'mind-maps-notebooklm',
    term: 'Mind Maps',
    category: 'Platform & Builder',
    definition:
      'Visualisasi peta konsep interaktif di NotebookLM untuk melihat hubungan antartopik dari puluhan sumber sekaligus.',
    modules: [12],
  },
  {
    id: 'interactive-mode',
    term: 'Interactive Mode',
    category: 'Platform & Builder',
    definition:
      'Fitur menyela diskusi Audio Overview secara langsung untuk mengajukan pertanyaan lanjutan kepada host AI berbasis sumber yang sama.',
    modules: [12],
  },
  {
    id: 'gamma-slides',
    term: 'Gamma',
    category: 'Platform & Builder',
    definition:
      'Platform penyusun dek presentasi dan halaman web otomatis dari poin-poin ringkasan terverifikasi yang diekspor dari riset NotebookLM.',
    modules: [12, 18, 20],
  },

  // Modul 13
  {
    id: 'prd',
    term: 'PRD (Product Requirements Document)',
    category: 'Platform & Builder',
    definition:
      'Dokumen spesifikasi fitur, alur pengguna, batasan teknis, dan kriteria sukses sebelum membangun prototipe aplikasi AI.',
    modules: [13],
  },
  {
    id: 'structured-outputs',
    term: 'Structured Outputs',
    aka: 'JSON Schema / Pydantic / Zod',
    category: 'Platform & Builder',
    definition:
      'Mekanisme memaksa API model selalu mengembalikan data JSON tervalidasi sesuai skema kolom dan tipe data tertentu agar siap dikonsumsi aplikasi.',
    modules: [13],
  },
  {
    id: 'system-instructions',
    term: 'System Instructions',
    category: 'Prompting & Framework',
    definition:
      'Lapisan instruksi pengembang di Google AI Studio atau API yang menetapkan identitas, aturan ketat, dan format respons sebelum input pengguna masuk.',
    modules: [13],
  },
  {
    id: 'build-mode-aistudio',
    term: 'Build Mode',
    category: 'Platform & Builder',
    definition:
      'Lingkungan pembuat aplikasi web interaktif di Google AI Studio dari deskripsi teks hingga menjadi kode frontend siap uji.',
    modules: [13],
  },
  {
    id: 'google-search-grounding',
    term: 'Google Search Grounding',
    category: 'Platform & Builder',
    definition:
      'Kemampuan API Gemini melakukan pencarian Google Search secara otomatis untuk memvalidasi fakta terkini dan menyertakan tautan sumber.',
    modules: [13],
  },
  {
    id: 'url-context',
    term: 'URL Context',
    category: 'Platform & Builder',
    definition:
      'Fitur model membaca isi halaman web dari URL spesifik yang disertakan dalam permintaan API sebagai konteks rujukan langsung.',
    modules: [13],
  },
  {
    id: 'user-flow-edge-cases',
    term: 'User Flow & Edge Cases',
    category: 'Platform & Builder',
    definition:
      'Pemetaan perjalanan pengguna utama beserta skenario pinggiran seperti input kosong, koneksi putus, atau data tidak sesuai format.',
    modules: [13],
  },
  {
    id: 'vibe-coding',
    term: 'Vibe Coding',
    category: 'Platform & Builder',
    definition:
      'Gaya membangun perangkat lunak dengan mendeskripsikan tujuan dalam bahasa alami ke AI, tetapi tetap wajib dikawal spesifikasi PRD dan pengujian.',
    modules: [13],
  },
  {
    id: 'validation-flow-5-tahap',
    term: 'Validation Flow 5 Tahap',
    category: 'Platform & Builder',
    definition:
      'Alur uji aplikasi di Google AI Studio mulai dari kejelasan skema, respons normal, skenario edge case, evaluasi biaya token, hingga kesiapan rilis.',
    modules: [13],
  },

  // Modul 14
  {
    id: 'mcp',
    term: 'MCP (Model Context Protocol)',
    category: 'Agent, MCP & Skill',
    definition:
      'Protokol terbuka standar ("USB-C untuk AI") yang menghubungkan klien AI dengan server data, basis data, dan tools eksternal secara seragam.',
    modules: [11, 14, 15, 16],
  },
  {
    id: 'elicitation',
    term: 'Elicitation',
    category: 'Agent, MCP & Skill',
    definition:
      'Mekanisme standar di MCP ketika server menghentikan proses sejenak untuk meminta klarifikasi atau persetujuan manusia sebelum aksi berisiko.',
    modules: [11, 14],
  },
  {
    id: 'least-privilege',
    term: 'Least Privilege',
    aka: 'Hak Akses Minimal',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Prinsip keamanan memberikan izin baca/tulis seminimal mungkin kepada agen AI hanya sesuai kebutuhan tugas saat ini.',
    modules: [14, 16, 17],
  },
  {
    id: 'read-only-vs-write-send',
    term: 'Read-Only vs Write/Send',
    category: 'Agent, MCP & Skill',
    definition:
      'Pemisahan tingkat risiko izin tool: operasi baca (`read-only`) relatif aman otomatis, sedangkan aksi ubah atau kirim (`write/send`) wajib dikonfirmasi manusia.',
    modules: [14, 16],
  },
  {
    id: 'indirect-prompt-injection',
    term: 'Indirect Prompt Injection & Untrusted Content',
    category: 'Agent, MCP & Skill',
    definition:
      'Serangan lewat konten eksternal seperti isi email, tiket support, atau halaman web yang dibaca agen AI sehingga memicu pemanggilan tool berbahaya.',
    modules: [14, 16],
  },

  // Modul 15
  {
    id: 'agent-skill-skillmd',
    term: 'Agent Skill (SKILL.md)',
    category: 'Agent, MCP & Skill',
    definition:
      'Berkas panduan prosedural modular (`SKILL.md`) beserta skrip/aset pendukung yang mengajari agen AI menjalankan standar kerja tertentu secara konsisten.',
    modules: [15, 16],
  },
  {
    id: 'frontmatter-metadata',
    term: 'YAML Frontmatter & Metadata',
    category: 'Agent, MCP & Skill',
    definition:
      'Blok YAML di bagian paling atas file `SKILL.md` berisi nama dan deskripsi pemicu kapan agen harus memuat skill tersebut.',
    modules: [15],
  },
  {
    id: 'negative-false-trigger',
    term: 'Trigger Hygiene (Negative & False Trigger)',
    category: 'Agent, MCP & Skill',
    definition:
      'Disiplin menjaga ketepatan pemicu Skill agar tidak salah aktif (False Trigger) dengan menambahkan batasan pengecualian (Negative Trigger) di YAML Frontmatter.',
    modules: [15],
  },
  {
    id: 'progressive-loading',
    term: 'Progressive Loading (Muat Bertahap)',
    category: 'Agent, MCP & Skill',
    definition:
      'Strategi agen membaca metadata singkat semua skill lebih dahulu, lalu baru memuat isi lengkap `SKILL.md` jika relevan agar hemat token.',
    modules: [15],
  },
  {
    id: 'context-bloat',
    term: 'Context Bloat',
    category: 'Agent, MCP & Skill',
    definition:
      'Pembengkakan pemakaian token akibat terlalu banyak instruksi, skema tool, atau dokumentasi dimuat sekaligus hingga menurunkan fokus model.',
    modules: [15, 16],
  },
  {
    id: 'batch-qc-deviasi',
    term: 'Batch & QC Deviasi',
    category: 'Agent, MCP & Skill',
    definition:
      'Pengolahan data massal secara serentak yang dilengkapi pemeriksaan kualitas (Quality Control) otomatis untuk menandai penyimpangan di luar standar.',
    modules: [15],
  },

  // Modul 16
  {
    id: 'plugin-komposit',
    term: 'Plugin Komposit',
    aka: 'Paket Lengkap Siap Pasang',
    category: 'Agent, MCP & Skill',
    definition:
      'Bundel siap pakai yang menyatukan Skills, perintah cepat (slash commands), hooks otomatisasi, dan koneksi MCP server dalam satu paket distribusi.',
    modules: [16],
  },
  {
    id: 'marketplace-verifikasi-penerbit',
    term: 'Marketplace & Verifikasi Penerbit',
    category: 'Agent, MCP & Skill',
    definition:
      'Proses mengaudit reputasi pembuat, kode sumber, serta daftar izin sebelum memasang plugin atau MCP server pihak ketiga ke sistem tim.',
    modules: [16],
  },
  {
    id: 'slash-command-hooks',
    term: 'Slash Command & Hooks',
    category: 'Agent, MCP & Skill',
    definition:
      'Slash Command adalah pemicu perintah manual (misal `/review`), sedangkan Hooks adalah skrip yang berjalan otomatis pada event tertentu seperti sebelum commit.',
    modules: [16],
  },
  {
    id: 'supply-chain-attack',
    term: 'Supply-Chain Attack',
    category: 'Agent, MCP & Skill',
    definition:
      'Risiko keamanan ketika plugin atau dependensi pihak ketiga yang tepercaya disusupi kode berbahaya lewat pembaruan otomatis.',
    modules: [4, 16, 17],
  },
  {
    id: 'tangga-keputusan-arsitektur',
    term: 'Tangga Keputusan Arsitektur',
    category: 'Agent, MCP & Skill',
    definition:
      'Aturan memilih level komponen yang paling sederhana: pakai Prompt biasa jika cukup, naik ke Skill untuk SOP berulang, MCP untuk koneksi sistem, dan Plugin untuk distribusi tim.',
    modules: [16],
  },

  // Modul 17
  {
    id: 'vendor-lock-in',
    term: 'Vendor Lock-in',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Ketergantungan tinggi pada satu penyedia AI sehingga biaya migrasi, format data, atau arsitektur aplikasi sulit dipindahkan ke penyedia lain.',
    modules: [17],
  },
  {
    id: 'open-weights',
    term: 'Open-Weights',
    category: 'Platform & Builder',
    definition:
      'Model AI yang bobot parameternya dipublikasikan sehingga organisasi dapat mengunduh, mengaudit, memodifikasi, dan menjalankannya di server sendiri.',
    modules: [17],
  },
  {
    id: 'self-host-vllm-sglang',
    term: 'Self-Host (vLLM / SGLang)',
    category: 'Platform & Builder',
    definition:
      'Menjalankan model open-weights di infrastruktur GPU internal atau privat memakai inference engine berkecepatan tinggi seperti vLLM atau SGLang.',
    modules: [17],
  },
  {
    id: 'openrouter-fallback',
    term: 'OpenRouter (Fallback Routing & Budget Guard)',
    category: 'Platform & Builder',
    definition:
      'Lapisan router multi-model API yang menyediakan pengalihan otomatis (Fallback Routing) jika satu provider gangguan dan batas anggaran (Budget Guard) agar biaya tidak jebol.',
    modules: [17],
  },
  {
    id: 'flash-vs-frontier',
    term: 'Flash vs Frontier Model',
    category: 'Platform & Builder',
    definition:
      'Strategi routing biaya: memakai model cepat-hemat (Flash/Mini) untuk klasifikasi atau tugas rutin, lalu mengeskalasi hanya kasus rumit ke model Frontier.',
    modules: [17],
  },
  {
    id: 'hybrid-edge-cloud',
    term: 'Hybrid Edge-Cloud',
    category: 'Platform & Builder',
    definition:
      'Arsitektur gabungan yang memproses data sensitif secara lokal di perangkat (edge) dan mengirim tugas berat non-sensitif ke model cloud.',
    modules: [17],
  },
  {
    id: 'secure-vm',
    term: 'Secure VM',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Mesin virtual terisolasi dengan kontrol jaringan dan akses ketat untuk menjalankan agen AI atau model privat tanpa membahayakan sistem utama.',
    modules: [17],
  },
  {
    id: 'rollback',
    term: 'Rollback',
    category: 'Platform & Builder',
    definition:
      'Kemampuan memulihkan sistem, versi model, atau perubahan data kembali ke kondisi stabil sebelumnya jika pembaruan agen AI bermasalah.',
    modules: [17, 16],
  },

  // Modul 18
  {
    id: 'reclaim-the-clock',
    term: 'Reclaim the Clock',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Filosofi menggunakan waktu yang dihemat AI bukan untuk menambah beban kerja kosong, melainkan untuk berpikir strategis, empati manusia, dan peningkatan kualitas hidup.',
    modules: [18],
  },
  {
    id: 'clear-framework',
    term: 'CLEAR Framework',
    category: 'Prompting & Framework',
    definition:
      'Panduan komunikasi dan evaluasi hasil AI yang ringkas: Concise, Logical, Explicit, Adaptive, dan Reflective.',
    modules: [18],
  },
  {
    id: 'over-reliance',
    term: 'Over-reliance',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Ketergantungan berlebihan pada AI tanpa verifikasi sehingga kemampuan berpikir kritis manusia melemah dan kesalahan AI lolos ke produksi.',
    modules: [18, 3, 5],
  },
  {
    id: 'cek-3p-purpose-privacy-design',
    term: 'Cek Keseimbangan 3P (Purpose, Privacy, Design)',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Audit akhir sebelum mengadopsi solusi AI: apakah tujuannya jelas bermanfaat (Purpose), datanya terlindungi (Privacy), dan interaksi manusianya sehat (Design).',
    modules: [18],
  },
  {
    id: 'peta-jalan-30-60-90',
    term: 'Peta Jalan 30-60-90 Hari',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Rencana implementasi bertahap: 30 hari pertama kuasai fondasi & quick wins, 60 hari standardisasi template/skill tim, dan 90 hari integrasi alur terukur.',
    modules: [18],
  },
  {
    id: 'autocrat-sheets-gemini',
    term: 'Autocrat (Sheets + Gemini)',
    category: 'Platform & Builder',
    definition:
      'Studi kasus otomatisasi dokumen massal yang menggabungkan Google Sheets, add-on Autocrat, dan Gemini untuk menghasilkan serta mengirim laporan atau sertifikat rapi.',
    modules: [18],
  },

  // Modul 19 (MAXY AI Compendium: 50 Kosakata AI)
  {
    id: 'compendium-ani-agi',
    term: 'ANI vs AGI',
    aka: 'Artificial Narrow vs General Intelligence',
    category: 'Fondasi & Mekanisme',
    definition:
      'ANI adalah AI khusus untuk satu kelompok tugas nyata (terjemahan, deteksi wajah), sedangkan AGI adalah AI serbaguna yang masih bersifat hipotetis dan belum memiliki kesadaran pribadi.',
    modules: [19, 1],
  },
  {
    id: 'compendium-dataset-label-bias',
    term: 'Dataset, Label & Bias Data',
    category: 'Fondasi & Mekanisme',
    definition:
      'Dataset adalah album contoh data terstruktur; Label adalah nama kategori pada data; Bias Data terjadi bila contoh tidak seimbang sehingga hasil tidak adil bagi kelompok tertentu.',
    modules: [19, 3, 4],
  },
  {
    id: 'compendium-ml-dl-nn',
    term: 'Machine Learning & Neural Network',
    category: 'Fondasi & Mekanisme',
    definition:
      'Machine Learning membuat komputer menemukan pola dari data otomatis, sedangkan Neural Network memproses data lewat jaringan simpul Input, Hidden Layer, hingga Output.',
    modules: [19, 1, 2],
  },
  {
    id: 'compendium-supervised-unsupervised-rl',
    term: 'Supervised, Unsupervised & Reinforcement Learning',
    category: 'Fondasi & Mekanisme',
    definition:
      'Tiga metode pelatihan: Supervised memakai data berlabel, Unsupervised mengelompokkan pola tanpa label, dan Reinforcement belajar lewat penghargaan (+1) atau penalti (-1).',
    modules: [19, 2],
  },
  {
    id: 'compendium-validation-test-inference',
    term: 'Validation Data, Test Data & Inference',
    category: 'Fondasi & Mekanisme',
    definition:
      'Validation Data dipakai menyetel model saat pengembangan, Test Data dipakai menguji jujur di akhir seperti ujian baru, dan Inference menjalankan model terlatih pada input baru.',
    modules: [19],
  },
  {
    id: 'compendium-vector-db-rag',
    term: 'Vector Database & RAG',
    aka: 'Retrieval-Augmented Generation',
    category: 'Platform & Builder',
    definition:
      'Vector Database menyimpan vektor makna (Embedding), sementara RAG mencari potongan dokumen referensi relevan sebelum model menjawab agar tidak mengarang fakta.',
    example: 'Ibarat asisten membuka buku SOP perusahaan lebih dulu sebelum menjawab pelanggan.',
    modules: [19, 12],
  },
  {
    id: 'compendium-fine-tuning',
    term: 'Fine-Tuning',
    category: 'Platform & Builder',
    definition:
      'Pelatihan lanjutan pada model yang sudah ada menggunakan data tambahan spesifik agar lebih mahir pada domain atau gaya keluaran tertentu.',
    modules: [19],
  },
  {
    id: 'compendium-multimodal-nlp-cv',
    term: 'Multimodal AI, NLP & Computer Vision',
    category: 'Platform & Builder',
    definition:
      'Multimodal AI memproses teks, gambar, dan suara sekaligus; NLP fokus pada bahasa manusia; Computer Vision menganalisis objek dan pola di gambar atau video.',
    modules: [19, 9],
  },
  {
    id: 'compendium-speech-tts',
    term: 'Speech Recognition & Text-to-Speech',
    category: 'Platform & Builder',
    definition:
      'Speech Recognition mengubah ucapan suara menjadi teks (fitur dikte), sedangkan Text-to-Speech membacakan teks tertulis menjadi suara digital.',
    modules: [19, 9],
  },
  {
    id: 'compendium-hallucination-explainability',
    term: 'Hallucination & Explainability',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Hallucination adalah klaim AI yang lancar namun keliru atau tanpa bukti; Explainability adalah upaya menelusuri data masukan, fitur, dan alasan di balik keluaran AI.',
    modules: [19, 3, 4],
  },
  {
    id: 'compendium-ai-safety-oversight',
    term: 'AI Safety & Human Oversight',
    category: 'Etika, Privasi & Strategi',
    definition:
      'AI Safety menetapkan batas pengaman agar sistem berjalan sesuai tujuan; Human Oversight memastikan manusia aktif memantau dengan kendali Review dan Stop.',
    modules: [19, 4, 14, 18],
  },

  // Modul 20 (AI Tools Terbaik untuk 20 Bidang · Edisi 2026)
  {
    id: 'tools-academic-research',
    term: 'Academic Research AI (Consensus / Elicit / ResearchRabbit)',
    category: 'Platform & Builder',
    definition:
      'Kumpulan tool khusus penelusuran literatur ilmiah untuk memetakan jejaring paper, merangkum temuan studi, dan menelusuri bukti kutipan akademik.',
    modules: [20],
  },
  {
    id: 'tools-freemium-upgrade-check',
    term: '4 Cek Sebelum Upgrade AI Tools',
    aka: 'Kuota, Ekspor, Lisensi, Wilayah',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Empat syarat evaluasi sebelum beralih dari paket gratis ke berbayar: batas kuota pemakaian, kebebasan ekspor tanpa watermark, izin lisensi komersial, dan ketersediaan wilayah.',
    modules: [20],
  },
  {
    id: 'tools-nocode-builder',
    term: 'No-Code & Web Builder (Lovable / Bolt.new / v0 / Framer)',
    category: 'Platform & Builder',
    definition:
      'Alat bantu berbasis prompt untuk membangun prototipe antarmuka dan aplikasi web cepat, dengan catatan perlu mengecek batas kredit dan fitur ekspor pada paket gratis.',
    modules: [20, 13],
  },
  {
    id: 'tools-meeting-consent',
    term: 'Notulen Rapat AI & Persetujuan Rekam',
    aka: 'Otter.ai / Fireflies.ai / Fathom / tl;dv',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Perkakas transkripsi serta ringkasan rapat daring otomatis yang mewajibkan pemberitahuan dan persetujuan seluruh peserta sebelum merekam percakapan.',
    modules: [20, 4],
  },
  {
    id: 'llm-term',
    term: 'LLM (Large Language Model)',
    aka: 'Model Bahasa AI Besar',
    category: 'Fondasi & Mekanisme',
    definition:
      'Model kecerdasan buatan yang dilatih pada teks dalam jumlah sangat besar untuk memahami instruksi, menjawab pertanyaan, merangkum, dan menyusun teks baru per potongan kata (token).',
    example: 'Contohnya Gemini, ChatGPT, Claude, dan keluarga model terbuka Qwen.',
    modules: [1, 2, 17, 19],
  },
  {
    id: 'pii-privacy',
    term: 'PII (Personally Identifiable Information)',
    aka: 'Data Pribadi Pengenal',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Segala informasi yang dapat mengidentifikasi seseorang secara langsung maupun tidak langsung—seperti nama lengkap, NIK/KTP, nomor HP, alamat rumah, gaji, atau rekam medis—yang wajib disamarkan sebelum masuk ke AI publik.',
    modules: [4, 5, 8, 9, 10, 11, 18],
  },
  {
    id: 'pydantic-zod',
    term: 'Pydantic & Zod (JSON Schema Validation)',
    aka: 'Validasi Struktur Data Pasti',
    category: 'Platform & Builder',
    definition:
      'Pustaka pemrograman (Pydantic di Python, Zod di TypeScript) yang memaksa dan memvalidasi agar keluaran AI selalu mengikuti susunan kolom, tipe data, dan format JSON yang ketat.',
    modules: [13],
  },
  {
    id: 'over-reliance-term',
    term: 'Over-Reliance',
    aka: 'Ketergantungan Berlebih pada AI',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Kebiasaan menyalin langsung jawaban pertama AI tanpa berpikir kritis atau memeriksa fakta, angka, dan kesesuaian konteksnya dengan kondisi nyata.',
    modules: [3, 5, 18],
  },
  {
    id: 'roi-ai-term',
    term: 'ROI (Return on Investment) AI',
    aka: 'Penghematan Bersih Nilai Kerja',
    category: 'Etika, Privasi & Strategi',
    definition:
      'Ukuran jujur manfaat AI yang dihitung dari waktu atau biaya yang benar-benar terhemat setelah dikurangi waktu manusia memeriksa, memperbaiki, dan memverifikasi hasilnya.',
    example: 'Jika AI membuat draf dalam 15 detik tetapi butuh 9,5 jam koreksi dari total 10 jam kerja manual, penghematan bersihnya hanya 0,5 jam.',
    modules: [18],
  },
  {
    id: 'zero-shot-vs-few-shot',
    term: 'Zero-Shot Prompting',
    aka: 'Perintah Langsung Tanpa Contoh',
    category: 'Prompting & Framework',
    definition:
      'Memberikan instruksi langsung ke AI tanpa menyertakan contoh input-output; cocok untuk tugas sederhana, tetapi sering butuh contoh (Few-Shot) bila format dan nada harus ketat.',
    modules: [6],
  },
  {
    id: 'grounding-term',
    term: 'Grounding (Jawaban Terikat Sumber)',
    aka: 'Grounded AI',
    category: 'Fondasi & Mekanisme',
    definition:
      'Teknik mengunci jawaban AI agar hanya bersumber pada dokumen referensi resmi atau hasil pencarian web terverifikasi disertai sitasi, alih-alih mengarang dari ingatan bawaan.',
    modules: [3, 12, 13],
  },
  {
    id: 'background-tasks-mcp',
    term: 'Background Tasks (Tugas Latar Asinkron)',
    category: 'Agent, MCP & Skill',
    definition:
      'Kemampuan konektor (MCP) memproses penarikan data berat berdurasi beberapa menit di latar belakang sambil memberi laporan progres agar layar chat tidak membeku.',
    modules: [14],
  },
  {
    id: 'namespace-prefix-plugin',
    term: 'Namespace / Prefix Plugin',
    aka: 'Penanda Asal Tim',
    category: 'Agent, MCP & Skill',
    definition:
      'Awalan penanda nama tim pada perintah cepat Plugin (misal /hr-cuti atau /fin-audit) agar dua Plugin berbeda dengan nama perintah mirip tidak saling bertabrakan.',
    modules: [16],
  },
];
