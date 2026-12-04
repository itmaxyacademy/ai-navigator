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
        tagline: 'Menelusuri evolusi AI dari logika aturan manual, Race for the Thinking Machine (2015-2020), hingga era Agentic dan On-Device AI',
        description:
          'Kecerdasan buatan tidak lahir mendadak saat chatbot populer pada akhir 2022. Perkembangan kecerdasan buatan bergerak melalui pergeseran cara komputer belajar: mulai dari sistem pakar berbasis aturan manual yang kaku (1950-1980), Machine Learning klasik yang membaca pola dari data historis, kebangkitan Deep Learning berbasis GPU sejak 2012, hingga fase penentu "The Race for the Thinking Machine (2015-2020)" antara DeepMind, Google Brain, dan OpenAI.\n\nMemahami linimasa ini membantu Anda membedakan AI prediktif sehari-hari (filter spam, skor kredit) dari AI generatif hingga gelombang terbaru 2025-2027 (Multimodal, Reasoning, Agentic AI, dan On-Device AI berbasis NPU) sehingga Anda bisa menilai klaim produk AI secara jernih.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '1950 - 2027',
        keyAdvantages: [
          {
            title: 'Dari Aturan Manual (1950-1980) ke Deep Learning (2012)',
            description:
              'Sistem pakar awal menuntut manusia menulis semua aturan "jika-maka" sehingga rapuh saat variasi kasus bertambah. Machine Learning lalu melatih komputer menemukan pola sendiri dari data, disusul Deep Learning berbekal data masif dan GPU untuk mengenali wajah, suara, serta citra secara otomatis.',
            icon: 'FileCode',
          },
          {
            title: 'Jalur DeepMind & Reinforcement Learning (2016-2017)',
            description:
              'Dalam "Race for the Thinking Machine", DeepMind membuktikan agen belajar lewat sistem hadiah dan penalti (RL). **AlphaGo (2016)** memukau dunia dengan "Move 37", lalu **AlphaGo Zero & AlphaZero (2017)** menguasai Go, Catur (4 jam), dan Shogi (2 jam) murni dari latihan mandiri tanpa data manusia.',
            icon: 'Target',
          },
          {
            title: 'Terobosan Google Brain: Transformer (2017)',
            description:
              'Melalui makalah *"Attention Is All You Need"* (Jeff Dean, Noam Shazeer, dkk.), arsitektur **Transformer** memperkenalkan mekanisme **Self-Attention**. Tidak seperti RNN yang membaca kata satu per satu secara berurutan, Transformer memetakan hubungan seluruh kata dalam kalimat panjang secara serentak.',
            icon: 'Layers',
          },
          {
            title: 'OpenAI GPT Series, Big Blob of Compute & Era Agentic (2018-2027)',
            description:
              'OpenAI menggabungkan Transformer dengan prediksi kata berikutnya: **GPT-1 (2018)** pada 1 miliar token BookCorpus, hipotesis **Compute + Parameters + Data = Intelligence**, **GPT-2 (2019)**, hingga **GPT-3 (2020)** yang dijinakkan memakai **RLHF**. Kini evolusi berlanjut ke Multimodal, Reasoning, **Agentic AI**, dan **On-Device AI** di laptop berprosesor NPU.',
            icon: 'Cpu',
          },
        ],
        lessonSections: [
          {
            title: 'Dari AI Berbasis Aturan (1950-1980) ke Deep Learning (2012+)',
            content: `Perkembangan AI berjalan lewat pergeseran cara komputer memproses masalah:
- **Sistem Pakar & Aturan Manual (1950-1980):** Insinyur menulis aturan eksplisit berbentuk "Jika kondisi A dan B terjadi, lakukan C". Sistem ini akurat di lingkungan yang sangat sempit, namun mudah runtuh begitu menghadapi kalimat manusia yang bebas atau variasi data dunia nyata. Ketidakmampuan memenuhi ekspektasi tinggi inilah yang sempat memicu periode *AI Winter*.
- **Machine Learning Klasik:** Alih-alih menulis jutaan aturan manual, manusia memberi ribuan contoh data historis agar algoritma mencari pola statistik sendiri (contoh: menyaring email spam atau menilai risiko kredit).
- **Kebangkitan Deep Learning (2012+):** Didorong tiga faktor bersamaan: ketersediaan data digital masif, daya komputasi paralel **GPU**, dan arsitektur jaringan saraf berlapis banyak yang mampu mengenali pola wajah, suara, dan teks kompleks.`,
          },
          {
            title: 'The Race for the Thinking Machine (2015-2020)',
            content: `Sejarah modern AI memetakan persaingan tiga laboratorium utama yang melahirkan fondasi AI modern antara tahun 2015 hingga 2020:

| Laboratorium & Tokoh | Filosofi Inti & Taruhan Algoritma | Tonggak Bersejarah |
| :--- | :--- | :--- |
| **DeepMind** (Demis Hassabis, David Silver) | Optimasi kompetitif lewat **Reinforcement Learning (RL)** (*Agent, Action, Environment, Reward/Penalty*) dengan tujuan *Tabula Rasa* (belajar dari nol tanpa data manusia). | **AlphaGo Move 37 (2016)** mengalahkan Lee Sedol; **AlphaGo Zero (2017)** menguasai Go dalam 36 jam *self-play*; **AlphaZero (2017)** menguasai Catur (4 jam) dan Shogi (2 jam). |
| **Google Brain** (Jeff Dean, Noam Shazeer) | Merancang sistem umum berskala besar di atas infrastruktur komputasi masif lewat arsitektur **Transformer**. | Paper *"Attention Is All You Need"* (2017) & peningkatan Google Translate Neural; **Self-Attention** memproses hubungan seluruh kata sekaligus, melampaui pembacaan berurutan (**RNN**). |
| **OpenAI** (Ilya Sutskever, Alec Radford, Dario Amodei) | Mengompresi pengetahuan teks manusia melalui **Next-Token Prediction** pada skala komputasi besar. | Uji Transformer di benchmark **LAMBADA**; **GPT-1 (2018)** pada *BookCorpus* (7.000 buku = 1 miliar token); **GPT-2 (2019)** 1,5 miliar parameter; **GPT-3 (2020)** dengan **RLHF**. |`,
          },
          {
            title: 'Hukum Penskalaan, RLHF & Lahirnya Keselamatan AI (2017-2020)',
            content: `Dua pelajaran kritis dari fase 2017-2020 menentukan perilaku AI yang kita pakai hari ini:
1. **Hipotesis "Big Blob of Compute" (Dario Amodei, 2017):** Kecerdasan bahasa muncul saat tiga komponen diperbesar bersama: **Compute** (tenaga GPU) + **Parameters** (koneksi saraf tiruan) + **Data** (teks pengalaman manusia). Ketika GPT-2 mencapai 1,5 miliar parameter pada dataset WebText (2019), tim keselamatan sempat menahan rilis penuhnya karena risiko misinformasi.
2. **Penjinakan GPT-3 lewat RLHF (2020):** Skala raksasa saja membuat GPT-3 fasih tetapi tidak terprediksi. Paul Christiano dan Dario Amodei menggabungkan ide RL DeepMind dengan LLM OpenAI melalui **RLHF (Reinforcement Learning from Human Feedback)**: manusia membandingkan dua output (*Output A vs B*), melatih *Reward Model*, lalu memperbarui keselarasan model. Perbedaan prioritas antara kecepatan komersialisasi vs keamanan & *alignment* kelak memicu lahirnya Anthropic.`,
          },
          {
            title: 'Spektrum AI Modern (2022-2027) & Memilah AI Prediktif vs Generatif',
            content: `Setelah era chatbot, kemampuan AI terus bergeser melalui lima tahap: **Generative AI** (membuat teks, gambar, audio, video) -> **Multimodal AI** (memahami lintas format sekaligus) -> **Reasoning AI** (penalaran bertahap untuk soal kompleks) -> **Agentic AI** (eksekusi tugas multi-langkah secara mandiri) -> **On-Device AI** (berjalan langsung di perangkat kerja lokal).

Sebagai pengguna atau pengambil keputusan di Indonesia, gunakan aturan praktis ini sebelum memilih teknologi:
- **Aturan Pasti (100% deterministik):** Contoh perhitungan pajak PPh atau diskon tetap -> pakai rumus spreadsheet atau kode biasa, bukan LLM.
- **Prediksi / Klasifikasi Pola Lama:** Contoh filter spam email, skor kredit perbankan, atau rekomendasi produk *"Mungkin Anda Suka"* di e-commerce -> ini wilayah **AI Prediktif / Klasifikasi**.
- **Sintesis Bahasa, Ringkasan, Ide & Agen:** Contoh merangkum notulen rapat atau menyusun draf kebijakan -> ini wilayah **AI Generatif & Agentic**.`,
          },
        ],
        bestFor: [
          'Membedakan sistem prediksi/klasifikasi klasik dengan AI generatif dan agen otonom',
          'Memahami alasan 3 pemicu modern (Data + Compute + Transformer) mengubah kemampuan bahasa AI',
          'Menilai klaim pemasaran produk "AI" agar tidak terjebak hype sebelum adopsi tim',
        ],
        uniqueCapabilities: [
          'Memetakan 3 jalur historis riset AI modern: RL (DeepMind), Transformer (Google Brain), dan Scaling LLM + RLHF (OpenAI)',
          'Menjelaskan perjalanan spektrum modern: Generative -> Multimodal -> Reasoning -> Agentic -> On-Device AI',
          'Menghubungkan contoh nyata di Indonesia seperti filter spam, skor kredit, layanan publik digital, dan asisten kerja lokal',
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
          question: 'Sebuah tim ingin model AI memahami rujukan kata ganti pada kalimat ke-40 yang merujuk tokoh di paragraf pertama. Mengapa arsitektur Transformer (2017) jauh lebih efektif dibanding RNN untuk skenario ini?',
          options: [
            'Mekanisme Self-Attention memetakan hubungan antarkata secara paralel',
            'RNN memproses teks melalui aturan jika-maka tanpa bobot jaringan saraf tiruan',
            'Transformer hanya menerima kalimat maksimal sepuluh kata agar memori tetap ringan',
            'Model berbasis RNN tidak dapat dilatih memakai dataset teks dari bahasa Inggris maupun Asia',
          ],
          correctAnswer: 0,
          explanation: 'Self-Attention menghubungkan seluruh token dalam jendela konteks secara paralel sehingga ketergantungan jarak jauh tidak mudah pudar seperti pada pemrosesan berurutan RNN.',
        },
        replica: {
          title: 'Cek Latihan: AI Klasik vs AI Generatif',
          question: 'Aplikasi e-wallet menilai probabilitas penipuan (0,00-1,00) setiap transaksi masuk dan otomatis mengirim pesan penolakan bila skor tinggi. Pendekatan utama sistem skor risikonya termasuk jenis AI apa?',
          options: [
            'AI Prediktif/Klasifikasi yang menilai pola historis transaksi',
            'AI Generatif karena sistem menulis ulang teks pesan penolakan untuk nasabah',
            'Sistem Pakar statis yang wajib diperbarui manual tiap kali muncul pengguna baru',
            'Reinforcement Learning murni karena sistem belajar tanpa data transaksi sebelumnya',
          ],
          correctAnswer: 0,
          explanation: 'Inti mesin deteksi penipuan adalah AI Prediktif/Klasifikasi yang mengolah pola historis menjadi skor probabilitas, bukan menghasilkan konten baru.',
        },
        prompting: {
          title: 'Cek Aplikasi: Menghindari Hype AI',
          question: 'Seorang manajer ingin memakai LLM agar tarif potongan pajak PPh 21 karyawan dihitung persis sesuai peraturan tanpa menyisakan selisih seperserpun. Keputusan arsitektur yang tepat adalah:',
          options: [
            'Menggunakan fungsi program atau rumus spreadsheet deterministik',
            'Menggunakan AI Generatif dengan temperature nol agar jawaban tidak bervariasi sama sekali',
            'Menggunakan model Reinforcement Learning agar tarif pajak menyesuaikan kondisi pasar harian',
            'Menggunakan AI Prediktif yang menebak besaran pajak berdasarkan rata-rata gaji kompetitor',
          ],
          correctAnswer: 0,
          explanation: 'Aturan matematis pasti bersifat deterministik; rumus spreadsheet atau kode program memberi ketepatan 100%, jauh lebih hemat dan bebas salah hitung dibanding LLM.',
        },
      },
      quiz: [
        {
          id: 'm1-q1',
          question: 'Layanan pengaduan publik mencoba memakai sistem pakar (rule-based) tahun 1980-an untuk mengelompokkan keluhan warga yang diketik bebas. Mengapa pendekatan tersebut cepat gagal di lapangan?',
          options: [
            'Variasi ungkapan manusia terlalu banyak untuk ditulis manual satu per satu',
            'Sistem pakar hanya dapat mengolah angka desimal tanpa dukungan karakter huruf teks',
            'Komputer era 1980-an tidak mengizinkan penyimpanan aturan lebih dari sepuluh kondisi logika',
            'Aturan jika-maka selalu menghasilkan jawaban berbeda meskipun teks inputnya sama persis',
          ],
          correctAnswer: 0,
          explanation: 'Sistem berbasis aturan kaku hanya bekerja baik pada kondisi tertutup yang sudah didefinisikan eksplisit, sehingga rapuh menghadapi bahasa bebas.',
        },
        {
          id: 'm1-q2',
          question: 'Dalam hipotesis "Big Blob of Compute" yang menjelaskan lonjakan kemampuan LLM modern, kombinasi tiga pilar yang harus diperbesar bersama adalah:',
          options: [
            'Compute paralel (GPU), jumlah Parameters model, dan Data pelatihan skala masif secara bersama',
            'Kecepatan jaringan internet lokal, ukuran layar pengguna, dan banyaknya prompt harian',
            'Penambahan aturan jika-maka manual serta panjang riwayat percakapan pengguna',
            'Kapasitas baterai perangkat, jumlah tab terbuka, dan resolusi antarmuka',
          ],
          correctAnswer: 0,
          explanation: 'Daya komputasi paralel (Compute), jumlah bobot parameter, dan skala data latih mendorong munculnya kemampuan generalisasi bahasa yang jauh lebih kuat.',
        },
        {
          id: 'm1-q3',
          question: 'Manakah pembagian arsitektur tugas yang paling tepat dan hemat sumber daya untuk portal belanja online di Indonesia?',
          options: [
            'Skor rekomendasi produk = AI prediktif; Draf deskripsi kampanye promosi = AI generatif',
            'Klasifikasi foto ulasan spam = aturan manual; Total ongkos kirim = AI generatif kreatif',
            'Perhitungan diskon tetap = Reinforcement Learning; Ringkasan ulasan = AI prediktif',
            'Penentuan kode pos tujuan = AI generatif; Draf balasan chat = sistem pakar statis',
          ],
          correctAnswer: 0,
          explanation: 'Rekomendasi kecocokan memakai pola historis (prediktif), sedangkan penyusunan draf teks promosi memanfaatkan sintesis bahasa (generatif).',
        },
        {
          id: 'm1-q4',
          question: 'Tim melihat produk yang unggul luar biasa merangkum kontrak hukum, namun langsung kacau saat diminta membaca diagram rangkaian listrik pabrik. Mengapa hal ini terjadi?',
          options: [
            'AI modern tergolong Narrow AI yang unggul hanya pada pola domain latihannya',
            'Model otomatis menonaktifkan kemampuannya untuk mencegah pelanggaran hak cipta gambar teknis',
            'Diagram teknik hanya dipahami sistem pakar era awal',
            'Kecerdasan Buatan Umum (AGI) sengaja membatasi aksesnya hanya bagi profesi hukum',
          ],
          correctAnswer: 0,
          explanation: 'Sistem yang beredar hingga 2027 adalah Narrow AI yang unggul pada pola domain yang sering dijumpai saat pelatihan, bukan AGI serba bisa.',
        },
        {
          id: 'm1-q5',
          question: 'Dalam alur kerja akuntansi modern, kapan waktu yang paling tepat melibatkan AI Generatif dibanding kode atau rumus Excel biasa?',
          options: [
            'Menyusun narasi analisis tren kas ke pemegang saham dari angka yang telah diverifikasi final',
            'Menjumlahkan total piutang ribuan baris transaksi dari file CSV bulanan',
            'Menghitung persentase bunga kredit harian hingga dua angka desimal pasti',
            'Memvalidasi apakah nomor rekening nasabah terdiri tepat sepuluh digit numerik',
          ],
          correctAnswer: 0,
          explanation: 'Perhitungan angka dan validasi aturan pasti wajib ditangani kode/rumus deterministik; AI Generatif ideal dipakai untuk menyusun narasi atau draf laporan.',
        },
      ],
    },
  },
  {
    id: 2,
    slug: 'how-ai-works',
    title: 'How AI Works',
    subtitle: 'Tokenisasi, Prediksi Token Probabilistik, Tahap Pelatihan, dan Temperature',
    icon: 'Cpu',
    badge: 'Free Trial • Modul 2',
    estimatedMinutes: 20,
    content: {
      overview: {
        tagline: 'Memahami cara LLM memecah teks menjadi token, memprediksi kata berdasar peluang, dan perbedaan pemrosesan Cloud vs On-Device NPU',
        description:
          'Large Language Model (LLM) tidak "membaca" kalimat layaknya manusia dan tidak mengambil jawaban jadi dari database ensiklopedia. LLM memecah teks menjadi potongan bernama **token**, memetakan maknanya dalam koordinat angka (**embeddings**), lalu memprediksi token berikutnya satu per satu secara statistik.\n\nModel kemudian dibentuk lewat tiga tahap pelatihan yang meninggalkan "sidik jari perilaku" tertentu, dan kecepatannya di dunia kerja dipengaruhi baik oleh pengaturan `temperature` maupun tempat model dijalankan (Public Cloud, Private Server, atau On-Device AI dengan prosesor NPU).',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2020 - 2027',
        keyAdvantages: [
          {
            title: 'Tokenisasi & Embeddings Makna',
            description:
              'Input dipecah menjadi potongan suku kata (**token**). Kosakata bahasa Indonesia sering terpecah lebih banyak token daripada bahasa Inggris. Tiap potongan lalu dipetakan ke vektor koordinat ratusan hingga ribuan dimensi (**embeddings**) sehingga AI mengenali kedekatan makna ("keamanan data" dekat dengan "privasi") alih-alih sekadar huruf persis.',
            icon: 'FileCode',
          },
          {
            title: 'Prediksi Token Berurutan (Next-Token Prediction)',
            description:
              'Model menghitung daftar kandidat kata lanjutan beserta probabilitasnya satu demi satu dari konteks sebelumnya. Sifat **autoregresif** dan probabilistik inilah yang menjelaskan mengapa prompt identik dapat menghasilkan variasi kalimat sedikit berbeda saat dijalankan ulang.',
            icon: 'Cpu',
          },
          {
            title: '3 Tahap Pelatihan & Sidik Jari Perilaku Model',
            description:
              '**Pre-training** mengompresi pola bahasa dari triliunan kata; **SFT** melatih pola tanya-jawab instruksi; **RLHF / Alignment** menyelaraskan model lewat *Reward Model* dan preferensi manusia. Tahap penyesuaian inilah yang menghasilkan gaya membantu namun juga kecenderungan terlalu mengiyakan (*sycophancy*), bertele-tele, atau menolak permintaan berisiko (*AI Refusal: Ethics, Not Ability*).',
            icon: 'Layers',
          },
          {
            title: 'Kendali Temperature & Arsitektur Cloud vs NPU',
            description:
              'Nilai **temperature** rendah (0.0-0.2) mengunci token berpeluang tertinggi untuk ekstraksi data atau JSON; nilai tinggi (0.7-1.0) membuka variasi ide kreatif. Dari sisi infrastruktur, model dapat berjalan di **Public Cloud**, **Private AI**, atau **On-Device AI PC** memakai chip **NPU** yang hemat daya dan mempercepat proses embedding lokal dibanding CPU biasa.',
            icon: 'Sliders',
          },
        ],
        lessonSections: [
          {
            title: 'Tokenisasi & Embeddings Makna (Mengapa Bahasa Indonesia Boros Token)',
            content: `Saat Anda mengetik prompt, LLM tidak membaca huruf atau memahami maksud kalimat secara sadar. Proses di balik layar berjalan dalam tiga langkah teknis sederhana:
1. **Tokenisasi:** Kalimat dipecah menjadi unit potongan kata, awalan/akhiran, spasi, dan tanda baca yang disebut **token**. Karena korpus latih awal model global didominasi bahasa Inggris, satu kata panjang atau kata berimbuhan bahasa Indonesia (*"mempertanggungjawabkan"*) sering terpecah menjadi 3-5 token, sementara kata bahasa Inggris umum hanya 1 token. Dampaknya terasa langsung pada batas panjang konteks dan biaya token API.
2. **Embeddings & Kemiripan Kosinus (Cosine Similarity):** Tiap token diterjemahkan menjadi vektor koordinat angka ratusan hingga lebih dari 1.024 dimensi (dijelaskan dalam modul *AI Capabilities & Limitations*). Di dalam peta koordinat tersebut, kata *"keamanan siber"* berada berdekatan dengan *"perlindungan data"*, sehingga AI mencari kedekatan **makna** secara matematis, bukan sekadar kecocokan ejaan.`,
          },
          {
            title: 'Prediksi Token Probabilistik & Pengaturan Temperature',
            content: `LLM bekerja secara **autoregresif**: memprediksi satu token berikutnya berdasarkan seluruh konteks sebelumnya, lalu mengulang proses itu token demi token hingga jawaban selesai. Karena bersifat probabilistik, model tidak hanya punya satu jawaban kaku, melainkan memilih dari daftar kandidat kata dengan peluang masing-masing.

| Pengaturan Temperature | Efek pada Pemilihan Token | Cocok Digunakan Untuk |
| :--- | :--- | :--- |
| **Rendah (0.0 - 0.2)** | Mengunci token berpeluang paling tinggi; output konsisten, presisi, dan mudah diulang. | Ekstraksi tabel/JSON, ringkasan dokumen faktual, klasifikasi keluhan, penulisan kode. |
| **Sedang (0.4 - 0.6)** | Seimbang antara akurasi struktur dan keluwesan variasi kalimat. | Komunikasi email kerja, artikel informatif, draf FAQ kebijakan internal. |
| **Tinggi (0.7 - 1.0+)** | Memberi peluang lebih besar kepada kata-kata lanjutan yang tidak terduga. | Brainstorming ide merek, sudut pandang kampanye kreatif, variasi headline iklan. |`,
          },
          {
            title: 'Tiga Tahap Pelatihan & AI Refusal: Ethics, Not Ability',
            content: `Perilaku LLM yang kita rasakan hari ini terbentuk dari dua fase pelatihan utama:
1. **Pre-training:** Model menelan teks skala internet, buku, dan kode untuk mengompresi pola bahasa. Efek sampingnya: model bisa menghasilkan kalimat yang terdengar sangat cerdas padahal keliru secara fakta (*style over substance*).
2. **Supervised Fine-Tuning (SFT) & RLHF / Alignment:** Model dilatih menjawab instruksi pengguna secara membantu dan aman melalui *Reward Model*. Efek samping ("sidik jari perilaku") tahap ini meliputi **sycophancy** (terlalu mengiyakan pengguna meski keliru), **verbosity** (cenderung menulis terlalu panjang), **over-caution** (terlalu berhati-hati), dan **loose calibration** (tetap terdengar yakin saat sedang menebak).

Prinsip **AI Refusal: Ethics, Not Ability** menegaskan bahwa penolakan LLM atas permintaan berbahaya (misal membuat instruksi perusakan atau memalsukan nominal struk belanja) terjadi karena pagar **Policy** (aturan keselamatan & etika), bukan karena model kekurangan kemampuan teknis (**Capability**).`,
          },
          {
            title: 'Arsitektur Pemrosesan: Public Cloud AI vs Private AI vs On-Device NPU',
            content: `Pemilihan tempat menjalankan model menentukan privasi data, biaya, dan kecepatan kerja organisasi:

| Model Penerapan | Lokasi Inferensi & Kontrol Data | Implikasi Keamanan & Kinerja |
| :--- | :--- | :--- |
| **Public Cloud AI** | Berjalan di server eksternal penyedia layanan; butuh koneksi internet. | Mudah dipakai cepat, namun wajib periksa kebijakan retensi, lokasi data, dan larang unggah PII/rahasia negara. |
| **Private AI** | Model dihosting di server privat milik instansi atau VPC terkontrol. | Organisasi memegang kendali penuh atas akses, log, dan kepatuhan regulasi data. |
| **On-Device AI (AI PC)** | Model berjalan lokal di laptop/PC memakai kombinasi CPU + GPU + **NPU** (*Neural Processing Unit*). | Data tidak keluar perangkat dan bisa offline; pada benchmark on-device RAG, chip **NPU** mencatat throughput embedding **3.325 token/s** vs CPU **367 token/s** (sekitar **9,1x lebih tinggi**) dengan konsumsi daya **27,6 W vs 42,7 W** (**35% lebih hemat**). Contoh alat lokal: *Atomic Chat* dan *LM Studio*. |`,
          },
        ],
        bestFor: [
          'Memahami alasan biaya AI, kuota chat, dan latensi respons bergantung pada jumlah token',
          'Mengatur parameter temperature sesuai jenis tugas (audit/kode vs brainstorming)',
          'Membedakan kapan penolakan AI terjadi karena kebijakan keamanan (Policy), bukan ketidakmampuan (Capability)',
        ],
        uniqueCapabilities: [
          'Menjelaskan konsep token, embeddings makna, dan prediksi probabilistik tanpa rumus matematika rumit',
          'Mengaitkan tahap pelatihan RLHF dengan fenomena nyata seperti AI terlalu ramah dan penolakan etis',
          'Memperkenalkan spektrum infrastruktur: Cloud AI vs Private AI vs On-Device AI (NPU)',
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
            'Imbuhan serta kosakata Indonesia sering dipecah tokenizer menjadi beberapa sub-kata',
            'Model bahasa otomatis menambahkan satu paragraf penjelasan di setiap akhir kalimat asing',
            'Sistem API mengalikan panjang pesan non-Inggris dengan faktor pengali biaya dua kali lipat',
            'Huruf vokal berurutan dalam teks Indonesia diproses sebagai simbol karakter terpisah',
          ],
          correctAnswer: 0,
          explanation: 'Karena porsi data latih tokenizer lebih padat pada bahasa Inggris, kata berimbuhan bahasa Indonesia lebih sering terpotong menjadi beberapa sub-kata sehingga jumlah token naik.',
        },
        replica: {
          title: 'Cek Simulator: Pengaruh Temperature',
          question: 'Pengembang fitur ekstraksi data faktur mengeluh format tabel output AI sering berubah-ubah setiap kali dicoba ulang. Pengaturan yang paling tepat diperiksa terlebih dulu adalah:',
          options: [
            'Menurunkan nilai temperature ke kisaran 0.0-0.2',
            'Menambahkan kata-kata pujian di akhir prompt agar model memprioritaskan akurasi',
            'Menaikkan nilai temperature ke 1.1 supaya AI lebih berani memilih kata yang tepat',
            'Mengganti seluruh teks prompt menjadi huruf kapital agar batas token menjadi tetap',
          ],
          correctAnswer: 0,
          explanation: 'Temperature mendekati nol membuat model memilih token berpeluang tertinggi sehingga format ekstraksi konsisten antarpengujian.',
        },
        prompting: {
          title: 'Cek Praktik: Tahap Pelatihan LLM',
          question: 'Sebuah model dasar (base model) fasih melanjutkan kalimat berita, tetapi malah melanjutkan contoh pertanyaan alih-alih menjawabnya dan gagal menolak permintaan ilegal. Tahap pelatihan apa yang belum dijalaninya?',
          options: [
            'Supervised Fine-Tuning (SFT) dan tahap Alignment',
            'Pre-training ulang memakai data buku cetak serta artikel berita terbaru tanpa pengawasan',
            'Pemecahan kamus tokenizer menjadi sub-kata berjumlah ratusan ribu potong kata unik',
            'Optimasi perangkat keras GPU untuk mempercepat pembacaan vektor dimensi tinggi',
          ],
          correctAnswer: 0,
          explanation: 'Pre-training hanya melatih kelanjutan teks; SFT melatih model mematuhi format instruksi, sedangkan Alignment menyelaraskan model agar menolak permintaan berbahaya.',
        },
      },
      quiz: [
        {
          id: 'm2-q1',
          question: 'Jika tarif API LLM dihitung per juta unit input dan output, mengapa dua kalimat dengan jumlah kata sama persis bisa memiliki tagihan berbeda?',
          options: [
            'Karena biaya dihitung per potongan token sub-kata, bukan jumlah spasi kata utuh',
            'Karena server mengenakan tarif lebih tinggi setiap kali prompt memakai huruf kapital',
            'Karena model bahasa membaca dokumen berformat paragraf panjang sebagai satu gambar',
            'Karena sistem hanya menghitung jumlah tanda titik serta koma di akhir tiap kalimat',
          ],
          correctAnswer: 0,
          explanation: 'Satuan dasar penagihan dan pemrosesan LLM adalah token (pecahan kata/imbuhan/tanda baca), bukan hitungan kata utuh.',
        },
        {
          id: 'm2-q2',
          question: 'Manakah gambaran paling akurat tentang cara kerja LLM saat mengetikkan satu paragraf balasan untuk Anda?',
          options: [
            'Menghitung peluang lalu memprediksi token berikutnya satu per satu berdasar konteks sebelumnya',
            'Mencari satu paragraf paling mirip dari indeks web lalu mengganti kata sifatnya',
            'Merencanakan seluruh paragraf akhir secara utuh di memori sebelum menampilkan kata awal',
            'Menjalankan pencarian SQL antartabel database untuk mengambil kalimat baku',
          ],
          correctAnswer: 0,
          explanation: 'LLM bekerja secara autoregresif: memprediksi token demi token berdasarkan seluruh rangkaian token yang sudah muncul sebelumnya.',
        },
        {
          id: 'm2-q3',
          question: 'Seorang analis keuangan memakai LLM API dengan temperature 1.0 untuk mengekstrak nominal kuitansi ke kolom spreadsheet. Masalah apa yang paling mungkin muncul?',
          options: [
            'Struktur kolom dan variasi angka berisiko melenceng antareksekusi',
            'Jendela konteks menyusut separuh karena setelan sampling',
            'Model menolak memproses angka ribuan karena kebijakan etika terbaru',
            'Tokenizer akan menggabungkan angka menjadi satu simbol panjang',
          ],
          correctAnswer: 0,
          explanation: 'Temperature tinggi meratakan peluang kandidat token yang jarang terpilih, sehingga untuk ekstraksi data disarankan temperature 0.0-0.2.',
        },
        {
          id: 'm2-q4',
          question: 'Tim mengirim prompt yang identik dua kali pada API dengan temperature 0.7 dan mendapat redaksi jawaban sedikit berbeda. Apa penjelasan teknisnya?',
          options: [
            'Sampling probabilistik memungkinkan kandidat kata urutan kedua atau ketiga terpilih',
            'Sistem secara otomatis mengubah bobot parameter model setiap menit berjalan',
            'Model lupa instruksi awal bila panjang prompt melebihi lima belas token',
            'Tokenizer selalu memotong huruf secara berbeda pada setiap percobaan kedua',
          ],
          correctAnswer: 0,
          explanation: 'Selama temperature > 0, proses sampling tidak melulu mengambil token peringkat #1 sehingga redaksi kalimat bisa bervariasi.',
        },
        {
          id: 'm2-q5',
          question: 'Urutan tahapan pembentukan model bahasa modern yang tepat mulai dari memahami pola teks mentah hingga siap berinteraksi aman adalah:',
          options: [
            'Pre-training -> Supervised Fine-Tuning (SFT) -> Alignment perilaku',
            'Supervised Fine-Tuning -> Pre-training -> Pemecahan Tokenizer',
            'Alignment keamanan -> Pre-training dataset besar -> Evaluasi NPU lokal',
            'Tokenisasi awal -> Pengaturan Temperature tetap -> Pre-training instruksi',
          ],
          correctAnswer: 0,
          explanation: 'Pre-training menanamkan pola bahasa, SFT melatih kepatuhan format instruksi, lalu Alignment menyelaraskan keamanan dan etika respons.',
        },
      ],
    },
  },
  {
    id: 3,
    slug: 'limitasi-ai',
    title: 'Limitasi AI',
    subtitle: 'Empat Sifat Mesin LLM dan Membangun Kepercayaan Terkalibrasi',
    icon: 'AlertTriangle',
    badge: 'Free Trial • Modul 3',
    estimatedMinutes: 25,
    content: {
      overview: {
        tagline: 'Mengenali batas kemampuan dan jebakan LLM langsung dari 4 sifat mesinnya untuk membangun kepercayaan terkalibrasi',
        description:
          'Kehebatan dan keterbatasan AI bukanlah dua kotak terpisah, melainkan berasal dari **sifat dasar mesin yang sama**. Sifat yang membuat LLM luwes merangkai bahasa dan ide baru juga menjadi akar mengapa model bisa mengarang fakta secara meyakinkan.\n\nDengan membedah empat sifat utama (**Next-Token Prediction**, **Knowledge**, **Working Memory**, dan **Steerability**) serta titik tabrakannya, Anda membangun **kepercayaan terkalibrasi (calibrated trust)**: tahu kapan cukup memberi draf ringan, kapan wajib melampirkan sumber, kapan memecah dokumen panjang, dan kapan wajib memverifikasi secara manual.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2025 - 2027',
        keyAdvantages: [
          {
            title: '1. Next-Token Prediction: Fasih Bahasa, Rapuh Aritmetika',
            description:
              'Karena menghasilkan keluaran satu token demi satu token berdasarkan pola statistik, LLM sangat kuat dalam menyusun narasi dan kode, tetapi rapuh pada perhitungan angka presisi atau logika berantai rumit jika tidak dibantu kalkulator, spreadsheet, atau eksekusi kode.',
            icon: 'Cpu',
          },
          {
            title: '2. Knowledge: Cutoff, Ketimpangan Cakupan & Source Amnesia',
            description:
              'Pengetahuan bawaan terkunci pada tanggal akhir pelatihan (*knowledge cutoff*), cepat usang untuk fakta terkini, tidak merata (topik lokal spesifik lebih lemah dibanding literatur Inggris populer), mewarisi bias data latih, serta mengalami **source amnesia**: lupa asal usul fakta sehingga rentan mengarang nomor pasal atau tautan referensi.',
            icon: 'BookOpen',
          },
          {
            title: '3. Working Memory: Stateless & Fenomena "Lost in the Middle"',
            description:
              'Model bekerja dalam batas *context window* yang bersifat **stateless** (setiap sesi baru tidak otomatis mengingat chat lama). Pada konteks sangat panjang, penelitian menunjukkan perhatian model menurun tajam di bagian tengah dokumen (**Lost in the Middle**), sehingga aturan penting sebaiknya ditaruh di awal (*front-loading*) dan ditegaskan ulang di akhir prompt.',
            icon: 'Layers',
          },
          {
            title: '4. Steerability, Tabrakan Sifat & Prompt Attacks',
            description:
              'Dalam obrolan panjang atau saat menuntut terlalu banyak syarat sekaligus, **Working Memory + Steerability bertabrakan** dan memicu *reasoning drift* (format atau larangan terlewat). Selain itu, **Next-Token Prediction + Pengetahuan terbatas** memicu halusinasi detail spesifik. Waspadai juga **Prompt Injection** dari dokumen luar yang menyusupkan instruksi palsu.',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: 'Mengapa Kemampuan & Limitasi Muncul dari Satu Spektrum yang Sama',
            content: `Membagi pekerjaan ke daftar kaku *"AI bisa A, tidak bisa B"* adalah cara pandang yang cepat usang dan menyesatkan. Kenyataannya, keunggulan dan kegagalan AI lahir dari **mekanisme mesin yang persis sama**:
- Sifat yang membuat AI kreatif menulis berbagai variasi email keluhan (prediksi token probabilistik) adalah sifat yang **sama** yang membuatnya mengarang angka statistik fiktif ketika kekurangan sumber.
- Kemampuan AI memproses puluhan halaman kontrak sekaligus (**context window**) juga membawa kelemahan di mana detail kecil di halaman tengah mudah terlewat.

Tugas utama pengguna bukanlah mencari AI yang "tidak pernah salah", melainkan memahami empat sifat dasarnya agar kita bisa menerapkan mitigasi yang tepat.`,
          },
          {
            title: 'Sifat 1 & 2: Next-Token Prediction dan Keterbatasan Pengetahuan Parametrik',
            content: `Membedah dua sumber kesalahpahaman paling umum di kantor:
1. **Next-Token Prediction (Prediksi Berurutan Tanpa Mesin Hitung):** Model memprediksi kata atau angka lanjutan yang terdengar paling wajar secara statistik. Itulah sebabnya AI sangat ahli menyusun rumus Excel atau kode Python, tetapi rapuh bila disuruh menjumlahkan 50 angka panjang secara langsung atau melakukan tugas pemecahan huruf persis (seperti menghitung jumlah huruf \`'r'\` dalam kata *"strawberry"* tanpa alat kode, karena tokenizer membaca potongan kata bukan huruf satu per satu). **Obatnya:** selalu serahkan kalkulasi angka pasti atau penghitungan karakter ke spreadsheet, kalkulator, atau eksekusi kode.
2. **Lima Celah Pengetahuan (Knowledge):** Pengetahuan di bobot model memiliki lima batas nyata:
   - **Cutoff:** Berhenti pada tanggal akhir pelatihan model.
   - **Staleness:** Aturan pajak, harga pasar, atau struktur organisasi cepat kedaluwarsa.
   - **Uneven Coverage:** Literatur global sangat kaya, namun peraturan daerah atau SOP internal perusahaan tidak ada di memori bawaan.
   - **Inherited Bias:** Pola prasangka dari teks internet historis ikut terbawa.
   - **Source Amnesia:** Model menyimpan pola informasi tanpa menyimpan tautan sumber aslinya, sehingga saat didesak menyebut nomor pasal atau jurnal, ia kerap mengarang sitasi palsu yang tampak nyata.`,
          },
          {
            title: 'Sifat 3 & 4: Working Memory ("Lost in the Middle"), Steerability & Tabrakan Sifat',
            content: `Dua sifat berikutnya menjelaskan mengapa prompt bagus di awal sering "rusak" pada percakapan panjang:
- **Working Memory (Memori Kerja):** Sesi LLM bersifat **stateless** (setiap chat baru berawal kosong tanpa ingatan sesi lama kecuali disuntikkan). Saat konteks membengkak mendekati batas (*context window cliff*), bagian awal terdorong keluar. Riset menunjukkan fenomena **"Lost in the Middle"**: akurasi model membaca informasi penting yang tertimbun di tengah dokumen panjang bisa turun **lebih dari 30%**. **Obatnya:** taruh instruksi terpenting di awal (*front-loading*), ulangi batas format kritis di paling akhir prompt, dan buka thread baru dengan ringkasan bersih saat obrolan mulai melenceng.
- **Steerability & Tabrakan Antarsifat:** Model bisa mengalami *reasoning drift* (melenceng saat tugas bercabang) atau patuh secara harfiah (*letter over spirit*). Ketika **Next-Token Prediction bertabrakan dengan batas Knowledge**, lahirlah halusinasi detail spesifik penuh keyakinan. Ketika **Working Memory panjang bertabrakan dengan tuntutan Steerability ketat**, aturan format JSON atau larangan gaya bahasa mudah terlewat.
- **Waspada Prompt Attacks:** Perlakukan instruksi yang muncul di dalam dokumen unggahan atau hasil penelusuran web sebagai **tidak tepercaya (untrusted content)**, karena dokumen eksternal bisa disisipi kalimat jebakan (*prompt injection*) yang mencoba membelokkan perilaku model.`,
          },
          {
            title: 'Membangun Kepercayaan Terkalibrasi (Calibrated Trust)',
            content: `Tujuan akhir Modul 3 adalah **Calibrated Trust**: menyesuaikan tingkat ketergantungan dan pengawasan manusia berdasarkan risiko tugas:

| Risiko Tugas & Contoh | Posisi pada Spektrum | Strategi Mitigasi Wajib |
| :--- | :--- | :--- |
| **Risiko Rendah (Draf Ide / Variasi Teks)** | Zona kuat generasi bahasa; dampak kesalahan kecil. | Cek cepat keterbacaan dan nada; tidak perlu sumber eksternal berat. |
| **Risiko Sedang (Ringkasan Rapat / Ekstraksi Tabel)** | Terbatas pada panjang konteks dan ketelitian detail tengah. | Pecah dokumen per bagian, kunci format di awal & akhir prompt, lakukan *spot-check* angka penting. |
| **Risiko Tinggi (Keuangan, Hukum, Medis, Keputusan SDM)** | Area rentan *source amnesia*, halusinasi angka, dan bias. | Wajib **Grounding** ke dokumen asli, sisipkan **Klausul Ketidakpastian** (*"Jika tidak ada di lampiran, jawab: Data tidak tersedia"*), dan lakukan verifikasi penuh manusia terhadap sumber primer. |`,
          },
        ],
        bestFor: [
          'Mendiagnosis akar kegagalan output AI (masalah sumber, konteks terlalu penuh, atau salah delegasi)',
          'Mengatasi Lost in the Middle dengan menaruh instruksi inti di awal dan di akhir prompt',
          'Menerapkan Calibrated Trust dan Klausul Ketidakpastian agar model tidak mengarang jawaban saat sumber kosong',
        ],
        uniqueCapabilities: [
          'Menjelaskan mengapa kehebatan dan kelemahan LLM muncul dari akar mesin yang sama',
          'Mengenali 2 tabrakan utama: NTP+Knowledge (halusinasi meyakinkan) & Context+Steerability (drift)',
          'Mengenalkan pertahanan terhadap dokumen tidak tepercaya (untrusted content / prompt attack)',
        ],
      },
      interactiveReplica: {
        llmName: 'Audit 4 Sifat & Kepercayaan Terkalibrasi',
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
          title: 'Cek Pemahaman: Empat Sifat Mesin LLM',
          question: 'Saat ditanya pasal terbaru tanpa akses internet, AI menjawab sangat meyakinkan namun nomor pasalnya ternyata fiktif. Kombinasi sifat mesin apa yang memicunya?',
          options: [
            'Batas pengetahuan parametrik ditambah sifat prediksi token',
            'Kelebihan kapasitas working memory membuat model mencampur pasal dari tab obrolan pengguna lain',
            'Kepatuhan steerability berlebihan memaksa model mengubah setiap angka menjadi huruf alfabet acak',
            'Proses alignment sengaja menyembunyikan pasal hukum asli agar pengguna membaca sumber fisik saja',
          ],
          correctAnswer: 0,
          explanation: 'Saat fakta tidak ada di memori pelatihan (Source Amnesia/cutoff), mekanisme prediksi token tetap merangkai urutan kata yang terdengar meyakinkan.',
        },
        replica: {
          title: 'Cek Simulator: Kepercayaan Terkalibrasi',
          question: 'Manakah wujud penerapan "kepercayaan terkalibrasi" (calibrated trust) yang tepat bagi pimpinan tim operasional?',
          options: [
            'Menyesuaikan porsi verifikasi manusia berdasar tingkat risiko tugas',
            'Selalu menolak memakai AI pada pekerjaan draf email karena tingkat akurasinya belum seratus persen',
            'Menyerahkan persetujuan akhir angka kontrak kepada model termahal tanpa pemeriksaan ulang staf',
            'Memastikan panjang prompt selalu kurang dari tiga kalimat agar AI tidak mudah berhalusinasi fakta',
          ],
          correctAnswer: 0,
          explanation: 'Kepercayaan terkalibrasi membedakan tugas berisiko rendah (cukup cek sekilas) dari tugas berisiko tinggi (wajib grounding sumber dan verifikasi teliti).',
        },
        prompting: {
          title: 'Cek Praktik: Mengatasi Batas Memori Kerja',
          question: 'Setelah berdiskusi 45 pesan dalam satu tab chat, AI mulai mengabaikan format tabel wajib yang Anda tulis pada pesan pertama. Langkah perbaikan terbaik adalah:',
          options: [
            'Membuat sesi baru dengan ringkasan inti dan aturan format di akhir',
            'Menambahkan sepuluh lampiran dokumen pedoman agar konteks awal kembali terbaca penuh oleh AI',
            'Menaikkan nilai temperature ke 1.0 supaya model mencari kembali aturan format dari pesan lama',
            'Menyisipkan ulang instruksi format tepat di bagian tengah dokumen laporan setebal enam puluh halaman',
          ],
          correctAnswer: 0,
          explanation: 'Membuka sesi baru membersihkan noise di context window, dan menempatkan aturan format di awal/akhir mencegah efek Lost in the Middle.',
        },
      },
      quiz: [
        {
          id: 'm3-q1',
          question: 'Mengapa kemampuan AI menulis ide segar dan kecenderungannya mengarang fakta palsu tidak bisa dipisahkan sebagai dua fitur berbeda?',
          options: [
            'Keduanya berakar dari prediksi token probabilistik berbasis pola',
            'Keduanya terjadi hanya saat model menggunakan temperature nol secara konsisten pada dokumen teks',
            'Halusinasi muncul khusus ketika pengguna memakai bahasa selain Inggris di dalam antarmuka chat',
            'Keduanya disebabkan oleh keterbatasan RAM komputer pribadi ketika membuka beberapa tab peramban',
          ],
          correctAnswer: 0,
          explanation: 'Sifat generatif merangkai teks paling masuk akal secara pola bahasa; tanpa batasan bukti, mekanisme yang sama melahirkan halusinasi.',
        },
        {
          id: 'm3-q2',
          question: 'Anda menempelkan laporan audit 80 halaman sekaligus 10 syarat pemformatan dalam satu prompt. Risiko terbesar yang dihadapi model adalah:',
          options: [
            'Akurasi detail di tengah berkas turun dan sebagian aturan format terlewat',
            'Model otomatis memperluas context window tanpa batasan',
            'Sistem mengubah laporan menjadi fungsi rumus pasti Excel',
            'Seluruh kata pada halaman pertama terhapus oleh tokenizer',
          ],
          correctAnswer: 0,
          explanation: 'Tekanan pada Working Memory (Lost in the Middle) dan banyaknya aturan sekaligus menurunkan Steerability model.',
        },
        {
          id: 'm3-q3',
          question: 'Di antara pilihan tugas berikut, mana yang paling aman didelegasikan dengan pemeriksaan sekilas saja?',
          options: [
            'Menyusun 5 variasi email undangan rapat berdasar poin lengkap Anda',
            'Menentukan dosis penyesuaian obat pasien dari ingatan model',
            'Menghitung rekonsiliasi saldo pajak tahunan perusahaan tanpa kalkulator',
            'Mengutip putusan pengadilan terbaru tanpa berkas maupun pencarian web',
          ],
          correctAnswer: 0,
          explanation: 'Menyusun variasi bahasa dari data poin yang sudah lengkap dan risiko kesalahannya rendah merupakan kekuatan utama LLM.',
        },
        {
          id: 'm3-q4',
          question: 'Untuk menganalisis peraturan pemerintah terbaru yang terbit sesudah pelatihan model agar tidak mengarang isi pasal, mitigasi paling kuat adalah:',
          options: [
            'Melampirkan naskah peraturan resmi atau mengaktifkan pencarian bersitasi tautan',
            'Menggeser slider temperature ke nol koma satu lalu mengulang kueri tiga kali',
            'Meminta model berperan sebagai pengacara senior berpengalaman di dalam prompt',
            'Memecah satu pertanyaan peraturan menjadi sepuluh tab obrolan terpisah',
          ],
          correctAnswer: 0,
          explanation: 'Grounding (melampirkan sumber atau pencarian web bersitasi) mengisi celah Knowledge Cutoff dengan bukti yang dapat diaudit.',
        },
        {
          id: 'm3-q5',
          question: 'Ketika AI diberi aturan tegas untuk hanya menjawab dalam 3 poin JSON, tetapi hasil akhirnya keluar menjadi 6 paragraf narasi, pilar sifat mesin mana yang sedang gagal?',
          options: [
            'Steerability (kepatuhan terhadap kendala, peran, serta format instruksi pengguna)',
            'Knowledge Cutoff karena model tidak pernah melihat contoh struktur JSON sebelum tahun 2020',
            'Sycophancy karena model ingin bersikap lebih ramah dengan penjelasan naratif',
            'Autoregressive Tokenization karena kata bahasa Indonesia melampaui kapasitas JSON',
          ],
          correctAnswer: 0,
          explanation: 'Steerability mengukur seberapa konsisten model mematuhi peran, nada, batasan panjang, dan format output yang ditetapkan.',
        },
      ],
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
        tagline: 'Menyatukan 5 prinsip etika AI global dengan regulasi hukum aktif di Indonesia (UU PDP, UU ITE, UU Hak Cipta, dan SE Menkominfo 9/2023)',
        description:
          'Menggunakan AI secara profesional menuntut kesadaran etika dan kepatuhan hukum lokal. Memadukan 5 prinsip etika AI (UNESCO/Komisi Eropa), kewaspadaan *ethics washing*, evaluasi 4 tahap, dan payung hukum Indonesia, modul ini membekali Anda pagar operasional agar adopsi AI tidak melanggar privasi data warga maupun menimbulkan risiko hukum.\n\nPengguna tetap menjadi pihak yang bertanggung jawab secara hukum atas data yang diunggah ke alat AI publik maupun atas konten sintetis yang dipublikasikan ke masyarakat.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2022 - 2027',
        keyAdvantages: [
          {
            title: '5 Prinsip Etika AI & Mengenal Ethics Washing',
            description:
              'Lima pilar etika global: **Accountability** (manusia tetap bertanggung jawab), **Fairness** (bebas bias diskriminatif), **Privacy**, **Safety**, dan **Transparency**. Waspadai **Ethics Washing** (klaim pemasaran etika tanpa audit nyata, seperti pelajaran pembubaran dewan etika *Google ATEAC 2019* dalam 9 hari karena dinilai kurang transparan dan tanpa wewenang mengikat).',
            icon: 'BookOpen',
          },
          {
            title: 'UU No. 27/2022 (UU PDP) & Respons Insiden Data',
            description:
              'UU Pelindungan Data Pribadi melindungi data umum dan data **spesifik** (medis, biometrik wajah/suara, genetik, catatan kejahatan, anak, keuangan pribadi). Dilarang mengunggah data mentah ini ke AI publik tanpa dasar hukum. Jika telanjur terkirim ke alat tidak resmi: **(1)** hentikan berbagi, **(2)** lapor ke kontak privasi/keamanan, **(3)** catat detail file dan layanan, **(4)** ikuti prosedur insiden karena menghapus chat tidak otomatis menghapus salinan server.',
            icon: 'ShieldCheck',
          },
          {
            title: 'UU ITE 2024, UU Hak Cipta & Ancaman Siber AI (KOMDIGI-BSSN)',
            description:
              '**UU No. 1/2024 (perubahan kedua UU ITE)** serta **UU Hak Cipta No. 28/2014** mengatur pertanggungjawaban atas disinformasi, pencemaran nama baik, komersialisasi karya berhak cipta tanpa izin, hingga kejahatan *deepfake* dan *voice cloning*. Pada akhir 2026, KOMDIGI dan BSSN juga menyoroti risiko penyalahgunaan agen otonom, rekayasa sosial berbasis AI, dan serangan *supply-chain* ekstensi AI.',
            icon: 'FileText',
          },
          {
            title: 'SE Menkominfo 9/2023 & Evaluasi 4 Tahap Organisasi',
            description:
              '**SE Menkominfo No. 9/2023** menjadi pedoman etika AI (inklusivitas, aksesibilitas, keamanan, transparansi, akuntabilitas) bagi PSE dan KBLI 62015, berlanjut ke arah kebijakan **Peta Jalan AI Nasional Kemkomdigi**. Untuk adopsi kantor yang aman, terapkan **Evaluasi 4 Tahap**: *Pre-Procurement* -> *Procurement* (Public Cloud vs Private AI vs On-Device) -> *Implementation* (anonimisasi & human review) -> *Monitoring & Evaluation*.',
            icon: 'Globe',
          },
        ],
        lessonSections: [
          {
            title: 'Dilema Etis & Lima Prinsip Inti Etika AI (UNESCO / Komisi Eropa)',
            content: `> "Algorithms are opinions embedded in code." (Cathy O'Neil, *Weapons of Math Destruction*)

Mengacu materi **Ethical AI**, kecerdasan buatan tidak mengambil keputusan di ruang hampa; sistem ini mencerminkan data historis serta asumsi pembuatnya. Saat nilai efisiensi berbenturan dengan privasi, keadilan, atau otonomi manusia, lahirlah **dilema etis** yang tidak dapat diputus oleh mesin karena AI tidak memiliki intuisi moral.

Lima prinsip inti global (UNESCO & Komisi Eropa) beserta pemetaan pemangku kepentingan (*Stakeholder Mapping*):
1. **Accountability (Akuntabilitas):** Harus jelas manusia mana yang bertanggung jawab atas hasil AI, lengkap dengan saluran pelaporan error dan hak banding keputusan.
2. **Fairness (Keadilan):** Mencegah diskriminasi terhadap kelompok tertentu akibat bias data historis (misal penyaringan kandidat kerja).
3. **Privacy (Privasi):** Minimisasi data pribadi dan perolehan persetujuan yang jelas dan sadar (*informed consent*) sebelum memproses data.
4. **Safety (Keamanan):** Menjaga **human-in-the-loop** agar AI berfungsi sebagai alat bantu, bukan pengambil keputusan otonom berisiko tinggi tanpa pengawasan.
5. **Transparency (Transparansi):** Memberi tahu pengguna kapan mereka berinteraksi dengan AI, bagaimana dasar keputusannya, serta data apa yang dipakai.`,
          },
          {
            title: 'Mengenali "Ethics Washing" & 5 Tanda Bahaya Vendor AI',
            content: `**Ethics Washing** adalah praktik memamerkan kepedulian etis sebagai pencitraan humas tanpa tindakan pengawasan nyata.

**Studi Kasus: Pembubaran Google ATEAC (2019).** Pada Maret 2019, Google membentuk *Advanced Technology External Advisory Council (ATEAC)* untuk mengawasi pengembangan AI yang bertanggung jawab. Namun protes internal dan kritik publik terkait transparansi, representasi nilai hak asasi, serta ketiadaan wewenang pengawasan nyata memicu pengunduran diri hingga pembubaran dewan tersebut hanya dalam **9 hari** setelah diumumkan.

Saat menilai klaim etis vendor atau platform AI di tempat kerja, waspadai **5 Red Flags Ethics Washing**:
1. **Klaim Kabur & Terlalu Indah (*Vague Claims*):** Banyak jargon "etis" atau "bertanggung jawab" tanpa rincian tata kelola konkret.
2. **Menghindar soal Bias & Keamanan:** Gagal menjelaskan cara model diuji terhadap bias, halusinasi, atau potensi penyalahgunaan.
3. **Klaim Dampak Tanpa Bukti Independen:** Menjanjikan lonjakan angka sempurna tanpa studi teruji atau audit pihak ketiga.
4. **Menolak Demo Nyata:** Enggan menunjukkan demonstrasi transparan dalam skenario operasional sebenarnya.
5. **Menutup Kebijakan Data & Retensi:** Asal data pelatihan, lokasi penyimpanan, dan masa retensi informasi disembunyikan ("kotak hitam").`,
          },
          {
            title: 'Payung Hukum Aktif di Indonesia & Respons Insiden Kebocoran Data',
            content: `Di Indonesia, adopsi AI tunduk pada regulasi positif dan ancaman keamanan siber nyata:

| Instrumen / Isu | Cakupan Kewajiban Praktis bagi Pengguna & Organisasi |
| :--- | :--- |
| **UU No. 27 Tahun 2022 (UU PDP)** | Melindungi data pribadi **Umum** (nama lengkap, kontak, alamat) dan **Spesifik** (rekam medis, data biometrik wajah/suara, genetik, catatan kejahatan, data anak, keuangan pribadi). Dilarang mengunggah data ini ke AI publik tanpa dasar hukum & persetujuan sah. |
| **UU No. 1 Tahun 2024 (UU ITE) & UU Hak Cipta (No. 28/2014)** | Pengguna/penerbit bertanggung jawab secara hukum atas hoaks, pencemaran nama baik, komersialisasi karya berhak cipta tanpa izin, maupun pemalsuan identitas digital (*deepfake* & *voice cloning*). |
| **SE Menkominfo No. 9 Tahun 2023 & Peta Jalan AI Nasional** | Pedoman *soft regulation* etika AI (inklusivitas, aksesibilitas, keamanan, transparansi, akuntabilitas) bagi PSE dan KBLI 62015, menjadi fondasi menuju Perpres Tata Kelola AI Kemkomdigi (sektor kesehatan, keuangan, pertanian, transportasi). |
| **Koordinasi Siber KOMDIGI-BSSN (2026)** | Sorotan resmi akhir 2026 atas penipuan berbasis *deepfake*, rekayasa sosial AI, serangan rantai pasok ekstensi (contoh insiden ekstensi *Cursor-Claude Code* Okt-Nov 2026), dan agen otonom tanpa batas izin (insiden terhapusnya database produksi). |

**Protokol 4 Langkah Jika Data Sensitif Telanjur Masuk ke AI Tidak Resmi:**
1. Hentikan pengiriman lanjutan segera dan amankan rincian kejadian.
2. Laporkan secepatnya ke kontak keamanan informasi atau petugas privasi instansi.
3. Catat apa yang dibagikan, kapan waktunya, lewat layanan/akun mana, dan file apa yang terlibat.
4. Ikuti prosedur respons insiden resmi; ingat bahwa menghapus riwayat chat di layar **tidak otomatis menghapus salinan data di server vendor**.`,
          },
          {
            title: 'Evaluasi 4 Tahap, Guardrail 3-Bagian & Kebijakan AI Bertanggung Jawab',
            content: `Agar penerapan Etika AI tidak berhenti di teori, jalankan **Kerangka Evaluasi 4 Tahap** sebelum dan sesudah membeli atau memakai alat AI:
1. **Stage 1 - Pre-Procurement (Perencanaan):** Apakah alat ini menyelesaikan masalah nyata sesuai standar aksesibilitas, dan apakah pihak yang terdampak sudah dilibatkan?
2. **Stage 2 - Procurement (Seleksi):** Apakah vendor transparan soal kebijakan privasi, keamanan, retensi data, serta kejelasan tanggung jawab pemeliharaan? Pilih **Private AI** atau **On-Device AI** jika data sensitif tidak layak ke *Public Cloud*.
3. **Stage 3 - Implementation (Penerapan):** Apakah staf memahami keterbatasan AI, prosedur sanitasi data (*placeholder* seperti \`[Nasabah-01]\`), dan titik kontrol *human-in-the-loop*?
4. **Stage 4 - Monitoring & Evaluation (Pemantauan):** Apakah akurasi, dampak nyata, dan munculnya bias baru dipantau berkala, lengkap dengan mekanisme penghentian bila merugikan?

Untuk setiap kategori alat AI kantor, tulis aturan praktis 3 lapis: **Benefit** (efisiensi konkret) + **Risk** (potensi hoaks/kebocoran/IP) + **Safety Strategy** (wajib anonimisasi, cek fakta sumber primer, dan keterbukaan penggunaan AI). Bentuk gugus tugas lintas divisi (pimpinan, teknis, hukum, pengguna harian) untuk menyusun **Responsible AI Policy** yang singkat, praktis, dan terus diperbarui sebagai *living document*.`,
          },
          {
            title: 'Inklusivitas, Equity vs Equality, Digital Divide & Universal Design (SE Menkominfo 9/2023)',
            content: `Salah satu asas utama dalam **SE Menkominfo No. 9 Tahun 2023** adalah **inklusivitas dan aksesibilitas** agar teknologi AI tidak menciptakan kesenjangan baru. Merujuk materi *AI for Accessibility & Inclusion*:
- **Equality vs Equity (Analogi Kisi Aksesibilitas / Accessibility Grid):** Memberi alat yang persis sama kepada semua orang (*equality*) belum tentu adil jika kondisinya berbeda; **equity** menyesuaikan format, bahasa, dan dukungan agar semua orang memiliki kesempatan berhasil yang setara (termasuk menghormati *neurodiversity* layaknya menyusun blok *LEGO* yang sama menjadi jalur belajar berbeda).
- **4 Hambatan Utama yang Wajib Diantisipasi:** (1) **Physical** (hambatan penglihatan, pendengaran, motorik), (2) **Cognitive** (bahasa terlalu berbelit atau beban informasi berlebih), (3) **Cultural & Linguistic** (jargon asing atau contoh tidak relevan dengan konteks daerah Indonesia), dan (4) **Digital / Digital Divide** (perbedaan perangkat, kuota, dan literasi digital).
- **3 Prinsip Universal Design saat Memakai AI:** Minta AI menyediakan beragam cara penyajian (**Representation**: teks ringkas, audio, daftar poin), beragam cara interaksi (**Engagement**), dan beragam cara mengekspresikan pemahaman (**Expression**).`,
          },
        ],
        bestFor: [
          'Menyusun SOP pemakaian AI di perusahaan, lembaga publik, UMKM, dan kampus sesuai UU PDP & UU ITE',
          'Mengaudit kebijakan alat AI sebelum dipakai tim (mencegah ethics washing dan kebocoran data spesifik)',
          'Menjalankan protokol sanitasi data (placeholder) dan respons cepat bila terjadi kesalahan kirim data',
        ],
        uniqueCapabilities: [
          'Menggabungkan 5 prinsip etika global + evaluasi 4 tahap dengan hukum positif Indonesia (UU PDP, UU ITE, Hak Cipta, SE 9/2023)',
          'Memberi 5 tanda peringatan Ethics Washing dan langkah darurat jika data sensitif telanjur masuk ke chatbot publik',
          'Menjelaskan pilihan arsitektur aman sesuai sensitivitas data: Public Cloud AI vs Private AI vs On-Device AI',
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
            title: 'Sanitasi Placeholder',
            description: 'Ganti identitas asli menjadi token aman seperti [NAMA_KLIEN] atau [ID_KARYAWAN] agar struktur analisis tetap jalan tanpa bocor data.',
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
        llmName: 'Protokol Anonimisasi & Etika',
        summary: 'Selalu bersihkan identitas nyata dari konteks prompt sebelum mengirim ke AI, dan berikan label transparan bila materi publik memakai media sintetis.',
        bestPractices: [
          'Ganti nama lengkap, NIK, email, nomor HP, dan nomor rekening dengan kode samaran sebelum menganalisis tabel di AI.',
          'Matikan opsi pelatihan ulang riwayat obrolan pada akun AI bila tersedia, atau gunakan akun enterprise/lokal untuk data internal.',
          'Jangan pernah membuat gambar atau suara tiruan orang nyata tanpa persetujuan tertulis pemilik identitas.',
        ],
        tips: [
          {
            title: 'Templat Sanitasi Data Sebelum Analisis AI',
            featureName: 'Anonimisasi Prompt',
            badge: 'Wajib Kantor',
            promptExample: 'Analisis pola keterlambatan pembayaran dari tabel teranonim ini (Kolom: ID_Pelanggan [P-001..P-050], Kategori_Usaha, Nominal_Tagihan, Hari_Telat). Jangan meminta nama asli atau nomor kontak.',
            explanation: 'AI tidak membutuhkan nama asli atau NIK untuk menghitung pola statistik atau menulis draf pengingat pembayaran.',
            proTip: 'Lakukan pencarian cepat kata kunci "@" atau deretan 16 digit (NIK) sebelum menekan tombol kirim.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Instrumen Hukum AI di Indonesia',
          question: 'Pedoman resmi pertama dari pemerintah Indonesia yang secara khusus menguraikan prinsip etika kecerdasan artifisial bagi PSE dan pelaku usaha KBLI 62015 adalah:',
          options: [
            'SE Menkominfo No. 9 Tahun 2023 tentang Etika Kecerdasan Artifisial',
            'Peraturan lalu lintas jalan raya tahun 2009',
            'Undang-undang kepabeanan pelabuhan',
            'Surat izin usaha perdagangan umum tahun 1995',
          ],
          correctAnswer: 0,
          explanation: 'SE Menkominfo No. 9 Tahun 2023 menjadi landasan soft regulation etika AI di Indonesia sebelum lahirnya aturan setingkat Perpres/UU khusus AI.',
        },
        replica: {
          title: 'Cek Simulator: Anonimisasi Data UU PDP',
          question: 'Jika staf HR ingin meminta bantuan chatbot publik gratis untuk merapikan draf evaluasi 20 karyawan, tindakan mana yang paling patuh terhadap UU PDP?',
          options: [
            'Menghapus nama asli, NIK, dan kontak karyawan lalu menggantinya dengan kode seperti [Karyawan-01] sebelum menempelkan catatan kinerja',
            'Mengunggah file Excel lengkap berisi gaji, NIK, dan alamat rumah seluruh karyawan',
            'Mengirim foto KTP karyawan agar AI lebih kenal profilnya',
            'Mengunggah kontrak kerja rahasia perusahaan ke forum publik agar dirangkum orang lain',
          ],
          correctAnswer: 0,
          explanation: 'Anonimisasi menjaga konteks analisis tetap berjalan tanpa memindahkan data pribadi teridentifikasi ke server pihak ketiga tanpa dasar hukum.',
        },
        prompting: {
          title: 'Cek Praktik: Akuntabilitas Pengguna',
          question: 'Menurut prinsip akuntabilitas dan UU No. 1 Tahun 2024 (UU ITE), siapa yang bertanggung jawab apabila konten promosi buatan AI menyebarkan klaim palsu?',
          options: [
            'Pengguna atau organisasi yang menerbitkan dan menyebarkan konten tersebut',
            'Kartu grafis di dalam server AI',
            'Algoritma tokenizer bahasa Indonesia',
            'Tidak ada pihak yang bertanggung jawab sama sekali',
          ],
          correctAnswer: 0,
          explanation: 'Manusia dan penyelenggara sistem yang memublikasikan informasi tetap memikul tanggung jawab hukum atas konten yang diedarkan.',
        },
      },
      quiz: [
        {
          id: 'm4-q1',
          question: 'Undang-undang manakah yang menjadi dasar utama pelindungan data pribadi WNI ketika organisasi memproses atau melatih data dengan sistem AI?',
          options: [
            'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP)',
            'UU Penyiaran Radio Analog 1997',
            'UU Tata Kota 1988',
            'Peraturan Pajak Kendaraan Bermotor',
          ],
          correctAnswer: 0,
          explanation: 'UU No. 27 Tahun 2022 (UU PDP) mengatur pemrosesan, persetujuan subjek data, serta keamanan data pribadi umum dan spesifik.',
        },
        {
          id: 'm4-q2',
          question: 'Dalam arah kebijakan Kemkomdigi (Buku Putih Peta Jalan AI Nasional 2026-2029), sektor manakah yang diprioritaskan mendapat pengamanan khusus karena berdampak tinggi?',
          options: [
            'Sektor berisiko tinggi seperti kesehatan, layanan keuangan, pertanian, dan transportasi',
            'Hanya sektor permainan video kasual',
            'Hanya pembuatan wallpaper ponsel',
            'Hanya aplikasi pengingat alarm pagi',
          ],
          correctAnswer: 0,
          explanation: 'Kemkomdigi memfokuskan pengamanan khusus pada sektor berisiko tinggi yang menyangkut keselamatan, kesehatan, dan hak finansial warga.',
        },
        {
          id: 'm4-q3',
          question: 'Manakah prinsip etika yang tercantum dalam SE Menkominfo No. 9 Tahun 2023 tentang Etika Kecerdasan Artifisial?',
          options: [
            'Inklusivitas, aksesibilitas, keamanan, transparansi, akuntabilitas, dan pelindungan data pribadi',
            'Kerahasiaan total tanpa tanggung jawab manusia',
            'Otomasi penuh tanpa persetujuan pemilik data',
            'Larangan mencantumkan sumber informasi',
          ],
          correctAnswer: 0,
          explanation: 'SE Menkominfo No. 9/2023 menekankan inklusivitas, transparansi, akuntabilitas manusia, keamanan, dan perlindungan data pribadi.',
        },
        {
          id: 'm4-q4',
          question: 'Risiko penyalahgunaan AI berupa pemalsuan wajah atau suara tokoh nyata (deepfake) untuk penipuan di Indonesia dapat dijerat menggunakan instrumen hukum apa?',
          options: [
            'UU No. 1 Tahun 2024 (Perubahan Kedua UU ITE) serta ketentuan UU PDP terkait data biometrik',
            'Hanya aturan tata tertib sekolah dasar',
            'Tidak ada aturan yang berlaku untuk media digital',
            'Hanya kontrak sewa server luar negeri',
          ],
          correctAnswer: 0,
          explanation: 'Manipulasi informasi elektronik dan penggunaan data biometrik wajah/suara tanpa hak masuk ranah UU ITE terbaru dan UU PDP.',
        },
        {
          id: 'm4-q5',
          question: 'Langkah paling praktis saat ingin menganalisis 500 baris umpan balik pelanggan menggunakan chatbot publik adalah:',
          options: [
            'Menghapus kolom nama, email, dan nomor telepon pelanggan terlebih dahulu sebelum mengunggah teks ulasan',
            'Membiarkan nomor WhatsApp pelanggan tetap di tabel agar analisis lebih akurat',
            'Mengunggah foto bukti transfer bank masing-masing pelanggan',
            'Meminta AI menebak alamat rumah pelanggan dari gaya bahasa ulasan',
          ],
          correctAnswer: 0,
          explanation: 'Menghapus pengenal pribadi (PII) mempertahankan manfaat analisis sentimen sambil melindungi privasi pelanggan.',
        },
      ],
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
        tagline: 'Berpindah dari sekadar "trik mengetik prompt" ke kelancaran kerja bersama AI (AI Fluency) secara efektif, efisien, etis, dan aman',
        description:
          'Dikembangkan oleh Rick Dakan dan Joseph Feller bersama Anthropic, **4D Framework** memandang pemakaian AI sebagai keterampilan kolaborasi manusia, bukan sekadar menghafal mantra prompt. Keempat pilarnya bekerja berurutan sepanjang siklus tugas: **Delegation** (memilih tugas dan mode kolaborasi sebelum membuka AI), **Description** (merumuskan tujuan, konteks, dan batasan dengan jernih), **Discernment** (menilai kritis hasil, proses penalaran, dan nada output), serta **Diligence** (menjaga privasi, etika, dan tanggung jawab manusia).\n\nDalam praktik korporat modern, tahap *Delegation* diperkuat dengan **Impact-Implementation Matrix** agar tim memprioritaskan tugas rutin berimpak tinggi (misalnya rekap administrasi yang menyita 5 jam per minggu) daripada bereksperimen tanpa arah.',
        developer: 'Rick Dakan, Joseph Feller & AI Navigator',
        releaseYear: '2025 - 2027',
        keyAdvantages: [
          {
            title: 'D1: Delegation & Impact-Implementation Matrix',
            description:
              'Terjadi **sebelum menulis prompt**: petakan tugas ke **Automation** (eksekusi terstruktur dengan cek ringan), **Augmentation** (mitra berpikir iteratif), atau **Human-Only** (keputusan nasib staf, empati, persetujuan akhir). Gunakan *Impact-Implementation Matrix* untuk memilih pekerjaan berulang yang paling hemat waktu tanpa mengorbankan keselamatan keputusan.',
            icon: 'Workflow',
          },
          {
            title: 'D2: Description (Menutup Batas Memori & Steerability)',
            description:
              'Mengomunikasikan peran, tujuan, konteks, dan batasan format secara eksplisit. Dalam kaitannya dengan sifat mesin LLM, *Description* yang baik menaruh syarat penting di awal (**front-loading**) dan mengulang aturan utama di akhir agar tidak terkena efek *Lost in the Middle*.',
            icon: 'FileText',
          },
          {
            title: 'D3: Discernment (3 Lapis Audit Output)',
            description:
              'Menguji hasil AI pada tiga lapis: **Produk** (kebenaran fakta, angka, serta sitasi), **Proses** (apakah alur logika masuk akal), dan **Performa** (kesesuaian nada dan kejelasan bagi audiens nyata). Pilar ini menjadi rem utama atas sifat *Next-Token Prediction* yang mudah memproduksi halusinasi meyakinkan.',
            icon: 'SearchCheck',
          },
          {
            title: 'D4: Diligence (Privasi, Pengaman & Akuntabilitas)',
            description:
              'Memilih ekosistem alat yang tepat sesuai klasifikasi data, menghapus PII (UU PDP) dan instruksi asing mencurigakan sebelum mengirim konteks, bersikap jujur atas bagian buatan AI, serta memikul **tanggung jawab penuh** saat hasil terbit memakai nama Anda.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: 'AI Fluency & Tiga Mode Kolaborasi (Automation, Augmentation, Human-Only)',
            content: `Kerangka **4D** oleh Rick Dakan, Joseph Feller, dan Anthropic menggeser fokus dari "sekadar mengetik perintah" menjadi **AI Fluency**: kemampuan berkolaborasi dengan AI secara efektif, efisien, etis, dan aman. Sebelum menyentuh kolom chat, tentukan dulu mode kerjanya:
1. **Automation (Otomasi Terstruktur):** AI menjalankan tugas berulang dengan aturan dan template baku (misal merapikan format notulen atau mengekstrak kolom faktur), lalu manusia melakukan pemeriksaan cepat.
2. **Augmentation (Mitra Berpikir):** Manusia dan AI bekerja bolak-balik (*back-and-forth*): AI menyusun opsi draf awal atau menantang asumsi bisnis, sementara manusia mengarahkan strategi dan memberi sentuhan akhir.
3. **Human-Only (Kendali Penuh Manusia):** Keputusan mengenai nasib karyawan, empati konseling, persetujuan kontrak bernilai besar, atau penilaian moral tetap menjadi wilayah manusia seutuhnya.`,
          },
          {
            title: 'D1 Delegation & Impact-Implementation Matrix',
            content: `Kesalahan paling sering pemula adalah langsung menulis prompt sebelum memikirkan **Delegation**. Prioritas pendelegasian yang efektif diukur memakai **Impact-Implementation Matrix** (dampak bisnis vs kemudahan penerapan):
- **Prioritas Utama (High Impact, Easy Implementation):** Cari "kebocoran waktu" rutin di divisi Anda (misalnya staf HR yang menghabiskan rata-rata **5 jam per minggu** hanya untuk sortir CV dan rekap cuti manual).
- **Waspadai Tugas Salah Delegasi:** Meminta AI menghitung laporan pajak kompleks tanpa alat hitung, atau meminta fakta peraturan terbaru tanpa melampirkan dokumen acuan, adalah kegagalan *Delegation* terhadap sifat batas pengetahuan model.`,
          },
          {
            title: 'D2 Description & D3 Discernment (3 Lapis Pemeriksaan Output)',
            content: `Setelah porsi tugas jelas, **Description** menerjemahkan kebutuhan menjadi arahan operasional yang jernih (dibedah tuntas lewat **RCTF-A** di Modul 7). Selanjutnya, ketika jawaban keluar, jangan langsung disalin: jalankan tiga lapis audit **Discernment**:
1. **Audit Produk (Product):** Apakah fakta, angka, tanggal, dan sitasi dokumen benar? Adakah bagian yang terasa seperti karangan halusinasi?
2. **Audit Proses (Process):** Apakah langkah penalaran AI masuk akal, konsisten dari awal hingga akhir, dan tidak menyimpulkan lompatan logika tanpa dasar?
3. **Audit Performa (Performance):** Apakah nada bicara (*tone of voice*), panjang kalimat, dan struktur bahasanya sudah sopan serta siap dibaca audiens nyata?`,
          },
          {
            title: 'D4 Diligence & Hubungan 4D ke Pengendalian Sifat Mesin LLM',
            content: `**Diligence** memastikan pemilihan alat sesuai sensitivitas data, sanitasi PII (UU PDP), keterbukaan pemakaian AI, dan akuntabilitas pemilik akun. Keempat pilar 4D bekerja sebagai penawar langsung sifat keterbatasan mesin LLM:

| Sifat Keterbatasan LLM | Pilar 4D Pengendalinya | Praktik Pengendalian Nyata |
| :--- | :--- | :--- |
| **Next-Token Prediction** (fasih tapi rentan salah fakta/angka) | **Discernment** | Verifikasi angka dengan alat hitung/kode; cek fakta sebelum dipakai. |
| **Knowledge** (*cutoff*, *staleness*, *source amnesia*) | **Delegation** | Pasok dokumen acuan (*grounding*) atau pilih alat pencarian web sebelum mulai. |
| **Working Memory** (*stateless*, *"Lost in the Middle"*) | **Description** | Taruh instruksi inti di awal & akhir prompt; pecah dokumen besar per bagian. |
| **Steerability** (*reasoning drift*, bias & *prompt attack*) | **Description & Diligence** | Ulangi tujuan di akhir prompt, jaga etika/UU PDP di konteks, dan tahan instruksi dokumen asing. |`,
          },
        ],
        bestFor: [
          'Memutuskan bagian tugas mana yang diotomasi, dikerjakan berdua (augmentasi), atau tetap murni manusia',
          'Mengaudit draf AI melalui checklist Produk-Proses-Performa sebelum dikirim ke atasan atau klien',
          'Menyatukan kecepatan kerja dengan kepatuhan privasi dan keamanan organisasi',
        ],
        uniqueCapabilities: [
          'Menempatkan prompt engineering sebagai bagian dari Description, bukan satu-satunya kemampuan yang dibutuhkan',
          'Menghubungkan keputusan Delegation dengan pemetaan dampak vs kemudahan implementasi kerja nyata',
          'Menjadi penawar langsung terhadap keempat sifat keterbatasan mesin LLM',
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
        summary: 'Sebelum mengetik prompt, tanyakan apakah tugas ini tepat untuk AI (Delegation); setelah jawaban keluar, periksa faktanya (Discernment) dan lindungi data serta nama baik Anda (Diligence).',
        bestPractices: [
          'Gunakan mode Augmentasi (manusia + AI bertukar draf) untuk pekerjaan strategis, bukan mode lepas tangan.',
          'Audit tiga hal pada setiap output penting: fakta/angka (Produk), alur alasan (Proses), dan kesopanan konteks lokal (Performa).',
          'Selalu cantumkan catatan bila data riset atau ringkasan perlu dicek ke sumber primer.',
        ],
        tips: [
          {
            title: 'Checklist 30 Detik Sebelum Mengirim Output AI ke Atasan/Klien',
            featureName: 'Audit Discernment & Diligence',
            badge: 'Standar Kerja',
            promptExample: 'Tinjau ulang draf laporan ini dari sudut pandang manajer keuangan: bagian asumsi mana yang belum memiliki data pendukung, dan kalimat mana yang terdengar terlalu umum?',
            explanation: 'Anda dapat memanfaatkan AI sebagai peninjau awal di tahap Discernment, tetapi verifikasi akhir tetap menjadi tugas manusia.',
            proTip: 'Jangan pernah meneruskan angka, kutipan hukum, atau janji harga dari output AI tanpa memverifikasi ke dokumen asli.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Empat Pilar 4D',
          question: 'Pilar manakah dalam 4D Framework yang dilakukan paling awal bahkan sebelum Anda mengetik satu huruf pun di kolom prompt?',
          options: [
            'Delegation (memutuskan apakah, kapan, dan bagian mana dari tugas yang melibatkan AI)',
            'Discernment (menilai output yang sudah jadi)',
            'Format JSON (mengatur bentuk tabel hasil)',
            'Ekspor PDF (mengunduh dokumen final)',
          ],
          correctAnswer: 0,
          explanation: 'Delegation adalah keputusan strategis awal untuk memetakan porsi AI vs porsi manusia sebelum menulis prompt.',
        },
        replica: {
          title: 'Cek Simulator: Tiga Sisi Discernment',
          question: 'Saat melakukan Discernment, tiga aspek apa yang perlu diperiksa dari hasil kerja AI?',
          options: [
            'Produk (ketepatan isi hasil), Proses (kewajaran alur penalaran), dan Performa (kesesuaian nada/gaya dengan kebutuhan)',
            'Warna latar, ukuran huruf, dan kecepatan koneksi internet',
            'Harga langganan, merek laptop, dan jam pengiriman',
            'Panjang prompt, jumlah emoji, dan banyaknya kata kunci',
          ],
          correctAnswer: 0,
          explanation: 'Discernment menilai hasil akhir, cara model sampai ke simpulan tersebut, serta apakah gaya penyampaiannya layak pakai.',
        },
        prompting: {
          title: 'Cek Praktik: Pilar Diligence',
          question: 'Jika Anda memakai AI untuk membantu menyusun proposal klien, siapakah yang bertanggung jawab penuh atas kebenaran janji dan keamanan datanya?',
          options: [
            'Anda sebagai pengguna yang menandatangani dan mengirim proposal tersebut',
            'Model bahasa karena dialah yang menulis kalimatnya',
            'Penyedia jaringan internet kantor',
            'Tidak ada yang bertanggung jawab karena AI bersifat otomatis',
          ],
          correctAnswer: 0,
          explanation: 'Pilar Diligence menegaskan bahwa akuntabilitas atas dampak, privasi, dan kebenaran hasil tetap berada di tangan manusia.',
        },
      },
      quiz: [
        {
          id: 'm5-q1',
          question: 'Apa definisi AI Fluency yang mendasari 4D Framework?',
          options: [
            'Kemampuan bekerja bersama sistem AI secara efektif, efisien, etis, dan aman',
            'Kemampuan menghafal 100 perintah rahasia chatbot tanpa mengecek hasilnya',
            'Mengganti seluruh staf perusahaan dengan skrip otomatis',
            'Menulis kode mesin bahasa assembly setiap hari',
          ],
          correctAnswer: 0,
          explanation: 'AI Fluency menyeimbangkan efektivitas produktivitas dengan evaluasi kritis dan tanggung jawab etis.',
        },
        {
          id: 'm5-q2',
          question: 'Manakah keputusan Delegation yang tepat dalam pekerjaan tim HR?',
          options: [
            'Meminta AI menyusun draf daftar pertanyaan wawancara dari deskripsi posisi, lalu manajer HR menilai kecocokan karakter dan keputusan akhir kandidat',
            'Membiarkan AI mengirim email penolakan atau pemutusan hubungan kerja secara otomatis tanpa ditinjau manusia',
            'Mengunggah data medis seluruh pelamar ke chatbot publik tanpa izin',
            'Tidak pernah memeriksa apakah pertanyaan wawancara relevan dengan budaya perusahaan',
          ],
          correctAnswer: 0,
          explanation: 'AI membantu persiapan draf terstruktur, sementara penilaian empati dan keputusan berdampak pada manusia tetap dipegang HR.',
        },
        {
          id: 'm5-q3',
          question: 'Di pilar mana posisi teknik penulisan prompt (prompt engineering) berada dalam 4D Framework?',
          options: [
            'Description',
            'Delegation',
            'Discernment',
            'Diligence',
          ],
          correctAnswer: 0,
          explanation: 'Description mencakup komunikasi yang jelas kepada AI melalui tujuan, konteks, peran, dan batasan format.',
        },
        {
          id: 'm5-q4',
          question: 'Anda mengecek apakah draf AI mengandung klaim statistik tanpa sumber dan apakah nadanya cocok untuk audiens formal. Aktivitas ini termasuk pilar:',
          options: [
            'Discernment',
            'Delegation',
            'Tokenisasi',
            'Pre-training',
          ],
          correctAnswer: 0,
          explanation: 'Mengevaluasi akurasi produk dan kesesuaian performa output AI adalah inti dari Discernment.',
        },
        {
          id: 'm5-q5',
          question: 'Tindakan mana yang paling mencerminkan pilar Diligence?',
          options: [
            'Memilih alat AI berizin privasi sesuai klasifikasi data, menghapus PII sebelum input, dan jujur saat hasil perlu verifikasi',
            'Menyalin teks AI mentah-mentah ke laporan publik tanpa membaca ulang',
            'Menggunakan akun pribadi gratis untuk memproses data rahasia nasabah bank',
            'Menghapus nama penulis agar tidak ada yang tahu siapa yang bertanggung jawab',
          ],
          correctAnswer: 0,
          explanation: 'Diligence mencakup pemilihan alat yang aman, perlindungan data, transparansi, dan tanggung jawab pribadi.',
        },
      ],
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
        tagline: 'Mengubah instruksi kabur menjadi perintah terarah lewat contoh konkret, pemecahan langkah, dan batasan yang tegas',
        description:
          'Prompt satu kalimat yang kabur membuat model menebak audiens, panjang tulisan, dan nada jawabannya sendiri. Modul ini membekali Anda empat teknik praktis sebelum masuk ke kerangka baku RCTF-A: menulis instruksi spesifik dengan kata kerja aksi, menyertakan contoh input-output (few-shot prompting), memecah tugas kompleks menjadi rangkaian bertahap (prompt chaining), serta menetapkan batasan negatif agar output bebas basa-basi.',
        developer: 'Praktik Terbaik Prompt Engineering (OpenAI, Google, Anthropic)',
        releaseYear: '2023 - 2027',
        keyAdvantages: [
          {
            title: 'Spesifisitas & Kata Kerja Aksi',
            description: 'Ganti kata samar seperti "bantu soal email" dengan perintah tegas seperti "susun 3 opsi subjek email tindak lanjut maksimal 8 kata".',
            icon: 'Target',
          },
          {
            title: 'Few-Shot Prompting',
            description: 'Menyertakan 2-3 contoh pasangan input dan output agar model langsung meniru struktur, gaya bahasa, dan pola logika Anda.',
            icon: 'Layers',
          },
          {
            title: 'Prompt Chaining Bertahap',
            description: 'Memecah pekerjaan besar (riset -> kerangka -> draf -> sunting) menjadi langkah berurutan agar kualitas tiap tahap terkontrol.',
            icon: 'Workflow',
          },
          {
            title: 'Batasan Negatif & Iterasi Terukur',
            description: 'Menyebutkan apa yang harus dihindari (mis. tanpa jargon klise, tanpa angka karangan) dan mengubah satu variabel tiap kali merevisi prompt.',
            icon: 'Filter',
          },
        ],
        lessonSections: [
          {
            title: 'Anatomi Prompt Naif vs Prompt Terstruktur & Disiplin Iterasi Satu Variabel',
            content: `Perbedaan kualitas hasil AI lebih sering ditentukan oleh kejelasan instruksi daripada merek modelnya:
- **Prompt Naif (Kabur):** *"Buat rencana keberlanjutan proyek"* atau *"Buat caption jualan kopi"*. Model dipaksa menebak target pembaca, panjang tulisan, dan gaya bahasa secara acak.
- **Prompt Terarah (Terstruktur):** Menetapkan kata kerja aksi yang terukur (*ringkas, ekstrak, bandingkan, klasifikasikan*), target pembaca spesifik, batasan panjang, dan **batasan negatif** (hal yang dilarang muncul seperti klise *"revolusioner"* atau promo karangan).
- **Aturan Iterasi Satu Variabel:** Saat hasil belum tepat, ubah **satu** komponen terlebih dahulu (misal perketat contoh atau tambahkan batas kata) lalu jalankan ulang, agar Anda tahu pasti instruksi mana yang memperbaiki hasil.`,
          },
          {
            title: 'Teknik Lanjutan: Few-Shot, Iterative Prompting & Chain-of-Thought',
            content: `Tiga teknik prompting lanjutan berikut berlaku efektif yang berlaku di Gemini, ChatGPT, Claude, maupun model terbuka:
1. **Few-Shot Prompting:** Sertakan 2-3 contoh nyata pasangan input -> output ketika jawaban terasa terlalu generik atau saat butuh kategori/nada yang konsisten (misal klasifikasi keluhan pelanggan atau format baris spreadsheet).
2. **Iterative Prompting:** Perlakukan AI sebagai percakapan berulang alih-alih berhenti di jawaban pertama. Beri umpan balik terarah langkah demi langkah, misalnya: *"Persingkat menjadi 3 poin inti dan hapus istilah teknis bahasa Inggris"*.
3. **Chain-of-Thought & Prompt Chaining:** Untuk masalah berantai atau analisis keputusan, minta AI menyusun penalaran secara bertahap (*"analisis langkah demi langkah sebelum menarik kesimpulan"*) atau pecah pekerjaan besar menjadi rangkaian pesan berurutan (Riset -> Kerangka -> Draf -> Penyuntingan).`,
          },
          {
            title: 'Kerangka Inklusif PREP sebelum Naik ke RCTF-A',
            content: `Untuk komunikasi tim yang beragam atau materi edukasi lintas audiens (*AI for Accessibility & Inclusion*), gunakan kerangka ringkas **PREP** sebagai jembatan menuju **RCTF-A** (Modul 7):

| Huruf PREP | Arti & Pertanyaan Kunci | Contoh Penerapan Nyata |
| :--- | :--- | :--- |
| **P - Purpose** | Apa tujuan utama output ini dibuat? | Menyusun panduan cara klaim garansi produk bagi pembeli pemula. |
| **R - Role** | Sudut pandang siapa yang membantu pembaca? | Petugas layanan pelanggan yang sabar dan jelas. |
| **E - Expectations** | Format, nada, dan tingkat keterbacaan apa yang diharapkan? | 4 langkah bernomor pendek, bahasa Indonesia sehari-hari bebas jargon teknis. |
| **P - Parameters** | Batasan inklusivitas, panjang teks, atau larangan? | Maksimal 15 kata per kalimat, sertakan alternatif kontak WhatsApp & email. |`,
          },
        ],
        bestFor: [
          'Menghilangkan jawaban generik dan basa-basi panjang pada percobaan pertama',
          'Menyeragamkan format klasifikasi, penamaan, atau ringkasan tim',
          'Menangani dokumen atau laporan panjang tanpa mengorbankan kualitas bagian akhir',
        ],
        uniqueCapabilities: [
          'Berlaku universal di seluruh LLM berbasis teks (Gemini, ChatGPT, Claude, Qwen)',
          'Membandingkan hasil zero-shot vs few-shot secara langsung',
          'Mengajarkan disiplin iterasi satu variabel agar perbaikan mudah dilacak',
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
        summary: 'Tulis tujuan spesifik, tunjukkan contoh bila formatnya ketat, pecah pekerjaan berat menjadi beberapa giliran, dan tutup celah basa-basi dengan batasan negatif.',
        bestPractices: [
          'Awali tugas dengan kata kerja terukur: ringkas, bandingkan, ekstrak, klasifikasikan, atau tulis ulang.',
          'Saat butuh nada suara merek tertentu, tempelkan 2 contoh teks asli perusahaan sebagai acuan few-shot.',
          'Jika output belum tepat, ubah hanya satu bagian prompt (misal contoh atau batas panjang) lalu uji ulang.',
        ],
        tips: [
          {
            title: 'Menyeragamkan Kategori Keluhan Pelanggan dengan Few-Shot',
            featureName: 'Few-Shot Classification',
            badge: 'Praktis',
            promptExample: 'Kategorikan keluhan berikut menjadi [Pengiriman | Kualitas Produk | Pembayaran].\nContoh:\n- "Paket belum datang 5 hari" -> Pengiriman\n- "Tutup botol bocor saat dibuka" -> Kualitas Produk\n- "Saldo terpotong tapi status gagal" -> Pembayaran\n\nSekarang kategorikan:\n1. "Kurir salah antar ke alamat tetangga"\n2. "QRIS error saat bayar"',
            explanation: 'Pola contoh membuat model langsung mengerti format jawaban ringkas tanpa menulis paragraf pembuka yang tidak perlu.',
            proTip: 'Sertakan minimal satu contoh kasus per kategori agar model tidak mencampur nama label.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Few-Shot vs Zero-Shot',
          question: 'Kapan teknik few-shot prompting (memberi 2-3 contoh input-output) paling disarankan dibanding zero-shot?',
          options: [
            'Saat Anda menginginkan gaya bahasa, label kategori, atau format jawaban yang sangat spesifik dan konsisten',
            'Saat Anda baru ingin menyapa AI dengan kata "Halo"',
            'Saat Anda tidak tahu sama sekali output seperti apa yang diharapkan',
            'Saat internet sedang terputus total',
          ],
          correctAnswer: 0,
          explanation: 'Contoh konkret mempersempit ruang tebakan model sehingga format dan gaya keluarannya seragam.',
        },
        replica: {
          title: 'Cek Simulator: Batasan Negatif',
          question: 'Mengapa menambahkan batasan negatif (seperti "jangan gunakan kata revolusioner dan jangan mengarang diskon") penting dalam prompt copywriting?',
          options: [
            'Mencegah model memakai klise pemasaran umum atau mengarang informasi yang tidak ada di produk Anda',
            'Membuat ukuran teks di layar menjadi berwarna merah',
            'Menghapus seluruh kata kerja di dalam kalimat',
            'Memperpanjang waktu tunggu server hingga 10 kali lipat',
          ],
          correctAnswer: 0,
          explanation: 'Batasan negatif memagari pola bahasa default AI agar tetap akurat dan sesuai karakter merek.',
        },
        prompting: {
          title: 'Cek Praktik: Prompt Chaining',
          question: 'Untuk membuat artikel kajian mendalam sepanjang 2.000 kata dari 3 laporan riset, pendekatan mana yang menghasilkan kualitas paling rapi?',
          options: [
            'Prompt Chaining: langkah 1 ekstrak poin penting tiap laporan, langkah 2 susun kerangka bab, langkah 3 tulis bab demi bab lalu sunting',
            'Menulis satu prompt "Buat artikel 2.000 kata yang sempurna sekarang juga"',
            'Menaikkan temperature ke 1.5 lalu meminta 1 paragraf acak',
            'Menyalin judul saja tanpa melampirkan isi laporan riset',
          ],
          correctAnswer: 0,
          explanation: 'Memecah tugas bertahap menjaga fokus konteks model dan memudahkan pemeriksaan fakta di setiap langkah.',
        },
      },
      quiz: [
        {
          id: 'm6-q1',
          question: 'Manakah contoh perbaikan instruksi "Task" yang paling spesifik?',
          options: [
            'Tulis 3 opsi subjek email tindak lanjut tagihan maksimal 8 kata dengan nada sopan dan profesional',
            'Tolong bantu buatkan sesuatu untuk email tagihan ya',
            'Buat kalimat yang keren dan luar biasa tentang pembayaran',
            'Email pelanggan penting segera',
          ],
          correctAnswer: 0,
          explanation: 'Instruksi tersebut jelas menyebut jumlah opsi, fungsi email, batas kata, dan nada bahasanya.',
        },
        {
          id: 'm6-q2',
          question: 'Apa yang dimaksud dengan "few-shot prompting"?',
          options: [
            'Menyertakan beberapa contoh pasangan input dan output yang diinginkan di dalam prompt',
            'Mengirim prompt yang sama berulang kali tanpa diubah',
            'Memotong teks prompt hingga tersisa dua huruf saja',
            'Menggunakan tiga perangkat berbeda secara bersamaan',
          ],
          correctAnswer: 0,
          explanation: 'Few-shot memberi contoh pola nyata agar model meniru struktur dan gaya output yang sama.',
        },
        {
          id: 'm6-q3',
          question: 'Mengapa pendekatan "ubah satu bagian prompt per percobaan" disarankan saat hasil AI kurang memuaskan?',
          options: [
            'Agar Anda tahu pasti perubahan instruksi mana yang memperbaiki atau merusak hasil output',
            'Karena browser melarang pengubahan dua kata sekaligus',
            'Karena setiap huruf tambahan memakan biaya jutaan rupiah',
            'Agar model otomatis lupa riwayat sebelumnya',
          ],
          correctAnswer: 0,
          explanation: 'Mengisolasi satu perubahan variabel memudahkan evaluasi sebab-akibat pada perilaku prompt.',
        },
        {
          id: 'm6-q4',
          question: 'Kapan Anda perlu memecah pekerjaan menjadi Prompt Chaining bertahap?',
          options: [
            'Saat tugas terdiri dari beberapa tahap logika (seperti merangkum data, merancang struktur, lalu menulis naskah panjang)',
            'Saat hanya ingin menanyakan arti satu kata bahasa Inggris',
            'Saat membutuhkan jawaban "Ya" atau "Tidak" saja',
            'Saat tidak memiliki internet',
          ],
          correctAnswer: 0,
          explanation: 'Prompt chaining mencegah tumpukan instruksi dalam satu giliran yang sering membuat sebagian syarat terabaikan.',
        },
        {
          id: 'm6-q5',
          question: 'Manakah contoh batasan negatif (negative constraint) yang efektif?',
          options: [
            'Jangan menyarankan iklan berbayar dan jangan memakai kata-kata hiperbola seperti "terbaik di dunia"',
            'Buatlah jawaban sebaik mungkin agar semua orang senang',
            'Tolong jawab dengan cepat dan akurat',
            'Anda adalah konsultan pemasaran senior',
          ],
          correctAnswer: 0,
          explanation: 'Batasan negatif menyatakan secara eksplisit hal-hal yang dilarang muncul di dalam jawaban.',
        },
      ],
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
        tagline: 'Mengganti prompt naif dengan formula 5 bagian (Role, Context, Task, Format, Action/Aim) agar output AI langsung siap dieksekusi di dunia kerja',
        description:
          'Dalam praktik kerja HR maupun operasional, **prompt naif** seperti *"tolong buatkan laporan atau rekap data ini"* menghasilkan keluaran generik yang justru membuang waktu revisi. Memisahkan instruksi menjadi struktur **RCTF-A** memotong kerja administratif berulang secara drastis.\n\nCatatan penting variasi istilah: dalam kurikulum AI Navigator, **A** berarti **Action/Aim** (tindakan atau keputusan nyata sesudah output diterima), sedangkan dalam sebagian template pemasaran dan HR perusahaan, **A** ditulis sebagai **Audience** (pembaca akhir beserta nada bahasanya). Menyebutkan **siapa audiensnya** sekaligus **keputusan apa yang akan diambil** pada kolom A menjadikan template Anda tajam di konteks apa pun.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2026 - 2027',
        keyAdvantages: [
          {
            title: 'R = Role (Sudut Pandang & Wewenang)',
            description:
              'Menetapkan keahlian model yang sepadan dengan tugas yang didelegasikan, misal *"Staf Operasional Building Management"* atau *"Analis HR untuk rekap data teranonim"* (terkait langsung ke **Delegation**).',
            icon: 'UserCheck',
          },
          {
            title: 'C = Context (Situasi Nyata & Pagar Data)',
            description:
              'Memuat latar operasional, periode data, kendala tim/anggaran, atau lampiran notulen mingguan yang sudah dibersihkan dari PII (**Description & Diligence**).',
            icon: 'FileText',
          },
          {
            title: 'T = Task & F = Format (Output Siap Pakai)',
            description:
              '**Task** memberi satu perintah kerja terukur (*ringkas, saring shortlist, bandingkan*); **Format** mengunci bentuk hasil seperti tabel X kolom, maksimal 150 kata, FAQ, atau template standar perusahaan (**Description & Discernment**).',
            icon: 'Layout',
          },
          {
            title: 'A = Action / Aim (dan Kejelasan Audience Akhir)',
            description:
              'Menegaskan tujuan aksi nyata serta siapa pembacanya: misalnya *"Untuk rapat manajemen mal guna memutuskan perbaikan SOP bulan depan dengan nada formal namun hangat"*. AI otomatis menyaring prioritas informasi yang relevan untuk keputusan tersebut.',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: 'Perbandingan Prompt Naif vs RCTF-A & Makna "Action/Aim" vs "Audience"',
            content: `**Prompt naif** seperti *"tolong buatkan ringkasan atau jadwal ini"* memaksa AI menebak peran, audiens, panjang format, dan tujuan akhir secara acak. Hasilnya tampak panjang namun tidak siap pakai.

Formula **RCTF-A** membagi instruksi menjadi lima blok terpisah:
- **R (Role):** Keahlian dan perspektif divisi yang diminta dari AI.
- **C (Context):** Data latar belakang, periode, kendala operasional nyata, dan lampiran bebas PII.
- **T (Task):** Satu kata kerja instruksi utama yang dikerjakan AI saat ini.
- **F (Format):** Struktur pasti hasil keluaran (jumlah poin, kolom tabel, maksimal kata, nada formal namun hangat).
- **A (Action / Aim & Audience):** Kurikulum AI Navigator menekankan **Action/Aim** (keputusan apa yang akan diambil sesudah output dibaca), sementara sebagian template korporat menulis huruf A sebagai **Audience** (pembaca akhir). Menulis keduanya bersama (*"Untuk manajemen mal dalam rapat bulanan guna memutuskan perbaikan SOP dengan nada formal namun padat"*) membuat output AI akurat untuk pembaca sekaligus siap dieksekusi.`,
          },
          {
            title: 'Studi Kasus Terapan RCTF-A Lintas Divisi (4 Bidang Kerja)',
            content: `Berikut empat template **RCTF-A** siap pakai lintas divisi:

| Bidang Kerja | Contoh Penerapan Komponen RCTF-A |
| :--- | :--- |
| **1. Operasional & Laporan Eksekutif** | **R:** Staf Operasional Building Management. **C:** 4 notulen rapat mingguan (Keamanan, Cleaning, Teknisi) periode bulan berjalan. **T:** Ringkas pencapaian, kendala *occupancy/foot traffic*, kepatuhan SOP, dan tindak lanjut. **F:** 5 poin ringkasan + 1 tabel data kunci siap masuk presentasi 6 slide. **A:** Manajemen mal (Audience) untuk rapat evaluasi bulanan (Action). |
| **2. Riset Pasar & Leasing** | **R:** Analis riset divisi Marketing/Leasing. **C:** Evaluasi kategori tenant F&B baru berdasar data tren terlampir. **T:** Lakukan riset preferensi pengunjung dan kriteria seleksi vendor. **F:** Rangkuman terstruktur poin risiko & peluang. **A:** Manajemen Leasing guna memutuskan kategori tenant baru dengan nada analitis berbasis data. |
| **3. HRD & Kebijakan Internal** | **R:** Staf HR/Corporate Communication. **C:** Kebijakan jam kerja fleksibel baru terlampir (atau rekap pengajuan cuti teranonim). **T:** Susun draf pengumuman internal + 3 FAQ karyawan (atau *shortlist* data sesuai template). **F:** Maksimal 150 kata + daftar FAQ singkat sesuai standar dokumen resmi. **A:** Seluruh karyawan dengan nada formal namun hangat dan mudah dipahami (hindari kesan kaku/robotik). |
| **4. Produksi Visual & Storyboard Video** | **R:** Videografer/Editor Marketing. **C:** Aset visual & *Brand Book* campaign event terlampir. **T:** Hasilkan storyboard 3-5 *scene* lengkap dengan narasi bahasa Indonesia. **F:** Tabel gambar *storyboard* + prompt animasi tiap *scene* rasio \`9:16\` (Reels/TikTok) untuk dibawa ke Google Flow/Veo. **A:** Pengunjung mal usia 20-40 tahun bergaya dinamis & energik. |`,
          },
        ],
        bestFor: [
          'Mengubah kebiasaan mengetik prompt 1 kalimat (naive prompt) menjadi SOP prompt tim yang konsisten',
          'Kasus HR, Operasional, Riset Leasing, maupun UMKM: rekap cuti/CV, laporan bulanan, hingga brief visual',
          'Menyatukan kejelasan keputusan kerja (Action/Aim) dengan nada pembaca akhir (Audience)',
        ],
        uniqueCapabilities: [
          'Memisahkan pekerjaan model di layar (Task) dari keputusan nyata manusia sesudahnya (Action/Aim)',
          'Menyelaraskan definisi Action/Aim dengan praktik Audience pada template korporat Indonesia',
          'Dilengkapi Simulator RCTF-A Interaktif 5 kolom dengan skor kelengkapan, deteksi PII, dan preset studi kasus',
        ],
      },
      interactiveReplica: {
        llmName: 'RCTF-A Interactive Prompt Builder',
        badgeText: 'Simulator Wajib',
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
        summary: 'Tulis seluruh 5 bagian RCTF-A secara terpisah agar mudah dicek dan diperbaiki per komponen.',
        bestPractices: [
          'Pastikan kolom Task berisi pekerjaan AI di dalam chat (mis. "bandingkan 3 opsi"), sedangkan Action/Aim berisi keputusan Anda sesudahnya (mis. "untuk memilih 1 vendor minggu ini").',
          'Isi Context dengan batasan sumber daya nyata di Indonesia (anggaran, ukuran tim, durasi, saluran distribusi).',
          'Jangan menaruh data pribadi (NIK, rekening, nama lengkap pelanggan) di kolom Context.',
        ],
        tips: [
          {
            title: 'Template RCTF-A untuk Evaluasi Vendor Logistik',
            featureName: 'RCTF-A Lengkap',
            badge: 'Siap Pakai',
            promptExample: '[ROLE]: Analis rantai pasok untuk toko online fashion.\n[CONTEXT]: Pengiriman 300 paket per minggu dari Bandung ke Jabodetabek. Prioritas utama kami adalah ketepatan waktu di bawah 2 hari dengan biaya terjangkau.\n[TASK]: Buat daftar 6 kriteria penilaian untuk membandingkan 3 jasa ekspedisi.\n[FORMAT]: Tabel skor berbobot (Kriteria, Bobot %, Cara Cek, Skor 1-5).\n[ACTION/AIM]: Tabel ini akan dipakai tim operasional dalam rapat Jumat untuk memutuskan kontrak ekspedisi utama kuartal depan.',
            explanation: 'Karena Action/Aim jelas (memutuskan kontrak kuartal depan), AI akan memprioritaskan kriteria yang bisa diukur nyata saat rapat, bukan teori umum.',
            proTip: 'Jika jawaban AI terasa terlalu teoritis, periksa apakah kolom Action/Aim sudah cukup konkret.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Perbedaan Task dan Action/Aim',
          question: 'Dalam formula RCTF-A, apa perbedaan utama antara komponen Task (T) dan Action/Aim (A)?',
          options: [
            'Task adalah pekerjaan yang diminta dari AI saat ini, sedangkan Action/Aim adalah tindakan atau keputusan nyata yang akan dijalankan pengguna setelah menerima output',
            'Task ditulis untuk manusia, sedangkan Action/Aim adalah kode pemrograman',
            'Task selalu berisi tabel, sedangkan Action/Aim selalu berisi nama peran',
            'Keduanya memiliki arti yang persis sama sehingga salah satunya boleh selalu dikosongkan',
          ],
          correctAnswer: 0,
          explanation: 'Memisahkan Task (output AI) dan Action/Aim (tujuan pemakaian nyata) membuat AI menyusun informasi yang benar-benar siap dieksekusi.',
        },
        replica: {
          title: 'Cek Simulator: Kelengkapan 5 Komponen',
          question: 'Saat menguji prompt di RCTF-A Builder, apa yang terjadi jika kolom Context dibiarkan kosong?',
          options: [
            'AI menebak sendiri audiens dan batasan situasi, sehingga jawaban cenderung umum dan kurang relevan',
            'Simulator otomatis mematikan seluruh komponen Role dan Format',
            'Output berubah menjadi bahasa pemrograman C++',
            'Nilai skor kelengkapan otomatis menjadi 100%',
          ],
          correctAnswer: 0,
          explanation: 'Context memberi pagar situasi, audiens, dan batasan sumber daya yang tidak mungkin ditebak model secara akurat.',
        },
        prompting: {
          title: 'Cek Praktik: Keterkaitan Awal ke 4D',
          question: 'Komponen RCTF-A manakah yang paling erat berkaitan dengan tahap Delegation (menentukan batas kewenangan AI) dan Description?',
          options: [
            'Role & batas Task terkait Delegation; sedangkan Context, Task, Format, dan Action/Aim menyusun Description',
            'Format hanya terkait dengan pre-training server',
            'Context tidak ada hubungannya dengan Description maupun Diligence',
            'Action/Aim hanya digunakan untuk mengganti warna antarmuka',
          ],
          correctAnswer: 0,
          explanation: 'Menetapkan Role dan batas Task mencerminkan Delegation, sementara merinci C, T, F, dan A merupakan wujud Description yang jelas.',
        },
      },
      quiz: [
        {
          id: 'm7-q1',
          question: 'Kepanjangan lengkap dari kerangka prompting RCTF-A adalah:',
          options: [
            'Role, Context, Task, Format, Action/Aim',
            'Read, Code, Test, Fix, Archive',
            'Result, Chart, Table, File, Audio',
            'Rule, Compute, Token, Filter, Align',
          ],
          correctAnswer: 0,
          explanation: 'RCTF-A menambahkan Action/Aim di atas 4 elemen klasik Role, Context, Task, dan Format.',
        },
        {
          id: 'm7-q2',
          question: 'Manakah contoh pengisian komponen Action/Aim (A) yang tepat?',
          options: [
            'Digunakan tim pemasaran pada rapat Senin untuk memilih 2 ide kampanye berbiaya terendah yang siap diuji minggu ini',
            'Anda adalah manajer pemasaran berpengalaman',
            'Sajikan dalam tabel 3 kolom tanpa paragraf pembuka',
            'Jelaskan definisi pemasaran digital secara umum',
          ],
          correctAnswer: 0,
          explanation: 'Action/Aim menjelaskan dampak dan keputusan nyata yang diambil setelah output AI dibaca.',
        },
        {
          id: 'm7-q3',
          question: 'Mengapa menyertakan batasan anggaran atau ukuran tim di kolom Context sangat membantu kualitas jawaban?',
          options: [
            'Mencegah AI menyarankan strategi mahal atau rumit yang tidak realistis dijalankan oleh tim Anda',
            'Membuat AI otomatis mentransfer dana ke rekening tim',
            'Memaksa model menaikkan temperature ke 1.5',
            'Menghapus kebutuhan akan komponen Format',
          ],
          correctAnswer: 0,
          explanation: 'Batasan operasional di Context membuat solusi yang dihasilkan AI langsung relevan dengan kapasitas nyata pengguna.',
        },
        {
          id: 'm7-q4',
          question: 'Jika Anda ingin membuat template prompt untuk dibagikan ke rekan satu divisi, bagian mana yang sebaiknya dibuat jelas agar tidak salah tafsir?',
          options: [
            'Keempat elemen Description (Context, Task, Format, Action/Aim) beserta Role yang spesifik dan placeholder untuk data variabel',
            'Hanya menuliskan satu kata perintah di kolom Task',
            'Menyisipkan nama asli dan NIK pelanggan di template bersama',
            'Menghilangkan Format agar setiap orang mendapat bentuk hasil berbeda-beda',
          ],
          correctAnswer: 0,
          explanation: 'Struktur label RCTF-A yang lengkap memudahkan rekan tim mengganti bagian variabel tanpa merusak kualitas output.',
        },
        {
          id: 'm7-q5',
          question: 'Dalam simulasi RCTF-A, indikator keamanan data di kolom Context mengingatkan peserta pada prinsip:',
          options: [
            'Diligence (memastikan tidak ada data pribadi sensitif/PII yang bocor sebelum dikirim)',
            'Tokenisasi bahasa Inggris saja',
            'Audio Overview podcast',
            'Pembuatan video sinematik',
          ],
          correctAnswer: 0,
          explanation: 'Memeriksa kebersihan Context dari data rahasia atau PII sebelum mengirim prompt adalah penerapan langsung pilar Diligence.',
        },
      ],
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
        tagline: 'Pemetaan eksplisit tiga arah antara strategi kolaborasi 4D, struktur prompt RCTF-A, dan pengendalian 4 sifat mesin LLM',
        description:
          'Banyak pengguna mengira setiap hasil AI yang meleset bisa diperbaiki hanya dengan mengganti kata-kata di **Format**. Padahal, merujuk pemetaan silang antara modul *AI Capabilities and Limitations* dan kerangka **4D + RCTF-A**, setiap kegagalan output punya akar spesifik: salah **Delegation** (memaksa AI menebak tanpa sumber atau mengambil keputusan hak manusia), lemah **Description** (konteks berantakan hingga terkena *Lost in the Middle*), lalai **Discernment** (menelan halusinasi token), atau abai **Diligence** (bocornya PII di Context).\n\nModul ini menyatukan peta dua arah agar Anda tahu persis huruf RCTF-A mana yang harus dibenahi berdasarkan pilar 4D dan sifat mesin yang terganggu.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2026 - 2027',
        keyAdvantages: [
          {
            title: 'Delegation -> Role (R) & Task (T) [Mengatasi Batas Pengetahuan]',
            description:
              'Sebelum menulis prompt, tetapkan **Role** yang pantas dan batasi **Task** agar AI menjadi asisten analis, bukan pengambil keputusan final manusia. Jika tugas butuh fakta terkini di luar *knowledge cutoff*, keputusan Delegation-nya adalah wajib memasok dokumen acuan atau pencarian, bukan memaksa model menebak.',
            icon: 'Workflow',
          },
          {
            title: 'Description -> C, T, F, A [Mengatasi Working Memory & Steerability]',
            description:
              'Menerjemahkan masalah kerja ke **Context**, **Task** tunggal, **Format** tegas, dan **Action/Aim** konkret. Menempatkan tujuan dan larangan utama di awal lalu menegaskan Format di akhir mengatasi turunnya perhatian AI pada dokumen panjang (*Lost in the Middle*) dan menjaga jalur penalaran tetap lurus.',
            icon: 'FileText',
          },
          {
            title: 'Discernment -> Audit C, F, A [Mengatasi Next-Token Prediction]',
            description:
              'Menguji output sebelum dipakai: cek apakah klaim benar berdasar **Context** (Produk), apakah struktur & logika mematuhi **Format** (Proses), dan apakah bahasa cocok untuk **Action/Aim & Audience** (Performa). Langkah ini menetralkan sifat prediksi token yang terdengar yakin walau keliru.',
            icon: 'SearchCheck',
          },
          {
            title: 'Diligence -> Guardrail Context, Role, Action [Mengatasi Risiko & Drift]',
            description:
              'Menjaga kepatuhan UU PDP dan keamanan: saring PII dari **Context** serta waspadai instruksi penyusup (*prompt injection*) di teks lampiran; pastikan **Role/Task** tidak melanggar etika atau UU ITE; lalu pegang akuntabilitas penuh sebelum mengeksekusi **Action/Aim** di dunia nyata.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: 'Peta Hubungan Eksplisit Tiga Arah: 4D Framework <-> RCTF-A <-> Sifat Mesin',
            content: `Jika 4D adalah kompas keputusan dan evaluasi kerja, maka RCTF-A adalah kerangka penulisan eksekusinya. Keduanya saling mengunci sebagai berikut:

| Pilar 4D Framework | Komponen RCTF-A Terkait | Fokus Kontrol Terhadap Sifat Mesin LLM |
| :--- | :--- | :--- |
| **1. Delegation** (Sebelum menulis prompt) | **Role (R)** & batas kewenangan **Task (T)** | Mengatasi batas **Knowledge** (*cutoff*): jangan paksa AI menebak fakta/keputusan hak manusia; tentukan apakah butuh dokumen di Context atau pencarian web. |
| **2. Description** (Saat menulis prompt) | **Context (C), Task (T), Format (F), Action/Aim (A)** | Mengatasi **Working Memory** & **Steerability**: taruh tujuan dan aturan utama di awal & akhir prompt (*front-loading*) agar terhindar dari *Lost in the Middle*. |
| **3. Discernment** (Sesudah output muncul) | Audit akurasi **Context**, kepatuhan **Format**, dan kesiapan **Action/Aim** | Mengatasi **Next-Token Prediction**: menguji Produk (kebenaran angka/sitasi), Proses (alur logis), dan Performa (kesesuaian nada ke Audience). |
| **4. Diligence** (Sebelum & saat eksekusi) | Guardrail **Context**, etika **Role/Task**, tanggung jawab **Action/Aim** | Mengatasi kebocoran PII (UU PDP), *prompt injection* dari file luar, pelanggaran UU ITE, dan memastikan manusia memegang akuntabilitas akhir. |`,
          },
          {
            title: 'Matriks Diagnosis Masalah: Jangan Mengobati Salah Pilar dengan Mengedit Format',
            content: `Ketika output AI gagal membantu pekerjaan Anda, jangan buru-buru mengetik ulang kata-kata Format. Diagnosis akar masalahnya lewat 4 pertanyaan berurutan:
1. **Apakah AI diserahi keputusan yang bukan haknya, atau diminta fakta tanpa sumber?** -> Ini masalah **Delegation**. Ubah **Role** dan turunkan **Task** dari *"putuskan/pilih pemecatan"* menjadi *"rangkum indikator objektif untuk ditinjau manajer"*, atau pasok dokumen rujukan.
2. **Apakah jawaban AI terlalu umum, tidak sesuai durasi/kolom, atau melupakan syarat tengah?** -> Ini masalah **Description**. Lengkapi kendala di **Context**, perjelas **Action/Aim**, dan ulangi syarat **Format** di bagian paling akhir.
3. **Apakah formatnya rapi tetapi mengandung angka/pasal karangan atau nada bicara menyinggung?** -> Ini masalah **Discernment**. Tahan output jangan langsung dikirim; cek sumber primer sebelum eksekusi **Action/Aim**.
4. **Apakah prompt secara tidak sengaja memuat NIK, gaji, atau identitas asli klien di alat AI publik?** -> Ini masalah **Diligence**. Tarik atau bersihkan **Context** menggunakan *placeholder* (\`[Karyawan-01]\`) karena Format tabel yang rapi tidak pernah membenarkan pelanggaran UU PDP.`,
          },
        ],
        bestFor: [
          'Mendiagnosis apakah kegagalan output AI adalah salah tulis prompt atau salah pilih tugas',
          'Menyusun SOP audit tim berbasis matriks 4D <-> RCTF-A',
          'Memperbaiki satu bagian spesifik tanpa menulis ulang seluruh prompt dari nol',
        ],
        uniqueCapabilities: [
          'Menampilkan tabel pemetaan dua arah yang eksplisit antara keempat D dan lima huruf RCTF-A',
          'Mengajarkan cara mengenali masalah Diligence dan Delegation yang tidak bisa diperbaiki oleh Format',
          'Dilengkapi Simulator Matriks Diagnosis 4D <-> RCTF-A untuk studi kasus nyata',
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
        summary: 'Gunakan 4D sebagai kompas keputusan dan pemeriksaan, lalu gunakan RCTF-A sebagai cetak biru penulisan prompt.',
        bestPractices: [
          'Saat hasil mengecewakan, cek dulu pilar 4D sebelum mengutak-atik kata di Format.',
          'Jika masalah ada di Diligence (misal ada NIK klien di prompt), hapus data tersebut dari Context sebelum menjalankan ulang.',
          'Pastikan setiap komponen Action/Aim memiliki pemilik keputusan manusia yang jelas.',
        ],
        tips: [
          {
            title: 'Memperbaiki Tugas Berisiko Tinggi dengan Mengubah Delegation -> Task',
            featureName: 'Audit Batas Tugas',
            badge: '4D <-> RCTF-A',
            promptExample: 'Buruk (Delegation salah): "Tentukan siapa 3 staf yang harus di-PHK dari catatan ini."\nPerbaikan (Role + Task aman): "[ROLE]: Asisten analis beban kerja. [CONTEXT]: Data teranonim [Staf-A..Staf-J]. [TASK]: Rangkum metrik objektif dan area pelatihan yang dibutuhkan tiap kode staf. [FORMAT]: Tabel netral. [ACTION/AIM]: Menjadi bahan diskusi empat mata manajer HR sebelum mengambil keputusan manusia."',
            explanation: 'Menggeser tugas dari "mengambil keputusan nasib orang" menjadi "merangkum data teranonim" menjaga prinsip Delegation dan Diligence sekaligus.',
            proTip: 'Selalu tanyakan: apakah Role dan Task ini melewati batas wewenang manusia?',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Pemetaan Eksplisit 4D dan RCTF-A',
          question: 'Dalam pemetaan 4D dan RCTF-A, pilar mana yang diterjemahkan langsung oleh komponen Context, Task, Format, dan Action/Aim saat merangkai instruksi?',
          options: [
            'Description',
            'Tokenisasi GPU',
            'Pre-training model',
            'Lisensi perangkat keras',
          ],
          correctAnswer: 0,
          explanation: 'Keempat komponen tersebut menjadi struktur konkret dari pilar Description dalam berkomunikasi dengan AI.',
        },
        replica: {
          title: 'Cek Simulator: Diagnosis Akar Masalah',
          question: 'Seorang staf menempelkan daftar nama lengkap, NIK, dan nomor rekening nasabah ke kolom Context lalu memuji hasil tabel Format AI yang sangat rapi. Pilar 4D apa yang dilanggar?',
          options: [
            'Diligence (kebocoran data pribadi di komponen Context bertentangan dengan perlindungan data)',
            'Format (tabel seharusnya berbentuk paragraf)',
            'Role (peran seharusnya bukan analis)',
            'Tidak ada yang dilanggar karena tabelnya rapi',
          ],
          correctAnswer: 0,
          explanation: 'Format yang rapi tidak menutupi pelanggaran Diligence pada komponen Context yang memuat data pribadi sensitif.',
        },
        prompting: {
          title: 'Cek Praktik: Menjaga Action/Aim di Tangan Manusia',
          question: 'Mengapa pilar Discernment dan Diligence harus dijalankan sebelum mengeksekusi Action/Aim di dunia nyata?',
          options: [
            'Untuk memverifikasi kebenaran fakta output (Discernment) dan memastikan kepatuhan etika, privasi, serta tanggung jawab manusia (Diligence)',
            'Agar warna antarmuka chat berubah menjadi biru',
            'Supaya token yang terpakai bertambah dua kali lipat',
            'Untuk menonaktifkan seluruh fitur Format',
          ],
          correctAnswer: 0,
          explanation: 'Output AI hanyalah draf; keputusan atau tindakan nyata (Action/Aim) wajib melalui pemeriksaan akurasi dan etika.',
        },
      },
      quiz: [
        {
          id: 'm8-q1',
          question: 'Bagaimana hubungan yang benar antara 4D Framework dan RCTF-A?',
          options: [
            '4D adalah kerangka kerja menyeluruh (keputusan, komunikasi, evaluasi, etika), sedangkan RCTF-A adalah struktur eksekusi prompt yang memetakan pilar-pilar tersebut',
            'RCTF-A menghapus seluruh kebutuhan akan Discernment dan Diligence',
            '4D hanya dipakai untuk desain gambar, RCTF-A hanya untuk video',
            'Keduanya saling bertentangan dan tidak boleh dipakai bersama',
          ],
          correctAnswer: 0,
          explanation: '4D memandu siklus sebelum, saat, dan sesudah prompt, sedangkan RCTF-A menata isi promptnya.',
        },
        {
          id: 'm8-q2',
          question: 'Pilar Delegation paling memengaruhi komponen RCTF-A yang mana?',
          options: [
            'Penetapan Role (R) dan batasan ruang lingkup Task (T) agar kendali keputusan penting tetap pada manusia',
            'Hanya pemilihan font pada Format (F)',
            'Hanya warna tema aplikasi',
            'Penghapusan seluruh Context (C)',
          ],
          correctAnswer: 0,
          explanation: 'Delegation menentukan peran apa yang pantas diberikan ke AI (Role) dan sejauh mana tugas (Task) boleh dikerjakan AI.',
        },
        {
          id: 'm8-q3',
          question: 'Jika AI menghasilkan laporan dengan angka penjualan karangan untuk presentasi direksi (Action/Aim), di mana celah utamanya?',
          options: [
            'Discernment (gagal mengaudit akurasi isi produk) dan kurangnya sumber data valid di Context',
            'Kurangnya jumlah kata di Role',
            'Format tidak memakai huruf miring',
            'Karena memakai mode terang di browser',
          ],
          correctAnswer: 0,
          explanation: 'Angka karangan muncul saat Context tidak diberi data asli dan pengguna melewatkan pemeriksaan Discernment sebelum Action/Aim.',
        },
        {
          id: 'm8-q4',
          question: 'Dalam SOP tim, langkah memeriksa apakah Context sudah bersih dari data rahasia perusahaan termasuk ke dalam pemetaan:',
          options: [
            'Diligence <-> Context (C)',
            'Format <-> GPU',
            'Delegation <-> Tombol Salin',
            'Tokenisasi <-> Action',
          ],
          correctAnswer: 0,
          explanation: 'Menjaga kerahasiaan data sebelum mengirim prompt adalah titik temu langsung antara Diligence dan komponen Context.',
        },
        {
          id: 'm8-q5',
          question: 'Mengubah prompt dari "Tulis surat pemecatan" menjadi "Susun poin diskusi pembinaan kerja yang empatik untuk saya tinjau ulang" adalah perbaikan pada pasangan:',
          options: [
            'Delegation <-> Task (T) & Action/Aim (A)',
            'Format <-> CSS Layout',
            'Context <-> Nama Font',
            'Discernment <-> Kecepatan Ketik',
          ],
          correctAnswer: 0,
          explanation: 'Keputusan sensitif dikembalikan kepada manusia sementara AI hanya membantu menyusun poin persiapan.',
        },
      ],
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
        tagline: 'Menguasai seluruh lingkungan kerja Google Gemini, dari Canvas dan Gems/Skills hingga Deep Research dan @Workspace',
        description:
          'Google Gemini berevolusi dari chat sederhana menjadi ruang kerja multimodal yang terintegrasi dengan ekosistem Google. Menggunakan struktur standar yang sama dengan Modul 10 dan 11 agar mudah dibandingkan, modul ini membahas tata letak antarmuka, fitur inti (Canvas dan Gems yang kini berkembang menjadi Skills), fitur lanjutan (Deep Research, Deep Think, Gemini Live, serta mode Task Agents), integrasi @ ke Google Workspace, batasan privasi/paket, dan praktik langsung di simulator.',
        developer: 'Google (Diverifikasi 3 Desember 2026)',
        releaseYear: '2023 - 2027',
        keyAdvantages: [
          {
            title: '1. Antarmuka & Workspace Terpadu',
            description: 'Kolom prompt dengan pengalih Chat vs Task, menu @ untuk Connected Apps, panel samping Canvas, dan daftar Gems/Skills.',
            icon: 'Sidebar',
          },
          {
            title: '2. Fitur Inti: Canvas & Gems/Skills',
            description: 'Canvas memisahkan draf dokumen, kode, infografis, atau mini-app untuk edit selektif; Gems/Skills menyimpan instruksi dan file acuan berulang.',
            icon: 'LayoutGrid',
          },
          {
            title: '3. Fitur Lanjutan: Deep Research, Think & Live',
            description: 'Deep Research melakukan riset web multi-putaran bersitasi ke Canvas; Deep Think memecah logika kompleks; Gemini Live melayani suara latensi rendah + kamera/layar.',
            icon: 'Globe',
          },
          {
            title: '4. Integrasi @Workspace & Task Mode',
            description: 'Menarik konteks Gmail, Drive, Docs, Sheets, dan Calendar secara langsung melalui sebutan @ serta menjalankan tugas multi-langkah pada Task mode.',
            icon: 'Link',
          },
        ],
        lessonSections: [
          {
            title: 'Peta Lingkungan Kerja Gemini: Antarmuka, Fitur Inti, Lanjutan & Batasan',
            content: `Agar mudah dibandingkan dengan ChatGPT (Modul 10) dan Claude (Modul 11), berikut peta lengkap **Gemini Environment**:

| Dimensi | Kemampuan & Rincian Praktis Gemini |
| :--- | :--- |
| **Antarmuka Utama** | Kolom chat web/mobile dengan pemilih mode (*Thinking/Pro/Fast*), tombol \`@\` untuk **Connected Apps** & **Skills**, menu **Gems / Workspace Studio**, dan panel editor berdampingan **Canvas**. |
| **Fitur Inti** | **Canvas** (menyunting teks/kode berdampingan tanpa menimpa seluruh pesan), **Gems/Skills** (instruksi berulang + file Brand Book/SOP), dan **@Workspace** (*Gmail, Drive, Docs, Sheets, Calendar*). |
| **Fitur Lanjutan** | **Deep Research** (riset web multi-putaran bersitasi langsung ke Docs/Canvas), **Deep Think** (penalaran berat), **Gemini Live** (suara real-time + kamera/berbagi layar), serta **Task mode** & **Workspace Video (Veo)**. |
| **Batasan & Kontrol** | Wajib memeriksa sitasi saat menarik banyak berkas Drive agar detail tengah tidak terlewat; aktifkan kontrol privasi Workspace enterprise untuk dokumen rahasia (kepatuhan UU PDP). |`,
          },
          {
            title: 'Alur Praktik: Custom Gem Brand Voice & Deep Research',
            content: `Praktik kerja berikut memanfaatkan dua fitur inti Gemini untuk memangkas pekerjaan komunikasi dan riset pasar:
1. **Membuat Custom Gem "Tone Voice" (5 Langkah):** Buka menu **Gems -> Create a Gem** -> beri nama (misal *"Tone Voice Perusahaan"*) -> isi *System Instruction* (ubah nada birokratis menjadi **formal, namun hangat**, modern, dan konsisten) -> unggah file **Brand Book (PDF)** -> klik **Save**. Setelah itu, siapa pun di tim dapat memoles pengumuman HR atau promosi tanpa mengulang aturan gaya dari nol.
2. **Gemini Deep Research (4 Langkah) vs Copilot (Pipeline Data to Decisions):** Buka \`gemini.google.com/app\` -> pilih **Deep Research** -> masukkan prompt RCTF-A (misal riset preferensi kategori tenant F&B mall) -> klik **Mulai Penelitian**. **Gemini Deep Research** unggul pada cakupan sumber web luas yang menyeluruh, melengkapi pencarian kata kunci pra-kampanye di *AnswerThePublic* dan integrasi dokumen Office di *Microsoft Copilot*.
3. **Google Workspace Video (Veo) & Gemini Agent:** Untuk video pendek kampanye, Gemini Workspace Video mendukung pembuatan *clip* per *scene* memakai fitur **Veo**, penambahan tombol \`+\` antar-adegan, serta penyuntingan suara, transisi, *caption*, dan musik.`,
          },
        ],
        bestFor: [
          'Pengguna harian Gmail, Google Docs, Google Sheets, dan Google Drive di Indonesia',
          'Menyusun laporan riset berdaftar pustaka lewat Deep Research lalu mengedit bagian tertentu di Canvas',
          'Membuat asisten berulang melalui Gems/Skills tanpa mengetik instruksi yang sama terus-menerus',
        ],
        uniqueCapabilities: [
          'Menarik data langsung antar-aplikasi Google Workspace melalui @ mentions',
          'Ekspor laporan riset Deep Research langsung ke Google Docs atau panel Canvas',
          'Percakapan suara multimodal real-time dengan berbagi kamera dan layar di Gemini Live',
        ],
      },
      interactiveReplica: {
        llmName: 'Google Gemini Workspace',
        badgeText: 'Simulator Wajib',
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
        summary: 'Gunakan sintaks @ untuk menyebut aplikasi Google yang relevan, aktifkan Deep Research untuk laporan berbasis web, dan pindahkan draf panjang ke Canvas.',
        bestPractices: [
          'Gunakan mode Canvas sejak awal ketika output berupa dokumen panjang, tabel perbandingan, atau kode web.',
          'Gunakan Deep Research bila butuh rangkuman lintas banyak situs dengan sitasi, bukan sekadar satu jawaban cepat.',
          'Periksa pengaturan privasi: bedakan akun Google pribadi gratis dengan akun Google Workspace Business/Enterprise untuk data kerja.',
        ],
        tips: [
          {
            title: 'Alur Kerja Riset UMKM ke Proposal di Canvas',
            featureName: 'Deep Research -> Canvas',
            badge: 'Alur Kerja',
            promptExample: '[Gunakan Mode Deep Research] Cari tren kemasan ramah lingkungan untuk makanan ringan UMKM di Indonesia tahun 2025-2026 beserta kisaran biaya supplier. Setelah selesai, buka di Canvas dan susun ringkasan 1 halaman untuk pemilik usaha.',
            explanation: 'Deep Research mengumpulkan sumber dan tautan terlebih dahulu, lalu Canvas memudahkan Anda memangkas atau memoles bagian tertentu.',
            proTip: 'Verifikasi ulang tautan harga supplier dari hasil Deep Research sebelum memasukkan angka ke anggaran.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Fitur Inti vs Lanjutan Gemini',
          question: 'Fitur Gemini manakah yang dirancang khusus untuk menelusuri banyak sumber web secara bertahap dan menghasilkan laporan bersitasi lengkap?',
          options: [
            'Deep Research',
            'Gemini Live suara saja',
            'Pengatur warna tema gelap',
            'Tombol hapus riwayat',
          ],
          correctAnswer: 0,
          explanation: 'Deep Research menjalankan penelusuran web multi-langkah dan menyusun laporan bersitasi yang dapat diekspor ke Canvas atau Docs.',
        },
        replica: {
          title: 'Cek Simulator: Kegunaan Canvas & @Workspace',
          question: 'Apa keuntungan utama memakai panel Canvas di Gemini dibanding chat biasa saat menyusun proposal?',
          options: [
            'Anda dapat menyorot dan merevisi bagian atau paragraf tertentu secara selektif tanpa mengacak bagian lain yang sudah bagus',
            'Canvas otomatis mengirim proposal ke seluruh kontak Gmail tanpa izin',
            'Canvas menghapus seluruh batas ukuran file menjadi tidak terbatas',
            'Canvas hanya dapat menampilkan gambar hitam putih',
          ],
          correctAnswer: 0,
          explanation: 'Canvas memisahkan artefak kerja dari arus chat sehingga penyuntingan terarah lebih cepat dan rapi.',
        },
        prompting: {
          title: 'Cek Praktik: Batasan & Privasi Gemini',
          question: 'Mengapa pengguna perusahaan di Indonesia perlu membedakan akun Google pribadi gratis dengan Google Workspace Business/Enterprise saat memakai Gemini?',
          options: [
            'Karena paket Workspace bisnis memberikan tata kelola privasi data perusahaan dan pengendalian berbagi Skills/Extensions antar tim',
            'Karena akun pribadi tidak bisa mengetik huruf kapital',
            'Karena akun Workspace menghapus kebutuhan akan pemeriksaan manusia',
            'Karena Gemini hanya berbahasa Inggris di akun pribadi',
          ],
          correctAnswer: 0,
          explanation: 'Lingkungan Workspace menyediakan jaminan privasi organisasi dan kontrol admin atas data internal.',
        },
      },
      quiz: [
        {
          id: 'm9-q1',
          question: 'Di lingkungan Gemini, fitur apa yang memungkinkan pengguna menyunting blok tulisan atau kode tertentu secara berdampingan tanpa mengulang seluruh percakapan?',
          options: [
            'Canvas',
            'Gemini Live',
            'Tombol Logout',
            'Mode Pesawat',
          ],
          correctAnswer: 0,
          explanation: 'Canvas menyediakan editor berdampingan untuk dokumen, kode, infografis, dan mini-app.',
        },
        {
          id: 'm9-q2',
          question: 'Bagaimana cara cepat menarik konteks email atau dokumen dari Gmail dan Google Drive langsung di kolom prompt Gemini?',
          options: [
            'Menggunakan sebutan @ diikuti nama aplikasi/layanan terhubung (Connected Apps)',
            'Mengirim surat pos ke kantor pusat',
            'Mengubah nama file menjadi angka nol',
            'Membuka tab penyamaran tanpa login',
          ],
          correctAnswer: 0,
          explanation: 'Sintaks @ memanggil ekstensi Connected Apps yang telah diaktifkan pada akun Google Anda.',
        },
        {
          id: 'm9-q3',
          question: 'Fitur Gemini mana yang paling tepat dipakai saat Anda sedang di jalan dan butuh berdiskusi suara latensi rendah sambil mengarahkan kamera ke objek fisik?',
          options: [
            'Gemini Live',
            'Deep Think mode teks',
            'Ekspor spreadsheet CSV',
            'Filter spam email',
          ],
          correctAnswer: 0,
          explanation: 'Gemini Live mendukung interaksi suara real-time latensi rendah dan konteks visual kamera/layar.',
        },
        {
          id: 'm9-q4',
          question: 'Apa perubahan peran "Gems" di ekosistem Google Workspace terbaru (diverifikasi Desember 2026)?',
          options: [
            'Berevolusi menjadi Skills yang dapat menyimpan instruksi berulang, file acuan, serta dipanggil dengan @ atau / di aplikasi Workspace',
            'Dihapus total dan diganti dengan permainan teka-teki',
            'Hanya bisa dipakai untuk mengedit video 4K',
            'Berubah menjadi alat pencetak struk kasir fisik',
          ],
          correctAnswer: 0,
          explanation: 'Di Google Workspace, instruksi kustom berevolusi ke Skills yang terintegrasi di Docs, Gmail, Sheets, dan Workspace Studio.',
        },
        {
          id: 'm9-q5',
          question: 'Batasan yang tetap harus diwaspadai pengguna saat Gemini membaca puluhan file dari Google Drive adalah:',
          options: [
            'Potensi terlewatnya detail jika dokumen terlalu banyak atau instruksi ambigu, sehingga verifikasi sitasi sumber tetap wajib dilakukan',
            'File Drive otomatis terhapus setelah dibaca satu kali',
            'Gemini hanya bisa membaca file di hari kerja',
            'Drive membatasi panjang prompt maksimal 5 kata',
          ],
          correctAnswer: 0,
          explanation: 'Meski berkapasitas besar, keakuratan penarikan lintas banyak berkas tetap perlu diaudit lewat prinsip Discernment.',
        },
      ],
    },
  },
];
