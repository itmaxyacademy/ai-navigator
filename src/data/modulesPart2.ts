import { CourseModule } from '../types';

export const MODULES_PART_2: CourseModule[] = [
  {
    id: 10,
    slug: 'gpt-environment',
    title: 'GPT Environment',
    subtitle: 'Projects, Canvas, Deep Research, Custom GPTs, Apps/MCP & Simulator Wajib',
    icon: 'MessageSquare',
    badge: 'Tier 1 • Modul 10',
    estimatedMinutes: 30,
    content: {
      overview: {
        tagline: 'Mengatur workspace ChatGPT dengan memori terisolasi di Projects, penyuntingan Canvas, dan riset mendalam Deep Research',
        description:
          'ChatGPT berkembang dari jendela tanya-jawab tunggal menjadi ruang kerja terstruktur. Mengikuti struktur perbandingan yang sama dengan Modul 9 dan 11, modul ini mengulas antarmuka ChatGPT (sidebar Projects, Custom GPTs, dan panel Canvas), fitur inti (Projects dengan memori terpisah, Canvas untuk edit inline tulisan/kode, serta Custom GPTs), fitur lanjutan (Deep Research multi-sumber, Apps/Connectors berbasis MCP dengan komponen UI interaktif, dan Skills), batasan teknis serta kontrol privasi data, skenario kerja di Indonesia, dan simulasi praktik langsung.',
        developer: 'OpenAI (Diverifikasi 3 Desember 2026)',
        releaseYear: '2022 - 2026',
        keyAdvantages: [
          {
            title: '1. Antarmuka & Sidebar Terstruktur',
            description: 'Sidebar memisahkan Projects dan Custom GPTs, pemilih model/mode, area Canvas di kanan, serta kontrol memori dan Apps terhubung.',
            icon: 'Sidebar',
          },
          {
            title: '2. Fitur Inti: Projects, Canvas & Custom GPTs',
            description: 'Projects mengisolasi memori dan file referensi per klien; Canvas menyunting bagian teks/kode tertentu; Custom GPTs membungkus instruksi dan aksi khusus.',
            icon: 'FolderPlus',
          },
          {
            title: '3. Fitur Lanjutan: Deep Research & MCP Apps',
            description: 'Deep Research menelusuri ratusan sumber web serta basis data ilmiah (seperti arXiv/PubMed); Apps berbasis MCP menghadirkan aksi dan UI interaktif di chat.',
            icon: 'SearchCheck',
          },
          {
            title: '4. Kendali Memori & Privasi',
            description: 'Pengguna dapat memisahkan konteks tiap proyek agar tidak tercampur dan mengatur opt-out pelatihan model maupun paket Team/Enterprise.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: 'Peta Lingkungan Kerja ChatGPT: Antarmuka, Fitur Inti, Lanjutan & Batasan',
            content: `Mengikuti struktur pembanding yang sama dengan Gemini (Modul 9) dan Claude (Modul 11), berikut peta lengkap **GPT / ChatGPT Environment**:

| Dimensi | Kemampuan & Rincian Praktis ChatGPT |
| :--- | :--- |
| **Antarmuka Utama** | Pemilih model cepat/penalaran (*Instant/Thinking*), folder **Projects** dengan instruksi & berkas terisolasi, panel kolaborasi **Canvas**, serta menu **Apps / Custom GPTs**. |
| **Fitur Inti** | **Canvas** (slider panjang teks, ubah tingkat bacaan, komentar/edit per bagian atau blok kode), **Projects** (memisahkan konteks klien A vs klien B), dan **Memory** terkontrol. |
| **Fitur Lanjutan** | **Deep Research** (menelusuri ratusan web & basis data seperti arXiv/PubMed secara terarah), **Codex / Tasks**, serta **Apps berbasis MCP** yang menampilkan antarmuka UI interaktif langsung di chat. |
| **Batasan & Kontrol** | Hindari mencampur proyek berbeda di luar *Projects* agar instruksi tidak saling bocor; atur opt-out pelatihan model (*Data Controls*) atau gunakan akun *Team/Enterprise* untuk dokumen bisnis sensitif (UU PDP). |`,
          },
          {
            title: 'Studi Kasus Praktik: Quick Search & Storyboard Video 3-5 Scene',
            content: `Dalam alur kerja lintas platform, ChatGPT sering dipakai di dua peran strategis:
1. **Fase 1 Riset Cepat (Quick Search) sebelum Thought Partner:** ChatGPT atau Gemini ditugaskan melakukan pencarian tren cepat (misal *"Apa tren kuliner mal yang sedang naik daun?"*) untuk mengumpulkan bahan mentah sebelum dibawa ke tahap evaluasi kelayakan mendalam.
2. **Pembuatan Storyboard Video (3 Langkah):** Masuk ke ChatGPT -> unggah **Brand Book** acuan gaya visual -> masukkan prompt **RCTF-A** untuk menyusun tabel storyboard 3-5 *scene* lengkap dengan narasi bahasa Indonesia, rasio \`9:16\` (Reels/TikTok), dan prompt animasi siap pakai -> tangkap layar tiap referensi visual *scene* untuk diproses di **Google Flow** atau **Workspace Video** agar alur cerita tidak meloncat-loncat.`,
          },
        ],
        bestFor: [
          'Menangani beberapa klien atau mata kuliah berbeda tanpa kebocoran konteks antar-obrolan lewat Projects',
          'Menyunting bagian spesifik artikel atau melakukan debug blok kode secara langsung di Canvas',
          'Menjalankan riset mendalam yang progresnya dapat dipantau dan diarahkan ulang di tengah jalan',
        ],
        uniqueCapabilities: [
          'Memori terisolasi di dalam Projects mencegah instruksi proyek A mencemari proyek B',
          'Canvas menyediakan slider panjang tulisan, pengatur tingkat bacaan, serta komentar inline',
          'Ekosistem Custom GPTs dan Apps berbasis MCP dengan widget interaktif langsung di ruang chat',
        ],
      },
      interactiveReplica: {
        llmName: 'ChatGPT Workspace',
        badgeText: 'Simulator Wajib',
        themeColor: 'from-emerald-500 to-teal-700',
        initialPrompt: 'Buka Project "Peluncuran Produk SaaS" dan siapkan pengumuman rilis di Canvas dalam gaya profesional ringkas.',
        simulatedResponse: 'Gunakan panel Project, tombol Canvas, mode Deep Research, dan Custom GPT di simulator ChatGPT untuk menguji isolasi konteks dan edit selektif.',
        hotspots: [
          {
            id: 'm10-h1',
            x: 18,
            y: 25,
            title: 'Sidebar Projects (Memori Terisolasi)',
            description: 'Kelompokkan chat, file acuan, dan instruksi khusus per proyek agar riwayat klien tidak saling bercampur.',
            iconName: 'FolderPlus',
            tag: 'Fitur Inti',
          },
          {
            id: 'm10-h2',
            x: 52,
            y: 35,
            title: 'Panel Canvas & Edit Inline',
            description: 'Sorot paragraf atau fungsi kode tertentu untuk direvisi panjangnya, nadanya, atau diperbaiki bug-nya.',
            iconName: 'Layout',
            tag: 'Fitur Inti',
          },
          {
            id: 'm10-h3',
            x: 80,
            y: 65,
            title: 'Deep Research & Apps (MCP)',
            description: 'Riset web/akademik mendalam yang bisa diinterupsi arah pencariannya serta integrasi Apps berbasis MCP.',
            iconName: 'SearchCheck',
            tag: 'Fitur Lanjutan',
          },
        ],
        specialControls: {
          type: 'chatgpt-workspace',
          title: 'Simulator ChatGPT Workspace',
          description: 'Uji pembuatan/pemilihan Project dengan instruksi terpisah, panel Canvas untuk revisi bagian tertentu, dan mode Deep Research.',
        },
      },
      promptingGuide: {
        llmName: 'OpenAI ChatGPT',
        summary: 'Pisahkan setiap klien atau topik jangka panjang ke dalam Project sendiri, gunakan Canvas untuk dokumen/kode yang butuh iterasi bagian per bagian, dan cek kontrol privasi memori.',
        bestPractices: [
          'Simpan panduan gaya dan file acuan di level Project supaya tidak perlu mengulanginya di tiap chat baru.',
          'Gunakan Canvas saat menyunting draf rilis, surat resmi, atau skrip aplikasi, lalu ubah satu bagian lewat sorotan inline.',
          'Matikan opsi pelatihan data pada akun pribadi jika mengolah draf kerja non-publik, atau gunakan workspace Team/Enterprise.',
        ],
        tips: [
          {
            title: 'Memisahkan Dua Klien dengan Projects ChatGPT',
            featureName: 'Project Context Isolation',
            badge: 'Alur Kerja',
            promptExample: '[Instruksi Project Klien F&B]: Gunakan bahasa akrab dan contoh promosi outlet fisik di Indonesia.\n[Instruksi Project Klien B2B]: Gunakan bahasa formal korporat untuk pengambil keputusan IT.\nPrompt di dalam Project B2B: "Buka di Canvas: buat pengumuman pembaruan fitur keamanan kuartal ini maksimal 250 kata."',
            explanation: 'Dengan Projects, instruksi dan berkas acuan tiap klien tersimpan terpisah sehingga gaya bahasa tidak tertukar.',
            proTip: 'Jangan membiarkan seluruh riwayat kerja menumpuk di General Chat jika Anda menangani lebih dari dua topik rutin.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Fungsi Projects di ChatGPT',
          question: 'Masalah utama apa yang diselesaikan oleh fitur Projects di ChatGPT?',
          options: [
            'Mengelompokkan chat, file acuan, dan instruksi dengan memori terisolasi agar konteks antarproyek tidak saling tercampur',
            'Mengubah semua chat menjadi video musik otomatis',
            'Menghapus seluruh file PDF di komputer pengguna',
            'Membagikan riwayat chat pribadi ke seluruh pengguna internet',
          ],
          correctAnswer: 0,
          explanation: 'Projects menjaga batas konteks, file, dan instruksi tetap rapi per proyek atau klien.',
        },
        replica: {
          title: 'Cek Simulator: Penyuntingan Canvas',
          question: 'Saat mengedit draf artikel di panel Canvas ChatGPT, mengapa Anda disarankan menyorot bagian tertentu dibanding meminta "tulis ulang semuanya"?',
          options: [
            'Agar bagian lain yang sudah tepat tidak ikut berubah dan revisi lebih terfokus',
            'Karena tombol kirim hanya bekerja jika teks disorot',
            'Agar kuota kata bertambah menjadi 10 juta halaman',
            'Karena Canvas tidak mendukung bahasa Indonesia',
          ],
          correctAnswer: 0,
          explanation: 'Penyuntingan terarah di Canvas menjaga stabilitas bagian lain yang sudah disetujui.',
        },
        prompting: {
          title: 'Cek Praktik: Deep Research & MCP Apps',
          question: 'Perubahan arsitektur integrasi di ChatGPT terbaru mengganti plugin REST lama (2023) menjadi Apps yang dibangun di atas standar:',
          options: [
            'Model Context Protocol (MCP)',
            'Bluetooth audio v1',
            'Printer kabel paralel',
            'HTML frame tahun 1999',
          ],
          correctAnswer: 0,
          explanation: 'Apps / Connectors di ChatGPT modern mengandalkan Model Context Protocol (MCP) dan dapat menampilkan widget UI interaktif di chat.',
        },
      },
      quiz: [
        {
          id: 'm10-q1',
          question: 'Fitur ChatGPT mana yang paling tepat untuk memisahkan file panduan merek Klien A dan Klien B agar memori obrolannya tidak tercampur?',
          options: [
            'Projects dengan memori terisolasi dan berkas proyek masing-masing',
            'Menulis semua chat di satu obrolan tanpa judul',
            'Mengganti nama browser',
            'Mengirim pesan suara saja',
          ],
          correctAnswer: 0,
          explanation: 'Projects menyediakan ruang kerja terpisah lengkap dengan file permanen, instruksi proyek, dan memori terpartisi.',
        },
        {
          id: 'm10-q2',
          question: 'Keunggulan fitur Deep Research di ChatGPT dibanding pencarian web biasa adalah:',
          options: [
            'Menjalankan penelusuran multi-langkah lintas ratusan sumber dan basis data riset, sekaligus memberi opsi interupsi arah riset',
            'Hanya menampilkan 1 tautan iklan teratas',
            'Menghapus semua sumber rujukan dari laporan',
            'Berjalan tanpa membutuhkan jaringan internet',
          ],
          correctAnswer: 0,
          explanation: 'Deep Research bekerja layaknya analis riset yang membaca banyak sumber dan menyusun laporan terstruktur.',
        },
        {
          id: 'm10-q3',
          question: 'Apa kegunaan tombol kontrol panjang tulisan, tingkat bacaan, dan debugging blok kode di panel Canvas ChatGPT?',
          options: [
            'Melakukan penyesuaian terarah langsung di sisi kanan dokumen atau kode tanpa membuang percakapan sebelumnya',
            'Mengubah sistem operasi laptop menjadi Linux',
            'Mempercepat pengisian daya baterai',
            'Mengenkripsi file ZIP dengan kata sandi acak',
          ],
          correctAnswer: 0,
          explanation: 'Canvas dirancang sebagai editor kolaboratif berdampingan untuk iterasi cepat dokumen dan kode.',
        },
        {
          id: 'm10-q4',
          question: 'Apa perbedaan utama Custom GPTs dengan chat ChatGPT standar?',
          options: [
            'Custom GPTs menggabungkan instruksi tetap, berkas pengetahuan, dan aksi API/MCP menjadi asisten khusus yang bisa dipakai ulang atau dibagikan',
            'Custom GPTs hanya bisa dibuka pada hari Minggu',
            'Custom GPTs tidak mendukung instruksi sistem sama sekali',
            'Custom GPTs hanya menghasilkan file gambar JPEG',
          ],
          correctAnswer: 0,
          explanation: 'Custom GPTs mempaketkan peran, pengetahuan, dan konektor aksi menjadi asisten terfokus.',
        },
        {
          id: 'm10-q5',
          question: 'Langkah kehati-hatian (Diligence) apa yang perlu diperiksa sebelum memproses dokumen kerja internal di ChatGPT?',
          options: [
            'Memeriksa pengaturan privasi (opt-out pelatihan model / penggunaan paket Team-Enterprise) dan menyaring data pribadi sensitif',
            'Memastikan ukuran font minimal 40px',
            'Mengunggah password admin perusahaan agar AI bisa login sendiri',
            'Membagikan tautan publik obrolan ke media sosial',
          ],
          correctAnswer: 0,
          explanation: 'Memahami aturan pelatihan data dan membatasi data sensitif menjaga kepatuhan terhadap privasi perusahaan dan UU PDP.',
        },
      ],
    },
  },
  {
    id: 11,
    slug: 'claude-environment',
    title: 'Claude Environment',
    subtitle: 'Projects, Artifacts, Styles, Extended Thinking, MCP, Agent Skills & Simulator Wajib',
    icon: 'Feather',
    badge: 'Tier 2 • Modul 11',
    estimatedMinutes: 30,
    content: {
      overview: {
        tagline: 'Mengoptimalkan ketelitian analisis Claude lewat Projects, pratinjau langsung Artifacts, Extended Thinking, dan Agent Skills',
        description:
          'Anthropic Claude dikenal kuat pada penulisan terstruktur, analisis dokumen panjang, dan rekayasa perangkat lunak. Dengan struktur yang seragam dengan Modul 9 dan 10, Anda akan mempelajari tata letak workspace Claude (Projects, Styles, dan panel Artifacts), fitur inti (Projects untuk menyimpan panduan gaya/kode dan Artifacts untuk merender dokumen, diagram, atau UI interaktif langsung di sisi kanan), fitur lanjutan (Extended Thinking, Research, Connectors berbasis MCP dengan Elicitation, Agent Skills, serta Claude Code), batasan kuota konteks, skenario kerja di Indonesia, dan simulasi praktik.',
        developer: 'Anthropic (Diverifikasi 3 Desember 2026)',
        releaseYear: '2023 - 2026',
        keyAdvantages: [
          {
            title: '1. Antarmuka Bersih & Panel Artifacts',
            description: 'Memisahkan arus diskusi di kiri dengan hasil karya mandiri (>15 baris) di jendela Artifacts sebelah kanan yang dapat dipratinjau dan diekspor.',
            icon: 'Sidebar',
          },
          {
            title: '2. Fitur Inti: Projects, Artifacts & Styles',
            description: 'Projects menampung file referensi dan panduan gaya tetap; Styles mengatur nada penulisan; Artifacts merender kode, dasbor, slide, dan kalkulator.',
            icon: 'Code2',
          },
          {
            title: '3. Fitur Lanjutan: Thinking, MCP & Claude Code',
            description: 'Extended Thinking dan Research untuk analisis berat; Connectors MCP dengan background tasks & Elicitation; Agent Skills (SKILL.md) dan Claude Code untuk repo Git.',
            icon: 'Terminal',
          },
          {
            title: '4. Efisiensi Konteks & Pengendalian Biaya',
            description: 'Memahami cara berkas Project besar menghabiskan kuota konteks lebih cepat dan bagaimana pemuatan progresif (progressive loading) pada Skills menghemat token.',
            icon: 'SlidersHorizontal',
          },
        ],
        lessonSections: [
          {
            title: 'Peta Lingkungan Kerja Claude: Antarmuka, Fitur Inti, Lanjutan & Batasan',
            content: `Melengkapi perbandingan Gemini (Modul 9) dan ChatGPT (Modul 10), berikut peta lengkap **Claude Environment**:

| Dimensi | Kemampuan & Rincian Praktis Claude |
| :--- | :--- |
| **Antarmuka Utama** | Chat dengan pemilih *Extended Thinking* & *Research*, panel samping **Artifacts** yang merender HTML/React/SVG interaktif secara langsung, serta ruang konteks **Projects** & **Skills**. |
| **Fitur Inti** | **Projects** (menyimpan pedoman gaya, dokumen acuan, dan riwayat tetap per topik), **Artifacts** (prototipe UI mini, bagan, dokumen terstruktur siap ekspor), dan **Prompt Caching**. |
| **Fitur Lanjutan** | **Connectors (MCP)** dengan tugas latar belakang & **Elicitation** (jeda persetujuan manusia), **Agent Skills (\`SKILL.md\`)**, serta **Claude Code** untuk bekerja langsung di repositori kode & Git. |
| **Batasan & Kontrol** | File Project berukuran sangat besar mengisi *context window* sejak awal sehingga mempercepat batas sesi (*Lost in the Middle* -> pakai *Progressive Loading* via Skills dan pisahkan arsip besar ke NotebookLM bila hanya untuk QA). |`,
          },
          {
            title: 'Studi Kasus Praktik: Claude Thought Partner & Automatisasi HR Skill',
            content: `Praktik tim modern menyoroti dua kekuatan utama Claude di dunia kerja non-teknis maupun operasional:
1. **Fase 2 Kemitraan Berpikir (*Thought Partner*):** Setelah riset permukaan didapat, Claude dipakai mendalami opsi spesifik vendor, mempertajam kriteria seleksi kelayakan, dan mengantisipasi risiko finansial hingga rekomendasi siap dipertahankan di hadapan direksi.
2. **Praktik Claude Skill untuk Agile HR & Admin (3 Langkah):** Login \`claude.ai\` -> masukkan prompt **RCTF-A** untuk **Skill Claude** (screening CV / rekap cuti karyawan sesuai template standar) dan unggah file data yang digabung rapi (sudah bebas PII sensitif jika di akun umum) -> buka menu **Manage Skill** untuk mengevaluasi dan menyimpan alur kerja berulang agar siap dipakai pada periode berikutnya.`,
          },
        ],
        bestFor: [
          'Membuat prototipe dasbor, kalkulator, atau diagram alur yang langsung bisa dicoba di panel Artifacts',
          'Menulis laporan analitis atau kode perangkat lunak dengan konsistensi gaya tinggi melalui Claude Projects',
          'Menjalankan alur agen berkonfirmasi aman (Elicitation) melalui MCP dan Claude Code',
        ],
        uniqueCapabilities: [
          'Artifacts langsung merender aplikasi web mini atau grafik interaktif di sisi kanan tanpa setup editor lokal',
          'Pencetus standar terbuka Model Context Protocol (MCP) dan Agent Skills (SKILL.md)',
          'Mekanisme Elicitation pada MCP yang menjeda eksekusi untuk meminta izin pengguna sebelum aksi berisiko',
        ],
      },
      interactiveReplica: {
        llmName: 'Claude Workspace & Artifacts',
        badgeText: 'Simulator Wajib',
        themeColor: 'from-orange-500 to-amber-700',
        initialPrompt: 'Gunakan Project "Standar Analis Bisnis" untuk membuat Artifact kalkulator ROI proyek UMKM yang bisa dicoba langsung di panel kanan.',
        simulatedResponse: 'Atur berkas Project, pilih Style penulisan, lalu jalankan prompt untuk melihat panel Artifacts merender pratinjau langsung dan kode sumbernya.',
        hotspots: [
          {
            id: 'm11-h1',
            x: 18,
            y: 25,
            title: 'Claude Projects & Knowledge',
            description: 'Unggah panduan merek atau dokumen acuan ke Project agar setiap chat di dalamnya langsung patuh pada standar tim.',
            iconName: 'BookOpen',
            tag: 'Fitur Inti',
          },
          {
            id: 'm11-h2',
            x: 55,
            y: 35,
            title: 'Panel Artifacts (Preview & Code)',
            description: 'Keluaran panjang (>15 baris) otomatis dibuka di panel kanan dengan mode pratinjau langsung, versi revisi, dan tombol ekspor.',
            iconName: 'Code2',
            tag: 'Fitur Inti',
          },
          {
            id: 'm11-h3',
            x: 82,
            y: 65,
            title: 'MCP, Agent Skills & Claude Code',
            description: 'Pemuatan progresif SKILL.md mencegah konteks penuh, sementara Claude Code mengelola pencarian kode, tes, dan Git.',
            iconName: 'Terminal',
            tag: 'Fitur Lanjutan',
          },
        ],
        specialControls: {
          type: 'claude-workspace',
          title: 'Simulator Claude Workspace & Artifacts',
          description: 'Kelola konteks Project, pilih Style, picu panel Artifacts (Preview/Code), dan pantau indikator pemakaian jendela konteks.',
        },
      },
      promptingGuide: {
        llmName: 'Anthropic Claude',
        summary: 'Pisahkan data referensi dan instruksi ke struktur jelas (atau tag XML sederhana), simpan dokumen tetap di Projects, dan minta hasil mandiri dirender sebagai Artifact.',
        bestPractices: [
          'Jangan menumpuk file yang tidak perlu di dalam satu Project karena berkas Project ikut terhitung dalam setiap giliran pesan.',
          'Gunakan mode Artifacts untuk tabel kalkulator, diagram Mermaid, atau halaman laporan agar mudah direvisi per versi.',
          'Bila memakai alat/konektor eksternal, manfaatkan jeda konfirmasi (Elicitation) sebelum mengirim email atau mengubah data produksi.',
        ],
        tips: [
          {
            title: 'Membuat Dasbor Ringkasan Penjualan Interaktif di Artifacts',
            featureName: 'Projects + Artifacts',
            badge: 'Analitik',
            promptExample: 'Berdasarkan panduan warna dan metrik di Project ini, buatkan Artifact kalkulator simulasi margin keuntungan toko retail (input: harga beli, harga jual, biaya admin marketplace, biaya iklan) dengan peringatan otomatis jika margin bersih di bawah 10%.',
            explanation: 'Claude langsung membangun komponen antarmuka interaktif di panel kanan sehingga tim bisnis bisa menguji angka tanpa membuka Excel.',
            proTip: 'Setelah Artifact pertama muncul, minta revisi spesifik satu fitur per giliran agar kode pratinjau tetap stabil.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Peran Artifacts di Claude',
          question: 'Kapan Claude secara otomatis membuka panel Artifacts di sisi kanan layar?',
          options: [
            'Saat menghasilkan konten mandiri yang substansial (>15 baris) seperti kode, dokumen, diagram, atau komponen UI interaktif',
            'Saat pengguna hanya menyapa "Halo selamat pagi"',
            'Saat koneksi internet terputus',
            'Hanya saat pengguna menghapus riwayat chat',
          ],
          correctAnswer: 0,
          explanation: 'Artifacts memisahkan hasil kerja utama yang panjang atau interaktif agar tidak tenggelam di dalam arus chat.',
        },
        replica: {
          title: 'Cek Simulator: Pemakaian Konteks Project',
          question: 'Mengapa Anda perlu menjaga ukuran berkas di Claude Project tetap relevan dan ringkas?',
          options: [
            'Karena berkas Project dimuat sebagai konteks percakapan, sehingga berkas berlebihan mempercepat habisnya batas pesan dan menurunkan fokus model',
            'Karena Project hanya menerima file berformat audio WAV',
            'Karena Project otomatis menghapus file setelah 5 menit',
            'Karena berkas Project mengubah bahasa output ke bahasa Latin',
          ],
          correctAnswer: 0,
          explanation: 'Pengelolaan berkas Project yang ramping menghemat kuota token dan menjaga kualitas jawaban tetap tajam.',
        },
        prompting: {
          title: 'Cek Praktik: Perbandingan 3 Ekosistem (Modul 9-11)',
          question: 'Jika tim Anda ingin membandingkan Gemini, ChatGPT, dan Claude untuk pembuatan komponen UI mini yang langsung bisa diuji klik di dalam chat, fitur manakah yang sejajar fungsinya?',
          options: [
            'Gemini Canvas, ChatGPT Canvas, dan Claude Artifacts',
            'Gemini Live, ChatGPT Logout, dan Claude Styles',
            'Google Drive, Chrome Bookmarks, dan Notepad',
            'Deep Think, Tokenisasi, dan UU PDP',
          ],
          correctAnswer: 0,
          explanation: 'Ketiga platform menyediakan ruang kerja berdampingan (Canvas pada Gemini & ChatGPT, Artifacts pada Claude) untuk mengedit dan mempratinjau hasil.',
        },
      },
      quiz: [
        {
          id: 'm11-q1',
          question: 'Apa keunggulan utama panel Artifacts di Claude dibanding kotak jawaban chat biasa?',
          options: [
            'Menampilkan dokumen, diagram, atau komponen UI interaktif secara terpisah dengan pratinjau langsung dan revisi versi yang mudah diekspor',
            'Otomatis mengunggah kode ke server produksi tanpa izin',
            'Hanya menampilkan teks tanpa format',
            'Membatasi panjang output maksimal 10 kata',
          ],
          correctAnswer: 0,
          explanation: 'Artifacts berfungsi sebagai jendela kerja terpisah untuk meninjau, menguji pratinjau, dan mengekspor karya.',
        },
        {
          id: 'm11-q2',
          question: 'Apa fungsi fitur "Elicitation" pada pembaruan Model Context Protocol (MCP) di Claude?',
          options: [
            'Menjeda proses dan meminta konfirmasi pengguna sebelum server MCP menjalankan aksi yang berisiko atau mengubah data penting',
            'Menghapus seluruh file di folder lokal tanpa bertanya',
            'Mengubah suara chat menjadi musik jazz',
            'Menonaktifkan autentikasi pengguna',
          ],
          correctAnswer: 0,
          explanation: 'Elicitation memberi kendali human-in-the-loop saat konektor eksternal hendak melakukan tindakan kritis.',
        },
        {
          id: 'm11-q3',
          question: 'Mengapa Agent Skills di Claude menggunakan pemuatan progresif (progressive loading)?',
          options: [
            'Agar Claude hanya memuat instruksi playbook Skill saat relevan dengan tugas, sehingga jendela konteks tidak penuh oleh skema yang tidak terpakai',
            'Agar layar berkedip perlahan saat memuat halaman',
            'Supaya seluruh file di hard disk diunggah bersamaan ke setiap chat',
            'Untuk memaksa pengguna mengetik ulang SOP setiap hari',
          ],
          correctAnswer: 0,
          explanation: 'Progressive loading menjaga efisiensi context window meski puluhan Skills tersedia.',
        },
        {
          id: 'm11-q4',
          question: 'Alat Anthropic manakah yang berfokus pada alur kerja pengembangan perangkat lunak seperti menelusuri basis kode, menjalankan tes, dan mengelola Git?',
          options: [
            'Claude Code',
            'NotebookLM Audio Overview',
            'Google Flow',
            'Duck.ai',
          ],
          correctAnswer: 0,
          explanation: 'Claude Code adalah agen pengkodean Anthropic untuk bekerja langsung pada repositori kode, pengujian, dan Git.',
        },
        {
          id: 'm11-q5',
          question: 'Dari perbandingan Modul 9-11, kesamaan pola workspace antara Gemini, ChatGPT, dan Claude yang memudahkan pengguna berpindah platform adalah:',
          options: [
            'Ketiganya memiliki ruang konteks tersimpan (Skills/Projects), editor berdampingan (Canvas/Artifacts), riset web mendalam, dan dukungan konektor MCP',
            'Ketiganya dimiliki oleh satu perusahaan yang sama',
            'Ketiganya tidak mendukung unggah file PDF',
            'Ketiganya hanya bisa diakses lewat terminal Linux',
          ],
          correctAnswer: 0,
          explanation: 'Memahami pola arsitektur bersama membuat Anda mudah beradaptasi walau antarmuka vendor diperbarui.',
        },
      ],
    },
  },
  {
    id: 12,
    slug: 'notebooklm-grounded-ai',
    title: 'NotebookLM & Grounded AI',
    subtitle: 'Riset Terikat Sumber, Sitasi Langsung, Audio/Video Overview, dan Mind Maps',
    icon: 'BookOpen',
    badge: 'Tier 2 • Modul 12',
    estimatedMinutes: 25,
    content: {
      overview: {
        tagline: 'Mengunci jawaban AI hanya pada dokumen sumber tepercaya melalui NotebookLM beserta panel Studio multimodalnya (hingga 50 sumber per notebook)',
        description:
          'Chatbot umum sering mencampur isi dokumen Anda dengan memori bawaan internet sehingga muncul fakta yang sulit dilacak asalnya. Grounded AI menyelesaikan masalah itu dengan membatasi jawaban pada sumber yang Anda pilih secara eksplisit. Modul ini mengupas Google NotebookLM: manajemen hingga maksimal 50 sumber berkualitas per notebook, tanya-jawab dengan nomor sitasi klik-ke-paragraf, alur konstruksi laporan operasional lintas divisi menuju deck visual di Gamma (studi kasus operasional), serta panel Studio generasi terbaru yang mendukung Audio Overviews (>50 bahasa + Interactive Mode), Video Overviews, Mind Maps interaktif, dan pembuatan banyak artefak belajar sekaligus.',
        developer: 'Google NotebookLM (Diverifikasi 3 Desember 2026)',
        releaseYear: '2023 - 2026',
        keyAdvantages: [
          {
            title: 'Grounded QA & Sitasi Klik-ke-Sumber',
            description: 'Setiap klaim jawaban disertai angka sitasi yang langsung menyorot kutipan asli di dalam PDF, Docs, atau tautan sumber Anda.',
            icon: 'SearchCheck',
          },
          {
            title: 'Audio Overviews (>50 Bahasa & Interaktif)',
            description: 'Mengubah kumpulan dokumen menjadi diskusi audio dua pembawa acara dalam >50 bahasa, termasuk Interactive Mode untuk bertanya langsung.',
            icon: 'Mic',
          },
          {
            title: 'Video Overviews & Mind Maps',
            description: 'Video Overviews merangkum dokumen menjadi slide bernarasi visual; Mind Maps memetakan hubungan konsep yang tertaut ke sitasi.',
            icon: 'Video',
          },
          {
            title: 'Studio Panel Multi-Output',
            description: 'Menghasilkan dan menyimpan banyak artefak sekaligus (laporan, tabel data, flashcards, kuis, dek slide) secara paralel di satu notebook.',
            icon: 'LayoutGrid',
          },
        ],
        lessonSections: [
          {
            title: 'Arsitektur Grounded AI: Manajemen 50 Sumber, Sitasi & Panel Studio',
            content: `Berbeda dari chatbot bebas yang mencampur ingatan pelatihan internet dengan dokumen Anda, **NotebookLM** mengunci jawaban hanya pada sumber yang dicentang (maksimal **50 sources** per notebook pada tier standar):
- **Sitasi Klik-ke-Sumber:** Setiap poin jawaban dilengkapi angka sitasi; klik angka tersebut untuk langsung memeriksa paragraf asli di PDF/Docs (penerapan langsung **Discernment** untuk mencegah salah tafsir gabungan dua kalimat berbeda).
- **Kejujuran Ketidakpastian:** Jika jawaban tidak tersedia di sumber terpilih, NotebookLM memberi tahu celah tersebut alih-alih mengarang.
- **Studio Panel Multimodal:** Dari satu notebook yang sama, hasilkan **Audio Overviews** (diskusi dua suara dalam >50 bahasa + *Interactive Mode* untuk menyela & bertanya), **Video Overviews**, **Mind Maps** interaktif, serta kuis, *flashcards*, dan tabel terstruktur.`,
          },
          {
            title: 'Pipeline Praktik: Konstruksi Data NotebookLM -> Penyelesaian Visual Gamma',
            content: `Dalam praktik operasional, **20-50% waktu tim** sering habis untuk rekapitulasi manual lintas divisi (misal menggabungkan 4 notulen mingguan tim Keamanan, Cleaning, dan Teknisi). Mengatasinya cukup dua tahap:
1. **Tahap 1 - Konstruksi Data di NotebookLM (Maksimal 50 Sources):** Unggah seluruh notulen rapat, data *occupancy rate*, *foot traffic*, dan dokumen SOP terkait. Gunakan fitur **Report** dan **Data Table** dengan prompt **RCTF-A** untuk mengekstrak ringkasan eksekutif yang terikat pada sumber (*minim halusinasi*).
2. **Tahap 2 - Penyelesaian Visual di Gamma:** Ekspor/bawa ringkasan terverifikasi dari NotebookLM ke **Gamma** (*Create New AI -> Import file or URL -> Pilih Presentasi -> sesuaikan tema 6 slide*). Laporan eksekutif bulanan siap tersaji dalam hitungan menit.
3. **Co-Writer Kebijakan (5 Langkah Setup Persona):** NotebookLM juga dipakai sebagai sumber kebenaran kebijakan resmi (misal aturan kerja fleksibel) untuk menghasilkan draf pengumuman + 3 FAQ karyawan sebelum dipoles nadanya di *Custom Gem*.`,
          },
        ],
        bestFor: [
          'Mempelajari dokumen regulasi panjang (UU PDP, kontrak, jurnal) tanpa halusinasi fakta luar',
          'Membuat materi ajar, rangkuman audio perjalanan, atau peta konsep (Mind Map) dari modul kuliah/SOP',
          'Menyiapkan basis pengetahuan tim yang tiap klaimnya dapat diaudit sampai ke halaman asli',
        ],
        uniqueCapabilities: [
          'Menolak atau menandai pertanyaan yang jawabannya tidak tersedia di sumber tercentang',
          'Interactive Mode memungkinkan pengguna menyela Audio Overview untuk meminta klarifikasi',
          'Bisa mendengarkan Audio Overview sambil menelusuri cabang Mind Map secara bersamaan',
        ],
      },
      interactiveReplica: {
        llmName: 'NotebookLM Grounded Studio',
        badgeText: 'Simulator Interaktif',
        themeColor: 'from-teal-500 to-emerald-700',
        initialPrompt: 'Berdasarkan sumber UU PDP dan SOP Cuti yang tercentang, jelaskan batas waktu pelaporan insiden data pribadi beserta sitasinya.',
        simulatedResponse: 'Centang dokumen sumber di panel kiri NotebookLM Studio, ajukan pertanyaan terikat sumber (atau pertanyaan jebakan di luar sumber), lalu uji Audio Overview dan Mind Map.',
        hotspots: [
          {
            id: 'm12-h1',
            x: 15,
            y: 30,
            title: 'Panel Sumber Tercentang',
            description: 'Centang atau hapus centang sumber untuk mengendalikan dokumen mana saja yang boleh dipakai model menjawab.',
            iconName: 'BookOpen',
            tag: 'Grounding',
          },
          {
            id: 'm12-h2',
            x: 50,
            y: 45,
            title: 'Sitasi Klik-ke-Paragraf',
            description: 'Klik nomor sitasi [1], [2] untuk memeriksa kalimat asli di sumber sebelum Anda mempercayai ringkasan.',
            iconName: 'SearchCheck',
            tag: 'Discernment',
          },
          {
            id: 'm12-h3',
            x: 84,
            y: 45,
            title: 'Panel Studio (Audio, Video, Mind Map)',
            description: 'Buat Audio Overview, Video Overview bernarasi, Mind Map interaktif, dan kartu belajar dari sumber yang sama.',
            iconName: 'Mic',
            tag: 'Studio',
          },
        ],
        specialControls: {
          type: 'notebooklm-studio',
          title: 'Simulator NotebookLM Grounded Studio',
          description: 'Pilih sumber dokumen, uji tanya-jawab dengan sitasi langsung serta deteksi pertanyaan di luar sumber, lalu coba Audio Overview & Mind Map.',
        },
      },
      promptingGuide: {
        llmName: 'Google NotebookLM',
        summary: 'Kualitas jawaban Grounded AI sangat bergantung pada kebersihan sumber yang Anda pilih. Selalu klik nomor sitasi untuk memastikan konteks kutipan tidak disalahartikan.',
        bestPractices: [
          'Kurasikan sumber berkualitas per topik notebook; jangan memasukkan dokumen kadaluarsa bersama SOP terbaru tanpa penandaan versi.',
          'Centang hanya 1-2 sumber saat ingin membandingkan atau mengaudit dokumen spesifik.',
          'Gunakan instruksi fokus saat membuat Audio Overview agar pembahasan mengarah ke sudut pandang yang Anda butuhkan (mis. fokus untuk pemula atau fokus studi kasus).',
        ],
        tips: [
          {
            title: 'Mengaudit Perbedaan Dua Versi Kebijakan Kantor',
            featureName: 'Grounded Comparison',
            badge: 'Riset SOP',
            promptExample: 'Hanya berdasarkan Sumber 1 (SOP 2024) dan Sumber 2 (SOP 2026) yang dicentang, buat tabel perbandingan pasal yang berubah terkait jam kerja hybrid dan cuti tahunan. Cantumkan sitasi dari kedua dokumen pada tiap baris.',
            explanation: 'Dengan membatasi centang pada dua dokumen saja, NotebookLM langsung memetakan selisih aturan beserta nomor kutipan verifikasinya.',
            proTip: 'Klik setiap sitasi pada baris yang krusial sebelum mengumumkan perubahan SOP ke seluruh karyawan.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Grounded AI vs Chatbot Umum',
          question: 'Mengapa NotebookLM cocok untuk mempelajari dokumen regulasi atau SOP perusahaan dibanding chatbot umum tanpa sumber?',
          options: [
            'Karena jawabannya terikat ketat pada sumber yang Anda unggah dan menyertakan sitasi langsung ke bagian dokumen asli',
            'Karena NotebookLM mengabaikan seluruh dokumen yang diunggah pengguna',
            'Karena NotebookLM selalu menebak jawaban dari media sosial',
            'Karena NotebookLM hanya menerima input gambar tanpa teks',
          ],
          correctAnswer: 0,
          explanation: 'Grounding pada sumber terverifikasi beserta tautan sitasi menekan risiko halusinasi dan mempercepat audit Discernment.',
        },
        replica: {
          title: 'Cek Simulator: Fitur Studio Terbaru',
          question: 'Pada panel Studio NotebookLM, fitur apa yang memungkinkan Anda memvisualisasikan struktur konsep dokumen menjadi cabang node yang tertaut langsung ke sitasi?',
          options: [
            'Mind Maps',
            'Terminal Git',
            'Firewall Jaringan',
            'Kompilator C++',
          ],
          correctAnswer: 0,
          explanation: 'Mind Maps di panel Studio memecah dokumen kompleks secara visual dan tiap node-nya terhubung ke sumber.',
        },
        prompting: {
          title: 'Cek Praktik: Menjaga Kebersihan Sumber',
          question: 'Apa akibatnya jika Anda mencampurkan draf SOP tahun 2021 yang sudah usang dengan SOP resmi 2026 dalam satu notebook tanpa mencentang pemilahan?',
          options: [
            'Ringkasan atau jawaban bisa menarik aturan lama dari dokumen usang sehingga membingungkan pengguna',
            'Laptop otomatis memperbarui sistem operasi',
            'Audio Overview berubah menjadi hening total',
            'Dokumen lama terhapus otomatis oleh sistem',
          ],
          correctAnswer: 0,
          explanation: 'Grounded AI hanya sebaik kualitas dan keterbaruan sumber yang Anda centang.',
        },
      },
      quiz: [
        {
          id: 'm12-q1',
          question: 'Apa prinsip kerja utama dari "Grounded AI" pada NotebookLM?',
          options: [
            'Membatasi penalaran dan jawaban AI pada kumpulan sumber terkurasi milik pengguna disertai sitasi yang dapat diverifikasi',
            'Menjawab seluruh pertanyaan hanya dengan ingatan pelatihan lama tanpa melihat dokumen',
            'Membuat cerita fiksi bebas dari satu kata kunci',
            'Menyimpan kata sandi akun bank pengguna',
          ],
          correctAnswer: 0,
          explanation: 'Grounded AI membumikan jawaban model ke dokumen sumber yang dipilih pengguna.',
        },
        {
          id: 'm12-q2',
          question: 'Apa kemampuan "Interactive Mode" pada fitur Audio Overviews di NotebookLM?',
          options: [
            'Pengguna dapat bergabung dan bertanya langsung kepada host audio AI di tengah diskusi untuk mengarahkan atau mengklarifikasi materi',
            'Audio hanya bisa diputar satu kali lalu hilang selamanya',
            'Menghapus seluruh teks dari dokumen PDF',
            'Mengganti bahasa Indonesia menjadi kode biner',
          ],
          correctAnswer: 0,
          explanation: 'Interactive Mode mengubah ringkasan audio pasif menjadi sesi tanya-jawab interaktif dengan host AI.',
        },
        {
          id: 'm12-q3',
          question: 'Fitur baru di panel Studio NotebookLM yang mengubah dokumen atau catatan menjadi slide visual bernarasi dengan pilihan gaya tampilan disebut:',
          options: [
            'Video Overviews',
            'OpenRouter Billing',
            'Regex Debugger',
            'Docker Compose',
          ],
          correctAnswer: 0,
          explanation: 'Video Overviews merangkum sumber notebook menjadi presentasi visual bernarasi dengan berbagai pilihan gaya.',
        },
        {
          id: 'm12-q4',
          question: 'Saat menguji pertanyaan yang jawabannya sengaja tidak ada di dalam sumber tercentang, respons Grounded AI yang baik seharusnya:',
          options: [
            'Menyatakan dengan jujur bahwa informasi tersebut tidak ditemukan di dalam sumber yang dipilih',
            'Mengarang angka perkiraan agar terdengar pintar',
            'Mengambil rumor dari forum anonim tanpa memberi tahu pengguna',
            'Mengulang pertanyaan pengguna saja',
          ],
          correctAnswer: 0,
          explanation: 'Mengakui ketiadaan data di sumber adalah tanda kepatuhan grounding yang sehat.',
        },
        {
          id: 'm12-q5',
          question: 'Mengapa verifikasi nomor sitasi tetap diperlukan walaupun NotebookLM menggunakan Grounded AI?',
          options: [
            'Untuk memastikan model tidak salah menafsirkan konteks kutipan atau menggabungkan dua kalimat dari bagian yang berbeda makna',
            'Karena klik sitasi akan menambah kuota internet gratis',
            'Karena setiap nomor sitasi adalah tombol unduh aplikasi',
            'Karena sitasi hanya muncul sebagai hiasan halaman',
          ],
          correctAnswer: 0,
          explanation: 'Sitasi adalah alat bantu Discernment agar manusia tetap memverifikasi konteks asli pada dokumen sumber.',
        },
      ],
    },
  },
  {
    id: 13,
    slug: 'google-ai-studio-prd',
    title: 'Google AI Studio, PRD, dan Turunannya',
    subtitle: 'System Instructions, Structured Outputs, PRD, Build Mode & Jalur Produksi',
    icon: 'Code',
    badge: 'Tier 2 • Modul 13',
    estimatedMinutes: 35,
    content: {
      overview: {
        tagline: 'Berpindah dari pengguna chatbot ke perancang aplikasi lewat Google AI Studio, penyusunan PRD, Structured Outputs, dan Build Mode',
        description:
          'Google AI Studio adalah workbench pengembang berbasis browser untuk menguji parameter model Gemini, menyusun System Instructions, mengaktifkan Google Search Grounding dan URL Context, hingga memaksa format keluaran JSON yang ketat (Structured Outputs). Modul ini berfokus pada alur kerja nyata membangun produk: menyusun Product Requirements Document (PRD) yang tajam lalu menurunkannya menjadi User Flow, skema data JSON, dan prototipe aplikasi web (React/Node.js) atau Android lewat Build Mode beserta integrasi Firebase dan Cloud Run.',
        developer: 'Google AI Studio (Diverifikasi 3 Desember 2026)',
        releaseYear: '2024 - 2026',
        keyAdvantages: [
          {
            title: 'Workbench & System Instructions',
            description: 'Kendali penuh atas instruksi sistem, temperature, jendela konteks hingga 1M+ token, Google Search Grounding, dan URL Context.',
            icon: 'Sliders',
          },
          {
            title: 'Structured Outputs (JSON Schema)',
            description: 'Memaksa model mengeluarkan payload JSON sesuai kontrak skema (Pydantic/Zod) agar aplikasi hilir tidak rusak saat parsing data.',
            icon: 'FileCode',
          },
          {
            title: 'Penyusunan PRD & Artefak Turunannya',
            description: 'Mengubah ide bisnis menjadi dokumen PRD lengkap, lalu menurunkannya menjadi User Flow, skema tabel/JSON, dan daftar skenario uji.',
            icon: 'FileText',
          },
          {
            title: 'Build Mode & Jalur Firebase / Cloud Run',
            description: 'Mengubah PRD bahasa alami menjadi aplikasi web React + Node.js atau Android dengan pratinjau langsung, dukungan Firebase, dan ekspor GitHub/Cloud Run.',
            icon: 'Code2',
          },
        ],
        lessonSections: [
          {
            title: 'Dari Ide Bisnis ke PRD, Skema JSON (Structured Outputs) & Build Mode',
            content: `Di **Google AI Studio**, membangun fitur AI yang andal dimulai dari dokumen spesifikasi yang jernih, bukan langsung mengetik kode acak:
1. **Menyusun PRD Tajam:** Tetapkan masalah pengguna, batasan fitur (masuk ruang lingkup vs di luar ruang lingkup), metrik keberhasilan, dan pengecualian (*edge cases*).
2. **Menurunkan Artefak PRD:** Ubah PRD menjadi **User Flow** langkah demi langkah, **Structured Outputs (JSON Schema / Zod)** agar format data API konsisten tanpa merusak UI hilir, serta daftar skenario uji.
3. **Prototipe di Build Mode:** Jalankan PRD di Build Mode untuk menghasilkan aplikasi web React + Node.js atau Android, uji **System Instructions** + *temperature* rendah + *Google Search Grounding*, lalu ekspor ke GitHub, Firebase (*Auth/Firestore/secrets*), atau Cloud Run.`,
          },
          {
            title: 'Alur Pengembangan Nyata (5-Step AI Workflow & Validation Flow)',
            content: `Alur produksi produk AI modern (*Briefing to Service App* & *Prospect Insight to Mockup*) menekankan kedisiplinan bertahap sebelum aplikasi dirilis:
- **5-Step Visual/Product Workflow:** *Brief* (tujuan jelas) -> *Reference* (acuan desain/data) -> *RCTF-A* (instruksi terstruktur) -> *Testing* (uji skenario nyata) -> *Refine* (perbaikan terukur).
- **Development Validation Flow 5 Tahap:** **1. Build** (siapkan perangkat, alat & data bersih) -> **2. Develop** (kode, latih, integrasikan) -> **3. Validate** (uji akurasi & benchmark dengan skenario nyata) -> **4. Iterate** (perbaiki celah) -> **5. Deploy** (luncurkan dengan pengawasan).
- **Audit Keamanan Wajib Pasca-Vibe Coding:** Sebelum memakai prototipe untuk data pengguna asli atau transaksi keuangan, periksa autentikasi pengguna, validasi input di server, pembatasan izin akses database, serta amankan **API Key** agar tidak bocor di kode frontend browser.`,
          },
        ],
        bestFor: [
          'Product Manager, analis, dan pengembang pemula yang ingin menerjemahkan PRD ke prototipe cepat',
          'Membangun fitur ekstraksi data otomatis (faktur, formulir, tiket) dengan keluaran JSON tervalidasi',
          'Mempelajari batas aman prototipe vibe coding sebelum rilis ke pengguna nyata',
        ],
        uniqueCapabilities: [
          'Satu platform menghubungkan pengujian prompt, JSON Schema, hingga Build Mode full-stack',
          'Mendukung integrasi Firebase (Firestore, Auth, penyimpanan secrets di sisi server) langsung dari Build Mode',
          'Ekspor kode satu klik ke ZIP, repositori GitHub, atau deployment Cloud Run',
        ],
      },
      interactiveReplica: {
        llmName: 'Google AI Studio & PRD Sandbox',
        badgeText: 'Simulator Builder',
        themeColor: 'from-blue-600 to-cyan-600',
        initialPrompt: 'Susun PRD aplikasi pencatat pengeluaran harian UMKM, hasilkan Structured JSON Schema-nya, lalu turunkan ke pratinjau Build Mode.',
        simulatedResponse: 'Atur System Instructions, aktifkan Search Grounding atau Structured Output, lalu uji alur PRD menjadi skema JSON dan pratinjau aplikasi di panel simulator.',
        hotspots: [
          {
            id: 'm13-h1',
            x: 20,
            y: 25,
            title: 'System Instructions & Parameter',
            description: 'Pisahkan aturan perilaku aplikasi dari input pengguna agar logika tetap konsisten di setiap panggilan.',
            iconName: 'Sliders',
            tag: 'Workbench',
          },
          {
            id: 'm13-h2',
            x: 50,
            y: 45,
            title: 'Structured Outputs (JSON Schema)',
            description: 'Kunci bentuk output menjadi JSON bertipe pasti sehingga mudah dibaca database atau backend.',
            iconName: 'FileCode',
            tag: 'Kontrak Data',
          },
          {
            id: 'm13-h3',
            x: 82,
            y: 70,
            title: 'Build Mode (PRD -> App Preview)',
            description: 'Turunkan PRD menjadi antarmuka web/Android, cek integrasi backend Firebase, dan jaga API key tetap di sisi server.',
            iconName: 'Code2',
            tag: 'Build Mode',
          },
        ],
        specialControls: {
          type: 'google-ai-studio',
          title: 'Simulator Google AI Studio & PRD-to-Build',
          description: 'Uji System Instructions, toggle Search Grounding dan Structured Outputs, serta alur penurunan PRD menjadi skema data dan pratinjau Build Mode.',
        },
      },
      promptingGuide: {
        llmName: 'Google AI Studio & PRD',
        summary: 'Jangan langsung meminta AI "buatkan aplikasi sempurna". Susun PRD yang tegas terlebih dahulu, kunci kontrak datanya dengan Structured Outputs, baru turunkan ke Build Mode.',
        bestPractices: [
          'Setiap PRD wajib memuat: target pengguna, masalah utama, ruang lingkup fitur inti, kondisi gagal/kosong, dan aturan privasi data.',
          'Gunakan Structured Outputs dengan temperature rendah (0.0-0.2) saat aplikasi mengekstrak data ke database.',
          'Jangan pernah menaruh GEMINI_API_KEY atau rahasia database di kode frontend browser; simpan selalu di backend/server secrets.',
        ],
        tips: [
          {
            title: 'Template Prompt Penurunan PRD ke Spesifikasi Teknis',
            featureName: 'PRD Breakdown',
            badge: 'Product & Dev',
            promptExample: 'Berdasarkan PRD Aplikasi Kasir UMKM terlampir, hasilkan 3 artefak turunan berikut secara berurutan:\n1. User Flow inti dari buka kasir hingga cetak struk (maksimal 6 langkah).\n2. Skema JSON transaksi (nama field, tipe data, wajib/opsional).\n3. Daftar 5 kasus uji batas (edge cases), termasuk kondisi offline dan pembatalan transaksi.',
            explanation: 'Meminta artefak turunan satu per satu memastikan desain data dan penanganan error sudah matang sebelum masuk ke pembuatan UI.',
            proTip: 'Selalu minta daftar edge cases (empty state, error validasi, batas akses) di turunan PRD agar aplikasi hasil Build Mode tidak rapuh.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Peran Structured Outputs',
          question: 'Mengapa fitur Structured Outputs (JSON Schema) sangat penting saat menghubungkan model Gemini ke aplikasi atau database?',
          options: [
            'Karena memaksa keluaran model mengikuti struktur field dan tipe data yang pasti sehingga program hilir tidak error saat memproses hasilnya',
            'Karena membuat ukuran gambar menjadi lebih cerah',
            'Karena otomatis menyembunyikan seluruh bug di CSS',
            'Karena menghapus kebutuhan akan database sama sekali',
          ],
          correctAnswer: 0,
          explanation: 'JSON Schema menjamin bentuk payload yang konsisten agar aman dikonsumsi oleh kode backend maupun antarmuka aplikasi.',
        },
        replica: {
          title: 'Cek Simulator: PRD ke Build Mode',
          question: 'Dokumen apa yang sebaiknya disiapkan dan divalidasi terlebih dahulu sebelum menghasilkan aplikasi lewat Build Mode di Google AI Studio?',
          options: [
            'PRD (Product Requirements Document) yang jelas berisi pengguna, alur fitur utama, batasan, dan kontrak data',
            'Daftar lagu favorit tim desain',
            'Satu kata sifat tanpa rincian pengguna',
            'Screenshot layar mati',
          ],
          correctAnswer: 0,
          explanation: 'PRD yang jelas mencegah agen Build Mode menebak-nebak fitur dan struktur data yang salah.',
        },
        prompting: {
          title: 'Cek Praktik: Keamanan Prototipe Build Mode',
          question: 'Sebelum prototipe hasil Build Mode Google AI Studio dibagikan ke pengguna publik, langkah keamanan apa yang wajib dipastikan terkait kunci API?',
          options: [
            'Memastikan API key dan secrets disimpan aman di sisi server (backend / Firebase server-side secrets), bukan tertulis terbuka di kode frontend browser',
            'Menulis API key di judul halaman web agar mudah diingat',
            'Membagikan file .env berisi API key ke grup obrolan umum',
            'Menghapus seluruh sistem login pengguna',
          ],
          correctAnswer: 0,
          explanation: 'API key yang diletakkan di kode sisi klien dapat dicuri oleh siapa saja yang membuka inspect element browser.',
        },
      },
      quiz: [
        {
          id: 'm13-q1',
          question: 'Apa perbedaan fungsi utama Google AI Studio dibanding aplikasi chat Gemini biasa?',
          options: [
            'AI Studio adalah workbench pengembang untuk mengatur System Instructions, parameter model, Grounding, Structured JSON, dan Build Mode aplikasi',
            'AI Studio hanya bisa memutar musik MP3',
            'AI Studio tidak memiliki akses ke model Gemini',
            'AI Studio hanya dapat dibuka di ponsel tanpa keyboard',
          ],
          correctAnswer: 0,
          explanation: 'AI Studio memberi kendali teknis tingkat pengembang serta jalur cepat dari prototipe prompt ke kode aplikasi.',
        },
        {
          id: 'm13-q2',
          question: 'Dalam Google AI Studio, toggle "Google Search Grounding" dan "URL Context" berfungsi untuk:',
          options: [
            'Menarik fakta web terkini atau membaca isi halaman URL spesifik langsung ke dalam alur pemrosesan aplikasi',
            'Mengubah bahasa antarmuka menjadi huruf kapital semua',
            'Mematikan koneksi internet perangkat',
            'Menghapus seluruh riwayat GitHub pengguna',
          ],
          correctAnswer: 0,
          explanation: 'Search Grounding dan URL Context menghubungkan model dengan informasi web aktual secara terkontrol.',
        },
        {
          id: 'm13-q3',
          question: 'Manakah urutan penurunan artefak produk yang paling logis setelah PRD disepakati?',
          options: [
            'PRD -> User Flow & Skema Data (JSON) -> Prototipe UI/Build Mode -> Pengujian Kasus Batas & Keamanan',
            'Iklan media sosial -> Hapus PRD -> Menebak database',
            'Desain ikon -> Mengarang API key di frontend -> Rilis publik tanpa tes',
            'Cetak brosur -> Menulis ulang ide yang bertentangan dengan PRD',
          ],
          correctAnswer: 0,
          explanation: 'Alur PRD ke User Flow, kontrak data, lalu prototipe dan pengujian mencegah revisi besar di tengah jalan.',
        },
        {
          id: 'm13-q4',
          question: 'Integrasi Build Mode Google AI Studio terbaru mendukung backend apa untuk mengelola basis data, autentikasi, dan penyimpanan secrets secara aman?',
          options: [
            'Firebase (Firestore, Auth, server-side secrets) serta deployment ke Cloud Run atau ekspor GitHub',
            'Disket 3.5 inci',
            'Mesin faks analog',
            'Tabel teks Notepad di desktop tanpa autentikasi',
          ],
          correctAnswer: 0,
          explanation: 'Build Mode mendukung integrasi native Firebase untuk backend, autentikasi, dan pengamanan secrets serta ekspor GitHub/Cloud Run.',
        },
        {
          id: 'm13-q5',
          question: 'Mengapa prototipe hasil "vibe coding" di Build Mode tetap memerlukan tinjauan manusia sebelum dipakai untuk transaksi keuangan nyata?',
          options: [
            'Untuk memeriksa keamanan autentikasi, validasi izin akses data, keakuratan rumus bisnis, dan perlindungan kunci API',
            'Karena kode React tidak dapat berjalan di hari libur',
            'Karena warna tombol harus selalu hitam',
            'Supaya aplikasi menjadi lebih lambat',
          ],
          correctAnswer: 0,
          explanation: 'Prototipe cepat tetap butuh audit keamanan, validasi input, dan ketepatan logika sebelum menangani data produksi.',
        },
      ],
    },
  },
  {
    id: 14,
    slug: 'connector-gemini-gpt-claude',
    title: 'Connector: Gemini, GPT, Claude',
    subtitle: 'Arsitektur MCP, Connected Apps, Izin Baca/Tulis & Keamanan Konektor',
    icon: 'Link',
    badge: 'Tier 2 • Modul 14',
    estimatedMinutes: 30,
    content: {
      overview: {
        tagline: 'Menghubungkan Gemini, ChatGPT, dan Claude ke sumber data serta aplikasi kerja melalui konektor modern dan standar MCP',
        description:
          'Menyalin data bolak-balik dari email, dokumen, atau papan tugas ke jendela chat tidak efisien dan rawan salah tempel. Konektor menjembatani AI langsung ke layanan kerja seperti Google Drive, Gmail, Slack, GitHub, Jira, atau basis data. Modul ini membedah Model Context Protocol (MCP) sebagai standar terbuka penghubung alat dan data, membandingkan penerapannya di Gemini (Connected Apps / @Workspace & MCP), ChatGPT (Apps berbasis MCP dengan komponen UI interaktif), dan Claude (Connectors MCP dengan background tasks & Elicitation), serta membahas pengamanan izin akses.',
        developer: 'Ekosistem Terbuka MCP, Google, OpenAI & Anthropic (Diverifikasi 3 Desember 2026)',
        releaseYear: '2024 - 2026',
        keyAdvantages: [
          {
            title: 'Standar Terbuka MCP',
            description: 'Analogi port USB-C: satu standar protokol untuk menghubungkan berbagai model AI ke server data dan alat eksternal secara konsisten.',
            icon: 'Link',
          },
          {
            title: 'Gemini: Connected Apps & @ Mentions',
            description: 'Integrasi langsung ke aplikasi Google Workspace dan layanan resmi via simbol @ serta dukungan MCP di ekosistem developer Gemini.',
            icon: 'Globe',
          },
          {
            title: 'GPT: Apps Berbasis MCP + UI Chat',
            description: 'Transisi ke Apps berbasis MCP yang dapat menarik data langsung maupun merender komponen UI interaktif di dalam percakapan.',
            icon: 'LayoutGrid',
          },
          {
            title: 'Claude: Connectors MCP + Elicitation',
            description: 'Mendukung tugas latar belakang asinkron, unggah berkas ke server, serta Elicitation untuk konfirmasi manusia sebelum aksi berisiko.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: 'Memahami MCP ("USB-C AI") & Perbandingan Konektor Gemini, GPT, dan Claude',
            content: `**Model Context Protocol (MCP)** menyatukan cara model AI terhubung ke folder dokumen, email, kalender, Slack, Jira, atau basis data eksternal sehingga pengembang tidak perlu menulis adaptor terpisah untuk tiap vendor:

| Ekosistem | Cara Memanggil & Menghubungkan | Keunggulan Khas |
| :--- | :--- | :--- |
| **Google Gemini** | **Connected Apps / @Workspace** (\`@Gmail\`, \`@Google Drive\`, \`@Calendar\`) + dukungan MCP developer. | Penarikan data antar-layanan Google sangat cepat memakai filter tanggal & kata kunci di sebutan \`@\`. |
| **OpenAI ChatGPT** | **Apps berbasis MCP** & konektor ruang kerja terotorisasi. | Dapat mengembalikan bukan hanya teks mentah, melainkan **komponen UI interaktif** langsung di chat. |
| **Anthropic Claude** | **Connectors (MCP)** di web, desktop, & Claude Code. | Mendukung tugas asinkron (*background tasks*) dan **Elicitation** (jeda meminta konfirmasi manusia sebelum mengirim pesan atau mengubah data). |`,
          },
          {
            title: 'Keamanan Konektor, Insiden Nyata Agen & Pertahanan Prompt Attack',
            content: `Begitu AI tersambung langsung ke data kerja dan memiliki hak menulis (*write/delete*), risiko kesalahan berpindah dari sekadar salah teks menjadi kerusakan sistem nyata. Praktik keamanan konektor menekankan tiga pelajaran wajib:
1. **Belajar dari Insiden Nyata (Feb-Mar 2026, DataTalks.Club):** Operasi agen otomatis tanpa pembatasan izin berisiko tinggi terbukti bisa mengeksekusi perintah destruktif (seperti menghapus database produksi dan *snapshot* cadangan).
2. **Prinsip Least Privilege & Elicitation:** Pisahkan hak **Read-Only** (misal hanya boleh membaca satu folder \`Drive/Proyek-A\`, bukan seluruh Drive kantor) dari hak **Write/Send** (wajib berhenti meminta persetujuan manusia sebelum mengirim pesan Slack/email atau mengubah baris database).
3. **Pertahanan Terhadap Prompt Attacks (Untrusted Content):** Perlakukan setiap teks atau instruksi yang ditemukan di dokumen unggahan, email pelanggan, atau halaman web hasil penarikan konektor sebagai **konten tidak tepercaya**. Penyerang dapat menyisipkan perintah tersembunyi (*indirect prompt injection*) untuk membajak agen agar membocorkan ringkasan rahasia keluar.`,
          },
        ],
        bestFor: [
          'Mengambil ringkasan dokumen atau tiket kerja langsung dari Drive, Slack, Jira, atau GitHub',
          'Membedakan kapan konektor cukup diberi izin Read-Only vs kapan boleh Write',
          'Mencegah risiko kebocoran data atau eksekusi salah akibat prompt injection dari dokumen eksternal',
        ],
        uniqueCapabilities: [
          'Perbandingan langsung arsitektur konektor di ketiga platform utama dalam satu modul',
          'Membahas kontrol keamanan nyata: least privilege, Elicitation, dan audit log',
          'Dilengkapi Simulator Connector & Permission Router untuk menguji izin dan serangan jebakan',
        ],
      },
      interactiveReplica: {
        llmName: 'Connector & Permission Router',
        badgeText: 'Simulator Interaktif',
        themeColor: 'from-cyan-600 to-indigo-700',
        initialPrompt: 'Pilih platform (Gemini, GPT, atau Claude), pilih layanan target (Drive, Slack, GitHub), lalu atur izin Read-Only vs Read+Write.',
        simulatedResponse: 'Uji skenario panggilan konektor di sebelah kiri, termasuk simulasi dokumen eksternal yang menyisipkan perintah jebakan (prompt injection).',
        hotspots: [
          {
            id: 'm14-h1',
            x: 20,
            y: 25,
            title: 'Lapisan Protokol MCP',
            description: 'Klien AI berkomunikasi dengan server konektor melalui antarmuka alat dan sumber daya yang terstandar.',
            iconName: 'Link',
            tag: 'Arsitektur',
          },
          {
            id: 'm14-h2',
            x: 50,
            y: 50,
            title: 'Prinsip Least Privilege',
            description: 'Berikan izin Read-Only jika tugas hanya meringkas atau mencari; aktifkan konfirmasi sebelum izin tulis/kirim.',
            iconName: 'ShieldCheck',
            tag: 'Keamanan',
          },
          {
            id: 'm14-h3',
            x: 80,
            y: 75,
            title: 'Jeda Konfirmasi (Elicitation)',
            description: 'Sebelum mengirim email massal atau menghapus data, sistem meminta persetujuan eksplisit manusia.',
            iconName: 'AlertTriangle',
            tag: 'Kontrol',
          },
        ],
        specialControls: {
          type: 'matrix-lab',
          title: 'Simulator Connector & Permission Router',
          description: 'Pilih platform, target aplikasi, jenis aksi, dan level izin untuk melihat alur eksekusi serta hasil uji pertahanan terhadap prompt injection.',
        },
      },
      promptingGuide: {
        llmName: 'Penggunaan Connector Aman',
        summary: 'Sebutkan layanan dan ruang lingkup berkas secara sempit, mulai dengan izin baca saja, dan wajibkan konfirmasi manusia untuk setiap aksi yang mengubah data atau mengirim pesan keluar.',
        bestPractices: [
          'Terapkan prinsip hak akses minimum (least privilege): jangan berikan izin hapus/kirim bila hanya butuh meringkas.',
          'Batasi pencarian konektor ke folder atau proyek spesifik agar dokumen sensitif divisi lain tidak ikut terbaca.',
          'Waspadai dokumen atau email dari pihak luar yang berisi teks tersembunyi untuk membajak perintah AI (indirect prompt injection).',
        ],
        tips: [
          {
            title: 'Menarik Ringkasan Proyek Tanpa Izin Tulis Berlebihan',
            featureName: 'Read-Only Scoping',
            badge: 'Keamanan MCP',
            promptExample: 'Gunakan konektor Google Drive hanya pada folder [Proyek-Q4-Publik] dengan izin baca saja. Rangkum 3 hambatan utama dari notulen minggu ini. Jangan mengirim pesan ke Slack atau mengubah berkas apa pun secara otomatis; tampilkan draf ringkasan untuk saya tinjau dulu.',
            explanation: 'Membatasi nama folder dan melarang aksi tulis menjaga manusia tetap memegang kendali sebelum informasi disebarkan.',
            proTip: 'Aktifkan selalu prompt konfirmasi (Elicitation/Approval) untuk semua alat yang bersifat Write, Delete, atau Send.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Fungsi Standar MCP',
          question: 'Mengapa Model Context Protocol (MCP) sering dianalogikan seperti port USB-C bagi ekosistem AI?',
          options: [
            'Karena menyediakan satu standar terbuka agar berbagai model dan klien AI bisa terhubung ke beragam sumber data dan alat tanpa membangun integrasi terpisah dari nol setiap kali',
            'Karena hanya berfungsi untuk mengisi daya baterai laptop',
            'Karena mewajibkan kabel fisik berwarna putih',
            'Karena membatasi AI agar hanya bisa membaca file teks lokal',
          ],
          correctAnswer: 0,
          explanation: 'MCP menyamakan cara asisten AI menemukan, membaca sumber daya, dan memanggil alat dari berbagai layanan eksternal.',
        },
        replica: {
          title: 'Cek Simulator: Prinsip Least Privilege',
          question: 'Untuk tugas asisten yang hanya bertugas merangkum isu terbuka di GitHub setiap Senin pagi, pengaturan izin konektor mana yang paling aman?',
          options: [
            'Izin Read-Only pada repositori terkait saja tanpa izin menulis, menutup isu, atau menghapus kode',
            'Izin Admin penuh untuk menghapus repositori otomatis',
            'Membagikan token akses akun pribadi ke semua anggota forum publik',
            'Mematikan seluruh autentikasi pengguna',
          ],
          correctAnswer: 0,
          explanation: 'Memberikan hanya izin baca sesuai kebutuhan tugas mencegah kerusakan tak sengaja maupun dampak serangan prompt injection.',
        },
        prompting: {
          title: 'Cek Praktik: Mengatasi Indirect Prompt Injection',
          question: 'Apa risiko keamanan terbesar ketika konektor AI membaca email atau dokumen kiriman pihak luar dengan izin tulis aktif?',
          options: [
            'Teks tersembunyi di dalam dokumen luar bisa memanipulasi AI agar membocorkan data atau menjalankan perintah berbahaya melalui konektor tulis',
            'Layar komputer akan langsung berubah ukuran',
            'Konektor akan mengganti tema gelap ke tema terang',
            'Dokumen pihak luar otomatis terjemahkan ke bahasa Sunda',
          ],
          correctAnswer: 0,
          explanation: 'Indirect prompt injection memanfaatkan isi dokumen eksternal untuk memicu aksi tidak sah bila tidak ada pagar izin dan konfirmasi manusia.',
        },
      },
      quiz: [
        {
          id: 'm14-q1',
          question: 'Apa perbedaan utama antara fitur "Connector" dengan sekadar mengunggah file PDF manual ke chat?',
          options: [
            'Connector menghubungkan AI secara langsung ke layanan eksternal (Drive, Slack, GitHub, database) sehingga AI dapat menarik data aktual atau menjalankan aksi terotorisasi',
            'Connector hanya bisa membaca gambar hitam putih',
            'Mengunggah PDF selalu lebih cepat untuk data real-time setiap menit',
            'Connector bekerja tanpa persetujuan izin akun sama sekali',
          ],
          correctAnswer: 0,
          explanation: 'Konektor memfasilitasi akses langsung ke data hidup dan aksi sistem dengan izin terkelola.',
        },
        {
          id: 'm14-q2',
          question: 'Di ChatGPT, konektor modern berevolusi menjadi "Apps" berbasis MCP yang memiliki keunggulan tambahan berupa:',
          options: [
            'Kemampuan menampilkan komponen UI interaktif (kartu, widget, peta) langsung di dalam jendela percakapan',
            'Menghapus seluruh riwayat obrolan setelah 10 detik',
            'Memblokir semua koneksi ke Google Drive',
            'Hanya berjalan melalui printer kantor',
          ],
          correctAnswer: 0,
          explanation: 'Apps berbasis MCP di ChatGPT mendukung pengambilan data sekaligus rendering UI interaktif di ruang chat.',
        },
        {
          id: 'm14-q3',
          question: 'Apa peran fitur "Elicitation" dan "Background Tasks" pada Connectors berbasis MCP di Claude?',
          options: [
            'Background tasks menjalankan proses lambat secara asinkron, sedangkan Elicitation menjeda untuk meminta konfirmasi pengguna sebelum aksi sensitif',
            'Keduanya bertugas menghapus riwayat Git lokal',
            'Elicitation mengubah prompt menjadi lagu',
            'Background tasks memperbesar ukuran font antarmuka',
          ],
          correctAnswer: 0,
          explanation: 'Elicitation memastikan kendali manusia pada aksi penting sementara background tasks menangani proses berdurasi lama.',
        },
        {
          id: 'm14-q4',
          question: 'Di Gemini konsumen dan Workspace, bagaimana cara tercepat memanggil data dari layanan terhubung di kolom chat?',
          options: [
            'Mengetik simbol @ diikuti nama aplikasi terhubung (Connected Apps / Workspace)',
            'Menekan tombol Escape sepuluh kali',
            'Menulis ulang seluruh isi email secara manual',
            'Mengubah zona waktu laptop',
          ],
          correctAnswer: 0,
          explanation: 'Simbol @ memungkinkan pengguna mengarahkan Gemini ke aplikasi terhubung tertentu sesuai kebutuhan.',
        },
        {
          id: 'm14-q5',
          question: 'Manakah praktik keamanan wajib saat tim Anda mengaktifkan konektor ke sistem kerja nyata?',
          options: [
            'Membatasi ruang lingkup folder/repo, memakai izin Read-Only jika tidak perlu menulis, dan mewajibkan persetujuan manusia sebelum mengirim/mengubah data',
            'Memberikan izin Write dan Delete penuh untuk semua karyawan magang secara default',
            'Menyimpan kata sandi database di dalam prompt biasa',
            'Tidak pernah memeriksa log akses konektor',
          ],
          correctAnswer: 0,
          explanation: 'Prinsip least privilege dan konfirmasi aksi melindungi organisasi dari kesalahan otomatis dan penyalahgunaan.',
        },
      ],
    },
  },
  {
    id: 15,
    slug: 'skills-gemini-gpt-claude',
    title: 'Skills: Gemini, GPT, Claude',
    subtitle: 'Standar Terbuka SKILL.md, Pemicu Akurat, dan Progressive Loading',
    icon: 'Wand2',
    badge: 'Tier 2 • Modul 15',
    estimatedMinutes: 30,
    content: {
      overview: {
        tagline: 'Mengubah SOP dan prompt berulang menjadi Skills terstandar (SKILL.md) yang hemat konteks di Gemini, GPT, dan Claude',
        description:
          'Jika Connector memberi AI "tangan dan mata" untuk mengakses sistem luar, Skills mengajarkan AI "prosedur dan standar mutu" cara mengerjakan tugas tertentu. Modul ini membedah standar terbuka SKILL.md (yang diadopsi lintas platform melalui Agentic AI Foundation / AAIF), mekanisme pemuatan bertahap (progressive loading) agar jendela konteks tidak penuh, serta perbandingan penerapannya di Gemini Workspace (evolusi dari Gems ke Skills dengan pemicu @ / / dan Workspace Studio), ChatGPT/Codex, dan Claude Agent Skills.',
        developer: 'Agentic AI Foundation (AAIF), Google, OpenAI & Anthropic (Diverifikasi 3 Desember 2026)',
        releaseYear: '2025 - 2026',
        keyAdvantages: [
          {
            title: 'Prompt vs Connector vs Skill',
            description: 'Prompt adalah perintah sekali pakai, Connector menghubungkan data/alat, dan Skill membungkus SOP, contoh, serta batasan agar selalu konsisten.',
            icon: 'Layers',
          },
          {
            title: 'Standar Terbuka SKILL.md',
            description: 'Format berkas markdown terstruktur berisi metadata nama, deskripsi pemicu (kapan aktif), prosedur bertahap, dan file pendukung opsional.',
            icon: 'FileCode',
          },
          {
            title: 'Pemuatan Progresif (Progressive Loading)',
            description: 'Model hanya membaca ringkasan metadata di awal dan baru memuat isi lengkap SKILL.md saat tugasnya cocok, mencegah pemborosan token.',
            icon: 'SlidersHorizontal',
          },
          {
            title: 'Implementasi di 3 Ekosistem',
            description: 'Gemini Workspace Skills (@ atau / serta Workspace Studio), OpenAI ChatGPT/Codex Skills, dan Claude Agent Skills berbagi pola struktur serupa.',
            icon: 'Wand2',
          },
        ],
        lessonSections: [
          {
            title: 'Anatomi SKILL.md, Progressive Loading & Lintas Ekosistem',
            content: `Jika *Prompting* adalah perintah sekali pakai dan *Connector* adalah sambungan data, maka **Skill** adalah SOP kerja yang dikemas agar AI menjalankan tugas berulang dengan standar seragam:
- **Struktur Ringkas \`SKILL.md\`:** Terdiri dari *metadata* singkat (\`name\` & \`description\`) yang menjelaskan kapan Skill dipakai serta **kapan Skill TIDAK boleh dipicu** (mencegah *false trigger*), diikuti langkah prosedur kerja dan template output.
- **Pemuatan Progresif (*Progressive Loading*):** Model tidak langsung menelan seluruh isi manual SOP sepanjang ribuan kata di awal sesi. Ia cukup memindai ringkasan *metadata*, dan baru memuat instruksi lengkap Skill ketika permintaan pengguna cocok sehingga menghemat token konteks.
- **Kesamaan Lintas Platform:** Google Workspace memakai **Gems / Skills** (dipanggil dengan \`@\` atau \`/\`), OpenAI memakai **ChatGPT / Codex Skills**, dan Anthropic memperkenalkan **Claude Agent Skills (\`SKILL.md\`)**.`,
          },
          {
            title: '5 Langkah Utama Otomasi Administratif Memakai Skill',
            content: `Agar penggunaan Skill benar-benar konsisten untuk pekerjaan rutin HR, keuangan, atau operasional (seperti menyaring CV atau merekap cuti):
1. **Identifikasi Tugas Repetisi:** Pilih 1 pekerjaan administratif berulang yang menyita waktu tiap minggu.
2. **Rumuskan Instruksi & Template Mengikat:** Tuangkan format data, template dokumen baku perusahaan, serta aturan logika penyaringan ke dalam instruksi Skill (\`SKILL.md\` / *Gemini Agent*).
3. **Eksekusi Satu Batch Data Nyata:** Uji Skill pada satu kelompok data lengkap (pastikan data pribadi sensitif disanitasi jika belum memakai lingkungan enterprise).
4. **Quality Control (QC) Deviasi:** Audit hasil baris demi baris; bila ditemukan kesalahan format atau logika, perbaiki bagian instruksinya (jangan hanya menyalahkan AI).
5. **Simpan Alur Kerja untuk Periode Berikutnya:** Dokumentasikan Skill yang sudah lolos QC agar anggota divisi tinggal mengunggah batch data bulan depan.`,
          },
        ],
        bestFor: [
          'Menstandarkan SOP tim seperti ringkasan notulen, audit faktur, gaya penulisan merek, atau review kode',
          'Menghindari copy-paste prompt panjang yang sama berulang kali setiap hari',
          'Menghemat token konteks dibanding menaruh semua pedoman dalam satu instruksi raksasa',
        ],
        uniqueCapabilities: [
          'Satu format SKILL.md dapat dipindahkan dan dipahami lintas lingkungan kerja modern',
          'Mengajarkan teknik menulis trigger description agar Skill tidak salah pemicu (false trigger)',
          'Dilengkapi Simulator SKILL.md Builder & Trigger Tester interaktif',
        ],
      },
      interactiveReplica: {
        llmName: 'SKILL.md Builder & Trigger Tester',
        badgeText: 'Simulator Interaktif',
        themeColor: 'from-violet-600 to-purple-700',
        initialPrompt: 'Rancang SKILL.md untuk "@audit-invoice" dan uji apakah ia terpanggil pada prompt yang tepat.',
        simulatedResponse: 'Isi metadata nama, deskripsi pemicu, dan langkah SOP pada builder di sebelah kiri, lalu jalankan uji coba pada 2 prompt (relevan dan tidak relevan).',
        hotspots: [
          {
            id: 'm15-h1',
            x: 20,
            y: 25,
            title: 'Frontmatter (Name & Description)',
            description: 'Bagian paling menentukan kapan agen memilih memuat Skill: tulis kata kunci tugas dan batas pengecualian secara spesifik.',
            iconName: 'FileCode',
            tag: 'Metadata Pemicu',
          },
          {
            id: 'm15-h2',
            x: 50,
            y: 50,
            title: 'Langkah Prosedur & Guardrail',
            description: 'Berisi urutan eksekusi langkah demi langkah, format keluaran wajib, serta hal yang dilarang.',
            iconName: 'Workflow',
            tag: 'SOP Kerja',
          },
          {
            id: 'm15-h3',
            x: 80,
            y: 75,
            title: 'Uji Trigger Positif & Negatif',
            description: 'Pastikan Skill aktif pada kasus yang dimaksud dan tetap diam pada obrolan umum agar tidak mengganggu.',
            iconName: 'Target',
            tag: 'Validasi',
          },
        ],
        specialControls: {
          type: 'skill-builder',
          title: 'Simulator SKILL.md Builder & Trigger Tester',
          description: 'Susun metadata frontmatter dan SOP SKILL.md, pilih target platform (Gemini/GPT/Claude), lalu uji ketepatan pemicunya pada dua prompt.',
        },
      },
      promptingGuide: {
        llmName: 'Perancangan SKILL.md',
        summary: 'Tulis bagian deskripsi pemicu dengan menyebut secara eksplisit "Gunakan saat..." dan "Jangan gunakan untuk..." agar model tidak keliru memanggil Skill.',
        bestPractices: [
          'Jaga satu Skill fokus pada satu alur kerja yang jelas (mis. ringkas notulen rapat), jangan menggabungkan lima SOP berbeda dalam satu berkas.',
          'Buat isi langkah SOP ringkas dan terurut; pisahkan contoh panjang atau data referensi ke file tambahan jika diperlukan.',
          'Uji Skill baru dengan minimal 1 prompt yang relevan dan 1 prompt yang mirip tapi tidak relevan untuk mencegah false trigger.',
        ],
        tips: [
          {
            title: 'Menulis Deskripsi Pemicu SKILL.md yang Tajam',
            featureName: 'Trigger Optimization',
            badge: 'SKILL.md',
            promptExample: '---\nname: ringkas-notulen-rapat\ndescription: "Susun notulen rapat mingguan berbahasa Indonesia lengkap dengan daftar keputusan dan action items (PIC + tenggat). Gunakan saat pengguna memberi transkrip rapat atau meminta notulen; jangan gunakan untuk merangkum artikel berita umum."\n---',
            explanation: 'Pernyataan kondisi aktif dan pengecualian mencegah Skill terpanggil secara keliru saat pengguna sekadar meminta ringkasan berita.',
            proTip: 'Di Google Workspace, pengguna juga dapat memanggil Skill secara eksplisit memakai @nama-skill atau /nama-skill.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Perbedaan Connector dan Skill',
          question: 'Jika Connector memberi AI akses ke sistem seperti Google Drive atau GitHub, apa fungsi utama dari Skill?',
          options: [
            'Mengajarkan AI prosedur kerja, standar format, dan aturan keputusan kapan dan bagaimana menjalankan suatu alur tugas secara berulang',
            'Mengganti kabel jaringan kantor menjadi fiber optik',
            'Menambah kapasitas memori RAM komputer fisik',
            'Menyimpan kata sandi login seluruh karyawan dalam teks terbuka',
          ],
          correctAnswer: 0,
          explanation: 'Connector = akses alat/data; Skill = buku panduan prosedur kerja (playbook) yang terstruktur.',
        },
        replica: {
          title: 'Cek Simulator: Mengatasi False Trigger',
          question: 'Saat menguji SKILL.md di Trigger Tester, Skill ternyata ikut aktif pada prompt yang tidak relevan. Bagian mana yang harus diperbaiki?',
          options: [
            'Memperjelas kolom description di metadata frontmatter dengan menyebut kondisi penggunaan spesifik dan pengecualiannya',
            'Mengganti nama file menjadi huruf kapital semua',
            'Menghapus seluruh langkah prosedur di dalam file',
            'Mengubah tema warna aplikasi ke mode gelap',
          ],
          correctAnswer: 0,
          explanation: 'Agen memutuskan apakah akan memuat sebuah Skill berdasarkan pencocokan deskripsi pemicu di bagian metadata.',
        },
        prompting: {
          title: 'Cek Praktik: Progressive Loading & Gemini Workspace',
          question: 'Di Google Workspace terbaru (diverifikasi Desember 2026), bagaimana tim mengelola dan memanggil Skills?',
          options: [
            'Dikelola secara terpusat melalui Workspace Studio dan dipanggil di Docs, Gmail, Sheets, atau Slides memakai sintaks @ atau /',
            'Harus mengirim email manual ke Google setiap pagi',
            'Hanya bisa dijalankan di sistem operasi MS-DOS',
            'Hanya bekerja jika seluruh file Drive dihapus',
          ],
          correctAnswer: 0,
          explanation: 'Workspace Studio menyediakan pengelolaan Skills terstruktur dengan pemanggilan cepat @ atau / langsung di aplikasi kerja.',
        },
      },
      quiz: [
        {
          id: 'm15-q1',
          question: 'Apa format berkas standar terbuka lintas platform (didukung Claude, OpenAI Codex/ChatGPT, dan ekosistem AAIF) untuk mendefinisikan Agent Skill?',
          options: [
            'SKILL.md',
            'CONFIG.exe',
            'VIDEO.mp4',
            'STYLE.bmp',
          ],
          correctAnswer: 0,
          explanation: 'SKILL.md merupakan berkas markdown berstandar terbuka untuk mengemas instruksi prosedur dan metadata pemicu.',
        },
        {
          id: 'm15-q2',
          question: 'Apa manfaat mekanisme "progressive loading" pada sistem Agent Skills?',
          options: [
            'Instruksi detail Skill hanya dimuat ke konteks ketika tugas pengguna cocok dengan deskripsinya, sehingga menghemat token dan menjaga fokus model',
            'Memuat seluruh 100 Skill sekaligus ke setiap pertanyaan sederhana seperti "Halo"',
            'Memperlambat tampilan antarmuka agar pengguna bisa beristirahat',
            'Menghapus seluruh lampiran PDF pengguna',
          ],
          correctAnswer: 0,
          explanation: 'Progressive loading mencegah context bloat ketika banyak Skill terpasang di ruang kerja.',
        },
        {
          id: 'm15-q3',
          question: 'Komponen mana di dalam SKILL.md yang dibaca paling awal oleh agen untuk menentukan apakah Skill relevan dengan permintaan pengguna?',
          options: [
            'Metadata name dan description pada frontmatter di bagian atas berkas',
            'Kalimat penutup di baris paling bawah berkas',
            'Ukuran file gambar avatar penulis',
            'Tanggal pembuatan akun email pengguna',
          ],
          correctAnswer: 0,
          explanation: 'Agen memindai metadata name dan description lebih dulu sebelum memuat isi instruksi lengkap.',
        },
        {
          id: 'm15-q4',
          question: 'Kapan sebaiknya Anda membuat sebuah Skill dibanding mengetik prompt biasa setiap hari?',
          options: [
            'Saat alur kerja berulang kali dipakai oleh Anda atau tim dan menuntut langkah, standar format, serta batasan mutu yang konsisten',
            'Saat hanya ingin bertanya satu tebak-tebakan satu kali saja',
            'Saat tidak tahu tugas apa yang sedang dikerjakan',
            'Saat komputer sedang mati',
          ],
          correctAnswer: 0,
          explanation: 'Skill mengabadikan SOP kerja berulang agar konsisten dan bisa dipakai lintas anggota tim.',
        },
        {
          id: 'm15-q5',
          question: 'Di ekosistem Google Workspace, fitur konsumen mana yang berevolusi menjadi Skills untuk keperluan kerja tim?',
          options: [
            'Gems (menjadi Skills di Gemini / Workspace Studio)',
            'Google Street View',
            'Google Translate audio saja',
            'Dino Game Chrome',
          ],
          correctAnswer: 0,
          explanation: 'Gems di Gemini berkembang menjadi Skills yang dapat dikelola bersama lewat Workspace Studio dan dipanggil via @ atau /.',
        },
      ],
    },
  },
  {
    id: 16,
    slug: 'plugin-gemini-gpt-claude',
    title: 'Plugin: Gemini, GPT, Claude',
    subtitle: 'Bundel Komposit (MCP + Skill + UI), Ekosistem Marketplace & Audit Keamanan',
    icon: 'Store',
    badge: 'Tier 2 • Modul 16',
    estimatedMinutes: 30,
    content: {
      overview: {
        tagline: 'Memahami Plugin modern sebagai paket distribusi utuh (Connector + Skill + UI/Perintah) beserta cara mengaudit keamanannya',
        description:
          'Berbeda dari plugin generasi 2023 yang sekadar membungkus REST API sederhana, Plugin modern adalah paket instalasi terpadu yang dapat menggabungkan Connector/MCP, Agent Skills (SKILL.md), hooks/perintah kustom, serta komponen antarmuka dalam satu unit siap pasang. Modul ini membandingkan katalog distribusi di ketiga vendor: Google Workspace Marketplace & Gemini CLI Extensions, Direktori Plugin/Apps ChatGPT, dan Claude Marketplace (Connectors & Plugins, Buyable Agents, Service Partners), disertai audit keamanan sebelum instalasi.',
        developer: 'Google Workspace Marketplace, OpenAI App Directory & Claude Marketplace (Diverifikasi 3 Desember 2026)',
        releaseYear: '2024 - 2026',
        keyAdvantages: [
          {
            title: 'Plugin Modern = Bundel Komposit',
            description: 'Mengemas akses data (Connector/MCP), prosedur kerja (Skills), dan perintah atau UI khusus ke dalam satu paket yang mudah dipasang atau dicabut.',
            icon: 'Store',
          },
          {
            title: 'Ekosistem Gemini: Workspace & CLI',
            description: 'Google Workspace Marketplace mendistribusikan add-on dan Skills bisnis, sementara Gemini CLI Extensions mendukung MCP, sub-agen, dan hooks.',
            icon: 'Globe',
          },
          {
            title: 'Ekosistem GPT: Plugin / App Directory',
            description: 'Paket Plugin/Apps di direktori ChatGPT membungkus Skills, MCP server, dan rendering UI interaktif bersama ekosistem Custom GPTs.',
            icon: 'LayoutGrid',
          },
          {
            title: 'Ekosistem Claude: Claude Marketplace',
            description: 'Katalog terpadu berisi 2.000+ integrasi Connectors & Plugins terverifikasi, Buyable Agents vertikal, serta Service Partners enterprise.',
            icon: 'ShieldCheck',
          },
        ],
        lessonSections: [
          {
            title: 'Tangga Keputusan Arsitektur: Prompt -> Skill -> Connector -> Plugin Komposit',
            content: `Agar tim tidak terjebak *over-engineering* membangun sistem rumit padahal masalahnya sederhana, ikuti empat anak tangga ekstensi ini secara berurutan:
1. **Prompt Terstruktur (RCTF-A / CLEAR):** Cukup untuk tugas insidental atau eksplorasi satu-dua kali tanpa file SOP tetap.
2. **Skill (\`SKILL.md\` / Custom Gem):** Naik ke lapisan ini saat SOP berulang kali dipakai lintas tim, tanpa butuh koneksi ke aplikasi eksternal.
3. **Connector (MCP / @Workspace):** Gunakan ketika AI perlu membaca data real-time atau menulis aksi terkonfirmasi ke Gmail, Drive, Slack, Jira, atau database.
4. **Plugin Modern (Bundel Komposit):** Pilih saat Anda perlu mendistribusikan satu paket lengkap sekaligus berisi **Skills + Connectors MCP + Perintah Slash/Hooks + Antarmuka UI** di *Google Workspace Marketplace*, *ChatGPT App Directory*, atau *Claude Marketplace*.`,
          },
          {
            title: 'Studi Kasus Supply-Chain Attack Ekstensi & Audit 5 Red Flags',
            content: `Saluran distribusi ekstensi tepercaya pun dapat menjadi vektor serangan (*"A trusted software channel can become an attack vector"*):
- **Insiden Nyata Supply-Chain Cursor-Claude Code (Okt-Nov 2026):** Akibat kompromi kredensial pihak ketiga, build ekstensi berbahaya sempat terdistribusi melalui marketplace (*ekstensi resmi Anthropic tidak terkompromi*), memicu risiko pencurian kredensial, akses SSH persisten, dan paparan *endpoint* bagi hingga **~5.000 pengguna** selama jendela paparan sekitar **11 jam** (sejak 29 Okt 2026).

Sebelum memasang plugin atau ekstensi pihak ketiga ke akun kerja, jalankan **Audit Izin & 5 Red Flags** (*Ethical AI* + keamanan siber):
1. **Verifikasi Penerbit Resmi:** Pastikan penerbit terverifikasi, riwayat pembaruan jelas, dan nama perintah tidak meniru plugin resmi.
2. **Cek Kesesuaian Izin (*Least Privilege*):** Jika plugin hanya bertugas merapikan notulen SOP, tolak bila ia meminta izin baca seluruh kotak masuk Gmail pribadi atau menghapus file Drive.
3. **Waspadai 5 Red Flags Vendor:** Klaim bombastis tanpa rincian tata kelola, menghindar saat ditanya uji keamanan/bias, janji dampak tanpa bukti independen, menolak demo transparan, dan menyembunyikan kebijakan penyimpanan/retensi data.`,
          },
        ],
        bestFor: [
          'Memutuskan kapan cukup memakai 1 Skill, kapan butuh Connector, dan kapan perlu mengemas menjadi Plugin utuh',
          'Mengaudit izin, penerbit, dan potensi konflik sebelum memasang plugin ke akun kantor',
          'Merancang spesifikasi paket Plugin internal untuk onboarding atau otomasi tim di Indonesia',
        ],
        uniqueCapabilities: [
          'Menjelaskan hubungan hierarkis Prompt -> Connector -> Skill -> Plugin secara jernih',
          'Membandingkan model distribusi Google, OpenAI, dan Anthropic per Desember 2026',
          'Dilengkapi Simulator Bundel Plugin & Audit Marketplace dengan deteksi izin berlebih',
        ],
      },
      interactiveReplica: {
        llmName: 'Bundel Plugin & Audit Marketplace',
        badgeText: 'Simulator Audit',
        themeColor: 'from-amber-600 to-rose-700',
        initialPrompt: 'Rakit bundel Plugin "Onboarding Karyawan" (Connector + SKILL.md + Perintah UI) lalu jalankan audit keamanan izin aksesnya.',
        simulatedResponse: 'Pilih komponen penyusun bundel Plugin di sebelah kiri, tentukan platform target, dan jalankan simulasi audit izin serta potensi konflik.',
        hotspots: [
          {
            id: 'm16-h1',
            x: 20,
            y: 25,
            title: 'Komponen Connector / MCP',
            description: 'Menentukan layanan eksternal apa yang boleh diakses oleh Plugin beserta batasan Read/Write-nya.',
            iconName: 'Link',
            tag: 'Akses Data',
          },
          {
            id: 'm16-h2',
            x: 50,
            y: 50,
            title: 'Komponen Skill (SKILL.md)',
            description: 'Menyertakan prosedur kerja baku agar alat yang dibawa Plugin dipakai sesuai aturan perusahaan.',
            iconName: 'Wand2',
            tag: 'Prosedur',
          },
          {
            id: 'm16-h3',
            x: 80,
            y: 75,
            title: 'Gerbang Audit Izin & Konflik',
            description: 'Mendeteksi jika Plugin meminta izin tulis yang tidak dibutuhkan oleh Skill atau bentrok nama perintah dengan plugin lain.',
            iconName: 'ShieldCheck',
            tag: 'Audit Marketplace',
          },
        ],
        specialControls: {
          type: 'matrix-lab',
          title: 'Simulator Bundel Plugin & Audit Marketplace',
          description: 'Susun komponen Plugin (Connector + Skill + UI), jalankan audit izin akses, dan periksa apakah paket siap didistribusikan ke tim.',
        },
      },
      promptingGuide: {
        llmName: 'Tata Kelola Plugin Tim',
        summary: 'Sebelum memasang plugin pihak ketiga, periksa siapa penerbitnya, izin apa yang diminta, dan apakah organisasi benar-benar butuh kemampuan tulis penuh.',
        bestPractices: [
          'Gunakan aturan praktis: butuh gaya/SOP saja -> buat Skill; butuh tarik data baru -> tambah Connector; butuh distribusi paket lengkap ke banyak pengguna -> kemas jadi Plugin.',
          'Tolak atau audit ulang plugin yang meminta izin akses email atau hapus file jika tugas utamanya hanya membaca kalender.',
          'Lakukan tinjauan berkala tiap kuartal untuk mencabut plugin yang sudah tidak dipakai anggota tim.',
        ],
        tips: [
          {
            title: 'Checklist 4 Poin Sebelum Menyetujui Plugin Baru di Tim',
            featureName: 'Security Governance',
            badge: 'Audit IT/Tim',
            promptExample: 'Buat lembar tinjauan pemasangan Plugin AI untuk tim kami dengan 4 kolom cek wajib: (1) Penerbit terverifikasi atau internal, (2) Izin Read vs Write yang diminta, (3) Kesesuaian dengan UU PDP, (4) Prosedur cabut akses jika tidak dipakai.',
            explanation: 'Prosedur singkat 4 poin mencegah penumpukan plugin berisiko di ruang kerja tim.',
            proTip: 'Utamakan plugin terverifikasi dari marketplace resmi platform atau yang dikembangkan langsung oleh tim internal.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Evolusi Plugin Modern',
          question: 'Apa perbedaan utama antara plugin generasi awal (2023) dengan Plugin di ekosistem Gemini, ChatGPT, dan Claude saat ini?',
          options: [
            'Plugin modern dapat membungkus bundel lengkap berisi Skills (SKILL.md), Connectors/MCP, hooks/perintah, dan komponen UI dalam satu paket terkelola',
            'Plugin modern tidak mendukung integrasi API sama sekali',
            'Plugin modern hanya berjalan tanpa koneksi ke akun pengguna',
            'Plugin modern hanya berupa gambar ikon statis tanpa fungsi',
          ],
          correctAnswer: 0,
          explanation: 'Plugin masa kini berfungsi sebagai unit distribusi komposit untuk Skills, server MCP/Connector, dan UI.',
        },
        replica: {
          title: 'Cek Simulator: Audit Least Privilege',
          question: 'Sebuah plugin "Pembuat Ringkasan Kalender Rapat" meminta izin Read+Write ke seluruh Google Drive dan izin mengirim email otomatis. Keputusan audit mana yang benar?',
          options: [
            'Menolak atau membatasi izin karena plugin meminta hak akses berlebihan (over-privileged) di luar fungsi kalendernya',
            'Langsung menyetujui untuk seluruh direksi tanpa membaca daftar izin',
            'Membagikan API key admin agar plugin bekerja lebih cepat',
            'Menghapus seluruh file kalender terlebih dahulu',
          ],
          correctAnswer: 0,
          explanation: 'Plugin harus mematuhi prinsip least privilege: hanya meminta akses yang benar-benar diperlukan oleh SOP di dalamnya.',
        },
        prompting: {
          title: 'Cek Praktik: Memilih Skill vs Connector vs Plugin',
          question: 'Jika tim Anda hanya ingin menstandarkan format penulisan artikel blog tanpa menghubungkan aplikasi eksternal apa pun, solusi paling ringan adalah:',
          options: [
            'Cukup membuat satu Skill (SKILL.md / Gemini Skill), tidak perlu membangun server Connector atau Plugin penuh',
            'Membangun server database eksternal baru dari nol',
            'Memasang 10 plugin pihak ketiga sekaligus',
            'Membeli server GPU sendiri',
          ],
          correctAnswer: 0,
          explanation: 'Prinsip kesederhanaan: jangan membungkus sesuatu menjadi Plugin penuh bila satu berkas Skill sudah menyelesaikan masalah.',
        },
      },
      quiz: [
        {
          id: 'm16-q1',
          question: 'Komponen apa saja yang biasanya dikemas bersama dalam sebuah bundel Plugin AI modern?',
          options: [
            'Kombinasi Connector/MCP, Agent Skills (SKILL.md), perintah/hooks, dan/atau komponen antarmuka UI dalam satu paket instalasi',
            'Hanya satu kalimat salam pembuka',
            'Hanya wallpaper desktop tanpa kode atau instruksi',
            'Hanya kabel jaringan fisik',
          ],
          correctAnswer: 0,
          explanation: 'Plugin menyatukan akses data (MCP/Connector), pengetahuan prosedur (Skills), dan antarmuka/perintah.',
        },
        {
          id: 'm16-q2',
          question: 'Tiga jalur utama yang tersedia di Claude Marketplace (diverifikasi Desember 2026) adalah:',
          options: [
            'Connectors & Plugins (2.000+ integrasi MCP/Skills), Buyable Agents vertikal, dan Service Partners',
            'Toko buku bekas, layanan pesan antar makanan, dan penyewaan mobil',
            'Hanya font huruf dan stiker chat',
            'Hanya game puzzle offline',
          ],
          correctAnswer: 0,
          explanation: 'Claude Marketplace mengelompokkan integrasi MCP/Plugins, agen siap pakai vertikal, serta mitra implementasi enterprise.',
        },
        {
          id: 'm16-q3',
          question: 'Pada ekosistem Gemini, di mana distribusi paket untuk bisnis dan ekstensi teknis pengembang masing-masing berada?',
          options: [
            'Google Workspace Marketplace untuk add-on/skills bisnis dan Gemini CLI Extensions (MCP, commands, sub-agents, hooks) untuk developer',
            'Semua dikelola melalui aplikasi pemutar musik',
            'Hanya melalui file teks di desktop tanpa direktori resmi',
            'Gemini tidak mendukung ekstensi maupun marketplace',
          ],
          correctAnswer: 0,
          explanation: 'Google menyediakan jalur Google Workspace Marketplace bagi tim bisnis dan ekstensi CLI/MCP bagi pengembang.',
        },
        {
          id: 'm16-q4',
          question: 'Apa tanda bahaya paling jelas saat mengaudit plugin pihak ketiga sebelum memasangnya ke ruang kerja tim?',
          options: [
            'Plugin meminta izin baca/tulis atau hapus data luas yang tidak ada hubungannya dengan deskripsi tugasnya serta penerbit tidak jelas',
            'Plugin memiliki dokumentasi cara pakai yang rapi',
            'Plugin hanya meminta izin baca pada satu folder spesifik sesuai tugasnya',
            'Plugin dapat dinonaktifkan dengan mudah oleh admin',
          ],
          correctAnswer: 0,
          explanation: 'Permintaan izin berlebih dan penerbit tidak tepercaya merupakan risiko kebocoran dan kerusakan data.',
        },
        {
          id: 'm16-q5',
          question: 'Urutan keputusan yang paling tepat agar tidak over-engineering saat memperluas kemampuan AI tim adalah:',
          options: [
            'Prompt jelas -> Skill (jika SOP berulang) -> Connector (jika butuh data/aksi luar) -> Plugin (jika perlu distribusi paket lengkap ke tim)',
            'Langsung buat Plugin raksasa sebelum menguji satu prompt pun',
            'Pasang semua plugin populer lalu cari tahu fungsinya belakangan',
            'Hindari dokumentasi izin akses',
          ],
          correctAnswer: 0,
          explanation: 'Memulai dari lapisan paling sederhana menghemat waktu pemeliharaan dan mengurangi permukaan risiko.',
        },
      ],
    },
  },
  {
    id: 17,
    slug: 'lanskap-ai-terkini',
    title: 'Lanskap AI Terkini',
    subtitle: 'Muse AI, Google Flow, Qwen, Antigravity, Duck.ai, Hugging Face & OpenRouter',
    icon: 'Globe',
    badge: 'Tier 2 • Modul 17',
    estimatedMinutes: 35,
    content: {
      overview: {
        tagline: 'Memetakan ekosistem AI terbaru di luar trio utama dan memilih kombinasi model berdasarkan privasi, media, biaya, dan kontrol',
        description:
          'Dunia AI tidak berhenti pada Gemini, ChatGPT, dan Claude. Modul ini memetakan tujuh pilar lanskap AI terkini (diverifikasi Desember 2026): Muse AI dari Meta (agen otonom di atas Secure Virtual Machine beserta Muse Image/Video), Google Flow (studio video sinematik berbasis Veo & Gemini Omni), Google Antigravity (IDE dan ekosistem pengembang multi-agen hingga Antigravity 2.0), Duck.ai (chat privasi nol-retensi dari DuckDuckGo), keluarga model terbuka Qwen (Alibaba Qwen3 & Qwen-Coder), cara membaca tren model terlaris di Hugging Face, serta metrik trafik token langsung di OpenRouter.',
        developer: 'Meta, Google, Alibaba, DuckDuckGo, Hugging Face & OpenRouter (Diverifikasi 3 Desember 2026)',
        releaseYear: '2025 - 2026',
        keyAdvantages: [
          {
            title: 'Muse AI (Meta) & Google Flow',
            description: 'Muse AI menjalankan tugas multi-langkah dalam Secure VM dengan peramban privat serta Muse Image/Video; Google Flow adalah studio produksi video sinematik.',
            icon: 'Video',
          },
          {
            title: 'Google Antigravity & Duck.ai',
            description: 'Antigravity (hingga 2.0) mengorkestrasi agen coding paralel, subagents, dan browser testing; Duck.ai menawarkan chat AI anonim nol-retensi.',
            icon: 'Terminal',
          },
          {
            title: 'Qwen (Alibaba) & Ekosistem Hugging Face Hub',
            description: 'Keluarga open-weights Qwen (Qwen2.5/Qwen3, Qwen-Coder, dan hybrid thinking) menonjol di Hugging Face Hub yang per November 2026 menampung lebih dari 3,21 juta model terbuka bersama keluarga populer seperti Llama, Mistral, Gemma, dan Phi, serta model utilitas RAG (embedding & reranker).',
            icon: 'Cpu',
          },
          {
            title: 'OpenRouter & Peringkat Token Nyata',
            description: 'Router API terpadu lintas ratusan model dengan fallback otomatis; trafik nyatanya didominasi model flash hemat biaya untuk otomasi dan model frontier untuk penalaran berat.',
            icon: 'Coins',
          },
        ],
        lessonSections: [
          {
            title: 'Matriks Pemilihan 7+ Platform Lanskap Terkini (Privasi, Media, Agen & Biaya)',
            content: `Tidak ada satu model untuk semua masalah. Gunakan matriks ini untuk menghindari ketergantungan pada satu vendor (*vendor lock-in*):

| Platform / Ekosistem | Kekuatan Utama | Cocok Dipakai Saat |
| :--- | :--- | :--- |
| **Muse AI (Meta)** | Agen otonom di dalam *Secure Virtual Machine* + *Muse Image/Video*. | Menjalankan riset/otomasi web bertahap di lingkungan terisolasi privat. |
| **Google Flow** | Studio video sinematik berbasis **Veo** & Gemini Omni dengan kontrol *scene* & *timeline*. | Membuat video kampanye konsisten dari gambar *storyboard*. |
| **Google Antigravity** | IDE & orkestrasi multi-agen coding (*subagents*, paralel, *browser testing*). | Membangun fitur perangkat lunak penuh dengan verifikasi terotomasi. |
| **Duck.ai (DuckDuckGo)** | Chat AI anonim dengan kebijakan nol-retensi pelatihan model. | Bertanya cepat topik sensitif umum tanpa meninggalkan jejak riwayat akun. |
| **Qwen & Hugging Face** | Model *open-weights* (Qwen2.5/Qwen3, Qwen-Coder) + katalog utilitas RAG. | Hosting mandiri di server sendiri/VPC (kepatuhan ketat UU PDP) atau uji model terbuka. |
| **OpenRouter** | Satu API router lintas ratusan model dengan fallback otomatis & metrik trafik nyata. | Mengarahkan tugas ringan ke model *flash* murah dan tugas berat ke model *frontier*. |`,
          },
          {
            title: 'Praktik Lanskap Terkini: Google Flow, Pomelli, Hugging Face Hub & AI Lokal',
            content: `Melengkapi tujuh pilar utama modul ini, berikut beberapa catatan praktis ekosistem terbuka & lokal:
- **Alur Video Terkontrol di Google Flow:** Masalah umum video AI panjang (adegan loncat, visual tidak sinkron dengan narasi, gaya antar-scene berubah) diatasi dengan 4 langkah: buka **Google Flow -> New Project** -> masukkan **Prompt + Screenshot Visual** per *scene* dari storyboard -> atur *setting* output -> susun transisi di *Timeline Editing*.
- **Google Pomelli (\`labs.google.com/pomelli\`):** Alat eksperimental untuk membangun *Business DNA* aset visual merek hingga turunan video/animasi (**Veo 3.1** dan model gambar **Nano Banana**).
- **Ekosistem Komunitas & Terbuka:** Per November 2026, **Hugging Face Hub** mencatat **3.214.434 model** berbagai tipe (dengan nama populer seperti *Llama-3-8B-Instruct*, *Mistral-7B-Instruct-v0.3*, *gemma-2-9b-it*, *Qwen2.5-7B-Instruct*, dan *Phi-3-mini-4k-instruct*). Untuk eksperimen komunitas atau komputasi terdistribusi, dikenal pula platform seperti **AI Horde** (GPU relawan terdesentralisasi, dengan catatan keandalan & kecepatan bergantung pada node komunitas). Sedangkan untuk menjalankan model terbuka secara lokal di laptop/jaringan instansi, gunakan aplikasi seperti **Atomic Chat** atau **LM Studio** dengan **7 aturan pilot lokal aman** (perangkat disetujui, model terverifikasi lisensinya, uji data publik terlebih dulu, kunci akses API lokal, pantau log & cadangan, uji mutu, dan siapkan rencana *rollback*).`,
          },
        ],
        bestFor: [
          'Menghindari ketergantungan pada satu vendor tunggal (vendor lock-in)',
          'Memilih alat tepat guna untuk video kreatif, coding multi-agen, chat privat tanpa jejak, atau API hemat biaya',
          'Membaca statistik unduhan Hugging Face vs peringkat penggunaan token OpenRouter tanpa salah kaprah',
        ],
        uniqueCapabilities: [
          'Membedakan "banyak diunduh di Hugging Face" (sering kali embedding/utilitas RAG & open-weights) vs "tertinggi trafik token di OpenRouter"',
          'Menghubungkan Duck.ai dan model lokal Qwen dengan kebutuhan kepatuhan privasi data UU PDP',
          'Dilengkapi Simulator Navigator Model & Platform Selector berbasis kasus nyata',
        ],
      },
      interactiveReplica: {
        llmName: 'Navigator Model & Platform Selector',
        badgeText: 'Simulator Lanskap',
        themeColor: 'from-indigo-600 to-fuchsia-700',
        initialPrompt: 'Pilih profil kebutuhan (Privasi nol-retensi, Video promosi, Agen VM otonom, Coding multi-agen, atau API ribuan dokumen berbiaya hemat).',
        simulatedResponse: 'Jalankan selector kasus di sebelah kiri untuk membandingkan rekomendasi utama, cadangan, trade-off biaya, dan tingkat privasi data.',
        hotspots: [
          {
            id: 'm17-h1',
            x: 18,
            y: 25,
            title: 'Agen & Media Khusus',
            description: 'Muse AI untuk agen tugas VM privat, Google Flow untuk video sinematik, dan Antigravity untuk IDE multi-agen.',
            iconName: 'Video',
            tag: 'Platform Khusus',
          },
          {
            id: 'm17-h2',
            x: 50,
            y: 50,
            title: 'Privasi & Open-Weights',
            description: 'Duck.ai memberi anonimitas nol-retensi; Qwen di Hugging Face memberi kebebasan hosting mandiri.',
            iconName: 'ShieldCheck',
            tag: 'Kontrol Data',
          },
          {
            id: 'm17-h3',
            x: 82,
            y: 75,
            title: 'Routing Biaya di OpenRouter',
            description: 'Gunakan model flash berbiaya rendah untuk trafik tinggi dan arahkan tugas tersulit ke model frontier.',
            iconName: 'Coins',
            tag: 'Efisiensi API',
          },
        ],
        specialControls: {
          type: 'matrix-lab',
          title: 'Simulator Navigator Model & Platform Selector',
          description: 'Masukkan profil kebutuhan bisnis/teknis untuk mencocokkannya dengan Muse AI, Google Flow, Qwen, Antigravity, Duck.ai, Hugging Face, dan OpenRouter.',
        },
      },
      promptingGuide: {
        llmName: 'Strategi Multi-Model 2026',
        summary: 'Pilih model bukan dari mana yang paling ramai dibicarakan, melainkan berdasarkan empat kriteria: jenis keluaran, sensitivitas data, latensi, dan biaya per juta token.',
        bestPractices: [
          'Gunakan Duck.ai atau model open-weight mandiri (seperti Qwen) saat mengolah teks sensitif yang tidak boleh meninggalkan kendali privasi ketat.',
          'Saat membangun sistem otomasi bervolume tinggi via OpenRouter, uji apakah model kelas flash sudah memenuhi standar akurasi sebelum membayar model frontier.',
          'Jangan terkecoh angka unduhan total di Hugging Face: cek apakah model tersebut model embedding/reranker infrastruktur RAG atau model chat.',
        ],
        tips: [
          {
            title: 'Merancang Stack AI Hibrida Hemat Biaya untuk Startup Indonesia',
            featureName: 'Multi-Model Routing',
            badge: 'Arsitektur',
            promptExample: 'Bandingkan pembagian tugas ini untuk startup kami:\n1. Ekstraksi 5.000 deskripsi produk harian -> model Flash lewat OpenRouter dengan fallback otomatis.\n2. Video iklan pendek -> Google Flow.\n3. Orkestrasi pengembangan fitur aplikasi -> Google Antigravity IDE.\n4. Tanya-jawab cepat teks non-publik -> Duck.ai.\nBerikan alasan biaya dan privasi tiap pilihan.',
            explanation: 'Pendekatan hibrida menempatkan setiap alat sesuai kekuatan spesifiknya dan menghindari pemborosan anggaran API.',
            proTip: 'Selalu pasang batas anggaran (budget guard) dan fallback model saat memakai router API seperti OpenRouter.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Hugging Face vs OpenRouter',
          question: 'Mengapa daftar model dengan unduhan terbanyak di Hugging Face sering didominasi model ringan seperti embedding atau reranker (mis. all-MiniLM-L6-v2), bukan hanya model chat raksasa?',
          options: [
            'Karena model embedding, tokenizer, dan reranker dipanggil terus-menerus oleh jutaan pipeline RAG dan sistem pencarian otomatis setiap kali aplikasi berjalan',
            'Karena model chat raksasa dilarang diunggah ke Hugging Face',
            'Karena Hugging Face hanya mengizinkan file di bawah 1 KB',
            'Karena pengembang mengunduh model embedding sebagai wallpaper layar',
          ],
          correctAnswer: 0,
          explanation: 'Metrik unduhan Hugging Face mencerminkan pemakaian infrastruktur RAG/pipeline otomatis, sedangkan OpenRouter mengukur volume token API aktif.',
        },
        replica: {
          title: 'Cek Simulator: Memilih Platform Tepat Guna',
          question: 'Jika Anda hanya butuh menguji sebuah prompt teks dengan cepat secara anonim tanpa menyimpan riwayat chat dan tanpa melatih ulang model, layanan mana yang dirancang khusus untuk itu?',
          options: [
            'Duck.ai (DuckDuckGo) dengan kebijakan nol-retensi dan anonimisasi prompt',
            'Google Flow studio video sinematik',
            'Editor teks tanpa dukungan model AI',
            'Forum komentar publik media sosial',
          ],
          correctAnswer: 0,
          explanation: 'Duck.ai memberi akses ke model-model ternama di balik lapisan privasi nol-retensi data.',
        },
        prompting: {
          title: 'Cek Praktik: Strategi OpenRouter Flash vs Frontier',
          question: 'Mengapa model varian "Flash" berbiaya rendah sering mendominasi volume token harian di OpenRouter?',
          options: [
            'Karena alur otomasi dan agen coding mengirim permintaan berfrekuensi sangat tinggi sehingga membutuhkan kecepatan tinggi dan biaya per token serendah mungkin',
            'Karena model Flash selalu lebih lambat daripada model lain',
            'Karena OpenRouter melarang penggunaan model berbayar premium',
            'Karena model Flash tidak memerlukan prompt sama sekali',
          ],
          correctAnswer: 0,
          explanation: 'Trafik otomasi skala besar memprioritaskan rasio kecepatan dan biaya, sementara tugas penalaran berat diarahkan ke model frontier.',
        },
      },
      quiz: [
        {
          id: 'm17-q1',
          question: 'Apa ciri arsitektur utama dari platform agen personal Muse AI yang diluncurkan Meta (diverifikasi Desember 2026)?',
          options: [
            'Beroperasi di dalam Secure Virtual Machine terisolasi dengan peramban privat untuk menjalankan tugas multi-langkah dan bahkan membuat alatnya sendiri',
            'Hanya bisa menghitung penjumlahan dua angka tanpa koneksi web',
            'Merupakan sistem operasi ponsel pengganti Android',
            'Hanya berfungsi sebagai kalkulator pajak offline',
          ],
          correctAnswer: 0,
          explanation: 'Muse AI menjalankan alur kerja otonom dalam Secure VM beserta lini multimodal Muse Image dan Muse Video.',
        },
        {
          id: 'm17-q2',
          question: 'Fungsi utama platform Google Flow (berbasis Veo dan Gemini Omni) adalah:',
          options: [
            'Studio kreatif AI untuk pembuatan video sinematik, konsistensi karakter, dan penyuntingan visual berbasis percakapan',
            'Manajer basis data akuntansi pajak',
            'Router API untuk menghemat biaya token LLM teks',
            'Antivirus jaringan kantor',
          ],
          correctAnswer: 0,
          explanation: 'Google Flow ditujukan bagi kreator visual dan pembuat video untuk mengarahkan adegan serta menjaga konsistensi karakter.',
        },
        {
          id: 'm17-q3',
          question: 'Apa fokus utama Google Antigravity dalam ekosistem pengembangan perangkat lunak?',
          options: [
            'Lingkungan pengembangan (IDE, CLI, Python SDK) berbasis multi-agen untuk mengorkestrasi agen paralel, subagents, dan pengujian browser otomatis',
            'Aplikasi penyunting foto filter wajah untuk media sosial',
            'Layanan streaming film berlangganan',
            'Alat pengirim email massal pemasaran',
          ],
          correctAnswer: 0,
          explanation: 'Antigravity dirancang sebagai ekosistem IDE multi-agen untuk membangun, mengorkestrasi, dan memverifikasi perangkat lunak.',
        },
        {
          id: 'm17-q4',
          question: 'Kapan tim teknis di Indonesia memilih keluarga model open-weights seperti Alibaba Qwen (mis. Qwen3 / Qwen-Coder) dari Hugging Face?',
          options: [
            'Saat membutuhkan kontrol penuh atas bobot model (bisa di-hosting mandiri via vLLM/SGLang), penyesuaian khusus, atau mode hybrid thinking tanpa terkunci satu vendor API',
            'Saat tidak memiliki komputer maupun server cloud dan hanya ingin mengedit foto keluarga',
            'Saat ingin melarang seluruh kode program ditulis oleh komputer',
            'Saat ingin menghapus seluruh model terbuka dari internet',
          ],
          correctAnswer: 0,
          explanation: 'Model open-weights memberi kebebasan deployment lokal/privat serta performa kuat di bidang coding dan penalaran.',
        },
        {
          id: 'm17-q5',
          question: 'Keuntungan menggunakan OpenRouter saat mengembangkan aplikasi berbasis AI adalah:',
          options: [
            'Satu endpoint API terpadu untuk mengakses ratusan model lintas vendor lengkap dengan fallback otomatis dan pemantauan biaya',
            'Menjamin seluruh jawaban 100% bebas halusinasi tanpa perlu evaluasi',
            'Mengubah model teks menjadi perangkat keras fisik',
            'Menghapus kebutuhan akan API key atau autentikasi',
          ],
          correctAnswer: 0,
          explanation: 'OpenRouter mempermudah perbandingan model, perpindahan antarpenyedia, dan pengendalian biaya melalui satu integrasi API.',
        },
      ],
    },
  },
  {
    id: 18,
    slug: 'ai-for-productivity',
    title: 'AI for Productivity',
    subtitle: 'Human-in-the-Loop, Prompt Library, Otomasi Workflow & Rencana 30-60-90 Hari',
    icon: 'Trophy',
    badge: 'Tier 2 • Modul 18',
    estimatedMinutes: 35,
    content: {
      overview: {
        tagline: 'Mengubah seluruh ilmu kurikulum menjadi sistem produktivitas harian yang aman, terukur, dan berkelanjutan lewat rencana 30-60-90 hari',
        description:
          'Menggabungkan strategi produktivitas kerja harian serta prinsip inklusivitas (*AI for Accessibility & Inclusion*), modul penutup ini berfokus pada dampak kerja nyata: **Reclaim the Clock** (merebut kembali jam kerja dari beban administratif rutin) agar manusia punya lebih banyak waktu untuk keputusan strategis, empati, dan interaksi bernilai tinggi.\n\nAnda diajak memilah **Mitos vs Realita AI**, menggabungkan **RCTF-A** dengan kerangka **CLEAR** (*Context, Level/Audience, End Goal, Activity/Format, Response Tone*) dan **PREP** untuk komunikasi inklusif, merangkai otomasi kerja (NotebookLM -> Gamma hingga Gemini di Sheets + Autocrat), menjaga keseimbangan lewat cek 3 pertanyaan (**Purpose, Privacy, Design**), dan menyusun **Rencana Aksi 30-60-90 Hari**.',
        developer: 'AI Navigator Maxy Academy',
        releaseYear: '2025 - 2026',
        keyAdvantages: [
          {
            title: 'Reclaim the Clock & AI Myth vs Reality',
            description:
              'Audit 4 tugas berulang mingguan Anda untuk direbut kembali waktunya. Pegang realita batas AI (mengacu WEF Future of Jobs & kutipan Salman Khan): AI unggul dalam meringkas, menyusun draf, dan klasifikasi awal, namun **tidak bisa menggantikan empati manusia**, pertimbangan nilai etis, atau akuntabilitas keputusan.',
            icon: 'UserCheck',
          },
          {
            title: 'Pustaka Prompt: RCTF-A, CLEAR & PREP Inklusif',
            description:
              'Lengkapi RCTF-A dengan kerangka **CLEAR** (**Context, Level/Audience, End Goal, Activity/Format, Response Tone**) beserta teknik *Few-Shot*, *Iterative Prompting*, dan *Chain-of-Thought*. Saat membuat materi tim beragam atau edukasi, tambahkan struktur **PREP** (*Purpose, Role, Expectations, Parameters*) agar hasil mudah diakses semua audiens.',
            icon: 'BookOpen',
          },
          {
            title: 'Komunikasi Visual & Otomasi Workflow (Gamma + Sheets)',
            description:
              'Ubah ringkasan dokumen terverifikasi (**NotebookLM**) menjadi presentasi visual rapi dalam hitungan menit memakai **Gamma**. Untuk tugas berulang administratif, terapkan 6 kategori otomasi kerja seperti merangkai **Gemini di Google Sheets + Autocrat** guna mengirim umpan balik atau laporan PDF terstruktur otomatis.',
            icon: 'Workflow',
          },
          {
            title: 'Cek Keseimbangan & Rencana Aksi 30-60-90 Hari',
            description:
              'Cegah ketergantungan berlebih (*over-reliance*) dengan 3 cek keseimbangan: **Purpose** (masalah apa yang diselesaikan?), **Privacy** (apakah data UU PDP aman?), dan **Design** (masihkah manusia memegang kendali kreatif?). Jalankan bertahap lewat **Phase 1: Plan & Initiate (Hari 1-30)**, **Phase 2: Monitor & Adapt (Hari 31-60)**, dan **Phase 3: Evaluate & Sustain (Hari 61-90)**.',
            icon: 'Target',
          },
        ],
        lessonSections: [
          {
            title: 'Bagian 1-3: Reclaim the Clock, Myth vs Reality & Pergeseran Kerja (WEF 2025)',
            content: `> "You won't be replaced by an AI, but you might be replaced by someone using AI." (Salman Khan, Founder Khan Academy)

Langkah pertama produktivitas kerja dengan AI adalah **Reclaim the Clock**: mengidentifikasi **4 tugas berulang non-inti** yang menyita jam kerja mingguan Anda (misal pencarian info, menyusun jadwal/rencana, menulis laporan rutin, dan komunikasi berulang). Berdasarkan *Future of Jobs Report 2025* (World Economic Forum), pembagian tugas manusia-mesin bergeser cepat hingga 2030, sehingga fokusnya adalah berkolaborasi (*upskilling*) bukan bersaing melawan mesin.

Membedah **Mitos vs Realita** agar tim tidak salah langkah:
- **Mitos yang sering beredar:** AI bebas dari kesalahan, selalu terlalu mahal untuk organisasi, pasti menghilangkan sentuhan manusia, akan menyelesaikan semua masalah operasional sekaligus, selalu netral bebas bias, otomatis mempersonalisasi tanpa arahan manusia, atau pemakaiannya dianggap curang.
- **Apa yang BISA vs TIDAK BISA dilakukan AI:** AI unggul mengotomasi tugas administratif, menyusun draf awal, mengorganisasi teks, meringkas dokumen, serta memberi ide kerangka. Sebaliknya, **AI TIDAK BISA** berpikir/merasakan konteks kemanusiaan secara sadar, beradaptasi spontan terhadap dinamika emosional manusia di ruangan, maupun berinovasi memakai intuisi, empati, dan pengalaman hidup.`,
          },
          {
            title: 'Bagian 4: Kerangka CLEAR, Teknik Lanjutan & PREP Inklusif',
            content: `Selain formula **RCTF-A**, Anda dapat memakai kerangka **CLEAR** untuk mengubah prompt samar menjadi perintah terarah:
- **C - Context:** Latar belakang proyek atau situasi kerja.
- **L - Level / Audience:** Untuk siapa output ditujukan dan tingkat keahlian pembacanya.
- **E - End Goal:** Tujuan akhir yang ingin dicapai.
- **A - Activity / Format:** Jenis dan struktur keluaran (daftar, tabel, ringkasan, rubrik).
- **R - Response Tone:** Gaya penyampaian (profesional, empatik, ringkas).

Perkuat dengan tiga teknik lanjutan berikut: **Few-Shot Prompting** (beri 2 contoh gaya/format agar tidak generik), **Iterative Prompting** (revisi bertahap seperti dialog: *"persingkat dan hapus jargon teknis"*), dan **Chain-of-Thought** (*"berpikir langkah demi langkah"* untuk alur logika rumit). Saat menyusun materi lintas peserta yang beragam, gunakan pula prinsip **Universal Design** dan kerangka **PREP** (**Purpose, Role, Expectations, Parameters**) dari modul *AI for Accessibility & Inclusion* guna menembus empat hambatan aksesibilitas (**Fisik, Kognitif, Budaya & Bahasa, Digital**).`,
          },
          {
            title: 'Bagian 5-6: Komunikasi Visual (Gamma) & 6 Kategori Otomasi + Gemini Sheets',
            content: `Setelah materi selesai disusun dengan akurat, tingkatkan kejelasannya:
1. **Presentasi Visual dengan Gamma (5 Langkah):** Hindari slide penuh teks padat. Siapkan kerangka terstruktur (bisa dari ringkasan terverifikasi **NotebookLM**) -> impor atau tempel ke **Gamma** -> biarkan AI membuat kartu slide awal -> sesuaikan tema, tata letak, dan ilustrasi -> ekspor menjadi dek/PDF siap presentasi.
2. **6 Kategori Alat Otomasi Produktivitas:** (a) *Task Automation* lintas aplikasi, (b) *Review & Feedback Tools*, (c) *Data Visualization & Report Automation*, (d) *Email & Communication Automation*, (e) *Document Creation* (sertifikat/kontrak berbasis template), dan (f) *Project Management Automation*.
3. **Contoh Alur Nyata: Gemini in Google Sheets + Autocrat:** Gunakan formula AI/Gemini di dalam **Google Sheets** untuk menganalisis baris capaian kerja atau belajar setiap individu menjadi 1-2 kalimat apresiasi/umpan balik personal -> periksa kolomnya oleh manusia -> gunakan add-on **Autocrat** untuk menggabungkan nama dan catatan tersebut ke template Google Docs/Slides menjadi PDF individual yang terkirim otomatis lewat email.`,
          },
          {
            title: 'Bagian 7-8: Cek Keseimbangan (3 Pertanyaan) & Rencana Aksi 30-60-90 Hari',
            content: `Agar efisiensi tidak berubah menjadi ketergantungan berbahaya (*over-reliance* saat AI berhalusinasi, menyederhanakan masalah rumit, atau kehilangan konteks budaya), terapkan **3 Pertanyaan Evaluasi Keseimbangan** dan hindari **3 Kesalahan Umum** (menyalin tanpa mengecek, berhenti di satu prompt pertama, atau enggan bereksperimen):
1. **Purpose:** Pekerjaan spesifik apa yang terbantu oleh alat ini?
2. **Privacy:** Data apa yang dikumpulkan dan bagaimana kepatuhannya terhadap UU PDP?
3. **Design:** Siapa pembuat alatnya dan apakah hasilnya tetap menjaga kendali kritis manusia?

Tutup adopsi Anda dengan **Peta Jalan Implementasi 30-60-90 Hari**:

| Fase | Fokus Utama | Langkah Aksi Terukur |
| :--- | :--- | :--- |
| **Phase 1 (Hari 1-30)** | **Plan & Initiate** | Pilih 3-4 tugas rutin berupaya tinggi (*Reclaim the Clock*), pilih alat aman & kerangka RCTF-A/CLEAR, perkirakan target penghematan jam kerja, lalu mulai uji coba skala kecil. |
| **Phase 2 (Hari 31-60)** | **Monitor & Adapt** | Ukur waktu penghematan bersih (dikurangi waktu verifikasi manusia) serta mutu output, identifikasi kendala, dan perbaiki prompt/workflow menjadi **Prompt Library / SKILL.md** tim. |
| **Phase 3 (Hari 61-90)** | **Evaluate & Sustain** | Tetapkan metrik keberhasilan jangka panjang, standarisasi workflow terbaik agar bebas insiden privasi, dan bagikan praktik baiknya kepada seluruh tim. |`,
          },
        ],
        bestFor: [
          'Pendidik, manajer tim, pekerja profesional, dan pemilik usaha yang ingin merebut kembali waktu dari kerja administratif rutin',
          'Menggabungkan kerangka RCTF-A, CLEAR, dan PREP (aksesibilitas) menjadi Prompt Library tim',
          'Menerapkan transformasi kerja terukur dalam 3 fase (30-60-90 hari) sambil menjaga kendali manusia dan kepatuhan UU PDP',
        ],
        uniqueCapabilities: [
          'Menguasai kerangka produktivitas lengkap: audit 4 tugas, Myth vs Reality, CLEAR, Gamma, Sheets+Autocrat, hingga 30-60-90 Day Plan',
          'Memasukkan 3 cek keseimbangan (Purpose, Privacy, Design) guna mencegah hilangnya kemampuan berpikir kritis akibat over-reliance',
          'Dilengkapi Simulator Perancang Workflow & Rencana 30-60-90 Hari yang dapat diekspor ke Markdown',
        ],
      },
      interactiveReplica: {
        llmName: 'Perancang Workflow & Rencana 30-60-90 Hari',
        badgeText: 'Simulator Strategi',
        themeColor: 'from-amber-500 to-emerald-600',
        initialPrompt: 'Masukkan 3 tugas rutin mingguan Anda, tentukan risiko datanya, pilih alat AI, dan susun Rencana Aksi 30-60-90 Hari.',
        simulatedResponse: 'Gunakan perancang di sebelah kiri untuk memetakan alur kerja human-in-the-loop dan mengekspor rencana 30-60-90 hari Anda dalam format Markdown.',
        hotspots: [
          {
            id: 'm18-h1',
            x: 20,
            y: 25,
            title: 'Seleksi Tugas Mingguan',
            description: 'Pilih pekerjaan berulang berdurasi lama yang bersifat administratif (draf, klasifikasi, umpan balik, dokumentasi).',
            iconName: 'Workflow',
            tag: 'Audit Tugas',
          },
          {
            id: 'm18-h2',
            x: 50,
            y: 50,
            title: 'Kontrol Human-in-the-Loop & UU PDP',
            description: 'Setiap alur kerja wajib mencantumkan titik cek akurasi manusia dan langkah sanitasi data sensitif.',
            iconName: 'ShieldCheck',
            tag: 'Guardrail',
          },
          {
            id: 'm18-h3',
            x: 80,
            y: 75,
            title: 'Ekspor Blueprint 30-60-90 Hari',
            description: 'Susun target bertahap dari kebiasaan individu hingga berbagi template dan Skill ke seluruh tim.',
            iconName: 'Target',
            tag: 'Rencana Aksi',
          },
        ],
        specialControls: {
          type: 'productivity-planner',
          title: 'Simulator Perancang Workflow & Rencana 30-60-90 Hari',
          description: 'Petakan 3 tugas rutin mingguan, cek risiko UU PDP & titik kontrol manusia, lalu hasilkan blueprint workflow dan rencana 30-60-90 hari.',
        },
      },
      promptingGuide: {
        llmName: 'Produktivitas AI Berkelanjutan',
        summary: 'Produktivitas sejati bukan seberapa banyak prompt yang Anda tulis, melainkan seberapa konsisten alur kerja Anda menghasilkan mutu tinggi dengan risiko data minimal.',
        bestPractices: [
          'Mulai dari 1-2 tugas administratif yang paling memakan waktu tiap minggu (mis. ringkas rapat atau draf umpan balik), bukan mengubah seluruh pekerjaan sekaligus.',
          'Ukur dampak secara jujur: catat durasi pengerjaan manual sebelum memakai AI vs sesudah ditambah waktu verifikasi manusia.',
          'Dokumentasikan template RCTF-A atau SKILL.md terbaik Anda di tempat yang mudah diakses tim.',
        ],
        tips: [
          {
            title: 'Menyusun Umpan Balik Formatif & Laporan Berkala dengan Human-in-the-Loop',
            featureName: 'Workflow Produktivitas',
            badge: 'Produktivitas AI',
            promptExample: '[ROLE]: Asisten penyusun umpan balik pembelajaran yang suportif dan jelas.\n[CONTEXT]: Catatan kekuatan dan area perbaikan 5 peserta (sudah memakai kode [Peserta-A..E] tanpa nama asli).\n[TASK]: Ubah catatan poin kasar menjadi 2 paragraf umpan balik konstruktif per kode peserta.\n[FORMAT]: Daftar bernomor per kode, maksimal 90 kata per peserta, nada membangun.\n[ACTION/AIM]: Akan ditinjau ulang dan disesuaikan secara personal oleh pengajar sebelum dikirim ke masing-masing peserta.',
            explanation: 'AI memangkas waktu merangkai kalimat administratif, sementara pengajar tetap memeriksa akurasi dan sentuhan personal tiap umpan balik.',
            proTip: 'Sisihkan 20% waktu yang berhasil dihemat untuk memeriksa kualitas dan berinteraksi langsung dengan tim atau siswa.',
          },
        ],
      },
      checkpoints: {
        overview: {
          title: 'Cek Pemahaman: Tujuan Utama AI for Productivity',
          question: 'Apa tujuan utama mendelegasikan tugas administratif ke AI?',
          options: [
            'Mengurangi beban dokumentasi rutin agar manusia memiliki lebih banyak waktu untuk keputusan strategis, kreativitas, dan interaksi bermakna',
            'Menghilangkan peran manusia sepenuhnya dari pekerjaan dan layanan',
            'Menambah jumlah rapat mingguan tim',
            'Menghapus kebutuhan akan evaluasi kualitas kerja',
          ],
          correctAnswer: 0,
          explanation: 'AI membantu memangkas pekerjaan administratif berulang sehingga manusia bisa fokus pada pekerjaan bernilai tinggi.',
        },
        replica: {
          title: 'Cek Simulator: Titik Kontrol Human-in-the-Loop',
          question: 'Ketika merancang workflow produktivitas di perancang 30-60-90 hari, elemen wajib apa yang tidak boleh hilang pada setiap alur kerja AI?',
          options: [
            'Titik verifikasi manusia (Discernment) dan perlindungan data sensitif (Diligence / UU PDP) sebelum hasil dipakai',
            'Penghapusan seluruh catatan sumber dokumen',
            'Pengiriman email otomatis ke seluruh klien tanpa dibaca dulu',
            'Penambahan jargon AI di setiap kalimat laporan',
          ],
          correctAnswer: 0,
          explanation: 'Otomasi tanpa titik kontrol manusia dan privasi hanya mempercepat penyebaran kesalahan.',
        },
        prompting: {
          title: 'Cek Praktik: Tahapan Rencana 30-60-90 Hari',
          question: 'Urutan fokus paling realistis dalam Rencana Aksi 30-60-90 Hari adopsi AI di tempat kerja adalah:',
          options: [
            '30 hari: uji coba aman tugas rutin & bangun Prompt Library -> 60 hari: standarisasi Skill/template bersama tim -> 90 hari: evaluasi dampak waktu, mutu, dan kepatuhan',
            '30 hari: pecat semua staf -> 60 hari: hapus SOP -> 90 hari: beli printer baru',
            'Langsung serahkan seluruh keputusan keuangan perusahaan pada hari pertama tanpa uji coba',
            'Menunggu 90 hari tanpa mencoba satu alat pun',
          ],
          correctAnswer: 0,
          explanation: 'Adopsi bertahap menurunkan risiko kegagalan dan memastikan tim benar-benar merasakan manfaat terukur.',
        },
      },
      quiz: [
        {
          id: 'm18-q1',
          question: 'Apa arti konsep "Human-in-the-Loop" dalam alur kerja AI for Productivity?',
          options: [
            'Manusia tetap terlibat aktif menentukan pendelegasian, memeriksa akurasi hasil, dan menyetujui keputusan akhir sebelum diterapkan',
            'Manusia tidak boleh melihat hasil AI sama sekali',
            'AI dipaksa menunggu manusia mengetikkan setiap huruf secara manual',
            'Karyawan duduk melingkar di sekitar server',
          ],
          correctAnswer: 0,
          explanation: 'Human-in-the-loop memastikan akuntabilitas dan kualitas tetap berada di bawah kendali manusia.',
        },
        {
          id: 'm18-q2',
          question: 'Tugas kantor atau pendidikan manakah yang paling tepat diprioritaskan untuk dibantu AI pada 30 hari pertama?',
          options: [
            'Tugas administratif berulang seperti merangkum notulen rapat, membuat kerangka materi/kuis, dan menyusun draf template komunikasi',
            'Menandatangani persetujuan kontrak hukum bernilai miliaran rupiah tanpa dibaca',
            'Memproses data rekam medis pasien di akun publik gratis',
            'Menentukan pemutusan hubungan kerja tanpa diskusi manusia',
          ],
          correctAnswer: 0,
          explanation: 'Memulai dari tugas administratif berisiko rendah memberi penghematan waktu cepat sambil melatih kebiasaan audit.',
        },
        {
          id: 'm18-q3',
          question: 'Bagaimana cara mengukur secara objektif bahwa alur kerja AI benar-benar meningkatkan produktivitas tim Anda?',
          options: [
            'Membandingkan total waktu pengerjaan + waktu verifikasi manusia serta tingkat kesalahan hasil sebelum dan sesudah memakai workflow AI',
            'Menghitung seberapa banyak gambar hiasan yang dihasilkan',
            'Mengukur panjang kalimat prompt dalam kilometer',
            'Mengandalkan perasaan tanpa mencatat perubahan durasi atau mutu',
          ],
          correctAnswer: 0,
          explanation: 'Evaluasi produktivitas harus menghitung waktu verifikasi dan mutu hasil, bukan sekadar kecepatan menghasilkan draf mentah.',
        },
        {
          id: 'm18-q4',
          question: 'Pada fase hari ke-60 dalam Rencana Aksi 30-60-90 Hari, langkah apa yang membuat manfaat AI dirasakan seluruh tim?',
          options: [
            'Mengubah prompt terbaik menjadi Prompt Library atau SKILL.md bersama lengkap dengan aturan privasi dan checklist audit mutu',
            'Menyembunyikan prompt yang berhasil agar rekan kerja lain tidak tahu',
            'Mematikan seluruh kontrol privasi data',
            'Menghapus seluruh dokumentasi workflow',
          ],
          correctAnswer: 0,
          explanation: 'Berbagi pustaka prompt dan Skill teruji menyamakan standar mutu lintas anggota tim.',
        },
        {
          id: 'm18-q5',
          question: 'Integrasi alat mana yang paling tepat untuk alur: mengolah 3 dokumen regulasi internal -> menyusun draf panduan tim -> meninjau paragraf tertentu?',
          options: [
            'NotebookLM untuk ringkasan bersitasi (Grounded AI), lalu dipindahkan ke Canvas/Artifacts untuk penyuntingan terarah sebelum disetujui manusia',
            'Generator video sinematik untuk membuat teks regulasi',
            'Mengunggah dokumen rahasia ke forum tanya-jawab publik',
            'Menghapus seluruh dokumen sumber dan menebak isinya dari nol',
          ],
          correctAnswer: 0,
          explanation: 'Menggabungkan keunggulan Grounded AI dan ruang kerja penyuntingan terarah menghasilkan dokumen akurat yang mudah dipoles.',
        },
      ],
    },
  },
];
