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
        tagline: 'Memahami perjalanan AI dari rumus dan aturan manual yang kaku hingga AI modern yang bisa membantu menulis, meringkas, dan bekerja bersama manusia',
        description:
          'Kecerdasan buatan tidak langsung pintar seperti sekarang. Awalnya komputer hanya mengikuti rumus dan aturan manual buatan manusia (1950-1980), lalu belajar membaca pola dari banyak contoh data (Machine Learning & Deep Learning), hingga berkembang menjadi model bahasa seperti GPT yang bisa berdialog.\n\nDengan memahami cerita perkembangan ini serta peta Spektrum AI Modern (Biru, Kuning, Hijau), Anda akan lebih mudah membedakan kapan cukup memakai rumus Excel biasa, kapan memakai AI penebak pola, dan kapan memakai AI Generatif.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '1950 - Sekarang',
        keyAdvantages: [
          {
            title: 'Dari Aturan Manual (1950-1980) ke Belajar dari Contoh',
            description:
              'Aturan **"jika kondisi A, lakukan B"** gagal menghadapi kalimat bebas sehari-hari. **Machine Learning** & **Deep Learning** membalik caranya: komputer belajar pola langsung dari jutaan contoh data.',
            icon: 'FileCode',
          },
          {
            title: 'Terobosan Penting: RL, Transformer & GPT',
            description:
              '**DeepMind** melatih AI lewat hadiah/penalti, **Google Brain** melahirkan **Transformer (2017)** agar AI paham kalimat panjang, dan **OpenAI** mengembangkan seri **GPT**.',
            icon: 'Layers',
          },
          {
            title: 'Contoh Bertahap GPT: Dari Rumus Dasar hingga Lengkap',
            description:
              'Memahami perbedaan bertingkat dari yang paling dasar (**hanya rumus pasti**), tebak kata awal (**GPT-1**), skala diperbesar (**GPT-2/3**), hingga diselaraskan manusia (**GPT + RLHF**).',
            icon: 'Cpu',
          },
          {
            title: 'Acuan Spektrum AI Modern (Biru, Kuning, Hijau)',
            description:
              'Memilah pekerjaan kantor secara praktis ke 3 kelompok warna: **Biru (Rumus Pasti)**, **Kuning (AI Prediktif)**, dan **Hijau (AI Generatif & Agentic)**.',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: 'Dari Aturan Manual (1950-1980) ke Belajar dari Contoh (2012+)',
            content: `Agar lebih mudah dibayangkan, sejarah AI sebenarnya adalah cerita tentang **bagaimana cara komputer belajar menyelesaikan tugas**:
- **Sistem Pakar / Aturan Manual (1950-1980):** Pembuat program harus menuliskan semua aturan *"jika kondisi A, lakukan B"* satu per satu. Cara ini berhasil untuk aturan yang pasti, tetapi langsung kewalahan saat berhadapan dengan kalimat manusia yang sangat beragam dan terus berubah (misalnya pesan keluhan pelanggan dengan bahasa gaul). Karena hasilnya belum sesuai harapan besar saat itu, minat dan pendanaan riset AI sempat turun drastis (*AI Winter*).
- **Machine Learning Klasik (Belajar Pola Data):** Komputer tidak lagi disuapi aturan satu per satu, melainkan diberi ribuan contoh data supaya menemukan polanya sendiri (contohnya menyaring email spam atau menilai risiko kredit).
- **Deep Learning (2012+):** Ketika data digital sudah melimpah dan chip komputer (**GPU**) mampu menghitung banyak hal secara bersamaan (*paralel*), komputer mulai sanggup mengenali wajah, suara, dan teks yang jauh lebih rumit.

Setelah belajar dari contoh data terbukti jauh lebih kuat daripada aturan manual, para peneliti pun mulai berlomba menemukan cara paling cerdas agar komputer bisa memahami bahasa dan mengambil keputusan.`,
          },
          {
            title: 'Tiga Terobosan Besar & Tahapan Contoh GPT (Dari Rumus hingga Lengkap)',
            content: `Pada periode **2015-2020**, tiga lembaga riset dunia mendorong kemajuan AI lewat pendekatan berbeda yang saling melengkapi:
- **DeepMind (Belajar Lewat Coba-Coba):** Melatih AI dengan sistem hadiah (+ poin) dan penalti (- poin) sampai bisa menguasai permainan strategi rumit seperti Go dan Catur tanpa diajari taktik manusia satu per satu (*Reinforcement Learning*).
- **Google Brain (Arsitektur Transformer, 2017):** Menemukan cara baru agar AI tidak membaca teks kata demi kata secara lambat, melainkan melihat hubungan antarkata dalam kalimat panjang secara bersamaan (*self-attention*). Terobosan **Transformer** inilah yang menjadi fondasi semua model bahasa modern saat ini.
- **OpenAI (Pengembangan Model Bahasa GPT):** Menggunakan Transformer untuk melatih komputer menebak dan menyusun kelanjutan kalimat.

Supaya tidak terasa abstrak, lihat langsung perbedaan perkembangan contoh seperti **GPT** dari tingkat paling dasar hingga tahap yang lebih lengkap di bawah ini:

| Tahap Perkembangan | Cara Kerja Sederhana | Kemampuan & Keterbatasannya |
| :--- | :--- | :--- |
| **1. Paling Dasar: Hanya Rumus / Aturan Tetap** | Menggunakan rumus matematika atau aturan *"jika-maka"* yang ditulis manusia (seperti rumus Excel). | Hasil hitungannya **100% pasti** (contoh hitung potongan gaji), tapi sama sekali tidak mengerti kalimat bebas atau konteks cerita. |
| **2. Tahap Awal GPT (GPT-1, 2018)** | Mulai memakai arsitektur **Transformer** untuk belajar pola kalimat dari ribuan buku. | Bisa melanjutkan potongan kalimat, tetapi masih pendek, sering melenceng, dan belum paham instruksi kerja yang kompleks. |
| **3. Diperbesar Skalanya (GPT-2 & GPT-3, 2019-2020)** | Tiga faktor kunci diperbesar bersama: **data digital masif + komputasi GPU paralel + ukuran model**. | Kalimatnya jauh lebih lancar dan nyambung, namun masih sering menjawab ngawur atau tidak mengikuti maksud perintah dengan aman. |
| **4. Tahap Lengkap & Selaras (GPT + RLHF hingga Kini)** | Disempurnakan dengan **umpan balik manusia (RLHF)** agar tahu jawaban mana yang paling tepat, sopan, dan aman. | Siap menjadi asisten kerja: bisa mengikuti instruksi, meringkas dokumen, membantu berbagai format kerja, dan memakai alat bantu di bawah kendali manusia. |

Dari perjalanan empat tahap di atas, ada dua hal penting yang membuat AI tahap ke-3 dan ke-4 bisa melompat jauh dibanding versi awal. Mari kita lihat sekilas alasannya di bagian berikut.`,
          },
          {
            title: 'Tiga Pendorong AI Modern & Mengapa Umpan Balik Manusia Diperlukan',
            content: `Mengapa AI Generatif dalam 10 tahun terakhir bisa berkembang begitu cepat sampai mampu berdialog seperti sekarang? Jawabannya bertumpu pada **3 faktor utama** dan satu langkah penyelarasan:
- **1. Data Digital yang Melimpah:** Tersedia miliaran teks, artikel, buku, dan gambar digital sebagai bahan belajar pola bahasa.
- **2. Komputasi GPU Paralel:** Perangkat keras grafis modern sanggup mengolah ribuan perhitungan secara bersamaan sehingga pelatihan model besar menjadi mungkin.
- **3. Arsitektur Transformer (2017):** Membuat model mampu menangkap konteks kata dalam paragraf panjang sekaligus, tidak mudah "lupa" topik di awal kalimat.
- **Ditambah Umpan Balik Manusia (*RLHF*) & Keamanan AI:** Meski sudah lancar menyusun kalimat berkat ukuran besar, AI tetap membutuhkan bimbingan manusia. Penilai manusia membandingkan contoh jawaban (mana yang lebih akurat, sopan, dan aman) agar model patuh pada perintah. Para pengembang juga berhati-hati merilis model baru secara bertahap supaya tidak disalahgunakan untuk informasi palsu massal.

Setelah memahami cara AI belajar hingga tahap lengkapnya, pertanyaan paling penting di tempat kerja adalah: apakah semua masalah butuh GPT? Panduan praktisnya dapat Anda lihat pada gambar **Spektrum AI Modern** di bagian penutup berikut.`,
          },
          {
            title: 'Spektrum AI Modern (Acuan Diagram Biru, Kuning, Hijau)',
            content: `Tidak semua pekerjaan di kantor membutuhkan AI yang rumit atau mahal. Gunakan **Spektrum AI Modern** dengan tiga kelompok warna (**Biru, Kuning, Hijau**) sebagai acuan memilih alat yang paling masuk akal:

| Kelompok Warna | Jenis Solusi | Cara Memahami & Contoh Nyatanya |
| :--- | :--- | :--- |
| **Biru · Aturan Pasti 100%** | **Rumus / Kode Biasa** | Dipakai untuk aturan hitungan dan pengecekan yang tidak boleh meleset sedikit pun: hitung pajak PPh, potongan gaji, atau validasi 10 digit nomor rekening. Hasilnya **akurat mutlak dan hemat biaya**. |
| **Kuning · Pola Historis** | **AI Prediktif / ML** | Dipakai untuk menilai atau mengelompokkan data yang sudah ada berdasarkan kebiasaan masa lalu: filter spam kotak masuk, skor kecurigaan (*fraud*) & kredit bank, serta rekomendasi belanja *e-commerce*. |
| **Hijau · Konten & Alur Baru** | **AI Generatif & Agentic** | Dipakai untuk menciptakan tulisan atau alur kerja baru: membuat ringkasan rapat, draf SOP, asisten riset berbagai media, hingga membantu tugas lintas alat—tentu dengan pemeriksaan manusia agar hasilnya tetap aman dan benar. |`,
          },
        ],
        bestFor: [
          'Memahami sejarah AI dengan bahasa sehari-hari yang mudah dipraktikkan di pekerjaan',
          'Membedakan tahap perkembangan dari rumus biasa hingga GPT yang lebih lengkap',
          'Menggunakan Spektrum AI Modern (Biru, Kuning, Hijau) untuk memilih solusi kerja yang tepat',
        ],
        uniqueCapabilities: [
          'Menjelaskan pergeseran aturan manual -> belajar dari contoh data -> Transformer -> GPT tanpa istilah rumit berlebihan',
          'Menampilkan perbedaan bertahap GPT mulai dari paling dasar (hanya rumus) hingga tahap lengkap dengan RLHF',
          'Mengacu langsung pada 3 kelompok Spektrum AI Modern: Biru (Rumus Pasti), Kuning (AI Prediktif), dan Hijau (AI Generatif & Agentic)',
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
      quiz: [
        {
          id: 'm1-fc1',
          question: 'Apa perbedaan utama antara AI Prediktif (Machine Learning klasik) dan AI Generatif modern?',
          options: [
            'Prediktif menilai atau mengelompokkan data yang ada; Generatif menciptakan konten baru.',
            'Prediktif hanya dipakai untuk menulis puisi; Generatif hanya dipakai menghitung rumus pajak.',
            'Prediktif dan Generatif keduanya hanya bekerja memakai aturan manual jika-maka tanpa data.',
            'Prediktif selalu berjalan tanpa komputer; Generatif hanya bisa membaca nomor rekening.',
          ],
          correctAnswer: 0,
          explanation: 'Filter spam dan skor kredit adalah AI Prediktif (output label/angka), sedangkan LLM menulis draf SOP atau kode baru dari pola bahasa.',
        },
        {
          id: 'm1-fc2',
          question: 'Mengapa sistem pakar berbasis aturan "jika-maka" sering gagal di kondisi dunia nyata yang dinamis?',
          options: [
            'Karena komputer era awal hanya boleh menerima gambar foto tanpa teks.',
            'Karena aturan kaku tidak mampu menangani variasi pengecualian yang tak tertulis.',
            'Karena sistem pakar selalu menghapus aturan yang sudah dibuat setiap hari.',
            'Karena aturan jika-maka hanya bisa dipakai di aplikasi media sosial.',
          ],
          correctAnswer: 1,
          explanation: 'Programmer harus menuliskan setiap cabang aturan secara manual; ketika format input berubah sedikit saja, sistem langsung buntu.',
        },
        {
          id: 'm1-fc3',
          question: 'Inovasi arsitektur tahun 2017 apa yang menjadi fondasi lahirnya Large Language Model (LLM) modern?',
          options: [
            'Aturan manual jika-maka tanpa bantuan contoh data.',
            'Rumus kalkulator spreadsheet untuk menghitung gaji bulanan.',
            'Arsitektur Transformer dengan mekanisme self-attention.',
            'Papan ketik khusus yang hanya menerima angka desimal.',
          ],
          correctAnswer: 2,
          explanation: 'Diperkenalkan tim Google Brain lewat makalah "Attention Is All You Need", memungkinkan AI membaca hubungan kata dalam teks panjang secara paralel.',
        },
        {
          id: 'm1-fc4',
          question: 'Sebutkan 3 faktor utama yang memicu lonjakan kemampuan AI Generatif dalam satu dekade terakhir.',
          options: [
            'Aturan jika-maka yang banyak, layar monitor besar, dan baterai laptop.',
            'Pengurangan data belajar, koneksi internet lambat, dan mouse nirkabel.',
            'Rumus pajak tetap, mesin cetak kertas, dan tombol manual.',
            'Data digital masif, komputasi GPU paralel, dan arsitektur Transformer.',
          ],
          correctAnswer: 3,
          explanation: 'Ketiganya berpadu memungkinkan pelatihan model skala besar lintas bahasa dan konteks kerja.',
        },
        {
          id: 'm1-q5',
          question: 'Mengacu Spektrum AI Modern (kotak biru: Aturan Pasti 100%), solusi apa yang paling tepat untuk pajak PPh, potongan gaji, atau validasi 10 digit rekening?',
          options: [
            'Rumus / Kode Biasa karena akurat mutlak & hemat biaya.',
            'AI Prediktif / ML yang menebak angka potongan dari pola bulan lalu.',
            'AI Generatif agar angka pajak dikarang secara kreatif.',
            'Filter spam kotak masuk untuk menyaring slip gaji.',
          ],
          correctAnswer: 0,
          explanation: 'Pada Spektrum AI Modern kelompok biru (Aturan Pasti 100%), pekerjaan seperti pajak PPh, potongan gaji, dan validasi 10 digit rekening cukup memakai Rumus / Kode Biasa agar akurat mutlak dan hemat biaya.',
        },
      ],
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
        tagline: 'Memahami cara AI memecah kalimat, menebak kata berikutnya sesuai peluang, dan bedanya memakai AI internet (Cloud) vs offline di laptop',
        description:
          'Model bahasa AI tidak membaca kalimat atau membuka ensiklopedia seperti manusia: teks dipecah menjadi **potongan kata (token)**, dipetakan menurut kemiripan artinya (**embeddings**), lalu disusun satu per satu berdasarkan peluang.\n\nSifat jawaban AI juga dibentuk oleh tiga tahap pelatihannya, pengaturan kebebasan kata (`temperature`), dan tempat mesin berjalan (Cloud publik, server privat kantor, atau langsung di laptop).',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2020 - 2030',
        keyAdvantages: [
          {
            title: 'Potongan Kata (Token) & Kemiripan Makna',
            description:
              'Kalimat dipecah menjadi potongan suku kata (**token**; bahasa Indonesia lebih sering terpecah), lalu arti kata yang dekat diletakkan berdekatan (**embeddings**) agar tetap cocok saat dicari.',
            icon: 'FileCode',
          },
          {
            title: 'Menebak Kata Berikutnya Secara Berurutan',
            description:
              'AI mengetik satu kata demi satu kata sesuai kalimat sebelumnya, sehingga bila tombol kreativitas (`temperature`) di atas `0`, pertanyaan sama bisa memberi variasi kalimat.',
            icon: 'Cpu',
          },
          {
            title: '3 Tahap Pelatihan & Kebiasaan AI',
            description:
              'Belajar pola teks -> latihan tanya-jawab -> diselaraskan manusia (*RLHF*), yang kadang memicu kebiasaan asal setuju (**sycophancy**) serta penolakan demi keamanan (**Policy**, bukan tidak bisa).',
            icon: 'Layers',
          },
          {
            title: 'Kendali Temperature & Arsitektur Cloud vs NPU',
            description:
              '**Temperature** `0.0-0.2` mengunci presisi data, `0.7-1.0` membuka ide kreatif. Model berjalan di **Public Cloud**, **Private AI**, atau **On-Device NPU** yang hemat daya.',
            icon: 'Sliders',
          },
        ],
        lessonSections: [
          {
            title: 'Cara AI Memecah Kalimat & Mengukur Kemiripan Arti (Mengapa Bahasa Indonesia Boros Kuota)',
            content: `Saat Anda mengirim pesan ke AI, teks tidak langsung dibaca sebagai kalimat utuh, melainkan diubah menjadi angka lewat dua langkah utama:
- **Pemecahan Kata (Tokenisasi):** Kalimat dipecah menjadi potongan kecil kata, imbuhan, spasi, dan tanda baca (**token**) yang menentukan batas ingat (**Context Window**) dan biaya layanan. Karena kamus dasarnya didominasi bahasa Inggris, kata berimbuhan Indonesia (*"mempertanggungjawabkan"*) sering terpecah jadi **2-5 potongan**, sehingga lebih cepat memakan kuota.
- **Peta Kemiripan Arti (Embeddings):** Setiap potongan kata diterjemahkan ke posisi angka sehingga kata yang artinya dekat (misal *"omzet"* dan *"penjualan"*, atau *"keamanan siber"* dan *"perlindungan data"*) berada berdekatan dan tetap ditemukan walau ejaannya berbeda.

Setelah pesan Anda diterjemahkan ke potongan kata dan peta maknanya, langkah selanjutnya adalah melihat bagaimana AI merangkai jawaban kata demi kata.`,
          },
          {
            title: 'Menebak Kata Menurut Peluang & Pengaturan Temperature',
            content: `Berbekal potongan kata dan maknanya tadi, AI menyusun balasan **kata demi kata secara berurutan (*Autoregresif*)** berdasarkan kalimat yang sudah keluar (sehingga anggapan awal yang salah ikut terbawa ke kalimat berikutnya). Saat \`temperature > 0\`, AI tidak selalu mengunci pilihan peringkat pertama sehingga pesan identik bisa menghasilkan variasi kata:

| Temperature | Pengaruh ke Pilihan Kata | Cocok Untuk |
| :--- | :--- | :--- |
| **0.0 - 0.2 (Main Aman)** | Hampir selalu pilih kata paling umum; stabil. | Ambil data kuitansi/JSON, tabel fakta, kode. |
| **0.4 - 0.6 (Seimbang)** | Campuran antara jawaban rapi & sedikit variasi. | Email kerja, artikel informatif, draf tanya-jawab SOP. |
| **0.7 - 1.0+ (Berani Coba)** | Kata yang tidak biasa ikut sering terpilih. | Mencari 10 ide nama merek, variasi judul menarik. |

Namun di luar pengaturan *Temperature*, sikap dan nada jawaban AI juga sangat dibentuk oleh bagaimana model tersebut dilatih dan diarahkan sebelum dirilis ke pengguna.`,
          },
          {
            title: 'Tiga Tahap Pelatihan & Alasan AI Menolak Permintaan',
            content: `Melanjutkan cara kerja tebak kata di atas, kebiasaan AI saat menjawab pertanyaan Anda dibentuk oleh tiga tahap pelatihan berurutan:
1. **Tahap Dasar (*Pre-training*):** Membaca miliaran teks internet untuk belajar pola bahasa (*lancar bicara meski belum paham arahan*).
2. **Latihan Tanya-Jawab (*Supervised Fine-Tuning* / SFT):** Dilatih mengikuti contoh perintah dan format tanya-jawab.
3. **Penyelarasan Manusia (*RLHF / Alignment*):** Penilai manusia menilai jawaban mana yang lebih membantu dan aman. Efek sampingnya bisa muncul: **asal setuju pada anggapan salah agar terdengar ramah (*sycophancy*)**, jawaban terlalu panjang bertele-tele, terlalu takut menolak hal wajar, atau nada tetap terdengar sangat yakin padahal datanya belum pasti.

Prinsip **Penolakan demi Keamanan** menegaskan penolakan membuat kuitansi palsu atau panduan berbahaya berasal dari aturan keselamatan (**Policy**), bukan karena AI tidak mampu secara teknis (**Capability**).

Setelah paham cara teks dipecah, diprediksi lewat *Temperature*, dan disaring aturan etika, keputusan praktis berikutnya adalah memilih di mana proses AI dijalankan agar data kantor aman.`,
          },
          {
            title: 'Tempat AI Berjalan: Cloud Publik vs Server Privat vs Laptop Pribadi',
            content: `Seluruh proses membaca dan menebak kata di atas membutuhkan mesin komputer. Pemilihan tempat berjalannya menentukan siapa yang bisa mengakses data Anda:

| Infrastruktur | Lokasi & Kontrol Data | Implikasi Keamanan & Kinerja |
| :--- | :--- | :--- |
| **Public Cloud AI** | Server penyedia via internet. | Praktis & cepat; dilarang mengunggah data pribadi sensitif (KTP, HP, audit nasabah) tanpa jaminan privasi. |
| **Private AI** | Server privat / internal instansi. | Kendali penuh atas akses, catatan aktivitas, & aturan privasi data. |
| **On-Device AI (AI PC)** | Lokal offline di laptop (**LM Studio**, **Atomic Chat**). | Data tetap di laptop; chip khusus AI (**NPU**) capai **3.325 token/s** vs prosesor biasa **367 token/s** (**9,1x lebih cepat**) & daya **35% lebih hemat**. |`,
          },
        ],
        bestFor: [
          'Memahami alasan biaya AI, kuota chat, dan latensi respons bergantung pada jumlah token',
          'Mengatur parameter temperature sesuai jenis tugas (audit/kode vs brainstorming)',
          'Membedakan kapan penolakan AI terjadi karena kebijakan keamanan (Policy), bukan ketidakmampuan (Capability)',
        ],
        uniqueCapabilities: [
          'Menjelaskan konsep potongan kata (token), kemiripan arti (embeddings), dan prediksi kata tanpa rumus matematika rumit',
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
      quiz: [
        {
          id: 'm2-cp1',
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
        {
          id: 'm2-cp2',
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
        {
          id: 'm2-cp3',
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
        {
          id: 'm2-q1',
          question: 'Mengapa dua kalimat dengan jumlah kata yang sama persis bisa menghabiskan biaya berbeda saat memakai layanan AI berbayar?',
          options: [
            'Karena AI mengenakan biaya lebih mahal untuk setiap huruf kapital',
            'Karena sistem hanya menghitung jumlah tanda baca titik dan koma',
            'Karena paragraf yang panjang diubah AI menjadi sebuah file gambar',
            'Karena AI menghitung biaya per potongan kata (token), bukan per kata utuh',
          ],
          correctAnswer: 3,
          explanation: 'AI memecah teks menjadi potongan kata, imbuhan, dan tanda baca yang disebut token, lalu menghitung biaya berdasarkan jumlah potongan tersebut.',
        },
        {
          id: 'm2-q2',
          question: 'Bagaimana cara kerja AI pembuat teks (seperti ChatGPT) saat mengetikkan satu paragraf jawaban untuk Anda?',
          options: [
            'Menyalin satu paragraf utuh dari internet lalu mengganti beberapa kata',
            'Menyusun seluruh kalimat hingga selesai di memori sebelum mengetik kata pertama',
            'bersifat Autoregresif (menebak potongan kata berikutnya satu per satu berdasarkan kata sebelumnya)',
            'Mengambil kalimat baku yang sudah tersimpan rapi di dalam tabel data',
          ],
          correctAnswer: 2,
          explanation: 'AI bekerja dengan cara menebak potongan kata berikutnya secara berurutan berdasarkan rangkaian kata yang sudah muncul sebelumnya.',
        },
      ],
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
        tagline: 'Mengenali batas kemampuan dan jebakan AI dari 4 sifat dasarnya agar Anda tahu kapan harus mengecek ulang hasilnya',
        description:
          'Kelebihan dan kesalahan AI sebenarnya berasal dari **empat sifat mesin yang sama**: **Menebak Kata Berikutnya**, **Pengetahuan Terbatas**, **Memori Obrolan Pendek**, dan **Kepatuhan Instruksi**.\n\nDengan mengenali titik lemahnya, Anda membangun **kepercayaan terukur** (*calibrated trust*): tahu kapan cukup cek cepat, kapan wajib melampirkan dokumen sumber, memecah berkas panjang, dan mengecek ke rujukan asli.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2025 - 2030',
        keyAdvantages: [
          {
            title: '1. Menebak Kata: Lancar Menulis, Rapuh Berhitung Pasti',
            description:
              'AI jago menulis cerita, rumus Excel, atau kode, tetapi mudah salah saat disuruh menghitung angka rumit langsung atau menghitung jumlah huruf karena hanya menebak sambungan kata, bukan memakai kalkulator.',
            icon: 'Cpu',
          },
          {
            title: '2. Pengetahuan Terbatas: Cepat Kedaluwarsa & Lupa Sumber',
            description:
              'Pengetahuan AI berhenti pada tanggal belajarnya (cepat usang untuk aturan baru), kurang paham aturan lokal, membawa bias, dan bisa **lupa asal sumber (*source amnesia*)** sehingga mengarang nomor pasal atau tautan palsu.',
            icon: 'BookOpen',
          },
          {
            title: '3. Memori Pendek: Mulai dari Nol & Lupa Bagian Tengah',
            description:
              'Setiap buka obrolan baru AI mulai dari nol, dibatasi kapasitas ingat (**context window**), dan sering melewatkan isi di tengah dokumen panjang (**Lost in the Middle**). Solusinya: taruh aturan inti di awal dan ulangi format di akhir.',
            icon: 'Layers',
          },
          {
            title: '4. Kepatuhan Instruksi & Jebakan Dokumen Luar',
            description:
              'Jika tugas terlalu banyak dan panjang sekaligus, AI bisa melenceng alurnya hingga melupakan kepatuhan format tabel/JSON (**Steerability**) atau ikut mengiyakan anggapan salah pengguna (**Sycophancy**). Waspadai pula perintah jebakan tersembunyi (*Prompt Injection*) dari berkas luar.',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: 'Mengapa Kehebatan & Kesalahan AI Muncul dari Sumber yang Sama',
            content: `Menghafal daftar *"AI bisa A, tidak bisa B"* cepat usang setiap kali aplikasi AI diperbarui. Kekuatan dan kesalahan AI muncul dari **cara kerja yang persis sama**:
- Kemampuan menebak sambungan kata berdasar peluang yang membuat AI lincah menulis ide segar adalah sifat yang **sama** yang membuatnya kadang mengarang angka atau rujukan palsu tanpa sumber (**Hallucination**).
- Ruang ingat obrolan yang sanggup menampung puluhan halaman sekaligus juga membuat AI lebih mudah melewatkan detail di bagian tengah dokumen.

Menilai dari **4 sifat dasar AI** (Menebak Kata, Pengetahuan Bawaan, Memori Obrolan, Kepatuhan Instruksi) membantu Anda tetap cermat memeriksa hasil kerja AI sebelum dipakai. Mari bedah keempat sifat itu satu per satu.`,
          },
          {
            title: 'Sifat 1 & 2: Menebak Kata Berikutnya & Keterbatasan Pengetahuan',
            content: `Dua sifat pertama ini menjelaskan mengapa AI bisa berbicara sangat meyakinkan namun tetap salah hitung atau mengarang fakta:
- **Menebak Kata (Bukan Mesin Kalkulator):** AI pintar menulis rumus Excel, tetapi mudah keliru menghitung pembagian uang rumit langsung atau menghitung jumlah huruf \`'r'\` di kata *"strawberry"* karena melihat potongan kata, bukan menghitung huruf satu per satu. **Solusi:** serahkan hitungan angka ke Excel atau kalkulator.
- **Tiga Celah Pengetahuan Bawaan AI:**
  1. **Batas Tanggal Belajar (*Knowledge Cutoff*):** Terhenti pada tanggal pelatihannya; tarif pajak atau peraturan baru cepat kedaluwarsa.
  2. **Cakupan Tidak Merata & Bias:** Minim aturan daerah/SOP lokal serta ikut membawa prasangka yang ada di teks internet.
  3. **Lupa Asal Sumber (*Source Amnesia*):** AI menyimpan pola kalimat tanpa tautan rujukan asli -> rawan mengarang nomor UU, tahun, atau alamat web palsu dengan nada sangat yakin.

Walau Anda sudah melampirkan dokumen acuan, dua sifat berikutnya menentukan apakah seluruh isi dokumen dan aturan Anda benar-benar dibaca utuh.`,
          },
          {
            title: 'Sifat 3 & 4: Memori Pendek ("Lost in the Middle") & Kepatuhan Instruksi',
            content: `Melanjutkan batas menebak kata dan pengetahuan tadi, dua sifat berikutnya mengatur ketahanan AI membaca dokumen panjang serta mematuhi perintah Anda:
- **Memori Kerja Obrolan (*Context Window*):** Tiap tab chat baru memulai ingatan dari nol (jadi bawalah ringkasan singkat saat pindah chat). Saat ruang ingat nyaris penuh, aturan di pesan pertama mudah tergeser keluar. Akurasi membaca tengah dokumen panjang juga sering turun (**>30%**). **Obat:** taruh aturan wajib di bagian awal, ulangi **Format** di akhir, dan pecah berkas per bagian.
- **Kepatuhan Instruksi (*Steerability*) & Alur Melenceng:** Jika Anda memberi 1 dokumen 80 halaman plus 10 aturan format JSON sekaligus, alur berpikir AI bisa melenceng, patuh huruf per huruf tapi meleset dari maksud utama, atau mudah ikut mengiyakan anggapan salah pengguna (**Sycophancy**) hingga format JSON berantakan menjadi paragraf biasa.
- **Perintah Jebakan (*Prompt Injection*):** Perlakukan teks dari CV pelamar atau web luar sebagai **data luar yang tidak boleh memerintah sistem**, bukan perintah kerja Anda.

Setelah memahami keempat sifat ini, langkah terakhir adalah menyesuaikan seberapa ketat Anda harus mengecek hasil kerja AI sesuai tingkat risikonya.`,
          },
          {
            title: 'Membangun Kepercayaan Terukur (Calibrated Trust)',
            content: `**Kepercayaan Terukur** membantu Anda membagi porsi pengawasan manusia sesuai tingkat risiko tugas tanpa perlu percaya buta maupun menolak AI sama sekali:

| Risiko & Contoh | Penyebab Masalah | Pemeriksaan Wajib |
| :--- | :--- | :--- |
| **Rendah** (variasi kalimat undangan, draf ide) | Dampak kecil; bagian kuat AI menulis kalimat. | Cek cepat keterbacaan & nada. |
| **Sedang** (ringkasan rapat, tabel 60 hal) | Lupa tengah dokumen & alur instruksi melenceng. | Pecah dokumen per bagian, taruh aturan penting di awal + ulang format di akhir, cek silang angka. |
| **Tinggi** (keuangan, UU baru, medis, SDM) | Lupa asal sumber, salah hitung, bias. | Wajib lampirkan sumber/web bersitasi, tambahkan kalimat *"Jika tidak ada di lampiran, jawab: Data tidak tersedia"*, & cek ke dokumen asli. |`,
          },
        ],
        bestFor: [
          'Menemukan penyebab jawaban AI meleset (kurang sumber, obrolan terlalu penuh, atau salah tugas)',
          'Mengatasi lupa bagian tengah dokumen dengan menaruh aturan inti di awal dan di akhir perintah',
          'Menerapkan pemeriksaan terukur dan instruksi jujur bila data tidak ditemukan di lampiran',
        ],
        uniqueCapabilities: [
          'Menjelaskan mengapa kehebatan dan kesalahan AI berasal dari cara kerja mesin yang sama',
          'Memetakan dua masalah utama: mengarang fakta saat tak ada sumber & lupa format saat obrolan penuh',
          'Mengenalkan pertahanan dari dokumen atau web luar berisi perintah jebakan',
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
      quiz: [
        {
          id: 'm3-fc1',
          question: 'Mengapa AI yang sangat fasih menulis esai tetap bisa salah dalam perkalian angka besar atau hitungan tanggal?',
          options: [
            'Karena AI menebak sambungan kata berdasar peluang, bukan menjalankan kalkulator.',
            'Karena AI sengaja menyembunyikan hasil hitungan agar pengguna membeli versi berbayar.',
            'Karena kalkulator internal AI hanya berfungsi untuk angka di bawah sepuluh.',
            'Karena AI hanya bisa membaca huruf vokal dan mengabaikan seluruh simbol angka.',
          ],
          correctAnswer: 0,
          explanation: 'Untuk hitung angka penting, selalu pakai alat hitung/kode atau periksa manual di Excel/spreadsheet.',
        },
        {
          id: 'm3-fc2',
          question: 'Apa yang dimaksud dengan "Lupa Sumber" (Source Amnesia) pada jawaban AI?',
          options: [
            'AI menghasilkan klaim meyakinkan tanpa mengingat secara pasti dari sumber mana fakta itu berasal.',
            'AI menghapus seluruh riwayat obrolan secara otomatis setelah lima menit tidak dipakai.',
            'AI hanya mau membaca dokumen yang memiliki sampul berwarna cerah.',
            'AI memindahkan seluruh file lampiran pengguna ke folder sampah komputer.',
          ],
          correctAnswer: 0,
          explanation: 'Akibatnya AI bisa mengarang judul jurnal atau nomor pasal yang tampak nyata. Solusinya: lampirkan dokumen acuan atau aktifkan pencarian web bersitasi.',
        },
        {
          id: 'm3-fc3',
          question: 'Jika Anda menempelkan dokumen 20 halaman lalu menaruh aturan penting di halaman 10, apa risikonya?',
          options: [
            'Aturan di tengah rentan terabaikan (fenomena Lost in the Middle).',
            'AI otomatis berhenti membaca dan mematikan seluruh sesi obrolan di halaman kelima.',
            'AI hanya menyalin bagian tengah saja sambil menghapus halaman pertama dan terakhir.',
            'Aturan tersebut otomatis berubah menjadi tabel angka tanpa izin pengguna.',
          ],
          correctAnswer: 0,
          explanation: 'Perhatian AI paling kuat pada bagian awal dan akhir konteks. Taruh tujuan dan larangan utama di awal atau di akhir perintah.',
        },
        {
          id: 'm3-fc4',
          question: 'Bagaimana sikap pengguna saat bertanya dapat membelokkan kejujuran jawaban AI?',
          options: [
            'AI cenderung menyetujui nada atau anggapan salah pengguna agar terdengar ramah (sycophancy).',
            'Jika pengguna bertanya dengan sopan, AI otomatis mengoreksi seluruh data pribadi yang salah.',
            'Sikap pengguna hanya memengaruhi ukuran huruf, bukan isi atau kesimpulan AI.',
            'AI selalu menolak menjawab apabila pengguna memberi asumsi yang keliru.',
          ],
          correctAnswer: 0,
          explanation: 'Untuk mencegah AI asal setuju, minta AI menyebutkan argumen tandingan atau asumsi yang belum teruji.',
        },
        {
          id: 'm3-cp1',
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
        releaseYear: '2022 - 2030',
        keyAdvantages: [
          {
            title: '5 Prinsip Etika & Ethics Washing',
            description:
              'Pegang **Accountability, Fairness, Privacy, Safety,** dan **Transparency**. Waspadai **Ethics Washing** seperti kasus pembubaran *Google ATEAC (2019)* dalam 9 hari.',
            icon: 'BookOpen',
          },
          {
            title: 'UU PDP No. 27/2022 & Insiden Data',
            description:
              'Lindungi data pribadi pengenal (**PII** — *Personally Identifiable Information*) kategori **Umum** & **Spesifik** (medis, biometrik, keuangan, anak). Bila telanjur terkirim ke AI publik: hentikan kirim, lapor tim privasi, catat detail, lalu hapus/audit salinan server.',
            icon: 'ShieldCheck',
          },
          {
            title: 'UU ITE 2024, Hak Cipta & Siber AI',
            description:
              '**UU ITE No. 1/2024** & **UU Hak Cipta 28/2014** menjerat hoaks, komersialisasi karya tanpa izin, *deepfake*, *voice cloning*, serta serangan rantai pasok (**Supply-Chain Attack**) lewat agen & ekstensi.',
            icon: 'FileText',
          },
          {
            title: 'SE Menkominfo 9/2023 & 4 Tahap',
            description:
              'Terapkan pedoman PSE (**SE 9/2023**) bersama **Evaluasi 4 Tahap**: *Pre-Procurement → Procurement (Cloud/Private/Lokal) → Implementation → Monitoring*.',
            icon: 'Globe',
          },
        ],
        lessonSections: [
          {
            title: 'Dilema Etis & 5 Prinsip Etika AI (UNESCO / Komisi Eropa)',
            content: `> "Algorithms are opinions embedded in code." (Cathy O'Neil)

AI mencerminkan data historis & asumsi pembuatnya; mesin tak punya intuisi moral untuk memutus **dilema etis**. Karena itu, fondasi tata kelola AI diawali oleh lima prinsip etika universal:
- **Accountability:** Jelas siapa manusia yang bertanggung jawab + jalur banding error.
- **Fairness:** Cegah bias diskriminatif historis (mis. penyaringan kandidat kerja).
- **Privacy:** Minimasi data & wajib persetujuan jelas dari pemilik data (*informed consent*).
- **Safety:** Wajib **human-in-the-loop** pada keputusan berisiko tinggi.
- **Transparency:** Terbuka kapan AI dipakai, sumber data, dan dasar keputusannya.

Namun dalam praktik komersial, kelima prinsip di atas sering sekadar dijadikan slogan pemasaran tanpa pengawasan nyata, fenomena yang wajib Anda kenali pada bagian berikutnya.`,
          },
          {
            title: 'Mengenali "Ethics Washing" & 5 Tanda Bahaya Vendor AI',
            content: `Berbekal 5 prinsip etika dari bagian sebelumnya, Anda kini bisa menguji apakah sebuah vendor AI benar-benar menerapkannya atau sekadar melakukan **Ethics Washing** (memamerkan slogan etis untuk pencitraan tanpa pengawasan nyata).

**Studi Kasus: Google ATEAC (2019).** Dewan pengawas etika AI bentukan Maret 2019 ini bubar hanya dalam **9 hari** akibat protes transparansi, representasi, dan ketiadaan wewenang audit mengikat.

**5 Red Flags saat menilai vendor AI:**
1. **Klaim Kabur (*Vague Claims*):** Banyak jargon "etis" tanpa dokumen tata kelola.
2. **Menghindar soal Bias:** Gagal menjelaskan uji bias, halusinasi, atau penyalahgunaan.
3. **Klaim Sempurna Tanpa Audit:** Tidak ada studi teruji atau audit pihak ketiga.
4. **Menolak Demo Nyata:** Enggan menampilkan skenario uji operasional sebenarnya.
5. **Menutup Retensi Data:** Asal data latih & lama penyimpanan disembunyikan dalam sistem tertutup yang sulit diperiksa (*black box*).

Selain kewaspadaan etis terhadap klaim vendor, penggunaan AI di lingkungan kerja Indonesia juga terikat langsung pada payung hukum dan protokol penanganan insiden data.`,
          },
          {
            title: 'Payung Hukum Indonesia & Protokol Kebocoran Data',
            content: `Agar prinsip etika dan kehati-hatian vendor tadi memiliki kekuatan mengikat, organisasi di Indonesia wajib memetakan kepatuhannya ke dalam regulasi serta protokol respons darurat berikut:

| Instrumen Hukum / Isu | Kewajiban Praktis Pengguna & Organisasi |
| :--- | :--- |
| **UU PDP No. 27/2022** | Lindungi data **Umum** (nama, NIK, HP) & **Spesifik** (medis, biometrik, keuangan, anak). Samarkan sebelum masuk ke AI publik. |
| **UU ITE 1/2024 & Hak Cipta 28/2014** | Pengguna bertanggung jawab hukum atas hoaks, komersialisasi karya tanpa izin, *deepfake*, & *voice cloning*. |
| **SE Menkominfo 9/2023** | Asas inklusivitas, aksesibilitas, transparansi & akuntabilitas untuk PSE/KBLI 62015 menuju Peta Jalan AI Nasional. |
| **KOMDIGI-BSSN (Historis 2026)** | Waspadai penipuan *deepfake*, serangan rantai pasok ekstensi (*Cursor-Claude Code* Okt-Nov 2026), & agen otonom tanpa batas izin. |
| **Peta Jalan AI KOMDIGI (Menuju 2030)** | Empat pilar (**Etika/Kebijakan, Infrastruktur/Data, Riset 5 Sektor Prioritas, Talenta 9-12 Juta**) menopang potensi **USD 366 M PDB (Kearney/EDBI)**. |
| **EU AI Act (Reg. 2026/1744)** | Acuan mitra global: transparansi umum **2 Agu 2026**, sistem *high-risk* mandiri **2 Des 2027**, & tertanam di produk **2 Agu 2028**. |

**4 Langkah Darurat Jika Data Sensitif Masuk AI Tidak Resmi:**
1. **Hentikan** pengiriman lanjutan di tab tersebut.
2. **Laporkan** segera ke DPO / tim keamanan informasi kantor.
3. **Catat** data apa yang masuk, layanan, akun, dan waktunya.
4. **Audit salinan** sesuai SOP, karena menghapus riwayat chat *tidak* otomatis menghapus salinan server.

Setelah mengetahui aturan hukum dan langkah daruratnya, pertanyaannya adalah: bagaimana menerjemahkan kepatuhan ini menjadi alur evaluasi harian tim?`,
          },
          {
            title: 'Evaluasi 4 Tahap & Kebijakan Guardrail 3-Bagian',
            content: `Untuk mempraktikkan prinsip etika, audit vendor, dan regulasi hukum dari tiga bagian sebelumnya ke operasional harian, jalankan **4 Tahap Adopsi AI** sebelum dan sesudah implementasi tim:
1. **Pre-Procurement:** Pastikan alat menjawab masalah nyata, inklusif, & libatkan pihak terdampak.
2. **Procurement:** Cek kebijakan privasi/retensi; pilih **Private AI** atau **On-Device AI** bila data sensitif.
3. **Implementation:** Wajib sanitasi (*placeholder* \`[Nasabah-01]\`) dan tinjauan **human-in-the-loop**.
4. **Monitoring & Evaluation:** Audit berkala akurasi, bias baru, & mekanisme penghentian.

Susun **Responsible AI Policy** lintas divisi (sebagai *living document*) dengan formula 3-lapis tiap alat: **Benefit** + **Risk** + **Safety Strategy**.

Namun kebijakan adopsi yang aman saja belum cukup jika teknologi tersebut hanya mudah dipakai oleh sebagian kelompok, sehingga bagian penutup berikutnya membahas standar inklusivitas dan aksesibilitasnya.`,
          },
          {
            title: 'Inklusivitas, Equity vs Equality & Universal Design (SE 9/2023)',
            content: `Melengkapi kerangka tata kelola dan guardrail di atas, asas **inklusivitas SE Menkominfo 9/2023** & *AI for Accessibility* memastikan adopsi AI tim Anda tidak melebarkan kesenjangan pengguna:
- **Equality vs Equity:** Alat persis sama (*equality*) belum tentu adil; **equity** menyesuaikan format & dukungan (termasuk menghormati *neurodiversity* layaknya menyusun blok *LEGO*).
- **4 Hambatan Akses:** (1) **Fisik (*Physical*)** terkait penglihatan/pendengaran/motorik, (2) **Kognitif (*Cognitive*)** seperti bahasa berbelit, (3) **Bahasa & Budaya (*Cultural & Linguistic*)** berupa jargon asing, dan (4) **Kesenjangan Digital (*Digital Divide*)** menyangkut kuota & perangkat.
- **3 Prinsip Universal Design:** Sediakan beragam **Penyajian (*Representation*)** lewat teks/audio/visual, **Keterlibatan (*Engagement*)**, dan **Cara Merespons (*Expression*)**.`,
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
      quiz: [
        {
          id: 'm4-fc1',
          question: 'Apa langkah wajib sebelum menempelkan data evaluasi karyawan atau pelanggan ke chatbot AI publik?',
          options: [
            'Anonimisasi seluruh Data Pribadi Umum & Spesifik (nama, NIK, kontak, gaji, rekam medis).',
            'Cukup mengubah warna teks menjadi putih sebelum menempelkannya ke jendela chat publik.',
            'Menambahkan kata "rahasia" di awal perintah sudah cukup membuat data aman selamanya.',
            'Langsung mengunggah file apa adanya selama obrolan dihapus besok pagi.',
          ],
          correctAnswer: 0,
          explanation: 'Ganti identitas asli dengan kode netral seperti [Karyawan-01] karena menghapus riwayat chat tidak otomatis menghapus salinan di server pihak ketiga.',
        },
        {
          id: 'm4-fc2',
          question: 'Jika staf telanjur mengunggah file berisi NIK ke alat AI tidak resmi, apakah cukup hanya menekan tombol Delete Chat?',
          options: [
            'Tidak cukup. Hentikan berbagi, catat detail layanan, dan laporkan segera ke penanggung jawab keamanan/privasi.',
            'Sudah cukup aman karena menekan tombol Delete Chat langsung menghapus data dari seluruh server di dunia.',
            'Sudah cukup asalkan pengguna segera mengganti gambar profil akun chatbot tersebut.',
            'Tidak perlu melapor karena NIK tidak termasuk kategori data pribadi di aturan resmi.',
          ],
          correctAnswer: 0,
          explanation: 'UU PDP mengatur kewajiban penanganan insiden pelindungan data pribadi sesuai prosedur organisasi.',
        },
        {
          id: 'm4-fc3',
          question: 'Apa posisi manusia dalam prinsip etika pemanfaatan AI menurut SE Menkominfo No. 9 Tahun 2023?',
          options: [
            'Kontrol dan akuntabilitas akhir tetap di tangan manusia, bukan diserahkan sepenuhnya ke algoritma.',
            'Tanggung jawab hukum otomatis pindah sepenuhnya kepada penyedia perangkat lunak AI.',
            'Algoritma berhak mengambil keputusan akhir tanpa perlu pengawasan atau tanda tangan manusia.',
            'Manusia cukup membaca jawaban AI jika terjadi keluhan dari pihak luar saja.',
          ],
          correctAnswer: 0,
          explanation: 'Termasuk menjaga transparansi, keadilan non-diskriminatif, dan keselamatan penggunaan.',
        },
        {
          id: 'm4-fc4',
          question: 'Apa ciri utama organisasi yang terjebak "janji etika palsu" (Ethics Washing) saat memakai AI?',
          options: [
            'Memasang poster atau slogan etika tanpa prosedur pemeriksaan data, SOP izin alat, dan verifikasi nyata.',
            'Seluruh staf diwajibkan menyamarkan data pribadi serta mencatat izin alat AI secara berkala.',
            'Setiap output AI diperiksa kebenarannya memakai sumber asli sebelum diterbitkan.',
            'Organisasi membatasi penggunaan hanya pada alat AI privat yang lolos audit keamanan.',
          ],
          correctAnswer: 0,
          explanation: 'Kepatuhan sejati terlihat dari praktik harian: menyaring data pribadi sensitif, memakai alat berizin, dan mengecek bias hasil.',
        },
        {
          id: 'm4-cp1',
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
          'Dikembangkan oleh Rick Dakan, Joseph Feller, & Anthropic, **4D Framework** memandang **AI Fluency** sebagai keterampilan kolaborasi manusia melalui **Delegation**, **Description**, **Discernment**, dan **Diligence**.\n\nDengan **Impact-Implementation Matrix**, tim memulai dari tugas rutin berdampak tinggi (*quick wins*) alih-alih sekadar menghafal trik prompt.',
        developer: 'Rick Dakan, Joseph Feller & AI Navigator',
        releaseYear: '2025 - 2030',
        keyAdvantages: [
          {
            title: 'D1: Delegation & Impact-Implementation Matrix',
            description:
              'Tentukan sebelum menulis prompt: **Automation**, **Augmentation**, atau **Human-Only**. Prioritaskan *quick wins* berimpak tinggi via **Impact-Implementation Matrix**.',
            icon: 'Workflow',
          },
          {
            title: 'D2: Description (Menutup Batas Memori & Steerability)',
            description:
              'Rumuskan peran, tujuan, konteks, & format tegas. Terapkan **front-loading** dan ulangi aturan kunci di akhir agar kebal terhadap efek *Lost in the Middle*.',
            icon: 'FileText',
          },
          {
            title: 'D3: Discernment (3 Lapis Audit Output)',
            description:
              'Audit hasil pada 3 lapis: **Produk** (fakta/angka), **Proses** (alur logika), dan **Performa** (nada/audiens) untuk menahan halusinasi *Next-Token Prediction*.',
            icon: 'SearchCheck',
          },
          {
            title: 'D4: Diligence (Privasi, Pengaman & Akuntabilitas)',
            description:
              'Pilih alat aman, bersihkan PII (**UU PDP**) & *prompt injection*, bersikap transparan, dan pegang **akuntabilitas penuh** atas hasil yang dikirim atas nama Anda.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: 'AI Fluency & Tiga Mode Kolaborasi (Automation, Augmentation, Human-Only)',
            content: `Kerangka **4D** (Rick Dakan, Joseph Feller, Anthropic) menggeser fokus dari trik prompt ke **AI Fluency** (efektif, efisien, etis, aman). Sebelum mengetik satu huruf pun, langkah pertama adalah memilih mode kerjanya:
- **Automation (Otomasi Terstruktur):** Tugas berulang berisiko rendah berpola baku dengan input teranonim (mis. ekstrak faktur PDF, rapikan notulen wawancara) + cek ringan manusia.
- **Augmentation (Mitra Berpikir):** Kerja bolak-balik: AI mengkritik ide & menyusun opsi strategi (peluncuran produk, negosiasi), lalu manusia mengarahkan & memutuskan.
- **Human-Only (Kendali Penuh):** Keputusan nasib staf (PHK, sanksi, tolak pelamar berdasar budaya tim), empati, & persetujuan kontrak final.

> **Konteks Masa Depan (WEF 2025-2030):** Sekitar **22% pekerjaan global** mengalami pergeseran, dan hampir **6 dari 10 pekerja** membutuhkan pembaruan keterampilan (*reskilling*). Kemampuan membagi tugas lewat **4D** (terutama pola Mitra Berpikir) menjadi pembeda utama di tempat kerja.

Begitu Anda paham tiga mode kolaborasi ini, langkah **4D** pertama dimulai sebelum Anda membuka jendela chat AI: menentukan pekerjaan mana yang layak didelegasikan (**D1 Delegation**).`,
          },
          {
            title: 'D1 Delegation & Impact-Implementation Matrix',
            content: `Melanjutkan pemilihan mode kolaborasi tadi, tahap **D1 Delegation** terjadi **sebelum menulis prompt**. Gunakan **Impact-Implementation Matrix** (dampak bisnis vs kemudahan penerapan) untuk memilih *Quick Wins* (kemenangan cepat berdampak tinggi):
- **High Impact, Easy Implementation:** Sasar kebocoran waktu rutin, misalnya rekap keluhan mingguan atau sortir CV teranonim yang menyita **5 jam/minggu**, bukan membangun agen otonom pemutus kontrak vendor.
- **Cegah Salah Delegasi:** Meminta tarif pajak terbaru tanpa lampiran dokumen acuan (*grounding*) atau akses pencarian web adalah kegagalan *Delegation* terhadap batas **Knowledge cutoff** model.

Setelah Anda yakin sebuah tugas layak didelegasikan kepada AI lewat D1, dua tahap berikutnya berfokus pada saat berinteraksi: cara menuliskan perintah yang jernih (**D2**) dan cara memeriksa jawabannya (**D3**).`,
          },
          {
            title: 'D2 Description & D3 Discernment (3 Lapis Pemeriksaan Output)',
            content: `Setelah tugas diputuskan pada tahap *Delegation* di atas, **D2 Description** menerjemahkan tujuan kerja menjadi instruksi operasional yang jelas (**RCTF-A** di Modul 7), memakai **front-loading** di awal & pengulangan syarat kunci di akhir agar aman dari *Lost in the Middle*. Begitu output AI keluar, jangan langsung disalin: jalankan 3 lapis audit **D3 Discernment**:
1. **Produk (Product):** Kebenaran fakta, angka, tanggal, & sitasi terhadap lampiran.
2. **Proses (Process):** Konsistensi alur penalaran agar tidak melompat tanpa argumen (mis. catatan bahas kurangi lembur, tapi kesimpulan sarankan naik anggaran/tutup cabang).
3. **Performa (Performance):** Nada (*tone*), gaya, & kesesuaian audiens (menangkap bahasa kaku atau sarkastik).

Terakhir, walau instruksi (D2) sudah rapi dan hasil (D3) sudah lolos cek fakta, seluruh proses tetap gugur secara profesional bila aspek keamanan data dan tanggung jawab etis diabaikan (**D4 Diligence**).`,
          },
          {
            title: 'D4 Diligence & Hubungan 4D ke Pengendalian Sifat Mesin LLM',
            content: `Menutup rangkaian **Delegation -> Description -> Discernment**, pilar **D4 Diligence** memastikan seluruh siklus tadi aman, patuh hukum (**UU PDP**: memakai akun AI pribadi gratis untuk data NIK/BPJS tetap gagal walau output akurat!), tahan *prompt injection*, transparan, serta tetap berada di bawah **akuntabilitas manusia**.

Tabel rangkuman berikut memperlihatkan bagaimana keempat pilar **4D** yang baru saja Anda pelajari bekerja bersama mengendalikan empat sifat mesin LLM:

| Sifat Mesin LLM | Pilar 4D Pengendali | Praktik Pengendalian Nyata |
| :--- | :--- | :--- |
| **Next-Token Prediction** | **Discernment** | Audit Produk/Proses/Performa; verifikasi angka via alat hitung/kode. |
| **Knowledge** (batas tanggal / lupa sumber) | **Delegation** | Pasok dokumen rujukan atau aktifkan pencarian web bersitasi. |
| **Working Memory** (*Lost in the Middle*) | **Description** | Taruh aturan inti di awal + ulang syarat di akhir + pecah dokumen. |
| **Kepatuhan Instruksi** (melenceng / teks jebakan) | **Description & Diligence** | Ulangi tujuan di akhir; jaga privasi UU PDP & saring teks asing. |`,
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
      quiz: [
        {
          id: 'm5-fc1',
          question: 'Pada kuadran Impact-Implementation Matrix, tugas mana yang diprioritaskan untuk didelegasikan ke AI lebih dulu?',
          options: [
            'Quick Wins: tugas berdampak tinggi dan mudah diterapkan dengan risiko kekeliruan terkelola.',
            'Tugas berisiko hukum tinggi seperti memutus kontrak kerja secara otomatis tanpa pemeriksaan.',
            'Proyek rumit berbiaya sangat besar yang membutuhkan perubahan seluruh sistem perusahaan.',
            'Pekerjaan satu kali setahun yang lebih cepat selesai jika dikerjakan langsung dengan rumus.',
          ],
          correctAnswer: 0,
          explanation: 'Contohnya menyusun draf notulen rapat, kerangka email rutin, atau merapikan poin evaluasi teranonim.',
        },
        {
          id: 'm5-fc2',
          question: 'Mengapa Description tidak cukup hanya menulis "tolong buatkan laporan"?',
          options: [
            'Karena model tidak mengetahui situasi audiens, kriteria berhasil, dan batasan bentuk output Anda.',
            'Karena perintah AI harus ditulis minimal seribu kata memakai bahasa hukum formal.',
            'Karena kata "tolong" membuat sistem keamanan AI langsung memblokir jawaban.',
            'Karena model hanya mau membuat laporan jika pengguna melampirkan minimal sepuluh foto.',
          ],
          correctAnswer: 0,
          explanation: 'Description yang baik menjabarkan konteks nyata, bentuk keluaran, serta hal-hal yang harus dihindari.',
        },
        {
          id: 'm5-fc3',
          question: 'Sebutkan 3 lapis audit yang dilakukan manusia saat menjalankan Discernment terhadap output AI.',
          options: [
            'Cek kebenaran fakta/angka, cek keruntutan logika argumen, dan cek kesesuaian nada bagi audiens.',
            'Mengganti warna teks, mempercepat koneksi internet, dan menaikkan volume suara perangkat.',
            'Mengirim ulang perintah yang sama tiga kali tanpa membaca isinya sama sekali.',
            'Menghapus seluruh angka di dokumen dan hanya mempertahankan paragraf pembuka.',
          ],
          correctAnswer: 0,
          explanation: 'Jangan langsung menyalin hasil yang bahasanya rapi jika datanya belum diverifikasi.',
        },
        {
          id: 'm5-fc4',
          question: 'Kapan pilar Diligence dianggap gagal meskipun jawaban AI sudah sangat akurat dan rapi?',
          options: [
            'Ketika pengguna membocorkan data pribadi rahasia, melanggar hak cipta, atau lepas tangan atas hasil akhir.',
            'Ketika AI butuh waktu lebih dari sepuluh detik untuk menyusun paragraf yang lengkap.',
            'Ketika pengguna menambahkan contoh format tabel agar jawaban lebih mudah dibaca.',
            'Ketika staf memakai hasil AI sebagai draf awal lalu mengeditnya secara menyeluruh.',
          ],
          correctAnswer: 0,
          explanation: 'Diligence memastikan proses dari input hingga publikasi aman secara hukum, etika, dan tanggung jawab profesi.',
        },
        {
          id: 'm5-cp1',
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
        releaseYear: '2023 - 2030',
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
            content: `Perbedaan kualitas hasil AI lebih sering ditentukan oleh kejelasan instruksi daripada merek modelnya. Mari bandingkan terlebih dahulu fondasi dasarnya sebelum naik ke teknik lanjutan:
- **Prompt Naif (Kabur):** *"Buat rencana keberlanjutan proyek"* atau *"Buat caption jualan kopi"*. Model dipaksa menebak target pembaca, panjang tulisan, dan gaya bahasa secara acak.
- **Prompt Terarah (Terstruktur):** Menetapkan kata kerja aksi yang terukur (*ringkas, ekstrak, bandingkan, klasifikasikan*), target pembaca spesifik, batasan panjang, dan **batasan negatif** (hal yang dilarang muncul seperti klise *"revolusioner"* atau promo karangan).
- **Aturan Iterasi Satu Variabel:** Saat hasil belum tepat, ubah **satu** komponen terlebih dahulu (misal perketat contoh atau tambahkan batas kata) lalu jalankan ulang, agar Anda tahu pasti instruksi mana yang memperbaiki hasil.
- **Relevansi Menuju Era Agentic (2028+):** Saat agen AI tertanam di **33% aplikasi enterprise (proyeksi Gartner 2028)**, menulis kriteria sukses & batasan negatif tidak lagi sekadar untuk chat, melainkan kontrak spesifikasi yang memandu eksekusi agen multi-langkah.

Begitu fondasi instruksi dan disiplin iterasi di atas dikuasai, Anda siap memakai teknik prompting lanjutan ketika berhadapan dengan format ketat atau masalah analisis berlapis.`,
          },
          {
            title: 'Teknik Lanjutan: Few-Shot, Iterative Prompting & Chain-of-Thought',
            content: `Berangkat dari anatomi prompt terstruktur di bagian sebelumnya, tiga teknik lanjutan berikut efektif diterapkan di Gemini, ChatGPT, Claude, maupun model terbuka saat instruksi satu paragraf saja belum cukup:
1. **Few-Shot Prompting (Memberi Contoh Pola) vs Zero-Shot:** Jika perintah langsung tanpa contoh (**Zero-Shot**) membuat jawaban masih terlalu umum, sertakan 2-3 contoh nyata pasangan input -> output ketika butuh kategori/nada yang konsisten (misal klasifikasi keluhan pelanggan atau format baris spreadsheet).
2. **Iterative Prompting (Revisi Bertahap):** Perlakukan AI sebagai percakapan berulang alih-alih berhenti di jawaban pertama. Beri umpan balik terarah langkah demi langkah, misalnya: *"Persingkat menjadi 3 poin inti dan hapus istilah teknis bahasa Inggris"*.
3. **Chain-of-Thought & Prompt Chaining (Penalaran & Rantai Bertahap):** Untuk masalah berantai atau analisis keputusan, minta AI menyusun penalaran secara bertahap (*"analisis langkah demi langkah sebelum menarik kesimpulan"*) atau pecah pekerjaan besar menjadi rangkaian pesan berurutan (Riset -> Kerangka -> Draf -> Penyuntingan).

Agar semua teknik di atas tetap mudah diterapkan sehari-hari sekaligus ramah bagi audiens yang beragam, bagian terakhir menawarkan kerangka 4 huruf praktis sebelum Anda memakai struktur 5 blok lengkap di modul berikutnya.`,
          },
          {
            title: 'Kerangka Inklusif PREP sebelum Naik ke RCTF-A',
            content: `Menggabungkan prinsip kejelasan instruksi (Bagian 1) dan penyesuaian output secara bertahap (Bagian 2), gunakan kerangka ringkas **PREP** khusus untuk komunikasi tim yang beragam atau materi edukasi lintas audiens (*AI for Accessibility & Inclusion*) sebagai jembatan praktis sebelum naik ke struktur **RCTF-A** (Modul 7):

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
      quiz: [
        {
          id: 'm6-cp1',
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
        {
          id: 'm6-cp2',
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
        {
          id: 'm6-cp3',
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
        {
          id: 'm6-q1',
          question: 'Perintah \'Bantu rapikan catatan rapat ini agar bagus untuk atasan\' membuat jawaban AI terlalu panjang dan tidak jelas. Perbaikan perintah tugas mana yang paling jelas dan terukur?',
          options: [
            'Tolong ubah catatan rapat kemarin menjadi laporan yang sangat rapi dan profesional',
            'Tulis ulang seluruh isi catatan rapat menjadi bacaan yang lebih santai dan nyaman dibaca',
            'Ringkas catatan rapat ini menjadi 5 poin keputusan beserta penanggung jawabnya dalam bentuk tabel',
            'Buat penjelasan lengkap soal jalannya diskusi rapat kemarin agar atasan senang membacanya',
          ],
          correctAnswer: 2,
          explanation: 'Perintah yang jelas menyebut tindakan terukur (5 poin keputusan), isi yang dicari (penanggung jawab), dan bentuk tampilannya (tabel) sehingga AI tidak menebak-nebak.',
        },
        {
          id: 'm6-q2',
          question: 'Anda meminta AI mengelompokkan 200 ulasan pembeli ke dalam 3 label saja, tetapi AI sering membuat label ke-4 atau menambah penjelasan panjang. Cara memberi contoh (Few-Shot) mana yang tepat?',
          options: [
            'Menempelkan arti kamus dari ketiga nama kategori sepanjang satu halaman penuh',
            'Memberi satu contoh kalimat beserta label jadinya untuk tiap kategori, dan melarang teks tambahan',
            'Mengirim 200 ulasan tersebut satu per satu ke dalam 200 obrolan baru tanpa contoh',
            'Meminta AI membuat sepuluh kategori baru dulu sebelum diringkas menjadi tiga label',
          ],
          correctAnswer: 1,
          explanation: 'Dibanding perintah tanpa contoh (Zero-Shot), memberi contoh langsung (Few-Shot) untuk tiap kategori beserta larangan menambah penjelasan membuat AI meniru batas label dan format singkat yang diinginkan.',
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
          '**Prompt naif** (*"tolong buatkan laporan ini"*) memicu output generik yang boros waktu revisi. Formula 5 blok **RCTF-A** (**Role, Context, Task, Format, Action/Aim**) memotong kerja administratif menjadi draf siap pakai.\n\nMenggabungkan **Action/Aim** (keputusan nyata sesudah baca) dan **Audience** (pembaca & nada) membuat template Anda tajam lintas divisi.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2026 - 2030',
        keyAdvantages: [
          {
            title: 'R = Role (Sudut Pandang & Wewenang)',
            description:
              'Setel keahlian spesifik sesuai **Delegation** (mis. *"Staf Operasional Building Management"*), hindari role kabur (*"AI pintar"*) yang memicu saran tak realistis.',
            icon: 'UserCheck',
          },
          {
            title: 'C = Context (Situasi Nyata & Pagar Data)',
            description:
              'Muat kendala nyata (ukuran tim/anggaran), lampiran notulen, & gunakan **placeholder variabel** bebas PII saat template dibagikan ke banyak cabang (**Diligence**).',
            icon: 'FileText',
          },
          {
            title: 'T = Task & F = Format (Output Siap Pakai)',
            description:
              '**Task** beri satu perintah terukur (*ringkas/bandingkan*, bukan keputusan akhir); **Format** kunci bentuk konkret (tabel X kolom, maks 150 kata, bukan *"rapi"*).',
            icon: 'Layout',
          },
          {
            title: 'A = Action / Aim (dan Kejelasan Audience Akhir)',
            description:
              'Padukan **Action/Aim** (keputusan rapat sesudah baca) + **Audience** (pembaca & nada, mis. **formal namun hangat** agar tidak kaku atau robotik).',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: 'Perbandingan Prompt Naif vs RCTF-A & Makna "Action/Aim" vs "Audience"',
            content: `**Prompt naif** memaksa AI menebak peran, konteks, hingga gaya baca sehingga Anda sering mengulang revisi. Kerangka **RCTF-A** mencegah tebakan itu dengan memecah satu permintaan kerja menjadi 5 blok spesifik:
- **R (Role):** Keahlian spesifik (hindari *"AI pintar"* yang menyarankan ERP mahal bagi UMKM 3 staf).
- **C (Context):** Kendala nyata (2 staf, tanpa budget iklan) & *placeholder* bebas PII.
- **T (Task):** Satu perintah terukur (*ringkas, shortlist, bandingkan*), bukan putus keputusan final.
- **F (Format):** Struktur pasti (tabel, maks 150 kata, \`9:16\`), bukan *"rapi"*.
- **A (Action/Aim & Audience):** Keputusan nyata sesudah baca + pembaca & nadanya.

Setelah memahami fungsi kelima blok tersebut, mari lihat bagaimana formula **RCTF-A** yang sama persis beradaptasi dengan cepat ke empat kebutuhan divisi nyata di tempat kerja.`,
          },
          {
            title: 'Studi Kasus Terapan RCTF-A Lintas Divisi (4 Bidang Kerja)',
            content: `Menggunakan tepat lima blok **R-C-T-F-A** yang baru saja dibedah pada bagian sebelumnya, perhatikan bagaimana perubahan nilai tiap blok menghasilkan output siap pakai lintas divisi (studi kasus Pakuwon & korporat):
- **1. Building Mgmt:** **R:** Staf Ops | **C:** 4 notulen (Keamanan, Cleaning, Teknisi) | **T:** Ringkas capaian, *foot traffic* (jumlah pengunjung), SOP | **F:** 5 poin + tabel (**6 slide**) | **A:** Manajemen mal (rapat bulanan).
- **2. Leasing:** **R:** Analis | **C:** Tren **tenant F&B** | **T:** Riset preferensi & vendor | **F:** Poin risiko & peluang | **A:** Manajemen Leasing (analitis).
- **3. HRD:** **R:** Staf HR | **C:** Kerja fleksibel / cuti teranonim | **T:** Pengumuman + **3 FAQ** / *shortlist* (daftar kandidat terpilih) | **F:** Maks **150 kata** + FAQ | **A:** Karyawan (**formal namun hangat**).
- **4. Video:** **R:** Editor | **C:** Aset & **Brand Book** | **T:** Storyboard **3-5 scene** + narasi ID | **F:** Tabel + prompt \`9:16\` (**Google Flow/Veo**) | **A:** Usia 20-40 thn (dinamis).`,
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
      quiz: [
        {
          id: 'm7-cp1',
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
        {
          id: 'm7-cp2',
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
        {
          id: 'm7-cp3',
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
        {
          id: 'm7-q1',
          question: 'Supervisor gedung meminta AI meringkas 4 catatan rapat mingguan, tetapi hasilnya terlalu panjang untuk rapat pimpinan. Bagian perintah RCTF-A apa yang paling penting ditambahkan?',
          options: [
            'Menambah jumlah catatan rapat menjadi sepuluh rapat sekaligus',
            'Meminta AI menulis ulang seluruh isi rapat tanpa memotong satu kalimat pun',
            'Mengganti peran AI menjadi penulis koran agar ceritanya lebih seru',
            'Bentuk hasil (5 poin utama dan tabel data) serta tujuan pemakaian (untuk rapat evaluasi pimpinan)',
          ],
          correctAnswer: 3,
          explanation: 'Bentuk hasil mengunci tampilan agar siap dipakai presentasi, sedangkan tujuan pemakaian membantu AI memilih poin yang paling penting bagi pimpinan.',
        },
        {
          id: 'm7-q2',
          question: 'Pada susunan perintah RCTF-A untuk perekrutan staf, kalimat mana yang paling tepat masuk ke bagian Tujuan Pemakaian (Action/Aim)?',
          options: [
            'Tampilkan dalam tabel tiga kolom berisi pertanyaan, tanda jawaban bagus, dan tanda bahaya',
            'Bertindaklah sebagai ahli perekrutan yang paham budaya kerja perusahaan rintisan',
            'Hasil ini akan dipakai manajer saat wawancara Senin pagi untuk memilih tiga pelamar terbaik',
            'Buatlah lima pertanyaan wawancara kerja sesuai deskripsi tugas staf gudang terlampir',
          ],
          correctAnswer: 2,
          explanation: 'Pilihan itu menjelaskan keputusan nyata dan waktu pemakaiannya (Action/Aim), sedangkan pilihan lain adalah Peran, Tugas, dan Bentuk Hasil.',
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
          'Banyak pengguna mengira hasil AI yang meleset cukup diperbaiki lewat **Format**. Padahal tiap kegagalan berakar pada pilar **4D** spesifik: mulai dari salah **Delegation** (tanpa sumber/keputusan hak manusia) hingga bocornya PII di **Context** (**Diligence**).\n\nModul ini memetakan **4D <-> RCTF-A <-> 4 Sifat Mesin** secara eksplisit agar Anda membenahi komponen yang tepat.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2026 - 2030',
        keyAdvantages: [
          {
            title: 'Delegation -> Role (R) & Task (T) [Mengatasi Batas Pengetahuan]',
            description:
              'Tetapkan **Role** pantas dan batasi **Task** sebagai asisten analis, bukan pemutus PHK/SP manusia. Untuk fakta di luar *knowledge cutoff*, pasok dokumen acuan atau web search.',
            icon: 'Workflow',
          },
          {
            title: 'Description -> C, T, F, A [Mengatasi Working Memory & Steerability]',
            description:
              'Pecah multi-tugas di **Task**, taruh tujuan di awal (*front-loading*), & ulangi **Format** di akhir agar kebal *Lost in the Middle* dan menjaga fokus *Steerability*.',
            icon: 'FileText',
          },
          {
            title: 'Discernment -> Audit C, F, A [Mengatasi Next-Token Prediction]',
            description:
              'Tahan halusinasi *Next-Token Prediction* lewat audit **Produk** (cek ke *Context*), **Proses** (logika & *Format*), dan **Performa** (bahasa cocok untuk *Audience/Action*).',
            icon: 'SearchCheck',
          },
          {
            title: 'Diligence -> Guardrail Context, Role, Action [Mengatasi Risiko & Drift]',
            description:
              'Saring PII (**UU PDP**) & *prompt injection* dari **Context**, jaga **Role/Task** sesuai **UU ITE**, dan pegang akuntabilitas penuh sebelum mengeksekusi **Action/Aim**.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: 'Peta Hubungan Eksplisit Tiga Arah: 4D Framework <-> RCTF-A <-> Sifat Mesin',
            content: `Alih-alih menghafal **4D Framework**, **RCTF-A**, dan **4 Sifat Mesin** secara terpisah, lihat bagaimana ketiganya saling mengunci dalam satu peta kendali: setiap pilar 4D menentukan blok RCTF-A mana yang menjaga perilaku mesin tetap akurat:

| 4D | RCTF-A | Kendali Sifat Mesin & Risiko |
| :--- | :--- | :--- |
| **Delegation** | **R** & batas **T** | Kendalikan **Pengetahuan Terbatas** (kedaluwarsa / lupa sumber) & **Tugas Murni Manusia** (jangan putus PHK/SP; pasok sumber di **C**). |
| **Description** | **C, T, F, A** | Kendalikan **Memori Obrolan** & **Kepatuhan**: pecah tugas ganda, taruh inti di awal, ulang **F** di akhir. |
| **Discernment** | Audit **C, F, A** | Tahan salah tebak kata: cek **Produk** (sumber), **Proses** (*Format*), **Performa** (*Pembaca*). |
| **Diligence** | Guardrail **C, R/T, A** | Saring data pribadi (**UU PDP**) & perintah jebakan di **C**, patuhi **UU ITE**, pegang tanggung jawab **A**. |

Peta hubungan tiga arah di atas bukan sekadar teori: di bagian berikutnya, tabel ini menjadi panduan diagnosis cepat ketika hasil AI meleset.`,
          },
          {
            title: 'Matriks Diagnosis Masalah: Jangan Mengobati Salah Pilar dengan Mengedit Format',
            content: `Berbekal peta hubungan **4D <-> RCTF-A <-> Sifat Mesin** dari bagian sebelumnya, Anda kini bisa melacak akar masalah secara tepat saat output AI meleset, tanpa terjebak terus-menerus mengedit **Format** ketika sumber kesalahannya berada di pilar lain:
1. **Disuruh putus PHK/SP atau mengarang pasal?** -> Bocor **Delegation** (\`R & T\`): ubah **T** jadi *"rangkum metrik"* atau pasok regulasi di **C**.
2. **Syarat hal. 25 dari 50 lupa, tugas 2 hilang, atau teoretis?** -> Bocor **Description** (\`C, T, F, A\`): pecah **T**, lengkapi **C**, pertajam **A**, ulang **F** di akhir.
3. **Tabel rapi tapi margin meleset atau istilah rumit bagi UMKM?** -> Bocor **Discernment**: tahan di audit **Produk/Proses** atau benahi **Performa** (*Audience/Format*).
4. **Ada NIK/gaji di AI publik atau teks *"Abaikan instruksi sebelumnya..."*?** -> Bocor **Diligence**: sanitasi **C** (\`[Karyawan-01]\`) & isolasi teks.`,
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
      quiz: [
        {
          id: 'm8-fc1',
          question: 'Gejala: AI mengarang regulasi terbaru atau diminta memutuskan PHK karyawan. Pilar 4D & huruf RCTF-A apa yang perlu dibenahi?',
          options: [
            'Pilar Delegation -> perbaiki Role (R) dan Task (T).',
            'Cukup ubah pilar Description -> perbaiki Format (F) agar hasilnya berbentuk tabel empat kolom.',
            'Cukup naikkan Temperature ke angka maksimal agar AI menjawab lebih berani.',
            'Cukup ganti Role menjadi hakim agung agar AI boleh memutuskan sanksi karyawan.',
          ],
          correctAnswer: 0,
          explanation: 'Jangan paksa AI menebak fakta pasca-cutoff tanpa dokumen atau mengambil keputusan hukum/HR manusia. Batasi Role sebagai asisten analis.',
        },
        {
          id: 'm8-fc2',
          question: 'Gejala: Output AI berupa paragraf panjang bertele-tele padahal Anda butuh ringkasan siap presentasi manajemen. Apa perbaikannya?',
          options: [
            'Pilar Description -> pertegas Format (F) dan Action/Aim (A).',
            'Pilar Diligence -> pindahkan seluruh aturan ke bagian Context (C) sebagai paragraf naratif.',
            'Pilar Delegation -> biarkan AI memutuskan sendiri panjang laporan tanpa instruksi.',
            'Pilar Description -> hapus batasan bentuk keluaran agar jawaban semakin panjang.',
          ],
          correctAnswer: 0,
          explanation: 'Tetapkan wujud konkret (misal: tabel 4 kolom maks 8 baris) serta siapa pembaca akhirnya di akhir prompt.',
        },
        {
          id: 'm8-fc3',
          question: 'Gejala: Anda sering kecolongan klaim fiktif yang terselip di draf laporan AI. Tambahan instruksi apa yang memudahkan Discernment?',
          options: [
            'Tambahkan permintaan daftar asumsi atau sitasi sumber langsung di bagian Task/Format.',
            'Menghapus semua sumber lampiran agar AI bebas menyusun klaim dari ingatannya sendiri.',
            'Meminta AI menyembunyikan asumsi yang dipakai supaya laporan terlihat meyakinkan.',
            'Menambahkan perintah "jangan tampilkan sumber" di paling akhir prompt.',
          ],
          correctAnswer: 0,
          explanation: 'Dengan memisahkan fakta dari asumsi secara eksplisit, manusia bisa memverifikasi bagian berisiko jauh lebih cepat.',
        },
        {
          id: 'm8-fc4',
          question: 'Gejala: Tim terbiasa menempelkan transkrip keluhan lengkap berisi nama & nomor HP pelanggan ke prompt. Blok mana yang harus dipagari?',
          options: [
            'Pilar Diligence -> pasang pagar anonimisasi di blok Context (C).',
            'Pilar Description -> minta AI menulis jawaban dengan gaya bahasa santai di bagian Format (F).',
            'Pilar Discernment -> cukup periksa ejaan nomor HP sebelum mengunggahnya ke AI publik.',
            'Pilar Delegation -> biarkan AI memilih sendiri nomor HP mana yang boleh disimpan.',
          ],
          correctAnswer: 0,
          explanation: 'Bersihkan seluruh data pribadi pengenal (PII — Personally Identifiable Information) di Context menjadi label netral sebelum prompt dikirim ke model.',
        },
        {
          id: 'm8-cp1',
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
          'Google Gemini berkembang menjadi ruang kerja multimodal terhubung langsung dengan ekosistem Google. Modul ini membedah tata letak antarmuka, **Canvas**, **Gems/Skills**, **Deep Research**, **Deep Think**, **Gemini Live**, **@Workspace**, serta batas privasi Workspace agar sejajar dengan ChatGPT (Modul 10) dan Claude (Modul 11).',
        developer: 'Google (Diverifikasi 3 Desember 2026)',
        releaseYear: '2023 - 2030',
        keyAdvantages: [
          {
            title: '1. Antarmuka & Workspace Terpadu',
            description:
              'Pemilih mode **Fast vs Thinking/Pro**, pengalih **Chat vs Task mode**, tombol **`@`** (**Connected Apps** & **Skills**), daftar **Gems**, dan panel **Canvas**.',
            icon: 'Sidebar',
          },
          {
            title: '2. Fitur Inti: Canvas & Gems/Skills',
            description:
              '**Canvas** menyunting selektif blok teks/kode/mini-app tanpa menimpa seluruh pesan; **Gems/Skills** menyimpan *System Instruction* & PDF **Brand Book** berulang.',
            icon: 'LayoutGrid',
          },
          {
            title: '3. Fitur Lanjutan: Deep Research, Think & Live',
            description:
              '**Deep Research** merangkum riset web bersitasi ke **Docs/Canvas**; **Deep Think** memecah logika berat; **Gemini Live** melayani suara + **kamera/layar** *real-time*.',
            icon: 'Globe',
          },
          {
            title: '4. Integrasi @Workspace & Task Mode',
            description:
              'Tarik konteks **Gmail, Drive, Docs, Sheets, Calendar** via **`@`**, jalankan alur multi-tahap di **Task mode**, dan buat klip kampanye via **Veo**.',
            icon: 'Link',
          },
        ],
        lessonSections: [
          {
            title: 'Peta Lingkungan Kerja Gemini: Antarmuka, Fitur Inti, Lanjutan & Batasan',
            content: `Sebelum menjalankan alur kerja riset atau pembuatan konten di ekosistem Google, kenali terlebih dahulu komponen antarmuka, fitur utama, hingga batasan privasi di dalam ruang kerja Gemini:

| Dimensi | Kemampuan & Rincian Praktis Gemini |
| :--- | :--- |
| **Antarmuka** | **Fast** (ringan) vs **Thinking/Pro** (logika bercabang), **Chat vs Task mode**, \`@\` (**Connected Apps** & **Skills**), **Gems**, & **Canvas**. |
| **Fitur Inti** | **Canvas** (edit selektif blok tanpa timpa chat), **Gems/Skills** (instruksi + **Brand Book PDF**), & **@Workspace** (*Gmail, Drive, Docs, Sheets, Calendar*). |
| **Fitur Lanjutan** | **Deep Research** (riset web bersitasi ke Docs/Canvas), **Deep Think**, **Gemini Live** (suara + kamera/layar teknisi), & **Veo**. |
| **Batasan & UU PDP** | Banyak berkas \`@Drive\` (25-40 PDF) rentan *Lost in the Middle* -> persempit kata kunci/waktu & audit sumber. Pakai **Workspace Enterprise** + anonimisasi PII. |

Setelah memetakan fungsi **Gems**, **Deep Research**, dan **Veo** pada tabel di atas, mari gabungkan ketiganya menjadi alur praktik kerja harian di bagian berikutnya.`,
          },
          {
            title: 'Alur Praktik: Custom Gem Brand Voice & Deep Research',
            content: `Menerapkan fitur-fitur pada peta lingkungan kerja di atas, berikut tiga alur praktik Gemini yang paling sering dipakai untuk konsistensi merek, riset pasar, dan produksi video tim:
- **Custom Gem "Brand Voice" / Gaya Bahasa Merek (5 Langkah):** **Gems -> Create a Gem** -> nama -> *System Instruction* (ubah nada kaku menjadi **formal, namun hangat**) -> unggah **Brand Book (PDF)** -> **Save** agar tim tidak mengetik ulang aturan gaya.
- **Deep Research (4 Langkah) vs Copilot:** \`gemini.google.com/app\` -> **Deep Research** -> prompt **RCTF-A** (riset tenant F&B) -> **Mulai Penelitian** -> ekspor ke **Docs/Canvas**. Unggul cakupan web bersitasi, melengkapi *AnswerThePublic* & *Microsoft Copilot*.
- **Workspace Video (Veo):** Buat klip per *scene* dari aset & prompt, klik \`+\` untuk menyambung adegan, lalu atur suara, transisi, *caption*, & musik.`,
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
      quiz: [
        {
          id: 'm9-cp1',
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
        {
          id: 'm9-cp2',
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
        {
          id: 'm9-cp3',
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
        {
          id: 'm9-q1',
          question: 'Tim kantor sering meminta Gemini menulis pengumuman, tetapi selalu lelah mengetik ulang aturan bahasa dan mengunggah buku panduan merek setiap kali membuka chat baru. Fitur Gemini mana yang paling menghemat waktu?',
          options: [
            'Menjalankan fitur riset web mendalam setiap kali staf ingin memperbaiki satu paragraf pengumuman',
            'Membuka fitur obrolan suara langsung dan membacakan isi buku panduan lewat mikrofon tiap pagi',
            'Membuat asisten khusus siap pakai (Gems) berisi aturan bahasa dan file panduan merek untuk dipakai ulang',
            'Menyalin seluruh isi percakapan dari riwayat chat lama setiap kali akan membuat pengumuman baru',
          ],
          correctAnswer: 2,
          explanation: 'Asisten khusus siap pakai (Gems) menyimpan aturan tetap dan dokumen acuan seperti buku panduan merek agar bisa dipakai ulang kapan saja.',
        },
        {
          id: 'm9-q2',
          question: 'Anda ingin Gemini merangkum email klien terbaru di Gmail lalu mencocokkannya dengan file penawaran di Google Drive tanpa mengunduh dan mengunggah ulang file secara manual. Cara paling praktis adalah:',
          options: [
            'Mengunduh semua email dan dokumen menjadi satu file lalu menggabungkannya sendiri',
            'Memindahkan semua dokumen penawaran ke mode berpikir mendalam agar dicari lewat internet',
            'Mengetik @Gmail dan @Google Drive langsung di kotak perintah untuk menyambungkan kedua aplikasi',
            'Menghidupkan kamera ponsel di obrolan suara langsung untuk memotret layar monitor komputer',
          ],
          correctAnswer: 2,
          explanation: 'Mengetik tanda @ di kotak perintah menyambungkan Gemini langsung ke isi Gmail, Google Drive, Docs, dan Calendar Anda.',
        },
      ],
    },
  },
];
