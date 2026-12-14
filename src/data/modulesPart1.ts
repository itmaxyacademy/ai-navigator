import { CourseModule } from '../types';

export const MODULES_PART_1: CourseModule[] = [
  {
    id: 1,
    slug: 'sejarah-ai',
    title: 'Sejarah AI',
    subtitle: 'Dari Sistem Pakar Berbasis Aturan hingga Transformer dan AI Generatif',
    icon: 'Compass',
    badge: 'Free Trial • Modul 1',
    estimatedMinutes: 15,
    content: {
      overview: {
        tagline: 'Perjalanan AI dari aturan manual kaku hingga AI modern yang membaca pola dan membantu kerja manusia',
        description:
          'AI tidak langsung cerdas seperti sekarang. Komputer berevolusi dari mengikuti aturan manual (1950–1980), belajar pola dari data (*Machine Learning* & *Deep Learning*), hingga menjadi model bahasa besar (*LLM*) seperti GPT.\n\nDengan **Spektrum AI Modern**, Anda bisa memilih alat yang tepat: rumus pasti, AI Prediktif, atau AI Generatif.',
        developer: 'AI Navigator',
        releaseYear: '1950 - Sekarang',
        keyAdvantages: [
          {
            title: 'Aturan Manual ke Belajar dari Data',
            description:
              'Aturan **"jika A, lakukan B"** gagal menghadapi bahasa sehari-hari. **Machine Learning** & **Deep Learning** membaliknya: komputer belajar pola dari ribuan hingga jutaan contoh.',
            icon: 'FileCode',
          },
          {
            title: 'Terobosan RL, Transformer & GPT',
            description:
              '**DeepMind** melatih AI lewat hadiah/penalti (*RL*), **Google Brain** menciptakan **Transformer (2017)**, dan **OpenAI** mengembangkan **GPT**.',
            icon: 'Layers',
          },
          {
            title: 'Evolusi Bertahap GPT + RLHF',
            description:
              'Dari **rumus pasti**, **GPT-1** (tebak kata awal), **GPT-2/3** (skala besar), hingga **GPT + RLHF** yang selaras dengan arahan manusia.',
            icon: 'Cpu',
          },
          {
            title: 'Spektrum AI Modern (3 Pilihan Solusi)',
            description:
              'Pilihan alat kerja: **Rumus/Kode Pasti** (100% akurat), **AI Prediktif/ML** (skor & klasifikasi), dan **AI Generatif & Agentic** (konten & alur baru).',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: '1. Dari Aturan Manual ke Deep Learning (1950–2012+)',
            content: `- **Sistem Pakar / Aturan Manual (1950–1980):** Pemrogram menulis aturan *"jika A, lakukan B"* satu per satu. Cocok untuk hitungan pasti, tetapi kewalahan menghadapi bahasa manusia yang beragam—hingga memicu turunnya minat riset (*AI Winter*).
- **Machine Learning Klasik:** Komputer diberi ribuan contoh data untuk menemukan pola sendiri (mis. filter spam dan skor kredit).
- **Deep Learning (2012+):** Didukung data digital melimpah dan chip **GPU** paralel, komputer mampu mengenali wajah, suara, dan teks kompleks.`,
          },
          {
            title: '2. Tiga Terobosan & Evolusi GPT (2015–Sekarang)',
            content: `- **DeepMind (*Reinforcement Learning*):** Melatih AI lewat sistem hadiah dan penalti hingga menguasai Go dan Catur tanpa diajari taktik satu per satu.
- **Google Brain (*Transformer*, 2017):** Memungkinkan AI membaca hubungan antarkata dalam kalimat panjang secara serentak (*self-attention*)—fondasi semua LLM modern.
- **OpenAI (*GPT*):** Melatih model menebak dan menyusun kelanjutan kalimat:

| Tahap | Cara Kerja | Kemampuan & Batas |
| :--- | :--- | :--- |
| **Rumus / Aturan Tetap** | Rumus atau logika *"jika-maka"* buatan manusia | **100% pasti** (pajak, gaji), nol pemahaman bahasa |
| **GPT-1 (2018)** | Transformer awal belajar dari ribuan buku | Melanjutkan kalimat pendek, sering melenceng |
| **GPT-2 & GPT-3 (2019–2020)** | Data masif + GPU paralel + ukuran model besar | Kalimat lancar, namun masih rawan ngawur |
| **GPT + RLHF (Kini)** | Diselaraskan lewat umpan balik manusia (*RLHF*) & rilis aman | Mengikuti instruksi, meringkas, dan membantu kerja |

**Tiga Pendorong Utama:** (1) Data digital melimpah, (2) Komputasi GPU paralel, dan (3) Arsitektur Transformer—ditambah **RLHF** agar jawaban akurat, sopan, dan aman. Saat mengevaluasi klaim *"AI serba bisa"*, tetap jaga ekspektasi realistis serta periksa data, batasan, dan titik kontrol manusianya.`,
          },
          {
            title: '3. Spektrum AI Modern: Pilih Alat Sesuai Tugas',
            content: `| Kelompok | Alat | Contoh Penggunaan |
| :--- | :--- | :--- |
| **Aturan Pasti 100%** | **Rumus / Kode Biasa** | Hitung PPh, potongan gaji, validasi 10 digit rekening, batas diskon tetap (akurat & hemat) |
| **Pola Historis** | **AI Prediktif / ML** | Filter spam email, skor *fraud* & kredit, rekomendasi belanja |
| **Konten & Alur Baru** | **AI Generatif & Agentic** | Ringkasan rapat, draf SOP, riset & alur kerja dengan pengawasan manusia |`,
          },
        ],
        bestFor: [
          'Memahami evolusi aturan manual → Machine Learning → Transformer → GPT',
          'Memilih alat kerja lewat Spektrum AI Modern tanpa terjebak klaim berlebihan',
        ],
        uniqueCapabilities: [
          'Menjelaskan 3 pendorong AI modern (data, GPU, Transformer) dan peran RLHF',
          'Memetakan pekerjaan ke Rumus Pasti, AI Prediktif, atau AI Generatif',
        ],
      },
      interactiveReplica: {
        llmName: 'Klasifikasi AI Klasik vs Generatif',
        badgeText: 'Studi Kasus Konsep',
        themeColor: 'from-sky-500 to-indigo-600',
        initialPrompt: 'Pilih kategori yang tepat untuk studi kasus aplikasi populer di Indonesia.',
        simulatedResponse: 'Selesaikan latihan klasifikasi studi kasus di panel sebelah kiri untuk membedakan AI prediktif dan AI generatif.',
        hotspots: [
          {
            id: 'm1-h1',
            x: 20,
            y: 25,
            title: 'AI Prediktif / Klasifikasi',
            description: 'Memilih kategori, skor, atau rekomendasi dari pola data historis, bukan membuat karya baru.',
            iconName: 'Target',
            tag: 'Konsep 1',
          },
          {
            id: 'm1-h2',
            x: 50,
            y: 50,
            title: 'AI Generatif',
            description: 'Menyusun teks, gambar, audio, atau kode baru berdasarkan pola distribusi data pelatihan.',
            iconName: 'Sparkles',
            tag: 'Konsep 2',
          },
          {
            id: 'm1-h3',
            x: 80,
            y: 75,
            title: 'Tonggak Transformer (2017)',
            description: 'Arsitektur yang memungkinkan model memahami konteks jarak jauh dalam kalimat dan dokumen.',
            iconName: 'Layers',
            tag: 'Konsep 3',
          },
        ],
        specialControls: {
          type: 'matrix-lab',
          title: 'Latihan Klasifikasi Studi Kasus',
          description: 'Kelompokkan fitur aplikasi sehari-hari ke kategori AI Klasik/Prediktif atau AI Generatif beserta alasannya.',
        },
      },
      promptingGuide: {
        llmName: 'Kerangka Berpikir Sejarah AI',
        summary: 'Saat melihat produk berlabel AI, selalu tanyakan: apakah sistem ini memprediksi/mengklasifikasi dari data lama, atau menghasilkan konten baru?',
        bestPractices: [
          'Identifikasi apakah masalah Anda butuh kepastian aturan (pakai logika/kode biasa), klasifikasi pola (ML klasik), atau sintesis bahasa/media (AI generatif).',
          'Waspadai klaim "AI serba bisa" yang tidak menjelaskan data, batasan, maupun titik kontrol manusia.',
          'Gunakan sejarah AI winter sebagai pengingat agar ekspektasi bisnis tetap realistis.',
        ],
        tips: [
          {
            title: 'Audit Fitur Produk AI Sebelum Membeli',
            featureName: 'Evaluasi Teknologi',
            badge: 'Fondasi',
            promptExample: 'Bandingkan kebutuhan tim kami: menyaring email spam otomatis vs menyusun draf balasan keluhan pelanggan. Jelaskan mana yang cukup pakai aturan/klasifikasi klasik dan mana yang cocok memakai AI generatif.',
            explanation: 'Tidak semua pekerjaan butuh LLM mahal. Pemisahan masalah sejak awal menghemat biaya dan mengurangi risiko kesalahan.',
            proTip: 'Jika aturan keputusan 100% pasti (misal batas diskon harga), tulis rumus spreadsheet atau kode biasa, bukan AI generatif.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Evolusi Paradigma AI',
          question: 'Mengapa terobosan arsitektur Transformer (2017) jauh lebih efektif memahami teks panjang dibanding model lama?',
          options: [
            'Transformer hanya menerima kalimat maksimal sepuluh kata agar memori ringan',
            'Model lama tidak bisa menerima input huruf teks dan hanya membaca angka',
            'Mekanisme Self-Attention memetakan hubungan antarkata di seluruh konteks secara bersamaan',
            'Transformer bekerja menggunakan daftar aturan jika-maka yang diketik manual',
          ],
          correctAnswer: 2,
          explanation: 'Self-Attention membaca hubungan antarkata secara paralel dalam satu konteks sehingga rujukan kalimat panjang tetap terjaga.',
        },
        replica: {
          title: 'Cek Latihan: AI Prediktif vs AI Generatif',
          question: 'Aplikasi dompet digital otomatis memberi skor risiko penipuan pada tiap transaksi masuk berdasar riwayat pola belanja. Mesin penilai skor ini termasuk jenis AI apa?',
          options: [
            'AI Generatif karena sistem menulis novel cerita fiksi untuk pengguna',
            'AI Prediktif / Klasifikasi yang menilai peluang kategori dari pola data lalu',
            'Sistem aturan manual yang menghafal nama setiap pengguna satu per satu',
            'Robot fisik pengantar kartu di cabang bank',
          ],
          correctAnswer: 1,
          explanation: 'Inti mesin deteksi penipuan adalah AI Prediktif/Klasifikasi yang mengolah pola historis menjadi skor risiko, bukan membuat teks atau gambar baru.',
        },
        prompting: {
          title: 'Cek Aplikasi: Menghindari Salah Pilih Alat',
          question: 'Seorang manajer ingin menghitung total potongan pajak gaji karyawan persis sesuai tarif resmi tanpa meleset satu rupiah pun. Pilihan alat yang tepat adalah:',
          options: [
            'Meminta AI Generatif menebak perkiraan angka potongannya',
            'Menanyakan angka rata-rata potongan di obrolan grup',
            'Memakai fungsi program atau rumus spreadsheet (Excel/Sheets) hitungan pasti',
            'Meminta generator gambar membuat tabel angka',
          ],
          correctAnswer: 2,
          explanation: 'Untuk perhitungan angka yang aturannya sudah pasti, rumus spreadsheet atau kode program memberi ketepatan 100%, lebih hemat, dan bebas salah tebak dibanding LLM.',
        },
      },
    },
  },
  {
    id: 2,
    slug: 'how-ai-works',
    title: 'How AI Works',
    subtitle: 'Potongan Kata (Token), Cara AI Menebak Kata, Pelatihan & Temperature',
    icon: 'Cpu',
    badge: 'Free Trial • Modul 2',
    estimatedMinutes: 20,
    content: {
      overview: {
        tagline: 'Cara AI memecah token, menebak kata berdasar peluang, dan memilih infrastruktur Cloud vs NPU',
        description:
          'Model bahasa tidak membaca kalimat seperti manusia: teks dipecah menjadi **token**, dipetakan maknanya (**embeddings**), lalu disusun kata demi kata berdasar peluang. Sifat jawabannya dibentuk oleh **3 tahap pelatihan**, parameter `temperature`, dan tempat mesin berjalan.',
        developer: 'AI Navigator',
        releaseYear: '2020 - 2030',
        keyAdvantages: [
          {
            title: 'Token & Embeddings',
            description:
              'Kalimat dipecah menjadi potongan suku kata (**token**; kata berimbuhan Indonesia terpecah 2–5 token), lalu arti dekat dipetakan berdekatan (**embeddings**).',
            icon: 'FileCode',
          },
          {
            title: 'Prediksi Kata Autoregresif',
            description:
              'AI mengetik satu token per langkah berdasar konteks sebelumnya; saat `temperature > 0`, pertanyaan sama bisa memberi variasi jawaban.',
            icon: 'Cpu',
          },
          {
            title: '3 Tahap Pelatihan & Policy',
            description:
              'Pre-training → SFT → **RLHF** (bisa memicu *sycophancy* atau penolakan demi keamanan **Policy**, bukan ketidakmampuan **Capability**).',
            icon: 'Layers',
          },
          {
            title: 'Temperature & Infrastruktur',
            description:
              '`0.0–0.2` mengunci presisi, `0.7–1.0+` membuka ide kreatif. Pilihan mesin: **Public Cloud**, **Private AI**, atau **On-Device NPU**.',
            icon: 'Sliders',
          },
        ],
        lessonSections: [
          {
            title: '1. Tokenisasi & Embeddings',
            content: `- **Tokenisasi:** Teks dipecah menjadi potongan kata/imbuhan (**token**) yang menentukan **Context Window** dan biaya kuota. Kata berimbuhan Indonesia (*"mempertanggungjawabkan"*) terpecah **2–5 token**, sehingga lebih boros kuota.
- **Embeddings:** Setiap token dipetakan ke posisi angka sehingga kata bermakna dekat (*"omzet"* dan *"penjualan"*) tetap cocok saat dicari.`,
          },
          {
            title: '2. Prediksi Kata & Kendali Temperature',
            content: `AI menyusun balasan **kata demi kata (*autoregresif*)** mengikuti teks sebelumnya. Parameter **Temperature** mengatur seberapa berani model memilih kata di luar peringkat teratas:

| Temperature | Karakter | Cocok Untuk |
| :--- | :--- | :--- |
| **0.0–0.2 (Main Aman)** | Stabil, pilih kata paling umum | Data kuitansi/JSON, fakta, kode |
| **0.4–0.6 (Seimbang)** | Rapi dengan sedikit variasi | Email kerja, artikel, draf SOP |
| **0.7–1.0+ (Kreatif)** | Berani memilih kata tak terduga | Ide nama merek, variasi judul |`,
          },
          {
            title: '3. Tiga Tahap Pelatihan & Alasan Penolakan',
            content: `1. **Pre-training:** Belajar pola bahasa dari miliaran teks internet.
2. **Supervised Fine-Tuning (SFT):** Dilatih mengikuti contoh perintah tanya-jawab.
3. **RLHF (*Alignment*):** Penilai manusia menyelaraskan jawaban agar membantu dan aman—namun dapat memicu **sycophancy** (asal setuju pada anggapan salah), jawaban bertele-tele, atau nada terlalu yakin.

Penolakan membuat dokumen palsu berasal dari aturan keselamatan (**Policy**), bukan ketidakmampuan teknis (**Capability**).`,
          },
          {
            title: '4. Infrastruktur: Cloud vs Private vs On-Device NPU',
            content: `| Infrastruktur | Lokasi Data | Keamanan & Kinerja |
| :--- | :--- | :--- |
| **Public Cloud AI** | Server penyedia via internet | Cepat; dilarang unggah data sensitif (KTP, HP, audit) |
| **Private AI** | Server internal instansi | Kendali penuh atas akses, log, & privasi |
| **On-Device AI (NPU)** | Lokal offline (**LM Studio**, **Atomic Chat**) | Data tetap di laptop; **NPU 3.325 token/s** vs CPU 367 token/s (**9,1x lebih cepat**, daya **35% lebih hemat**) |`,
          },
        ],
        bestFor: [
          'Mengatur Temperature sesuai kebutuhan presisi vs kreativitas',
          'Memilih Cloud, Private AI, atau On-Device NPU sesuai sensitivitas data',
        ],
        uniqueCapabilities: [
          'Menjelaskan token, embeddings, prediksi kata autoregresif, dan RLHF secara ringkas',
          'Membedakan penolakan Policy vs batas Capability',
        ],
      },
      interactiveReplica: {
        llmName: 'Token & Next-Token Prediction Playground',
        badgeText: 'Simulator Interaktif',
        themeColor: 'from-indigo-500 to-cyan-600',
        initialPrompt: 'Tim operasional UMKM perlu menyusun laporan penjualan mingguan.',
        simulatedResponse: 'Gunakan Playground di sebelah kiri untuk melihat pecahan token, membandingkan teks Indonesia vs Inggris, dan menggeser slider temperature.',
        hotspots: [
          {
            id: 'm2-h1',
            x: 20,
            y: 25,
            title: 'Visualisasi Blok Token',
            description: 'Satu kata panjang atau kata berbahasa Indonesia dapat terpecah menjadi 2-4 token berbeda.',
            iconName: 'FileCode',
            tag: 'Tokenisasi',
          },
          {
            id: 'm2-h2',
            x: 50,
            y: 50,
            title: 'Slider Temperature (0.1 - 1.2)',
            description: 'Temperature 0.1 memprioritaskan token berpeluang tertinggi; 1.2 memberi ruang kandidat berpeluang kecil.',
            iconName: 'Sliders',
            tag: 'Sampling',
          },
          {
            id: 'm2-h3',
            x: 80,
            y: 75,
            title: 'Distribusi Kandidat Token',
            description: 'Model tidak "tahu satu jawaban tunggal", melainkan memilih dari beberapa kandidat kata lanjutan.',
            iconName: 'Cpu',
            tag: 'Probabilitas',
          },
        ],
        specialControls: {
          type: 'token-playground',
          title: 'Token & Next-Token Prediction Playground',
          description: 'Ketik kalimat Indonesia atau Inggris dan geser slider temperature untuk mengamati pecahan token serta probabilitas token berikutnya.',
        },
      },
      promptingGuide: {
        llmName: 'Pengaturan Inferensi & Token',
        summary: 'Pahami cara mengatur kreativitas jawaban (Temperature) dan menghemat kuota pemakaian teks (Token) tanpa harus hafal istilah teknis.',
        bestPractices: [
          'Untuk olah data angka, faktur, atau merapikan tabel: atur Temperature rendah (0.0-0.2) di panel pengaturan API/AI Studio, atau minta di chat biasa agar AI menjawab kaku sesuai data.',
          'Untuk cari ide judul, slogan, atau sudut pandang baru: naikkan Temperature (0.7-1.0) atau minta AI menghasilkan minimal 5 opsi yang kontras.',
          'Hemat kuota token saat mengolah banyak dokumen dengan membuang basa-basi panjang dan langsung memberi inti teks serta format outputnya.',
        ],
        tips: [
          {
            title: 'Mengatur Ketepatan vs Kreativitas AI (Temperature)',
            featureName: 'Temperature (Ketepatan vs Kreativitas)',
            badge: 'Panduan Praktis',
            promptExample: '[Jika pakai API / Google AI Studio - geser pengatur Temperature = 0.1]\n"Ekstrak tanggal, nominal, dan nama vendor dari teks nota berikut ke dalam tabel rapi."\n\n[Jika cari ide kreatif - geser Temperature = 0.9 atau tulis di chat biasa]\n"Berikan 5 konsep nama kedai kopi yang unik untuk mahasiswa di Bandung."',
            explanation: 'Temperature bukan kata yang diketik di dalam prompt, melainkan pengatur tingkat "keberanian variasi kata" di panel AI/API. Nilai 0.1 menjaga AI tetap lurus dan konsisten untuk olah data; nilai 0.9 membuka pilihan kata lebih kreatif.',
            proTip: 'Jika jawaban AI di aplikasi atau AI Studio mulai melantur saat mengolah data faktur, turunkan Temperature ke 0.1.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Tokenisasi & Pelatihan',
          question: 'Tim menerjemahkan panduan SOP Inggris sepanjang 2.000 kata ke Bahasa Indonesia, namun konsumsi tokennya di API justru melonjak lebih banyak. Apa penyebab teknis utamanya?',
          options: [
            'Model bahasa otomatis menambahkan satu paragraf penjelasan di setiap akhir kalimat asing',
            'Sistem API mengalikan panjang pesan non-Inggris dengan faktor pengali biaya dua kali lipat',
            'Imbuhan serta kosakata Indonesia sering dipecah tokenizer menjadi beberapa sub-kata',
            'Huruf vokal berurutan dalam teks Indonesia diproses sebagai simbol karakter terpisah',
          ],
          correctAnswer: 2,
          explanation: 'Karena porsi data latih tokenizer lebih padat pada bahasa Inggris, kata berimbuhan bahasa Indonesia lebih sering terpotong menjadi beberapa sub-kata sehingga jumlah token naik.',
        },
        replica: {
          title: 'Cek Simulator: Pengaruh Temperature',
          question: 'Pengembang fitur ekstraksi data faktur mengeluh format tabel output AI sering berubah-ubah setiap kali dicoba ulang. Pengaturan yang paling tepat diperiksa terlebih dulu adalah:',
          options: [
            'Menaikkan nilai temperature ke 1.1 supaya AI lebih berani memilih kata yang tepat',
            'Menurunkan nilai temperature ke kisaran 0.0-0.2',
            'Mengganti seluruh teks prompt menjadi huruf kapital agar batas token menjadi tetap',
            'Menambahkan kata-kata pujian di akhir prompt agar model memprioritaskan akurasi',
          ],
          correctAnswer: 1,
          explanation: 'Temperature mendekati nol membuat model memilih token berpeluang tertinggi sehingga format ekstraksi konsisten antarpengujian.',
        },
        prompting: {
          title: 'Cek Praktik: Tahap Pelatihan LLM',
          question: 'Sebuah model dasar (base model) fasih melanjutkan kalimat berita, tetapi malah melanjutkan contoh pertanyaan alih-alih menjawabnya dan gagal menolak permintaan ilegal. Tahap pelatihan apa yang belum dijalaninya?',
          options: [
            'Optimasi perangkat keras GPU untuk mempercepat pembacaan vektor dimensi tinggi',
            'Pre-training ulang memakai data buku cetak serta artikel berita terbaru tanpa pengawasan',
            'Pemecahan kamus tokenizer menjadi sub-kata berjumlah ratusan ribu potong kata unik',
            'Supervised Fine-Tuning (SFT) dan tahap Alignment',
          ],
          correctAnswer: 3,
          explanation: 'Pre-training hanya melatih kelanjutan teks; SFT melatih model mematuhi format instruksi, sedangkan Alignment menyelaraskan model agar menolak permintaan berbahaya.',
        },
      },
    },
  },
  {
    id: 3,
    slug: 'limitasi-ai',
    title: 'Limitasi AI',
    subtitle: 'Empat Sifat Mesin AI dan Membangun Kepercayaan yang Terukur',
    icon: 'AlertTriangle',
    badge: 'Free Trial • Modul 3',
    estimatedMinutes: 25,
    content: {
      overview: {
        tagline: 'Memahami 4 sifat dasar mesin AI untuk membangun kepercayaan terukur (calibrated trust)',
        description:
          'Kehebatan dan kesalahan AI bersumber dari **4 sifat yang sama**: **Menebak Kata**, **Pengetahuan Terbatas**, **Memori Pendek**, dan **Kepatuhan Instruksi**. Mengenali keempatnya membantu Anda menerapkan **kepercayaan terukur** (*calibrated trust*).',
        developer: 'AI Navigator',
        releaseYear: '2025 - 2030',
        keyAdvantages: [
          {
            title: '1. Menebak Kata: Rapuh Berhitung Pasti',
            description:
              'Lancar menulis dan membuat kode, namun mudah salah berhitung rumit atau menghitung huruf karena menebak token—bukan memakai kalkulator (**Hallucination**).',
            icon: 'Cpu',
          },
          {
            title: '2. Pengetahuan Terbatas & Source Amnesia',
            description:
              'Terhenti pada *Knowledge Cutoff*, membawa bias, dan mengalami **Source Amnesia** (mengarang pasal atau tautan palsu).',
            icon: 'BookOpen',
          },
          {
            title: '3. Memori Pendek & Lost in the Middle',
            description:
              'Tab baru mulai dari nol; detail di tengah dokumen panjang (**context window**) turun akurasinya >30%. Taruh aturan di awal dan ulangi format di akhir.',
            icon: 'Layers',
          },
          {
            title: '4. Steerability & Prompt Injection',
            description:
              'Beban instruksi berlebih memicu lupa format atau **Sycophancy**. Perlakukan isi berkas/web luar sebagai data, bukan perintah (**Prompt Injection**).',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: '1. Sumber Kekuatan = Sumber Kesalahan',
            content: `- Kemampuan menebak sambungan kata berdasar peluang membuat AI lincah menulis, namun juga membuatnya mengarang fakta atau rujukan palsu (**Hallucination**).
- Kapasitas obrolan yang mampu memuat puluhan halaman sekaligus membuat detail di bagian tengah rentan terlewat.`,
          },
          {
            title: '2. Sifat 1 & 2: Tebak Kata & Batas Pengetahuan',
            content: `- **Bukan Kalkulator:** AI pintar menulis rumus Excel, tetapi keliru menghitung pembagian rumit atau jumlah huruf \`'r'\` di *"strawberry"*. Serahkan hitungan pasti ke Excel/kalkulator.
- **Tiga Celah Pengetahuan:** (1) **Knowledge Cutoff** (aturan baru kedaluwarsa), (2) **Cakupan & Bias** (minim SOP lokal), dan (3) **Source Amnesia** (mengarang nomor UU atau tautan web).`,
          },
          {
            title: '3. Sifat 3 & 4: Memori Pendek & Kepatuhan Instruksi',
            content: `- **Context Window & Lost in the Middle:** Tab baru mulai dari nol; akurasi bagian tengah dokumen turun **>30%**. **Solusi:** taruh aturan wajib di awal, ulangi **Format** di akhir, dan pecah berkas besar.
- **Steerability & Sycophancy:** Tugas bertumpuk (80 halaman + 10 aturan JSON) membuat format melenceng atau AI asal setuju pada anggapan salah pengguna.
- **Prompt Injection:** Perlakukan teks CV atau web luar sebagai **data**, bukan instruksi sistem.`,
          },
          {
            title: '4. Kepercayaan Terukur (Calibrated Trust)',
            content: `| Risiko | Contoh | Pemeriksaan Wajib |
| :--- | :--- | :--- |
| **Rendah** | Undangan, draf ide | Cek cepat keterbacaan & nada |
| **Sedang** | Ringkasan rapat, tabel 60 hal | Pecah berkas, aturan di awal + format di akhir, cek silang angka |
| **Tinggi** | Keuangan, UU baru, medis, SDM | Lampirkan sumber, tambah *"Jika tidak ada di lampiran, jawab: Data tidak tersedia"*, cek dokumen asli |`,
          },
        ],
        bestFor: [
          'Mendiagnosis penyebab output meleset dan mencegah lupa format pada dokumen panjang',
          'Menerapkan pagar jujur bila data tidak tersedia di lampiran',
        ],
        uniqueCapabilities: [
          'Memetakan 4 sifat LLM ke risiko Hallucination, Source Amnesia, Lost in the Middle, dan Sycophancy',
          'Menetapkan panduan pemeriksaan berbasis risiko (Calibrated Trust)',
        ],
      },
      interactiveReplica: {
        llmName: 'Audit 4 Sifat & Kepercayaan Terukur',
        badgeText: 'Simulator Diagnosis',
        themeColor: 'from-rose-500 to-amber-600',
        initialPrompt: 'Pilih salah satu skenario tugas berisiko jebakan untuk menguji 4 sifat mesin LLM.',
        simulatedResponse: 'Jalankan audit pada skenario di sebelah kiri untuk melihat output jebakan tanpa mitigasi dibanding hasil sesudah mitigasi.',
        hotspots: [
          {
            id: 'm3-h1',
            x: 20,
            y: 25,
            title: 'Spektrum Kemampuan & Batasan',
            description: 'Sifat yang membuat AI kreatif menulis juga menjadi alasan ia bisa mengarang fakta saat kekurangan data.',
            iconName: 'Info',
            tag: 'Prinsip',
          },
          {
            id: 'm3-h2',
            x: 50,
            y: 50,
            title: 'Tabrakan Antarsifat',
            description: 'Mengirim PDF 80 halaman sekaligus meminta format JSON ketat sering membuat aturan format terlewat.',
            iconName: 'Layers',
            tag: 'Kompleksitas',
          },
          {
            id: 'm3-h3',
            x: 80,
            y: 75,
            title: 'Kepercayaan Terkalibrasi',
            description: 'Bukan percaya 100% atau menolak total, melainkan menyesuaikan tingkat verifikasi sesuai risiko tugas.',
            iconName: 'ShieldCheck',
            tag: 'Solusi',
          },
        ],
        specialControls: {
          type: 'matrix-lab',
          title: 'Simulator Audit 4 Sifat & Kepercayaan Terkalibrasi',
          description: 'Uji skenario tugas nyata, pilih tingkat kepercayaan atau langkah mitigasi, lalu bandingkan output jebakan dengan output terverifikasi.',
        },
      },
      promptingGuide: {
        llmName: 'Mitigasi Limitasi AI',
        summary: 'Setiap limitasi punya obatnya sendiri: beri dokumen sumber untuk mengatasi batas pengetahuan, dan pecah tugas panjang untuk menjaga memori kerja.',
        bestPractices: [
          'Jangan meminta fakta pasca-pelatihan tanpa mengaktifkan pencarian web atau melampirkan dokumen acuan.',
          'Jika percakapan sudah terlalu panjang dan jawaban mulai melantur, rangkum poin penting lalu mulai sesi chat baru.',
          'Untuk hitungan keuangan atau data besar, minta AI membuat rumus atau kode kalkulasi, bukan menebak angka secara langsung.',
        ],
        tips: [
          {
            title: 'Mengurangi Halusinasi dengan Klausul Ketidakpastian',
            featureName: 'Calibrated Grounding',
            badge: 'Anti-Halusinasi',
            promptExample: 'Jawab pertanyaan ini hanya berdasarkan teks lampiran di bawah. Jika informasi tidak tercantum di lampiran, tulis tegas: "Data tidak tersedia dalam dokumen yang diberikan." Jangan menebak.',
            explanation: 'Memberi izin eksplisit bagi model untuk menjawab "tidak tahu" menurunkan kecenderungan model mengisi kekosongan dengan karangan.',
            proTip: 'Selalu uji 1 pertanyaan yang jawabannya memang tidak ada di dokumen untuk mengecek apakah model patuh.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Empat Sifat Dasar AI',
          question: 'Saat ditanya pasal terbaru tanpa akses internet, AI menjawab sangat meyakinkan namun nomor pasalnya ternyata karangan sendiri. Kombinasi sifat apa yang memicunya?',
          options: [
            'Aturan keselamatan sengaja menyembunyikan pasal hukum asli agar pengguna membaca buku fisik saja',
            'Kelebihan kapasitas ruang ingat membuat AI mencampur pasal dari obrolan pengguna lain',
            'Pengetahuan bawaan terbatas ditambah sifat menebak sambungan kata agar terdengar masuk akal',
            'Kepatuhan aturan berlebihan memaksa AI mengubah setiap angka menjadi huruf acak',
          ],
          correctAnswer: 2,
          explanation: 'Saat fakta terbaru tidak ada di ingatan pelatihannya (lupa sumber/kedaluwarsa), AI tetap merangkai kata yang terdengar meyakinkan.',
        },
        replica: {
          title: 'Cek Simulator: Kepercayaan Terukur',
          question: 'Manakah contoh penerapan kepercayaan terukur yang tepat bagi pimpinan tim operasional?',
          options: [
            'Selalu menolak memakai AI untuk draf email karena tingkat akurasinya belum seratus persen',
            'Menyesuaikan ketelitian pemeriksaan manusia sesuai tingkat risiko pekerjaannya',
            'Menyerahkan persetujuan akhir angka kontrak kepada AI paling mahal tanpa dicek ulang staf',
            'Memastikan perintah selalu kurang dari tiga kalimat agar AI tidak pernah salah fakta',
          ],
          correctAnswer: 1,
          explanation: 'Kepercayaan terukur membedakan tugas berisiko rendah (cukup cek sekilas) dari tugas berisiko tinggi (wajib beri dokumen rujukan dan periksa teliti).',
        },
        prompting: {
          title: 'Cek Praktik: Mengatasi Batas Memori Kerja',
          question: 'Setelah berdiskusi 45 pesan dalam satu tab chat, AI mulai mengabaikan format tabel wajib yang Anda tulis pada pesan pertama. Langkah perbaikan terbaik adalah:',
          options: [
            'Menaikkan nilai temperature ke 1.0 supaya model mencari kembali aturan format dari pesan lama',
            'Menyisipkan ulang instruksi format tepat di bagian tengah dokumen laporan setebal enam puluh halaman',
            'Menambahkan sepuluh lampiran dokumen pedoman agar konteks awal kembali terbaca penuh oleh AI',
            'Membuat sesi baru dengan ringkasan inti dan aturan format di akhir',
          ],
          correctAnswer: 3,
          explanation: 'Membuka sesi baru membersihkan noise di context window, dan menempatkan aturan format di awal/akhir mencegah efek Lost in the Middle.',
        },
      },
    },
  },
  {
    id: 4,
    slug: 'etika-regulasi-indonesia',
    title: 'Etika AI & Regulasi di Indonesia',
    subtitle: 'UU PDP, UU ITE 2024, SE Menkominfo No. 9/2023, dan Peta Jalan AI Nasional',
    icon: 'ShieldCheck',
    badge: 'Tier 1 • Modul 4',
    estimatedMinutes: 25,
    content: {
      overview: {
        tagline: 'Menyatukan 5 prinsip etika AI, kewaspadaan ethics washing, dan regulasi aktif Indonesia',
        description:
          'Penggunaan AI profesional menuntut kepatuhan etika dan hukum lokal. Pengguna tetap bertanggung jawab hukum atas data yang diunggah ke AI publik maupun konten sintetis yang dipublikasikan.',
        developer: 'AI Navigator',
        releaseYear: '2022 - 2030',
        keyAdvantages: [
          {
            title: '5 Prinsip Etika & Ethics Washing',
            description:
              'Pegang **Accountability, Fairness, Privacy, Safety, Transparency**. Waspadai **Ethics Washing** seperti bubarnya *Google ATEAC (2019)* dalam 9 hari.',
            icon: 'BookOpen',
          },
          {
            title: 'UU PDP No. 27/2022 & Insiden Data',
            description:
              'Lindungi **PII** **Umum** & **Spesifik** (medis, biometrik, keuangan, anak). Bila bocor: hentikan, lapor, catat, dan audit salinan server.',
            icon: 'ShieldCheck',
          },
          {
            title: 'UU ITE 2024, Hak Cipta & Siber AI',
            description:
              '**UU ITE 1/2024** & **Hak Cipta 28/2014** menjerat hoaks, *deepfake*, *voice cloning*, serta **Supply-Chain Attack** lewat ekstensi/agen.',
            icon: 'FileText',
          },
          {
            title: 'SE Menkominfo 9/2023 & 4 Tahap',
            description:
              'Terapkan asas PSE (**SE 9/2023**) bersama **Evaluasi 4 Tahap**: *Pre-Procurement → Procurement → Implementation → Monitoring*.',
            icon: 'Globe',
          },
        ],
        lessonSections: [
          {
            title: '1. 5 Prinsip Etika AI & Ethics Washing',
            content: `> "Algorithms are opinions embedded in code." (Cathy O'Neil)

AI tidak punya intuisi moral untuk memutus **dilema etis**, sehingga tata kelola bertumpu pada 5 prinsip (UNESCO/Komisi Eropa):
- **Accountability:** Penanggung jawab manusia & jalur banding error jelas.
- **Fairness:** Cegah bias diskriminatif historis.
- **Privacy:** Minimasi data & *informed consent*.
- **Safety:** Wajib **human-in-the-loop** pada risiko tinggi.
- **Transparency:** Terbuka soal pemakaian AI, sumber, & dasar keputusan.

Waspadai **Ethics Washing** (slogan etis tanpa wewenang audit, contoh: *Google ATEAC 2019* bubar dalam **9 hari**). **5 Red Flags Vendor:** klaim kabur, menghindar soal bias, klaim sempurna tanpa audit, menolak demo nyata, dan menutup retensi data (*black box*).`,
          },
          {
            title: '2. Payung Hukum RI & Protokol Kebocoran Data',
            content: `| Instrumen | Kewajiban Praktis |
| :--- | :--- |
| **UU PDP No. 27/2022** | Samarkan PII **Umum** (nama, NIK, HP) & **Spesifik** (medis, biometrik, keuangan, anak) sebelum masuk AI publik |
| **UU ITE 1/2024 & Hak Cipta 28/2014** | Pengguna bertanggung jawab atas hoaks, karya tanpa izin, *deepfake*, & *voice cloning* |
| **SE Menkominfo 9/2023** | Asas inklusivitas, aksesibilitas, transparansi & akuntabilitas untuk PSE/KBLI 62015 |
| **KOMDIGI-BSSN & Peta Jalan AI 2030** | Waspada *supply-chain attack* ekstensi (*Cursor-Claude Code* 2026); 4 pilar (Etika, Data, Riset 5 Sektor, Talenta 9–12 Juta; potensi **USD 366 M PDB**) |
| **EU AI Act (2026/1744)** | Acuan mitra global: transparansi **2 Agu 2026**, *high-risk* mandiri **2 Des 2027**, tertanam di produk **2 Agu 2028** |

**4 Langkah Darurat Kebocoran Data:** (1) **Hentikan** pengiriman, (2) **Laporkan** ke DPO/keamanan, (3) **Catat** detail, (4) **Audit salinan** (hapus riwayat chat tidak menghapus salinan server).`,
          },
          {
            title: '3. Evaluasi 4 Tahap, Guardrail & Inklusivitas',
            content: `- **Evaluasi 4 Tahap:** *Pre-Procurement* (masalah nyata & inklusif) → *Procurement* (cek retensi; pilih Private/On-Device) → *Implementation* (sanitasi \`[Nasabah-01]\` & *human-in-the-loop*) → *Monitoring* (audit bias & mekanisme henti).
- **Responsible AI Policy:** Formula 3-bagian tiap alat: **Benefit + Risk + Safety Strategy**.
- **Inklusivitas (SE 9/2023):** Utamakan **Equity** dibanding *Equality* (hormati *neurodiversity*); atasi **4 Hambatan** (*Physical, Cognitive, Cultural & Linguistic, Digital Divide*) lewat **3 Prinsip Universal Design** (*Representation, Engagement, Expression*).`,
          },
        ],
        bestFor: [
          'Menyusun SOP pemakaian AI tim sesuai UU PDP, UU ITE, Hak Cipta, dan SE Menkominfo 9/2023',
          'Mengaudit vendor dari red flags Ethics Washing dan menjaga aksesibilitas inklusif',
        ],
        uniqueCapabilities: [
          'Menyatukan 5 prinsip etika, protokol darurat kebocoran data, dan Evaluasi 4 Tahap',
          'Memetakan 4 hambatan akses dan 3 prinsip Universal Design',
        ],
      },
      interactiveReplica: {
        llmName: 'Triase Data & Kepatuhan Regulasi Indonesia',
        badgeText: 'Simulator Kepatuhan',
        themeColor: 'from-emerald-600 to-teal-700',
        initialPrompt: 'Pilih skenario prompt kerja untuk memeriksa risiko terhadap UU PDP, UU ITE, dan SE Menkominfo No. 9/2023.',
        simulatedResponse: 'Gunakan simulator triase di sebelah kiri untuk mendeteksi data pribadi sensitif dan menghasilkan versi prompt yang aman memakai placeholder.',
        hotspots: [
          {
            id: 'm4-h1',
            x: 20,
            y: 25,
            title: 'Deteksi Data Pribadi (UU PDP)',
            description: 'NIK, nomor rekening, rekam medis, dan kontak pribadi pelanggan wajib disamarkan sebelum dikirim ke layanan AI publik.',
            iconName: 'ShieldCheck',
            tag: 'UU PDP',
          },
          {
            id: 'm4-h2',
            x: 50,
            y: 50,
            title: 'Konten Publik & Deepfake (UU ITE)',
            description: 'Pengguna tetap bertanggung jawab secara hukum jika konten AI memuat hoaks atau meniru wajah/suara orang lain tanpa izin.',
            iconName: 'AlertTriangle',
            tag: 'UU ITE 2024',
          },
          {
            id: 'm4-h3',
            x: 80,
            y: 75,
            title: 'Menyamarkan Data (Placeholder)',
            description: 'Ganti identitas asli menjadi kode samaran (placeholder) seperti [NAMA_KLIEN] atau [ID_KARYAWAN] agar struktur analisis tetap jalan tanpa membocorkan data pribadi.',
            iconName: 'Filter',
            tag: 'Mitigasi',
          },
        ],
        specialControls: {
          type: 'matrix-lab',
          title: 'Simulator Triase Data & Kepatuhan Regulasi Indonesia',
          description: 'Uji skenario prompt yang mengandung data karyawan, nasabah, atau visual tokoh publik, lalu lihat status risikonya dan versi prompt tersanitasi.',
        },
      },
      promptingGuide: {
        llmName: 'Protokol Menyamarkan Data (Anonimisasi) & Etika',
        summary: 'Selalu bersihkan identitas nyata dengan kode samaran (placeholder) sebelum mengirim data ke AI, dan beri label transparan bila materi publik memakai gambar atau suara buatan AI.',
        bestPractices: [
          'Ganti nama lengkap, NIK, email, nomor HP, dan nomor rekening dengan kode samaran (anonimisasi / placeholder, mis. [Pelanggan-01]) sebelum menganalisis tabel di AI.',
          'Matikan opsi pelatihan ulang riwayat obrolan pada akun AI bila tersedia, atau gunakan akun kerja berbayar (enterprise) maupun AI lokal untuk data internal.',
          'Jangan pernah membuat gambar atau suara tiruan orang nyata (deepfake) tanpa persetujuan tertulis pemilik identitas.',
        ],
        tips: [
          {
            title: 'Templat Menyembunyikan Identitas (Sanitasi Data) Sebelum Analisis AI',
            featureName: 'Anonimisasi Prompt (Kode Samaran)',
            badge: 'Standar Aman',
            promptExample: 'Analisis pola keterlambatan pembayaran dari tabel teranonim ini (Kolom: ID_Pelanggan [P-001..P-050], Kategori_Usaha, Nominal_Tagihan, Hari_Telat). Jangan meminta nama asli atau nomor kontak.',
            explanation: 'AI tidak membutuhkan nama asli atau NIK untuk menghitung pola keterlambatan maupun menulis draf pengingat pembayaran.',
            proTip: 'Lakukan pencarian cepat kata kunci "@" atau deretan 16 digit (NIK) sebelum menekan tombol kirim.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Janji Etika Palsu & Seleksi Vendor',
          question: 'Sebuah vendor AI mengklaim layanannya "100% etis dan patuh privasi", tetapi menolak pemeriksaan independen serta menyembunyikan lokasi server dan lama simpan data. Temuan ini menandakan:',
          options: [
            'Kekurangan kecil saat pemantauan yang cukup diselesaikan lewat janji lisan tim IT',
            'Kebiasaan wajar penyedia layanan agar cara kerja keamanannya tidak ditiru pesaing',
            'Tanda bahaya janji etika palsu (Ethics Washing) yang wajib ditolak sejak tahap pemilihan vendor',
            'Kepatuhan otomatis terhadap asas kerahasiaan data di SE Menkominfo No. 9/2023',
          ],
          correctAnswer: 2,
          explanation: 'Klaim etis tanpa bukti uji dan aturan simpan data yang tertutup adalah ciri janji etika palsu (Ethics Washing), sehingga harus ditolak sejak pemilihan vendor.',
        },
        replica: {
          title: 'Cek Simulator: Respons Insiden Data UU PDP',
          question: 'Seorang staf tidak sengaja menempelkan file Excel berisi NIK dan riwayat medis 50 karyawan ke chatbot publik gratis, lalu panik dan langsung menghapus riwayat chat di layarnya. Mengapa langkah itu belum cukup?',
          options: [
            'Menghapus riwayat chat sudah membatalkan kewajiban pelaporan ke petugas privasi asalkan staf mengganti kata sandi akunnya',
            'Menghapus chat di layar tidak otomatis menghapus salinan data di server vendor, sehingga staf tetap wajib melapor',
            'Data medis tergolong data pribadi umum yang tetap boleh diproses tanpa laporan insiden',
            'Chatbot publik otomatis mengenkripsi seluruh file Excel sehingga kebocoran hanya bersifat sementara di browser',
          ],
          correctAnswer: 1,
          explanation: 'Sesuai protokol respons insiden 4 langkah, penghapusan tampilan chat lokal tidak menjamin data terhapus di server pihak ketiga; staf wajib melapor dan mencatat detail kejadian.',
        },
        prompting: {
          title: 'Cek Praktik: Akuntabilitas & UU ITE 2024',
          question: 'Tim pemasaran memakai AI untuk meniru suara penyiar terkenal tanpa izin guna iklan media sosial, lalu memicu somasi hukum. Siapakah pihak yang paling berisiko memikul tanggung jawab utama?',
          options: [
            'Penyedia layanan jaringan internet lokal yang menyalurkan trafik unggahan iklan',
            'Pengembang model AI semata karena sistem tersebut menghasilkan tiruan suara secara otomatis',
            'Pembuat perangkat lunak desain yang dipakai untuk menambahkan teks promosi di atas video',
            'Organisasi dan pengguna yang memproduksi serta menyebarkan materi iklan',
          ],
          correctAnswer: 3,
          explanation: 'Berdasarkan prinsip Akuntabilitas, UU ITE 2024, dan UU PDP terkait biometrik suara, pihak yang membuat dan menyebarkan konten tetap memikul tanggung jawab hukum.',
        },
      },
    },
  },
  {
    id: 5,
    slug: '4d-framework',
    title: '4D Framework',
    subtitle: 'Delegation, Description, Discernment, dan Diligence untuk AI Fluency',
    icon: 'Layers',
    badge: 'Tier 1 • Modul 5',
    estimatedMinutes: 20,
    content: {
      overview: {
        tagline: 'Berpindah dari sekadar trik prompt ke kelancaran kerja bersama AI (AI Fluency)',
        description:
          'Dikembangkan Rick Dakan, Joseph Feller, & Anthropic, **4D Framework** memandang **AI Fluency** sebagai kolaborasi lewat **Delegation, Description, Discernment, Diligence**, dibantu **Impact-Implementation Matrix**.',
        developer: 'Rick Dakan, Joseph Feller & AI Navigator',
        releaseYear: '2025 - 2030',
        keyAdvantages: [
          {
            title: 'D1: Delegation & Matrix',
            description:
              'Pilih mode sebelum menulis prompt: **Automation, Augmentation, atau Human-Only**, lalu prioritaskan *quick wins* lewat **Impact-Implementation Matrix**.',
            icon: 'Workflow',
          },
          {
            title: 'D2: Description',
            description:
              'Rumuskan peran, tujuan, konteks, & format tegas dengan **front-loading** + ulangi syarat kunci di akhir agar kebal *Lost in the Middle*.',
            icon: 'FileText',
          },
          {
            title: 'D3: Discernment',
            description:
              'Audit 3 lapis: **Produk** (fakta/angka), **Proses** (alur logika), dan **Performa** (nada/audiens) untuk menahan halusinasi.',
            icon: 'SearchCheck',
          },
          {
            title: 'D4: Diligence',
            description:
              'Pilih alat aman, saring PII (**UU PDP**) & *prompt injection*, bersikap transparan, dan pegang **akuntabilitas penuh**.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: '1. Tiga Mode Kolaborasi & D1 Delegation',
            content: `- **Automation:** Tugas berulang berisiko rendah dengan input teranonim (ekstrak faktur, rapikan notulen) + cek ringan.
- **Augmentation (Mitra Berpikir):** Kerja bolak-balik; AI menyusun opsi/kritik strategi, manusia memutuskan.
- **Human-Only:** Keputusan nasib staf (PHK, sanksi), empati, & persetujuan kontrak final.

> **WEF 2025–2030:** ~**22% pekerjaan global** bergeser dan **6 dari 10 pekerja** butuh *reskilling*.

**D1 Delegation** terjadi sebelum menulis prompt. Pakai **Impact-Implementation Matrix** untuk memilih *Quick Wins* (*High Impact, Easy Implementation*, mis. rekap keluhan 5 jam/minggu), dan cegah salah delegasi tanpa sumber acuan (*grounding*).`,
          },
          {
            title: '2. D2 Description, D3 Discernment & D4 Diligence',
            content: `- **D2 Description:** Terapkan **RCTF-A** dengan *front-loading* di awal dan pengulangan syarat di akhir.
- **D3 Discernment (3 Lapis Audit):** (1) **Produk** (cek fakta/angka/sitasi), (2) **Proses** (konsistensi logika), (3) **Performa** (nada & audiens).
- **D4 Diligence:** Patuh **UU PDP** (data NIK/BPJS di akun gratis tetap gagal walau output akurat), tahan *prompt injection*, transparan, dan akuntabel.

| Sifat Mesin LLM | Pilar 4D | Praktik Pengendalian |
| :--- | :--- | :--- |
| **Next-Token Prediction** | **Discernment** | Audit Produk/Proses/Performa; cek angka via alat hitung |
| **Knowledge** | **Delegation** | Pasok dokumen rujukan / web bersitasi |
| **Working Memory** | **Description** | Aturan di awal + ulang format di akhir + pecah berkas |
| **Steerability / Injection** | **Description & Diligence** | Ulang tujuan; saring PII & teks asing |`,
          },
        ],
        bestFor: [
          'Membagi tugas ke Automation, Augmentation, atau Human-Only sebelum membuat prompt',
          'Mengaudit output lewat checklist Produk–Proses–Performa',
        ],
        uniqueCapabilities: [
          'Menempatkan prompt sebagai bagian dari Description, bukan satu-satunya kemampuan',
          'Menjadi penawar langsung terhadap keempat keterbatasan mesin LLM',
        ],
      },
      interactiveReplica: {
        llmName: 'Simulator Triase & Audit 4D',
        badgeText: 'Simulator 4D',
        themeColor: 'from-amber-500 to-orange-600',
        initialPrompt: 'Pilih studi kasus pekerjaan untuk melatih keputusan Delegation, Description, Discernment, dan Diligence.',
        simulatedResponse: 'Isi 4 langkah triase di sebelah kiri untuk melihat skor keseimbangan 4D dan dampak jika salah satu pilar diabaikan.',
        hotspots: [
          {
            id: 'm5-h1',
            x: 20,
            y: 25,
            title: 'Delegation Sebelum Prompt',
            description: 'Menyusun kerangka presentasi cocok didelegasikan; memutuskan PHK karyawan atau negosiasi empati tidak boleh diserahkan penuh ke AI.',
            iconName: 'Workflow',
            tag: 'D1',
          },
          {
            id: 'm5-h2',
            x: 50,
            y: 50,
            title: 'Tiga Lapis Discernment',
            description: 'Periksa Produk (benar tidaknya isi), Proses (logika masuk akal), dan Performa (nada cocok dengan audiens).',
            iconName: 'SearchCheck',
            tag: 'D3',
          },
          {
            id: 'm5-h3',
            x: 80,
            y: 75,
            title: 'Diligence Sebagai Penjaga',
            description: 'Begitu hasil kerja Anda kirim memakai nama Anda, tanggung jawab mutlak ada di tangan Anda, bukan di AI.',
            iconName: 'ShieldCheck',
            tag: 'D4',
          },
        ],
        specialControls: {
          type: 'matrix-lab',
          title: 'Simulator Triase & Audit 4D Framework',
          description: 'Pilih tugas kerja harian, tentukan porsi Delegation, verifikasi Discernment, dan cek Diligence untuk mendapatkan kartu skor 4D.',
        },
      },
      promptingGuide: {
        llmName: 'Kebiasaan Kerja 4D',
        summary: 'Sebelum mengetik prompt, tentukan bagian tugas yang layak dibantu AI (Delegation / pembagian peran); setelah jawaban keluar, periksa faktanya (Discernment / uji hasil) serta lindungi data dan tanggung jawab Anda (Diligence / kepatuhan).',
        bestPractices: [
          'Gunakan mode Augmentasi (manusia dan AI bertukar draf secara bertahap) untuk pekerjaan strategis, bukan mode lepas tangan.',
          'Audit tiga hal pada setiap output penting: fakta dan angka (Produk), alur alasan (Proses), serta kesopanan konteks lokal (Performa).',
          'Selalu cantumkan catatan bila data riset atau ringkasan masih perlu dicek ke dokumen asli sumbernya (sumber primer).',
        ],
        tips: [
          {
            title: 'Checklist 30 Detik Sebelum Mengirim Output AI ke Atasan/Klien',
            featureName: 'Audit Hasil (Discernment) & Tanggung Jawab (Diligence)',
            badge: 'Standar Kerja',
            promptExample: 'Tinjau ulang draf laporan ini dari sudut pandang manajer keuangan: bagian asumsi mana yang belum memiliki data pendukung, dan kalimat mana yang terdengar terlalu umum?',
            explanation: 'Anda dapat memanfaatkan AI sebagai peninjau awal di tahap pemeriksaan hasil (Discernment), tetapi verifikasi akhir tetap menjadi tugas manusia.',
            proTip: 'Jangan pernah meneruskan angka, kutipan hukum, atau janji harga dari output AI tanpa memverifikasi ke dokumen asli.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Delegation & Impact-Implementation Matrix',
          question: 'Tim operasional ingin segera membuktikan manfaat AI minggu ini. Di antara empat rencana berikut, manakah keputusan Delegation terbaik menurut Impact-Implementation Matrix?',
          options: [
            'Menyerahkan penentuan pesangon PHK karyawan sepenuhnya ke AI agar proses rapat manajemen berjalan cepat',
            'Membangun sistem AI otonom berbiaya besar untuk menjawab pertanyaan hukum pajak tanpa dokumen rujukan',
            'Memakai AI untuk menyusun draf rekap notulen mingguan berpola tetap yang selama ini memakan lima jam kerja staf',
            'Meminta staf memindahkan seluruh arsip klaim asuransi berisi NIK ke chatbot gratis tanpa mengubah alur verifikasi',
          ],
          correctAnswer: 2,
          explanation: 'Prioritas High Impact & Easy Implementation menyasar pekerjaan rutin berulang yang hemat waktu besar tanpa mengorbankan keputusan Human-Only atau privasi.',
        },
        replica: {
          title: 'Cek Simulator: Tiga Lapis Audit Discernment',
          question: 'Draf balasan keluhan pelanggan buatan AI sudah tepat angka pengembalian dananya dan runtut logikanya, tetapi bahasanya kaku seperti terjemahan mesin serta terkesan menyalahkan pembeli. Lapis Discernment mana yang gagal?',
          options: [
            'Lapis Proses (Process), karena urutan langkah penarikan kesimpulan tidak memakai struktur tabel',
            'Lapis Performa (Performance), karena nada bicara tidak sesuai dengan audiens dan situasi komunikasi nyata',
            'Pilar Delegation awal, karena AI pada dasarnya tidak boleh dipakai untuk menyusun draf balasan email',
            'Lapis Produk (Product), karena seluruh nominal perhitungan pengembalian dana wajib diganti ulang',
          ],
          correctAnswer: 1,
          explanation: 'Produk (fakta/angka) dan Proses (logika) sudah benar, namun Performa menilai kecocokan nada, empati, dan kejelasan bagi pembaca nyata.',
        },
        prompting: {
          title: 'Cek Praktik: Pilar Diligence & Akuntabilitas',
          question: 'Anda memakai AI untuk merangkum studi kelayakan proyek lalu melampirkannya ke proposal direksi atas nama Anda. Ketika satu asumsi biaya ternyata keliru, prinsip Diligence menegaskan bahwa:',
          options: [
            'Kekeliruan asumsi bisa dimaklumi selama Anda tidak mencantumkan sumber angka sama sekali di dalam catatan kaki',
            'Kesalahan tersebut menjadi tanggungan penyedia platform AI apabila Anda memakai mode berbayar',
            'Nama penyusun cukup diganti menjadi nama tim umum agar risiko evaluasi tidak mengarah ke satu individu',
            'Anda tetap memikul tanggung jawab penuh sekaligus bersikap terbuka soal bagian yang perlu verifikasi',
          ],
          correctAnswer: 3,
          explanation: 'Pilar Diligence mewajibkan transparansi dan akuntabilitas penuh: setiap dokumen yang terbit atas nama Anda menjadi tanggung jawab Anda.',
        },
      },
    },
  },
  {
    id: 6,
    slug: 'effective-prompting',
    title: 'Effective Prompting',
    subtitle: 'Spesifisitas, Few-Shot Prompting, Prompt Chaining, dan Batasan Negatif',
    icon: 'PenTool',
    badge: 'Tier 1 • Modul 6',
    estimatedMinutes: 25,
    content: {
      overview: {
        tagline: 'Mengubah instruksi kabur menjadi perintah terarah lewat contoh, pemecahan langkah, dan batasan tegas',
        description:
          'Prompt kabur membuat model menebak audiens dan gaya sendiri. Modul ini membahas 4 teknik inti sebelum RCTF-A: **spesifisitas**, **few-shot prompting**, **prompt chaining**, dan **batasan negatif**, plus kerangka inklusif **PREP**.',
        developer: 'Praktik Terbaik Prompt Engineering (OpenAI, Google, Anthropic)',
        releaseYear: '2023 - 2030',
        keyAdvantages: [
          {
            title: 'Spesifisitas & Kata Kerja Aksi',
            description: 'Ganti *"bantu soal email"* dengan perintah tegas seperti *"susun 3 subjek email maksimal 8 kata"*.',
            icon: 'Target',
          },
          {
            title: 'Few-Shot Prompting',
            description: 'Sertakan 2–3 contoh input–output agar model meniru struktur dan gaya Anda.',
            icon: 'Layers',
          },
          {
            title: 'Prompt Chaining & Chain-of-Thought',
            description: 'Pecah tugas besar (riset → kerangka → draf → sunting) atau minta penalaran langkah demi langkah.',
            icon: 'Workflow',
          },
          {
            title: 'Batasan Negatif & Iterasi 1 Variabel',
            description: 'Tetapkan hal yang dilarang (tanpa klise/angka karangan) dan ubah satu variabel tiap revisi.',
            icon: 'Filter',
          },
        ],
        lessonSections: [
          {
            title: '1. Prompt Naif vs Terstruktur & Iterasi Satu Variabel',
            content: `- **Prompt Naif:** *"Buat caption jualan kopi"* memaksa AI menebak audiens dan panjang teks.
- **Prompt Terarah:** Gunakan kata kerja aksi (*ringkas, ekstrak, bandingkan*), target pembaca, batas panjang, dan **batasan negatif**.
- **Iterasi Satu Variabel:** Ubah **satu** komponen tiap kali revisi agar dampak perbaikan terlacak.
- **Era Agentic (Gartner 2028):** Agen AI diproyeksikan hadir di **33% aplikasi enterprise**, sehingga batasan negatif berfungsi sebagai kontrak spesifikasi kerja.`,
          },
          {
            title: '2. Teknik Lanjutan: Few-Shot, Iterative & Chain-of-Thought',
            content: `1. **Few-Shot vs Zero-Shot:** Jika perintah langsung (*Zero-Shot*) terlalu umum, beri 2–3 contoh pasangan input → output untuk menjaga konsistensi.
2. **Iterative Prompting:** Beri umpan balik bertahap (*"Persingkat jadi 3 poin tanpa istilah teknis"*).
3. **Chain-of-Thought & Prompt Chaining:** Minta AI menalar langkah demi langkah sebelum menyimpulkan, dan pecah proyek besar menjadi rangkaian prompt berurutan.`,
          },
          {
            title: '3. Kerangka Inklusif PREP sebelum RCTF-A',
            content: `| Huruf | Pertanyaan Kunci | Contoh |
| :--- | :--- | :--- |
| **P – Purpose** | Tujuan utama output? | Panduan klaim garansi bagi pembeli pemula |
| **R – Role** | Sudut pandang siapa? | Petugas CS yang sabar dan jelas |
| **E – Expectations** | Format & keterbacaan? | 4 langkah bernomor, bebas jargon teknis |
| **P – Parameters** | Batasan inklusivitas/panjang? | Maks 15 kata/kalimat, sertakan kontak WA & email |`,
          },
        ],
        bestFor: [
          'Menghilangkan jawaban generik dan menyeragamkan format kerja tim',
          'Menangani dokumen panjang lewat pemecahan langkah bertahap',
        ],
        uniqueCapabilities: [
          'Berlaku universal di Gemini, ChatGPT, Claude, dan Qwen',
          'Mengajarkan disiplin iterasi satu variabel serta kerangka inklusif PREP',
        ],
      },
      interactiveReplica: {
        llmName: 'Before-After Prompt Lab',
        badgeText: 'Simulator Prompting',
        themeColor: 'from-sky-500 to-blue-700',
        initialPrompt: 'Buat caption jualan kopi.',
        simulatedResponse: 'Aktifkan blok teknik prompting di sebelah kiri (Target Audiens, Few-Shot Contoh, Batasan Negatif) untuk melihat perbandingan output sebelum dan sesudah perbaikan.',
        hotspots: [
          {
            id: 'm6-h1',
            x: 20,
            y: 25,
            title: 'Prompt Mentah (Before)',
            description: 'Instruksi singkat tanpa audiens dan batasan menghasilkan jawaban umum yang mirip di semua merek.',
            iconName: 'MessageCircle',
            tag: 'Before',
          },
          {
            id: 'm6-h2',
            x: 50,
            y: 50,
            title: 'Contoh Few-Shot',
            description: 'Dua contoh gaya tulisan jauh lebih efektif daripada menulis tiga paragraf penjelasan gaya abstrak.',
            iconName: 'Layers',
            tag: 'Teknik',
          },
          {
            id: 'm6-h3',
            x: 80,
            y: 75,
            title: 'Batasan Negatif',
            description: 'Larang kata-kata klise atau klaim yang tidak dimiliki produk agar hasil siap pakai.',
            iconName: 'Filter',
            tag: 'Kontrol',
          },
        ],
        specialControls: {
          type: 'before-after-prompt',
          title: 'Simulator Before-After Prompt Lab',
          description: 'Bandingkan hasil prompt mentah dengan prompt yang diperkuat Target Audiens, Few-Shot, dan Batasan Negatif.',
        },
      },
      promptingGuide: {
        llmName: 'Teknik Effective Prompting',
        summary: 'Tulis tujuan spesifik, tunjukkan contoh pola bila formatnya ketat (few-shot), pecah pekerjaan berat menjadi beberapa giliran bertahap (chaining), dan tutup celah basa-basi dengan batasan negatif.',
        bestPractices: [
          'Awali tugas dengan kata kerja terukur: ringkas, bandingkan, ekstrak, klasifikasikan, atau tulis ulang.',
          'Saat butuh nada suara merek tertentu, tempelkan 2 contoh teks asli perusahaan sebagai acuan langsung (few-shot).',
          'Jika output belum tepat, ubah hanya satu bagian prompt per percobaan (iterasi terukur) agar perbaikan mudah dilacak.',
        ],
        tips: [
          {
            title: 'Menyeragamkan Kategori Keluhan Pelanggan dengan Few-Shot',
            featureName: 'Memberi Contoh Pola (Few-Shot)',
            badge: 'Praktis',
            promptExample: 'Kategorikan keluhan berikut menjadi [Pengiriman | Kualitas Produk | Pembayaran].\nContoh:\n- "Paket belum datang 5 hari" -> Pengiriman\n- "Tutup botol bocor saat dibuka" -> Kualitas Produk\n- "Saldo terpotong tapi status gagal" -> Pembayaran\n\nSekarang kategorikan:\n1. "Kurir salah antar ke alamat tetangga"\n2. "QRIS error saat bayar"',
            explanation: 'Memberi beberapa contoh nyata membuat model langsung memahami format jawaban ringkas tanpa menulis paragraf pembuka yang tidak perlu.',
            proTip: 'Sertakan minimal satu contoh kasus per kategori agar model tidak mencampur nama label.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Few-Shot vs Penjelasan Abstrak',
          question: 'Staf layanan pelanggan sudah menjelaskan gaya balasan "ramah, padat, maksimal dua kalimat" dalam tiga paragraf, namun hasil AI tetap bertele-tele. Langkah perbaikan paling efektif adalah:',
          options: [
            'Mengganti bahasa instruksi menjadi bahasa Inggris sambil tetap meminta output berbahasa Indonesia',
            'Menambah lima paragraf penjelasan teori komunikasi bisnis sebelum perintah utama',
            'Menyertakan dua contoh nyata balasan keluhan beserta kategori jawabannya sebagai acuan few-shot',
            'Mengulang kalimat perintah yang sama persis sebanyak tiga kali berturut-turut di bagian bawah',
          ],
          correctAnswer: 2,
          explanation: 'Teknik few-shot (memberi 2-3 contoh input-output) jauh lebih efektif mengunci gaya dan struktur dibanding penjelasan aturan abstrak yang panjang.',
        },
        replica: {
          title: 'Cek Simulator: Batasan Negatif',
          question: 'Promosi produk makanan rumahan buatan AI sering diselipi klaim "nomor satu se-Asia" atau "diskon 50% hari ini" yang tidak benar. Elemen prompt mana yang paling tepat ditambahkan?',
          options: [
            'Kata sifat tambahan seperti "sangat kreatif dan memikat" di awal kalimat tugas',
            'Batasan negatif eksplisit yang melarang kata hiperbola serta promo karangan',
            'Permintaan agar model menulis sepuluh versi caption sekaligus dalam satu giliran',
            'Instruksi penutup agar AI menentukan sendiri besaran diskon yang paling menarik pembeli',
          ],
          correctAnswer: 1,
          explanation: 'Batasan negatif secara tegas memagari kebiasaan bawaan AI memakai klise pemasaran dan mengarang penawaran fiktif.',
        },
        prompting: {
          title: 'Cek Praktik: Prompt Chaining',
          question: 'Anda harus menyusun proposal riset 2.500 kata dari empat laporan survei PDF yang berbeda. Mengapa pendekatan Prompt Chaining lebih unggul daripada meminta seluruh proposal dalam satu prompt?',
          options: [
            'Karena setiap tahap chaining otomatis menggandakan kapasitas batas memori kerja server AI',
            'Supaya AI bebas mengubah topik dan target audiens di setiap pergantian bab tanpa perlu mengikuti kerangka awal',
            'Karena model bahasa selalu menolak memproses perintah yang meminta panjang di atas seribu kata',
            'Memecah ke tahap ekstrak poin, susun kerangka, lalu tulis bab menjaga fokus konteks dan fakta',
          ],
          correctAnswer: 3,
          explanation: 'Prompt chaining mencegah tumpukan syarat dalam satu giliran yang memicu Lost in the Middle serta mempermudah verifikasi fakta di tiap tahap.',
        },
      },
    },
  },
  {
    id: 7,
    slug: 'rctf-a-prompting',
    title: 'RCTF-A Prompting',
    subtitle: 'Formula Role, Context, Task, Format, dan Action/Aim Beserta Simulator Wajib',
    icon: 'Sparkles',
    badge: 'Tier 1 • Modul 7',
    estimatedMinutes: 30,
    content: {
      overview: {
        tagline: 'Formula 5 blok (Role, Context, Task, Format, Action/Aim) agar output AI langsung siap pakai',
        description:
          'Formula **RCTF-A** (**Role, Context, Task, Format, Action/Aim**) menggantikan *prompt naif* agar hasil AI siap dieksekusi lintas divisi tanpa bolak-balik revisi.',
        developer: 'AI Navigator',
        releaseYear: '2026 - 2030',
        keyAdvantages: [
          {
            title: 'R = Role (Sudut Pandang & Wewenang)',
            description:
              'Tetapkan keahlian spesifik (mis. *"Staf Ops Building Management"*), hindari role kabur (*"AI pintar"*).',
            icon: 'UserCheck',
          },
          {
            title: 'C = Context (Situasi Nyata & Pagar Data)',
            description:
              'Sertakan kendala nyata, lampiran, dan *placeholder* bebas PII (**Diligence**).',
            icon: 'FileText',
          },
          {
            title: 'T = Task & F = Format',
            description:
              '**Task** beri satu perintah terukur (*ringkas/bandingkan*); **Format** kunci bentuk pasti (tabel/maks kata).',
            icon: 'Layout',
          },
          {
            title: 'A = Action/Aim & Audience',
            description:
              'Padukan keputusan rapat setelah baca (**Action/Aim**) + pembaca dan nadanya (**Audience**, mis. *formal namun hangat*).',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: '1. Komponen RCTF-A & Peran Action/Aim vs Audience',
            content: `- **R (Role):** Keahlian spesifik sesuai **Delegation** (hindari *"AI pintar"*).
- **C (Context):** Kendala tim/anggaran & *placeholder* bebas PII.
- **T (Task):** Satu perintah terukur (*ringkas, shortlist, bandingkan*).
- **F (Format):** Struktur pasti (tabel, maks 150 kata, \`9:16\`), bukan *"rapi"*.
- **A (Action/Aim & Audience):** Keputusan kerja sesudah baca + pembaca dan nada tulisan.`,
          },
          {
            title: '2. Penerapan RCTF-A Lintas 4 Divisi',
            content: `- **Building Mgmt:** **R:** Staf Ops | **C:** 4 notulen | **T:** Ringkas capaian, *foot traffic*, SOP | **F:** 5 poin + tabel (6 slide) | **A:** Manajemen mal.
- **Leasing:** **R:** Analis | **C:** Tren *tenant F&B* | **T:** Riset preferensi & vendor | **F:** Poin risiko & peluang | **A:** Manajemen Leasing.
- **HRD:** **R:** Staf HR | **C:** Kerja fleksibel teranonim | **T:** Pengumuman + 3 FAQ / *shortlist* | **F:** Maks 150 kata + FAQ | **A:** Karyawan (*formal namun hangat*).
- **Video:** **R:** Editor | **C:** Aset & Brand Book | **T:** Storyboard 3–5 scene | **F:** Tabel + prompt \`9:16\` (**Google Flow/Veo**) | **A:** Usia 20–40 thn.`,
          },
        ],
        bestFor: [
          'Mengubah prompt satu kalimat menjadi template SOP tim yang konsisten',
          'Menyatukan tujuan keputusan kerja (Action/Aim) dengan nada pembaca (Audience)',
        ],
        uniqueCapabilities: [
          'Memisahkan tugas di layar (Task) dari keputusan manusia sesudahnya (Action/Aim)',
          'Dilengkapi Simulator RCTF-A Interaktif 5 kolom dengan deteksi PII',
        ],
      },
      interactiveReplica: {
        llmName: 'RCTF-A Interactive Prompt Builder',
        badgeText: 'Simulator RCTF-A',
        themeColor: 'from-amber-500 to-orange-600',
        initialPrompt:
          '[ROLE]: Konsultan operasional UMKM kuliner\n[CONTEXT]: Kafe kecil di Surabaya dengan 4 staf, sering kehabisan bahan baku saat akhir pekan.\n[TASK]: Susun draf checklist stok harian dan batas minimum pemesanan ulang.\n[FORMAT]: Tabel 4 kolom (Bahan, Satuan, Batas Minimum, Jadwal Cek) maksimal 10 baris.\n[ACTION/AIM]: Dipakai kepala shift untuk memutuskan order belanja setiap Kamis sore agar stok akhir pekan aman.',
        simulatedResponse:
          'Gunakan 5 kolom RCTF-A Builder di sebelah kiri untuk menyusun prompt, memantau skor kelengkapan serta indikator pemetaan 4D, lalu jalankan simulasi.',
        hotspots: [
          {
            id: 'm7-h1',
            x: 15,
            y: 25,
            title: 'R = Role (Terkait Delegation)',
            description: 'Tetapkan sudut pandang keahlian yang sesuai dengan bagian pekerjaan yang didelegasikan ke AI.',
            iconName: 'UserCheck',
            tag: 'Komponen R',
          },
          {
            id: 'm7-h2',
            x: 40,
            y: 25,
            title: 'C = Context & T = Task',
            description: 'Sertakan situasi nyata dan batasan tanpa data pribadi sensitif, lalu beri satu tugas utama yang terukur.',
            iconName: 'FileText',
            tag: 'Komponen C & T',
          },
          {
            id: 'm7-h3',
            x: 65,
            y: 25,
            title: 'F = Format Output',
            description: 'Tentukan bentuk tabel, poin, panjang kata, atau JSON agar hasil bisa langsung dipakai.',
            iconName: 'Layout',
            tag: 'Komponen F',
          },
          {
            id: 'm7-h4',
            x: 88,
            y: 25,
            title: 'A = Action / Aim',
            description: 'Jelaskan keputusan atau langkah nyata setelah output diterima agar AI menyusun prioritas informasi secara relevan.',
            iconName: 'Target',
            tag: 'Komponen A',
          },
        ],
        specialControls: {
          type: 'rctfa-builder',
          title: 'Simulator RCTF-A Interactive Prompt Builder',
          description: 'Lengkapi 5 kolom Role, Context, Task, Format, dan Action/Aim untuk melihat prompt gabungan, skor kelengkapan, dan pemetaannya ke 4D Framework.',
        },
      },
      promptingGuide: {
        llmName: 'Formula Lengkap RCTF-A',
        summary: 'Tulis seluruh 5 bagian RCTF-A (Peran/Role, Latar Situasi/Context, Tugas/Task, Bentuk Hasil/Format, Tujuan Aksi/Action-Aim) secara terpisah agar mudah dicek dan diperbaiki per komponen.',
        bestPractices: [
          'Pastikan kolom Task (Tugas) berisi pekerjaan AI di dalam chat (mis. "bandingkan 3 opsi"), sedangkan Action/Aim (Tujuan Aksi) berisi keputusan nyata Anda sesudahnya (mis. "untuk memilih 1 vendor minggu ini").',
          'Isi kolom Context (Latar Situasi) dengan batasan sumber daya nyata di Indonesia (anggaran, ukuran tim, durasi, saluran distribusi).',
          'Jangan menaruh data pribadi (NIK, rekening, nama lengkap pelanggan) di kolom Context, dan ganti dengan kode samaran (placeholder).',
        ],
        tips: [
          {
            title: 'Template RCTF-A untuk Evaluasi Vendor Logistik',
            featureName: 'RCTF-A Lengkap',
            badge: 'Siap Pakai',
            promptExample: '[ROLE]: Analis rantai pasok untuk toko online fashion.\n[CONTEXT]: Pengiriman 300 paket per minggu dari Bandung ke Jabodetabek. Prioritas utama kami adalah ketepatan waktu di bawah 2 hari dengan biaya terjangkau.\n[TASK]: Buat daftar 6 kriteria penilaian untuk membandingkan 3 jasa ekspedisi.\n[FORMAT]: Tabel skor berbobot (Kriteria, Bobot %, Cara Cek, Skor 1-5).\n[ACTION/AIM]: Tabel ini akan dipakai tim operasional dalam rapat Jumat untuk memutuskan kontrak ekspedisi utama kuartal depan.',
            explanation: 'Karena tujuan tindakan (Action/Aim) jelas untuk memilih kontrak kuartal depan, AI memprioritaskan kriteria yang bisa diukur saat rapat, bukan teori umum.',
            proTip: 'Jika jawaban AI terasa terlalu teoritis, periksa apakah kolom Action/Aim (tujuan keputusan) sudah cukup konkret.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Action/Aim dan Audience',
          question: 'Tim HR menulis bagian akhir prompt: "Untuk seluruh karyawan agar memahami kebijakan jam kerja fleksibel yang baru dengan nada formal namun hangat". Pengisian tersebut efektif karena:',
          options: [
            'Menjelaskan latar belakang sejarah peraturan ketenagakerjaan yang seharusnya masuk di dalam kolom Context',
            'Mengharuskan model mengeluarkan hasil dalam bentuk daftar FAQ tiga poin tanpa perlu mengisi kolom Format',
            'Menggabungkan pembaca akhir (Audience) beserta nada bahasanya sekaligus mengarahkan tujuan yang dicapai',
            'Menggantikan kebutuhan mengisi kolom Role dan Task sehingga prompt bisa diringkas menjadi satu baris',
          ],
          correctAnswer: 2,
          explanation: 'Menyebutkan siapa pembaca akhir (Audience), nada bahasa, serta tujuan aksi (Action/Aim) membuat AI tepat sasaran dalam menyaring informasi dan gaya.',
        },
        replica: {
          title: 'Cek Simulator: Dampak Mengosongkan Context',
          question: 'Seorang pemilik kafe di Surabaya memakai RCTF-A Builder, namun mengosongkan kolom Context dan langsung menulis Task meminta ide promosi akhir pekan. Risiko hasil yang muncul adalah:',
          options: [
            'Komponen Format langsung berubah menjadi struktur tabel empat kolom meskipun tidak diminta pengguna',
            'AI menyarankan kampanye mahal yang tidak cocok dengan kapasitas staf serta anggaran kafe kecil',
            'Simulator menolak menjalankan prompt karena jumlah karakter Context masih nol',
            'Model otomatis mengisi bagian Role dengan profil konsultan korporasi multinasional skala global',
          ],
          correctAnswer: 1,
          explanation: 'Tanpa Context (ukuran tim, lokasi, anggaran, masalah spesifik), AI menebak asumsi umum yang sering melampaui sumber daya nyata pengguna.',
        },
        prompting: {
          title: 'Cek Praktik: Batas Task vs Action/Aim',
          question: 'Dalam template evaluasi vendor ekspedisi, seorang staf menulis di kolom Task: "Putuskan ekspedisi terbaik untuk kuartal depan" dan mengosongkan Action/Aim. Mengapa struktur ini perlu dibalik?',
          options: [
            'Kolom Task hanya boleh diisi kata kerja tentang pembuatan gambar atau video, bukan evaluasi tabel',
            'Kolom Action/Aim wajib memuat nama lengkap dan nomor telepon manajer yang akan menandatangani kontrak',
            'Menyebutkan batas waktu rapat di kolom Task selalu menyebabkan model memotong panjang tabel menjadi tiga baris saja',
            'Tugas AI menyusun tabel perbandingan berbobot (Task), sedangkan keputusan kontrak dipegang tim (Action/Aim)',
          ],
          correctAnswer: 3,
          explanation: 'Task adalah pekerjaan analisis AI di layar, sedangkan Action/Aim adalah keputusan nyata yang tetap dipegang tim manusia sesudahnya.',
        },
      },
    },
  },
  {
    id: 8,
    slug: 'hubungan-rctfa-4d',
    title: 'Hubungan RCTF-A dengan 4D Framework',
    subtitle: 'Pemetaan Eksplisit 4D <-> RCTF-A dan Matriks Diagnosis Masalah',
    icon: 'Workflow',
    badge: 'Tier 1 • Modul 8',
    estimatedMinutes: 25,
    content: {
      overview: {
        tagline: 'Pemetaan 3 arah antara 4D Framework, RCTF-A, dan pengendalian 4 sifat mesin LLM',
        description:
          'Hasil AI yang meleset tidak selalu selesai dengan mengedit **Format**. Modul ini memetakan **4D ↔ RCTF-A ↔ 4 Sifat Mesin** agar Anda memperbaiki tepat di pilar yang bocor.',
        developer: 'AI Navigator',
        releaseYear: '2026 - 2030',
        keyAdvantages: [
          {
            title: 'Delegation → Role (R) & Task (T)',
            description:
              'Kendalikan batas pengetahuan dengan memasok sumber di **C** dan batasi **T** sebagai asisten analis (bukan pemutus PHK/SP).',
            icon: 'Workflow',
          },
          {
            title: 'Description → C, T, F, A',
            description:
              'Pecah multi-tugas di **T**, terapkan *front-loading*, dan ulangi **F** di akhir agar kebal *Lost in the Middle*.',
            icon: 'FileText',
          },
          {
            title: 'Discernment → Audit C, F, A',
            description:
              'Tahan halusinasi lewat audit **Produk** (*Context*), **Proses** (*Format*), dan **Performa** (*Audience/Action*).',
            icon: 'SearchCheck',
          },
          {
            title: 'Diligence → Guardrail C, R/T, A',
            description:
              'Saring PII (**UU PDP**) & *prompt injection* di **C**, jaga **R/T** sesuai **UU ITE**, dan pegang akuntabilitas **A**.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: '1. Peta Tiga Arah: 4D ↔ RCTF-A ↔ Sifat Mesin',
            content: `| 4D | RCTF-A | Kendali Sifat Mesin & Risiko |
| :--- | :--- | :--- |
| **Delegation** | **R** & batas **T** | Kendalikan **Pengetahuan Terbatas** & tugas murni manusia (pasok sumber di **C**) |
| **Description** | **C, T, F, A** | Kendalikan **Working Memory** & **Steerability** (pecah **T**, ulang **F** di akhir) |
| **Discernment** | Audit **C, F, A** | Tahan **Next-Token Prediction** lewat audit Produk, Proses, Performa |
| **Diligence** | Guardrail **C, R/T, A** | Saring PII (**UU PDP**) & *prompt injection* di **C**; pegang akuntabilitas **A** |`,
          },
          {
            title: '2. Matriks Diagnosis Masalah',
            content: `1. **Disuruh putus PHK/SP atau mengarang pasal?** → Bocor **Delegation** (\`R & T\`): ubah **T** ke *"rangkum metrik"* atau pasok regulasi di **C**.
2. **Detail halaman tengah hilang atau tugas ke-2 lupa?** → Bocor **Description** (\`C, T, F, A\`): pecah **T**, lengkapi **C**, ulang **F** di akhir.
3. **Tabel rapi tapi angka/istilah keliru?** → Bocor **Discernment**: audit **Produk/Proses** atau benahi **Performa** (*Audience*).
4. **Ada NIK/gaji di AI publik atau instruksi jebakan?** → Bocor **Diligence**: sanitasi **C** (\`[Karyawan-01]\`) & isolasi teks.`,
          },
        ],
        bestFor: [
          'Mendiagnosis akar kegagalan output tanpa asal mengubah Format',
          'Menyusun SOP audit tim berbasis matriks 4D ↔ RCTF-A',
        ],
        uniqueCapabilities: [
          'Pemetaan eksplisit dua arah antara 4D dan RCTF-A',
          'Dilengkapi Simulator Matriks Diagnosis untuk kasus nyata',
        ],
      },
      interactiveReplica: {
        llmName: 'Matriks Diagnosis 4D <-> RCTF-A',
        badgeText: 'Simulator Pemetaan',
        themeColor: 'from-purple-600 to-indigo-700',
        initialPrompt: 'Pilih kasus kegagalan output AI, tentukan pilar 4D yang bocor dan komponen RCTF-A yang harus diperbaiki.',
        simulatedResponse: 'Jalankan diagnosis di sebelah kiri untuk melihat mengapa perbaikan Format saja gagal bila akar masalahnya terletak pada Delegation atau Diligence.',
        hotspots: [
          {
            id: 'm8-h1',
            x: 20,
            y: 25,
            title: 'Jalur Delegation -> Role & Task',
            description: 'Jika AI diminta mengambil keputusan final sensitif (mis. memutus kontrak pegawai), perbaiki batas Task ke "buat daftar pertimbangan", bukan memutus.',
            iconName: 'Workflow',
            tag: 'Delegation',
          },
          {
            id: 'm8-h2',
            x: 50,
            y: 50,
            title: 'Jalur Description -> C, T, F, A',
            description: 'Output terlalu umum atau salah panjang? Cek kecukupan detail Context, ketunggalan Task, kejelasan Format, dan Action/Aim.',
            iconName: 'FileText',
            tag: 'Description',
          },
          {
            id: 'm8-h3',
            x: 80,
            y: 75,
            title: 'Jalur Discernment & Diligence',
            description: 'Fakta salah diperbaiki lewat verifikasi sumber (Discernment); data PII bocor diperbaiki dengan menyaring Context (Diligence).',
            iconName: 'ShieldCheck',
            tag: 'Audit & Etika',
          },
        ],
        specialControls: {
          type: 'matrix-lab',
          title: 'Simulator Matriks Diagnosis 4D <-> RCTF-A',
          description: 'Diagnosis 3 kasus nyata: identifikasi pilar 4D yang bermasalah dan komponen RCTF-A yang harus diubah.',
        },
      },
      promptingGuide: {
        llmName: 'SOP Audit Terpadu 4D + RCTF-A',
        summary: 'Gunakan 4D (pembagian tugas, kejelasan perintah, uji hasil, kepatuhan etika) sebagai kompas keputusan, lalu gunakan RCTF-A (Peran, Situasi, Tugas, Bentuk, Tujuan Aksi) sebagai cetak biru penulisan prompt.',
        bestPractices: [
          'Saat hasil mengecewakan, diagnosis dulu pilar 4D yang bermasalah sebelum mengutak-atik kata di Format.',
          'Jika masalah ada di Diligence (keamanan & privasi), misalnya ada NIK klien di prompt, hapus data tersebut dari Context sebelum menjalankan ulang.',
          'Pastikan setiap komponen Action/Aim (tujuan tindakan nyata) memiliki pemilik keputusan manusia yang jelas.',
        ],
        tips: [
          {
            title: 'Memperbaiki Tugas Berisiko Tinggi dengan Mengubah Delegation -> Task',
            featureName: 'Audit Batas Tugas',
            badge: '4D <-> RCTF-A',
            promptExample: 'Buruk (Delegation salah): "Tentukan siapa 3 staf yang harus di-PHK dari catatan ini."\nPerbaikan (Role + Task aman): "[ROLE]: Asisten analis beban kerja. [CONTEXT]: Data teranonim [Staf-A..Staf-J]. [TASK]: Rangkum metrik objektif dan area pelatihan yang dibutuhkan tiap kode staf. [FORMAT]: Tabel netral. [ACTION/AIM]: Menjadi bahan diskusi empat mata manajer HR sebelum mengambil keputusan manusia."',
            explanation: 'Menggeser tugas dari "mengambil keputusan nasib orang" menjadi "merangkum data dengan kode samaran (placeholder)" menjaga prinsip Delegation dan Diligence sekaligus.',
            proTip: 'Selalu tanyakan: apakah Role dan Task ini melewati batas wewenang manusia?',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Diagnosis Working Memory & Description',
          question: 'Seorang analis menempelkan laporan penjualan 50 halaman ke Context, lalu AI melewatkan syarat penting yang ditaruh di halaman 25. Diagnosis masalah ini paling tepat mengarah ke pasangan:',
          options: [
            'Diligence <-> Role karena model tidak berhak membaca data penjualan perusahaan',
            'Delegation <-> Action/Aim karena laporan penjualan seharusnya dihitung manual tanpa AI',
            'Description <-> Context & Format akibat efek Lost in the Middle',
            'Discernment <-> Format karena jumlah kolom tabel yang diminta kurang dari lima kolom',
          ],
          correctAnswer: 2,
          explanation: 'Syarat yang hilang di tengah konteks panjang adalah gejala keterbatasan Working Memory (Lost in the Middle) yang diatasi lewat perbaikan Description.',
        },
        replica: {
          title: 'Cek Simulator: Diagnosis Diligence vs Format',
          question: 'Staf HR memuji hasil AI karena tabel evaluasinya rapi sesuai Format, padahal ia memasukkan nama lengkap, NIK, dan gaji asli karyawan ke Context di chatbot publik. Mengapa memperketat Format tidak menyelesaikan masalah?',
          options: [
            'Karena struktur tabel tidak pernah cocok dipakai untuk mengevaluasi kinerja sumber daya manusia',
            'Karena akarnya pelanggaran Diligence pada Context yang wajib disanitasi sebelum dikirim',
            'Karena chatbot publik hanya melanggar privasi apabila staf menekan tombol ekspor PDF setelah chat selesai',
            'Karena masalahnya ada pada kolom Role yang seharusnya ditulis sebagai manajer keuangan',
          ],
          correctAnswer: 1,
          explanation: 'Format yang rapi tidak pernah membenarkan pelanggaran UU PDP/Diligence di kolom Context; solusinya adalah anonimisasi data.',
        },
        prompting: {
          title: 'Cek Praktik: Menjaga Action/Aim di Tangan Manusia',
          question: 'AI selesai menyusun draf perbandingan harga tiga pemasok beserta rekomendasi penghematan untuk rapat direksi (Action/Aim). Sebelum presentasi dimulai, langkah 4D mana yang paling berisiko jika dilewati?',
          options: [
            'Pengubahan Role menjadi auditor eksternal tanpa memeriksa ulang satu pun angka penawaran di lampiran tersebut',
            'Delegation awal karena tugas membandingkan harga sama sekali tidak boleh memakai bantuan AI',
            'Penambahan lebih banyak contoh few-shot supaya gaya bahasa tabel tampak lebih persuasif dan dramatis',
            'Discernment untuk cek akurasi angka asli dan Diligence untuk akuntabilitas pengambil keputusan',
          ],
          correctAnswer: 3,
          explanation: 'Sebelum mengeksekusi Action/Aim nyata, angka produk wajib diverifikasi (Discernment) dan manusia tetap memegang tanggung jawab (Diligence).',
        },
      },
    },
  },
  {
    id: 9,
    slug: 'gemini-environment',
    title: 'Gemini Environment',
    subtitle: 'Workspace, Canvas, Gems/Skills, Deep Research, Deep Think, Live & Simulator',
    icon: 'Sparkles',
    badge: 'Tier 1 • Modul 9',
    estimatedMinutes: 30,
    content: {
      overview: {
        tagline: 'Menguasai ruang kerja Google Gemini: Canvas, Gems/Skills, Deep Research, Think, Live & @Workspace',
        description:
          'Google Gemini adalah ruang kerja multimodal yang terhubung langsung ke **Google Workspace**. Modul ini membedah antarmuka, fitur inti & lanjutan, serta batas privasinya.',
        developer: 'Google (Diverifikasi 3 Desember 2026)',
        releaseYear: '2023 - 2030',
        keyAdvantages: [
          {
            title: '1. Antarmuka & Mode Kerja',
            description:
              'Pemilih **Fast vs Thinking/Pro**, **Chat vs Task mode**, tombol **`@`** (**Connected Apps** & **Skills**), **Gems**, dan panel **Canvas**.',
            icon: 'Sidebar',
          },
          {
            title: '2. Canvas & Gems/Skills',
            description:
              '**Canvas** menyunting blok teks/kode secara selektif; **Gems/Skills** menyimpan *System Instruction* dan **Brand Book PDF**.',
            icon: 'LayoutGrid',
          },
          {
            title: '3. Deep Research, Think & Live',
            description:
              '**Deep Research** ekspor riset bersitasi ke **Docs/Canvas**; **Deep Think** memecah logika berat; **Gemini Live** mendukung suara + kamera/layar.',
            icon: 'Globe',
          },
          {
            title: '4. @Workspace & Veo',
            description:
              'Tarik konteks **Gmail, Drive, Docs, Sheets, Calendar** via **`@`**, jalankan alur **Task mode**, dan buat klip kampanye lewat **Veo**.',
            icon: 'Link',
          },
        ],
        lessonSections: [
          {
            title: '1. Peta Lingkungan Kerja & Batasan Gemini',
            content: `| Dimensi | Kemampuan & Rincian Praktis |
| :--- | :--- |
| **Antarmuka** | **Fast** vs **Thinking/Pro**, **Chat vs Task mode**, \`@\` (**Connected Apps/Skills**), **Gems**, **Canvas** |
| **Fitur Inti** | **Canvas** (edit selektif), **Gems/Skills** (*System Instruction* + **Brand Book PDF**), **@Workspace** |
| **Fitur Lanjutan** | **Deep Research** (riset web bersitasi ke Docs/Canvas), **Deep Think**, **Gemini Live**, **Veo** |
| **Batasan & UU PDP** | Banyak file \`@Drive\` (25–40 PDF) rentan *Lost in the Middle* → persempit kata kunci & pakai **Workspace Enterprise** + anonimisasi PII |`,
          },
          {
            title: '2. Alur Praktik: Custom Gem & Deep Research',
            content: `- **Custom Gem "Brand Voice":** **Gems → Create a Gem** → isi *System Instruction* (mis. *formal namun hangat*) → unggah **Brand Book (PDF)** → **Save**.
- **Deep Research:** \`gemini.google.com/app\` → **Deep Research** → masukkan prompt **RCTF-A** → **Mulai Penelitian** → ekspor ke **Docs/Canvas** (melengkapi *AnswerThePublic* & *Copilot*).
- **Video Veo:** Buat klip per *scene* dari aset & prompt, sambung lewat \`+\`, lalu atur suara, *caption*, & musik.`,
          },
        ],
        bestFor: [
          'Pengguna harian Gmail, Drive, Docs, Sheets, dan Calendar',
          'Riset web bersitasi via Deep Research dan penyuntingan selektif di Canvas',
        ],
        uniqueCapabilities: [
          'Integrasi langsung @Workspace dan ekspor Deep Research ke Docs/Canvas',
          'Gemini Live multimodal dengan berbagi kamera dan layar real-time',
        ],
      },
      interactiveReplica: {
        llmName: 'Google Gemini Workspace',
        badgeText: 'Simulator Workspace',
        themeColor: 'from-blue-500 to-indigo-600',
        initialPrompt: '@Google Drive ringkas dokumen Rencana Pemasaran Q4 lalu buka hasilnya di Canvas sebagai proposal 3 bagian.',
        simulatedResponse: 'Pilih mode Canvas, Deep Research, Gems/Skills, atau @Workspace di simulator Gemini untuk menguji perilaku masing-masing fitur.',
        hotspots: [
          {
            id: 'm9-h1',
            x: 18,
            y: 25,
            title: 'Panel Canvas Bersebelahan',
            description: 'Sunting satu paragraf atau blok kode secara selektif tanpa meminta model menulis ulang seluruh percakapan.',
            iconName: 'Layout',
            tag: 'Fitur Inti',
          },
          {
            id: 'm9-h2',
            x: 50,
            y: 35,
            title: 'Deep Research & Deep Think',
            description: 'Deep Research menelusuri puluhan sumber web secara berulang; Deep Think menangani penalaran paralel masalah rumit.',
            iconName: 'SearchCheck',
            tag: 'Fitur Lanjutan',
          },
          {
            id: 'm9-h3',
            x: 78,
            y: 65,
            title: 'Gems / Skills & @Workspace',
            description: 'Panggil instruksi tersimpan atau tarik berkas Drive, Gmail, dan Docs langsung dengan simbol @.',
            iconName: 'Link',
            tag: 'Ekosistem',
          },
        ],
        specialControls: {
          type: 'gemini-workspace',
          title: 'Simulator Gemini Workspace & Canvas',
          description: 'Uji peralihan antara Standard Chat, Canvas, Deep Research, Gems/Skills, dan @Workspace dalam antarmuka replika Gemini.',
        },
      },
      promptingGuide: {
        llmName: 'Google Gemini',
        summary: 'Gunakan tanda @ untuk memanggil aplikasi Google yang relevan, aktifkan Deep Research (riset web mendalam) untuk laporan bersumber tautan, dan pindahkan draf panjang ke panel editor Canvas.',
        bestPractices: [
          'Gunakan mode Canvas (panel editor berdampingan) sejak awal ketika output berupa dokumen panjang, tabel perbandingan, atau kode web.',
          'Gunakan Deep Research bila butuh rangkuman lintas banyak situs dengan daftar sumber (sitasi), bukan sekadar satu jawaban cepat.',
          'Periksa pengaturan privasi: bedakan akun Google pribadi gratis dengan akun Google Workspace berbayar (Business/Enterprise) untuk data kerja.',
        ],
        tips: [
          {
            title: 'Alur Kerja Riset UMKM ke Proposal di Canvas',
            featureName: 'Deep Research (Riset Web) -> Canvas',
            badge: 'Alur Kerja',
            promptExample: '[Gunakan Mode Deep Research] Cari tren kemasan ramah lingkungan untuk makanan ringan UMKM di Indonesia menuju 2028-2030 beserta proyeksi biaya supplier dan standar regulasinya. Setelah selesai, buka di Canvas dan susun ringkasan 1 halaman untuk pemilik usaha.',
            explanation: 'Deep Research mengumpulkan sumber dan tautan terlebih dahulu, lalu panel Canvas memudahkan Anda memangkas atau memoles bagian tertentu tanpa mengulang chat.',
            proTip: 'Verifikasi ulang tautan harga supplier dari hasil Deep Research sebelum memasukkan angka ke anggaran.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Memilih Mode Gemini Sesuai Tugas',
          question: 'Tim riset ingin memetakan tren preferensi kuliner sehat di lima kota Indonesia lengkap dengan tautan laporan dan sumber data tepercaya. Mode Gemini mana yang paling tepat dipilih?',
          options: [
            'Workspace Video (Veo) agar informasi tren langsung dirangkum dalam bentuk klip animasi berdurasi pendek',
            'Gemini Live suara karena respons percakapan langsungnya cepat tanpa jeda lama',
            'Deep Research karena menelusuri web multi-putaran lalu menyusun laporan lengkap bersitasi',
            'Standard Chat mode Fast tanpa lampiran karena cukup mengandalkan ingatan pelatihan model',
          ],
          correctAnswer: 2,
          explanation: 'Deep Research dirancang khusus untuk riset web multi-putaran yang menghasilkan laporan terstruktur lengkap dengan sitasi sumber.',
        },
        replica: {
          title: 'Cek Simulator: Keunggulan Panel Canvas',
          question: 'Anda sedang menyusun proposal 4 halaman di Gemini; bagian anggaran dan jadwal sudah tepat, tetapi bagian penutup masih kaku. Mengapa lebih baik menyuntingnya di panel Canvas daripada membalas di chat biasa?',
          options: [
            'Canvas otomatis menghubungkan proposal ke seluruh folder Gmail tanpa perlu memakai tanda @',
            'Anda dapat menyorot dan merevisi paragraf penutup saja tanpa mengacak bagian lain yang sudah tepat',
            'Setiap teks yang disunting di Canvas langsung terjamin kebenarannya tanpa perlu verifikasi sitasi lagi',
            'Panel Canvas memungkinkan pengunggahan file hingga ukuran tak terbatas melebihi kuota Google Drive resmi',
          ],
          correctAnswer: 1,
          explanation: 'Keunggulan utama Canvas adalah penyuntingan selektif per blok/paragraf tanpa risiko bagian lain ikut berubah saat model menjawab ulang.',
        },
        prompting: {
          title: 'Cek Praktik: Privasi Akun Pribadi vs Workspace',
          question: 'Seorang staf keuangan berencana memakai @Drive di akun Gmail pribadi miliknya untuk meringkas dokumen gaji karyawan yang diunggah sementara dari kantor. Mengapa alur ini berisiko?',
          options: [
            'Dokumen Google Sheets di akun pribadi otomatis terhapus permanen setelah dibaca satu kali oleh Gemini',
            'Akun pribadi tidak memiliki tombol Canvas sehingga seluruh hasil ringkasan tidak dapat disalin ke dokumen baru',
            'Fitur sebutan @Drive hanya dapat mengenali dokumen yang ditulis menggunakan bahasa Inggris baku',
            'Akun pribadi gratis tidak punya jaminan tata kelola privasi Workspace bisnis sehingga data keluar kendali kantor',
          ],
          correctAnswer: 3,
          explanation: 'Data sensitif seperti gaji karyawan wajib diproses di lingkungan Google Workspace Business/Enterprise dengan kontrol admin dan kepatuhan UU PDP.',
        },
      },
    },
  },
];
