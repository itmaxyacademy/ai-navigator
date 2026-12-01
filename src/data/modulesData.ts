import { CourseModule } from '../types';

export const MODULES_DATA: CourseModule[] = [
  {
    "id": 1,
    "slug": "prompting-rctf",
    "title": "Teknik Prompting RCTF",
    "subtitle": "Kuasai Formula Role, Context, Task, & Format",
    "icon": "Sparkles",
    "badge": "Dasar Utama",
    "estimatedMinutes": 10,
    "content": {
      "overview": {
        "tagline": "Empat bagian prompt yang membuat jawaban AI lebih tepat sasaran",
        "description": "Model bahasa besar (LLM) menjawab berdasarkan teks yang Anda kirim. Prompt yang samar menghasilkan jawaban yang samar. RCTF adalah kerangka sederhana dari komunitas pengguna AI: tulis Role, Context, Task, dan Format agar model tahu siapa yang berbicara, untuk siapa, apa yang dikerjakan, dan seperti apa hasil akhirnya.",
        "developer": "Praktik komunitas (bukan produk satu vendor)",
        "releaseYear": "Sejak chatbot LLM dipakai luas",
        "keyAdvantages": [
          {
            "title": "R = Role (Peran)",
            "description": "Menetapkan sudut pandang dan gaya jawaban, misalnya \"Anda adalah dosen statistik yang menjelaskan ke mahasiswa semester awal\".",
            "icon": "UserCheck"
          },
          {
            "title": "C = Context (Konteks)",
            "description": "Memberi latar belakang yang tidak bisa ditebak model: siapa audiensnya, tujuan, data yang tersedia, dan batasan yang berlaku.",
            "icon": "FileText"
          },
          {
            "title": "T = Task (Tugas)",
            "description": "Satu perintah dengan kata kerja jelas, misalnya \"Tulis 5 judul email penawaran\" dan bukan \"Bantu soal email\".",
            "icon": "Target"
          },
          {
            "title": "F = Format (Format Output)",
            "description": "Bentuk hasil yang Anda butuhkan: tabel 3 kolom, maksimal 100 kata, daftar bernomor, atau email formal.",
            "icon": "Layout"
          }
        ],
        "bestFor": [
          "Tugas harian yang sering diulang, seperti email, ringkasan, dan draf laporan",
          "Mengurangi bolak-balik revisi karena jawaban pertama terlalu umum",
          "Menyusun template prompt yang bisa dipakai rekan satu tim"
        ],
        "uniqueCapabilities": [
          "Berlaku di ChatGPT, Claude, Gemini, dan LLM lain karena hanya mengatur isi teks prompt",
          "Mudah dicek: jika hasil kurang pas, Anda tahu bagian mana yang perlu diperjelas",
          "Bisa dikombinasikan dengan contoh (few-shot) dan permintaan penalaran bertahap"
        ]
      },
      "interactiveReplica": {
        "llmName": "RCTF Interactive Prompt Builder",
        "badgeText": "Simulator Framework",
        "themeColor": "from-amber-500 to-orange-600",
        "initialPrompt": "[ROLE]: Anda adalah dosen pengantar teknologi informasi.\n[CONTEXT]: Pembaca adalah mahasiswa semester 1 yang belum pernah memakai AI.\n[TASK]: Jelaskan apa itu LLM.\n[FORMAT]: Dua poin, masing-masing satu kalimat, satu poin memakai analogi sehari-hari.",
        "simulatedResponse": "1. LLM adalah program yang dilatih dengan teks dalam jumlah sangat besar sehingga bisa menyusun kalimat yang masuk akal sebagai jawaban atas pertanyaan.\n2. Analogi: seperti fitur saran kata di keyboard ponsel, tetapi jauh lebih luas, karena ia menebak kelanjutan seluruh paragraf, bukan satu kata.",
        "hotspots": [
          {
            "id": "role-component",
            "x": 20,
            "y": 25,
            "title": "R: Role",
            "description": "Menentukan sudut pandang dan gaya bahasa jawaban. Tanpa peran, model memakai gaya generik.",
            "iconName": "User",
            "tag": "Komponen 1"
          },
          {
            "id": "context-component",
            "x": 50,
            "y": 25,
            "title": "C: Context",
            "description": "Memuat audiens, tujuan, dan batasan. Bagian ini paling sering dilewati dan paling sering menyebabkan jawaban terlalu umum.",
            "iconName": "Info",
            "tag": "Komponen 2"
          },
          {
            "id": "task-component",
            "x": 80,
            "y": 25,
            "title": "T: Task",
            "description": "Satu perintah dengan kata kerja jelas (tulis, bandingkan, ringkas). Dua tugas dalam satu prompt sering membuat salah satunya terabaikan.",
            "iconName": "CheckCircle2",
            "tag": "Komponen 3"
          },
          {
            "id": "format-component",
            "x": 50,
            "y": 75,
            "title": "F: Format",
            "description": "Menentukan bentuk dan panjang hasil, misalnya tabel, poin, atau jumlah kata, agar bisa langsung dipakai.",
            "iconName": "FileSpreadsheet",
            "tag": "Komponen 4"
          }
        ],
        "specialControls": {
          "type": "rctf-builder",
          "title": "Interactive RCTF Builder",
          "description": "Ubah isi Role, Context, Task, dan Format di bawah, lalu lihat bagaimana prompt gabungannya terbentuk."
        }
      },
      "promptingGuide": {
        "llmName": "Framework RCTF",
        "summary": "Susun prompt dalam empat bagian: Role, Context, Task, Format. Tambahkan contoh jika Anda butuh gaya atau struktur yang konsisten, dan revisi satu bagian per percobaan.",
        "bestPractices": [
          "Tulis peran yang spesifik (\"editor majalah bisnis\"), bukan peran umum (\"ahli\").",
          "Masukkan konteks yang tidak bisa ditebak model: audiens, tujuan, batasan, dan data yang boleh dipakai.",
          "Satu prompt satu tugas utama; pecah pekerjaan besar menjadi beberapa prompt berurutan.",
          "Jika hasil kurang pas, ubah satu bagian saja lalu bandingkan, jangan menulis ulang semuanya."
        ],
        "tips": [
          {
            "title": "Prompt RCTF lengkap untuk strategi pemasaran",
            "featureName": "Core Framework",
            "badge": "Universal",
            "promptExample": "[ROLE]: Anda adalah konsultan pemasaran digital untuk startup B2B SaaS.\n[CONTEXT]: Kami baru merilis aplikasi manajemen tugas untuk tim remote di Indonesia. Anggaran iklan nol rupiah bulan ini. Tim kami hanya dua orang.\n[TASK]: Usulkan 3 cara mendapatkan pengguna pertama tanpa iklan berbayar.\n[FORMAT]: Tabel dengan kolom Strategi, Langkah Eksekusi, Waktu Pengerjaan, dan Cara Mengukur Hasil.",
            "explanation": "Label eksplisit memisahkan peran, situasi, perintah, dan bentuk hasil. Batasan di Context (anggaran nol, tim dua orang) mencegah saran yang tidak bisa dijalankan.",
            "proTip": "Tulis batasan negatif di Context, misalnya \"jangan sarankan Google Ads\", agar saran yang tidak relevan tidak muncul."
          },
          {
            "title": "Few-shot: memberi contoh pasangan input dan output",
            "featureName": "RCTF + Contoh",
            "badge": "Konsisten",
            "promptExample": "[ROLE]: Anda penulis deskripsi produk e-commerce.\n[CONTEXT]: Pembeli adalah pengguna ponsel awam yang tidak paham istilah teknis.\n[TASK]: Ubah fitur menjadi manfaat satu kalimat.\n[CONTOH]:\nFitur: Baterai 5000 mAh -> Manfaat: Dipakai seharian tanpa perlu mencari colokan.\nFitur: Layar 120 Hz -> Manfaat: Gulir media sosial terasa lebih halus.\n[KERJAKAN]: Fitur: Tahan air IP68 -> Manfaat:\n[FORMAT]: Satu kalimat, maksimal 15 kata.",
            "explanation": "Dua contoh menunjukkan pola yang Anda inginkan lebih jelas daripada deskripsi panjang. Model meniru panjang, nada, dan struktur contoh.",
            "proTip": "Pakai dua sampai tiga contoh yang beragam. Jika semua contoh mirip, jawaban juga cenderung mirip."
          },
          {
            "title": "Minta AI bertanya balik sebelum mengerjakan",
            "featureName": "Klarifikasi",
            "badge": "Hemat Revisi",
            "promptExample": "[ROLE]: Anda adalah mentor karier.\n[CONTEXT]: Saya fresh graduate akuntansi yang ingin pindah ke bidang analisis data.\n[TASK]: Buat rencana belajar 3 bulan. Sebelum menulis rencana, ajukan maksimal 4 pertanyaan yang Anda butuhkan, lalu tunggu jawaban saya.\n[FORMAT]: Pertanyaan bernomor.",
            "explanation": "Jika konteks Anda belum lengkap, model bisa menanyakan bagian yang kurang daripada menebaknya. Hasil rencana lebih sesuai dengan kondisi Anda.",
            "proTip": "Setelah menjawab pertanyaan, tambahkan format akhir yang Anda mau, misalnya tabel mingguan."
          }
        ]
      },
      "quiz": [
        {
          "id": "q1-1",
          "question": "Rekan Anda menulis: \"Buatkan email penawaran.\" Hasilnya terlalu umum. Perbaikan mana yang paling tepat sasaran?",
          "options": [
            "Tambahkan peran: \"Anda adalah copywriter penjualan berpengalaman sepuluh tahun\"",
            "Minta model membuat tiga versi email lalu pilih yang paling mendekati",
            "Tambahkan konteks: produk apa, siapa penerimanya, dan apa tujuan emailnya",
            "Tambahkan format: minta email berisi salam, tiga paragraf, dan penutup"
          ],
          "correctAnswer": 2,
          "explanation": "Model tidak tahu produk, penerima, maupun tujuan. Peran, format, atau banyak versi tidak memberi informasi baru."
        },
        {
          "id": "q1-2",
          "question": "Manakah yang termasuk komponen Format?",
          "options": [
            "Tulis dalam tabel tiga kolom dan maksimal 120 kata",
            "Anda adalah auditor internal dengan pengalaman sepuluh tahun",
            "Pembaca laporan ini adalah direksi yang hanya punya waktu lima menit",
            "Bandingkan tiga vendor cloud berdasarkan harga dan dukungan"
          ],
          "correctAnswer": 0,
          "explanation": "Format mengatur bentuk dan panjang hasil. Pilihan lain berturut-turut adalah Role, Context, dan Task."
        },
        {
          "id": "q1-3",
          "question": "Anda ingin satu prompt yang meringkas artikel, menerjemahkannya, lalu membuat lima soal kuis. Apa risiko utamanya?",
          "options": [
            "Model menjalankan ketiga tugas dalam satu langkah, jadi urutan penulisan tidak berpengaruh pada hasil",
            "Hasil lebih akurat karena model mendapat banyak instruksi yang saling melengkapi",
            "Model akan menyalin isi artikel ke setiap jawaban sehingga hasilnya menjadi terlalu panjang",
            "Beberapa tugas bisa terabaikan atau dikerjakan setengah, jadi lebih baik dipecah per langkah"
          ],
          "correctAnswer": 3,
          "explanation": "Prompt dengan banyak tugas tidak ditolak, tetapi kualitas tiap bagian cenderung turun. Memecah langkah memudahkan Anda mengecek hasil."
        },
        {
          "id": "q1-4",
          "question": "Kapan contoh (few-shot) paling berguna?",
          "options": [
            "Saat Anda ingin jawaban singkat atas pertanyaan faktual yang jelas, seperti arti istilah umum",
            "Saat Anda butuh gaya atau struktur output yang konsisten dan sulit dijelaskan dengan kata",
            "Saat Anda ingin model memakai informasi terbaru yang belum ada dalam pengetahuannya",
            "Saat tugasnya sederhana dan hasilnya boleh bergaya apa saja, tanpa struktur tertentu"
          ],
          "correctAnswer": 1,
          "explanation": "Contoh menunjukkan pola yang diinginkan secara langsung. Contoh tidak menambah kemampuan model mengecek fakta terbaru."
        },
        {
          "id": "q1-5",
          "question": "Prompt Anda memuat peran \"pakar hukum\", tetapi jawabannya salah mengutip pasal. Kesimpulan yang paling tepat?",
          "options": [
            "Peran kurang spesifik, jadi ganti dengan \"pakar hukum pidana dengan 20 tahun pengalaman\" dan hasilnya akan benar",
            "Format belum cukup rinci, jadi minta tabel pasal dan hasilnya terjamin akurat",
            "Peran mengubah gaya jawaban, tetapi isinya tetap harus diperiksa pada sumber resmi",
            "Prompt terlalu pendek, sehingga menambah panjang prompt sudah cukup untuk memperbaikinya"
          ],
          "correctAnswer": 2,
          "explanation": "Peran tidak memberi pengetahuan baru kepada model. Fakta hukum tetap perlu diverifikasi, apa pun peran yang ditulis."
        }
      ]
    }
  },
  {
    "id": 2,
    "slug": "chatgpt",
    "title": "Pengenalan ChatGPT",
    "subtitle": "Pelopori Era Generatif AI Modern dari OpenAI",
    "icon": "MessageSquare",
    "badge": "Paling Populer",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Asisten AI serbaguna dari OpenAI untuk menulis, riset, analisis data, dan koding",
        "description": "ChatGPT dirilis OpenAI pada akhir November 2022 dan dipakai luas untuk menulis, merangkum, menerjemahkan, membuat kode, serta menganalisis file. Selain obrolan teks, ia menyediakan unggah file dan gambar, pencarian web, Canvas untuk mengedit dokumen, Projects, GPT kustom, dan mode suara. Model dan batas pemakaian yang tersedia berbeda menurut paket dan berubah dari waktu ke waktu.",
        "developer": "OpenAI",
        "releaseYear": "2022",
        "keyAdvantages": [
          {
            "title": "Pilihan model untuk tugas berbeda",
            "description": "Ada model yang cepat untuk tugas harian dan model penalaran untuk soal logika, matematika, atau koding yang rumit. Daftar model bergantung pada paket Anda.",
            "icon": "Cpu"
          },
          {
            "title": "Canvas dan Projects",
            "description": "Canvas membuka editor di samping chat untuk merevisi dokumen atau kode. Projects mengumpulkan obrolan, file, dan instruksi untuk satu pekerjaan.",
            "icon": "LayoutGrid"
          },
          {
            "title": "Memory dan Custom Instructions",
            "description": "Custom Instructions menyimpan profil dan gaya jawaban yang Anda inginkan. Memory dapat mengingat fakta dari obrolan dan bisa Anda lihat serta hapus di pengaturan.",
            "icon": "SlidersHorizontal"
          },
          {
            "title": "GPT kustom",
            "description": "Anda dapat memakai atau membuat GPT dengan instruksi dan file acuan sendiri untuk tugas berulang, misalnya asisten penulis laporan atau tutor bahasa.",
            "icon": "Store"
          }
        ],
        "bestFor": [
          "Brainstorming, menulis draf, dan merangkum dokumen",
          "Debugging kode dan menjelaskan potongan kode kepada pemula",
          "Menganalisis tabel atau file yang Anda unggah, lalu membuat ringkasan atau grafik"
        ],
        "uniqueCapabilities": [
          "Satu antarmuka untuk teks, gambar, file, pencarian web, dan suara",
          "Canvas: revisi bagian tertentu dari dokumen tanpa membuat ulang seluruh jawaban",
          "Pengaturan privasi seperti Temporary Chat dan opsi kontrol data di pengaturan akun"
        ]
      },
      "interactiveReplica": {
        "llmName": "ChatGPT (OpenAI)",
        "badgeText": "Model / Canvas / Voice",
        "themeColor": "from-emerald-600 to-teal-700",
        "initialPrompt": "Buatlah rencana belajar AI untuk 7 hari dalam bentuk tabel.",
        "simulatedResponse": "Berikut rencana belajar AI 7 hari:\n\n| Hari | Topik Fokus | Aktivitas Praktis |\n|---|---|---|\n| 1 | Pengenalan LLM dan prompting | Pelajari formula RCTF |\n| 2 | ChatGPT | Coba Canvas dan Custom Instructions |\n| 3 | Claude | Coba Artifacts untuk membuat halaman web kecil |\n| 4 | Gemini | Hubungkan dengan Docs dan Drive |\n| 5 | Perplexity | Riset dengan sitasi sumber |\n| 6 | Copilot dan DeepSeek | Latihan koding dan penalaran |\n| 7 | Evaluasi | Kerjakan proyek kecil dari awal sampai akhir |",
        "hotspots": [
          {
            "id": "chatgpt-guide-1",
            "x": 0,
            "y": 0,
            "title": "Pemilih model",
            "description": "Dropdown di bagian atas chat untuk memilih model. Pilihan yang tampil tergantung paket Anda: ada yang cepat untuk tugas harian, ada yang menalar lebih lama untuk soal rumit.",
            "tag": "Fitur Utama"
          },
          {
            "id": "chatgpt-guide-2",
            "x": 0,
            "y": 0,
            "title": "Sidebar: chat baru, riwayat, GPT",
            "description": "Menu kiri untuk memulai obrolan baru, membuka riwayat, dan mengakses GPT serta Projects.",
            "tag": "Navigasi"
          },
          {
            "id": "chatgpt-guide-3",
            "x": 0,
            "y": 0,
            "title": "Projects dan GPT kustom",
            "description": "Projects mengelompokkan obrolan, file, dan instruksi per pekerjaan. GPT kustom menyimpan instruksi dan file acuan untuk tugas berulang.",
            "tag": "Ekosistem"
          },
          {
            "id": "chatgpt-guide-4",
            "x": 0,
            "y": 0,
            "title": "Menu lampiran (+)",
            "description": "Tombol + untuk mengunggah file atau foto dan mengaktifkan alat tambahan seperti pencarian web. Alat yang tersedia berbeda menurut paket.",
            "tag": "Input Multimodal"
          },
          {
            "id": "chatgpt-guide-5",
            "x": 0,
            "y": 0,
            "title": "Dikte dan Voice",
            "description": "Ikon mikrofon mengubah ucapan menjadi teks di kolom prompt. Tombol Voice membuka percakapan suara dua arah.",
            "tag": "Fitur Suara"
          },
          {
            "id": "chatgpt-guide-6",
            "x": 0,
            "y": 0,
            "title": "Upgrade dan tampilan",
            "description": "Tombol Upgrade menampilkan pilihan paket berbayar. Toggle tampilan mengubah tata letak desktop dan mobile.",
            "tag": "Akun"
          }
        ]
      },
      "promptingGuide": {
        "llmName": "ChatGPT",
        "summary": "Pakai alat yang sesuai tugas: Canvas untuk revisi dokumen, Custom Instructions untuk preferensi tetap, unggah file untuk analisis data, dan model penalaran untuk soal rumit.",
        "bestPractices": [
          "Tulis tujuan, audiens, dan format hasil di prompt pertama, lalu revisi dengan instruksi pendek.",
          "Isi Custom Instructions satu kali agar profil dan gaya jawaban tidak perlu diulang.",
          "Saat mengunggah file, sebutkan pertanyaan yang ingin dijawab dari file itu.",
          "Periksa angka, kutipan, dan tautan penting sebelum dipakai, karena ChatGPT bisa keliru."
        ],
        "tips": [
          {
            "title": "Canvas untuk merevisi draf panjang",
            "featureName": "Canvas",
            "badge": "Revisi Bertahap",
            "promptExample": "Buka Canvas dan tulis draf artikel blog 800 kata untuk mahasiswa tentang cara memakai AI untuk belajar tanpa menyontek. Gunakan 4 subjudul dan nada santai. Setelah itu saya akan meminta revisi per paragraf.",
            "explanation": "Canvas menampilkan dokumen di samping chat. Anda bisa menyorot satu paragraf dan meminta perubahan di bagian itu saja tanpa menulis ulang seluruh teks.",
            "proTip": "Sorot paragraf lalu minta: \"Persingkat jadi tiga kalimat dan beri satu contoh nyata.\" Bagian lain tetap utuh."
          },
          {
            "title": "Analisis file Excel atau CSV",
            "featureName": "Unggah file dan analisis data",
            "badge": "Data",
            "promptExample": "Saya mengunggah data penjualan bulanan 2025 (kolom: tanggal, produk, wilayah, omzet). Tolong: 1) hitung omzet per wilayah, 2) sebutkan tiga produk dengan pertumbuhan tertinggi, 3) buat grafik batang omzet per wilayah. Jelaskan asumsi yang Anda pakai.",
            "explanation": "Dengan alat analisis data, ChatGPT dapat menjalankan kode di balik layar untuk menghitung dan membuat grafik dari file Anda. Meminta asumsi membantu Anda mengecek cara ia menghitung.",
            "proTip": "Sebelum mengunggah, hapus data pribadi atau rahasia, dan cek beberapa angka hasilnya dengan hitungan manual."
          },
          {
            "title": "Custom Instructions untuk gaya jawaban tetap",
            "featureName": "Custom Instructions",
            "badge": "Personalisasi",
            "promptExample": "Kolom 1 (Apa yang perlu ChatGPT ketahui tentang saya): Saya mahasiswa Teknik Informatika semester 5, sedang belajar React dan Tailwind.\nKolom 2 (Bagaimana ChatGPT harus menjawab): Beri contoh kode yang bisa langsung dijalankan, jelaskan per langkah, dan tanyakan dulu jika kebutuhan saya belum jelas.",
            "explanation": "Instruksi ini berlaku pada obrolan baru sehingga Anda tidak perlu mengulang latar belakang dan preferensi di setiap prompt.",
            "proTip": "Jika ChatGPT mengingat hal yang tidak ingin Anda simpan, hapus dari pengaturan Memory atau pakai Temporary Chat."
          }
        ]
      },
      "quiz": [
        {
          "id": "q2-1",
          "question": "Anda perlu menyelesaikan soal optimasi dengan beberapa langkah logika. Pilihan yang paling masuk akal di ChatGPT?",
          "options": [
            "Memakai Canvas agar langkah hitungan ditulis di editor samping",
            "Mengaktifkan Temporary Chat agar riwayat soal tidak memengaruhi jawaban dan model lebih teliti menghitung tiap langkah",
            "Memilih model penalaran bila tersedia di paket Anda, karena model ini berpikir lebih lama sebelum menjawab",
            "Membuat GPT kustom dengan instruksi \"berpikir langkah demi langkah\""
          ],
          "correctAnswer": 2,
          "explanation": "Model penalaran dirancang untuk soal bertahap. Canvas, Temporary Chat, dan GPT kustom mengubah cara kerja atau penyimpanan, bukan kemampuan penalaran model dasar."
        },
        {
          "id": "q2-2",
          "question": "Anda ingin merevisi paragraf ketiga dari draf 2.000 kata tanpa menyentuh bagian lain. Fitur yang paling cocok?",
          "options": [
            "Canvas, dengan menyorot paragraf dan meminta revisi",
            "Projects, dengan memasukkan draf ke satu proyek lalu meminta revisi di chat",
            "Memory, dengan menyimpan paragraf itu sebagai fakta untuk diingat",
            "Pencarian web, dengan meminta model mencari versi paragraf yang lebih baik"
          ],
          "correctAnswer": 0,
          "explanation": "Canvas memungkinkan revisi bagian tertentu di editor samping. Memory menyimpan fakta tentang Anda dan Projects mengelompokkan file, bukan menyunting bagian dokumen."
        },
        {
          "id": "q2-3",
          "question": "Apa perbedaan Custom Instructions dan Memory?",
          "options": [
            "Custom Instructions menyimpan file acuan, sedangkan Memory menyimpan gaya jawaban",
            "Memory hanya aktif di Temporary Chat, sedangkan Custom Instructions di chat biasa",
            "Memory ditulis pengguna, Custom Instructions dibuat otomatis oleh sistem",
            "Custom Instructions adalah preferensi yang Anda tulis sendiri, sedangkan Memory menyimpan hal yang ChatGPT tangkap dari obrolan dan bisa Anda kelola"
          ],
          "correctAnswer": 3,
          "explanation": "Keduanya menyimpan konteks, tetapi sumbernya berbeda: tulisan Anda sendiri versus informasi dari percakapan yang dapat dihapus."
        },
        {
          "id": "q2-4",
          "question": "Anda ingin mengobrol soal hal sensitif tanpa disimpan ke Memory. Pilihan yang tepat?",
          "options": [
            "Memakai Canvas",
            "Memakai Temporary Chat",
            "Memakai GPT kustom milik orang lain",
            "Menambah Custom Instructions yang lebih panjang"
          ],
          "correctAnswer": 1,
          "explanation": "Temporary Chat tidak memakai atau membuat Memory. Fitur lain tidak berkaitan dengan penyimpanan memori."
        },
        {
          "id": "q2-5",
          "question": "Sebuah GPT kustom cocok digunakan ketika...",
          "options": [
            "Anda ingin mengganti model bahasa dasar ChatGPT menjadi buatan perusahaan lain",
            "Anda ingin hasilnya otomatis lebih akurat karena model dilatih ulang dengan data Anda",
            "Anda sering mengulang tugas yang sama dengan instruksi dan file acuan tetap",
            "Anda hanya ingin menanyakan satu fakta singkat sekali saja"
          ],
          "correctAnswer": 2,
          "explanation": "GPT kustom menyimpan instruksi dan file acuan untuk tugas berulang. Ia tidak mengganti model dasar atau menghapus batas paket."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Canvas",
          "question": "Anda sudah punya draf artikel dari ChatGPT, tetapi hanya paragraf ketiga yang perlu dipersingkat. Fitur mana yang paling sesuai agar paragraf lain tidak berubah?",
          "options": [
            "Memory, karena ChatGPT akan mengingat draf lama dan menyalinnya kembali utuh",
            "Temporary Chat, karena obrolan sementara otomatis menjaga isi dokumen tetap sama",
            "Canvas, karena dokumen terbuka di samping chat dan bagian tertentu bisa direvisi saja",
            "Pemilih model, karena model yang lebih besar tidak akan menyentuh paragraf lain sama sekali"
          ],
          "correctAnswer": 2,
          "explanation": "Canvas memungkinkan revisi per bagian tanpa membuat ulang seluruh jawaban. Memory menyimpan fakta tentang Anda, bukan menjaga isi draf, dan Temporary Chat hanya mengatur penyimpanan obrolan."
        },
        "replica": {
          "title": "Cek Pemahaman: Menu lampiran",
          "question": "Anda ingin ChatGPT menghitung omzet dari file Excel. Kontrol mana di kolom prompt yang dipakai untuk memasukkan file itu?",
          "options": [
            "Tombol + untuk mengunggah file atau foto dan mengaktifkan alat tambahan",
            "Ikon mikrofon, karena dikte mengubah isi file menjadi teks di kolom prompt",
            "Tombol Voice, karena percakapan suara dapat membaca file dari penyimpanan",
            "Pemilih model, karena file dipilih bersamaan dengan model yang dipakai"
          ],
          "correctAnswer": 0,
          "explanation": "Menu + adalah jalur untuk mengunggah file dan memilih alat seperti pencarian web. Mikrofon hanya mengubah ucapan menjadi teks dan Voice hanya membuka percakapan suara."
        },
        "prompting": {
          "title": "Cek Pemahaman: Unggah file",
          "question": "Anda mengunggah data penjualan bulanan ke ChatGPT. Prompt mana yang paling tepat?",
          "options": [
            "Tolong analisis file ini dan beri tahu semua hal menarik yang Anda temukan di dalamnya",
            "Buat grafik dari file ini lalu anggap semua angka hasilnya sudah benar tanpa perlu dicek",
            "Baca file ini dan simpan isinya ke Memory supaya saya tidak perlu mengunggahnya lagi",
            "Hitung omzet per wilayah dari file ini, sebutkan tiga produk tumbuh tertinggi, dan jelaskan asumsi yang dipakai"
          ],
          "correctAnswer": 3,
          "explanation": "Pertanyaan yang spesifik dan permintaan menyebut asumsi membuat hasil bisa Anda periksa. Prompt yang terlalu terbuka menghasilkan analisis acak, dan angka tetap perlu dicek manual."
        }
      }
    }
  },
  {
    "id": 3,
    "slug": "claude",
    "title": "Pengenalan Claude",
    "subtitle": "Keunggulan Penulisan Alami & Fitur Artifacts dari Anthropic",
    "icon": "Feather",
    "badge": "Terbaik untuk Teks & Kode",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Asisten AI dari Anthropic untuk menulis, menganalisis dokumen panjang, dan membuat kode",
        "description": "Claude dikembangkan oleh Anthropic, perusahaan riset AI yang didirikan oleh sejumlah mantan peneliti OpenAI, dan mulai dirilis ke publik pada 2023. Claude dikenal untuk tulisan yang mengalir wajar, pembacaan dokumen panjang, dan bantuan koding. Antarmukanya memiliki Artifacts untuk pratinjau hasil, Projects untuk menyimpan dokumen acuan, pencarian web, dan extended thinking pada model yang mendukungnya.",
        "developer": "Anthropic",
        "releaseYear": "2023",
        "keyAdvantages": [
          {
            "title": "Tulisan yang wajar dibaca",
            "description": "Claude sering dipilih untuk draf artikel, email, dan salinan pemasaran karena nada tulisannya cenderung natural. Anda tetap perlu menyunting hasilnya.",
            "icon": "PenTool"
          },
          {
            "title": "Artifacts",
            "description": "Hasil seperti halaman HTML, komponen React, diagram SVG, atau dokumen tampil di panel samping dan bisa Anda lihat langsung, lalu direvisi lewat chat.",
            "icon": "Code2"
          },
          {
            "title": "Konteks panjang",
            "description": "Banyak model Claude menerima ratusan ribu token dalam satu percakapan, cukup untuk laporan panjang atau beberapa dokumen sekaligus. Batas pastinya berbeda per model dan paket.",
            "icon": "BookOpen"
          },
          {
            "title": "Pendekatan keselamatan Anthropic",
            "description": "Anthropic melatih Claude dengan pendekatan yang disebut Constitutional AI, yaitu seperangkat prinsip tertulis yang memandu perilaku model.",
            "icon": "ShieldCheck"
          }
        ],
        "bestFor": [
          "Menulis dan menyunting artikel, email, dan salinan pemasaran",
          "Membaca beberapa dokumen panjang lalu membandingkan isinya",
          "Membuat prototipe halaman web atau diagram dan melihat hasilnya langsung"
        ],
        "uniqueCapabilities": [
          "Artifacts: pratinjau langsung untuk HTML, React, SVG, dan dokumen",
          "Projects: ruang kerja dengan dokumen acuan dan instruksi khusus proyek",
          "Extended thinking: waktu berpikir lebih lama untuk soal logika dan koding pada model yang mendukungnya"
        ]
      },
      "interactiveReplica": {
        "llmName": "Claude (Anthropic)",
        "badgeText": "Claude / Artifacts Live",
        "themeColor": "from-amber-700 to-orange-800",
        "initialPrompt": "Buat komponen tombol interaktif dengan React dan Tailwind. Ada tiga varian: utama, sekunder, dan bahaya.",
        "simulatedResponse": "Komponen tombol sudah dibuat. Anda bisa mencoba pratinjaunya di panel Artifacts di sebelah kanan, lalu minta perubahan warna atau ukuran lewat chat.",
        "hotspots": [
          {
            "id": "claude-guide-1",
            "x": 0,
            "y": 0,
            "title": "Sidebar: chat baru dan riwayat",
            "description": "Mulai obrolan baru, buka daftar chat, dan lanjutkan percakapan dari riwayat terbaru.",
            "tag": "Navigasi"
          },
          {
            "id": "claude-guide-2",
            "x": 0,
            "y": 0,
            "title": "Projects",
            "description": "Ruang kerja yang menyimpan dokumen acuan (PDF, teks, kode) dan instruksi, sehingga setiap chat di dalamnya memakai konteks yang sama.",
            "tag": "Konteks Dokumen"
          },
          {
            "id": "claude-guide-3",
            "x": 0,
            "y": 0,
            "title": "Artifacts",
            "description": "Panel di samping chat yang menampilkan kode, halaman web, diagram, atau dokumen hasil Claude secara langsung.",
            "tag": "Fitur Unggulan"
          },
          {
            "id": "claude-guide-4",
            "x": 0,
            "y": 0,
            "title": "Pengaturan dan gaya",
            "description": "Atur preferensi jawaban dan gaya penulisan agar hasil sesuai kebiasaan Anda. Menu yang tampil dapat berbeda menurut paket dan versi aplikasi.",
            "tag": "Personalisasi"
          },
          {
            "id": "claude-guide-5",
            "x": 0,
            "y": 0,
            "title": "Pemilih model",
            "description": "Pilih model sesuai kebutuhan. Secara umum ada model yang lebih cepat dan ringan serta model yang lebih kuat untuk tugas kompleks.",
            "tag": "Pilihan Model"
          },
          {
            "id": "claude-guide-6",
            "x": 0,
            "y": 0,
            "title": "Menu lampiran (+) dan pencarian web",
            "description": "Tombol + untuk mengunggah file dan memilih alat tambahan, termasuk pencarian web untuk informasi terbaru. Pintasan prompt di bawah kolom chat membantu memulai tugas umum.",
            "tag": "Input"
          }
        ],
        "specialControls": {
          "type": "artifacts",
          "title": "Claude Artifacts Live Preview Simulator",
          "description": "Coba klik tab preview untuk melihat bagaimana Claude merender kode React secara otomatis!"
        }
      },
      "promptingGuide": {
        "llmName": "Claude",
        "summary": "Gunakan Artifacts untuk hasil yang bisa dilihat langsung, tag XML untuk memisahkan instruksi dari data, Projects untuk dokumen acuan, dan extended thinking untuk soal yang butuh penalaran bertahap.",
        "bestPractices": [
          "Pisahkan instruksi dan data dengan tag seperti <dokumen> dan <tugas> agar tidak tercampur.",
          "Minta hasil sebagai Artifact bila Anda ingin pratinjau halaman web, diagram, atau dokumen, lalu revisi lewat chat.",
          "Simpan dokumen yang sering dipakai di Projects, jangan unggah ulang di setiap chat.",
          "Untuk soal logika atau debugging sulit, aktifkan extended thinking jika tersedia di model dan paket Anda."
        ],
        "tips": [
          {
            "title": "Artifacts: prototipe dashboard yang bisa dicoba",
            "featureName": "Artifacts",
            "badge": "Pratinjau Langsung",
            "promptExample": "Buat dashboard penjualan satu halaman dengan React dan Tailwind sebagai Artifact. Isi: 4 kartu metrik (omzet, pesanan, pelanggan baru, tingkat pengembalian), satu grafik garis tren 6 bulan dengan data contoh, dan tabel 5 produk terlaris. Tema gelap dengan aksen biru.",
            "explanation": "Claude menampilkan hasilnya di panel samping. Anda dapat langsung mencoba tampilannya, lalu meminta perubahan spesifik seperti mengganti warna kartu atau menambah filter.",
            "proTip": "Revisi dengan instruksi singkat, misalnya \"Tambahkan filter bulan di atas grafik\". Claude memperbarui Artifact yang sama."
          },
          {
            "title": "Tag XML untuk analisis dokumen yang disiplin",
            "featureName": "Tag XML",
            "badge": "Presisi",
            "promptExample": "<dokumen>\n[tempel notulen rapat di sini]\n</dokumen>\n\n<aturan>\nHanya gunakan isi di dalam <dokumen>. Jika informasi tidak ada, tulis \"tidak disebutkan\".\n</aturan>\n\n<tugas>\nBuat daftar keputusan rapat dan tindak lanjutnya dalam tabel dengan kolom Keputusan, Penanggung Jawab, dan Tenggat.\n</tugas>",
            "explanation": "Tag memisahkan data dari perintah, sehingga isi dokumen tidak disangka sebagai instruksi. Aturan \"tidak disebutkan\" mengurangi risiko Claude mengisi bagian yang kosong dengan tebakan.",
            "proTip": "Anthropic menyarankan tag XML dalam dokumentasi prompting-nya. Nama tag bebas, yang penting konsisten."
          },
          {
            "title": "Projects: asisten dengan dokumen acuan tetap",
            "featureName": "Projects",
            "badge": "Konteks Tetap",
            "promptExample": "Instruksi Project: Anda membantu tim HR menyusun balasan kepada kandidat. Gunakan pedoman nada pada file panduan-komunikasi.pdf dan template di file template-email.docx. Jika informasi kandidat kurang, tanyakan dulu.\n\nPrompt di chat: Tulis email penolakan sopan untuk kandidat posisi analis data yang sudah sampai tahap wawancara kedua.",
            "explanation": "Dokumen dan instruksi tersimpan di Project, sehingga setiap chat baru di dalamnya langsung memakai pedoman yang sama tanpa unggah ulang.",
            "proTip": "Perbarui file di Project saat pedoman berubah, supaya semua chat berikutnya mengikuti versi terbaru."
          },
          {
            "title": "Extended thinking untuk debugging sulit",
            "featureName": "Extended thinking",
            "badge": "Penalaran",
            "promptExample": "Aktifkan extended thinking. Fungsi di bawah kadang menghasilkan pesanan ganda saat dua permintaan masuk bersamaan. Analisis kemungkinan penyebabnya, urutkan dari yang paling mungkin, lalu usulkan perbaikan beserta satu tes untuk membuktikannya.\n\n<kode>\n[tempel kode di sini]\n</kode>",
            "explanation": "Extended thinking memberi Claude waktu bernalar lebih lama sebelum menjawab. Ini berguna untuk masalah yang butuh beberapa langkah analisis, bukan untuk pertanyaan sederhana.",
            "proTip": "Untuk pertanyaan singkat, matikan mode ini agar jawaban lebih cepat."
          }
        ]
      },
      "quiz": [
        {
          "id": "q3-1",
          "question": "Anda ingin melihat langsung hasil halaman HTML yang dibuat Claude tanpa menyalin kode ke editor. Fitur yang tepat?",
          "options": [
            "Projects, yang menyimpan dokumen acuan",
            "Pencarian web, yang mengambil berita terbaru",
            "Artifacts, yang menampilkan pratinjau di panel samping",
            "Tag XML, yang memisahkan kode dari penjelasan di dalam jawaban"
          ],
          "correctAnswer": 2,
          "explanation": "Artifacts merender HTML, React, atau SVG secara langsung. Projects menyimpan konteks, bukan menampilkan pratinjau."
        },
        {
          "id": "q3-2",
          "question": "Tim Anda memakai pedoman gaya penulisan yang sama di banyak chat. Cara paling efisien?",
          "options": [
            "Simpan pedoman sebagai file di Projects",
            "Tempel pedoman di setiap chat baru secara manual",
            "Minta Claude menghafalnya di satu chat lalu berharap chat lain ikut mengingat",
            "Pakai satu chat panjang untuk semua pekerjaan agar pedoman tetap terbaca"
          ],
          "correctAnswer": 0,
          "explanation": "Projects menyimpan file dan instruksi sehingga chat baru langsung memakainya. Menempel ulang boros waktu."
        },
        {
          "id": "q3-3",
          "question": "Anda menempelkan notulen rapat dan ingin Claude hanya memakai isi notulen. Teknik prompt yang tepat?",
          "options": [
            "Tulis notulen di awal prompt tanpa pemisah, lalu tambahkan tugas di baris berikutnya",
            "Tambahkan di akhir prompt: \"jangan salah dan jangan mengarang\"",
            "Unggah notulen di Projects lalu tulis tugas tanpa menyebut sumbernya",
            "Bungkus notulen dengan tag <dokumen> dan tulis aturan memakai hanya isi tag itu"
          ],
          "correctAnswer": 3,
          "explanation": "Tag memisahkan data dari instruksi. Huruf kapital atau permintaan umum tidak membatasi sumber."
        },
        {
          "id": "q3-4",
          "question": "Anda mengajukan soal logika berlapis yang sering salah dijawab. Pilihan yang paling masuk akal?",
          "options": [
            "Minta jawaban sesingkat mungkin satu kata",
            "Aktifkan extended thinking bila tersedia, agar Claude bernalar lebih lama sebelum menjawab",
            "Minta Claude membuat Artifact agar jawabannya otomatis diperiksa dan diberi tanda benar atau salah",
            "Pindahkan soal ke Projects"
          ],
          "correctAnswer": 1,
          "explanation": "Soal bertahap diuntungkan oleh waktu berpikir tambahan. Jawaban satu kata justru mengurangi ruang penalaran."
        },
        {
          "id": "q3-5",
          "question": "Manakah deskripsi tingkatan model Claude yang paling tepat?",
          "options": [
            "Haiku paling kuat, Opus paling ringan",
            "Opus cepat dan ringan, Haiku seimbang, Sonnet untuk tugas paling kompleks",
            "Haiku cepat dan ringan, Sonnet seimbang, Opus untuk tugas paling kompleks",
            "Haiku khusus kode, Sonnet khusus tulisan, Opus khusus gambar"
          ],
          "correctAnswer": 2,
          "explanation": "Anthropic memakai nama Haiku, Sonnet, dan Opus untuk model yang makin besar dan kuat. Nomor versi dan daftar model dapat berubah."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Artifacts",
          "question": "Anda ingin melihat langsung prototipe halaman web dari Claude, lalu mengubah warna tombolnya lewat chat. Kemampuan mana yang mendukung hal ini?",
          "options": [
            "Projects, yang menyimpan dokumen acuan dan menampilkan hasil kode secara langsung",
            "Artifacts, yang menampilkan hasil seperti HTML atau React di panel samping chat",
            "Extended thinking, yang memberi waktu berpikir lalu menjalankan halaman web otomatis",
            "Constitutional AI, yang menyediakan pratinjau agar hasil kode tetap aman dibuka"
          ],
          "correctAnswer": 1,
          "explanation": "Artifacts adalah panel pratinjau untuk HTML, React, SVG, dan dokumen. Projects menyimpan konteks, bukan pratinjau, dan extended thinking hanya memperpanjang penalaran."
        },
        "replica": {
          "title": "Cek Pemahaman: Projects",
          "question": "Sebuah tim ingin setiap chat baru langsung memakai pedoman komunikasi yang sama. Kontrol mana yang tepat dipakai?",
          "options": [
            "Sidebar riwayat, karena chat lama otomatis menjadi acuan untuk chat baru",
            "Pemilih model, karena model yang sama akan mengingat pedoman antar chat",
            "Panel Artifacts, karena dokumen yang tampil di sana tersimpan otomatis untuk dipakai di chat lain",
            "Projects, yang menyimpan dokumen acuan dan instruksi untuk semua chat di dalamnya"
          ],
          "correctAnswer": 3,
          "explanation": "Projects menjaga dokumen dan instruksi tetap tersedia di tiap chat dalam ruang kerja itu. Riwayat hanya daftar obrolan, dan pemilih model tidak menyimpan konteks."
        },
        "prompting": {
          "title": "Cek Pemahaman: Tag XML",
          "question": "Anda menempel notulen rapat dan meminta daftar keputusan. Mengapa memisahkan notulen dengan tag seperti <dokumen> membantu?",
          "options": [
            "Isi notulen tidak tercampur dengan perintah, sehingga Claude tahu mana data dan mana tugas",
            "Claude otomatis menjalankan semua kalimat di dalam tag sebagai instruksi tambahan yang mengalahkan perintah Anda",
            "Tag membuat Claude menyimpan notulen itu ke Projects untuk dipakai di chat berikutnya",
            "Tag mengaktifkan extended thinking sehingga jawaban pasti lebih akurat dan lengkap"
          ],
          "correctAnswer": 0,
          "explanation": "Tag membatasi data agar tidak dianggap perintah. Tag tidak menyimpan file dan tidak mengaktifkan mode berpikir, dan hasilnya tetap perlu Anda periksa."
        }
      }
    }
  },
  {
    "id": 4,
    "slug": "gemini",
    "title": "Pengenalan Gemini",
    "subtitle": "Multimodal Asli & Terintegrasi Ekosistem Google",
    "icon": "Sparkle",
    "badge": "Multimodal Native",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Asisten AI Google yang terhubung ke Gmail, Drive, YouTube, dan Pencarian Google",
        "description": "Gemini adalah keluarga model AI dari Google DeepMind sekaligus nama aplikasi asistennya. Modelnya dirancang multimodal sejak awal, jadi satu model bisa membaca teks, gambar, audio, video, dan kode. Nilai tambah utamanya ada di integrasi: Gemini bisa bekerja dengan Gmail, Google Drive, Docs, YouTube, dan Maps, serta memakai Pencarian Google untuk mengecek informasi.",
        "developer": "Google / Google DeepMind",
        "releaseYear": "2023",
        "keyAdvantages": [
          {
            "title": "Multimodal sejak dirancang",
            "description": "Satu model memproses teks, gambar, audio, video, dan kode. Anda bisa mengunggah foto tabel atau rekaman rapat dan langsung bertanya tentang isinya.",
            "icon": "Layers"
          },
          {
            "title": "Terhubung ke aplikasi Google",
            "description": "Dengan izin Anda, Gemini bisa mencari email di Gmail, membaca berkas di Drive, dan merangkum video YouTube dari dalam percakapan.",
            "icon": "Globe"
          },
          {
            "title": "Double-check response",
            "description": "Tombol ini mencocokkan kalimat jawaban dengan hasil Pencarian Google. Kalimat yang didukung sumber ditandai hijau, yang berbeda dari sumber ditandai oranye.",
            "icon": "SearchCheck"
          },
          {
            "title": "Konteks panjang",
            "description": "Model Gemini menerima masukan yang sangat panjang, sehingga satu laporan tebal atau video panjang bisa dianalisis sekaligus. Batas pastinya berbeda per paket dan model.",
            "icon": "Image"
          }
        ],
        "bestFor": [
          "Pengguna harian Gmail, Drive, Docs, dan Sheets yang ingin satu asisten untuk semuanya",
          "Pelajar dan pekerja yang perlu merangkum video, PDF panjang, atau rekaman kuliah",
          "Riset cepat yang jawabannya perlu dicek ulang ke Pencarian Google"
        ],
        "uniqueCapabilities": [
          "Aplikasi terhubung: Gmail, Drive, Docs, YouTube, Maps, dan Kalender lewat izin akun Google",
          "Gems: asisten buatan sendiri dengan instruksi tetap dan berkas rujukan",
          "Canvas dan Deep Research: ruang edit berdampingan dan laporan riset multi-sumber"
        ]
      },
      "interactiveReplica": {
        "llmName": "Google Gemini",
        "badgeText": "Aplikasi Gemini / Aplikasi Google terhubung",
        "themeColor": "from-blue-600 to-indigo-700",
        "initialPrompt": "@YouTube Rangkum video ini menjadi 5 poin utama beserta menit kemunculannya, lalu simpan ringkasannya ke @Docs.",
        "simulatedResponse": "Berikut ringkasan video dalam 5 poin, lengkap dengan menit kemunculannya:\n\n1. 00:45 Definisi LLM dan cara kerjanya secara garis besar\n2. 04:10 Struktur prompt RCTF (Role, Context, Task, Format)\n3. 09:30 Contoh prompt sebelum dan sesudah diperbaiki\n4. 14:05 Cara memilih LLM sesuai jenis pekerjaan\n5. 18:20 Kesalahan umum pemula\n\nRingkasan ini sudah disimpan sebagai dokumen baru di **Google Docs** Anda.",
        "hotspots": [
          {
            "id": "gemini-guide-1",
            "x": 0,
            "y": 0,
            "title": "Cari Chat dan Library",
            "description": "Cari riwayat percakapan dengan kata kunci. Library menyimpan berkas dan hasil karya yang pernah dibuat bersama Gemini.",
            "tag": "Navigasi"
          },
          {
            "id": "gemini-guide-2",
            "x": 0,
            "y": 0,
            "title": "Gems dan Notebooks",
            "description": "Gems adalah asisten buatan sendiri dengan instruksi tetap. Notebooks menyimpan sumber untuk riset yang jawabannya merujuk ke sumber itu.",
            "tag": "Asisten Khusus"
          },
          {
            "id": "gemini-guide-3",
            "x": 0,
            "y": 0,
            "title": "Alat pembuat gambar dan media",
            "description": "Pilih alat dari menu di kotak chat untuk membuat gambar atau konten kreatif lain dari deskripsi teks.",
            "tag": "Kreasi Media"
          },
          {
            "id": "gemini-guide-4",
            "x": 0,
            "y": 0,
            "title": "Canvas dan Deep Research",
            "description": "Canvas membuka panel edit di samping chat untuk dokumen atau kode. Deep Research menyusun laporan dari banyak sumber web.",
            "tag": "Produktivitas"
          },
          {
            "id": "gemini-guide-5",
            "x": 0,
            "y": 0,
            "title": "Aplikasi terhubung (Drive, Gmail)",
            "description": "Izinkan Gemini membaca berkas Drive atau email Gmail agar pertanyaan Anda dijawab dari data Anda sendiri.",
            "tag": "Integrasi"
          },
          {
            "id": "gemini-guide-6",
            "x": 0,
            "y": 0,
            "title": "Pilihan model dan mode berpikir",
            "description": "Model cepat cocok untuk tugas ringan. Model yang lebih besar atau mode berpikir lebih cocok untuk penalaran, analisis, dan kode.",
            "tag": "Model"
          },
          {
            "id": "gemini-guide-7",
            "x": 0,
            "y": 0,
            "title": "Personalisasi dan lokasi",
            "description": "Atur instruksi dan preferensi pribadi serta izin lokasi. Semuanya bisa dimatikan dari pengaturan.",
            "tag": "Personalisasi"
          }
        ],
        "specialControls": {
          "type": "google-apps",
          "title": "Google Workspace Extensions Simulator",
          "description": "Pilih aplikasi Google di bawah dan lihat bagaimana tag @ mengubah isi prompt."
        }
      },
      "promptingGuide": {
        "llmName": "Google Gemini",
        "summary": "Gemini paling berguna bila prompt menyebut sumber data yang jelas (Drive, Gmail, video), tugas yang spesifik, dan format hasil. Cek ulang klaim penting dengan Double-check response.",
        "bestPractices": [
          "Sebut sumbernya secara eksplisit, misalnya nama berkas di Drive atau rentang tanggal email, agar Gemini tidak menebak.",
          "Untuk video atau dokumen panjang, minta stempel waktu atau nomor halaman supaya setiap poin bisa dicek.",
          "Pakai Double-check response untuk angka, nama, dan tanggal sebelum dikutip di laporan.",
          "Simpan instruksi yang Anda ulang-ulang sebagai Gem, jangan menempelkannya di setiap chat."
        ],
        "tips": [
          {
            "title": "Mengolah data Gmail dan Drive",
            "featureName": "Aplikasi terhubung",
            "badge": "Integrasi Google",
            "promptExample": "@Gmail Cari email dari vendor percetakan dalam 14 hari terakhir yang membahas harga. Buat tabel berisi tanggal, nama pengirim, dan penawaran harga. Lalu @Drive cari berkas \"Anggaran Event Q3\" dan bandingkan penawaran itu dengan pos cetak di sana.",
            "explanation": "Prompt menyebut sumber, rentang waktu, format tabel, dan pembanding. Gemini tidak perlu menebak data mana yang dimaksud.",
            "proTip": "Jika hasil kosong, periksa dulu apakah aplikasi terhubung sudah diaktifkan di pengaturan."
          },
          {
            "title": "Mengecek jawaban dengan Pencarian Google",
            "featureName": "Double-check response",
            "badge": "Verifikasi",
            "promptExample": "Jelaskan perbedaan BPJS Kesehatan kelas 1, 2, dan 3 untuk peserta mandiri. Sebutkan tahun data yang Anda pakai dan tandai bagian yang mungkin sudah berubah.",
            "explanation": "Meminta tahun data dan penanda ketidakpastian memudahkan Anda memilih kalimat mana yang perlu dicek dengan tombol Double-check response.",
            "proTip": "Kalimat tanpa warna berarti tidak ada informasi pembanding yang ditemukan, bukan berarti benar."
          },
          {
            "title": "Menganalisis video atau rekaman panjang",
            "featureName": "Multimodal",
            "badge": "Video dan Audio",
            "promptExample": "[Unggah rekaman kuliah 90 menit]\n\n1. Buat daftar topik beserta menit mulainya.\n2. Jelaskan bagian tentang regresi logistik dengan bahasa untuk pemula.\n3. Buat 5 soal latihan pilihan ganda dari isi rekaman, lengkap dengan kunci jawaban.",
            "explanation": "Tiga tugas bernomor dengan hasil yang berbeda bentuknya membuat jawaban terstruktur dan mudah diperiksa.",
            "proTip": "Jika jawaban tampak melenceng, minta Gemini mengutip menit tempat informasi itu muncul."
          },
          {
            "title": "Membuat Gem untuk pekerjaan berulang",
            "featureName": "Gems",
            "badge": "Kustomisasi",
            "promptExample": "Nama Gem: Editor Laporan Mingguan\n\nInstruksi: Anda editor yang merapikan laporan mingguan tim marketing. Pertahankan angka dan nama asli. Ubah kalimat menjadi aktif, maksimal 20 kata per kalimat. Hasilkan tiga bagian: Capaian, Kendala, Rencana. Jika data kurang, tulis pertanyaan di akhir, jangan mengarang.",
            "explanation": "Instruksi Gem berisi peran, aturan gaya, format, dan perilaku saat data kurang. Hasilnya konsisten tanpa mengetik ulang.",
            "proTip": "Unggah satu contoh laporan yang bagus sebagai berkas rujukan Gem."
          }
        ]
      },
      "quiz": [
        {
          "id": "q4-1",
          "question": "Anda ingin Gemini menjawab berdasarkan isi dokumen anggaran di Google Drive, bukan dari pengetahuan umumnya. Langkah mana yang paling tepat?",
          "options": [
            "Tempel judul berkas saja tanpa mengaktifkan apa pun",
            "Minta Gemini mengingat isi berkas dari percakapan di Gmail minggu lalu tanpa membukanya",
            "Aktifkan aplikasi terhubung Drive, lalu sebut nama berkasnya di prompt",
            "Tulis \"@Gmail\" di awal prompt agar berkas Drive ikut terbaca"
          ],
          "correctAnswer": 2,
          "explanation": "Gemini perlu izin akses ke Drive, dan nama berkas membantunya memilih sumber yang benar. Judul tanpa izin tidak memberi akses ke isi berkas."
        },
        {
          "id": "q4-2",
          "question": "Gemini menjawab pertanyaan tentang aturan pajak dengan yakin. Sebelum angkanya masuk laporan, apa yang sebaiknya dilakukan?",
          "options": [
            "Pakai Double-check response lalu buka sumber untuk kalimat berwarna oranye atau tanpa warna",
            "Percaya karena nada jawabannya meyakinkan",
            "Tanya ulang dengan kalimat yang sama hingga jawabannya berubah",
            "Minta Gemini menyebut tingkat keyakinannya, lalu pakai angkanya jika keyakinan di atas 90 persen"
          ],
          "correctAnswer": 0,
          "explanation": "Double-check mencocokkan kalimat dengan hasil pencarian. Nada yakin tidak menjamin akurasi, dan menanyakan hal yang sama berulang tidak menambah bukti."
        },
        {
          "id": "q4-3",
          "question": "Apa arti model \"multimodal\" pada Gemini?",
          "options": [
            "Satu aplikasi bisa dipakai bersamaan di ponsel, laptop, dan tablet",
            "Model bisa menjawab dalam banyak bahasa sekaligus dalam satu kalimat",
            "Model terdiri dari beberapa model terpisah yang dipilih otomatis untuk tiap pertanyaan Anda",
            "Satu model bisa memproses beberapa jenis masukan seperti teks, gambar, audio, dan video"
          ],
          "correctAnswer": 3,
          "explanation": "Multimodal merujuk pada jenis data yang dipahami model, bukan perangkat, bahasa, atau jumlah model."
        },
        {
          "id": "q4-4",
          "question": "Anda setiap minggu meminta Gemini merapikan laporan dengan aturan gaya yang sama dan selalu menempel ulang aturannya. Fitur mana yang menghemat langkah ini?",
          "options": [
            "Canvas, karena bisa menyimpan prompt lama",
            "Gems, dengan aturan gaya disimpan sebagai instruksi tetap",
            "Double-check response, karena mengingat aturan gaya dari chat sebelumnya",
            "Deep Research, karena menyusun laporan otomatis"
          ],
          "correctAnswer": 1,
          "explanation": "Gem menyimpan instruksi dan berkas rujukan untuk dipakai berulang. Canvas hanya ruang edit, dan Deep Research untuk riset sumber web."
        },
        {
          "id": "q4-5",
          "question": "Anda ingin menyunting draf proposal sambil terus berdiskusi dengan Gemini tentang perubahannya. Fitur apa yang paling cocok?",
          "options": [
            "Deep Research, karena menulis ulang seluruh dokumen secara otomatis tanpa perlu diskusi",
            "Gems, karena menampilkan dokumen di samping chat",
            "Canvas, karena dokumen tampil di panel samping dan bisa diedit bersama chat",
            "Double-check response, karena mengedit teks langsung"
          ],
          "correctAnswer": 2,
          "explanation": "Canvas dirancang untuk menyunting dokumen atau kode berdampingan dengan percakapan. Fitur lain punya fungsi yang berbeda."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Aplikasi terhubung",
          "question": "Anda ingin Gemini mencari penawaran vendor di email lalu membandingkannya dengan berkas anggaran. Kemampuan khas mana yang dipakai?",
          "options": [
            "Double-check response, yang membaca isi Gmail dan Drive untuk mencocokkan jawaban",
            "Pembuat gambar, yang mengubah email dan berkas anggaran menjadi tabel perbandingan",
            "Mode berpikir, yang otomatis mengakses semua akun Google tanpa perlu izin",
            "Aplikasi terhubung, yang dengan izin akun Google membuka akses ke Gmail dan Drive"
          ],
          "correctAnswer": 3,
          "explanation": "Aplikasi terhubung memberi Gemini akses ke Gmail, Drive, dan layanan lain setelah Anda mengizinkannya. Double-check hanya memeriksa jawaban terhadap Pencarian Google."
        },
        "replica": {
          "title": "Cek Pemahaman: Gems",
          "question": "Anda mengulang instruksi gaya yang sama di setiap chat untuk merapikan laporan. Kontrol mana yang menghapus kebutuhan itu?",
          "options": [
            "Cari Chat, karena pencarian riwayat akan menjalankan ulang instruksi lama di setiap chat baru",
            "Gems, asisten buatan sendiri dengan instruksi tetap yang bisa dipakai berulang",
            "Alat pembuat gambar, karena alat ini menyimpan gaya penulisan Anda",
            "Pilihan model, karena model besar selalu mengingat gaya dari chat sebelumnya"
          ],
          "correctAnswer": 1,
          "explanation": "Gem menyimpan instruksi tetap sehingga tidak perlu diketik ulang. Pencarian hanya menemukan chat lama dan tidak menjalankan instruksinya."
        },
        "prompting": {
          "title": "Cek Pemahaman: Aplikasi terhubung",
          "question": "Anda ingin mencari email penawaran harga. Prompt mana yang paling tepat dipakai dengan aplikasi terhubung?",
          "options": [
            "Cari email saya yang kira-kira membahas harga lalu simpulkan vendor mana yang terbaik",
            "@Gmail tampilkan semua email di kotak masuk saya dan pilih sendiri yang penting",
            "@Gmail cari email dari vendor percetakan dalam 14 hari terakhir tentang harga, lalu buat tabel tanggal dan penawaran",
            "Ingat-ingat email penawaran yang pernah saya terima dan ringkas tanpa perlu mencarinya"
          ],
          "correctAnswer": 2,
          "explanation": "Menyebut aplikasi, pengirim, rentang waktu, dan format membuat Gemini tidak menebak data mana yang dimaksud. Prompt longgar memaksa Gemini memilih sendiri."
        }
      }
    }
  },
  {
    "id": 5,
    "slug": "perplexity",
    "title": "Pengenalan Perplexity",
    "subtitle": "Mesin Jawaban AI & Pencarian Berbasis Sitasi Real-Time",
    "icon": "Search",
    "badge": "Mesin Riset Web",
    "estimatedMinutes": 10,
    "content": {
      "overview": {
        "tagline": "Mesin jawaban berbasis pencarian web, dengan sumber di setiap klaim",
        "description": "Perplexity menggabungkan pencarian web dengan model bahasa. Anda mengajukan pertanyaan, Perplexity mencari halaman yang relevan, lalu menyusun satu jawaban lengkap dengan sitasi bernomor yang bisa diklik ke sumbernya. Karena sumbernya terlihat, Anda bisa memeriksa sendiri apakah klaim itu benar-benar ada di halaman rujukan.",
        "developer": "Perplexity AI",
        "releaseYear": "2022",
        "keyAdvantages": [
          {
            "title": "Sitasi di setiap jawaban",
            "description": "Klaim dalam jawaban diberi nomor rujukan yang mengarah ke halaman asli, sehingga pembaca bisa memeriksa sumbernya.",
            "icon": "Link"
          },
          {
            "title": "Pro Search dan Deep Research",
            "description": "Pro Search menangani pertanyaan kompleks dengan beberapa langkah pencarian. Deep Research menyusun laporan yang lebih panjang dari banyak sumber.",
            "icon": "Filter"
          },
          {
            "title": "Spaces",
            "description": "Ruang kerja per topik atau proyek untuk mengelompokkan thread dan berkas, dengan instruksi khusus untuk ruang itu.",
            "icon": "FolderPlus"
          },
          {
            "title": "Pilihan sumber pencarian",
            "description": "Anda dapat mempersempit pencarian ke jenis sumber tertentu, misalnya akademik, dan pada paket tertentu juga ke berkas sendiri.",
            "icon": "SlidersHorizontal"
          }
        ],
        "bestFor": [
          "Riset awal dan pengecekan fakta yang perlu rujukan sumber",
          "Menelusuri berita dan topik terbaru yang tidak ada dalam data latihan model",
          "Mahasiswa dan peneliti yang mengumpulkan literatur sebelum membaca sumber aslinya"
        ],
        "uniqueCapabilities": [
          "Sitasi bernomor pada setiap klaim, langsung ke halaman sumber",
          "Pembatasan jenis sumber, misalnya akademik, agar hasil lebih relevan",
          "Pertanyaan lanjutan dalam thread yang sama tanpa mengulang konteks"
        ]
      },
      "interactiveReplica": {
        "llmName": "Perplexity AI",
        "badgeText": "Pro Search / Sitasi",
        "themeColor": "from-cyan-600 to-blue-800",
        "initialPrompt": "Apa saja kebijakan insentif kendaraan listrik di Indonesia yang berlaku saat ini? Sertakan sumber resmi.",
        "simulatedResponse": "Berdasarkan sumber yang ditemukan [1][2]:\n\n• **Insentif pajak**: Pemerintah memberi keringanan pajak untuk kendaraan listrik berbasis baterai dengan syarat tertentu [1].\n• **Syarat produksi lokal**: Sebagian insentif dikaitkan dengan tingkat komponen dalam negeri [2].\n\nPeriksa tanggal terbit tiap sumber, karena aturan ini dapat berubah.\n\n**Sumber:**\n[1] Siaran pers kementerian terkait\n[2] Peraturan yang dirujuk dalam berita",
        "hotspots": [
          {
            "id": "perplexity-guide-1",
            "x": 0,
            "y": 0,
            "title": "Pencarian baru dan Threads",
            "description": "Mulai pertanyaan baru, atau lanjutkan thread lama agar pertanyaan lanjutan memakai konteks yang sama.",
            "tag": "Navigasi"
          },
          {
            "id": "perplexity-guide-2",
            "x": 0,
            "y": 0,
            "title": "Spaces",
            "description": "Kelompokkan thread dan berkas per proyek, lalu beri instruksi khusus untuk ruang itu.",
            "tag": "Organisasi"
          },
          {
            "id": "perplexity-guide-3",
            "x": 0,
            "y": 0,
            "title": "Konektor dan kustomisasi",
            "description": "Hubungkan sumber data eksternal dan atur instruksi pribadi untuk gaya jawaban.",
            "tag": "Integrasi"
          },
          {
            "id": "perplexity-guide-4",
            "x": 0,
            "y": 0,
            "title": "Deep Research dan mode belajar",
            "description": "Deep Research menelusuri banyak sumber untuk laporan panjang. Mode belajar menjelaskan topik secara bertahap.",
            "tag": "Mode Pencarian"
          },
          {
            "id": "perplexity-guide-5",
            "x": 0,
            "y": 0,
            "title": "Pilihan model",
            "description": "Pada paket tertentu Anda bisa memilih model di balik jawaban. Bandingkan hasilnya bila topiknya penting.",
            "tag": "Multi-Model"
          },
          {
            "id": "perplexity-guide-6",
            "x": 0,
            "y": 0,
            "title": "Discover dan akun",
            "description": "Jelajahi topik yang sedang ramai, dan kelola paket langganan di menu akun.",
            "tag": "Eksplorasi"
          }
        ],
        "specialControls": {
          "type": "perplexity-sources",
          "title": "Perplexity Interactive Citation Viewer",
          "description": "Klik nomor sitasi untuk melihat sumber yang dirujuk, lalu nilai sendiri apakah sumbernya mendukung klaim."
        }
      },
      "promptingGuide": {
        "llmName": "Perplexity AI",
        "summary": "Perplexity bekerja terbaik bila pertanyaan spesifik, punya batas waktu atau wilayah, dan Anda memeriksa sumber yang dirujuk. Jangan menyalin jawaban tanpa membuka sitasinya.",
        "bestPractices": [
          "Tulis pertanyaan dengan batas yang jelas: topik, wilayah, dan periode waktu.",
          "Minta jenis sumber tertentu, misalnya laporan resmi atau jurnal, dan pilih sumber pencarian yang sesuai.",
          "Buka minimal dua sitasi dan cocokkan klaim kuncinya dengan isi halaman.",
          "Pakai Spaces untuk proyek riset yang berlangsung beberapa hari agar instruksi dan berkas tetap tersimpan."
        ],
        "tips": [
          {
            "title": "Riset terarah dengan Pro Search",
            "featureName": "Pro Search",
            "badge": "Pertanyaan kompleks",
            "promptExample": "Bandingkan skema pensiun JHT dan JP BPJS Ketenagakerjaan untuk karyawan swasta di Indonesia. Buat tabel dengan kolom iuran, syarat pencairan, dan manfaat. Gunakan hanya sumber resmi pemerintah atau BPJS, dan sebutkan tanggal terbit tiap sumber.",
            "explanation": "Prompt membatasi topik, bentuk tabel, jenis sumber, dan meminta tanggal terbit sehingga kelayakan data bisa dinilai.",
            "proTip": "Jika Perplexity mengajukan pertanyaan klarifikasi, jawab dengan spesifik agar hasilnya tidak melebar."
          },
          {
            "title": "Mencari literatur dengan sumber akademik",
            "featureName": "Sumber akademik",
            "badge": "Jurnal",
            "promptExample": "Cari studi dalam lima tahun terakhir tentang pengaruh aplikasi terapi perilaku kognitif terhadap kecemasan mahasiswa. Untuk setiap studi tulis penulis, tahun, ukuran sampel, dan temuan utama dalam satu kalimat. Beri tanda bila Anda tidak menemukan ukuran sampelnya.",
            "explanation": "Permintaan data terstruktur per studi dan penanda data yang hilang mengurangi risiko Perplexity mengisi detail yang tidak ada.",
            "proTip": "Sumber akademik tidak menjamin semua hasil telah ditinjau sejawat. Buka tiap sumber sebelum dikutip."
          },
          {
            "title": "Laporan panjang dengan Deep Research",
            "featureName": "Deep Research",
            "badge": "Laporan",
            "promptExample": "Susun laporan tentang tren pembayaran digital QRIS di UMKM Indonesia. Struktur: ringkasan 5 kalimat, tren utama, tantangan UMKM, rekomendasi untuk pemilik warung. Tandai setiap angka dengan sumber dan tahunnya.",
            "explanation": "Deep Research cocok untuk laporan yang butuh banyak sumber. Struktur yang diminta membuat hasilnya bisa langsung dipakai.",
            "proTip": "Mulai dengan pertanyaan sempit lebih dulu. Laporan panjang untuk pertanyaan yang kabur menghasilkan bagian yang tidak terpakai."
          },
          {
            "title": "Mengorganisir proyek dengan Spaces",
            "featureName": "Spaces",
            "badge": "Organisasi",
            "promptExample": "Instruksi Space \"Skripsi Bab 2\": Jawab dalam bahasa Indonesia formal. Selalu sertakan sitasi. Jika sumber tidak mendukung klaim, tulis \"belum ada sumber\". Fokus pada literatur tentang literasi digital remaja.",
            "explanation": "Instruksi pada Space berlaku untuk semua thread di dalamnya, jadi Anda tidak perlu mengulang aturan di tiap pertanyaan.",
            "proTip": "Pisahkan satu Space per proyek supaya sumber antarproyek tidak bercampur."
          }
        ]
      },
      "quiz": [
        {
          "id": "q5-1",
          "question": "Apa pembeda utama Perplexity dibanding mesin pencari yang hanya menampilkan daftar tautan?",
          "options": [
            "Perplexity menampilkan daftar tautan lebih banyak per halaman daripada mesin pencari",
            "Perplexity menyusun jawaban dari beberapa halaman dan menandai sumbernya dengan sitasi bernomor",
            "Perplexity menghasilkan jawaban yang sudah terverifikasi penuh sehingga sumber tidak perlu dibuka",
            "Perplexity menjawab dari ingatan model, lalu mencari sumber setelah jawaban selesai"
          ],
          "correctAnswer": 1,
          "explanation": "Perplexity mencari, membaca, lalu merangkum dengan rujukan. Anda tetap perlu membuka sumbernya untuk memastikan."
        },
        {
          "id": "q5-2",
          "question": "Anda menerima jawaban dengan lima sitasi. Apa langkah terbaik sebelum mengutipnya di tugas?",
          "options": [
            "Anggap benar karena ada angka sitasi",
            "Percaya klaim yang memiliki sitasi paling banyak",
            "Cek bahwa semua sitasi berasal dari situs berbeda, lalu anggap jawaban terverifikasi",
            "Buka sitasi penting dan cek apakah halaman itu memang memuat klaimnya"
          ],
          "correctAnswer": 3,
          "explanation": "Adanya sitasi tidak menjamin klaim sesuai dengan sumber. Pengecekan manual mencegah kutipan keliru."
        },
        {
          "id": "q5-3",
          "question": "Anda butuh rujukan dari jurnal ilmiah tentang literasi digital. Pengaturan mana yang paling sesuai?",
          "options": [
            "Pilih sumber akademik sebelum bertanya",
            "Pilih sumber berita, karena artikel jurnal biasanya dikutip di sana",
            "Matikan pencarian web",
            "Pilih Pro Search tanpa memilih sumber, karena otomatis hanya mencari jurnal"
          ],
          "correctAnswer": 0,
          "explanation": "Sumber akademik mengarahkan pencarian ke publikasi ilmiah. Media sosial dan tanpa sitasi tidak cocok untuk rujukan jurnal."
        },
        {
          "id": "q5-4",
          "question": "Anda mengerjakan skripsi selama sebulan dan ingin semua thread, berkas, serta aturan jawaban tersimpan rapi. Fitur apa yang tepat?",
          "options": [
            "Pencarian baru setiap hari dengan menyalin hasil lama secara manual",
            "Halaman Discover",
            "Spaces, dengan instruksi khusus dan berkas proyek",
            "Tombol bagikan pada satu thread"
          ],
          "correctAnswer": 2,
          "explanation": "Spaces dibuat untuk mengelompokkan riset per proyek dan menyimpan instruksi. Pencarian baru tidak menyimpan konteks."
        },
        {
          "id": "q5-5",
          "question": "Pertanyaan mana yang paling cocok untuk Deep Research dibanding pencarian biasa?",
          "options": [
            "Ibu kota Prancis apa?",
            "Berapa 15 dikali 12?",
            "Terjemahkan kata \"meeting\" ke bahasa Indonesia lalu berikan tiga contoh kalimat sehari-hari",
            "Susun laporan tentang adopsi pembayaran digital UMKM Indonesia dengan banyak sumber"
          ],
          "correctAnswer": 3,
          "explanation": "Deep Research untuk topik yang butuh banyak sumber dan laporan panjang. Tiga pertanyaan lain cukup dijawab cepat."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Sitasi",
          "question": "Seorang mahasiswa butuh riset awal yang klaimnya bisa dicek ke halaman asli. Keunggulan Perplexity mana yang paling relevan?",
          "options": [
            "Setiap klaim diberi nomor rujukan yang mengarah ke halaman sumber",
            "Jawabannya sudah diverifikasi sehingga sumbernya tidak perlu dibuka lagi",
            "Datanya selalu bersumber dari jurnal ilmiah yang sudah ditinjau sejawat",
            "Jawaban dihasilkan dari data latihan model tanpa mencari di web"
          ],
          "correctAnswer": 0,
          "explanation": "Sitasi bernomor memudahkan pembaca memeriksa sumber, tetapi pengecekan tetap tugas Anda. Sumber yang tampil tidak otomatis jurnal dan Perplexity mencari di web."
        },
        "replica": {
          "title": "Cek Pemahaman: Threads",
          "question": "Setelah mendapat jawaban tentang skema pensiun, Anda ingin bertanya lanjutan tanpa mengulang konteks. Apa yang tepat dilakukan?",
          "options": [
            "Buka pencarian baru dan tulis ulang semua latar belakang di pertanyaan pertama secara lengkap",
            "Buka Discover karena halaman itu menyimpan konteks pertanyaan terakhir Anda",
            "Lanjutkan di thread yang sama agar pertanyaan lanjutan memakai konteks sebelumnya",
            "Ganti model di pilihan model karena model baru otomatis mengingat thread lama"
          ],
          "correctAnswer": 2,
          "explanation": "Thread yang sama membawa konteks ke pertanyaan berikutnya. Pencarian baru mulai dari nol, dan Discover hanya menampilkan topik yang sedang ramai."
        },
        "prompting": {
          "title": "Cek Pemahaman: Sumber akademik",
          "question": "Anda mencari studi tentang aplikasi terapi bagi kecemasan mahasiswa. Prompt mana yang paling mengurangi risiko data karangan?",
          "options": [
            "Minta ringkasan semua studi terkait dalam satu paragraf yang mengalir dan meyakinkan",
            "Minta penulis, tahun, ukuran sampel, dan temuan tiap studi, lalu beri tanda bila ukuran sampel tidak ditemukan",
            "Minta ukuran sampel setiap studi dan lengkapi sendiri bila datanya tidak ditemukan",
            "Minta lima studi paling terkenal tanpa batas tahun dan tanpa format tertentu"
          ],
          "correctAnswer": 1,
          "explanation": "Format terstruktur dengan penanda data hilang membuat celah terlihat, bukan terisi tebakan. Meminta melengkapi sendiri justru mendorong detail yang tidak ada."
        }
      }
    }
  },
  {
    "id": 6,
    "slug": "copilot",
    "title": "Pengenalan Microsoft Copilot",
    "subtitle": "Asisten AI Terintegrasi Windows, Edge, & Microsoft 365",
    "icon": "Bot",
    "badge": "Produktivitas Kantor",
    "estimatedMinutes": 10,
    "content": {
      "overview": {
        "tagline": "Asisten AI Microsoft di aplikasi Copilot, Edge, Windows, dan Microsoft 365",
        "description": "Copilot adalah rangkaian asisten AI dari Microsoft yang bekerja bersama model dari beberapa penyedia. Ada Copilot untuk individu (aplikasi dan web), Copilot di peramban Edge, dan Microsoft 365 Copilot yang bekerja di Word, Excel, PowerPoint, Outlook, dan Teams untuk akun kerja yang berlisensi. Dua yang terakhir berbeda dalam akses data dan lisensi, jadi pastikan Anda memakai yang sesuai kebutuhan.",
        "developer": "Microsoft",
        "releaseYear": "2023",
        "keyAdvantages": [
          {
            "title": "Bekerja di aplikasi Microsoft 365",
            "description": "Pada akun kerja berlisensi, Copilot membantu menulis di Word, menganalisis data di Excel, membuat slide di PowerPoint, dan merangkum email di Outlook.",
            "icon": "FileCode"
          },
          {
            "title": "Mode percakapan",
            "description": "Pengguna dapat memilih mode seperti Smart, Think Deeper, Study and Learn, atau Search sesuai kebutuhan: cepat, bernalar, belajar, atau mencari web.",
            "icon": "Sliders"
          },
          {
            "title": "Membaca halaman di Edge",
            "description": "Copilot di Edge dapat merangkum halaman web yang sedang dibuka dan membantu membandingkannya.",
            "icon": "Sidebar"
          },
          {
            "title": "Input suara dan gambar",
            "description": "Copilot Voice untuk percakapan lisan, dan Copilot Vision untuk membahas apa yang tampil di layar atau kamera pada perangkat yang mendukung.",
            "icon": "Sparkles"
          }
        ],
        "bestFor": [
          "Pekerja kantoran yang sehari-hari memakai Word, Excel, PowerPoint, Outlook, dan Teams",
          "Pengguna Windows dan Edge yang ingin bertanya tentang halaman atau berkas yang sedang dibuka",
          "Pelajar yang memakai mode belajar untuk dipandu menuju jawaban"
        ],
        "uniqueCapabilities": [
          "Microsoft 365 Copilot memakai data kerja Anda sebatas izin akses akun",
          "Pages dan Projects untuk mengumpulkan catatan dan pekerjaan terkait",
          "Pilihan mode: Smart, Think Deeper, Study and Learn, Search"
        ]
      },
      "interactiveReplica": {
        "llmName": "Microsoft Copilot",
        "badgeText": "Copilot / Edge / Microsoft 365",
        "themeColor": "from-blue-500 to-cyan-600",
        "initialPrompt": "Buat kerangka presentasi 6 slide untuk pelatihan keamanan siber bagi karyawan baru. Tiap slide berisi judul dan tiga poin singkat.",
        "simulatedResponse": "Berikut kerangka 6 slide:\n\n• **Slide 1**: Mengapa keamanan siber penting di kantor\n• **Slide 2**: Mengenali email phishing\n• **Slide 3**: Kata sandi dan autentikasi dua langkah\n• **Slide 4**: Aman memakai perangkat dan Wi-Fi\n• **Slide 5**: Cara melaporkan insiden\n• **Slide 6**: Ringkasan dan kuis singkat\n\nSetiap slide berisi tiga poin. Beri tahu saya jika ingin versi lebih singkat atau memakai contoh dari perusahaan Anda.",
        "hotspots": [
          {
            "id": "copilot-guide-1",
            "x": 0,
            "y": 0,
            "title": "Chat sementara dan chat baru",
            "description": "Chat sementara tidak disimpan di riwayat. Chat baru membuka sesi bersih tanpa konteks lama.",
            "tag": "Percakapan"
          },
          {
            "id": "copilot-guide-2",
            "x": 0,
            "y": 0,
            "title": "Library, Tasks, Projects, Discover",
            "description": "Library menyimpan riwayat dan berkas, Tasks untuk daftar tugas, Projects untuk mengelompokkan pekerjaan, Discover untuk inspirasi.",
            "tag": "Navigasi"
          },
          {
            "id": "copilot-guide-3",
            "x": 0,
            "y": 0,
            "title": "Imagine dan Experiments",
            "description": "Imagine membuat gambar dari deskripsi teks. Experiments memuat fitur yang masih diuji dan bisa berubah.",
            "tag": "Kreasi"
          },
          {
            "id": "copilot-guide-4",
            "x": 0,
            "y": 0,
            "title": "Pilihan mode",
            "description": "Smart menyesuaikan kedalaman jawaban, Think Deeper untuk penalaran lebih panjang, Study and Learn untuk belajar bertahap, Search untuk jawaban web dengan sitasi.",
            "tag": "Mode Respons"
          },
          {
            "id": "copilot-guide-5",
            "x": 0,
            "y": 0,
            "title": "Menu lampiran (+)",
            "description": "Tambahkan gambar atau berkas, mulai Deep Research, dan gunakan konektor bila tersedia di akun Anda.",
            "tag": "Input"
          },
          {
            "id": "copilot-guide-6",
            "x": 0,
            "y": 0,
            "title": "Suara dan pengaturan",
            "description": "Bicara dengan Copilot Voice, lalu atur bahasa, tema, dan memori dari pengaturan.",
            "tag": "Akun"
          }
        ],
        "specialControls": {
          "type": "copilot-styles",
          "title": "Microsoft Copilot Style Switcher",
          "description": "Pilih gaya jawaban untuk melihat bagaimana pilihan itu mengubah panjang dan nada hasil."
        }
      },
      "promptingGuide": {
        "llmName": "Microsoft Copilot",
        "summary": "Pilih Copilot yang tepat (aplikasi, Edge, atau Microsoft 365), pilih mode sesuai tugas, dan beri konteks berkas atau halaman yang dimaksud. Jangan memasukkan data rahasia kantor ke Copilot versi individu.",
        "bestPractices": [
          "Pakai Microsoft 365 Copilot untuk data kantor, dan aplikasi Copilot untuk individu bila tugasnya umum.",
          "Pilih Think Deeper untuk masalah bertahap seperti analisis, dan Search bila Anda butuh informasi web dengan sumber.",
          "Di Edge, sebut halaman atau PDF yang dibuka agar jawaban merujuk pada isinya.",
          "Periksa hasil rumus Excel dan angka pada draf sebelum dikirim."
        ],
        "tips": [
          {
            "title": "Menyusun rumus di Excel",
            "featureName": "Copilot di Excel",
            "badge": "Analisis data",
            "promptExample": "Pada tabel Penjualan kolom B berisi nilai penjualan. Buat kolom Komisi: 2% untuk penjualan di bawah 50 juta, 5% untuk 50 sampai 100 juta, 8% untuk di atas 100 juta. Jelaskan rumusnya per langkah dan beri contoh perhitungan untuk tiga baris pertama.",
            "explanation": "Prompt menyebut tabel, kolom, aturan bertingkat, dan meminta contoh sehingga hasilnya bisa diverifikasi.",
            "proTip": "Uji rumus pada tiga baris dengan nilai batas, misalnya tepat 50 juta dan 100 juta."
          },
          {
            "title": "Merangkum halaman atau PDF di Edge",
            "featureName": "Copilot di Edge",
            "badge": "Konteks halaman",
            "promptExample": "[Buka laporan PDF di Edge, lalu buka Copilot]\n\nRingkas laporan ini dalam 5 poin untuk manajer. Sebutkan nomor halaman tiap poin, dan daftar tiga risiko yang disebut di dalamnya.",
            "explanation": "Meminta nomor halaman memudahkan pengecekan, dan target pembaca menentukan tingkat detail.",
            "proTip": "Jika hasil tidak sesuai, tanya \"Bagian mana yang Anda gunakan untuk poin 3?\""
          },
          {
            "title": "Memilih mode sesuai tugas",
            "featureName": "Mode percakapan",
            "badge": "Smart, Think Deeper, Study",
            "promptExample": "[Mode: Study and Learn]\n\nSaya sedang belajar akuntansi dasar. Jelaskan perbedaan beban dan aset dengan contoh warung kopi. Setelah itu beri 3 pertanyaan untuk mengetes pemahaman saya, satu per satu.",
            "explanation": "Study and Learn memandu Anda menuju jawaban dan dapat menguji pemahaman, bukan hanya memberi jawaban langsung.",
            "proTip": "Gunakan Think Deeper untuk soal bertahap seperti perhitungan multi-langkah."
          },
          {
            "title": "Membuat draf di Word dan PowerPoint",
            "featureName": "Microsoft 365 Copilot",
            "badge": "Akun kerja",
            "promptExample": "Berdasarkan dokumen \"Proposal Digitalisasi Gudang\" ini, buat presentasi 7 slide untuk direksi. Sertakan satu slide biaya dan satu slide risiko, dan tambahkan catatan pembicara singkat.",
            "explanation": "Copilot memakai dokumen sumber, jumlah slide, dan audiens sebagai batas sehingga draf cukup dekat dengan kebutuhan.",
            "proTip": "Periksa semua angka di slide terhadap dokumen asli sebelum dipresentasikan."
          }
        ]
      },
      "quiz": [
        {
          "id": "q6-1",
          "question": "Anda ingin Copilot menjawab berdasarkan PDF yang sedang terbuka di Edge. Langkah paling tepat?",
          "options": [
            "Minta Copilot meringkas PDF tanpa membukanya, hanya dari nama berkas",
            "Buka Copilot di aplikasi terpisah lalu minta ringkasan PDF dengan menyebut judul dan nama pembuatnya saja, tanpa memuat isinya",
            "Gunakan Study and Learn tanpa membuka berkas PDF di Edge",
            "Buka Copilot di Edge, lalu minta ringkasan dan sebut bahwa jawaban harus merujuk pada halaman itu"
          ],
          "correctAnswer": 3,
          "explanation": "Copilot di Edge dapat membaca halaman yang dibuka. Tanpa konteks itu, jawabannya bersifat umum."
        },
        {
          "id": "q6-2",
          "question": "Kapan Think Deeper lebih tepat dibanding Smart?",
          "options": [
            "Saat hanya perlu menerjemahkan satu kalimat dengan cepat",
            "Saat masalah butuh penalaran bertahap, misalnya perhitungan atau analisis multi-langkah",
            "Saat ingin jawaban berisi sumber dari web terbaru",
            "Saat ingin membuat gambar dari deskripsi teks"
          ],
          "correctAnswer": 1,
          "explanation": "Think Deeper menghabiskan waktu lebih lama untuk bernalar. Tugas ringan tidak membutuhkannya."
        },
        {
          "id": "q6-3",
          "question": "Karyawan ingin Copilot merangkum email dan dokumen kantor dalam batas izin akses mereka. Pilihan yang sesuai?",
          "options": [
            "Copilot individu dengan akun pribadi",
            "Chatbot publik yang dibuka di peramban kantor",
            "Microsoft 365 Copilot dengan akun kerja berlisensi",
            "Mode Search di Copilot individu agar hasilnya mengutip sumber"
          ],
          "correctAnswer": 2,
          "explanation": "Microsoft 365 Copilot bekerja di dalam lingkungan akun kerja. Versi individu tidak mengakses data kantor."
        },
        {
          "id": "q6-4",
          "question": "Anda sedang belajar dan ingin dipandu, bukan langsung diberi jawaban. Mode yang cocok?",
          "options": [
            "Study and Learn",
            "Search, yang menampilkan jawaban langsung beserta sumber dari web",
            "Smart, yang memberi jawaban cepat dan langsung tanpa memandu langkahnya",
            "Imagine"
          ],
          "correctAnswer": 0,
          "explanation": "Study and Learn menjelaskan konsep dan membimbing menuju jawaban serta bisa menguji Anda. Mode lain fokus pada jawaban atau gambar."
        },
        {
          "id": "q6-5",
          "question": "Apa risiko utama memasukkan dokumen rahasia perusahaan ke Copilot versi individu?",
          "options": [
            "Dokumen otomatis terbagikan ke seluruh rekan di kantor",
            "Data bisa berada di luar kebijakan keamanan perusahaan, jadi gunakan akun kerja yang disetujui",
            "Ringkasan menjadi kurang akurat karena dokumen yang terlalu formal sulit dipahami model bahasa mana pun",
            "Copilot hanya bisa membaca dokumen berbahasa Inggris"
          ],
          "correctAnswer": 1,
          "explanation": "Kebijakan data perusahaan biasanya mengatur alat yang disetujui. Versi individu tidak tunduk pada kontrol itu."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Microsoft 365",
          "question": "Seorang staf ingin merangkum email di Outlook dan membuat slide dari dokumen kantor. Produk Copilot mana yang paling sesuai?",
          "options": [
            "Copilot Vision, karena fitur ini membuat slide dari apa yang tampil di kamera",
            "Microsoft 365 Copilot pada akun kerja berlisensi, yang bekerja di Word, Excel, PowerPoint, dan Outlook",
            "Copilot Voice, karena percakapan lisan otomatis tersambung ke dokumen kantor",
            "Mode Search, karena mode ini membaca email dan berkas kantor lewat sitasi web"
          ],
          "correctAnswer": 1,
          "explanation": "Microsoft 365 Copilot memakai data kerja sebatas izin akun. Vision membahas layar atau kamera, Voice untuk percakapan lisan, dan Search mencari informasi di web."
        },
        "replica": {
          "title": "Cek Pemahaman: Chat sementara",
          "question": "Anda ingin bertanya hal sensitif dan tidak ingin obrolannya muncul di riwayat. Kontrol mana yang tepat?",
          "options": [
            "Chat sementara, karena obrolan tidak disimpan di riwayat",
            "Chat baru, karena sesi bersih otomatis menghapus semua riwayat sebelumnya",
            "Library, karena fitur ini menghapus berkas dan obrolan setelah dibuka",
            "Discover, karena halaman ini menyembunyikan obrolan dari riwayat akun"
          ],
          "correctAnswer": 0,
          "explanation": "Chat sementara tidak masuk riwayat. Chat baru hanya memulai sesi tanpa konteks lama, sedangkan riwayat sebelumnya tetap tersimpan."
        },
        "prompting": {
          "title": "Cek Pemahaman: Copilot di Excel",
          "question": "Anda meminta Copilot membuat kolom komisi bertingkat. Cara memeriksa rumusnya yang paling tepat?",
          "options": [
            "Percaya hasilnya karena rumus buatan Copilot sudah pasti sesuai aturan Anda",
            "Periksa baris terakhir saja karena kesalahan rumus selalu muncul di sana",
            "Uji pada tiga baris dengan nilai batas, misalnya tepat 50 juta dan 100 juta",
            "Ganti ke mode Study and Learn lalu anggap rumusnya otomatis sudah terverifikasi"
          ],
          "correctAnswer": 2,
          "explanation": "Nilai batas adalah tempat kesalahan aturan bertingkat paling mudah muncul. Menerima hasil tanpa uji berisiko, dan mengganti mode tidak memverifikasi rumus."
        }
      }
    }
  },
  {
    "id": 7,
    "slug": "meta-ai",
    "title": "Pengenalan Meta AI",
    "subtitle": "Keunggulan Model Open-Source Llama & Integrasi Media Sosial",
    "icon": "Share2",
    "badge": "Media Sosial & Open Source",
    "estimatedMinutes": 10,
    "content": {
      "overview": {
        "tagline": "Asisten AI gratis di WhatsApp, Instagram, Messenger, dan aplikasi Meta AI, dibangun di atas model Llama",
        "description": "Meta AI adalah asisten AI buatan Meta yang tersedia di WhatsApp, Instagram, Facebook, dan Messenger, serta di aplikasi Meta AI tersendiri yang dirilis April 2025 dengan model Llama 4. Anda bisa bertanya, membuat dan mengedit gambar, atau berbicara lewat suara. Meta AI juga dipakai di kacamata Ray-Ban Meta. Modelnya, Llama, dirilis dengan bobot terbuka di bawah lisensi Meta sehingga developer bisa mengunduhnya.",
        "developer": "Meta",
        "releaseYear": "2023 - 2025",
        "keyAdvantages": [
          {
            "title": "Ada di aplikasi yang sudah dipakai",
            "description": "Cukup ketik pertanyaan di chat WhatsApp, Instagram, atau Messenger. Tidak perlu membuka situs atau membuat akun baru.",
            "icon": "MessageCircle"
          },
          {
            "title": "Bisa dipanggil di grup chat",
            "description": "Sebut @Meta AI di grup agar semua anggota melihat jawabannya dan bisa langsung menanggapi, misalnya saat memilih tempat makan.",
            "icon": "Users"
          },
          {
            "title": "Membuat dan mengedit gambar",
            "description": "Buat gambar dari deskripsi teks, lalu minta perubahan lewat percakapan. Hasilnya bisa dikirim ke teman atau dibagikan ke media sosial.",
            "icon": "Wand2"
          },
          {
            "title": "Model Llama dengan bobot terbuka",
            "description": "Developer dapat mengunduh Llama dan menjalankannya sendiri sesuai lisensi Meta. Meta AI di aplikasi hanyalah salah satu produk di atasnya.",
            "icon": "Code"
          }
        ],
        "bestFor": [
          "Pengguna WhatsApp dan Instagram yang butuh jawaban cepat tanpa pindah aplikasi",
          "Kelompok yang berdiskusi bersama, misalnya merencanakan acara atau perjalanan",
          "Pembuatan gambar santai untuk stiker, ilustrasi postingan, atau bahan kreatif",
          "Developer yang ingin mempelajari model Llama secara langsung"
        ],
        "uniqueCapabilities": [
          "Dipanggil dengan @Meta AI di chat pribadi maupun grup",
          "Membuat dan mengedit gambar lewat percakapan, termasuk perintah /imagine di chat",
          "Percakapan suara di aplikasi Meta AI",
          "Feed Discover di aplikasi untuk melihat prompt yang dibagikan pengguna lain secara sukarela"
        ]
      },
      "interactiveReplica": {
        "llmName": "Meta AI",
        "badgeText": "WhatsApp / Instagram / Imagine",
        "themeColor": "from-blue-600 via-indigo-600 to-pink-500",
        "initialPrompt": "/imagine pemandangan gunung berkabut saat fajar, gaya lukisan cat air, warna lembut",
        "simulatedResponse": "Meta AI membuat gambar sesuai deskripsi Anda: gunung berkabut saat fajar dengan sapuan cat air dan warna lembut. Jika kurang pas, tulis perubahan untuk satu elemen saja, misalnya \"tambahkan danau di depan\", lalu Meta AI akan menyesuaikan gambarnya.",
        "hotspots": [
          {
            "id": "meta-guide-1",
            "x": 0,
            "y": 0,
            "title": "Chat Baru dan Riwayat",
            "description": "Mulai percakapan baru dengan Meta AI atau buka kembali percakapan sebelumnya.",
            "tag": "Navigasi"
          },
          {
            "id": "meta-guide-2",
            "x": 0,
            "y": 0,
            "title": "Media dan Hasil Kreasi",
            "description": "Tempat gambar yang Anda buat dan foto yang pernah diunggah, supaya mudah dipakai lagi.",
            "tag": "Hasil Kreasi"
          },
          {
            "id": "meta-guide-3",
            "x": 0,
            "y": 0,
            "title": "Discover",
            "description": "Feed berisi prompt dan hasil yang dibagikan pengguna lain. Konten Anda muncul di sini hanya jika Anda memilih membagikannya.",
            "tag": "Inspirasi"
          },
          {
            "id": "meta-guide-4",
            "x": 0,
            "y": 0,
            "title": "Pilihan Mode Respons",
            "description": "Pilih jawaban cepat untuk pertanyaan singkat atau jawaban lebih mendalam untuk analisis. Opsi yang tampil bergantung pada versi aplikasi.",
            "tag": "Model"
          },
          {
            "id": "meta-guide-5",
            "x": 0,
            "y": 0,
            "title": "Tambah Media dan File",
            "description": "Unggah foto atau dokumen agar Meta AI menjelaskan, merangkum, atau mengeditnya.",
            "tag": "Input"
          },
          {
            "id": "meta-guide-6",
            "x": 0,
            "y": 0,
            "title": "Profil dan Pengaturan",
            "description": "Atur preferensi akun, riwayat, dan privasi, termasuk apa yang dibagikan ke feed Discover.",
            "tag": "Akun"
          }
        ],
        "specialControls": {
          "type": "meta-imagine",
          "title": "Meta Imagine Interactive Preview",
          "description": "Coba simulasi pembuatan gambar dengan perintah /imagine di bawah."
        }
      },
      "promptingGuide": {
        "llmName": "Meta AI",
        "summary": "Memakai Meta AI untuk pertanyaan cepat di chat, diskusi grup dengan @Meta AI, serta membuat dan memperbaiki gambar secara bertahap.",
        "bestPractices": [
          "Sebut subjek, gaya, suasana, dan warna dalam satu prompt gambar, lalu ubah satu elemen per iterasi.",
          "Di grup, sebut @Meta AI dan tulis konteks lengkap di pesan yang sama, karena Meta AI hanya merespons pesan yang ditujukan kepadanya.",
          "Jangan kirim data sensitif seperti nomor KTP, kata sandi, atau data pelanggan ke Meta AI.",
          "Cek ulang fakta penting seperti harga, jadwal, dan berita terbaru di sumber resmi."
        ],
        "tips": [
          {
            "title": "Membuat gambar dengan /imagine lalu menyempurnakannya",
            "featureName": "Pembuatan Gambar Meta AI",
            "badge": "Gambar",
            "promptExample": "/imagine poster kedai kopi kecil di Yogyakarta saat hujan sore, gaya ilustrasi datar, dominan cokelat dan krem, ruang kosong di bagian atas untuk judul\n\nSetelah gambar muncul:\nUbah langit menjadi lebih gelap dan tambahkan lampu kuning di jendela kedai. Pertahankan komposisi lainnya.",
            "explanation": "Prompt pertama menyebut objek, lokasi, gaya, warna, dan tata letak, sehingga hasil awal lebih dekat dengan kebutuhan. Prompt kedua hanya mengubah dua elemen agar bagian lain tetap sama.",
            "proTip": "Generator gambar sering salah mengeja teks. Sisakan area judul kosong, lalu tambahkan tulisan di aplikasi desain."
          },
          {
            "title": "Merencanakan acara bersama di grup WhatsApp",
            "featureName": "Meta AI di Grup Chat",
            "badge": "Grup Chat",
            "promptExample": "@Meta AI kami 5 orang berangkat dari Bandung, ingin liburan 3 hari 2 malam di Yogyakarta dengan budget Rp3 juta per orang termasuk transport. Buat itinerary per hari, sebutkan perkiraan biaya makan dan tiket masuk, dan beri dua opsi penginapan dengan kisaran harga.",
            "explanation": "Jumlah orang, durasi, dan budget ada dalam satu pesan, jadi Meta AI tidak perlu menebak. Anggota lain bisa membalas dengan preferensi mereka.",
            "proTip": "Harga dan jadwal bisa berubah. Cek ke situs resmi sebelum memesan."
          },
          {
            "title": "Meminta ide caption dengan konteks yang jelas",
            "featureName": "Meta AI di Instagram",
            "badge": "Konten",
            "promptExample": "Saya punya toko roti rumahan di Malang. Buat 5 caption Instagram untuk foto roti sobek cokelat yang baru keluar oven. Nada hangat dan santai, maksimal 2 kalimat, akhiri dengan ajakan pesan lewat DM. Jangan pakai kata \"nikmat\".",
            "explanation": "Prompt menyebut jenis usaha, produk, jumlah, nada, panjang, ajakan, dan kata terlarang, sehingga hasilnya tidak generik.",
            "proTip": "Jika satu caption cocok, minta variasinya dengan satu perubahan saja, misalnya nada yang lebih lucu."
          }
        ]
      },
      "quiz": [
        {
          "id": "q7-1",
          "question": "Anda di grup WhatsApp dan ingin Meta AI membantu memilih tempat makan. Cara yang tepat adalah...",
          "options": [
            "Menyimpan Meta AI sebagai kontak lalu bertanya di chat pribadi dan menyalin jawabannya ke grup",
            "Mengetik pertanyaan di grup tanpa menyebut Meta AI lalu menunggu ia menjawab",
            "Menyebut @Meta AI di grup disertai kriteria lokasi dan budget",
            "Menyalin riwayat grup ke chat pribadi Meta AI sebelum bertanya"
          ],
          "correctAnswer": 2,
          "explanation": "Meta AI dipanggil dengan menyebutnya di chat. Kriteria yang lengkap membuat jawabannya relevan untuk semua anggota."
        },
        {
          "id": "q7-2",
          "question": "Apa hubungan antara Llama dan Meta AI?",
          "options": [
            "Llama adalah keluarga model Meta, dan Meta AI adalah asisten yang dibangun di atasnya",
            "Llama adalah nama lain dari aplikasi Meta AI",
            "Llama adalah fitur pencarian di dalam aplikasi Meta AI",
            "Meta AI adalah model dasarnya, dan Llama adalah aplikasi chat yang dibangun di atasnya"
          ],
          "correctAnswer": 0,
          "explanation": "Llama adalah model dasarnya, sedangkan Meta AI adalah produk yang dipakai pengguna di aplikasi."
        },
        {
          "id": "q7-3",
          "question": "Mana prompt gambar yang paling mungkin menghasilkan gambar sesuai kebutuhan?",
          "options": [
            "/imagine kucing lucu yang sedang duduk",
            "/imagine gambar kucing yang bagus dan keren sekali",
            "/imagine sesuatu tentang hewan peliharaan di rumah yang suasananya hangat, lucu, dan menarik untuk dilihat",
            "/imagine ilustrasi datar kucing oranye tidur di jendela, hujan di luar, warna hangat"
          ],
          "correctAnswer": 3,
          "explanation": "Prompt yang menyebut subjek, aksi, suasana, gaya, dan warna memberi arahan yang cukup. Prompt singkat atau samar menghasilkan gambar acak."
        },
        {
          "id": "q7-4",
          "question": "Anda ingin mengubah satu bagian gambar hasil Meta AI tanpa mengubah sisanya. Langkah terbaik?",
          "options": [
            "Menghapus percakapan lalu membuat gambar baru dari nol",
            "Minta perubahan spesifik pada satu elemen dan nyatakan bagian lain harus dipertahankan",
            "Menulis ulang seluruh prompt dengan kata yang lebih panjang",
            "Meminta gambar dibuat ulang dengan tambahan kata sama persis tanpa menyebut bagian yang berubah"
          ],
          "correctAnswer": 1,
          "explanation": "Perubahan satu elemen per iterasi membuat hasil lebih terkendali. Menulis ulang seluruh prompt cenderung mengubah semuanya."
        },
        {
          "id": "q7-5",
          "question": "Teman Anda khawatir prompt yang ia tulis di Meta AI otomatis tampil di feed Discover. Penjelasan yang benar?",
          "options": [
            "Semua prompt tampil di Discover kecuali dihapus satu per satu setelahnya oleh pengguna",
            "Hanya prompt gambar yang tampil, prompt teks tidak pernah",
            "Prompt hanya tampil di Discover jika pengguna memilih untuk membagikannya",
            "Prompt tampil otomatis jika pengguna mengaktifkan riwayat percakapan"
          ],
          "correctAnswer": 2,
          "explanation": "Discover berisi konten yang dibagikan secara sukarela. Pengaturan privasi di aplikasi menentukan apa yang boleh tampil."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Meta AI di grup chat",
          "question": "Empat teman di grup WhatsApp sedang bingung memilih tempat makan dan ingin semua anggota melihat saran dari AI. Cara apa yang paling sesuai dengan kemampuan Meta AI?",
          "options": [
            "Menanyakannya di chat pribadi, lalu menyalin jawabannya ke grup",
            "Membuat akun Meta AI terpisah dan mengundangnya ke grup lewat tautan",
            "Menyebut @Meta AI di grup supaya jawabannya tampil untuk semua anggota",
            "Meminta satu anggota menjalankan Llama di komputernya lalu mengirim hasilnya"
          ],
          "correctAnswer": 2,
          "explanation": "Meta AI bisa dipanggil langsung di grup dengan @Meta AI, sehingga jawabannya terlihat semua anggota. Menyalin dari chat pribadi memang bisa, tetapi tidak memakai kemampuan grup tersebut."
        },
        "replica": {
          "title": "Cek Pemahaman: Feed Discover",
          "question": "Anda membuat gambar gunung dengan /imagine di aplikasi Meta AI. Apa yang menentukan apakah gambar itu muncul di feed Discover?",
          "options": [
            "Gambar muncul di sana hanya jika Anda memilih membagikannya",
            "Semua gambar otomatis muncul di sana agar bisa dilihat pengguna lain",
            "Gambar muncul setelah Anda menyimpannya di bagian Media dan Hasil Kreasi",
            "Gambar muncul jika prompt-nya memakai gaya yang sedang populer"
          ],
          "correctAnswer": 0,
          "explanation": "Discover menampilkan prompt dan hasil yang dibagikan pengguna secara sukarela. Menyimpan gambar di Media dan Hasil Kreasi hanya membuatnya mudah dipakai lagi oleh Anda."
        },
        "prompting": {
          "title": "Cek Pemahaman: Mengedit gambar bertahap",
          "question": "Hasil /imagine poster kedai kopi sudah bagus, tetapi Anda ingin langitnya lebih gelap. Prompt lanjutan mana yang paling tepat?",
          "options": [
            "Buat ulang poster kedai kopi dengan prompt baru yang sama sekali berbeda",
            "Ubah langit, ganti gaya ilustrasi, ubah warna kedai, dan tambahkan orang di depan kedai",
            "Perbaiki posternya supaya terlihat lebih bagus dan lebih profesional",
            "Ubah langit menjadi lebih gelap. Pertahankan komposisi dan elemen lainnya."
          ],
          "correctAnswer": 3,
          "explanation": "Mengubah satu elemen sambil meminta sisanya dipertahankan membuat perubahan mudah dikendalikan. Banyak perubahan sekaligus atau permintaan yang samar membuat hasil sulit ditebak."
        }
      }
    }
  },
  {
    "id": 8,
    "slug": "deepseek",
    "title": "Pengenalan DeepSeek",
    "subtitle": "Inovasi Efisiensi Biaya & Penalaran Logika V3/R1",
    "icon": "BrainCircuit",
    "badge": "Inovasi Biaya & Reasoning",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Model AI dari DeepSeek dengan mode penalaran DeepThink dan bobot terbuka berlisensi MIT",
        "description": "DeepSeek adalah perusahaan AI asal Hangzhou, Tiongkok. Model penalaran DeepSeek-R1 dirilis Januari 2025 dan bobotnya terbuka dengan lisensi MIT, termasuk versi distilasi berukuran 1,5B sampai 70B parameter yang dibangun di atas Qwen2.5 dan Llama 3. R1 memiliki 671 miliar parameter total dengan 37 miliar aktif per token (arsitektur Mixture of Experts) dan konteks 128K. Di situs dan aplikasi DeepSeek, tombol DeepThink mengaktifkan R1 dan menampilkan proses berpikirnya sebelum jawaban akhir.",
        "developer": "DeepSeek",
        "releaseYear": "2024 - 2025",
        "keyAdvantages": [
          {
            "title": "Penalaran yang terlihat",
            "description": "Dengan DeepThink, Anda bisa membaca langkah berpikir model sebelum jawaban akhir, lalu memeriksa apakah logikanya masuk akal.",
            "icon": "Workflow"
          },
          {
            "title": "Bobot terbuka berlisensi MIT",
            "description": "Bobot R1 boleh diunduh, dimodifikasi, dan dipakai komersial. Versi distilasi yang kecil bisa dijalankan sendiri di perangkat sendiri.",
            "icon": "Download"
          },
          {
            "title": "Arsitektur Mixture of Experts",
            "description": "Hanya sebagian parameter yang aktif untuk tiap token, sehingga model besar bisa dilayani dengan komputasi lebih hemat.",
            "icon": "Coins"
          },
          {
            "title": "Kuat untuk matematika dan koding",
            "description": "Model penalaran cocok untuk soal bertahap seperti matematika, logika, dan debugging yang membutuhkan banyak langkah.",
            "icon": "Code2"
          }
        ],
        "bestFor": [
          "Mahasiswa dan programmer yang butuh bantuan debugging atau algoritma",
          "Soal matematika dan logika bertahap yang jawabannya perlu diperiksa langkahnya",
          "Developer yang ingin menjalankan model penalaran sendiri secara lokal",
          "Peneliti yang ingin mempelajari cara kerja model penalaran terbuka"
        ],
        "uniqueCapabilities": [
          "Tombol DeepThink untuk menampilkan proses berpikir sebelum jawaban akhir",
          "Pencarian web yang dapat dipadukan dengan model di situs dan aplikasi",
          "Bobot R1 dan versi distilasinya dapat dijalankan lokal lewat alat seperti Ollama atau LM Studio",
          "Unggah file untuk dibaca dan dianalisis dalam percakapan"
        ]
      },
      "interactiveReplica": {
        "llmName": "DeepSeek",
        "badgeText": "DeepSeek-V3 / DeepSeek-R1 (DeepThink)",
        "themeColor": "from-blue-700 via-indigo-800 to-slate-900",
        "initialPrompt": "Ada 3 kotak berlabel Apel, Jeruk, dan Campuran. Semua label salah. Kotak mana yang harus dibuka pertama, dan jelaskan alasannya langkah demi langkah?",
        "simulatedResponse": "Buka kotak berlabel \"Campuran\" terlebih dahulu.\n\nAlasannya: semua label salah, jadi kotak \"Campuran\" pasti berisi satu jenis buah saja. Jika Anda mengambil satu buah dan hasilnya apel, kotak itu adalah kotak Apel. Kotak berlabel \"Jeruk\" tidak boleh berisi jeruk dan Apel sudah terpakai, jadi isinya campuran. Kotak berlabel \"Apel\" otomatis berisi jeruk.",
        "hotspots": [
          {
            "id": "deepseek-guide-1",
            "x": 0,
            "y": 0,
            "title": "Chat Baru dan Riwayat",
            "description": "Mulai obrolan baru atau buka kembali percakapan lama dari daftar riwayat di sidebar.",
            "tag": "Navigasi"
          },
          {
            "id": "deepseek-guide-2",
            "x": 0,
            "y": 0,
            "title": "DeepThink (R1)",
            "description": "Aktifkan model penalaran R1. Jawaban akan didahului proses berpikir yang bisa Anda baca. Cocok untuk matematika, logika, dan debugging.",
            "tag": "Penalaran"
          },
          {
            "id": "deepseek-guide-3",
            "x": 0,
            "y": 0,
            "title": "Blok Proses Berpikir",
            "description": "Buka atau tutup bagian yang berisi langkah pertimbangan model. Berguna untuk memeriksa apakah asumsi dan langkahnya benar.",
            "tag": "Transparansi"
          },
          {
            "id": "deepseek-guide-4",
            "x": 0,
            "y": 0,
            "title": "Search",
            "description": "Tambahkan pencarian web agar jawaban bisa memakai informasi terbaru. Tetap cek sumbernya sendiri.",
            "tag": "Akses Web"
          },
          {
            "id": "deepseek-guide-5",
            "x": 0,
            "y": 0,
            "title": "Pilihan Mode Model",
            "description": "Pilih mode yang tersedia di aplikasi sesuai kebutuhan, dari jawaban cepat sampai analisis lebih dalam. Nama dan jumlah opsi dapat berubah.",
            "tag": "Mode"
          },
          {
            "id": "deepseek-guide-6",
            "x": 0,
            "y": 0,
            "title": "Unggah, Profil, dan Pengaturan",
            "description": "Lampirkan berkas untuk dibaca, serta kelola profil dan pengaturan akun.",
            "tag": "Akun"
          }
        ],
        "specialControls": {
          "type": "deepseek-reasoning",
          "title": "DeepSeek-R1 Thought Chain Viewer",
          "description": "Klik tombol \"Lihat Alur Pikir R1\" untuk melihat bagaimana model menyusun pertimbangannya."
        }
      },
      "promptingGuide": {
        "llmName": "DeepSeek",
        "summary": "Memakai DeepThink untuk tugas bertahap, menulis prompt yang langsung ke inti masalah, dan memilih kapan tidak perlu mode penalaran.",
        "bestPractices": [
          "Aktifkan DeepThink untuk matematika, logika, dan debugging. Untuk ringkasan atau terjemahan sederhana, mode biasa lebih cepat.",
          "Jelaskan masalah secara langsung. Dokumentasi R1 menyebut contoh few-shot cenderung menurunkan kualitas jawabannya.",
          "Untuk soal hitungan, minta penalaran bertahap dan hasil akhir yang ditandai jelas supaya mudah diperiksa.",
          "Baca proses berpikirnya, tetapi verifikasi hasil akhir sendiri, terutama angka dan kode.",
          "Jangan unggah data rahasia ke layanan web tanpa membaca kebijakan privasinya. Untuk data sensitif, pertimbangkan menjalankan versi lokal."
        ],
        "tips": [
          {
            "title": "Debugging rekursi dengan DeepThink",
            "featureName": "DeepThink (R1)",
            "badge": "Debugging",
            "promptExample": "[Aktifkan DeepThink]\n\nFungsi Python berikut menghasilkan RecursionError saat diberi list 100.000 elemen.\n\n[tempel kode]\n\n1. Jelaskan penyebab pastinya.\n2. Ubah menjadi versi iteratif.\n3. Tulis 3 tes sederhana untuk membuktikan hasilnya sama dengan versi lama.",
            "explanation": "Masalah, gejala, dan tiga keluaran yang diminta disebut jelas. DeepThink menelusuri penyebab sebelum menulis kode, jadi Anda bisa memeriksa diagnosisnya.",
            "proTip": "Jalankan tes yang diminta di komputer Anda. Kode hasil AI tetap perlu dibuktikan."
          },
          {
            "title": "Soal hitungan yang mudah diperiksa",
            "featureName": "DeepThink untuk matematika",
            "badge": "Matematika",
            "promptExample": "[Aktifkan DeepThink]\n\nCicilan motor Rp1,2 juta per bulan selama 36 bulan. Total bayar Rp43,2 juta. Harga tunainya Rp35 juta. Hitung total bunga dan bunga rata-rata per tahun dari harga tunai. Tunjukkan rumus di setiap langkah dan tulis jawaban akhir di baris terakhir dengan label \"Jawaban:\".",
            "explanation": "Meminta rumus tiap langkah dan jawaban berlabel membuat Anda bisa menelusuri kesalahan dengan cepat.",
            "proTip": "Cocokkan satu langkah dengan kalkulator sebelum mempercayai angka akhirnya."
          },
          {
            "title": "Menggabungkan Search dengan pertanyaan yang spesifik",
            "featureName": "Search + DeepThink",
            "badge": "Informasi Terbaru",
            "promptExample": "[Aktifkan Search]\n\nCari informasi terbaru tentang lisensi dan ukuran model DeepSeek-R1 serta versi distilasinya. Susun dalam tabel berisi nama model, ukuran, model dasar, dan lisensi. Tulis sumber tiap baris dan beri tanda jika sumber tidak jelas.",
            "explanation": "Pertanyaan menyebut keluaran berbentuk tabel dan meminta sumber, sehingga hasil pencarian bisa diperiksa satu per satu.",
            "proTip": "Buka tautan sumbernya sendiri untuk data penting seperti lisensi dan harga."
          }
        ]
      },
      "quiz": [
        {
          "id": "q8-1",
          "question": "Anda ingin DeepSeek menelusuri penyebab bug yang butuh banyak langkah. Pengaturan yang paling sesuai?",
          "options": [
            "Mematikan DeepThink dan meminta jawaban akhir saja tanpa langkah",
            "Menempelkan pesan error saja tanpa kode lalu menunggu model menebak penyebabnya sendiri",
            "Mengaktifkan Search lalu menghapus kodenya dari prompt",
            "Mengaktifkan DeepThink dan menjelaskan gejala serta hasil yang diminta"
          ],
          "correctAnswer": 3,
          "explanation": "DeepThink cocok untuk masalah bertahap. Gejala dan target yang jelas membantu model menelusuri penyebabnya."
        },
        {
          "id": "q8-2",
          "question": "Arsitektur Mixture of Experts pada R1 berarti...",
          "options": [
            "Hanya sebagian parameter yang aktif untuk tiap token, sehingga komputasi lebih hemat",
            "Seluruh parameter aktif untuk tiap token, sehingga komputasi lebih besar tetapi lebih akurat",
            "Beberapa model berbeda dijalankan bergantian untuk satu jawaban, lalu dipilih yang terbaik",
            "Model dibagi menjadi beberapa bagian dan tiap bagian hanya melayani satu pengguna"
          ],
          "correctAnswer": 0,
          "explanation": "R1 punya 671 miliar parameter total dan sekitar 37 miliar aktif per token. Itulah inti efisiensi MoE."
        },
        {
          "id": "q8-3",
          "question": "Apa kegunaan membaca proses berpikir yang ditampilkan DeepThink?",
          "options": [
            "Menjamin jawaban akhir pasti benar",
            "Memeriksa apakah asumsi dan langkah model sudah benar sebelum mempercayai jawabannya",
            "Mengganti kebutuhan verifikasi hasil akhir",
            "Mengurangi biaya pemakaian karena model berpikir lebih singkat"
          ],
          "correctAnswer": 1,
          "explanation": "Proses berpikir membantu menemukan langkah yang salah, tetapi tidak menjamin kebenaran. Hasil akhir tetap perlu diverifikasi."
        },
        {
          "id": "q8-4",
          "question": "Anda menjalankan model deepseek-r1:7b lewat Ollama. Pernyataan mana yang benar?",
          "options": [
            "Itu R1 penuh yang dikompres tanpa perbedaan kualitas dan bisa jalan di laptop biasa",
            "Itu model V3 yang diganti namanya",
            "Itu model distilasi berukuran kecil, bukan R1 penuh yang berukuran 671B",
            "Itu hanya antarmuka ke server DeepSeek"
          ],
          "correctAnswer": 2,
          "explanation": "Versi distilasi dilatih dari model lain seperti Qwen atau Llama memakai keluaran R1. Kemampuannya berbeda dari R1 penuh."
        },
        {
          "id": "q8-5",
          "question": "Menurut panduan penggunaan R1, strategi prompt mana yang disarankan?",
          "options": [
            "Menambah sebanyak mungkin contoh few-shot di awal prompt",
            "Menjelaskan masalah langsung tanpa banyak contoh few-shot",
            "Memakai prompt sangat singkat tanpa menyebut format jawaban",
            "Menulis prompt dalam bahasa Mandarin agar hasilnya lebih akurat"
          ],
          "correctAnswer": 1,
          "explanation": "Dokumentasi R1 menyebut few-shot cenderung menurunkan performa dan menyarankan deskripsi masalah langsung."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Kegunaan DeepThink",
          "question": "Mana tugas yang paling cocok memakai tombol DeepThink pada DeepSeek?",
          "options": [
            "Menerjemahkan satu paragraf email singkat ke bahasa Inggris untuk dikirim hari ini juga",
            "Mencari kesalahan logika pada fungsi yang butuh banyak langkah pemeriksaan",
            "Merangkum artikel berita pendek menjadi tiga kalimat",
            "Membuat daftar nama untuk grup arisan kantor"
          ],
          "correctAnswer": 1,
          "explanation": "DeepThink menampilkan proses berpikir bertahap, sehingga berguna untuk matematika, logika, dan debugging. Tugas sederhana seperti ringkasan atau terjemahan lebih cepat dengan mode biasa."
        },
        "replica": {
          "title": "Cek Pemahaman: Blok proses berpikir",
          "question": "Setelah DeepThink aktif, jawaban DeepSeek didahului sebuah blok proses berpikir. Apa gunanya bagi Anda sebagai pengguna?",
          "options": [
            "Menjamin jawaban akhir pasti benar karena sudah melalui banyak pertimbangan dan pemeriksaan internal",
            "Mengganti pencarian web sehingga informasi terbaru otomatis terjamin",
            "Menyimpan percakapan agar bisa dibuka lagi dari daftar riwayat",
            "Memeriksa apakah asumsi dan langkah model masuk akal sebelum memercayai jawaban akhir"
          ],
          "correctAnswer": 3,
          "explanation": "Blok itu memperlihatkan langkah pertimbangan sehingga bisa diperiksa. Langkah yang terlihat tidak menjamin hasil benar, jadi angka dan kode tetap perlu diverifikasi sendiri."
        },
        "prompting": {
          "title": "Cek Pemahaman: Prompt untuk model penalaran",
          "question": "Anda ingin DeepThink menyelesaikan soal logika. Menurut praktik terbaik, pendekatan prompt mana yang paling tepat?",
          "options": [
            "Jelaskan soalnya langsung dan lengkap tanpa menyertakan banyak contoh jawaban",
            "Sertakan lima contoh soal beserta jawabannya agar model meniru pola penyelesaian yang sama",
            "Tulis soal dalam satu kata kunci supaya model menebak maksudnya",
            "Minta jawaban singkat saja tanpa langkah agar hasilnya cepat"
          ],
          "correctAnswer": 0,
          "explanation": "Dokumentasi R1 menyebut contoh few-shot cenderung menurunkan kualitas jawaban, jadi masalah sebaiknya dijelaskan langsung. Meminta langkah bertahap justru memudahkan pemeriksaan."
        }
      }
    }
  },
  {
    "id": 9,
    "slug": "gemini-notebook",
    "title": "Gemini Notebook (NotebookLM)",
    "subtitle": "Platform Asisten Riset, Manajemen Sumber Data, & Studio Konten",
    "icon": "BookOpen",
    "badge": "Riset & Sintesis Data",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Asisten riset dari Google yang menjawab berdasarkan dokumen Anda sendiri, lengkap dengan sitasi",
        "description": "NotebookLM (Gemini Notebook) adalah alat riset dan catatan dari Google. Anda mengunggah sumber seperti PDF, Google Docs, tautan situs, video YouTube, atau teks tempelan ke dalam satu notebook, lalu bertanya. Jawaban disusun dari sumber itu dan diberi sitasi yang bisa diklik ke bagian aslinya. Dari sumber yang sama, Studio bisa membuat Audio Overview (diskusi dua pembawa acara AI), Video Overview, Mind Map, laporan, flashcard, dan kuis. Akun gratis mendukung hingga 50 sumber per notebook.",
        "developer": "Google",
        "releaseYear": "2023 - 2025",
        "keyAdvantages": [
          {
            "title": "Jawaban berbasis sumber Anda",
            "description": "Pertanyaan dijawab dari dokumen yang Anda pilih, bukan dari pengetahuan umum model. Ini mengurangi, tetapi tidak menghilangkan, risiko jawaban keliru.",
            "icon": "CheckCircle2"
          },
          {
            "title": "Sitasi yang bisa diklik",
            "description": "Setiap klaim diberi nomor sumber. Klik untuk melihat kutipan aslinya di dokumen sehingga mudah diverifikasi.",
            "icon": "FileText"
          },
          {
            "title": "Audio Overview",
            "description": "Mengubah sumber menjadi diskusi audio dua pembawa acara AI. Cocok untuk mendengarkan ringkasan materi saat bepergian.",
            "icon": "Mic"
          },
          {
            "title": "Studio dengan beberapa format",
            "description": "Dari sumber yang sama, buat mind map, laporan, flashcard, kuis, dan video overview tanpa menyalin materi ke alat lain.",
            "icon": "Sparkles"
          }
        ],
        "bestFor": [
          "Mahasiswa yang merangkum jurnal, buku teks, atau catatan kuliah",
          "Pekerja yang menyintesis laporan, notulen, dan dokumen kebijakan",
          "Tim yang ingin materi pelatihan berubah jadi flashcard, kuis, atau audio",
          "Peneliti yang perlu menelusuri klaim sampai ke kutipan sumbernya"
        ],
        "uniqueCapabilities": [
          "Memilih sumber mana yang aktif dengan mencentang atau mematikannya di panel Sources",
          "Configure Chat untuk mengatur peran asisten (Default, Learning Guide, Custom) dan panjang jawaban",
          "Audio Overview yang bisa diarahkan ke topik atau audiens tertentu",
          "Menyimpan jawaban sebagai catatan untuk disusun kembali"
        ]
      },
      "interactiveReplica": {
        "llmName": "Gemini Notebook",
        "badgeText": "Riset berbasis sumber",
        "themeColor": "from-blue-600 via-indigo-600 to-purple-600",
        "initialPrompt": "Berdasarkan sumber yang aktif, apa tiga tantangan utama peningkatan produktivitas tenaga kerja Indonesia? Beri sitasi untuk tiap poin.",
        "simulatedResponse": "Dari sumber yang aktif, tiga tantangan yang muncul adalah:\n\n1. Ketidaksesuaian keterampilan lulusan dengan kebutuhan industri [Sumber 2, 5].\n2. Pelatihan yang belum berkelanjutan dan sulit diukur dampaknya [Sumber 3].\n3. Adopsi teknologi yang belum merata antar perusahaan [Sumber 6, 8].\n\nKlik nomor sumber untuk membuka kutipan asli. Jika sebuah poin tidak ada di dokumen, NotebookLM akan menyatakan tidak menemukannya.",
        "hotspots": [
          {
            "id": "sources-panel-hotspot",
            "x": 15,
            "y": 30,
            "title": "Panel Sources",
            "description": "Unggah PDF, Google Docs, tautan situs, atau video YouTube. Centang atau matikan sumber untuk mengatur acuan jawaban. Akun gratis memuat hingga 50 sumber per notebook.",
            "iconName": "FileText",
            "tag": "Sumber"
          },
          {
            "id": "chat-grounded-hotspot",
            "x": 50,
            "y": 50,
            "title": "Chat dan Sitasi",
            "description": "Tanya jawab berdasarkan sumber aktif. Klik nomor sitasi untuk melihat kutipan aslinya dan periksa kebenarannya.",
            "iconName": "MessageSquare",
            "tag": "Sitasi"
          },
          {
            "id": "configure-chat-hotspot",
            "x": 65,
            "y": 15,
            "title": "Configure Chat",
            "description": "Atur peran asisten (Default, Learning Guide, Custom) dan panjang jawaban.",
            "iconName": "Sliders",
            "tag": "Kustomisasi"
          },
          {
            "id": "audio-overview-hotspot",
            "x": 85,
            "y": 25,
            "title": "Audio Overview",
            "description": "Buat diskusi audio dua pembawa acara AI dari sumber aktif. Anda bisa mengarahkan topik atau audiensnya.",
            "iconName": "Mic",
            "tag": "Audio"
          },
          {
            "id": "studio-artifacts-hotspot",
            "x": 85,
            "y": 60,
            "title": "Studio dan Catatan",
            "description": "Buat mind map, laporan, flashcard, kuis, dan video overview dari sumber, lalu simpan jawaban penting sebagai catatan.",
            "iconName": "Sparkles",
            "tag": "Keluaran"
          }
        ],
        "specialControls": {
          "type": "gemini-notebook-studio",
          "title": "Gemini Notebook Interactive Studio",
          "description": "Jelajahi tiga panel utama: Sources, Chat, dan Studio."
        }
      },
      "promptingGuide": {
        "llmName": "NotebookLM",
        "summary": "Memakai NotebookLM untuk menyintesis banyak dokumen, meminta sitasi, mengatur peran asisten, dan membuat materi belajar dari sumber yang sama.",
        "bestPractices": [
          "Unggah sumber yang relevan saja. Banyak dokumen tidak terkait membuat jawaban kurang fokus.",
          "Matikan sumber yang tidak dibutuhkan di panel Sources sebelum bertanya tentang topik tertentu.",
          "Minta sitasi pada setiap klaim, lalu klik beberapa sitasi untuk memastikan kutipannya sesuai.",
          "Gunakan Configure Chat untuk menetapkan peran dan panjang jawaban sebelum sesi panjang.",
          "Jika dokumen melebihi batas sumber, bagi ke beberapa notebook berdasarkan topik."
        ],
        "tips": [
          {
            "title": "Merangkum banyak dokumen dengan sitasi",
            "featureName": "Chat dengan Sitasi",
            "badge": "Riset",
            "promptExample": "Dari ketiga laporan tahunan yang aktif, bandingkan strategi pelatihan karyawan tiap perusahaan. Sajikan dalam tabel dengan kolom: perusahaan, fokus pelatihan, anggaran jika disebut, dan sumber. Jika suatu data tidak ada di dokumen, tulis \"tidak disebutkan\".",
            "explanation": "Meminta tabel, kolom sumber, dan aturan untuk data yang hilang membuat jawaban mudah diperiksa dan mengurangi kemungkinan model mengisi kekosongan sendiri.",
            "proTip": "Klik tiga sitasi acak untuk memeriksa apakah kutipannya mendukung klaim."
          },
          {
            "title": "Mengatur peran dengan Configure Chat",
            "featureName": "Configure Chat",
            "badge": "Kustomisasi",
            "promptExample": "[Configure Chat: pilih Custom]\n\nBertindaklah sebagai tutor statistik untuk mahasiswa semester awal. Jelaskan dengan bahasa sederhana, beri satu contoh dari sumber untuk tiap konsep, dan akhiri dengan satu pertanyaan latihan.\n\n[Panjang jawaban: Longer]",
            "explanation": "Peran, tingkat bahasa, dan format akhir ditetapkan sekali, jadi semua jawaban berikutnya mengikuti pola yang sama.",
            "proTip": "Ganti ke Default saat Anda butuh jawaban ringkas dan netral."
          },
          {
            "title": "Mengarahkan Audio Overview ke audiens tertentu",
            "featureName": "Audio Overview",
            "badge": "Audio",
            "promptExample": "[Studio: Audio Overview, bagian Customize]\n\nFokuskan pada bab 3 dan 4 saja. Anggap pendengar adalah manajer baru tanpa latar belakang HR. Jelaskan istilah teknis dengan contoh sehari-hari dan sebutkan tiga hal praktis yang bisa langsung dicoba.",
            "explanation": "Fokus bab, audiens, dan hasil yang diharapkan membuat diskusi audio tidak hanya mengulang ringkasan umum.",
            "proTip": "Dengarkan sambil membuka sumber untuk memeriksa bagian yang terdengar terlalu disederhanakan."
          },
          {
            "title": "Membuat bahan belajar dari materi kuliah",
            "featureName": "Studio: Flashcard dan Kuis",
            "badge": "Belajar",
            "promptExample": "[Studio: Flashcards]\n\nBuat 20 flashcard dari Bab 5 saja. Satu kartu satu konsep. Sisi depan berisi istilah, sisi belakang berisi definisi satu kalimat dan satu contoh dari bab.",
            "explanation": "Membatasi bab dan format kartu menghasilkan kartu yang ringkas dan bisa dipakai tanpa diedit banyak.",
            "proTip": "Setelah kartu jadi, ubah ke kuis untuk menguji pemahaman, bukan hanya hafalan."
          }
        ]
      },
      "quiz": [
        {
          "id": "q9-1",
          "question": "Anda ingin NotebookLM menjawab hanya dari dua dokumen dari lima yang sudah diunggah. Caranya?",
          "options": [
            "Menghapus kelima dokumen lalu mengunggah ulang dua",
            "Mematikan centang tiga dokumen lainnya di panel Sources",
            "Menulis \"abaikan dokumen lain\" di akhir tiap pertanyaan",
            "Mengelompokkan dua dokumen itu di folder terpisah di Google Drive"
          ],
          "correctAnswer": 1,
          "explanation": "Centang di panel Sources menentukan sumber yang dipakai. Cara ini lebih cepat dan bisa dibalik kapan saja."
        },
        {
          "id": "q9-2",
          "question": "Apa yang paling membedakan NotebookLM dari chatbot umum?",
          "options": [
            "Ia menjamin jawabannya tidak pernah salah",
            "Ia hanya bisa merangkum satu dokumen dalam satu notebook",
            "Ia mencari jawaban langsung di web dan tidak memakai sumber unggahan",
            "Jawabannya disusun dari sumber yang Anda unggah dan disertai sitasi"
          ],
          "correctAnswer": 3,
          "explanation": "NotebookLM berbasis sumber dan memberi sitasi sehingga mudah diperiksa. Namun tetap ada kemungkinan salah tafsir, jadi sitasi perlu dicek."
        },
        {
          "id": "q9-3",
          "question": "Notebook Anda sudah penuh 50 sumber, padahal Anda perlu menambah materi baru. Langkah paling masuk akal?",
          "options": [
            "Membuat notebook terpisah per topik atau menggabungkan beberapa dokumen kecil menjadi satu",
            "Mengunggah dokumen baru melebihi batas karena sistem akan memilih sendiri sumber yang dipakai",
            "Mengirim isi dokumen baru lewat chat sebagai teks panjang tanpa menambah sumber",
            "Menghapus semua sumber lama tanpa menyimpan"
          ],
          "correctAnswer": 0,
          "explanation": "Batas sumber berlaku per notebook. Memisahkan notebook berdasarkan topik juga membuat jawaban lebih fokus."
        },
        {
          "id": "q9-4",
          "question": "Anda ingin Audio Overview untuk pendengar yang baru belajar topik itu. Pilihan terbaik?",
          "options": [
            "Membiarkan pengaturan default tanpa arahan",
            "Mengunggah sumber yang lebih panjang",
            "Menggunakan opsi kustomisasi untuk menyebut audiens pemula dan bagian yang difokuskan",
            "Mengatur chat ke peran Learning Guide lalu membuat Audio Overview tanpa arahan khusus untuk audiens"
          ],
          "correctAnswer": 2,
          "explanation": "Arahan audiens dan fokus memengaruhi gaya penjelasan. Tanpa arahan, hasilnya lebih umum."
        },
        {
          "id": "q9-5",
          "question": "Saat memeriksa jawaban, apa yang sebaiknya Anda lakukan dengan sitasi di NotebookLM?",
          "options": [
            "Mengklik sitasi dan membaca kutipan aslinya untuk memastikan mendukung klaim",
            "Mengabaikannya karena otomatis pasti benar",
            "Mengandalkan jumlah sitasi, karena makin banyak sitasi makin pasti benar",
            "Menyalinnya ke dokumen tanpa membuka sumber"
          ],
          "correctAnswer": 0,
          "explanation": "Sitasi dibuat agar mudah diverifikasi. Menafsirkan kutipan tetap perlu dicek oleh Anda."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Sitasi NotebookLM",
          "question": "Seorang mahasiswa ingin memastikan klaim dalam jawaban NotebookLM benar-benar ada di jurnalnya. Fitur apa yang paling membantu?",
          "options": [
            "Meminta Audio Overview agar jawabannya dibacakan oleh dua pembawa acara",
            "Membuat flashcard dari jawaban supaya lebih mudah dihafal",
            "Menambah jumlah sumber agar model punya pengetahuan lebih luas",
            "Klik nomor sitasi untuk melihat kutipan asli di dokumen sumber"
          ],
          "correctAnswer": 3,
          "explanation": "Sitasi yang bisa diklik membawa Anda ke kutipan asli untuk diverifikasi. Audio Overview dan flashcard mengubah format materi, tetapi tidak memeriksa kebenaran klaim."
        },
        "replica": {
          "title": "Cek Pemahaman: Panel Sources",
          "question": "Notebook Anda berisi laporan keuangan dan catatan rapat yang tidak berkaitan. Anda ingin bertanya hanya tentang laporan keuangan. Apa yang sebaiknya dilakukan di panel Sources?",
          "options": [
            "Menghapus catatan rapat dari akun Google Drive Anda",
            "Menulis nama laporan di setiap pertanyaan tanpa mengubah panel Sources atau pilihan sumber",
            "Mematikan centang catatan rapat sehingga hanya laporan keuangan yang menjadi acuan",
            "Membuka Configure Chat dan memilih peran Learning Guide"
          ],
          "correctAnswer": 2,
          "explanation": "Mencentang atau mematikan sumber mengatur dokumen mana yang dipakai untuk menjawab. Configure Chat mengatur peran dan panjang jawaban, bukan sumbernya."
        },
        "prompting": {
          "title": "Cek Pemahaman: Data yang tidak ada di sumber",
          "question": "Anda meminta tabel perbandingan dari tiga laporan tahunan, tetapi satu laporan mungkin tidak memuat angka anggaran. Instruksi tambahan mana yang paling tepat?",
          "options": [
            "Jika data tidak ada, perkirakan angkanya dari perusahaan sejenis",
            "Jika suatu data tidak ada di dokumen, tulis \"tidak disebutkan\"",
            "Lengkapi semua kolom agar tabel terlihat rapi dan utuh",
            "Abaikan laporan yang tidak memuat angka anggaran"
          ],
          "correctAnswer": 1,
          "explanation": "Aturan untuk data yang hilang mencegah model mengisi kekosongan sendiri. Perkiraan atau tabel yang dipaksa penuh bisa menyisipkan angka yang tidak ada di sumber."
        }
      }
    }
  },
  {
    "id": 10,
    "slug": "google-flow",
    "title": "Google Flow: AI Video & Character Studio",
    "subtitle": "Kuasai Generasi Video, Animasi Karakter Konsisten, & Storyboard AI",
    "icon": "Video",
    "badge": "Media Studio",
    "estimatedMinutes": 15,
    "content": {
      "overview": {
        "tagline": "Studio pembuat video AI dari Google Labs dengan model Veo",
        "description": "Google Flow adalah alat pembuat film berbasis AI dari Google Labs. Flow memakai model video Veo, model gambar, dan Gemini dalam satu ruang kerja. Anda bisa membuat klip dari teks, dari gambar awal dan akhir, atau dari gambar referensi karakter dan objek, lalu menyusun klip menjadi satu alur cerita. Di modul ini Flow dipakai untuk membuat video pendek dengan maskot Captain Maxy yang tampil konsisten.",
        "developer": "Google Labs / Google DeepMind",
        "releaseYear": "2025",
        "keyAdvantages": [
          {
            "title": "Ingredients to Video",
            "description": "Anda mengunggah gambar referensi karakter, objek, atau gaya, lalu Veo memakainya sebagai acuan agar tampilan tetap sama di klip yang berbeda.",
            "icon": "User"
          },
          {
            "title": "Frames to Video",
            "description": "Anda menentukan gambar awal dan gambar akhir, lalu Flow membuat gerakan di antara keduanya. Cocok untuk transisi antaradegan.",
            "icon": "Film"
          },
          {
            "title": "Scenebuilder",
            "description": "Klip disusun berurutan seperti storyboard, dan klip berikutnya bisa dibuat dari klip sebelumnya agar adegan menyambung.",
            "icon": "Sliders"
          },
          {
            "title": "Pustaka Aset Proyek",
            "description": "Gambar, video, dan karakter yang dibuat atau diunggah tersimpan dalam proyek, sehingga mudah dipakai ulang.",
            "icon": "FolderKanban"
          }
        ],
        "bestFor": [
          "Pembuat konten dan tim pemasaran yang butuh klip pendek untuk media sosial atau materi kelas",
          "Proyek dengan tokoh atau produk yang harus terlihat sama di setiap klip",
          "Pemula yang ingin membuat storyboard video tanpa software editing yang rumit"
        ],
        "uniqueCapabilities": [
          "Veo versi terbaru menghasilkan audio bersama video, termasuk suara latar dan dialog",
          "Pilihan rasio aspek landscape 16:9 dan vertikal 9:16 untuk format Reels atau Shorts",
          "Akses melalui paket berlangganan Google AI, dengan pemakaian dihitung memakai kredit"
        ]
      },
      "interactiveReplica": {
        "llmName": "Google Flow",
        "badgeText": "AI Media & Character Studio",
        "themeColor": "from-blue-600 via-indigo-600 to-purple-600",
        "initialPrompt": "Buat klip pendek: Captain Maxy berdiri di gudang logistik, kamera whip-pan ke Briefing Room tempat ia menatap layar monitor. Cahaya hangat, suara langkah kaki dan dengung ruangan.",
        "simulatedResponse": "Klip sedang diproses. Setelah selesai, hasilnya muncul di galeri proyek. Anda bisa memutar pratinjau, membuat variasi, atau menambahkannya ke Scenebuilder sebagai adegan berikutnya.",
        "hotspots": [
          {
            "id": "all-media-hotspot",
            "x": 10,
            "y": 20,
            "title": "Menu Navigasi Aset",
            "description": "Daftar kategori aset proyek, misalnya gambar, video, karakter, dan adegan, supaya Anda cepat menemukan bahan yang sudah dibuat.",
            "iconName": "LayoutGrid",
            "tag": "Pustaka Aset"
          },
          {
            "id": "gallery-grid-hotspot",
            "x": 45,
            "y": 40,
            "title": "Galeri Klip",
            "description": "Hasil generasi tampil sebagai kotak pratinjau. Pilih satu klip untuk memutar, membuat variasi, atau memakainya sebagai dasar adegan berikutnya.",
            "iconName": "Film",
            "tag": "Hasil Generasi"
          },
          {
            "id": "agent-settings-hotspot",
            "x": 80,
            "y": 10,
            "title": "Pengaturan Generasi",
            "description": "Atur rasio aspek, jumlah variasi per prompt, dan model sebelum menekan generate. Jumlah variasi memengaruhi pemakaian kredit.",
            "iconName": "Settings",
            "tag": "Konfigurasi"
          },
          {
            "id": "chat-panel-hotspot",
            "x": 85,
            "y": 60,
            "title": "Kolom Prompt",
            "description": "Tempat menulis deskripsi adegan, gerakan kamera, dan suara. Semakin spesifik subjek dan gerakannya, semakin sedikit generasi yang terbuang.",
            "iconName": "MessageSquare",
            "tag": "Input Prompt"
          }
        ],
        "specialControls": {
          "type": "google-flow-studio",
          "title": "Google Flow Interactive Media Studio",
          "description": "Eksplorasi galeri adegan Captain Maxy, menu +, Agent Settings, serta Chat Prompting!"
        }
      },
      "promptingGuide": {
        "llmName": "Google Flow",
        "summary": "Prompt video yang efektif di Flow menyebut subjek, aksi, gerakan kamera, gaya visual, dan suara. Panduan ini menunjukkan cara menulisnya serta cara memakai gambar referensi agar Captain Maxy konsisten.",
        "bestPractices": [
          "Tulis prompt dengan urutan subjek, aksi, lokasi, gerakan kamera, gaya cahaya, lalu suara. Satu adegan per prompt.",
          "Untuk karakter yang harus konsisten, unggah gambar referensi dan pakai Ingredients to Video, jangan hanya mengandalkan deskripsi teks.",
          "Pakai istilah kamera yang jelas seperti whip-pan, tracking shot, atau slow dolly-in, dan pilih rasio aspek sebelum generate."
        ],
        "tips": [
          {
            "title": "Karakter konsisten dengan gambar referensi",
            "featureName": "Ingredients to Video",
            "badge": "Konsistensi Karakter",
            "promptExample": "[Unggah gambar referensi Captain Maxy]\n\nCaptain Maxy berjalan di lorong Maxy Academy sambil membawa tablet. Kamera tracking shot dari belakang, lalu berputar ke wajahnya yang tersenyum. Cahaya pagi dari jendela, gaya animasi 3D yang bersih. Suara: langkah kaki dan obrolan pelan dari kejauhan.",
            "explanation": "Gambar referensi memberi Veo acuan tampilan tokoh, sedangkan prompt teks mengatur aksi, kamera, dan suara.",
            "proTip": "Pakai gambar referensi dengan wajah terlihat jelas dan latar polos agar acuannya mudah dibaca."
          },
          {
            "title": "Transisi antaradegan dari gambar awal dan akhir",
            "featureName": "Frames to Video",
            "badge": "Transisi",
            "promptExample": "[Gambar awal: gudang logistik dengan tumpukan kardus]\n[Gambar akhir: Briefing Room dengan layar monitor menyala]\n\nKamera whip-pan cepat dari tumpukan kardus ke ruang briefing, lalu melambat dan berhenti di layar monitor. Gerakan halus.",
            "explanation": "Dengan dua bingkai sebagai titik awal dan akhir, Flow hanya perlu mengisi gerakan di antaranya, sehingga hasilnya lebih terkontrol daripada prompt teks saja.",
            "proTip": "Buat kedua gambar dengan sudut dan pencahayaan yang mirip supaya transisinya tidak terasa melompat."
          }
        ]
      },
      "quiz": [
        {
          "id": "q10-1",
          "question": "Anda ingin Captain Maxy terlihat sama di lima klip berbeda. Langkah mana yang paling andal?",
          "options": [
            "Menulis deskripsi wajah yang sama panjang lebar di setiap prompt tanpa gambar",
            "Membuat klip pertama lalu berharap model mengingat tampilan tokoh di klip-klip berikutnya sendiri",
            "Mengunggah gambar referensi karakter dan memakai Ingredients to Video di setiap klip",
            "Mengaktifkan jumlah variasi maksimal lalu memilih hasil yang paling mirip"
          ],
          "correctAnswer": 2,
          "explanation": "Gambar referensi memberi acuan visual yang sama untuk setiap klip. Deskripsi teks saja bisa ditafsirkan berbeda tiap generasi."
        },
        {
          "id": "q10-2",
          "question": "Fitur mana yang cocok untuk membuat transisi dari foto gudang ke foto ruang briefing?",
          "options": [
            "Frames to Video dengan gambar awal dan akhir",
            "Ingredients to Video dengan satu gambar gaya",
            "Membuat dua klip dari tiap foto lalu menyambungkannya di Scenebuilder",
            "Menulis kedua lokasi dalam satu prompt teks tanpa gambar"
          ],
          "correctAnswer": 0,
          "explanation": "Frames to Video membuat gerakan dari bingkai awal ke bingkai akhir. Ingredients to Video lebih cocok untuk menjaga konsistensi tokoh atau objek."
        },
        {
          "id": "q10-3",
          "question": "Prompt mana yang paling mungkin menghasilkan klip sesuai keinginan?",
          "options": [
            "Pria berjalan di kota, bagus, sinematik, dan keren sekali",
            "Video tentang pendidikan dengan banyak adegan sekaligus dalam satu klip, lengkap dengan musik, teks, dan narasi",
            "Video yang menarik dan viral untuk semua kalangan",
            "Seorang instruktur masuk kelas membawa laptop, kamera tracking shot dari samping, cahaya pagi, suara langkah"
          ],
          "correctAnswer": 3,
          "explanation": "Prompt yang menyebut subjek, aksi, kamera, cahaya, dan suara memberi arahan konkret. Kata sifat umum dan permintaan multi-adegan membuat hasil acak."
        },
        {
          "id": "q10-4",
          "question": "Apa fungsi Scenebuilder di Flow?",
          "options": [
            "Mengatur rasio aspek tiap klip secara otomatis agar sesuai dengan platform tujuan unggahan Anda",
            "Menyusun klip berurutan seperti storyboard dan membuat klip lanjutan dari klip sebelumnya",
            "Menyimpan gambar referensi tokoh agar dipakai ulang",
            "Menaikkan resolusi klip yang sudah jadi"
          ],
          "correctAnswer": 1,
          "explanation": "Scenebuilder dipakai untuk merangkai adegan menjadi alur cerita. Fungsinya tidak berkaitan dengan terjemahan atau konversi dokumen."
        },
        {
          "id": "q10-5",
          "question": "Anda membuat konten untuk Reels. Pengaturan mana yang perlu diperiksa sebelum generate?",
          "options": [
            "Rasio aspek 16:9 karena itu standar video",
            "Rasio aspek bebas, nanti dipotong di aplikasi editing",
            "Rasio aspek vertikal 9:16",
            "Tidak perlu, Flow menentukan sendiri"
          ],
          "correctAnswer": 2,
          "explanation": "Reels memakai format vertikal 9:16. Memilih rasio sejak awal mencegah komposisi terpotong saat diubah belakangan."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Konsistensi karakter",
          "question": "Sebuah tim ingin tokoh maskot yang sama muncul di lima klip berbeda dengan tampilan yang tetap. Fitur Flow mana yang paling tepat?",
          "options": [
            "Ingredients to Video dengan gambar referensi tokoh",
            "Frames to Video dengan gambar awal dan akhir yang berbeda",
            "Memilih rasio aspek vertikal 9:16 untuk semua klip",
            "Menulis deskripsi tokoh yang sangat panjang di setiap prompt"
          ],
          "correctAnswer": 0,
          "explanation": "Ingredients to Video memakai gambar referensi sebagai acuan agar tampilan tetap sama. Deskripsi teks saja kurang andal, dan Frames to Video dipakai untuk transisi, bukan konsistensi tokoh."
        },
        "replica": {
          "title": "Cek Pemahaman: Pengaturan Generasi",
          "question": "Anda mengatur jumlah variasi per prompt menjadi maksimal di panel Pengaturan Generasi. Apa dampak yang paling langsung?",
          "options": [
            "Kualitas setiap klip otomatis naik dan durasinya bertambah",
            "Pemakaian kredit meningkat karena lebih banyak klip dibuat setiap generate",
            "Prompt dibaca lebih dari sekali sehingga gerakan kamera dan pencahayaan lebih akurat",
            "Klip tersimpan ke kategori karakter di menu navigasi aset"
          ],
          "correctAnswer": 1,
          "explanation": "Jumlah variasi memengaruhi pemakaian kredit karena setiap variasi adalah satu generasi. Variasi tidak menaikkan kualitas atau durasi klip."
        },
        "prompting": {
          "title": "Cek Pemahaman: Menyusun prompt adegan",
          "question": "Anda ingin klip tokoh berjalan di lorong dengan kamera mengikuti dari belakang. Prompt mana yang paling sesuai praktik terbaik?",
          "options": [
            "Beberapa adegan sekaligus dari lorong sampai ruang rapat dalam satu prompt",
            "Tokoh berjalan dengan gaya keren dan sinematik, hasil sebagus mungkin",
            "Satu adegan: subjek, aksi, lokasi, tracking shot dari belakang, cahaya pagi, lalu suara langkah",
            "Gerakan kamera dan suara saja, tanpa menyebut siapa tokohnya"
          ],
          "correctAnswer": 2,
          "explanation": "Prompt sebaiknya satu adegan dengan urutan subjek, aksi, lokasi, kamera, cahaya, dan suara. Kata umum seperti keren atau sinematik tidak memberi arahan yang bisa diikuti model."
        }
      }
    }
  },
  {
    "id": 11,
    "slug": "leonardo-ai",
    "title": "Pengenalan Leonardo.Ai",
    "subtitle": "Suite Generatif Visual, Video, Audio & 3D Pro",
    "icon": "Feather",
    "badge": "Visual & Media Suite",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Platform AI untuk membuat gambar, video, dan aset visual, kini bagian dari Canva",
        "description": "Leonardo.Ai adalah platform generatif untuk gambar dan video yang awalnya populer untuk aset game dan konsep seni. Anda memilih model gambar seperti Lucid Origin, menulis prompt, mengatur rasio aspek, lalu menyempurnakan hasil dengan Upscaler. Ada juga Motion untuk mengubah gambar menjadi klip pendek, Flow State untuk menjelajahi banyak arah visual dari satu prompt, dan Blueprints sebagai templat alur yang bisa dipakai berulang. Pemakaian dihitung dengan kredit dan fitur bergantung pada paket.",
        "developer": "Leonardo.Ai (bagian dari Canva)",
        "releaseYear": "2022",
        "keyAdvantages": [
          {
            "title": "Pilihan Model Gambar",
            "description": "Tersedia beberapa model, termasuk Lucid Origin yang ditujukan untuk kesetiaan pada prompt dan kontrol warna. Tiap model punya gaya hasil sendiri.",
            "icon": "Sparkles"
          },
          {
            "title": "Dari Gambar ke Video",
            "description": "Motion mengubah gambar diam menjadi klip pendek, sehingga satu aset bisa dipakai untuk poster dan konten bergerak.",
            "icon": "Layers"
          },
          {
            "title": "Blueprints",
            "description": "Templat alur kerja siap pakai untuk tugas berulang, misalnya potret bergaya atau gambar produk, sehingga hasil lebih konsisten.",
            "icon": "LayoutGrid"
          },
          {
            "title": "Upscaler dan Flow State",
            "description": "Upscaler menaikkan resolusi gambar untuk web atau cetak. Flow State menampilkan aliran pilihan visual untuk membantu menemukan arah.",
            "icon": "Maximize2"
          }
        ],
        "bestFor": [
          "Desainer dan pemasar yang butuh aset visual cepat untuk poster, banner, dan media sosial",
          "Kreator yang ingin menjelajahi banyak arah visual sebelum memilih satu konsep",
          "Tim yang perlu gambar dalam rasio berbeda seperti 1:1, 16:9, dan 2:3"
        ],
        "uniqueCapabilities": [
          "Beberapa model gambar dalam satu antarmuka, sehingga gaya bisa dibandingkan dengan prompt yang sama",
          "Motion untuk menganimasikan gambar hasil generasi menjadi klip pendek",
          "Penggunaan berbasis kredit, dengan fitur dan batas yang berbeda per paket"
        ]
      },
      "interactiveReplica": {
        "llmName": "Leonardo.Ai",
        "badgeText": "Visual, Video, Audio & 3D Suite",
        "themeColor": "from-amber-500 via-orange-600 to-rose-600",
        "initialPrompt": "Foto editorial seorang CTO muda di puncak gunung bersalju saat fajar, memegang laptop, ekspresi fokus, cahaya keemasan dari samping, detail tajam, warna alami",
        "simulatedResponse": "Empat gambar sudah dibuat dengan model Lucid Origin. Pilih satu untuk diperbesar dengan Upscaler, dijadikan referensi untuk variasi, atau dianimasikan dengan Motion.",
        "hotspots": [
          {
            "id": "leo-image-hotspot",
            "x": 10,
            "y": 20,
            "title": "Image Creation",
            "description": "Halaman utama pembuatan gambar. Di sini Anda menulis prompt, memilih model, menentukan rasio aspek, dan menetapkan jumlah gambar per generasi.",
            "iconName": "Image",
            "tag": "Pembuatan Gambar"
          },
          {
            "id": "leo-tools-hotspot",
            "x": 50,
            "y": 40,
            "title": "Suite Alat Kreatif",
            "description": "Akses ke alat lain seperti Motion untuk video, Flow State untuk eksplorasi, Blueprints, dan Upscaler. Ketersediaan bergantung pada paket Anda.",
            "iconName": "LayoutGrid",
            "tag": "Alat Pendukung"
          },
          {
            "id": "leo-sparks-hotspot",
            "x": 80,
            "y": 30,
            "title": "Bantuan Prompt",
            "description": "Ikon bantuan di kolom prompt untuk memperbaiki prompt singkat, membuat ide acak, atau mendeskripsikan gambar yang Anda unggah.",
            "iconName": "Sparkles",
            "tag": "Asisten Prompt"
          }
        ],
        "specialControls": {
          "type": "leonardo-ai-studio",
          "title": "Leonardo.Ai Interactive Replica Studio",
          "description": "Eksplorasi tampilan Desktop & Mobile, uji coba pembuatan gambar CTO Maxy Academy di AI Creation, dan telusuri modal penjelasan fitur!"
        }
      },
      "promptingGuide": {
        "llmName": "Leonardo.Ai",
        "summary": "Prompt gambar yang baik menyebut subjek, latar, gaya, pencahayaan, dan komposisi. Panduan ini menunjukkan cara menulisnya, memilih rasio aspek, dan memakai fitur bantuan prompt tanpa kehilangan arah desain.",
        "bestPractices": [
          "Susun prompt dalam urutan subjek, aksi, latar, gaya, pencahayaan, lalu detail kamera. Hindari menumpuk kata kualitas yang tidak berarti.",
          "Pilih rasio aspek sesuai tujuan sebelum generate, misalnya 1:1 untuk feed, 16:9 untuk banner, 2:3 untuk poster potret.",
          "Pakai fitur perbaikan prompt sebagai draf, lalu sunting hasilnya agar tetap sesuai konsep Anda."
        ],
        "tips": [
          {
            "title": "Prompt gambar editorial yang spesifik",
            "featureName": "Image Creation dengan Lucid Origin",
            "badge": "Prompt Gambar",
            "promptExample": "Foto editorial seorang instruktur AI berusia 30-an di ruang kelas modern, duduk di meja kayu dengan laptop terbuka, jendela besar di sisi kiri, cahaya pagi lembut, kedalaman medan dangkal, warna hangat natural, komposisi rule of thirds. Rasio 16:9.",
            "explanation": "Prompt menyebut subjek, latar, cahaya, kamera, dan komposisi sekaligus, sehingga model punya sedikit ruang untuk menebak.",
            "proTip": "Ubah satu elemen per percobaan, misalnya hanya cahayanya, supaya Anda tahu elemen mana yang memengaruhi hasil."
          },
          {
            "title": "Memperbaiki prompt singkat",
            "featureName": "Bantuan Prompt",
            "badge": "Asisten Prompt",
            "promptExample": "[Prompt awal]: kampus Maxy Academy tahun 2030\n[Setelah diperbaiki]: Kampus teknologi modern dengan atap taman hijau dan kubah kaca, mahasiswa berjalan di plaza terbuka, cahaya sore, gaya fotografi arsitektur, sudut lebar.\n[Langkah akhir]: Hapus kata yang tidak sesuai, tambahkan rasio 16:9, lalu generate.",
            "explanation": "Fitur perbaikan prompt menambah detail pada ide singkat. Anda tetap perlu memeriksa hasilnya agar tidak keluar dari konsep.",
            "proTip": "Simpan versi prompt yang berhasil, lalu pakai sebagai templat untuk gambar berikutnya."
          }
        ]
      },
      "quiz": [
        {
          "id": "q11-1",
          "question": "Anda butuh banner situs web berformat lebar. Pengaturan mana yang paling tepat sebelum generate?",
          "options": [
            "Rasio aspek 16:9, diatur sebelum generate",
            "Rasio aspek 2:3, diatur sebelum generate",
            "Rasio aspek 1:1, lalu dilebarkan di aplikasi desain",
            "Rasio aspek bebas, lalu dipotong ke 16:9 setelahnya"
          ],
          "correctAnswer": 0,
          "explanation": "Banner lebar cocok dengan 16:9. Memotong dari rasio lain berisiko membuang bagian penting gambar."
        },
        {
          "id": "q11-2",
          "question": "Gambar sudah bagus tetapi resolusinya kecil untuk dicetak. Fitur mana yang dipakai?",
          "options": [
            "Upscaler",
            "Motion",
            "Flow State",
            "Blueprints"
          ],
          "correctAnswer": 0,
          "explanation": "Upscaler menaikkan resolusi dan detail gambar. Motion membuat video, Flow State menjelajah ide, dan Blueprints adalah templat alur."
        },
        {
          "id": "q11-3",
          "question": "Anda masih mencari arah visual untuk kampanye dan ingin melihat banyak opsi dari satu ide. Fitur yang cocok?",
          "options": [
            "Upscaler",
            "Motion",
            "Penyesuaian rasio aspek",
            "Flow State"
          ],
          "correctAnswer": 3,
          "explanation": "Flow State menampilkan aliran pilihan visual untuk membantu eksplorasi. Fitur lain dipakai setelah arah dipilih."
        },
        {
          "id": "q11-4",
          "question": "Prompt mana yang paling jelas bagi model gambar?",
          "options": [
            "Botol minum yang keren dan bagus sekali, tampil menarik dan profesional",
            "Foto produk botol minum stainless di atas meja marmer putih, cahaya jendela lembut, latar blur, tampak depan",
            "Gambar iklan botol minum yang bisa dipakai untuk platform apa saja",
            "Buatkan sesuatu yang menarik tentang minuman untuk kampanye saya"
          ],
          "correctAnswer": 1,
          "explanation": "Prompt yang menyebut objek, bahan, latar, cahaya, dan sudut memberi arahan yang bisa dieksekusi. Prompt lain terlalu umum."
        },
        {
          "id": "q11-5",
          "question": "Anda punya satu gambar poster dan ingin versi bergerak untuk Story. Apa langkah yang tepat?",
          "options": [
            "Menaikkan resolusi dengan Upscaler saja",
            "Mengganti model gambar lalu generate ulang",
            "Memakai Motion pada gambar tersebut dan memilih rasio vertikal",
            "Menulis ulang prompt dengan kata bergerak"
          ],
          "correctAnswer": 2,
          "explanation": "Motion dibuat untuk menganimasikan gambar menjadi klip pendek. Upscaler hanya menaikkan resolusi, bukan menambah gerakan."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Blueprints",
          "question": "Seorang pemasar harus membuat gambar produk dengan gaya yang seragam setiap minggu. Fitur Leonardo mana yang paling membantu?",
          "options": [
            "Upscaler, yang menaikkan resolusi tetapi tidak menetapkan gaya",
            "Flow State, yang menampilkan aliran pilihan untuk mencari arah",
            "Blueprints, yaitu templat alur kerja untuk tugas berulang",
            "Motion, yang mengubah gambar diam menjadi klip pendek"
          ],
          "correctAnswer": 2,
          "explanation": "Blueprints adalah templat alur kerja untuk tugas berulang sehingga hasil lebih konsisten. Upscaler, Flow State, dan Motion punya fungsi lain."
        },
        "replica": {
          "title": "Cek Pemahaman: Bantuan Prompt",
          "question": "Prompt Anda hanya \"kampus tahun 2030\". Apa fungsi ikon Bantuan Prompt di kolom prompt?",
          "options": [
            "Menjalankan prompt tanpa mengurangi kredit pada paket Anda dan langsung menyimpan hasilnya ke galeri",
            "Mengunci hasil pertama sehingga tidak bisa diubah lagi",
            "Menaikkan resolusi gambar yang sudah dibuat",
            "Memperbaiki prompt singkat menjadi lebih rinci sebagai draf yang masih bisa Anda sunting"
          ],
          "correctAnswer": 3,
          "explanation": "Ikon itu memperbaiki prompt singkat, membuat ide acak, atau mendeskripsikan gambar yang diunggah. Hasilnya tetap draf yang perlu Anda sesuaikan dengan konsep."
        },
        "prompting": {
          "title": "Cek Pemahaman: Rasio aspek",
          "question": "Anda membuat gambar untuk poster potret yang akan dicetak. Kapan rasio aspek sebaiknya ditentukan?",
          "options": [
            "Setelah hasil jadi, dengan memotong gambar seperlunya",
            "Sebelum menekan generate, misalnya 2:3 untuk poster potret",
            "Tidak perlu diatur karena model memilih rasio terbaik sendiri",
            "Sesudah Upscaler, supaya resolusinya tidak berubah"
          ],
          "correctAnswer": 1,
          "explanation": "Rasio aspek dipilih sebelum generate sesuai tujuan, karena komposisi dibuat mengikuti rasio itu. Memotong belakangan bisa memenggal subjek."
        }
      }
    }
  },
  {
    "id": 12,
    "slug": "google-stitch",
    "title": "Pengenalan Google Stitch",
    "subtitle": "Canvas Generatif UI/UX & AI Web App Builder Pro",
    "icon": "LayoutGrid",
    "badge": "AI Canvas & UI Builder",
    "estimatedMinutes": 15,
    "content": {
      "overview": {
        "tagline": "Eksperimen Google Labs yang mengubah prompt atau sketsa menjadi desain UI dan kode front-end",
        "description": "Google Stitch adalah alat dari Google Labs yang membuat desain antarmuka aplikasi dan situs web dari deskripsi teks, gambar, atau sketsa. Hasilnya berupa layar yang bisa Anda ubah lewat prompt lanjutan, lalu dibawa ke Figma atau diambil kode front-end-nya. Stitch memakai model Gemini. Alat ini cocok untuk membuat draf awal tampilan dengan cepat, yang kemudian disempurnakan oleh desainer atau developer. Fitur dan batas pemakaian dapat berubah karena Stitch masih berstatus eksperimen.",
        "developer": "Google Labs",
        "releaseYear": "2025",
        "keyAdvantages": [
          {
            "title": "Dari Prompt ke Layar",
            "description": "Deskripsi seperti dashboard absensi dengan tombol check-in langsung menjadi tata letak, komponen, dan skema warna.",
            "icon": "LayoutGrid"
          },
          {
            "title": "Input Gambar dan Sketsa",
            "description": "Foto sketsa tangan, wireframe, atau tangkapan layar bisa dipakai sebagai acuan agar hasil mengikuti struktur yang Anda gambar.",
            "icon": "Sparkles"
          },
          {
            "title": "Revisi Lewat Percakapan",
            "description": "Anda mengubah warna, tipografi, atau susunan komponen dengan prompt lanjutan, tanpa membuat ulang dari awal.",
            "icon": "MessageSquare"
          },
          {
            "title": "Ekspor ke Figma dan Kode",
            "description": "Desain bisa ditempel ke Figma untuk dirapikan, atau kode front-end diambil sebagai titik awal pengembangan.",
            "icon": "Compass"
          }
        ],
        "bestFor": [
          "Desainer UI/UX yang butuh banyak variasi tata letak dalam waktu singkat",
          "Developer front-end yang ingin kerangka tampilan sebelum menulis kode sendiri",
          "Tim produk yang perlu menunjukkan ide aplikasi ke pemangku kepentingan sebelum desain final"
        ],
        "uniqueCapabilities": [
          "Mengubah sketsa atau wireframe menjadi tampilan digital",
          "Menghasilkan beberapa layar yang saling berkaitan dari satu deskripsi",
          "Ekspor ke Figma dan kode front-end, sehingga hasil tidak berhenti sebagai gambar"
        ]
      },
      "interactiveReplica": {
        "llmName": "Google Stitch",
        "badgeText": "AI UI/UX & Canvas Builder",
        "themeColor": "from-cyan-500 via-blue-600 to-indigo-600",
        "initialPrompt": "Rancang aplikasi seluler Maxy Warriors Attendance untuk peserta bootcamp: layar login, dashboard dengan tombol check-in, peta lokasi absensi, dan profil peserta. Gaya modern, aksen oranye #ffb034, font sans-serif bersih.",
        "simulatedResponse": "Layar login, dashboard, peta absensi, dan profil sudah dibuat dengan aksen #ffb034. Anda bisa meminta perubahan, misalnya menukar urutan tab bawah atau memperbesar tombol check-in.",
        "hotspots": [
          {
            "id": "stitch-canvas",
            "x": 50,
            "y": 30,
            "title": "Kanvas Desain",
            "description": "Tempat layar hasil generasi ditampilkan berdampingan, misalnya login, dashboard, dan profil, sehingga alurnya mudah dibandingkan.",
            "iconName": "LayoutGrid",
            "tag": "Kanvas"
          },
          {
            "id": "stitch-agent-log",
            "x": 15,
            "y": 40,
            "title": "Riwayat Perubahan",
            "description": "Catatan yang menjelaskan apa yang diubah, misalnya warna aksen atau susunan komponen, supaya Anda bisa menelusuri revisi.",
            "iconName": "MessageSquare",
            "tag": "Riwayat"
          },
          {
            "id": "stitch-prompt-bar",
            "x": 50,
            "y": 88,
            "title": "Kolom Prompt",
            "description": "Tempat menulis deskripsi layar atau instruksi revisi. Pilihan di dekatnya dipakai untuk menambah gambar acuan dan memilih mode.",
            "iconName": "Sparkles",
            "tag": "Input Prompt"
          },
          {
            "id": "stitch-toolbar",
            "x": 92,
            "y": 50,
            "title": "Perangkat Kanvas",
            "description": "Alat untuk memilih, menggeser, dan menyunting elemen pada layar yang sudah dibuat.",
            "iconName": "Compass",
            "tag": "Alat Kanvas"
          }
        ],
        "specialControls": {
          "type": "google-stitch-studio",
          "title": "Google Stitch Interactive Canvas Studio",
          "description": "Jelajahi kanvas visual Maxy Warriors Attendance Dashboard, buka menu Slash (/) dan Plus (+), serta klik tombol untuk melihat fungsi detailnya!"
        }
      },
      "promptingGuide": {
        "llmName": "Google Stitch",
        "summary": "Prompt untuk Stitch sebaiknya menyebut jenis aplikasi, pengguna, layar yang dibutuhkan, dan gaya visual. Panduan ini menunjukkan cara menulis prompt awal, merevisi per langkah, dan memakai gambar sketsa sebagai acuan.",
        "bestPractices": [
          "Sebutkan jenis aplikasi, siapa penggunanya, layar yang dibutuhkan, dan gaya visual (warna, font, kesan) dalam prompt pertama.",
          "Revisi satu hal per prompt, misalnya hanya navigasi bawah atau hanya warna tombol, supaya perubahan mudah dilacak.",
          "Jika sudah punya sketsa atau wireframe, unggah sebagai acuan agar struktur layar mengikuti rancangan Anda."
        ],
        "tips": [
          {
            "title": "Prompt awal untuk aplikasi beberapa layar",
            "featureName": "Generasi layar dari teks",
            "badge": "Desain UI",
            "promptExample": "Rancang aplikasi seluler absensi untuk peserta bootcamp Maxy Academy. Layar yang dibutuhkan: 1) login dengan email dan kata sandi, 2) dashboard dengan sapaan, status kehadiran hari ini, dan tombol Check In Now yang besar, 3) peta lokasi absensi dengan indikator radius kantor, 4) profil peserta. Gaya modern, aksen oranye #ffb034, font sans-serif, tab bawah: Dashboard, Absensi, Profil.",
            "explanation": "Prompt menyebut layar, isi tiap layar, warna, dan navigasi, sehingga Stitch menghasilkan set layar yang konsisten.",
            "proTip": "Tulis kode warna heksadesimal supaya aksen sesuai merek, bukan hanya nama warna."
          },
          {
            "title": "Revisi bertahap dengan instruksi spesifik",
            "featureName": "Revisi lewat prompt",
            "badge": "Iterasi",
            "promptExample": "Pada layar dashboard: pindahkan tombol Check In Now ke bagian bawah dan buat lebar penuh, ubah kartu status menjadi hijau saat sudah check-in, dan tambahkan ringkasan kehadiran 7 hari terakhir. Jangan ubah layar lain.",
            "explanation": "Instruksi menyebut layar target, elemen, dan batasan. Kalimat Jangan ubah layar lain mencegah perubahan yang tidak diminta.",
            "proTip": "Setelah hasil bagus, ekspor ke Figma atau ambil kode sebelum eksperimen berikutnya, agar versi terbaik tersimpan."
          }
        ]
      },
      "quiz": [
        {
          "id": "q12-1",
          "question": "Anda punya foto sketsa wireframe di kertas dan ingin menjadikannya tampilan digital. Langkah yang tepat?",
          "options": [
            "Mengunggah foto sketsa sebagai acuan dan menjelaskan fungsinya di prompt",
            "Mengubah foto sketsa menjadi berkas PDF dahulu lalu mengunggahnya",
            "Mengunggah foto sketsa saja dan membiarkan Stitch menebak fungsi tiap bagian",
            "Menggambar ulang di Figma dulu baru ke Stitch"
          ],
          "correctAnswer": 0,
          "explanation": "Stitch dapat memakai gambar atau sketsa sebagai input. Deskripsi singkat di prompt membantu menjelaskan maksud tiap bagian."
        },
        {
          "id": "q12-2",
          "question": "Hasil dashboard sudah bagus, tetapi Anda hanya ingin mengganti warna tombol. Pendekatan terbaik?",
          "options": [
            "Menghapus semua layar dan mengulang prompt pertama",
            "Memberi revisi spesifik: ubah warna tombol utama menjadi #ffb034, layar lain tidak berubah",
            "Meminta Stitch membuat ulang seluruh dashboard dengan warna tombol berbeda tanpa batasan apa pun",
            "Memberi prompt revisi umum: perbarui tampilan dashboard agar lebih segar"
          ],
          "correctAnswer": 1,
          "explanation": "Revisi spesifik dengan batasan menjaga layar lain tetap utuh. Mengulang dari awal membuang hasil yang sudah baik."
        },
        {
          "id": "q12-3",
          "question": "Anda ingin developer melanjutkan desain Stitch ke tahap implementasi. Opsi yang masuk akal?",
          "options": [
            "Mengirim tangkapan layar tanpa penjelasan",
            "Menyerahkan palet warna dan font saja tanpa layar",
            "Mengambil kode front-end atau menempelkan desain ke Figma sebagai titik awal",
            "Meminta developer membangun ulang dari nol berdasarkan tangkapan layar tanpa file desain apa pun"
          ],
          "correctAnswer": 2,
          "explanation": "Stitch menyediakan kode front-end dan jalur ke Figma sebagai titik awal. Hasilnya tetap perlu ditinjau dan dirapikan."
        },
        {
          "id": "q12-4",
          "question": "Prompt mana yang paling mungkin menghasilkan desain yang berguna?",
          "options": [
            "Aplikasi klinik untuk pasien lansia: beranda, pilih dokter, konfirmasi jadwal. Font besar, kontras tinggi",
            "Buatkan aplikasi yang bagus, rapi, dan nyaman dipakai pengguna dari berbagai kalangan dan usia",
            "Aplikasi apa saja yang bisa dipakai semua orang di semua perangkat, lengkap dengan fitur populer saat ini dan banyak pilihan tema",
            "Desain keren dan modern dengan banyak layar dan fitur menarik"
          ],
          "correctAnswer": 0,
          "explanation": "Prompt yang menyebut pengguna, layar, dan gaya visual memberi arah jelas. Prompt umum menyerahkan semua keputusan kepada model."
        },
        {
          "id": "q12-5",
          "question": "Mengapa hasil Stitch sebaiknya ditinjau manusia sebelum dipakai di produk?",
          "options": [
            "Karena Stitch belum mampu menghasilkan layar yang bisa dipakai tim",
            "Karena hasilnya draf awal yang bisa melewatkan aksesibilitas, kebutuhan bisnis, dan standar tim",
            "Karena kode dari Stitch perlu ditulis ulang total sebelum bisa dijalankan di lingkungan mana pun",
            "Karena hasil Stitch hanya bisa dilihat di Stitch dan tidak bisa dipindahkan"
          ],
          "correctAnswer": 1,
          "explanation": "Stitch mempercepat draf awal, tetapi keputusan aksesibilitas dan logika produk tetap memerlukan penilaian manusia."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Input sketsa",
          "question": "Seorang desainer punya foto wireframe tulisan tangan untuk layar login dan ingin hasil digital yang mengikuti susunannya. Fitur Stitch mana yang relevan?",
          "options": [
            "Tulis ulang wireframe sebagai prompt teks yang sangat panjang tanpa mengunggah gambar apa pun",
            "Unggah foto wireframe sebagai acuan agar struktur layar mengikuti gambar",
            "Ekspor kode front-end lebih dulu lalu cocokkan dengan sketsa",
            "Minta beberapa layar acak lalu pilih yang paling mirip"
          ],
          "correctAnswer": 1,
          "explanation": "Input gambar dan sketsa memungkinkan hasil mengikuti struktur yang Anda gambar. Prompt teks saja bisa menyimpang dari susunan yang sudah Anda rancang."
        },
        "replica": {
          "title": "Cek Pemahaman: Riwayat Perubahan",
          "question": "Anda sudah merevisi dashboard tiga kali dan lupa apa yang berubah pada revisi kedua. Bagian mana yang membantu?",
          "options": [
            "Riwayat Perubahan, yang mencatat apa yang diubah pada tiap revisi",
            "Kanvas Desain, karena menampilkan layar secara berdampingan dengan catatan perubahan warna",
            "Perangkat Kanvas, karena dipakai untuk menggeser elemen",
            "Kolom Prompt, karena menyimpan semua instruksi lama"
          ],
          "correctAnswer": 0,
          "explanation": "Riwayat Perubahan menjelaskan perubahan seperti warna aksen atau susunan komponen sehingga revisi bisa ditelusuri. Kanvas menampilkan hasilnya, tetapi tidak merinci apa yang berubah."
        },
        "prompting": {
          "title": "Cek Pemahaman: Revisi bertahap",
          "question": "Tombol Check In Now di dashboard perlu dipindah ke bawah, sementara warna kartu juga ingin diubah. Cara revisi yang paling tepat?",
          "options": [
            "Satu prompt berisi semua perubahan beserta ubahan gaya seluruh aplikasi",
            "Hapus semua layar lalu buat ulang dari prompt awal dengan tambahan",
            "Minta Stitch memperbaiki tampilan secara umum agar lebih bagus",
            "Satu prompt hanya untuk tombol, lalu prompt terpisah untuk warna kartu"
          ],
          "correctAnswer": 3,
          "explanation": "Satu perubahan per prompt membuat dampaknya mudah dilacak, dan jika keliru Anda tahu penyebabnya. Banyak perubahan sekaligus atau permintaan umum membuat hasil sulit dikendalikan."
        }
      }
    }
  },
  {
    "id": 13,
    "slug": "stable-diffusion",
    "title": "Pengenalan Stable Diffusion",
    "subtitle": "AI Image Generator, Photorealism Studio & Yeri AI Creative Canvas",
    "icon": "Palette",
    "badge": "AI Image & Video Generator",
    "estimatedMinutes": 15,
    "content": {
      "overview": {
        "tagline": "Model difusi teks-ke-gambar berbobot terbuka dari Stability AI, dipakai lewat berbagai antarmuka generator gambar",
        "description": "Stable Diffusion adalah model AI yang membuat gambar dari deskripsi teks. Bobot modelnya dirilis terbuka oleh Stability AI pada 2022, sehingga banyak studio dan aplikasi membangun antarmuka di atasnya. Di modul ini Anda berlatih dengan simulator studio yang meniru alur kerja umum: menulis prompt, memilih model dan gaya, mengatur rasio dan kecepatan, lalu merender. Nama model dan jumlah kredit di simulator mengikuti studio contoh dan bisa berbeda di layanan lain.",
        "developer": "Stability AI",
        "releaseYear": "2022",
        "keyAdvantages": [
          {
            "title": "Bobot model terbuka",
            "description": "Model bisa dijalankan sendiri atau lewat layanan pihak ketiga, sehingga pilihan antarmuka dan model turunannya banyak.",
            "icon": "Layers"
          },
          {
            "title": "Preset gaya visual",
            "description": "Gaya seperti Photograph, Cinematic, Animation, Comic Book, atau Pixel Art mengarahkan tampilan tanpa Anda menulis semua detail gaya.",
            "icon": "Palette"
          },
          {
            "title": "Kontrol rasio, kecepatan, dan jumlah output",
            "description": "Rasio 1:1, 16:9, 9:16, 4:3, dan 3:4 disesuaikan dengan media. Mode cepat cocok untuk eksplorasi, mode kualitas tinggi untuk hasil akhir.",
            "icon": "Sliders"
          },
          {
            "title": "Negative prompt dan gambar referensi",
            "description": "Negative prompt menyingkirkan cacat seperti jari berlebih. Gambar referensi memandu komposisi saat prompt teks tidak cukup.",
            "icon": "Upload"
          }
        ],
        "bestFor": [
          "Desainer dan pembuat konten yang butuh draf visual cepat",
          "Tim pemasaran yang menyusun konsep banner, poster, dan foto produk",
          "Pelajar yang belajar menulis prompt gambar yang terukur"
        ],
        "uniqueCapabilities": [
          "Simulator studio dengan tampilan Desktop dan Mobile",
          "Pemilih model dan galeri gaya yang bisa dijelajahi",
          "Penjelasan tiap kontrol: rasio, kecepatan, jumlah output, watermark",
          "Latihan menyusun prompt foto, ilustrasi, dan banner"
        ]
      },
      "interactiveReplica": {
        "llmName": "Stable Diffusion Studio",
        "badgeText": "Generator Gambar AI",
        "themeColor": "from-blue-600 via-sky-600 to-indigo-600",
        "initialPrompt": "Ruang kelas modern dengan layar hologram biru, siswa berdiskusi, cahaya sinematik, detail tinggi",
        "simulatedResponse": "Gambar selesai dirender dengan gaya Cinematic, rasio 1:1. Kredit berkurang sesuai model dan jumlah output yang dipilih.",
        "hotspots": [
          {
            "id": "prompt-card-hotspot",
            "x": 50,
            "y": 25,
            "title": "Kotak prompt dan gambar referensi",
            "description": "Tempat menulis deskripsi gambar dan mengunggah gambar referensi (PNG, JPG, atau WEBP) sebagai acuan komposisi.",
            "iconName": "Sparkles",
            "tag": "Input Prompt"
          },
          {
            "id": "model-selector-hotspot",
            "x": 30,
            "y": 40,
            "title": "Pemilih model",
            "description": "Membuka daftar model. Model berbeda punya kecepatan, biaya kredit, dan karakter hasil yang berbeda.",
            "iconName": "BarChart2",
            "tag": "Pilihan Model"
          },
          {
            "id": "styles-gallery-hotspot",
            "x": 45,
            "y": 40,
            "title": "Galeri gaya",
            "description": "Preset gaya visual seperti Photograph, Cinematic, Animation, Comic Book, dan Cyberpunk untuk mengarahkan tampilan.",
            "iconName": "Palette",
            "tag": "Preset Gaya"
          },
          {
            "id": "popular-models-hotspot",
            "x": 50,
            "y": 80,
            "title": "Kartu model populer",
            "description": "Ringkasan kemampuan tiap model, misalnya cocok untuk foto produk atau ilustrasi cerita.",
            "iconName": "Grid",
            "tag": "Model Unggulan"
          }
        ],
        "specialControls": {
          "type": "stable-diffusion-studio",
          "title": "Simulator Studio Stable Diffusion",
          "description": "Klik tombol model, gaya, mode Desktop atau Mobile, dan opsi kontrol untuk melihat penjelasan tiap bagian."
        }
      },
      "promptingGuide": {
        "llmName": "Stable Diffusion",
        "summary": "Prompt gambar yang baik menyebut subjek, latar, pencahayaan, sudut kamera, dan gaya. Negative prompt dan pengaturan rasio melengkapinya.",
        "bestPractices": [
          "Susun prompt dari subjek ke detail: subjek, tindakan, latar, cahaya, lensa atau gaya.",
          "Ubah satu variabel per percobaan agar Anda tahu pengaturan mana yang mengubah hasil.",
          "Pakai negative prompt untuk cacat berulang seperti blurry, extra fingers, dan watermark.",
          "Eksplorasi di mode cepat, lalu render ulang konsep terpilih dengan kualitas tinggi."
        ],
        "tips": [
          {
            "title": "Foto potret realistis",
            "featureName": "Preset Photograph",
            "badge": "Fotorealistik",
            "promptExample": "[Gaya: Photograph] [Rasio: 16:9]\n\nPotret seorang mentor teknologi perempuan di kantor berdinding kaca, memegang tablet, cahaya jendela alami yang lembut, lensa 85mm, kedalaman bidang dangkal, tekstur kulit natural.\n\nNegative prompt: blurry, extra fingers, watermark, text",
            "explanation": "Lensa dan cahaya alami mengarahkan hasil ke tampilan foto. Negative prompt menekan cacat umum.",
            "proTip": "Render awal di mode cepat dan naikkan ke kualitas tinggi hanya untuk versi yang dipilih."
          },
          {
            "title": "Banner ilustrasi bertema teknologi",
            "featureName": "Preset Cyberpunk dan rasio",
            "badge": "Seni Digital",
            "promptExample": "[Gaya: Cyberpunk] [Rasio: 16:9]\n\nRuang belajar futuristik, siswa menulis kode di layar hologram transparan, lampu neon biru dan magenta, komposisi lebar dengan ruang kosong di sisi kiri untuk judul.\n\nNegative prompt: text, logo, distorted faces",
            "explanation": "Rasio lebar dan ruang kosong disiapkan agar judul bisa ditambahkan di aplikasi desain.",
            "proTip": "Tambahkan teks judul di aplikasi desain, karena teks hasil AI sering salah eja."
          },
          {
            "title": "Menyempurnakan sketsa dengan gambar referensi",
            "featureName": "Edit Image",
            "badge": "Image-to-Image",
            "promptExample": "[Unggah sketsa denah booth pameran]\n\nUbah sketsa ini menjadi render 3D booth pameran bertema ramah lingkungan, material kayu dan tanaman, tata letak sama seperti sketsa, pencahayaan studio.",
            "explanation": "Gambar referensi mempertahankan tata letak, sedangkan prompt menentukan material dan suasana.",
            "proTip": "Jika hasil menyimpang jauh dari sketsa, perjelas bagian yang wajib dipertahankan di prompt."
          }
        ]
      },
      "quiz": [
        {
          "id": "q13-1",
          "question": "Apa yang pada dasarnya dilakukan Stable Diffusion?",
          "options": [
            "Mengubah gambar menjadi deskripsi teks lewat model bahasa",
            "Mengedit video dengan memotong adegan secara otomatis",
            "Membuat gambar dari deskripsi teks lewat model difusi",
            "Menyusun musik dari deskripsi teks"
          ],
          "correctAnswer": 2,
          "explanation": "Stable Diffusion adalah model difusi teks-ke-gambar. Fungsi lain di pilihan adalah tugas model yang berbeda."
        },
        {
          "id": "q13-2",
          "question": "Anda ingin gambar tampak seperti foto kamera profesional. Prompt yang paling membantu?",
          "options": [
            "Potret pelanggan kafe, cahaya jendela lembut, lensa 85mm, bidang dangkal",
            "Potret pelanggan kafe yang sangat bagus, indah, dan profesional",
            "Potret pelanggan kafe, kafe ramai, pelanggan kafe, suasana kafe, pelanggan kafe",
            "Foto kamera profesional terbaik di dunia dengan kualitas tertinggi"
          ],
          "correctAnswer": 0,
          "explanation": "Detail pencahayaan dan lensa memberi arahan konkret. Pujian dan pengulangan tidak menambah informasi."
        },
        {
          "id": "q13-3",
          "question": "Hasil gambar sering menampilkan teks buram dan watermark. Tindakan yang tepat?",
          "options": [
            "Perbesar rasio menjadi 16:9",
            "Tulis blurry, text, watermark di prompt utama",
            "Ganti ke preset Pixel Art",
            "Masukkan blurry, text, watermark ke negative prompt"
          ],
          "correctAnswer": 3,
          "explanation": "Negative prompt dirancang untuk menekan elemen yang tidak diinginkan. Rasio dan preset tidak mengatasi teks."
        },
        {
          "id": "q13-4",
          "question": "Kapan unggah gambar referensi lebih tepat daripada hanya menulis prompt?",
          "options": [
            "Saat Anda ingin model bebas memilih komposisi",
            "Saat tata letak atau pose tertentu harus dipertahankan",
            "Saat deskripsi teks sudah cukup menjelaskan semua detailnya",
            "Saat ingin hasil acak yang tidak terkait gambar mana pun"
          ],
          "correctAnswer": 1,
          "explanation": "Gambar referensi memberi acuan komposisi yang sulit dijelaskan hanya dengan kata."
        },
        {
          "id": "q13-5",
          "question": "Tim Anda perlu memilih satu konsep dari banyak ide. Urutan kerja yang efisien?",
          "options": [
            "Render semua ide di kualitas tertinggi sejak awal",
            "Pilih konsep dari diskusi tim tanpa uji coba gambar, lalu render hanya satu kali",
            "Eksplorasi di mode cepat, lalu render ulang konsep terbaik berkualitas tinggi",
            "Render satu ide dengan kualitas tinggi lalu pilih variasinya"
          ],
          "correctAnswer": 2,
          "explanation": "Eksplorasi murah lebih dulu, hasil akhir mahal belakangan, menghemat kredit dan waktu."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Bobot terbuka",
          "question": "Stability AI merilis bobot Stable Diffusion secara terbuka. Apa dampak praktisnya bagi pengguna?",
          "options": [
            "Hasil gambarnya otomatis lebih baik daripada semua model tertutup berbayar",
            "Semua antarmuka memakai model, gaya, dan jumlah kredit yang persis sama",
            "Model bisa dijalankan sendiri atau lewat layanan pihak ketiga, sehingga pilihan antarmukanya banyak",
            "Gambar yang dihasilkan otomatis bebas cacat tanpa perlu negative prompt"
          ],
          "correctAnswer": 2,
          "explanation": "Bobot terbuka membuat banyak studio dan aplikasi membangun antarmuka di atas model yang sama. Itu tidak menjamin kualitas lebih tinggi, dan nama model serta kredit tetap berbeda antar layanan."
        },
        "replica": {
          "title": "Cek Pemahaman: Galeri gaya",
          "question": "Anda ingin gambar bernuansa sinematik tanpa menulis detail pencahayaan dan warna satu per satu. Kontrol mana yang paling tepat?",
          "options": [
            "Galeri gaya, dengan memilih preset seperti Cinematic",
            "Pemilih model, dengan memilih model yang paling hemat kredit",
            "Kartu model populer, dengan membaca ringkasan kemampuan model",
            "Unggahan gambar referensi, dengan memberi acuan komposisi saja"
          ],
          "correctAnswer": 0,
          "explanation": "Galeri gaya berisi preset visual yang mengarahkan tampilan hasil. Pemilih model mengubah kecepatan dan biaya kredit, sedangkan gambar referensi hanya memandu komposisi, bukan gaya."
        },
        "prompting": {
          "title": "Cek Pemahaman: Satu variabel per percobaan",
          "question": "Hasil render kurang pas. Anda mengubah rasio, preset gaya, dan separuh isi prompt sekaligus, lalu hasilnya membaik. Apa kelemahan cara ini?",
          "options": [
            "Preset gaya tidak bisa dipakai bersamaan dengan pengaturan rasio",
            "Perubahan lebih dari satu langkah otomatis memakai kredit dua kali lipat",
            "Prompt yang diedit berkali-kali membuat model menolak merender gambar",
            "Anda tidak tahu pengaturan mana yang benar-benar mengubah hasil"
          ],
          "correctAnswer": 3,
          "explanation": "Mengubah satu variabel per percobaan membuat sebab dan akibat terlihat. Kombinasi pengaturan tidak dilarang, tetapi Anda kehilangan pelajaran dari percobaan itu."
        }
      }
    }
  },
  {
    "id": 14,
    "slug": "openart",
    "title": "Pengenalan OpenArt",
    "subtitle": "Platform Generatif AI Art & Creative Studio Simulator",
    "icon": "Sparkles",
    "badge": "AI Art & Multi-Model Studio",
    "estimatedMinutes": 15,
    "content": {
      "overview": {
        "tagline": "Platform kreatif multi-model untuk membuat gambar, karakter konsisten, dan video dari satu tempat",
        "description": "OpenArt adalah platform AI kreatif yang mengumpulkan banyak model gambar dan video dalam satu antarmuka berbasis kredit. Selain membuat gambar dari teks, OpenArt menyediakan penyuntingan area gambar (inpainting), penyimpanan karakter agar wajah tetap konsisten, dan alat produksi video. Di modul ini Anda berlatih dengan simulator yang meniru alur kerja umum: memilih model, menulis prompt, memakai penyempurna prompt, lalu merangkai aset kreatif. Daftar model dan harga kredit berubah dari waktu ke waktu, jadi periksa halaman resmi OpenArt untuk angka terbaru.",
        "developer": "OpenArt",
        "releaseYear": "2022",
        "keyAdvantages": [
          {
            "title": "Banyak model dalam satu antarmuka",
            "description": "Anda bisa beralih antar model gambar dan video tanpa pindah layanan, lalu membandingkan hasilnya.",
            "icon": "Layers"
          },
          {
            "title": "Karakter konsisten",
            "description": "Karakter disimpan dari prompt atau gambar referensi agar wajah dan ciri visualnya tetap sama di banyak karya.",
            "icon": "Scissors"
          },
          {
            "title": "Inpainting dan penyuntingan area",
            "description": "Tandai bagian gambar yang ingin diubah, misalnya latar atau satu objek, tanpa merender ulang seluruh gambar.",
            "icon": "Wand2"
          },
          {
            "title": "Penyempurna prompt",
            "description": "Auto Polish menambahkan detail pencahayaan, lensa, dan tekstur pada prompt singkat. Hasilnya tetap perlu Anda tinjau.",
            "icon": "Sparkles"
          }
        ],
        "bestFor": [
          "Desainer dan pembuat konten yang butuh aset visual konsisten",
          "Tim pemasaran yang membuat banner, maskot, dan video pendek",
          "Pengajar yang membuat ilustrasi materi pelajaran"
        ],
        "uniqueCapabilities": [
          "Simulator dengan tampilan Desktop dan Mobile",
          "Penjelasan tiap tombol: model, kredit, Auto Polish, Director Suite",
          "Latihan memakai negative prompt dan panduan pose",
          "Latihan merancang karakter dan Brand Kit"
        ]
      },
      "interactiveReplica": {
        "llmName": "OpenArt Studio",
        "badgeText": "AI Art & Multi-Model Engine",
        "themeColor": "from-purple-600 via-pink-600 to-indigo-600",
        "initialPrompt": "Maskot burung hantu kartun memakai toga, garis tegas, warna datar, latar putih polos",
        "simulatedResponse": "Gambar selesai dirender. Maskot tampil dengan garis tegas dan warna datar sesuai prompt, dan kredit berkurang sesuai model yang dipilih.",
        "hotspots": [
          {
            "id": "openart-guide-1",
            "x": 0,
            "y": 0,
            "title": "Saldo kredit",
            "description": "Menampilkan sisa kredit. Setiap pembuatan gambar, video, atau audio memakai sejumlah kredit.",
            "tag": "Kredit"
          },
          {
            "id": "openart-guide-2",
            "x": 0,
            "y": 0,
            "title": "Pemilih model",
            "description": "Beralih antar model untuk gambar, video, dan audio sesuai jenis karya yang dibuat.",
            "tag": "Pilihan Model"
          },
          {
            "id": "openart-guide-3",
            "x": 0,
            "y": 0,
            "title": "Auto Polish",
            "description": "Sakelar yang memperkaya prompt singkat dengan detail pencahayaan, lensa, dan tekstur.",
            "tag": "Penyempurna Prompt"
          },
          {
            "id": "openart-guide-4",
            "x": 0,
            "y": 0,
            "title": "Director Suite",
            "description": "Merangkai adegan storyboard, karakter, lokasi, dan dialog menjadi satu video.",
            "tag": "Produksi Video"
          },
          {
            "id": "openart-guide-5",
            "x": 0,
            "y": 0,
            "title": "Karakter, dunia, dan Brand Kit",
            "description": "Simpan karakter konsisten, lokasi, serta logo dan palet warna merek untuk dipakai berulang.",
            "tag": "Aset Kreatif"
          },
          {
            "id": "openart-guide-6",
            "x": 0,
            "y": 0,
            "title": "Motion sync dan lip-sync",
            "description": "Menyalin gerakan dari video acuan dan menyelaraskan bibir karakter dengan audio.",
            "tag": "Alat Lanjutan"
          }
        ],
        "specialControls": {
          "type": "openart-studio",
          "title": "Simulator Studio OpenArt",
          "description": "Klik tombol model, menu tambah, Auto Polish, dan mode Desktop atau Mobile untuk melihat penjelasan tiap bagian."
        }
      },
      "promptingGuide": {
        "llmName": "OpenArt",
        "summary": "Prompt di OpenArt bekerja paling baik bila menyebut subjek, gaya, cahaya, dan hal yang dihindari. Gabungkan dengan penyimpanan karakter, panduan pose, dan inpainting untuk hasil konsisten.",
        "bestPractices": [
          "Sebutkan subjek, gaya (anime, fotorealistik, ilustrasi datar), cahaya, dan warna secara spesifik.",
          "Aktifkan Auto Polish untuk prompt singkat, lalu baca hasil prompt barunya sebelum merender.",
          "Isi negative prompt dengan cacat berulang seperti blurry, bad anatomy, dan distorted text.",
          "Simpan karakter atau gunakan gambar referensi bila tokoh yang sama muncul di banyak karya."
        ],
        "tips": [
          {
            "title": "Karakter maskot untuk materi kursus",
            "featureName": "Prompt dengan negative prompt",
            "badge": "Konsep Karakter",
            "promptExample": "Maskot burung hantu kartun memakai toga dan kacamata bulat, ekspresi ramah, garis tegas, warna datar biru dan kuning, latar putih polos, tampak depan.\n\nNegative prompt: blurry, bad anatomy, extra limbs, text",
            "explanation": "Atribut, gaya, dan latar yang jelas membuat karakter mudah diulang. Negative prompt menekan cacat anatomi.",
            "proTip": "Simpan hasil terbaik sebagai karakter agar tampilannya konsisten di poster berikutnya."
          },
          {
            "title": "Mengunci pose dari foto acuan",
            "featureName": "ControlNet dan OpenPose",
            "badge": "Pose Terkunci",
            "promptExample": "[Unggah foto pose seorang pembicara berdiri sambil menunjuk layar]\n[Pilih: OpenPose]\n\nMentor perempuan berkemeja biru presentasi di ruang kelas modern, tangan kanan menunjuk papan tulis digital.",
            "explanation": "OpenPose membaca kerangka tubuh dari foto sehingga gestur ikut terkunci, sementara prompt menentukan tokoh dan latar.",
            "proTip": "Cocok untuk seri ilustrasi bertahap yang butuh pose serupa di setiap panel."
          },
          {
            "title": "Mengganti latar foto produk",
            "featureName": "Inpainting",
            "badge": "Edit Area",
            "promptExample": "[Tandai latar belakang foto tas kulit]\n\nGanti latar menjadi studio putih bersih dengan bayangan lembut di bawah produk, cahaya merata, tanpa objek lain.",
            "explanation": "Hanya area yang ditandai berubah, jadi bentuk dan warna produk tetap sama.",
            "proTip": "Tandai area sedikit melebihi tepi objek agar sambungan tidak terlihat kasar."
          }
        ]
      },
      "quiz": [
        {
          "id": "q14-1",
          "question": "Apa fungsi prompt enhancer atau Auto Polish di OpenArt?",
          "options": [
            "Merapikan galeri dengan menghapus gambar duplikat",
            "Mengganti model AI sesuai isi prompt secara otomatis",
            "Memperkaya prompt singkat dengan detail seperti pencahayaan dan tekstur",
            "Menerjemahkan prompt dari bahasa Indonesia ke bahasa Inggris saja"
          ],
          "correctAnswer": 2,
          "explanation": "Prompt enhancer menambah detail pada prompt Anda. Fitur lain tidak berkaitan dengan pengayaan prompt."
        },
        {
          "id": "q14-2",
          "question": "Anda ingin pose tokoh sama dengan foto acuan. Teknik yang dipakai?",
          "options": [
            "ControlNet dengan OpenPose",
            "Menaikkan resolusi gambar acuan dengan Upscaler",
            "Menambah kata pose di negative prompt",
            "Memakai preset gaya yang sama dengan foto acuan"
          ],
          "correctAnswer": 0,
          "explanation": "OpenPose membaca kerangka tubuh dari gambar acuan dan mengunci gestur. Pilihan lain tidak mengunci pose."
        },
        {
          "id": "q14-3",
          "question": "Hasil render bagus kecuali satu bagian kecil rusak. Tindakan paling efisien?",
          "options": [
            "Render ulang seluruh gambar sampai bagian itu kebetulan benar",
            "Menghapus prompt lalu menulis ulang dari awal",
            "Menaikkan resolusi dengan Upscaler agar bagian kecil terlihat jelas",
            "Inpainting pada area yang rusak"
          ],
          "correctAnswer": 3,
          "explanation": "Inpainting hanya memperbaiki bagian yang dipilih sehingga hasil lain tetap utuh."
        },
        {
          "id": "q14-4",
          "question": "Mana fungsi negative prompt yang benar?",
          "options": [
            "Menambahkan teks judul ke dalam gambar",
            "Menyingkirkan elemen tidak diinginkan seperti blurry atau bad anatomy",
            "Menentukan gaya utama gambar yang akan dibuat",
            "Memilih model AI"
          ],
          "correctAnswer": 1,
          "explanation": "Negative prompt mengarahkan model menjauhi cacat atau elemen tertentu."
        },
        {
          "id": "q14-5",
          "question": "Rasio mana yang paling pas untuk poster Story atau Reels?",
          "options": [
            "16:9",
            "1:1",
            "9:16",
            "3:2 lanskap"
          ],
          "correctAnswer": 2,
          "explanation": "Story dan Reels vertikal penuh layar, sehingga 9:16 paling sesuai."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Karakter konsisten",
          "question": "Anda membuat seri poster dengan maskot yang sama, dan wajahnya harus tetap serupa di tiap poster. Fitur OpenArt mana yang paling sesuai?",
          "options": [
            "Auto Polish, untuk memperkaya prompt singkat setiap kali merender gambar baru",
            "Menyimpan karakter dari prompt atau gambar referensi untuk dipakai ulang",
            "Inpainting, untuk mengganti latar di setiap poster secara terpisah",
            "Beralih ke model lain pada tiap poster agar tampilannya bervariasi"
          ],
          "correctAnswer": 1,
          "explanation": "Karakter yang disimpan dipakai ulang sehingga wajah dan ciri visualnya tetap sama. Auto Polish dan inpainting menangani hal lain, yaitu detail prompt dan penyuntingan area."
        },
        "replica": {
          "title": "Cek Pemahaman: Auto Polish",
          "question": "Anda mengetik prompt singkat lalu menyalakan sakelar Auto Polish. Apa yang terjadi dan apa yang sebaiknya Anda lakukan?",
          "options": [
            "Gerakan dari video acuan disalin ke karakter, lalu Anda langsung merender dan mengunduh hasilnya",
            "Adegan storyboard dirangkai menjadi video, lalu Anda langsung mengunduh",
            "Gambar disimpan sebagai karakter baru, sehingga prompt tidak perlu dibaca",
            "Prompt diperkaya detail cahaya, lensa, dan tekstur, lalu hasilnya Anda baca dulu"
          ],
          "correctAnswer": 3,
          "explanation": "Auto Polish hanya menambah detail pada prompt Anda, dan hasilnya tetap perlu ditinjau. Menyalin gerakan adalah fungsi motion sync, sedangkan merangkai adegan adalah fungsi Director Suite."
        },
        "prompting": {
          "title": "Cek Pemahaman: Inpainting latar",
          "question": "Foto tas kulit sudah bagus, tetapi latarnya berantakan, dan bentuk serta warna tas harus tetap sama. Langkah mana yang paling tepat?",
          "options": [
            "Tandai area latar dengan inpainting, lalu tulis latar baru yang diinginkan",
            "Render ulang seluruh gambar dengan prompt yang menyebut latar baru dan bentuk tas",
            "Nyalakan Auto Polish dan biarkan model memilih latar yang lebih rapi",
            "Unggah foto sebagai acuan OpenPose agar bentuk tas ikut terkunci"
          ],
          "correctAnswer": 0,
          "explanation": "Inpainting hanya mengubah area yang ditandai, jadi produk tetap utuh. Render ulang seluruh gambar bisa mengubah bentuk dan warna tas, sedangkan OpenPose dipakai untuk mengunci pose tubuh."
        }
      }
    }
  },
  {
    "id": 15,
    "slug": "craiyon",
    "title": "Craiyon: Free AI Image Generator",
    "subtitle": "Generator gambar AI gratis dari teks, pencipta logo, seni anime, desain rumah, dan poster dengan teknologi VQGAN+CLIP",
    "icon": "Pencil",
    "badge": "Generative AI",
    "estimatedMinutes": 20,
    "content": {
      "overview": {
        "tagline": "Generator gambar AI gratis yang membuat sembilan variasi dari satu prompt",
        "description": "Craiyon, sebelumnya bernama DALL-E Mini, berawal dari proyek Boris Dayma. Pengguna menulis prompt, lalu Craiyon menghasilkan sembilan gambar sekaligus untuk dipilih. Layanan ini bisa dicoba gratis, sehingga cocok untuk eksplorasi ide awal. Kualitas wajah dan teks dalam gambar biasanya masih di bawah layanan berbayar, jadi hasilnya lebih tepat dipakai sebagai draf. Fitur dan batas pemakaian dapat berubah, periksa situs resmi untuk ketentuan terbaru.",
        "developer": "Craiyon (Boris Dayma)",
        "releaseYear": "2021",
        "keyAdvantages": [
          {
            "title": "Sembilan variasi per prompt",
            "description": "Satu render menghasilkan sembilan gambar sehingga Anda bisa membandingkan tafsir model atas prompt yang sama.",
            "icon": "LayoutGrid"
          },
          {
            "title": "Image Suite",
            "description": "Mode khusus seperti Logo, Anime, Tattoo, Home Design, Poster, dan Background Remover untuk kebutuhan yang lebih spesifik.",
            "icon": "Palette"
          },
          {
            "title": "Excluded Words",
            "description": "Kolom untuk elemen yang ingin dihindari, misalnya text, blurry, atau distorted face.",
            "icon": "Shield"
          },
          {
            "title": "Gambar referensi dan pilihan gaya",
            "description": "Unggah gambar acuan dan pilih gaya seperti Art, Drawing, atau Photo untuk mengarahkan tampilan.",
            "icon": "Sparkles"
          }
        ],
        "bestFor": [
          "Pemula yang ingin mencoba generator gambar tanpa biaya",
          "Pelajar dan pengajar yang butuh ilustrasi draf untuk slide",
          "Pemilik usaha kecil yang mencari ide awal logo atau poster"
        ],
        "uniqueCapabilities": [
          "Sembilan variasi dalam satu render",
          "Mode Image Suite untuk logo, anime, tato, desain rumah, dan poster",
          "Excluded Words untuk menyingkirkan elemen tidak diinginkan",
          "Penghapus latar belakang untuk gambar yang sudah ada"
        ]
      },
      "interactiveReplica": {
        "llmName": "Craiyon Free AI Image Generator",
        "badgeText": "Free AI Art Studio",
        "themeColor": "#f97316",
        "initialPrompt": "Seorang programmer bekerja dengan laptop di kafe, hujan salju di luar jendela, cahaya hangat, gaya foto",
        "simulatedResponse": "Craiyon selesai memproses prompt. Sembilan variasi gambar muncul dalam grid: programmer di kafe dengan salju di luar jendela. Pilih yang paling dekat lalu perbaiki prompt.",
        "hotspots": [
          {
            "id": "craiyon-image-suite",
            "x": 15,
            "y": 20,
            "title": "Menu Image Suite",
            "description": "Alat khusus seperti Logo, Anime, Tattoo, Home Design, Poster, dan Background Remover.",
            "iconName": "ImageIcon",
            "tag": "Navigasi Suite"
          },
          {
            "id": "craiyon-prompt-box",
            "x": 50,
            "y": 30,
            "title": "Kotak prompt",
            "description": "Tempat menulis deskripsi gambar dan mengunggah gambar referensi.",
            "iconName": "Pencil",
            "tag": "Input Prompt"
          },
          {
            "id": "craiyon-excluded-words",
            "x": 65,
            "y": 42,
            "title": "Excluded Words",
            "description": "Daftar kata atau elemen yang ingin dibuang dari hasil, misalnya text atau blurry.",
            "iconName": "X",
            "tag": "Filter"
          },
          {
            "id": "craiyon-generate-btn",
            "x": 75,
            "y": 42,
            "title": "Tombol Generate",
            "description": "Menjalankan render dan menampilkan sembilan variasi gambar.",
            "iconName": "ArrowUp",
            "tag": "Eksekusi"
          }
        ],
        "specialControls": {
          "type": "openart-studio",
          "title": "Simulator Craiyon",
          "description": "Alihkan tampilan Desktop dan Mobile, lalu klik tombol dan menu untuk melihat fungsinya."
        }
      },
      "promptingGuide": {
        "llmName": "Craiyon",
        "summary": "Craiyon memberi sembilan variasi per prompt, jadi strategi terbaik adalah menulis prompt konkret, memilih variasi terdekat, lalu memperbaikinya sedikit demi sedikit.",
        "bestPractices": [
          "Sebutkan subjek, latar, pencahayaan, dan gaya (Photo, Art, atau Drawing).",
          "Isi Excluded Words dengan cacat yang sering muncul, seperti text, blurry, dan distorted face.",
          "Pilih mode Image Suite yang sesuai tujuan sebelum menulis prompt.",
          "Ubah satu atau dua detail per percobaan agar dampak perubahan terlihat."
        ],
        "tips": [
          {
            "title": "Foto suasana kafe",
            "featureName": "Gaya Photo dan Excluded Words",
            "badge": "Fotorealistik",
            "promptExample": "Seorang programmer bekerja dengan laptop di kafe, cangkir kopi hangat, hujan salju di luar jendela besar, cahaya lampu kuning lembut, gaya foto.\n\nExcluded Words: text, blurry, distorted face",
            "explanation": "Aktivitas, tempat, dan suasana disebut terpisah sehingga model punya petunjuk yang jelas.",
            "proTip": "Wajah sering kurang tajam di Craiyon, jadi minta pose dari kejauhan atau dari samping bila wajah tidak penting."
          },
          {
            "title": "Konsep logo usaha kecil",
            "featureName": "Image Suite - Logo",
            "badge": "Branding",
            "promptExample": "Logo vektor minimalis untuk kedai kopi, cangkir dan biji kopi dalam bentuk geometris, warna cokelat dan krem, latar putih polos.\n\nExcluded Words: text, shadow, photo",
            "explanation": "Bentuk sederhana dan latar putih membuat logo mudah dipisahkan dan dikembangkan di aplikasi desain.",
            "proTip": "Gunakan hasil sebagai inspirasi bentuk, lalu gambar ulang logo final agar rapi dan jelas hak penggunaannya."
          },
          {
            "title": "Ide desain ruang belajar",
            "featureName": "Image Suite - Home Design",
            "badge": "Desain Interior",
            "promptExample": "Ruang belajar kecil bergaya minimalis, meja kayu menghadap jendela, rak buku putih, tanaman, cahaya pagi, tampak dari sudut ruangan.",
            "explanation": "Elemen furnitur, material, dan cahaya membuat hasil lebih terarah untuk inspirasi tata ruang.",
            "proTip": "Hasilnya inspirasi, bukan gambar teknis berskala, jadi ukur ruangan asli sebelum membeli furnitur."
          }
        ]
      },
      "quiz": [
        {
          "id": "q15-1",
          "question": "Berapa gambar yang dihasilkan Craiyon dalam satu kali render?",
          "options": [
            "Satu gambar",
            "Empat gambar",
            "Sembilan variasi",
            "Enam belas gambar"
          ],
          "correctAnswer": 2,
          "explanation": "Craiyon menghasilkan sembilan gambar per prompt untuk dipilih."
        },
        {
          "id": "q15-2",
          "question": "Apa fungsi Excluded Words di Craiyon?",
          "options": [
            "Menyingkirkan elemen tertentu dari hasil, seperti text atau blurry",
            "Menentukan kata yang wajib muncul di gambar",
            "Membatasi hasil hanya pada gaya tertentu",
            "Memilih bahasa yang dipakai untuk prompt"
          ],
          "correctAnswer": 0,
          "explanation": "Excluded Words bekerja seperti negative prompt. Fitur lain tidak berkaitan."
        },
        {
          "id": "q15-3",
          "question": "Anda perlu membuang latar dari foto produk yang sudah ada. Alat yang tepat?",
          "options": [
            "Mode Tattoo",
            "Excluded Words",
            "Mode Anime",
            "Background Remover"
          ],
          "correctAnswer": 3,
          "explanation": "Background Remover khusus memisahkan objek dari latar."
        },
        {
          "id": "q15-4",
          "question": "Craiyon sebelumnya bernama apa?",
          "options": [
            "Stable Diffusion",
            "DALL-E Mini",
            "OpenArt Studio",
            "Imagen Lite"
          ],
          "correctAnswer": 1,
          "explanation": "Craiyon adalah nama baru DALL-E Mini buatan Boris Dayma."
        },
        {
          "id": "q15-5",
          "question": "Mana prompt yang paling jelas untuk logo kedai kopi?",
          "options": [
            "Logo kedai kopi yang bagus dan menarik",
            "Kedai kopi indah dengan suasana hangat dan nyaman, banyak orang menikmati kopi sore hari",
            "Logo vektor minimalis kedai kopi, cangkir dan biji kopi, cokelat, latar putih polos",
            "Logo keren sekali untuk kedai kopi modern"
          ],
          "correctAnswer": 2,
          "explanation": "Prompt yang benar menyebut objek, gaya, warna, dan latar yang bisa diikuti model."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Sembilan variasi",
          "question": "Anda menekan Generate satu kali di Craiyon dengan satu prompt. Apa yang Anda dapatkan?",
          "options": [
            "Satu gambar akhir yang sudah bebas cacat dan siap langsung dipakai",
            "Sembilan gambar dengan sembilan gaya berbeda yang dipilih otomatis oleh sistem",
            "Satu gambar utama ditambah delapan gambar referensi pendukung",
            "Sembilan gambar yang merupakan tafsir berbeda dari prompt yang sama"
          ],
          "correctAnswer": 3,
          "explanation": "Satu render menghasilkan sembilan variasi dari prompt yang sama, sehingga Anda bisa membandingkan tafsir model. Gaya tidak dipilih otomatis, dan tidak ada jaminan satu pun bebas cacat."
        },
        "replica": {
          "title": "Cek Pemahaman: Excluded Words",
          "question": "Hasil render foto kafe Anda terus memunculkan tulisan acak di dalam gambar. Kontrol mana yang paling tepat untuk mengatasinya?",
          "options": [
            "Menu Image Suite, dengan memilih mode Poster lalu menulis ulang prompt",
            "Kotak prompt, dengan mengunggah gambar referensi yang tanpa tulisan",
            "Excluded Words, dengan mengisi elemen yang dihindari seperti text",
            "Tombol Generate, dengan menekannya berulang sampai tulisan hilang"
          ],
          "correctAnswer": 2,
          "explanation": "Excluded Words dibuat untuk elemen yang ingin dihindari, misalnya text atau blurry. Menekan Generate berulang hanya mengulang masalah yang sama, dan mode Poster justru berfokus pada desain poster."
        },
        "prompting": {
          "title": "Cek Pemahaman: Memperbaiki bertahap",
          "question": "Dari sembilan variasi, ada satu gambar yang komposisinya sudah sesuai tetapi terlalu gelap. Langkah berikutnya yang paling tepat?",
          "options": [
            "Tulis ulang seluruh prompt dari nol dengan susunan kalimat yang berbeda",
            "Pertahankan prompt, ubah satu atau dua detail seperti pencahayaan, lalu render lagi",
            "Pindah ke mode Image Suite lain setiap kali hasil belum sesuai harapan, lalu ulangi prompt yang sama",
            "Tambahkan banyak detail baru sekaligus supaya model punya arahan lebih banyak"
          ],
          "correctAnswer": 1,
          "explanation": "Mengubah satu atau dua detail membuat dampaknya terlihat, sehingga Anda bisa menyempurnakan variasi terdekat. Menulis ulang dari nol atau menambah banyak detail sekaligus menghilangkan komposisi yang sudah cocok."
        }
      }
    }
  },
  {
    "id": 16,
    "slug": "elevenlabs",
    "title": "ElevenLabs: Text to Speech & AI Voice Generator",
    "subtitle": "Sintesis Audio Vokal Alami, Pengaturan Intonasi, & Kloning Suara",
    "icon": "Volume2",
    "badge": "AI Audio & Speech",
    "estimatedMinutes": 15,
    "content": {
      "overview": {
        "tagline": "Platform audio AI untuk text-to-speech, dubbing, dan kloning suara",
        "description": "ElevenLabs mengubah naskah tertulis menjadi suara manusia yang nada, tempo, dan emosinya bisa diatur. Satu platform mencakup text-to-speech, speech-to-speech, kloning suara, dubbing video lintas bahasa, efek suara, dan Voice Isolator untuk membersihkan rekaman. Bahasa Indonesia didukung, sehingga cocok untuk voiceover video kursus, podcast, dan materi presentasi.",
        "developer": "ElevenLabs Inc.",
        "releaseYear": "2022 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Intonasi mengikuti konteks",
            "description": "Model membaca kalimat secara utuh, jadi tekanan dan nada menyesuaikan isi naskah tanpa penandaan manual.",
            "icon": "Volume2"
          },
          {
            "title": "Banyak bahasa, termasuk Indonesia",
            "description": "Satu suara bisa membaca naskah dalam beberapa bahasa, berguna untuk membuat versi Indonesia dan Inggris dari video yang sama.",
            "icon": "Globe"
          },
          {
            "title": "Voice Library dan kloning suara",
            "description": "Pilih suara siap pakai dari Voice Library, atau buat klon dari rekaman suara yang Anda punya haknya.",
            "icon": "Mic"
          },
          {
            "title": "Pengaturan suara yang bisa dikontrol",
            "description": "Slider Stability, Similarity, dan Style Exaggeration mengatur seberapa stabil, mirip, dan dramatis hasil bacaan.",
            "icon": "Sliders"
          }
        ],
        "bestFor": [
          "Voiceover video edukasi, tutorial, dan materi kursus",
          "Narasi audiobook, podcast, dan konten cerita",
          "Dubbing video ke bahasa lain dengan suara yang konsisten",
          "Membersihkan rekaman wawancara atau webinar yang berisik dengan Voice Isolator"
        ],
        "uniqueCapabilities": [
          "Dubbing: video diterjemahkan dan disuarakan ulang ke bahasa lain",
          "Speech-to-speech: Anda merekam intonasi sendiri, lalu suaranya diganti dengan suara pilihan",
          "Pronunciation dictionary untuk memaksa pelafalan nama merek dan istilah asing"
        ]
      },
      "interactiveReplica": {
        "llmName": "ElevenLabs Studio",
        "badgeText": "Text to Speech",
        "themeColor": "from-purple-600 to-indigo-600",
        "initialPrompt": "Halo, selamat datang di kelas Dasar AI. Hari ini kita belajar membuat voiceover untuk video presentasi.",
        "simulatedResponse": "Audio selesai dibuat: durasi 18 detik, format MP3. Putar hasilnya, lalu ubah Stability atau pilih suara lain jika nadanya belum sesuai.",
        "hotspots": [
          {
            "id": "sidebar-navigation",
            "x": 10,
            "y": 30,
            "title": "Sidebar navigasi",
            "description": "Menu ke Home, Voices, Studio, Templates, dan Assets. Voices berisi Voice Library dan suara klon Anda.",
            "iconName": "Layout",
            "tag": "Sidebar"
          },
          {
            "id": "tool-tabs",
            "x": 50,
            "y": 15,
            "title": "Tab jenis alat",
            "description": "Pindah antara Speech, Sound Effects, Music, dan Voice Isolator. Tiap tab punya input dan pengaturan sendiri.",
            "iconName": "Volume2",
            "tag": "Tab Alat"
          },
          {
            "id": "script-input",
            "x": 50,
            "y": 40,
            "title": "Kolom naskah",
            "description": "Tempat menempel atau mengetik teks yang akan dibacakan. Tanda baca dan cara penulisan angka di sini memengaruhi hasil suara.",
            "iconName": "FileText",
            "tag": "Input"
          },
          {
            "id": "voice-controls",
            "x": 50,
            "y": 70,
            "title": "Pilihan suara, model, dan slider",
            "description": "Pilih suara dan model, lalu atur Stability, Similarity, dan Style Exaggeration sebelum menekan Generate.",
            "iconName": "Sliders",
            "tag": "Pengaturan"
          },
          {
            "id": "audio-player",
            "x": 50,
            "y": 88,
            "title": "Pemutar dan unduhan",
            "description": "Dengarkan hasilnya, generate ulang bila perlu, lalu unduh file audio. Setiap generate memakai kuota karakter.",
            "iconName": "Play",
            "tag": "Output"
          }
        ],
        "specialControls": {
          "type": "elevenlabs-studio",
          "title": "Simulator ElevenLabs",
          "description": "Klik tiap bagian antarmuka untuk melihat fungsinya sebelum memakai akun sungguhan."
        }
      },
      "promptingGuide": {
        "llmName": "ElevenLabs Text to Speech",
        "summary": "Di ElevenLabs, naskah adalah prompt. Cara Anda menulis tanda baca, angka, singkatan, dan nama asing menentukan hasil bacaan, sedangkan slider suara menentukan karakternya.",
        "bestPractices": [
          "Tulis seperti orang berbicara: kalimat pendek, koma di tempat Anda ingin bernapas, titik di tempat Anda ingin berhenti.",
          "Eja angka, mata uang, dan singkatan sesuai bunyinya, misalnya \"lima puluh ribu rupiah\" untuk Rp 50.000.",
          "Untuk nama merek atau istilah asing yang salah dibaca, tulis ulang secara fonetis atau tambahkan ke pronunciation dictionary.",
          "Ubah satu pengaturan per percobaan, lalu bandingkan dengan generate sebelumnya.",
          "Pecah naskah panjang per paragraf supaya revisi tidak perlu mengulang seluruh audio."
        ],
        "tips": [
          {
            "title": "Mengatur jeda dengan tanda baca",
            "featureName": "Text to Speech",
            "badge": "Pacing",
            "promptExample": "Selamat pagi. Hari ini kita bahas tiga hal, pertama anggaran, kedua jadwal, ketiga risiko. Mari mulai dari anggaran.",
            "explanation": "Titik membuat jeda lebih panjang daripada koma. Daftar yang dipisah koma terdengar mengalir, sedangkan kalimat terpisah terdengar seperti poin tersendiri.",
            "proTip": "Untuk jeda yang pasti, sebagian model mendukung tag seperti <break time=\"1.0s\" />. Cek dokumentasi model yang Anda pilih."
          },
          {
            "title": "Menulis angka dan tanggal agar terbaca benar",
            "featureName": "Text to Speech",
            "badge": "Normalisasi",
            "promptExample": "Paket kelas ini harganya lima puluh ribu rupiah per bulan, dan dimulai pada tanggal dua belas Januari.",
            "explanation": "Teks seperti \"Rp 50.000\" atau \"12/01\" bisa dibaca dengan cara yang tidak Anda duga. Menuliskannya sebagai kata menghilangkan ketidakpastian itu.",
            "proTip": "Dengarkan ulang bagian yang berisi angka. Di sanalah salah baca paling sering terjadi."
          },
          {
            "title": "Memperbaiki pelafalan istilah asing",
            "featureName": "Pronunciation dictionary",
            "badge": "Pelafalan",
            "promptExample": "Naskah awal: \"Kami memakai Kubernetes untuk deployment.\" Jika salah dibaca, ubah menjadi \"Kuber-netis\" dan generate ulang kalimat itu saja.",
            "explanation": "Mengganti ejaan di naskah paling cepat untuk sekali pakai. Pronunciation dictionary lebih praktis bila kata yang sama muncul di banyak naskah.",
            "proTip": "Tag fonem tidak didukung semua model, jadi ejaan fonetis dengan huruf biasa lebih aman dicoba lebih dulu."
          },
          {
            "title": "Memilih Stability untuk narasi dan materi kursus",
            "featureName": "Voice Settings",
            "badge": "Pengaturan Suara",
            "promptExample": "Narasi cerita: Stability rendah. Materi kursus yang harus konsisten antar video: Stability lebih tinggi. Generate naskah yang sama dua kali dengan tiap pengaturan, lalu bandingkan.",
            "explanation": "Stability rendah membuat intonasi lebih bervariasi dan emosional, tetapi hasil antar generate bisa berbeda. Stability tinggi lebih rata dan konsisten.",
            "proTip": "Mulai dari pengaturan bawaan suara tersebut, lalu geser sedikit demi sedikit."
          }
        ]
      },
      "quiz": [
        {
          "id": "q16-1",
          "question": "Anda membuat voiceover untuk 10 video kursus dan ingin nada suara konsisten di semuanya. Apa yang paling tepat dilakukan?",
          "options": [
            "Memakai suara dan model yang sama, Stability lebih tinggi, dan mencatat pengaturannya",
            "Memilih suara berbeda per video supaya penonton tidak bosan",
            "Menurunkan Stability serendah mungkin agar hasil lebih ekspresif dan tidak monoton di tiap video",
            "Mengganti model setiap kali hasilnya terdengar sedikit berbeda"
          ],
          "correctAnswer": 0,
          "explanation": "Konsistensi datang dari suara, model, dan pengaturan yang sama. Stability rendah justru menambah variasi antar generate."
        },
        {
          "id": "q16-2",
          "question": "Naskah berisi \"Rp 250.000\" terbaca janggal. Perbaikan yang paling efektif adalah...",
          "options": [
            "memperbesar Style Exaggeration sampai maksimal",
            "menghapus titik ribuan menjadi \"Rp 250000\" tanpa mengubah hal lain",
            "menulis \"dua ratus lima puluh ribu rupiah\" langsung di naskah",
            "menurunkan Stability agar model lebih leluasa membaca angka"
          ],
          "correctAnswer": 2,
          "explanation": "Menulis angka sebagai kata menghapus ambiguitas cara baca. Style Exaggeration, Stability, dan penghapusan titik ribuan tidak menjamin angka dilafalkan dengan benar."
        },
        {
          "id": "q16-3",
          "question": "Apa kegunaan Voice Isolator?",
          "options": [
            "Mengubah suara pria menjadi suara wanita",
            "Menerjemahkan rekaman ke bahasa lain",
            "Menggabungkan beberapa rekaman suara berbeda menjadi satu klon baru",
            "Memisahkan suara bicara dari bising latar pada rekaman"
          ],
          "correctAnswer": 3,
          "explanation": "Voice Isolator membersihkan rekaman dengan mempertahankan suara bicara. Penggantian suara dilakukan fitur lain, yaitu speech-to-speech."
        },
        {
          "id": "q16-4",
          "question": "Anda menyiapkan narasi cerita anak dan ingin intonasi lebih hidup. Pengaturan mana yang dicoba lebih dulu?",
          "options": [
            "Menaikkan Stability ke nilai maksimal",
            "Menurunkan Stability sedikit lalu membandingkan hasilnya",
            "Menaikkan Similarity dan Speaker Boost ke nilai maksimal",
            "Mengganti ke suara yang lebih berat tanpa mengubah pengaturan lain"
          ],
          "correctAnswer": 1,
          "explanation": "Stability lebih rendah memberi ruang variasi intonasi. Stability maksimal membuat bacaan datar, sedangkan Similarity dan Speaker Boost mengatur kemiripan suara, bukan ekspresi."
        },
        {
          "id": "q16-5",
          "question": "Mengapa Anda sebaiknya tidak mengkloning suara rekan kerja tanpa izin?",
          "options": [
            "Karena klon suara otomatis menurunkan kualitas suara asli milik rekan Anda di platform",
            "Karena kloning baru sah bila rekamannya dibuat di studio profesional",
            "Karena suara adalah data pribadi dan Anda perlu hak serta persetujuan pemiliknya",
            "Karena hasil klon dari rekaman kantor terlalu rendah kualitasnya"
          ],
          "correctAnswer": 2,
          "explanation": "Masalahnya izin dan hak atas suara seseorang, bukan batasan teknis. Kualitas dan tempat rekaman bukan alasan larangannya."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Speech-to-speech",
          "question": "Anda ingin merekam intonasi bacaan sendiri, tetapi suara akhirnya memakai suara pilihan dari Voice Library. Kemampuan ElevenLabs mana yang cocok?",
          "options": [
            "Speech-to-speech, yaitu rekaman Anda diganti dengan suara pilihan",
            "Dubbing, yaitu video diterjemahkan dan disuarakan ulang ke bahasa lain",
            "Voice Isolator, yaitu suara dipisahkan dari kebisingan pada rekaman",
            "Pronunciation dictionary, yaitu pelafalan istilah dipaksa sesuai daftar"
          ],
          "correctAnswer": 0,
          "explanation": "Speech-to-speech mempertahankan intonasi rekaman Anda sambil mengganti suaranya. Dubbing mengubah bahasa, sedangkan Voice Isolator hanya membersihkan rekaman yang berisik."
        },
        "replica": {
          "title": "Cek Pemahaman: Pemutar dan kuota",
          "question": "Anda mendengar hasil bacaan, merasa kurang pas, lalu menekan generate ulang berkali-kali. Apa yang perlu Anda sadari?",
          "options": [
            "Setiap generate ulang otomatis menghapus suara klon dari menu Voices",
            "Setiap generate memakai kuota karakter, jadi ubah satu pengaturan lalu bandingkan",
            "Generate ulang hanya mengubah slider Stability tanpa memakai kuota karakter apa pun dari paket Anda",
            "Hanya hasil generate terakhir yang bisa diunduh sebagai file audio"
          ],
          "correctAnswer": 1,
          "explanation": "Pemutar menyediakan generate ulang dan unduhan, tetapi tiap generate mengurangi kuota karakter. Karena itu perubahan sebaiknya terarah, bukan percobaan acak."
        },
        "prompting": {
          "title": "Cek Pemahaman: Menulis angka",
          "question": "Naskah Anda berbunyi: Paket ini Rp 50.000 per bulan, mulai 12/01. Setelah digenerate, angka dan tanggalnya terbaca janggal. Perbaikan mana yang paling tepat?",
          "options": [
            "Naikkan Style Exaggeration agar bacaan terdengar lebih ekspresif",
            "Pindah ke tab Sound Effects untuk mengatur ulang pengucapan angka",
            "Tulis angka dan tanggal sebagai kata, misalnya lima puluh ribu rupiah",
            "Beri banyak tanda baca di sekitar angka supaya dibaca lebih perlahan dan jelas"
          ],
          "correctAnswer": 2,
          "explanation": "Teks seperti Rp 50.000 atau 12/01 bisa dibaca tidak sesuai harapan, dan menuliskannya sebagai kata menghilangkan ketidakpastian itu. Slider karakter suara tidak memperbaiki cara angka dibaca."
        }
      }
    }
  },
  {
    "id": 17,
    "slug": "suno",
    "title": "Suno AI Music Generator",
    "subtitle": "Gubah Musik & Songwriting Kualitas Studio dengan Prompting AI",
    "icon": "Music",
    "badge": "Audio AI & Music",
    "estimatedMinutes": 15,
    "content": {
      "overview": {
        "tagline": "Generator musik AI yang membuat lagu lengkap dengan vokal dari deskripsi atau lirik",
        "description": "Suno membuat lagu utuh, termasuk vokal dan aransemen, dari satu deskripsi singkat atau dari lirik yang Anda tulis sendiri. Mode Simple cocok untuk percobaan cepat, sedangkan mode Custom memisahkan kolom lirik, gaya musik, dan judul sehingga hasilnya lebih terkendali. Cocok untuk musik latar video, jingle, dan lagu untuk pembelajaran.",
        "developer": "Suno Inc.",
        "releaseYear": "2023 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Lagu lengkap dari satu kolom teks",
            "description": "Deskripsi seperti genre, suasana, dan tema cukup untuk menghasilkan lagu dengan vokal dan instrumen.",
            "icon": "Music"
          },
          {
            "title": "Mode Simple dan Custom",
            "description": "Simple untuk satu kolom deskripsi cepat. Custom untuk lirik, gaya musik, dan judul yang diisi terpisah.",
            "icon": "Sliders"
          },
          {
            "title": "Lirik dengan tag struktur",
            "description": "Tag seperti [Verse] dan [Chorus] di kolom lirik membantu Suno menyusun bagian-bagian lagu.",
            "icon": "Sparkles"
          },
          {
            "title": "Opsi instrumental",
            "description": "Aktifkan Instrumental bila Anda hanya butuh musik tanpa vokal, misalnya untuk latar video.",
            "icon": "Volume2"
          }
        ],
        "bestFor": [
          "Musik latar untuk video, podcast, dan presentasi",
          "Jingle produk dan lagu tema kegiatan",
          "Menguji ide melodi, genre, atau lirik sebelum dikerjakan musisi"
        ],
        "uniqueCapabilities": [
          "Menghasilkan vokal dalam bahasa Indonesia dan Inggris, dengan kualitas pelafalan yang berbeda-beda sehingga perlu didengarkan ulang",
          "Kolom Style of Music untuk genre, tempo, instrumen, dan karakter vokal",
          "Opsi Exclude Styles di Custom mode (pada paket tertentu) untuk menyingkirkan unsur yang tidak diinginkan"
        ]
      },
      "interactiveReplica": {
        "llmName": "Suno AI Studio",
        "badgeText": "Music Generator",
        "themeColor": "from-pink-500 to-orange-500",
        "initialPrompt": "Pop akustik hangat, vokal pria bahasa Indonesia, tentang semangat belajar membuat prompt AI setelah jam kerja",
        "simulatedResponse": "Lagu \"Setelah Jam Kerja\" selesai dibuat.\n\nGaya: pop akustik, tempo sedang\nVokal: pria\n\nCuplikan lirik:\n[Verse 1]\nLaptop terbuka di meja makan, kopi hangat menemani\nSatu prompt kutulis ulang, hasilnya makin berarti\n\n[Chorus]\nPelan-pelan aku paham, tiap hari sedikit maju\nDari layar kecil ini, kubangun hal yang baru",
        "hotspots": [
          {
            "id": "landing-chat-input",
            "x": 50,
            "y": 35,
            "title": "Kolom ide lagu",
            "description": "Tempat mengetik deskripsi lagu di halaman awal, misalnya genre, suasana, dan tema.",
            "iconName": "MessageSquare",
            "tag": "Tahap 1"
          },
          {
            "id": "btn-add-ref",
            "x": 20,
            "y": 60,
            "title": "Tombol tambah (+)",
            "description": "Menambahkan file pendukung sebagai acuan, bila fitur ini tersedia di paket Anda.",
            "iconName": "Plus",
            "tag": "Tahap 1"
          },
          {
            "id": "btn-advanced",
            "x": 40,
            "y": 60,
            "title": "Tombol lanjutan",
            "description": "Membuka mode Custom dengan kolom lirik, gaya musik, dan judul terpisah.",
            "iconName": "Sliders",
            "tag": "Tahap 1"
          },
          {
            "id": "btn-dice",
            "x": 60,
            "y": 60,
            "title": "Tombol dadu",
            "description": "Mengisi ide secara acak. Berguna bila Anda belum punya tema, tetapi hasilnya perlu Anda sunting.",
            "iconName": "Dices",
            "tag": "Tahap 1"
          },
          {
            "id": "btn-buat-landing",
            "x": 80,
            "y": 60,
            "title": "Tombol Buat",
            "description": "Memulai pembuatan lagu dan membawa Anda ke halaman Create.",
            "iconName": "Music",
            "tag": "Tahap 1"
          },
          {
            "id": "mode-toggle",
            "x": 20,
            "y": 20,
            "title": "Pilihan Simple atau Custom",
            "description": "Simple memakai satu kolom deskripsi. Custom memisahkan lirik, gaya, dan judul.",
            "iconName": "Sliders",
            "tag": "Tahap 2"
          },
          {
            "id": "toggle-instrumental",
            "x": 20,
            "y": 40,
            "title": "Toggle Instrumental",
            "description": "Bila aktif, lagu dibuat tanpa vokal. Cocok untuk musik latar.",
            "iconName": "Volume2",
            "tag": "Tahap 2"
          },
          {
            "id": "custom-lyrics",
            "x": 50,
            "y": 40,
            "title": "Kolom lirik",
            "description": "Tulis lirik sendiri dengan tag seperti [Verse] dan [Chorus], atau minta Suno menuliskannya.",
            "iconName": "Sparkles",
            "tag": "Tahap 2"
          },
          {
            "id": "custom-style",
            "x": 50,
            "y": 70,
            "title": "Kolom Style of Music",
            "description": "Isi genre, tempo, instrumen, dan karakter vokal, misalnya \"indie pop, 120 bpm, gitar akustik\".",
            "iconName": "Radio",
            "tag": "Tahap 2"
          },
          {
            "id": "audio-player-result",
            "x": 80,
            "y": 50,
            "title": "Pemutar hasil",
            "description": "Dengarkan hasil, unduh, bagikan, atau buat variasi. Biasanya Anda perlu beberapa kali percobaan.",
            "iconName": "Play",
            "tag": "Tahap 2"
          }
        ],
        "specialControls": {
          "type": "suno-studio",
          "title": "Simulator Suno",
          "description": "Coba alur dua tahap: menulis ide di halaman awal, lalu mengatur lirik dan gaya di halaman Create."
        }
      },
      "promptingGuide": {
        "llmName": "Suno",
        "summary": "Prompt di Suno terdiri dari dua bagian: kolom Style of Music yang menjelaskan bunyi lagu, dan kolom lirik yang berisi kata-kata beserta tag struktur. Gaya yang spesifik dan lirik yang konkret memberi hasil lebih terarah.",
        "bestPractices": [
          "Isi gaya musik dengan genre, tempo, instrumen utama, dan karakter vokal, dipisah koma.",
          "Pakai tag struktur seperti [Intro], [Verse], [Chorus], [Bridge], dan [Outro] di kolom lirik.",
          "Tulis lirik dengan benda dan situasi yang konkret, bukan frasa umum seperti \"mengejar mimpi\".",
          "Deskripsikan ciri musik yang Anda mau, misalnya era dan instrumennya, daripada menyebut nama artis.",
          "Buat beberapa versi, dengarkan, lalu ubah satu hal saja pada setiap percobaan."
        ],
        "tips": [
          {
            "title": "Struktur lagu dengan tag",
            "featureName": "Custom mode, kolom lirik",
            "badge": "Struktur",
            "promptExample": "[Verse 1]\nPagi di stasiun, kereta penuh sesak\nKubaca catatan kuliah sambil berdiri\n\n[Chorus]\nPelan tapi pasti, kita sampai juga\nPelan tapi pasti, sampai juga",
            "explanation": "Tag di dalam kurung siku menandai bagian lagu, sehingga Suno tahu kapan bait selesai dan reff dimulai. Reff yang pendek dan berulang lebih mudah diingat.",
            "proTip": "Jika lirik terlalu panjang, hasil sering terpotong atau terburu-buru. Mulai dari dua bait dan satu reff."
          },
          {
            "title": "Menulis Style of Music",
            "featureName": "Custom mode, kolom Style",
            "badge": "Gaya",
            "promptExample": "indie folk pop, 110 bpm, gitar akustik, cello tipis, vokal wanita lembut, hangat, penuh harapan",
            "explanation": "Daftar pendek yang dipisah koma menjaga tiap unsur tetap terbaca: genre, tempo, instrumen, vokal, suasana. Kolom ini punya batas karakter yang berbeda antar versi.",
            "proTip": "Taruh unsur terpenting di depan, karena bagian yang melewati batas karakter bisa diabaikan."
          },
          {
            "title": "Lirik konkret, bukan klise",
            "featureName": "Lirik buatan sendiri atau Suno",
            "badge": "Lirik",
            "promptExample": "Tulis lirik tentang admin gudang yang memeriksa stok jam dua pagi dengan teh dingin dan radio kecil. Hindari kata \"mimpi\" dan \"bintang\".",
            "explanation": "Detail waktu, benda, dan suasana mencegah lirik berisi ungkapan umum. Melarang beberapa kata klise juga membantu.",
            "proTip": "Baca liriknya keras-keras sebelum generate. Baris yang canggung dibaca akan canggung dinyanyikan."
          },
          {
            "title": "Musik latar tanpa vokal",
            "featureName": "Toggle Instrumental",
            "badge": "Instrumental",
            "promptExample": "Style: lofi hip hop, 85 bpm, piano elektrik, derak vinyl, tenang untuk belajar. Instrumental aktif.",
            "explanation": "Dengan Instrumental aktif, Suno tidak membuat vokal, jadi kolom Style menjadi satu-satunya arahan. Itu cocok untuk latar video atau presentasi.",
            "proTip": "Pakai Exclude Styles (bila tersedia di paket Anda) untuk menyingkirkan unsur seperti drum keras dari latar belajar."
          }
        ]
      },
      "quiz": [
        {
          "id": "q17-1",
          "question": "Anda ingin musik latar video tutorial tanpa suara penyanyi. Apa yang paling tepat dilakukan?",
          "options": [
            "Mengaktifkan Instrumental dan mengisi gaya, tempo, serta instrumen yang diinginkan",
            "Mengosongkan kolom lirik dan berharap vokal tidak muncul",
            "Menulis \"tanpa suara\" di judul lagu agar Suno membaca instruksinya",
            "Memakai mode Simple dengan deskripsi \"musik tenang\" tanpa mengatur gaya, tempo, atau instrumen"
          ],
          "correctAnswer": 0,
          "explanation": "Instrumental memerintahkan Suno membuat musik tanpa vokal. Judul dan kolom kosong tidak menjamin itu."
        },
        {
          "id": "q17-2",
          "question": "Manakah isi kolom Style of Music yang paling jelas?",
          "options": [
            "pop santai, enak didengar, cocok untuk banyak orang dan segala suasana",
            "indie pop, 120 bpm, gitar akustik, vokal pria hangat, optimis",
            "mirip lagu hits terbaru, nuansa modern, kekinian",
            "musik ceria dan menarik, tidak terlalu panjang"
          ],
          "correctAnswer": 1,
          "explanation": "Genre, tempo, instrumen, dan karakter vokal memberi arah yang bisa diterjemahkan jadi bunyi. Deskripsi samar dan referensi artis lebih sulit diterapkan."
        },
        {
          "id": "q17-3",
          "question": "Tag [Chorus] di kolom lirik berfungsi untuk...",
          "options": [
            "mengatur seluruh lagu dinyanyikan oleh banyak penyanyi secara bergantian",
            "menandai bagian pembuka sebelum bait pertama",
            "menandai bagian reff sehingga struktur lagu lebih teratur",
            "mengaktifkan mode Instrumental"
          ],
          "correctAnswer": 2,
          "explanation": "Tag struktur memberi tahu Suno bagian mana yang sedang ditulis. Tag tidak menandai pembuka, mengatur jumlah penyanyi, atau mengubah mode."
        },
        {
          "id": "q17-4",
          "question": "Anda ingin mengontrol lirik, gaya, dan judul secara terpisah. Mode yang tepat adalah...",
          "options": [
            "Simple, karena satu kolom sudah cukup untuk mengatur semuanya sekaligus",
            "Simple, karena judul dibuat otomatis dari lirik",
            "Instrumental, karena hanya menyediakan kolom gaya dan judul",
            "Custom, karena menyediakan kolom lirik, gaya, dan judul sendiri"
          ],
          "correctAnswer": 3,
          "explanation": "Custom memisahkan tiga kolom itu. Simple memakai satu deskripsi dan sisanya diputuskan Suno."
        },
        {
          "id": "q17-5",
          "question": "Hasil lagu Anda terdengar generik. Perubahan lirik yang paling membantu adalah...",
          "options": [
            "menambahkan lebih banyak frasa motivasi umum",
            "mengganti frasa umum dengan detail konkret seperti tempat, waktu, dan benda",
            "memperpanjang tiap bait dengan kalimat penjelas tambahan agar maknanya lebih jelas",
            "menghapus semua tag struktur"
          ],
          "correctAnswer": 1,
          "explanation": "Detail spesifik membuat lirik terasa hidup. Frasa umum dan kalimat tambahan yang berlebihan justru menambah kesan generik."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Vokal bahasa Indonesia",
          "question": "Anda membuat lagu berlirik bahasa Indonesia di Suno. Sikap mana yang paling tepat setelah lagunya jadi?",
          "options": [
            "Langsung dipakai karena pelafalan Suno selalu sempurna di bahasa apa pun",
            "Ganti liriknya ke bahasa Inggris karena Suno tidak bisa membuat vokal Indonesia",
            "Rekam vokal sendiri karena Suno hanya menghasilkan musik tanpa suara",
            "Dengarkan ulang karena kualitas pelafalan bisa berbeda-beda antar hasil"
          ],
          "correctAnswer": 3,
          "explanation": "Suno bisa menghasilkan vokal Indonesia, tetapi kualitas pelafalannya bervariasi sehingga perlu didengarkan ulang. Anggapan bahwa hasilnya selalu sempurna atau tidak ada vokal Indonesia sama-sama keliru."
        },
        "replica": {
          "title": "Cek Pemahaman: Tombol dadu",
          "question": "Anda belum punya tema lagu, lalu menekan tombol dadu di halaman awal. Apa yang terjadi dan apa langkah wajar berikutnya?",
          "options": [
            "Ide lagu terisi acak, lalu Anda menyuntingnya agar sesuai kebutuhan",
            "Lagu final langsung dibuat dan disimpan tanpa bisa diubah lagi",
            "Mode Custom terbuka dengan kolom lirik yang sudah terisi lengkap dan siap dibuat",
            "Toggle Instrumental menyala sehingga lagu otomatis tanpa vokal"
          ],
          "correctAnswer": 0,
          "explanation": "Tombol dadu hanya mengisi ide secara acak, jadi hasilnya perlu disunting. Membuka mode Custom adalah fungsi tombol lanjutan, bukan dadu."
        },
        "prompting": {
          "title": "Cek Pemahaman: Kolom Style of Music",
          "question": "Anda ingin lagu bernuansa indie folk yang hangat. Isi kolom Style of Music mana yang paling sesuai dengan praktik terbaik?",
          "options": [
            "lagu bagus yang enak didengar dan bikin semangat semua orang",
            "musik seperti artis terkenal yang sedang populer di radio sekarang",
            "indie folk, pop, rock, jazz, EDM, dangdut, klasik, hip hop, metal, reggae",
            "indie folk pop, 110 bpm, gitar akustik, vokal wanita lembut, hangat"
          ],
          "correctAnswer": 3,
          "explanation": "Genre, tempo, instrumen, dan karakter vokal yang dipisah koma memberi arahan jelas. Menyebut nama artis atau mencampur banyak genre membuat hasil tidak terarah."
        }
      }
    }
  },
  {
    "id": 18,
    "slug": "google-ai-studio",
    "title": "Google AI Studio",
    "subtitle": "Pengembangan Aplikasi Web & Agentic AI dengan Gemini 3 Engine",
    "icon": "Terminal",
    "badge": "AI Builder & Developer",
    "estimatedMinutes": 20,
    "content": {
      "overview": {
        "tagline": "Ruang kerja Google untuk menguji prompt Gemini dan membangun aplikasi berbasis Gemini API",
        "description": "Google AI Studio adalah antarmuka web dari Google untuk mencoba model Gemini, mengatur parameter seperti temperature dan thinking level, mengaktifkan tool seperti grounding dan structured outputs, lalu mengambil kunci API untuk dipakai di aplikasi sendiri. Mode Build memungkinkan Anda mendeskripsikan aplikasi lewat chat, melihat pratinjaunya, dan memperbaikinya bertahap.",
        "developer": "Google",
        "releaseYear": "2023 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Playground untuk menguji prompt",
            "description": "Coba prompt dan lihat bagaimana model merespons sebelum menulis kode apa pun.",
            "icon": "Terminal"
          },
          {
            "title": "Run settings yang bisa diatur",
            "description": "Atur system instructions, temperature, dan thinking level untuk model yang mendukungnya.",
            "icon": "Sliders"
          },
          {
            "title": "Tool bawaan",
            "description": "Aktifkan grounding dengan Google Search, structured outputs, code execution, atau function calling sesuai kebutuhan.",
            "icon": "Search"
          },
          {
            "title": "Dari prompt ke kunci API",
            "description": "Setelah prompt bekerja, buat kunci API dan salin kode contoh untuk dipakai di proyek Anda.",
            "icon": "Key"
          }
        ],
        "bestFor": [
          "Menguji dan membandingkan prompt sebelum dipasang di aplikasi",
          "Membuat prototipe aplikasi web lewat chat di mode Build",
          "Membuat keluaran JSON yang rapi dengan structured outputs untuk diproses program"
        ],
        "uniqueCapabilities": [
          "Mode Build: aplikasi dibuat dan diperbaiki lewat chat, dengan pratinjau dan tampilan kode",
          "Grounding dengan Google Search agar jawaban bisa bersandar pada informasi terbaru",
          "Tersedia model untuk teks, gambar, video, dan suara, bergantung pada akun dan wilayah Anda"
        ]
      },
      "interactiveReplica": {
        "llmName": "Google AI Studio",
        "badgeText": "Gemini",
        "themeColor": "from-blue-600 to-indigo-600",
        "initialPrompt": "Buat aplikasi web sederhana untuk menghitung pengeluaran bulanan, dengan form input, tabel, dan grafik batang per kategori",
        "simulatedResponse": "Aplikasi pelacak pengeluaran sudah dibuat: form input, tabel transaksi, dan grafik per kategori. Buka tab Preview untuk mencoba, atau minta perubahan lewat chat.",
        "hotspots": [
          {
            "id": "nav-explore",
            "x": 10,
            "y": 20,
            "title": "Sidebar navigasi",
            "description": "Menu untuk Playground dan riwayat, area Build untuk aplikasi, serta pengelolaan kunci API dan dokumentasi.",
            "iconName": "Terminal",
            "tag": "Tahap 1"
          },
          {
            "id": "mode-featured",
            "x": 50,
            "y": 35,
            "title": "Pilihan jenis tugas",
            "description": "Pilih kategori seperti chat dan kode, gambar, video, atau suara. Daftar model yang tersedia mengikuti pilihan Anda.",
            "iconName": "Sparkles",
            "tag": "Tahap 1"
          },
          {
            "id": "prompt-bar",
            "x": 50,
            "y": 85,
            "title": "Kolom prompt dan toolbar",
            "description": "Ketik prompt, lampirkan file, lalu tekan Run. Chip tool aktif, seperti grounding, tampil di sini dan bisa dihapus.",
            "iconName": "Send",
            "tag": "Tahap 1"
          },
          {
            "id": "run-settings",
            "x": 88,
            "y": 30,
            "title": "Panel Run settings",
            "description": "Pilih model, tulis system instructions, atur temperature, dan pilih thinking level bila model mendukungnya.",
            "iconName": "Sliders",
            "tag": "Tahap 1"
          },
          {
            "id": "tools-toggles",
            "x": 88,
            "y": 75,
            "title": "Toggle tool",
            "description": "Aktifkan structured outputs, code execution, function calling, atau grounding sesuai tugas. Tool yang tidak perlu sebaiknya dimatikan.",
            "iconName": "Check",
            "tag": "Tahap 1"
          },
          {
            "id": "btn-start-building",
            "x": 20,
            "y": 10,
            "title": "Tombol mulai membangun",
            "description": "Berpindah dari Playground ke Build untuk membuat aplikasi lewat chat.",
            "iconName": "Plus",
            "tag": "Tahap 2"
          },
          {
            "id": "workspace-chat",
            "x": 25,
            "y": 50,
            "title": "Chat di Build",
            "description": "Tempat menjelaskan aplikasi dan meminta perubahan. Satu permintaan per perubahan biasanya lebih mudah diperiksa.",
            "iconName": "MessageSquare",
            "tag": "Tahap 2"
          },
          {
            "id": "workspace-preview-code",
            "x": 70,
            "y": 50,
            "title": "Tab Preview dan Code",
            "description": "Preview menjalankan aplikasi, Code menampilkan kodenya. Periksa keduanya sebelum dipakai.",
            "iconName": "Monitor",
            "tag": "Tahap 2"
          }
        ],
        "specialControls": {
          "type": "google-ai-studio",
          "title": "Simulator Google AI Studio",
          "description": "Coba alur dua tahap: menguji prompt dan Run settings di Playground, lalu membangun aplikasi di Build."
        }
      },
      "promptingGuide": {
        "llmName": "Google AI Studio",
        "summary": "Hasil di AI Studio ditentukan dua hal: kualitas prompt dan Run settings. System instructions menjaga peran dan aturan tetap konsisten, temperature memengaruhi variasi jawaban, thinking level memengaruhi kedalaman penalaran, dan tool menentukan sumber informasi.",
        "bestPractices": [
          "Taruh peran dan aturan tetap di system instructions, dan tugas spesifik di prompt.",
          "Minta format keluaran yang jelas, dan gunakan structured outputs bila hasilnya akan dibaca program.",
          "Ubah satu setelan per percobaan agar Anda tahu mana yang berpengaruh.",
          "Aktifkan grounding bila jawaban butuh informasi terbaru, dan periksa sumber yang ditampilkan.",
          "Di Build, minta satu perubahan per pesan, lalu uji di Preview sebelum meminta perubahan berikutnya."
        ],
        "tips": [
          {
            "title": "System instructions untuk peran tetap",
            "featureName": "Run settings, System instructions",
            "badge": "System Instructions",
            "promptExample": "System instructions: Kamu asisten dukungan pelanggan toko online. Jawab dalam bahasa Indonesia yang sopan, maksimal tiga kalimat. Jika data pesanan tidak ada, minta nomor pesanan.\nPrompt: Pesanan saya belum sampai, bagaimana?",
            "explanation": "Aturan di system instructions berlaku di setiap giliran, jadi Anda tidak perlu mengulangnya di tiap pesan.",
            "proTip": "Uji dengan pertanyaan yang sengaja di luar topik untuk melihat apakah aturan Anda dipatuhi."
          },
          {
            "title": "Keluaran JSON dengan structured outputs",
            "featureName": "Tools, Structured outputs",
            "badge": "Structured Output",
            "promptExample": "Ekstrak dari ulasan berikut: nama produk, sentimen (positif, netral, negatif), dan satu keluhan utama. Ulasan: \"Headset-nya nyaman tapi baterai cuma bertahan dua jam.\"",
            "explanation": "Dengan schema, model diarahkan mengembalikan JSON dengan field yang Anda tentukan, sehingga lebih mudah diproses kode.",
            "proTip": "Tetap periksa isi field-nya. Struktur yang benar tidak menjamin isinya akurat."
          },
          {
            "title": "Informasi terbaru dengan grounding",
            "featureName": "Tools, Grounding with Google Search",
            "badge": "Grounding",
            "promptExample": "Jelaskan perubahan terbaru pada aturan pajak UMKM di Indonesia dan cantumkan sumbernya. Bedakan fakta dari interpretasi.",
            "explanation": "Grounding membuat model mencari informasi dan menampilkan sumber, sehingga Anda bisa memeriksa klaimnya.",
            "proTip": "Buka sumber yang ditampilkan untuk topik penting seperti pajak, hukum, atau kesehatan."
          },
          {
            "title": "Membangun aplikasi bertahap di Build",
            "featureName": "Build mode",
            "badge": "Build",
            "promptExample": "Buat aplikasi to-do list dengan form tambah tugas dan daftar tugas. Belum perlu login atau database.\nSetelah itu: Tambahkan tombol hapus di setiap tugas.",
            "explanation": "Permintaan kecil dan bertahap lebih mudah diuji daripada satu permintaan besar. Jika ada yang salah, Anda tahu perubahan mana penyebabnya.",
            "proTip": "Jangan menempel kunci API di chat. Build menyimpan kunci sebagai secret di sisi server."
          }
        ]
      },
      "quiz": [
        {
          "id": "q18-1",
          "question": "Anda ingin menguji dua versi prompt tanpa menulis kode. Di mana tempat yang paling tepat?",
          "options": [
            "Playground, dengan membandingkan hasil tiap prompt",
            "Build, karena Build menjalankan prompt di dalam aplikasi",
            "Halaman kunci API, dengan mencoba prompt lewat kunci berbeda",
            "Halaman dokumentasi, dengan menempelkan prompt ke contoh kode"
          ],
          "correctAnswer": 0,
          "explanation": "Playground dibuat untuk mencoba prompt dan setelan. Build dipakai untuk membuat aplikasi."
        },
        {
          "id": "q18-2",
          "question": "Keluaran model akan dibaca langsung oleh program Anda sebagai JSON. Fitur yang paling relevan adalah...",
          "options": [
            "grounding dengan Google Search",
            "structured outputs dengan schema",
            "thinking level yang paling rendah",
            "menaikkan temperature setinggi mungkin"
          ],
          "correctAnswer": 1,
          "explanation": "Structured outputs mengarahkan model ke format dengan field yang Anda tentukan. Grounding mengatur sumber informasi, bukan bentuk keluaran."
        },
        {
          "id": "q18-3",
          "question": "Aturan 'selalu jawab dalam tiga kalimat dan bahasa Indonesia' paling tepat ditaruh di...",
          "options": [
            "setiap prompt, ditulis ulang tiap kali",
            "kolom deskripsi proyek, karena tersimpan bersama aplikasi dan terbaca model",
            "system instructions, karena berlaku di seluruh percakapan",
            "tab Tools, dengan mengaktifkan code execution"
          ],
          "correctAnswer": 2,
          "explanation": "System instructions menyimpan aturan yang berlaku terus. Menulis ulang di tiap prompt memakan waktu dan mudah terlewat."
        },
        {
          "id": "q18-4",
          "question": "Di Build, satu fitur berhenti bekerja setelah Anda meminta lima perubahan sekaligus. Langkah terbaik berikutnya adalah...",
          "options": [
            "meminta lima perubahan lagi dengan kalimat lebih panjang",
            "meminta Build membangun ulang seluruh aplikasi dari awal dalam satu pesan panjang",
            "mengganti model ke yang lebih besar tanpa mengubah permintaan",
            "meminta satu perubahan per pesan dan menguji tiap hasilnya di Preview"
          ],
          "correctAnswer": 3,
          "explanation": "Perubahan bertahap memudahkan menemukan sumber masalah. Mengganti model atau mengulang permintaan besar tidak menunjukkan penyebabnya."
        },
        {
          "id": "q18-5",
          "question": "Anda bertanya tentang peraturan yang baru berubah bulan ini. Setelan apa yang membantu jawaban lebih mutakhir dan bisa dicek?",
          "options": [
            "Menurunkan temperature ke nol",
            "Menulis 'jawab dengan benar' di akhir prompt",
            "Mengaktifkan grounding dengan Google Search dan membuka sumbernya",
            "Menaikkan thinking level ke tertinggi tanpa tool tambahan atau sumber luar"
          ],
          "correctAnswer": 2,
          "explanation": "Grounding memungkinkan model memakai hasil pencarian dan menampilkan sumber. Temperature atau kalimat penegas tidak menambah pengetahuan terbaru."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Grounding",
          "question": "Anda perlu jawaban tentang perubahan aturan pajak terbaru dengan sumber yang bisa diperiksa. Kemampuan AI Studio mana yang paling relevan?",
          "options": [
            "Structured outputs, agar jawaban dikembalikan sebagai JSON yang rapi dan konsisten",
            "Grounding dengan Google Search, lalu membuka sumber yang ditampilkan",
            "Mode Build, agar aplikasi pencari informasi pajak dibuat lewat chat",
            "Thinking level, agar model menalar lebih dalam tanpa sumber luar"
          ],
          "correctAnswer": 1,
          "explanation": "Grounding membuat jawaban bersandar pada pencarian dan menampilkan sumber untuk diperiksa. Structured outputs hanya mengatur bentuk keluaran, bukan kesegaran informasinya."
        },
        "replica": {
          "title": "Cek Pemahaman: Toggle tool",
          "question": "Anda hanya menguji prompt ringkasan teks biasa yang tidak butuh data terbaru. Bagaimana sebaiknya Anda memperlakukan toggle tool?",
          "options": [
            "Matikan tool yang tidak diperlukan dan aktifkan hanya yang sesuai tugas",
            "Aktifkan semua tool agar jawaban selalu lebih lengkap dan akurat di setiap prompt",
            "Aktifkan function calling karena itu wajib untuk setiap prompt",
            "Biarkan semua tool menyala lalu hapus chip-nya setelah Run"
          ],
          "correctAnswer": 0,
          "explanation": "Toggle tool sebaiknya sesuai tugas, dan tool yang tidak perlu dimatikan. Menyalakan semuanya tidak membuat jawaban otomatis lebih akurat."
        },
        "prompting": {
          "title": "Cek Pemahaman: System instructions",
          "question": "Bot dukungan pelanggan Anda harus selalu menjawab sopan dalam maksimal tiga kalimat. Di mana aturan itu paling tepat diletakkan?",
          "options": [
            "Diulang di setiap pesan pengguna agar tidak dilupakan model",
            "Di kolom temperature, dengan menaikkan nilainya sampai jawaban singkat",
            "Di tab Preview, karena tab itu menentukan gaya jawaban Playground",
            "Di system instructions, sedangkan tugas spesifik ditulis di prompt"
          ],
          "correctAnswer": 3,
          "explanation": "Aturan tetap seperti peran dan batas panjang cocok di system instructions karena berlaku di setiap giliran. Temperature mengatur variasi jawaban, bukan aturan format."
        }
      }
    }
  },
  {
    "id": 19,
    "slug": "sonauto",
    "title": "Sonauto / Treblo (AI Music Generator)",
    "subtitle": "Generasi Musik & Lirik AI Utuh dengan Treblo Engine v3",
    "icon": "Music",
    "badge": "AI Music Generator",
    "estimatedMinutes": 20,
    "content": {
      "overview": {
        "tagline": "Ubah ide cerita atau lirik buatan sendiri menjadi lagu lengkap dengan vokal atau instrumental",
        "description": "Sonauto adalah generator musik AI yang membuat lagu utuh dari deskripsi teks, daftar style tags, dan lirik yang Anda tulis sendiri. Pada simulasi modul ini, antarmukanya disebut Treblo dan dibagi dua tahap: halaman awal untuk menuliskan ide, lalu workspace untuk memilih mode Simple atau Advanced, mengisi lirik dan tags, menyalakan opsi Instrumental, dan memutar hasilnya.",
        "developer": "Sonauto",
        "releaseYear": "2024 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Dari ide singkat ke lagu utuh",
            "description": "Satu kalimat cerita sudah cukup sebagai titik awal. Anda tidak perlu bisa membaca not atau memainkan alat musik.",
            "icon": "Music"
          },
          {
            "title": "Kontrol lewat lirik dan style tags",
            "description": "Di mode Advanced Anda menulis lirik sendiri dan menambahkan tags untuk genre, suasana, dan instrumen, sehingga kata-kata penting seperti nama program tetap dinyanyikan sesuai tulisan.",
            "icon": "Sliders"
          },
          {
            "title": "Opsi instrumental",
            "description": "Matikan vokal untuk membuat musik latar video, podcast, atau presentasi.",
            "icon": "Headphones"
          },
          {
            "title": "Pustaka lagu di satu tempat",
            "description": "Hasil generate muncul sebagai daftar yang bisa diputar ulang, diberi judul, ditandai favorit, dan dikelompokkan ke playlist.",
            "icon": "Disc"
          }
        ],
        "bestFor": [
          "Membuat jingle, lagu pembuka, atau lagu tema untuk acara dan kampanye internal",
          "Membuat musik latar tanpa vokal untuk video tutorial, podcast, dan slide presentasi",
          "Mencoba beberapa versi aransemen dari satu lirik sebelum memilih yang paling cocok"
        ],
        "uniqueCapabilities": [
          "Dua cara memulai: ide singkat berbahasa biasa, atau lirik lengkap dengan penanda bagian lagu",
          "Style tags yang menggabungkan genre, suasana, tempo, instrumen, dan karakter vokal dalam satu isian",
          "Pemutar tetap di bagian bawah layar dan panel detail yang menampilkan prompt asli serta lirik hasil"
        ]
      },
      "interactiveReplica": {
        "llmName": "Sonauto / Treblo AI Music Generator",
        "badgeText": "Generator Musik AI",
        "themeColor": "from-rose-600 to-pink-600",
        "initialPrompt": "Lagu country pop tentang WiFi mati tepat saat presentasi, vokal pria, gitar akustik, tempo sedang",
        "simulatedResponse": "Lagu \"WiFi Putus Saat Presentasi\" selesai dibuat. Lirik dan aransemen country pop sudah muncul di daftar lagu dan siap diputar.",
        "hotspots": [
          {
            "id": "landing-hero",
            "x": 50,
            "y": 25,
            "title": "Halaman awal",
            "description": "Menampilkan menu navigasi dan headline yang mengajak Anda mengubah ide menjadi lagu penuh.",
            "iconName": "Music",
            "tag": "Tahap 1"
          },
          {
            "id": "landing-prompt-entry",
            "x": 50,
            "y": 50,
            "title": "Kolom ide lagu",
            "description": "Tulis ide dengan bahasa sehari-hari, lalu klik \"Make my song\" untuk berpindah ke workspace, atau buka mode Advanced.",
            "iconName": "Send",
            "tag": "Tahap 1"
          },
          {
            "id": "workspace-sidebar",
            "x": 10,
            "y": 35,
            "title": "Sidebar workspace dan library",
            "description": "Berisi menu Home, Search, Radio, dan Create, serta pustaka pribadi: playlist, My Music, dan Liked Songs.",
            "iconName": "FolderKanban",
            "tag": "Tahap 2"
          },
          {
            "id": "workspace-[#0f0d0e]-generate-panel",
            "x": 30,
            "y": 45,
            "title": "Panel generate",
            "description": "Pilih tab Simple atau Advanced, isi prompt atau lirik, atur toggle Instrumental, lalu klik Generate.",
            "iconName": "Sliders",
            "tag": "Tahap 2"
          },
          {
            "id": "workspace-songs-list",
            "x": 55,
            "y": 45,
            "title": "Daftar lagu",
            "description": "Setiap hasil generate muncul sebagai baris dengan tombol play, judul yang bisa diedit, dan durasi. Gunakan filter atau pencarian untuk menemukan lagu lama.",
            "iconName": "List",
            "tag": "Tahap 2"
          },
          {
            "id": "workspace-song-detail",
            "x": 80,
            "y": 45,
            "title": "Panel detail lagu",
            "description": "Menampilkan waveform, prompt asli, dan lirik hasil yang bisa disalin untuk direvisi pada generate berikutnya.",
            "iconName": "FileText",
            "tag": "Tahap 2"
          },
          {
            "id": "workspace-bottom-player",
            "x": 50,
            "y": 92,
            "title": "Pemutar di bawah layar",
            "description": "Tetap terlihat saat Anda berpindah halaman, lengkap dengan tombol putar, jeda, dan progress bar.",
            "iconName": "Headphones",
            "tag": "Tahap 2"
          }
        ],
        "specialControls": {
          "type": "treblo-studio",
          "title": "Treblo / Sonauto AI Music Interactive 2-Stage Simulator",
          "description": "Coba alur dari halaman awal ke workspace: ketik ide, pindah antara tab Simple dan Advanced, nyalakan Instrumental, lalu putar hasilnya."
        }
      },
      "promptingGuide": {
        "llmName": "Sonauto / Treblo Prompting Guide",
        "summary": "Hasil lagu paling dipengaruhi oleh tiga hal: cerita atau suasana yang jelas, style tags yang konkret, dan lirik yang Anda tulis sendiri bila kata-katanya tidak boleh berubah. Mulailah dengan ide singkat, dengarkan, lalu ubah satu elemen per percobaan agar Anda tahu perubahan mana yang berpengaruh.",
        "bestPractices": [
          "Ceritakan situasi yang spesifik, misalnya \"WiFi mati saat presentasi\", bukan hanya \"lagu lucu\".",
          "Sebutkan genre, tempo, instrumen, dan karakter vokal dalam style tags, misalnya \"country pop, 120 bpm, gitar akustik, vokal pria\".",
          "Tulis lirik sendiri di mode Advanced bila nama merek atau pesan tertentu harus dinyanyikan persis, dan tandai tiap bagian dengan [Verse] atau [Chorus].",
          "Nyalakan Instrumental untuk musik latar, dan jangan menambahkan lirik panjang pada percobaan itu.",
          "Hindari tags yang saling bertentangan, seperti \"balada pelan\" bersama \"170 bpm\" dan \"metal agresif\".",
          "Dengarkan seluruh lagu sebelum dipakai, lalu cek syarat lisensi layanan bila lagu akan dipublikasikan atau dipakai untuk iklan."
        ],
        "tips": [
          {
            "title": "Mulai dari ide cerita",
            "featureName": "Kolom ide di halaman awal",
            "badge": "Mode Simple",
            "promptExample": "Lagu synthwave bertempo cepat tentang mahasiswa yang begadang memperbaiki bug sampai aplikasinya akhirnya berjalan, vokal wanita, suasana optimis.",
            "explanation": "Prompt ini memuat situasi, emosi, genre, tempo, dan vokal, sehingga model punya cukup bahan untuk menulis lirik dan aransemen sendiri.",
            "proTip": "Jika hasil pertama terlalu jauh, ubah satu hal saja, misalnya genre, lalu bandingkan."
          },
          {
            "title": "Lirik sendiri dengan struktur",
            "featureName": "Tab Advanced",
            "badge": "Lirik Kustom",
            "promptExample": "[Verse 1]\nLaptop terbuka, kopi mulai dingin\nBaris kode pertama belum juga jalan\n[Chorus]\nPelan-pelan, pasti sampai\nTiap error jadi pelajaran",
            "explanation": "Penanda bagian membantu lagu punya bentuk yang jelas, dan lirik tertulis membuat kata kunci Anda tidak diganti model.",
            "proTip": "Pisahkan lirik dan style tags: lirik berisi kata yang dinyanyikan, tags berisi gaya musiknya."
          },
          {
            "title": "Style tags yang konkret",
            "featureName": "Isian style tags",
            "badge": "Style Tags",
            "promptExample": "indie folk, 95 bpm, gitar akustik, cello, vokal wanita lembut, hangat, nuansa sore hari",
            "explanation": "Tags yang menyebut instrumen dan tempo memberi arah lebih tegas daripada kata sifat umum seperti \"enak didengar\".",
            "proTip": "Pakai 4 sampai 6 tags yang sejalan. Terlalu banyak tags membuat arah gaya kabur."
          },
          {
            "title": "Musik latar tanpa vokal",
            "featureName": "Toggle Instrumental",
            "badge": "Instrumental",
            "promptExample": "lofi hip hop, 85 bpm, piano elektrik, drum lembut, suasana tenang untuk video tutorial berdurasi 3 menit",
            "explanation": "Dengan Instrumental menyala, deskripsi difokuskan pada suasana dan instrumen, bukan pada cerita atau lirik.",
            "proTip": "Sebut penggunaannya (tutorial, podcast, intro) agar suasananya sesuai fungsi."
          }
        ]
      },
      "quiz": [
        {
          "id": "q19-1",
          "question": "Anda membutuhkan musik latar 2 menit untuk video tutorial dan tidak ingin ada suara penyanyi. Langkah mana yang tepat?",
          "options": [
            "Tulis lirik panjang di mode Advanced lalu minta vokal dibuat sangat pelan di prompt",
            "Pakai mode Simple tanpa prompt supaya hasilnya netral",
            "Nyalakan toggle Instrumental dan deskripsikan genre, tempo, serta suasananya",
            "Generate lagu bervokal lalu hapus suaranya secara manual"
          ],
          "correctAnswer": 2,
          "explanation": "Toggle Instrumental membuat model menghasilkan musik tanpa vokal. Lirik pada percobaan ini hanya akan membingungkan arah hasil."
        },
        {
          "id": "q19-2",
          "question": "Anda ingin nama program \"Maxy Academy\" dinyanyikan persis pada bagian chorus. Cara yang paling dapat diandalkan?",
          "options": [
            "Tulis lirik sendiri di mode Advanced dan letakkan nama itu di bagian [Chorus]",
            "Sebut nama program di prompt Simple dan berharap model memakainya persis di chorus",
            "Isi nama program di style tags",
            "Nyalakan Instrumental lalu tambahkan nama program sebagai judul"
          ],
          "correctAnswer": 0,
          "explanation": "Lirik yang Anda tulis menjadi bahan yang dinyanyikan. Prompt Simple hanya memberi ide, sehingga model bebas menulis lirik sendiri."
        },
        {
          "id": "q19-3",
          "question": "Mana prompt yang paling mungkin menghasilkan lagu sesuai harapan?",
          "options": [
            "Buatkan lagu yang bagus dan enak didengar",
            "Lagu tentang kuliah",
            "Lagu apa saja yang cocok untuk anak muda",
            "Lagu pop punk 160 bpm tentang tugas kuliah menumpuk di akhir semester, gitar distorsi, vokal pria penuh semangat"
          ],
          "correctAnswer": 3,
          "explanation": "Prompt yang baik memuat situasi, genre, tempo, instrumen, dan vokal. Tiga pilihan lain terlalu umum sehingga model menebak."
        },
        {
          "id": "q19-4",
          "question": "Setelah dua kali generate, hasilnya terdengar kurang pas. Strategi revisi mana yang paling efisien?",
          "options": [
            "Ganti seluruh prompt dengan topik baru setiap kali hasilnya terasa kurang pas, tanpa catatan",
            "Ubah satu elemen, misalnya genre atau tempo, lalu bandingkan dengan versi sebelumnya",
            "Tambahkan sebanyak mungkin tags baru sekaligus",
            "Hapus semua lirik dan mulai dari nol tanpa catatan"
          ],
          "correctAnswer": 1,
          "explanation": "Mengubah satu elemen membuat Anda tahu penyebab perbedaan hasil. Mengganti semuanya sekaligus menghilangkan petunjuk itu."
        },
        {
          "id": "q19-5",
          "question": "Apa fungsi penanda seperti [Verse] dan [Chorus] pada lirik di tab Advanced?",
          "options": [
            "Menandai bagian lagu agar lirik punya struktur yang jelas",
            "Menentukan bahasa nyanyian",
            "Mengatur volume tiap bagian lagu",
            "Memisahkan lagu menjadi beberapa file terpisah saat diunduh per bagian"
          ],
          "correctAnswer": 0,
          "explanation": "Penanda bagian umum dipakai untuk memberi bentuk pada lirik. Bahasa dan volume tidak diatur dengan penanda tersebut."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Lagu dengan lirik tetap",
          "question": "Tim pelatihan ingin jingle yang menyanyikan nama program \"Fullstack Web\" persis seperti tertulis. Cara mana yang paling dapat diandalkan?",
          "options": [
            "Menulis ide singkat di mode Simple dan berharap nama program ikut dinyanyikan persis sama",
            "Mengulang nama program berkali-kali di dalam isian style tags",
            "Menulis lirik sendiri di mode Advanced, lalu mengisi style tags untuk gaya musiknya",
            "Menyalakan Instrumental agar nama program tidak salah dinyanyikan"
          ],
          "correctAnswer": 2,
          "explanation": "Di mode Advanced kata-kata dalam lirik tertulis dipakai apa adanya. Mode Simple membiarkan model menulis liriknya sendiri, dan style tags hanya mengatur gaya musik, bukan isi nyanyian."
        },
        "replica": {
          "title": "Cek Pemahaman: Panel detail lagu",
          "question": "Setelah lagu jadi, Anda ingin menyalin lirik hasil dan melihat prompt aslinya untuk bahan revisi. Bagian simulator mana yang menampilkannya?",
          "options": [
            "Panel detail lagu",
            "Pemutar di bawah layar",
            "Sidebar workspace dan library",
            "Kolom ide lagu di halaman awal"
          ],
          "correctAnswer": 0,
          "explanation": "Panel detail menampilkan waveform, prompt asli, dan lirik hasil yang bisa disalin. Pemutar bawah hanya mengatur pemutaran, dan sidebar berisi playlist serta pustaka pribadi."
        },
        "prompting": {
          "title": "Cek Pemahaman: Style tags yang konkret",
          "question": "Anda ingin lagu bernuansa sore yang hangat. Isian style tags mana yang paling sesuai dengan praktik terbaik?",
          "options": [
            "enak didengar, bagus, keren, populer, modern, menarik",
            "balada pelan, 170 bpm, metal agresif, lembut, EDM, akustik, vokal pria serak",
            "lagu sore, lagu santai, lagu yang enak untuk dinikmati sendiri",
            "indie folk, 95 bpm, gitar akustik, cello, vokal wanita lembut, hangat"
          ],
          "correctAnswer": 3,
          "explanation": "Genre, tempo, instrumen, dan karakter vokal yang sejalan memberi arah tegas. Kata sifat umum terlalu samar, dan tags yang saling bertentangan membuat arah gaya kabur."
        }
      }
    }
  },
  {
    "id": 20,
    "slug": "fathom",
    "title": "Fathom (AI Meeting Notetaker)",
    "subtitle": "Transkripsi Otomatis, Ringkasan Cerdas, dan Ekstraksi Action Items Rapat",
    "icon": "Video",
    "badge": "AI Notetaker & Assistant",
    "estimatedMinutes": 20,
    "content": {
      "overview": {
        "tagline": "Rekam, transkrip, dan ringkas rapat online otomatis, lalu tanyakan isinya kapan saja",
        "description": "Fathom adalah AI notetaker untuk rapat video di Zoom, Google Meet, dan Microsoft Teams. Setelah rapat selesai, Fathom menyiapkan rekaman, transkrip, ringkasan, dan daftar tugas. Lewat Ask Fathom, Anda bisa bertanya tentang satu rapat atau beberapa rapat sekaligus, misalnya \"apa keputusan yang disepakati?\". Ketersediaan sebagian fitur bergantung pada paket, jadi cek halaman paket Fathom sebelum mengandalkannya.",
        "developer": "Fathom",
        "releaseYear": "2020 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Catatan rapat tanpa mengetik",
            "description": "Transkrip dan ringkasan tersedia setelah rapat, sehingga Anda bisa fokus berdiskusi.",
            "icon": "FileText"
          },
          {
            "title": "Tanya jawab atas isi rapat",
            "description": "Ask Fathom menjawab pertanyaan tentang satu rapat, atau beberapa rapat sekaligus, berdasarkan rekaman Anda.",
            "icon": "Sparkles"
          },
          {
            "title": "Action items dan draf follow-up",
            "description": "Tugas yang disebut dalam rapat dikumpulkan sebagai daftar, lalu bisa disalin sebagai draf email tindak lanjut.",
            "icon": "CheckSquare"
          },
          {
            "title": "Rujukan ke momen rekaman",
            "description": "Setiap tugas dan kutipan dapat ditelusuri ke bagian rekaman, sehingga mudah dicek ulang.",
            "icon": "Video"
          }
        ],
        "bestFor": [
          "Tim yang sering rapat sinkronisasi mingguan dan butuh catatan keputusan yang seragam",
          "Manajer yang ingin rekap tugas dan penanggung jawab tanpa menyalin dari ingatan",
          "Peserta rapat yang ingin mencari kembali kalimat tertentu lewat transkrip, bukan menonton ulang seluruh rekaman"
        ],
        "uniqueCapabilities": [
          "Dua tingkat Ask Fathom: pada satu rapat, dan pada kumpulan rapat di halaman My Calls",
          "Pilihan gaya ringkasan dan bahasa keluaran untuk menyesuaikan pembaca",
          "Tab Action Items dengan daftar centang dan tombol salin email tindak lanjut"
        ]
      },
      "interactiveReplica": {
        "llmName": "Fathom Studio",
        "badgeText": "AI Meeting Notetaker",
        "themeColor": "cyan",
        "initialPrompt": "Apa saja keputusan dan tugas dari rapat sinkronisasi minggu ini?",
        "simulatedResponse": "Dari rapat minggu ini ada dua keputusan: jadwal uji coba dimajukan ke Kamis, dan materi pelatihan dibagi per divisi. Tiga tugas tercatat, masing-masing dengan penanggung jawab.",
        "hotspots": [
          {
            "id": "fathom-guide-1",
            "x": 0,
            "y": 0,
            "title": "My Calls, Team Calls, dan Playlists",
            "description": "My Calls berisi rapat Anda, Team Calls berisi rapat yang dibagikan ke tim, dan Playlists mengumpulkan klip pilihan.",
            "tag": "Navigasi"
          },
          {
            "id": "fathom-guide-2",
            "x": 0,
            "y": 0,
            "title": "Ask Fathom",
            "description": "Ajukan pertanyaan spesifik, misalnya \"apa janji yang saya ucapkan minggu ini?\" atau \"siapa menyiapkan formulir pendaftaran?\".",
            "tag": "Asisten AI"
          },
          {
            "id": "fathom-guide-3",
            "x": 0,
            "y": 0,
            "title": "Detail rapat: Summary dan Transcript",
            "description": "Summary menampilkan tujuan dan poin utama. Transcript memuat percakapan lengkap yang bisa dicari berdasarkan kata.",
            "tag": "Rincian Rapat"
          },
          {
            "id": "fathom-guide-4",
            "x": 0,
            "y": 0,
            "title": "Gaya ringkasan dan bahasa",
            "description": "Ubah format ringkasan dan bahasa keluaran sesuai pembaca, misalnya ringkas untuk atasan atau lengkap untuk tim.",
            "tag": "Pengaturan"
          },
          {
            "id": "fathom-guide-5",
            "x": 0,
            "y": 0,
            "title": "Action Items",
            "description": "Daftar tugas hasil rapat dengan penanggung jawab dan rujukan waktu rekaman. Centang yang sudah selesai atau salin sebagai email tindak lanjut.",
            "tag": "Tindak Lanjut"
          }
        ],
        "specialControls": {
          "type": "fathom-studio",
          "title": "Fathom Interactive Studio",
          "description": "Jelajahi dua tahap: daftar rapat di My Calls dengan Ask Fathom, lalu halaman detail rapat berisi ringkasan, transkrip, dan Action Items."
        }
      },
      "promptingGuide": {
        "llmName": "Fathom Prompting Guide",
        "summary": "Kualitas jawaban Ask Fathom bergantung pada seberapa spesifik pertanyaannya dan seberapa jelas rapat itu berlangsung. Pakai ringkasan untuk gambaran cepat, Ask Fathom untuk pertanyaan tertentu, dan transkrip untuk memeriksa kata-kata persisnya sebelum Anda mengutip atau mengirim tugas ke orang lain.",
        "bestPractices": [
          "Sebutkan hal yang ingin diketahui: keputusan, tugas, hambatan, atau angka, bukan \"ceritakan rapat ini\".",
          "Tentukan cakupan: satu rapat dari tab detailnya, atau beberapa rapat dari panel Ask Fathom di My Calls.",
          "Cek kutipan, angka, dan nama di transkrip sebelum dipakai di dokumen resmi.",
          "Tinjau draf email tindak lanjut dan penanggung jawab tugas sebelum dikirim.",
          "Beri tahu peserta bahwa rapat direkam, dan pertimbangkan siapa yang boleh melihat rapat sensitif.",
          "Sebut bahasa dan format yang Anda butuhkan, misalnya \"ringkas dalam tiga poin, bahasa Indonesia\"."
        ],
        "tips": [
          {
            "title": "Pertanyaan pada satu rapat",
            "featureName": "Ask Fathom di halaman detail rapat",
            "badge": "Satu Rapat",
            "promptExample": "Sebutkan tiga keputusan yang disepakati di rapat ini, siapa yang menyetujui masing-masing, dan apa tenggat yang disebut.",
            "explanation": "Pertanyaan yang meminta keputusan, orang, dan tenggat memaksa jawaban berisi fakta yang bisa dicek, bukan rangkuman umum.",
            "proTip": "Jika jawabannya tampak ganjil, cari kata kuncinya di Transcript."
          },
          {
            "title": "Pertanyaan lintas rapat",
            "featureName": "Ask Fathom di My Calls",
            "badge": "Lintas Rapat",
            "promptExample": "Dari rapat tim produk dalam dua minggu terakhir, apa saja komitmen yang saya ucapkan dan belum ada tindak lanjutnya?",
            "explanation": "Pertanyaan ini menentukan orang, rentang waktu, dan jenis informasi, sehingga hasilnya berupa daftar yang bisa langsung dikerjakan.",
            "proTip": "Pilih cakupan rapat yang sesuai sebelum bertanya, supaya rapat yang tidak relevan tidak ikut terhitung."
          },
          {
            "title": "Ringkasan untuk pembaca berbeda",
            "featureName": "Pengaturan gaya ringkasan dan bahasa",
            "badge": "Ringkasan",
            "promptExample": "Ringkas rapat ini untuk direktur dalam lima poin: keputusan, risiko, tugas, tenggat, dan hal yang perlu disetujui.",
            "explanation": "Menyebut pembaca dan jumlah poin membuat hasil lebih pendek dan relevan daripada ringkasan standar.",
            "proTip": "Untuk rapat panjang, minta ringkasan per topik agar mudah dipindai."
          },
          {
            "title": "Tugas dan email tindak lanjut",
            "featureName": "Tab Action Items",
            "badge": "Tindak Lanjut",
            "promptExample": "Dari daftar tugas ini, susun email tindak lanjut singkat yang menyebut tiap penanggung jawab dan tenggatnya. Nada profesional, maksimal 120 kata.",
            "explanation": "Permintaan yang menyebut isi, nada, dan panjang memberi draf yang siap dirapikan, bukan teks yang harus ditulis ulang.",
            "proTip": "Klik rujukan waktu pada tiap tugas untuk memastikan konteks aslinya sebelum menugaskan orang."
          }
        ]
      },
      "quiz": [
        {
          "id": "q20-1",
          "question": "Anda tidak hadir di rapat kemarin dan ingin tahu keputusannya. Langkah paling cepat?",
          "options": [
            "Buka detail rapat, baca Summary, lalu tanyakan hal spesifik lewat Ask Fathom",
            "Minta seluruh rekaman diputar ulang dengan kecepatan normal sampai keputusannya muncul",
            "Tanyakan ke Ask Fathom \"ceritakan semuanya\"",
            "Tunggu notulen manual dari peserta lain"
          ],
          "correctAnswer": 0,
          "explanation": "Summary memberi gambaran cepat dan Ask Fathom menjawab detail. Menonton ulang atau pertanyaan terlalu luas lebih lambat dan kurang terarah."
        },
        {
          "id": "q20-2",
          "question": "Anda perlu daftar janji yang Anda ucapkan di banyak rapat minggu ini. Di mana bertanya?",
          "options": [
            "Panel Ask Fathom di My Calls, dengan cakupan rapat yang sesuai",
            "Tab Transcript pada satu rapat saja",
            "Tab Action Items pada rapat pertama dan rapat kedua saja, tanpa rapat lainnya",
            "Playlists, dengan mengumpulkan klip dari semua rapat"
          ],
          "correctAnswer": 0,
          "explanation": "Pertanyaan lintas rapat diajukan dari panel di My Calls. Tab detail rapat hanya mencakup satu rapat."
        },
        {
          "id": "q20-3",
          "question": "Mana pertanyaan Ask Fathom yang lebih baik?",
          "options": [
            "Apa isi rapat ini?",
            "Apa tiga hambatan utama proyek dalam rapat ini, dan siapa yang menyebutnya?",
            "Bagaimana pendapat Anda tentang rapat ini dan apakah pembicaranya terdengar yakin?",
            "Rapat ini bagus atau tidak?"
          ],
          "correctAnswer": 1,
          "explanation": "Pertanyaan yang benar jelas jenis informasi dan orangnya. Tiga lainnya terlalu umum atau meminta opini."
        },
        {
          "id": "q20-4",
          "question": "Ringkasan menyebut \"anggaran disetujui Rp50 juta\". Sebelum menulis angka itu di laporan resmi, apa yang sebaiknya dilakukan?",
          "options": [
            "Menyalinnya setelah membaca ulang Summary sekali lagi",
            "Menanyakan ulang ke Ask Fathom dengan kalimat yang sama",
            "Mencari bagian itu di Transcript untuk memastikan angka dan konteksnya",
            "Meminta rekan memeriksa ringkasan yang sama di akun mereka masing-masing"
          ],
          "correctAnswer": 2,
          "explanation": "Ringkasan bisa meleset pada angka atau nama. Transkrip memberi bukti kata-kata aslinya."
        },
        {
          "id": "q20-5",
          "question": "Anda akan merekam rapat dengan klien eksternal. Hal mana yang paling tepat dilakukan?",
          "options": [
            "Tidak perlu memberi tahu selama rekaman hanya dipakai internal",
            "Menonaktifkan transkrip agar tidak perlu izin",
            "Merekam dulu, lalu menanyakan izin saat mengirim ringkasan",
            "Memberi tahu peserta bahwa rapat direkam dan dicatat oleh AI"
          ],
          "correctAnswer": 3,
          "explanation": "Transparansi tentang rekaman adalah praktik yang wajar dan sering diwajibkan. Mengecilkan fitur tidak menggantikan pemberitahuan."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Pertanyaan lintas rapat",
          "question": "Seorang manajer ingin tahu semua komitmen yang ia ucapkan di beberapa rapat minggu ini. Cara mana yang paling tepat?",
          "options": [
            "Membuka tab Summary tiap rapat lalu menyalin poinnya satu per satu ke dokumen",
            "Memakai Ask Fathom dari halaman My Calls dengan cakupan beberapa rapat",
            "Memakai Ask Fathom dari halaman detail satu rapat saja",
            "Membuka tab Action Items pada rapat yang paling terakhir"
          ],
          "correctAnswer": 1,
          "explanation": "Ask Fathom di My Calls menjawab dari kumpulan rapat. Ask Fathom di halaman detail hanya mencakup satu rapat, sehingga komitmen di rapat lain tidak ikut terhitung."
        },
        "replica": {
          "title": "Cek Pemahaman: Rujukan waktu pada Action Items",
          "question": "Anda ingin memeriksa konteks asli sebuah tugas di daftar sebelum menugaskannya ke rekan. Apa yang dipakai?",
          "options": [
            "Pengaturan gaya ringkasan pada menu profil",
            "Menu Team Calls",
            "Koleksi klip pilihan di Playlists tim Anda",
            "Rujukan waktu rekaman pada tugas itu"
          ],
          "correctAnswer": 3,
          "explanation": "Tiap tugas di tab Action Items punya rujukan ke momen rekaman, jadi Anda bisa melihat kalimat aslinya. Gaya ringkasan hanya mengubah format rangkuman, bukan menunjukkan sumber tugas."
        },
        "prompting": {
          "title": "Cek Pemahaman: Pertanyaan pada satu rapat",
          "question": "Anda membuka halaman detail satu rapat dan ingin jawaban yang bisa langsung dicek. Pertanyaan mana yang paling tepat?",
          "options": [
            "Sebutkan tiga keputusan di rapat ini, siapa yang menyetujui, dan tenggat yang disebut",
            "Ceritakan isi rapat ini secara lengkap dari awal sampai akhir beserta semua percakapan sampingan",
            "Apa saja yang dibahas di rapat ini dan bagaimana suasananya",
            "Tolong rangkum semua hal penting dari rapat ini untuk saya"
          ],
          "correctAnswer": 0,
          "explanation": "Pertanyaan yang meminta keputusan, orang, dan tenggat menghasilkan fakta yang bisa dicocokkan dengan transkrip. Permintaan umum seperti \"ceritakan\" hanya menghasilkan rangkuman luas."
        }
      }
    }
  },
  {
    "id": 21,
    "slug": "gemini-gems",
    "title": "Gemini Custom Gems",
    "subtitle": "Asisten AI Kustom dengan System Instructions Tetap dan Alur Kerja Terstruktur",
    "icon": "Gem",
    "badge": "AI Assistant & Gems Manager",
    "estimatedMinutes": 20,
    "content": {
      "overview": {
        "tagline": "Simpan peran, aturan, dan format jawaban sekali, lalu pakai ulang di setiap percakapan",
        "description": "Gems adalah fitur Gemini untuk membuat versi Gemini sendiri yang selalu mengikuti instruksi tertentu, misalnya sebagai asisten penyaring CV, pelatih presentasi, atau penyusun notulen. Anda mengisi nama dan instruksi, bisa menambahkan file sebagai referensi, mencobanya di panel pratinjau, lalu memakainya kapan saja tanpa mengetik ulang latar belakang tugas. Ketersediaan fitur dan batas file bergantung pada akun dan paket, jadi cek halaman bantuan Google bila perlu.",
        "developer": "Google",
        "releaseYear": "2024 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Instruksi tersimpan",
            "description": "Peran, aturan, dan format jawaban ditulis sekali di Gem dan dipakai di setiap percakapan baru dengan Gem itu.",
            "icon": "Sparkles"
          },
          {
            "title": "File referensi",
            "description": "Anda bisa menambahkan file, misalnya pedoman internal, agar jawaban mengacu pada dokumen tersebut.",
            "icon": "Gem"
          },
          {
            "title": "Pratinjau sebelum disimpan",
            "description": "Coba Gem di panel pratinjau saat masih menyusun instruksi, lalu perbaiki sebelum dipakai tim.",
            "icon": "Eye"
          },
          {
            "title": "Bantuan menulis instruksi",
            "description": "Gemini dapat menulis ulang draf instruksi Anda menjadi lebih lengkap, dan hasilnya tetap perlu Anda periksa.",
            "icon": "LayoutGrid"
          }
        ],
        "bestFor": [
          "Tugas rutin dengan format tetap, seperti merangkum CV, menyusun notulen, atau memeriksa draf modul",
          "Tim yang ingin semua anggota memakai aturan dan gaya jawaban yang sama",
          "Pelajar yang ingin pendamping belajar khusus satu mata kuliah dengan gaya penjelasan tertentu"
        ],
        "uniqueCapabilities": [
          "Kombinasi nama, deskripsi, instruksi, dan file referensi dalam satu Gem",
          "Gem bawaan Google untuk kebutuhan umum, dan Gem buatan sendiri untuk aturan yang khusus",
          "Panel pratinjau yang memungkinkan uji instruksi sebelum Gem disimpan"
        ]
      },
      "interactiveReplica": {
        "llmName": "Gemini Gems Studio",
        "badgeText": "Custom Gems",
        "themeColor": "blue",
        "initialPrompt": "Buat Gem asisten screening CV untuk tim rekrutmen",
        "simulatedResponse": "Gem \"Asisten Screening CV\" siap diuji. Instruksi memuat peran, langkah kerja, format tabel, dan batasan. Coba di pratinjau sebelum disimpan.",
        "hotspots": [
          {
            "id": "gems-guide-1",
            "x": 0,
            "y": 0,
            "title": "Percakapan baru dan pencarian",
            "description": "Mulai chat baru atau cari riwayat percakapan dari sidebar.",
            "tag": "Navigasi"
          },
          {
            "id": "gems-guide-2",
            "x": 0,
            "y": 0,
            "title": "Gems Manager",
            "description": "Daftar Gem bawaan Google dan Gem milik Anda, dengan aksi edit, bagikan, dan hapus.",
            "tag": "Pengelola Gem"
          },
          {
            "id": "gems-guide-3",
            "x": 0,
            "y": 0,
            "title": "Editor Gem",
            "description": "Isi nama, deskripsi, dan instruksi, lalu tambahkan file referensi bila perlu.",
            "tag": "Pembuatan"
          },
          {
            "id": "gems-guide-4",
            "x": 0,
            "y": 0,
            "title": "Pratinjau Gem",
            "description": "Kirim pesan uji ke Gem yang sedang disusun untuk melihat apakah instruksinya dijalankan dengan benar.",
            "tag": "Uji Coba"
          },
          {
            "id": "gems-guide-5",
            "x": 0,
            "y": 0,
            "title": "Apps dan Disimpan",
            "description": "Hubungkan layanan Google yang Anda izinkan, dan lihat percakapan yang disimpan.",
            "tag": "Integrasi"
          },
          {
            "id": "gems-guide-6",
            "x": 0,
            "y": 0,
            "title": "Pilihan model",
            "description": "Beralih antara mode yang lebih mendalam dan mode yang lebih cepat sesuai kebutuhan tugas.",
            "tag": "Model"
          }
        ],
        "specialControls": {
          "type": "gemini-gems-studio",
          "title": "Gemini Custom Gems Interactive Studio",
          "description": "Jelajahi dua tahap: beranda chat dengan Gems Manager, lalu form pembuatan Gem dengan pratinjau dan chat Gem."
        }
      },
      "promptingGuide": {
        "llmName": "Gemini Gems Instruction Guide",
        "summary": "Instruksi Gem yang baik menyebut peran, tugas, format keluaran, dan batasan secara spesifik. Setelah Gem jadi, pesan di chat cukup berisi data yang diolah. Selalu uji di pratinjau dengan contoh nyata dan perbaiki instruksi bila hasilnya menyimpang.",
        "bestPractices": [
          "Mulai dengan peran dan tujuan: \"Kamu adalah asisten screening CV untuk tim rekrutmen perusahaan jasa\".",
          "Tulis langkah kerja berurutan dan format keluaran, misalnya tabel dengan kolom tertentu.",
          "Tambahkan batasan, seperti \"jika data tidak ada di CV, tulis tidak disebutkan, jangan menebak\".",
          "Beri satu contoh keluaran yang diinginkan agar format konsisten.",
          "Buat satu Gem untuk satu tugas yang diulang. Untuk pertanyaan sekali pakai, chat biasa sudah cukup.",
          "Jangan memasukkan data pribadi atau rahasia ke instruksi atau file referensi, terutama jika Gem akan dibagikan."
        ],
        "tips": [
          {
            "title": "Instruksi dengan peran, langkah, dan batasan",
            "featureName": "Field Instruksi pada editor Gem",
            "badge": "Instruksi",
            "promptExample": "Kamu adalah asisten screening CV untuk tim rekrutmen. Setiap kali menerima CV dan deskripsi pekerjaan: (1) ringkas pengalaman relevan, (2) beri skor kecocokan 0-100 dengan alasan satu kalimat, (3) tulis tiga pertanyaan wawancara. Jika informasi tidak ada di CV, tulis \"tidak disebutkan\". Jangan menilai berdasarkan usia, jenis kelamin, atau agama.",
            "explanation": "Instruksi ini punya peran, langkah, format, dan batasan, sehingga hasilnya konsisten antar pelamar.",
            "proTip": "Setiap kali hasil menyimpang, tambahkan satu aturan yang mencegahnya, bukan menulis ulang semuanya."
          },
          {
            "title": "Format keluaran dengan contoh",
            "featureName": "Field Instruksi dan pratinjau",
            "badge": "Format",
            "promptExample": "Format jawaban selalu: Nama kandidat | Skor | Kekuatan utama | Hal yang perlu dikonfirmasi. Contoh: Sari | 78 | 3 tahun di customer service | Belum menyebut tools CRM.",
            "explanation": "Contoh membuat model meniru bentuk yang Anda inginkan, lebih andal daripada deskripsi format yang abstrak.",
            "proTip": "Uji dengan dua atau tiga data berbeda untuk memastikan formatnya stabil."
          },
          {
            "title": "Berbicara dengan Gem yang sudah jadi",
            "featureName": "Chat Gem",
            "badge": "Chat",
            "promptExample": "Berikut CV pelamar dan deskripsi pekerjaan staf administrasi. Lakukan screening sesuai aturanmu.\n\n[tempel CV]\n\n[tempel deskripsi pekerjaan]",
            "explanation": "Aturan sudah ada di Gem, jadi pesan cukup berisi data dan permintaan.",
            "proTip": "Jika perlu pengecualian, sebutkan di pesan itu, bukan mengubah instruksi permanen."
          },
          {
            "title": "Merapikan instruksi dengan bantuan Gemini",
            "featureName": "Tombol bantuan penulisan instruksi",
            "badge": "Perbaikan",
            "promptExample": "Draf awal: \"Bantu HR menyaring CV.\" Minta Gemini menulis ulang, lalu periksa apakah peran, langkah, format, dan batasan sudah ada.",
            "explanation": "Fitur tulis ulang berguna untuk draf kasar, tetapi hasilnya bisa menambahkan asumsi yang tidak Anda inginkan.",
            "proTip": "Baca hasil rewrite baris demi baris dan hapus aturan yang tidak sesuai."
          }
        ]
      },
      "quiz": [
        {
          "id": "q21-1",
          "question": "Seorang HR menyaring CV setiap minggu dengan format dan kriteria yang sama. Pendekatan mana yang paling tepat?",
          "options": [
            "Gunakan chat biasa dan ketik ulang semua aturan serta format tiap kali sebelum mengirim CV",
            "Buat Gem tanpa instruksi dan tulis aturan di tiap pesan",
            "Buat Gem berisi peran, kriteria, dan format keluaran, lalu pakai ulang tiap minggu",
            "Simpan hasil screening minggu lalu, lalu minta AI meniru polanya di chat baru"
          ],
          "correctAnswer": 2,
          "explanation": "Tugas berulang dengan aturan tetap cocok dibuat Gem. Mengetik ulang aturan atau meminta AI meniru hasil lama memboroskan waktu dan hasilnya tidak konsisten."
        },
        {
          "id": "q21-2",
          "question": "Instruksi Gem mana yang paling baik?",
          "options": [
            "Kamu adalah penyusun notulen. Dari transkrip, tulis keputusan, tugas beserta penanggung jawab, dan tenggat dalam tabel. Jika tidak ada, tulis \"tidak disebutkan\".",
            "Kamu adalah asisten rapat. Bantu saya merapikan hasil rapat dengan baik dan lengkap setiap kali dipakai.",
            "Jadilah asisten yang pintar dan ramah, selalu sopan, dan jawab dengan bahasa yang mudah dipahami semua orang.",
            "Buat notulen yang bagus dan panjang, mencakup semua yang dibicarakan di rapat, dengan gaya penulisan yang profesional serta kalimat yang rapi dan enak dibaca."
          ],
          "correctAnswer": 0,
          "explanation": "Instruksi yang benar punya peran, tugas, format, dan batasan. Pengecoh terdengar wajar tetapi tidak menetapkan format atau batasan, sehingga hasil tidak konsisten."
        },
        {
          "id": "q21-3",
          "question": "Setelah menyimpan Gem, Anda sadar jawabannya sering menebak data yang tidak ada. Perbaikan terbaik?",
          "options": [
            "Tambahkan permintaan di tiap pesan agar Gem menjawab dengan lebih teliti",
            "Ganti nama Gem menjadi nama yang menekankan ketelitian, misalnya \"Gem Akurat\"",
            "Tambahkan lebih banyak file referensi tanpa mengubah instruksi apa pun",
            "Tambahkan batasan di instruksi: jika data tidak ada, tulis \"tidak disebutkan\""
          ],
          "correctAnswer": 3,
          "explanation": "Batasan eksplisit mengurangi tebakan. Permintaan di chat tidak tersimpan, nama Gem tidak memengaruhi perilaku, dan file tambahan tidak melarang Gem menebak."
        },
        {
          "id": "q21-4",
          "question": "Anda ingin Gem menjawab berdasarkan pedoman cuti perusahaan. Apa yang sebaiknya dilakukan?",
          "options": [
            "Salin seluruh pedoman ke setiap pesan chat tanpa menambahkan file apa pun di Gem",
            "Tambahkan dokumen pedoman sebagai file referensi dan minta Gem mengacu padanya",
            "Tulis nama perusahaan di instruksi agar Gem mengenali dan menerapkan aturan cuti perusahaan itu",
            "Tulis di instruksi agar Gem menjawab sesuai aturan cuti umum di Indonesia"
          ],
          "correctAnswer": 1,
          "explanation": "File referensi memberi sumber yang konsisten. Nama perusahaan atau aturan umum tidak memuat ketentuan internal Anda."
        },
        {
          "id": "q21-5",
          "question": "Apa fungsi panel pratinjau saat membuat Gem?",
          "options": [
            "Mengubah model yang dipakai Gem selama proses pembuatan",
            "Menguji Gem dengan pesan contoh sebelum disimpan dan dibagikan",
            "Menambahkan file referensi baru ke Gem dari hasil uji coba",
            "Menentukan siapa yang boleh melihat Gem"
          ],
          "correctAnswer": 1,
          "explanation": "Pratinjau dipakai untuk uji coba. Berbagi dan penghapusan diatur di tempat lain."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Tugas yang cocok untuk Gem",
          "question": "Tugas mana yang paling cocok dibuatkan Gem sendiri?",
          "options": [
            "Menanyakan arti satu istilah teknis yang baru Anda dengar dalam percakapan dengan rekan kerja",
            "Mencari satu ide nama untuk acara kantor bulan ini",
            "Menerjemahkan satu paragraf email untuk sekali pakai",
            "Menyaring CV pelamar tiap minggu dengan aturan dan format tabel yang selalu sama"
          ],
          "correctAnswer": 3,
          "explanation": "Gem berguna untuk tugas berulang yang butuh aturan dan format tetap. Pertanyaan sekali pakai cukup lewat chat biasa tanpa menyusun instruksi."
        },
        "replica": {
          "title": "Cek Pemahaman: Pratinjau Gem",
          "question": "Anda baru menulis instruksi Gem dan belum yakin aturannya dijalankan benar. Bagian simulator mana yang dipakai untuk mengujinya sebelum disimpan?",
          "options": [
            "Gems Manager",
            "Pratinjau Gem",
            "Apps dan Disimpan",
            "Pilihan model"
          ],
          "correctAnswer": 1,
          "explanation": "Pratinjau menerima pesan uji untuk Gem yang sedang disusun, sehingga penyimpangan terlihat sebelum Gem dipakai tim. Gems Manager hanya mengelola daftar Gem yang sudah ada."
        },
        "prompting": {
          "title": "Cek Pemahaman: Chat dengan Gem yang sudah jadi",
          "question": "Gem screening CV sudah disimpan dengan aturan lengkap. Pesan mana yang paling tepat saat memakainya?",
          "options": [
            "Menempel ulang seluruh aturan screening di tiap pesan sebelum datanya",
            "Mengirim pesan \"mulai\" tanpa data dan berharap Gem meminta sendiri",
            "Berikut CV dan deskripsi pekerjaan staf administrasi, tolong diproses sesuai aturanmu, lalu data ditempel",
            "Mengubah instruksi permanen di editor setiap kali ada pelamar baru"
          ],
          "correctAnswer": 2,
          "explanation": "Aturan sudah tersimpan di Gem, jadi pesan cukup berisi data dan permintaan. Mengulang aturan atau mengubah instruksi permanen menghilangkan manfaat menyimpan Gem."
        }
      }
    }
  },
  {
    "id": 22,
    "slug": "mistral-vibe",
    "title": "Mistral Vibe – Agent",
    "subtitle": "AI Agent untuk Long-Horizon Tasks, Integrasi Tools, dan Otomasi Multi-Langkah",
    "icon": "Bot",
    "badge": "AI Agent & Long-Horizon Tasks",
    "estimatedMinutes": 20,
    "content": {
      "overview": {
        "tagline": "Agen kerja dari Mistral AI untuk tugas multi-langkah lintas aplikasi",
        "description": "Mistral Vibe adalah nama baru Le Chat. Produk ini punya mode Work untuk tugas multi-langkah yang melibatkan banyak aplikasi, dan mode Code untuk pekerjaan pemrograman. Di mode Work, Vibe menyusun rencana dan meminta persetujuan Anda sebelum mulai bekerja, lalu menjalankan langkahnya lewat konektor seperti Google Workspace, Outlook, SharePoint, Slack, dan GitHub.",
        "developer": "Mistral AI",
        "releaseYear": "2024 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Rencana dulu, eksekusi kemudian",
            "description": "Work memetakan langkah tugas dan menunggu persetujuan Anda sebelum bertindak, sehingga arahnya bisa dikoreksi lebih awal.",
            "icon": "Sparkles"
          },
          {
            "title": "Konektor ke aplikasi kerja",
            "description": "Vibe membaca dan memakai data dari Google Workspace, Outlook, SharePoint, Slack, dan GitHub tanpa salin-tempel manual.",
            "icon": "Layers"
          },
          {
            "title": "Mode Work dan Code",
            "description": "Work menangani tugas lintas aplikasi seperti riset dan laporan. Code menangani pekerjaan di basis kode.",
            "icon": "Sliders"
          },
          {
            "title": "Tugas terjadwal (pratinjau)",
            "description": "Prompt dapat dijalankan pada waktu tertentu atau berulang. Fitur ini hanya ada di mode Work dan masih berstatus pratinjau publik.",
            "icon": "Clock"
          }
        ],
        "bestFor": [
          "Pekerja kantoran yang menyusun laporan dari data yang tersebar di email, dokumen, dan chat tim",
          "Pengembang yang ingin agen membantu pekerjaan kode dan repositori GitHub",
          "Pengelola proyek yang butuh ringkasan rutin, misalnya rekap mingguan, tanpa memicunya manual"
        ],
        "uniqueCapabilities": [
          "Rencana kerja yang bisa disetujui atau diubah sebelum agen menjalankan langkah",
          "Tugas terjadwal berbasis waktu yang berjalan di mode Work dan dapat memakai konektor serta pencarian web",
          "Konektor kustom selain integrasi bawaan, sehingga sumber data internal bisa ikut dipakai"
        ]
      },
      "interactiveReplica": {
        "llmName": "Mistral Vibe Studio",
        "badgeText": "Mistral AI Agent",
        "themeColor": "orange",
        "initialPrompt": "Susun kerangka QBR kuartal ini untuk tim pelatihan: ringkasan KPI, kendala utama, dan tiga prioritas kuartal depan.",
        "simulatedResponse": "Rencana kerja: (1) kumpulkan data KPI dari dokumen terhubung, (2) rangkum kendala dari thread Slack tim, (3) susun kerangka QBR dalam tabel. Setujui rencana ini untuk mulai.",
        "hotspots": [
          {
            "id": "mistral-guide-1",
            "x": 0,
            "y": 0,
            "title": "Pilihan mode: Work dan Code",
            "description": "Work untuk tugas lintas aplikasi, Code untuk pekerjaan di basis kode.",
            "tag": "Mode kerja"
          },
          {
            "id": "mistral-guide-2",
            "x": 0,
            "y": 0,
            "title": "Sidebar: chat baru, Context, Scheduled",
            "description": "Mulai percakapan baru, buka konteks yang tersimpan, dan lihat tugas terjadwal.",
            "tag": "Navigasi"
          },
          {
            "id": "mistral-guide-3",
            "x": 0,
            "y": 0,
            "title": "Panel pratinjau dan proyek",
            "description": "Hasil kerja agen tampil di sini. Proyek mengelompokkan percakapan dan berkas yang saling terkait.",
            "tag": "Hasil kerja"
          },
          {
            "id": "mistral-guide-4",
            "x": 0,
            "y": 0,
            "title": "Rencana dan eksekusi tugas",
            "description": "Vibe menyusun langkah, menunggu persetujuan, lalu menjalankannya satu per satu.",
            "tag": "Agen"
          },
          {
            "id": "mistral-guide-5",
            "x": 0,
            "y": 0,
            "title": "Saran tugas",
            "description": "Daftar contoh tugas untuk dicoba sebagai titik awal.",
            "tag": "Inspirasi"
          }
        ],
        "specialControls": {
          "type": "mistral-vibe-studio",
          "title": "Mistral Vibe Interactive Agent Studio",
          "description": "Simulasi 3 Tahap Utama: Landing Page Produk, Onboarding Modal Meet Vibe, dan Workspace Utama (Chat/Work/Code dengan Connect Apps & Speed Toggle)."
        }
      },
      "promptingGuide": {
        "llmName": "Mistral Vibe Agent Prompting & Workspace Guide",
        "summary": "Prompt untuk agen berbeda dari prompt chatbot. Tulis hasil akhir yang diinginkan, sumber data, format keluaran, dan batas yang tidak boleh dilanggar. Lalu baca rencana yang diajukan Vibe sebelum menyetujuinya.",
        "bestPractices": [
          "Tulis hasil akhir, bukan hanya topik. Contoh: tabel perbandingan tiga vendor, bukan sekadar riset vendor.",
          "Sebut sumber data secara eksplisit, misalnya folder Drive tertentu atau channel Slack tertentu.",
          "Beri batas: data yang tidak boleh dipakai, jumlah halaman, dan bahasa keluaran.",
          "Baca rencana kerja sebelum menyetujui. Koreksi langkah yang keliru di sini, bukan setelah hasil jadi.",
          "Pakai tugas terjadwal hanya untuk pekerjaan berulang yang aman dijalankan tanpa pengawasan, dan pikirkan izin konektornya lebih dulu."
        ],
        "tips": [
          {
            "title": "Prompt tugas dengan sumber dan batas",
            "featureName": "Mode Work",
            "badge": "Prompt agen",
            "promptExample": "Buat ringkasan QBR kuartal ini untuk tim pelatihan. Sumber: folder Drive 'QBR' dan channel Slack #pelatihan. Keluaran: tabel capaian KPI dan tiga prioritas kuartal depan, maksimal dua halaman. Jangan sertakan data gaji.",
            "explanation": "Prompt memuat sumber, format, panjang, dan batas, sehingga rencana yang diajukan Vibe lebih mudah dinilai.",
            "proTip": "Jika rencana memuat langkah yang tidak Anda minta, tolak atau ubah sebelum menyetujui."
          },
          {
            "title": "Hubungkan konektor yang relevan saja",
            "featureName": "Konektor",
            "badge": "Konteks data",
            "promptExample": "Gunakan konektor Google Drive saja. Cari proposal yang diubah bulan ini dan buat daftar tiga poin tentang perubahannya.",
            "explanation": "Membatasi konektor menjaga agen tidak membaca sumber yang tidak perlu dan membuat hasil lebih terarah.",
            "proTip": "Aktifkan konektor per tugas bila datanya sensitif."
          },
          {
            "title": "Jadwalkan ringkasan rutin",
            "featureName": "Scheduled tasks",
            "badge": "Otomasi",
            "promptExample": "Setiap Senin pukul 08.00 WIB, cari berita terbaru tentang regulasi AI di Indonesia dan buat ringkasan lima poin beserta tautan sumber.",
            "explanation": "Tugas terjadwal menjalankan prompt yang sama pada waktu yang ditentukan di mode Work. Pemicunya berbasis waktu.",
            "proTip": "Tes prompt secara manual dulu. Jadwalkan setelah hasilnya konsisten."
          },
          {
            "title": "Pakai mode Code untuk basis kode",
            "featureName": "Mode Code",
            "badge": "Pemrograman",
            "promptExample": "Baca folder src/auth, jelaskan alur login, lalu usulkan perbaikan untuk bug token kedaluwarsa. Jangan ubah berkas sebelum saya setujui.",
            "explanation": "Mode Code cocok untuk membaca dan mengubah kode. Meminta persetujuan sebelum perubahan menjaga Anda tetap mengendalikan hasil.",
            "proTip": "Minta penjelasan alur dulu, perubahan kemudian."
          }
        ]
      },
      "quiz": [
        {
          "id": "q22-1",
          "question": "Mana yang menggambarkan perbedaan agen kerja seperti mode Work dengan chatbot biasa?",
          "options": [
            "Agen memberi jawaban lebih panjang dan lebih rinci dari chatbot biasa",
            "Agen mengingat seluruh percakapan lama tanpa perlu terhubung ke aplikasi",
            "Agen menyusun rencana langkah dan menjalankannya lewat aplikasi terhubung",
            "Agen menjalankan satu perintah sekali jalan tanpa menyusun rencana langkah"
          ],
          "correctAnswer": 2,
          "explanation": "Work merencanakan dan bertindak lintas aplikasi, sementara chatbot umumnya hanya menjawab. Jawaban yang lebih panjang bukan pembedanya."
        },
        {
          "id": "q22-2",
          "question": "Rencana kerja Vibe sudah muncul. Apa yang sebaiknya Anda lakukan?",
          "options": [
            "Membacanya dan memperbaiki langkah yang keliru sebelum menyetujui",
            "Menyetujui tanpa membaca agar cepat",
            "Menghapus tugas lalu mengulang tanpa mengubah prompt",
            "Menyetujui langkah pertama saja dan membiarkan sisanya berjalan otomatis"
          ],
          "correctAnswer": 0,
          "explanation": "Tahap persetujuan ada untuk menangkap langkah yang tidak Anda inginkan."
        },
        {
          "id": "q22-3",
          "question": "Mana prompt paling baik untuk membuat ringkasan KPI?",
          "options": [
            "Buat laporan KPI kuartal ini yang rapi, lengkap, dan mudah dibaca atasan serta siap dikirim ke tim",
            "Tolong bantu saya menyusun ringkasan KPI dari data yang ada di Drive",
            "Kerjakan semua laporan kuartal ini dan kirim hasilnya ke seluruh tim",
            "Ringkas KPI dari folder Drive 'Q3' dalam tabel, maksimal satu halaman, tanpa data gaji"
          ],
          "correctAnswer": 3,
          "explanation": "Hanya opsi ini memuat sumber, format, panjang, dan batas. Lainnya menyebut tujuan umum tanpa ukuran yang bisa diperiksa."
        },
        {
          "id": "q22-4",
          "question": "Anda ingin rekap berita industri otomatis tiap Senin. Fitur yang paling tepat?",
          "options": [
            "Mode Code dengan skrip manual",
            "Tugas terjadwal di mode Work",
            "Konektor Slack ke saluran tim",
            "Chat lama yang diisi ulang tiap Senin"
          ],
          "correctAnswer": 1,
          "explanation": "Tugas terjadwal menjalankan prompt pada waktu tertentu di mode Work."
        },
        {
          "id": "q22-5",
          "question": "Mengapa prompt tugas terjadwal sebaiknya diuji manual lebih dulu?",
          "options": [
            "Agar Vibe mempelajari gaya Anda dan menyesuaikan hasilnya sebelum tugas dijadwalkan",
            "Agar konektor terhubung otomatis tanpa izin lagi saat dijadwalkan",
            "Karena tugas berjalan tanpa pengawasan dan kesalahan akan berulang",
            "Agar hasil uji manual otomatis menjadi hasil terjadwal pertama"
          ],
          "correctAnswer": 2,
          "explanation": "Tugas yang tak diawasi mengulang kesalahan yang sama jika prompt belum teruji."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Rencana sebelum eksekusi",
          "question": "Anda meminta Vibe mode Work menyusun laporan dari folder Drive dan channel Slack. Apa yang terjadi sebelum agen mengambil tindakan?",
          "options": [
            "Vibe menyajikan rencana langkah dan menunggu persetujuan atau perubahan dari Anda",
            "Vibe langsung mengeksekusi semua langkah lalu melaporkan hasil akhirnya kepada Anda tanpa jeda",
            "Vibe meminta Anda menulis ulang prompt dalam format baku lebih dulu",
            "Vibe menjalankan tugas pada salinan data uji sebelum data asli"
          ],
          "correctAnswer": 0,
          "explanation": "Keunggulan Work adalah memetakan langkah dan menunggu persetujuan, sehingga arah bisa dikoreksi sebelum ada tindakan. Agen tidak langsung bekerja dan tidak memakai data uji."
        },
        "replica": {
          "title": "Cek Pemahaman: Tugas terjadwal di sidebar",
          "question": "Anda ingin melihat daftar tugas yang dijadwalkan berjalan berulang. Bagian simulator mana yang menampilkannya?",
          "options": [
            "Pilihan mode Work dan Code",
            "Panel pratinjau dan proyek",
            "Sidebar, bagian Scheduled",
            "Daftar saran tugas"
          ],
          "correctAnswer": 2,
          "explanation": "Sidebar memuat chat baru, Context, dan Scheduled untuk tugas terjadwal. Panel pratinjau menampilkan hasil kerja agen, bukan daftar jadwal."
        },
        "prompting": {
          "title": "Cek Pemahaman: Prompt tugas untuk agen",
          "question": "Anda memakai mode Work untuk membandingkan vendor pelatihan. Prompt mana yang paling sesuai dengan praktik terbaik agen?",
          "options": [
            "Riset vendor pelatihan yang ada lalu buatkan laporannya",
            "Bandingkan tiga vendor dari folder Drive 'Vendor' dalam tabel harga dan masa kontrak, maksimal satu halaman, tanpa data keuangan internal",
            "Cari semua informasi relevan di semua aplikasi terhubung dan buat laporan selengkap mungkin",
            "Kerjakan tugas vendor seperti biasa dan tentukan sendiri formatnya"
          ],
          "correctAnswer": 1,
          "explanation": "Prompt agen perlu hasil akhir, sumber data, format, dan batas. Tanpa itu, rencana yang diajukan Vibe sulit dinilai dan agen bisa membaca sumber yang tidak perlu."
        }
      }
    }
  },
  {
    "id": 23,
    "slug": "claude-features",
    "title": "Claude – Fungsi-Fungsi Lain (Artifacts, Projects, Cowork, Excel, PowerPoint)",
    "subtitle": "Artefak Interaktif, Ruang Kerja Otonom Cowork, dan Ekstensi Produktivitas Office",
    "icon": "Sparkles",
    "badge": "Claude Ecosystem & Productivity Tools",
    "estimatedMinutes": 20,
    "content": {
      "overview": {
        "tagline": "Artifacts, Projects, Cowork, dan add-in Office: fitur Claude di luar obrolan biasa",
        "description": "Claude punya beberapa fitur untuk pekerjaan yang lebih besar dari satu tanya-jawab. Artifacts menampilkan hasil seperti kode, halaman web, atau dokumen di panel terpisah di samping chat. Projects menyimpan berkas dan instruksi yang dipakai bersama. Cowork mengerjakan tugas multi-langkah pada folder yang Anda izinkan di aplikasi desktop. Claude for Excel dan Claude for PowerPoint bekerja di dalam aplikasi Office.",
        "developer": "Anthropic",
        "releaseYear": "2024 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Artifacts: hasil di panel terpisah",
            "description": "Kode, halaman web, dan dokumen tampil di samping chat sehingga bisa dilihat, direvisi lewat percakapan, dan dipakai ulang.",
            "icon": "Layers"
          },
          {
            "title": "Cowork: tugas pada folder lokal",
            "description": "Anda memberi akses ke folder tertentu di aplikasi desktop, lalu Claude membuka, membuat, dan merapikan berkas di dalamnya.",
            "icon": "Sparkles"
          },
          {
            "title": "Projects: konteks yang menetap",
            "description": "Berkas, tautan, dan instruksi disimpan per proyek, jadi percakapan baru di dalamnya tidak perlu mengulang latar belakang.",
            "icon": "Folder"
          },
          {
            "title": "Add-in Excel dan PowerPoint",
            "description": "Claude bekerja di dalam spreadsheet dan slide untuk menyusun formula, merapikan data, dan membuat atau menyunting slide.",
            "icon": "FileSpreadsheet"
          }
        ],
        "bestFor": [
          "Pekerja yang perlu prototipe halaman web atau dasbor sederhana tanpa menyiapkan lingkungan pemrograman",
          "Staf administrasi dan analis yang mengolah banyak berkas di satu folder, misalnya merapikan dan merangkum dokumen",
          "Siapa pun yang menyusun laporan di Excel dan presentasi di PowerPoint dan ingin bantuan tanpa berpindah jendela"
        ],
        "uniqueCapabilities": [
          "Cowork hanya bekerja pada folder yang Anda berikan aksesnya, sehingga ruang geraknya bisa dibatasi",
          "Projects menyimpan berkas dan instruksi per proyek, terpisah dari percakapan lain",
          "Berkas hasil Cowork berupa spreadsheet atau slide bisa dilanjutkan dengan add-in Excel dan PowerPoint"
        ]
      },
      "interactiveReplica": {
        "llmName": "Claude Features Studio",
        "badgeText": "Anthropic Claude Ecosystem",
        "themeColor": "amber",
        "initialPrompt": "Buat halaman kalkulator cicilan sederhana sebagai artifact, lalu rapikan folder Dokumen Kursus lewat Cowork.",
        "simulatedResponse": "Artifact kalkulator cicilan sudah dibuat di panel kanan. Untuk Cowork, pilih folder yang boleh saya akses terlebih dulu.",
        "hotspots": [
          {
            "id": "claudef-guide-1",
            "x": 0,
            "y": 0,
            "title": "Sidebar Claude",
            "description": "Pintu masuk ke obrolan, proyek, artifact, dan fitur lain. Menu yang tampil bisa berbeda menurut paket dan aplikasi.",
            "tag": "Navigasi"
          },
          {
            "id": "claudef-guide-2",
            "x": 0,
            "y": 0,
            "title": "Projects",
            "description": "Satu tempat untuk berkas referensi dan instruksi yang berlaku di semua percakapan dalam proyek itu.",
            "tag": "Konteks"
          },
          {
            "id": "claudef-guide-3",
            "x": 0,
            "y": 0,
            "title": "Artifacts",
            "description": "Hasil tampil di panel terpisah. Beralih antara pratinjau dan kode, lalu minta revisi lewat chat.",
            "tag": "Artifact"
          },
          {
            "id": "claudef-guide-4",
            "x": 0,
            "y": 0,
            "title": "Cowork",
            "description": "Pilih folder, tulis tugas, dan pantau progresnya. Claude hanya menyentuh folder yang Anda izinkan.",
            "tag": "Agen kerja"
          },
          {
            "id": "claudef-guide-5",
            "x": 0,
            "y": 0,
            "title": "Claude for Excel dan PowerPoint",
            "description": "Panel samping di dalam aplikasi Office untuk formula, pembersihan data, dan penyusunan slide.",
            "tag": "Add-in"
          }
        ],
        "specialControls": {
          "type": "claude-features-studio",
          "title": "Claude Ecosystem & Add-ins Studio",
          "description": "Eksplorasi 4 Tahap: Navigasi Sidebar, Artifacts Preview, Cowork Agentic Workspace (File Picker & Progress Checklist), serta Simulasi Excel & PPT Add-ins."
        }
      },
      "promptingGuide": {
        "llmName": "Claude Ecosystem Prompting & Usage Guide",
        "summary": "Pilih fitur menurut bentuk hasil. Pertanyaan singkat cukup di chat. Hasil yang berdiri sendiri seperti halaman atau dokumen cocok di Artifacts. Pekerjaan pada banyak berkas lokal cocok di Cowork. Konteks yang dipakai berulang disimpan di Projects. Pekerjaan di spreadsheet atau slide dilakukan lewat add-in.",
        "bestPractices": [
          "Pakai chat biasa untuk pertanyaan satu kali. Pindah ke Artifacts saat hasilnya perlu dilihat dan direvisi terpisah.",
          "Beri Cowork akses ke satu folder kerja khusus, bukan seluruh folder pribadi.",
          "Tulis tugas Cowork dengan langkah, format hasil, dan nama folder yang jelas.",
          "Simpan panduan, template, dan contoh di Projects agar tidak diunggah ulang di tiap percakapan.",
          "Di Excel, sebut rentang sel dan tujuan analisis. Di PowerPoint, berikan poin isi lebih dulu sebelum meminta slide."
        ],
        "tips": [
          {
            "title": "Meminta Artifact yang bisa direvisi",
            "featureName": "Artifacts",
            "badge": "Prototipe",
            "promptExample": "Buat artifact halaman web satu berkas: kalkulator cicilan dengan input harga, uang muka, tenor 12 sampai 60 bulan, dan bunga tahunan. Tampilkan hasil cicilan per bulan. Gunakan warna netral.",
            "explanation": "Spesifikasi input dan keluaran membuat versi pertama sudah mendekati kebutuhan. Revisi berikutnya bisa lewat chat.",
            "proTip": "Minta perubahan satu per satu, misalnya 'tambahkan grafik total bunga', agar mudah dilacak."
          },
          {
            "title": "Tugas Cowork pada folder",
            "featureName": "Cowork",
            "badge": "Tugas berkas",
            "promptExample": "Di folder 'Kursus-2026', baca semua berkas .docx, buat satu berkas ringkasan.md berisi topik tiap berkas, dan susun tabel tindak lanjut dengan kolom penanggung jawab. Jangan ubah atau hapus berkas asli.",
            "explanation": "Instruksi dengan hasil dan larangan yang jelas membuat daftar langkah Claude mudah dicek dan berkas asli aman.",
            "proTip": "Periksa langkah yang diajukan sebelum tugas berjalan, terutama jika ada perintah memindahkan atau menghapus berkas."
          },
          {
            "title": "Formula dengan konteks sel",
            "featureName": "Claude for Excel",
            "badge": "Spreadsheet",
            "promptExample": "Di sheet Nilai, kolom B berisi nama kelas dan kolom C berisi skor. Buat formula rata-rata skor untuk kelas 'Fullstack Web' di sel F2 dan jelaskan cara kerjanya.",
            "explanation": "Menyebut kolom, nilai kriteria, dan sel tujuan mengurangi tebakan Claude tentang struktur data.",
            "proTip": "Minta penjelasan formula supaya Anda bisa memeriksa logikanya sendiri."
          },
          {
            "title": "Dari poin ke slide",
            "featureName": "Claude for PowerPoint",
            "badge": "Presentasi",
            "promptExample": "Dari poin berikut, buat 5 slide untuk rapat evaluasi pelatihan: 1) capaian kehadiran 2) skor kuis rata-rata 3) kendala 4) usulan perbaikan 5) langkah berikutnya. Satu pesan utama per slide.",
            "explanation": "Struktur poin yang sudah jelas membuat Claude fokus menata slide, bukan menebak isi.",
            "proTip": "Setelah slide jadi, minta penyuntingan per slide, bukan membuat ulang seluruhnya."
          }
        ]
      },
      "quiz": [
        {
          "id": "q23-1",
          "question": "Apa keunggulan Artifacts dibanding jawaban teks biasa untuk halaman web?",
          "options": [
            "Hasil disimpan sebagai berkas di komputer dan diubah langsung di folder",
            "Jawaban selalu lebih akurat karena dihasilkan model yang lebih besar",
            "Hasil tampil di panel terpisah dan bisa direvisi lewat chat",
            "Hasil tersimpan permanen sehingga tidak perlu direvisi lagi"
          ],
          "correctAnswer": 2,
          "explanation": "Panel terpisah memudahkan pratinjau dan revisi bertahap. Artifacts tidak mengubah akurasi jawaban."
        },
        {
          "id": "q23-2",
          "question": "Anda memberi Cowork akses ke folder kerja. Apa yang tepat dilakukan?",
          "options": [
            "Memberi akses ke satu folder khusus dan menulis tugas dengan larangan jelas",
            "Memberi akses ke folder induk berisi semua proyek dan menulis tugas rinci",
            "Memberi akses ke folder kerja dan menulis tugas singkat tanpa menyebut larangan",
            "Memberi akses ke satu folder dan meminta Claude memutuskan sendiri langkahnya"
          ],
          "correctAnswer": 0,
          "explanation": "Akses sempit dan instruksi jelas menjaga berkas tetap aman."
        },
        {
          "id": "q23-3",
          "question": "Mana yang paling cocok disimpan di Projects?",
          "options": [
            "Pertanyaan sekali pakai tentang arti satu istilah",
            "Draf kasar yang hanya dipakai di satu percakapan lalu dibuang",
            "Hasil perhitungan satu sel yang cukup dipakai satu kali",
            "Panduan gaya dan template yang dipakai di banyak percakapan"
          ],
          "correctAnswer": 3,
          "explanation": "Projects menyimpan konteks yang dipakai berulang."
        },
        {
          "id": "q23-4",
          "question": "Anda ingin formula rata-rata skor untuk satu kelas di Excel. Prompt terbaik?",
          "options": [
            "Hitung rata-rata skor kelas Fullstack Web di spreadsheet ini dan tulis hasilnya",
            "Buat formula rata-rata skor di kolom C untuk kelas 'Fullstack Web' di kolom B, hasil di F2",
            "Buat Excel yang bagus untuk menghitung nilai kelas dan tampilkan hasilnya rapi",
            "Tolong bantu hitung skor kelas di spreadsheet ini, formulanya terserah kamu"
          ],
          "correctAnswer": 1,
          "explanation": "Prompt itu menyebut kolom, kriteria, dan sel tujuan. Lainnya meninggalkan letak data dan hasil untuk ditebak."
        },
        {
          "id": "q23-5",
          "question": "Untuk merangkum banyak berkas .docx di folder lokal, fitur terbaik adalah?",
          "options": [
            "Chat dengan menyalin satu per satu",
            "Artifacts",
            "Cowork",
            "Add-in PowerPoint"
          ],
          "correctAnswer": 2,
          "explanation": "Cowork bekerja pada berkas di folder yang diizinkan."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Memilih fitur menurut tugas",
          "question": "Seorang staf ingin merapikan dan merangkum puluhan berkas .docx yang tersimpan di satu folder laptopnya. Fitur mana yang paling cocok?",
          "options": [
            "Artifacts, dengan hasil ditampilkan di panel samping",
            "Cowork, dengan akses ke folder itu",
            "Projects, dengan semua berkas disimpan sebagai konteks",
            "Claude for Excel, dengan berkas dibuka di spreadsheet"
          ],
          "correctAnswer": 1,
          "explanation": "Cowork dirancang untuk pekerjaan pada banyak berkas lokal dalam folder yang Anda izinkan. Projects menyimpan konteks untuk percakapan, bukan merapikan berkas di komputer."
        },
        "replica": {
          "title": "Cek Pemahaman: Batas akses Cowork",
          "question": "Saat memakai Cowork, apa yang menentukan berkas mana yang bisa dibuka dan diubah Claude?",
          "options": [
            "Folder yang Anda pilih dan izinkan sebelum tugas dimulai",
            "Semua folder di komputer begitu aplikasi desktop terpasang",
            "Folder yang terakhir dibuka di aplikasi lain",
            "Berkas yang sudah diunggah ke sebuah Project"
          ],
          "correctAnswer": 0,
          "explanation": "Cowork hanya menyentuh folder yang Anda beri akses, sehingga ruang geraknya bisa dibatasi. Karena itu pilih folder kerja khusus, bukan seluruh folder pribadi."
        },
        "prompting": {
          "title": "Cek Pemahaman: Prompt untuk Claude di Excel",
          "question": "Anda ingin rata-rata skor satu kelas di spreadsheet. Prompt mana yang paling sesuai dengan praktik terbaik?",
          "options": [
            "Buatkan rata-rata nilai untuk kelas yang saya maksud",
            "Hitung rata-rata dari data yang ada di sheet ini",
            "Buat formula rata-rata, kamu pasti tahu struktur datanya",
            "Di sheet Nilai, kolom B berisi kelas dan kolom C skor. Buat formula rata-rata kelas 'Fullstack Web' di sel F2 dan jelaskan cara kerjanya"
          ],
          "correctAnswer": 3,
          "explanation": "Menyebut kolom, kriteria, dan sel tujuan mengurangi tebakan Claude tentang struktur data. Prompt yang samar memaksa Claude berasumsi, dan permintaan penjelasan membantu Anda memeriksa logikanya."
        }
      }
    }
  },
  {
    "id": 24,
    "slug": "kimi-ai",
    "title": "Kimi AI – Pengenalan & Fungsi-Fungsi (Kimi Claw, Kimi Work, Kimi Code, Tugas Terjadwal)",
    "subtitle": "Chat Pintar, Ruang Kerja Otonom Kimi Work, Kimi Code CLI/IDE, dan Deployment Personal Agent Kimi Claw",
    "icon": "Sparkles",
    "badge": "Moonshot AI Ecosystem",
    "estimatedMinutes": 20,
    "content": {
      "overview": {
        "tagline": "Ekosistem Moonshot AI: chat, agen desktop Kimi Work, Kimi Code, dan Kimi Claw",
        "description": "Kimi dikembangkan oleh Moonshot AI. Selain chat, ada Kimi Work, agen desktop untuk macOS dan Windows yang mengerjakan tugas multi-langkah di komputer Anda dan masih berstatus beta. Kimi Code adalah agen coding untuk terminal dan IDE. Kimi Claw menjalankan agen OpenClaw yang selalu aktif di peramban. Kimi Work juga memuat Agent Swarm, yaitu mode di mana beberapa sub-agen bekerja paralel.",
        "developer": "Moonshot AI",
        "releaseYear": "2024 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Kimi Work di desktop",
            "description": "Agen lokal untuk pekerja pengetahuan yang bisa memakai skill dan menjalankan tugas terjadwal. Tersedia untuk macOS dan Windows, berstatus beta.",
            "icon": "Bot"
          },
          {
            "title": "Agent Swarm",
            "description": "Satu tugas dipecah ke banyak sub-agen yang bekerja paralel, cocok untuk riset dari banyak sumber. Akses bergantung pada paket langganan.",
            "icon": "Sparkles"
          },
          {
            "title": "Kimi Code",
            "description": "Agen coding untuk terminal dan IDE yang membaca basis kode, memperbaiki bug, dan menjalankan perintah.",
            "icon": "Code"
          },
          {
            "title": "Kimi Claw",
            "description": "Menjalankan agen OpenClaw yang selalu online di cloud lewat peramban, sehingga tidak bergantung pada komputer Anda menyala.",
            "icon": "Cpu"
          }
        ],
        "bestFor": [
          "Analis dan peneliti yang mengumpulkan data dari banyak sumber lalu merapikannya ke spreadsheet",
          "Developer yang butuh agen coding di terminal untuk menelusuri dan memperbaiki repositori",
          "Pengguna yang ingin agen personal aktif terus untuk tugas berulang tanpa menyalakan komputer"
        ],
        "uniqueCapabilities": [
          "Kimi Work berjalan di komputer Anda, jadi dapat bekerja pada berkas lokal, tetapi tugas lokal berhenti saat komputer mati atau tidur",
          "Kimi Claw berjalan di cloud sehingga cocok untuk tugas yang harus aktif terus",
          "Agent Swarm membagi satu tugas besar ke banyak sub-agen yang bekerja bersamaan"
        ]
      },
      "interactiveReplica": {
        "llmName": "Kimi AI Studio",
        "badgeText": "Moonshot AI Ecosystem",
        "themeColor": "indigo",
        "initialPrompt": "Cari tiga laporan tren AI terbaru, ambil poin utamanya, lalu simpan sebagai tabel Excel di folder Dokumen/Riset.",
        "simulatedResponse": "Rencana: (1) cari laporan, (2) baca dan ekstrak poin utama, (3) susun tabel, (4) simpan ke Dokumen/Riset. Mulai?",
        "hotspots": [
          {
            "id": "kimi-guide-1",
            "x": 0,
            "y": 0,
            "title": "Obrolan baru dan riwayat",
            "description": "Mulai chat baru dari sidebar dan buka riwayat percakapan sebelumnya.",
            "tag": "Navigasi"
          },
          {
            "id": "kimi-guide-2",
            "x": 0,
            "y": 0,
            "title": "Pilihan mode jawaban",
            "description": "Mode cepat untuk pertanyaan ringan, mode penalaran untuk soal yang butuh analisis lebih dalam.",
            "tag": "Mode model"
          },
          {
            "id": "kimi-guide-3",
            "x": 0,
            "y": 0,
            "title": "Kimi Work",
            "description": "Agen yang mengerjakan tugas multi-langkah. Pilih mode Agent untuk tugas berurutan atau Agent Swarm untuk tugas paralel.",
            "tag": "Agen"
          },
          {
            "id": "kimi-guide-4",
            "x": 0,
            "y": 0,
            "title": "Kimi Code",
            "description": "Agen coding untuk terminal dan IDE yang bekerja langsung pada basis kode.",
            "tag": "Pemrograman"
          },
          {
            "id": "kimi-guide-5",
            "x": 0,
            "y": 0,
            "title": "Kimi Claw",
            "description": "Menjalankan agen OpenClaw yang aktif terus di cloud.",
            "tag": "Agen personal"
          }
        ],
        "specialControls": {
          "type": "kimi-ai-studio",
          "title": "Kimi AI Studio & Ecosystem Hub",
          "description": "Eksplorasi 4 Tahap Interaktif: Halaman Utama Chat, Kimi Work Agentic Workspace, Kimi Code Terminal CLI/IDE, dan Kimi Claw Personal Agent Deployment."
        }
      },
      "promptingGuide": {
        "llmName": "Kimi AI Prompting & Deployment Guide",
        "summary": "Pilih produk Kimi menurut jenis pekerjaan. Chat untuk tanya jawab, Kimi Work untuk tugas multi-langkah di komputer, Kimi Code untuk basis kode, Kimi Claw untuk agen yang harus aktif terus. Di Kimi Work, tulis folder tujuan, format hasil, dan batas pekerjaan.",
        "bestPractices": [
          "Pakai chat untuk pertanyaan sekali jawab. Pakai Kimi Work saat tugas butuh banyak langkah atau berkas lokal.",
          "Tulis lokasi folder tujuan dan format berkas hasil dalam prompt Kimi Work.",
          "Pilih Agent untuk tugas yang urutannya linier. Pilih Agent Swarm untuk tugas yang bisa dipecah menjadi bagian independen.",
          "Pilih Kimi Claw jika agen harus aktif walau komputer mati. Pilih Kimi Work jika perlu mengolah berkas lokal.",
          "Beri batas yang terukur: jumlah sumber, jumlah halaman, dan apa yang tidak boleh diubah."
        ],
        "tips": [
          {
            "title": "Tugas Kimi Work dengan folder dan format",
            "featureName": "Kimi Work",
            "badge": "Desain tugas",
            "promptExample": "Cari tiga laporan tren industri AI tahun ini dari sumber resmi. Ambil poin utama dan angka kuncinya, susun dalam tabel Excel dengan kolom sumber, poin utama, dan tautan. Simpan ke Dokumen/Riset. Jangan ubah berkas lain di folder itu.",
            "explanation": "Prompt memuat jumlah sumber, kolom hasil, lokasi simpan, dan larangan, sehingga langkah agen mudah dicek.",
            "proTip": "Baca rencana langkah dulu. Koreksi sebelum agen mulai menulis berkas."
          },
          {
            "title": "Riset paralel dengan Agent Swarm",
            "featureName": "Agent Swarm",
            "badge": "Skala",
            "promptExample": "Bandingkan harga dan silabus dari delapan bootcamp AI di Indonesia. Bagi per bootcamp, kumpulkan dari situs resminya, lalu gabungkan dalam satu tabel dengan kolom sumber dan tanggal pengecekan.",
            "explanation": "Tugas ini terdiri dari bagian independen sehingga cocok dibagi ke beberapa sub-agen. Kolom sumber memudahkan verifikasi.",
            "proTip": "Verifikasi sampel hasil. Data harga sering berubah."
          },
          {
            "title": "Perbaikan bug dengan Kimi Code",
            "featureName": "Kimi Code",
            "badge": "Pemrograman",
            "promptExample": "Telusuri komponen Dashboard.tsx yang render ulang berlebihan. Jelaskan penyebabnya dulu, usulkan perbaikan, dan tunggu persetujuan saya sebelum mengubah berkas.",
            "explanation": "Meminta diagnosis dulu mencegah perubahan besar yang tidak Anda pahami.",
            "proTip": "Minta agen menjalankan tes yang ada setelah perubahan."
          },
          {
            "title": "Memilih tempat agen berjalan",
            "featureName": "Kimi Claw",
            "badge": "Deployment",
            "promptExample": "Saya ingin agen yang menjawab pertanyaan jadwal kelas setiap hari tanpa komputer saya menyala. Pilih opsi cloud dan buat instruksi dasar untuk agen ini.",
            "explanation": "Kimi Claw berjalan di cloud sehingga tetap aktif. Tugas lokal Kimi Work berhenti saat komputer mati.",
            "proTip": "Jangan beri agen cloud data sensitif yang tidak perlu."
          }
        ]
      },
      "quiz": [
        {
          "id": "q24-1",
          "question": "Mana yang membedakan Kimi Work dari chat biasa?",
          "options": [
            "Kimi Work menjawab lebih singkat dan hanya memakai pengetahuan bawaan model",
            "Kimi Work berjalan di cloud sehingga tetap aktif walau komputer dimatikan",
            "Kimi Work mengerjakan tugas multi-langkah di komputer Anda, termasuk berkas lokal",
            "Kimi Work khusus menulis kode di terminal dan editor IDE"
          ],
          "correctAnswer": 2,
          "explanation": "Kimi Work adalah agen desktop, sedangkan chat berfokus pada jawaban."
        },
        {
          "id": "q24-2",
          "question": "Kapan Agent Swarm lebih tepat?",
          "options": [
            "Mengumpulkan data dari banyak sumber secara paralel",
            "Menjawab satu pertanyaan sederhana yang hanya butuh satu sumber",
            "Mengerjakan tugas yang tiap langkahnya bergantung pada hasil langkah sebelumnya",
            "Menyunting satu berkas kode kecil lewat beberapa langkah yang berurutan"
          ],
          "correctAnswer": 0,
          "explanation": "Swarm memecah tugas independen ke beberapa sub-agen."
        },
        {
          "id": "q24-3",
          "question": "Anda butuh agen yang tetap aktif walau komputer mati. Pilihan terbaik?",
          "options": [
            "Kimi Work di laptop",
            "Kimi Code di terminal",
            "Chat yang dibiarkan terbuka",
            "Kimi Claw di cloud"
          ],
          "correctAnswer": 3,
          "explanation": "Kimi Claw berjalan di cloud."
        },
        {
          "id": "q24-4",
          "question": "Mana prompt Kimi Work terbaik?",
          "options": [
            "Cari beberapa laporan tren AI lalu buat sesuatu yang rapi untuk presentasi saya",
            "Cari 3 laporan tren AI, susun tabel Excel (sumber, poin utama), simpan di Dokumen/Riset",
            "Kerjakan riset tren AI secepatnya dan kirim hasilnya setelah selesai",
            "Tolong bantu riset tren AI dan susun hasilnya dengan baik dan lengkap"
          ],
          "correctAnswer": 1,
          "explanation": "Prompt itu memuat jumlah, format, dan lokasi. Lainnya tidak menyebut batas yang bisa diperiksa."
        },
        {
          "id": "q24-5",
          "question": "Untuk memperbaiki bug di repositori, produk yang paling sesuai?",
          "options": [
            "Kimi Claw",
            "Agent Swarm tanpa kode",
            "Kimi Code",
            "Chat yang tidak mengakses kode"
          ],
          "correctAnswer": 2,
          "explanation": "Kimi Code bekerja pada basis kode."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Memilih produk Kimi",
          "question": "Anda ingin agen yang menjawab pertanyaan jadwal kelas setiap hari tanpa komputer Anda menyala. Produk mana yang paling cocok?",
          "options": [
            "Kimi Work, karena tugasnya dikerjakan di komputer Anda",
            "Kimi Code, karena agennya bekerja di terminal",
            "Kimi Claw, karena agennya berjalan di cloud",
            "Agent Swarm, karena tugasnya dibagi ke banyak sub-agen"
          ],
          "correctAnswer": 2,
          "explanation": "Kimi Claw menjalankan agen yang aktif terus di cloud. Kimi Work berjalan di komputer sehingga tugas lokalnya berhenti saat komputer mati atau tidur."
        },
        "replica": {
          "title": "Cek Pemahaman: Mode jawaban",
          "question": "Di chat Kimi, Anda menghadapi soal yang butuh analisis lebih dalam. Kontrol mana yang tepat?",
          "options": [
            "Mode cepat pada pilihan mode jawaban di chat",
            "Kimi Claw di bagian agen cloud",
            "Kimi Code di bagian agen coding",
            "Mode penalaran pada pilihan mode jawaban"
          ],
          "correctAnswer": 3,
          "explanation": "Mode penalaran dipakai untuk soal yang butuh analisis, sedangkan mode cepat untuk pertanyaan ringan. Kimi Claw dan Kimi Code adalah agen untuk pekerjaan lain."
        },
        "prompting": {
          "title": "Cek Pemahaman: Agent atau Agent Swarm",
          "question": "Anda perlu mengumpulkan harga dari situs resmi delapan bootcamp lalu menggabungkannya dalam satu tabel. Mode mana yang paling sesuai?",
          "options": [
            "Agent, karena satu agen membaca situs satu per satu dan hasilnya paling aman dan rapi",
            "Agent Swarm, karena tiap situs adalah bagian independen yang bisa dikerjakan paralel",
            "Kimi Code, karena tugasnya mengumpulkan data dari banyak situs",
            "Kimi Claw, karena situs harus dibuka dari cloud"
          ],
          "correctAnswer": 1,
          "explanation": "Agent Swarm cocok untuk tugas yang bisa dipecah menjadi bagian independen. Agent biasa lebih tepat untuk tugas berurutan, dan Kimi Code khusus pekerjaan basis kode."
        }
      }
    }
  },
  {
    "id": 25,
    "slug": "lumo-ai",
    "title": "Lumo AI Simulator (Proton)",
    "subtitle": "Kuasai Asisten AI Berfokus Privasi Zero-Knowledge",
    "icon": "Shield",
    "badge": "Privacy-Centric AI",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Asisten AI dari Proton yang dibuat untuk percakapan sensitif, dengan enkripsi zero-access",
        "description": "Lumo adalah asisten AI buatan Proton, perusahaan di balik Proton Mail dan Proton VPN. Proton menyatakan Lumo tidak menyimpan log percakapan, tidak membagikan data ke pihak ketiga, dan tidak memakai percakapan pengguna untuk melatih model. Cocok dipakai saat Anda perlu bantuan AI untuk bahan yang tidak ingin Anda serahkan ke layanan AI umum.",
        "developer": "Proton AG (Swiss)",
        "releaseYear": "2025 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Enkripsi zero-access",
            "description": "Riwayat chat tersimpan terenkripsi sehingga hanya perangkat Anda yang bisa membukanya, termasuk bagi Proton.",
            "icon": "Lock"
          },
          {
            "title": "Tanpa pelatihan dari percakapan",
            "description": "Prompt dan jawaban Anda tidak dipakai untuk melatih model, dan Proton menyatakan tidak menyimpan log percakapan.",
            "icon": "Sparkles"
          },
          {
            "title": "Ghost mode",
            "description": "Mode obrolan sekali pakai yang tidak menyimpan chat, cocok untuk pertanyaan yang tidak perlu tercatat.",
            "icon": "Glasses"
          },
          {
            "title": "Web search opsional",
            "description": "Pencarian web mati secara bawaan. Anda menyalakannya hanya saat butuh informasi terbaru, lewat mesin pencari yang menjaga privasi.",
            "icon": "Sliders"
          }
        ],
        "bestFor": [
          "Merangkum atau merapikan dokumen internal, draf kontrak, dan surat yang berisi data pribadi",
          "Meninjau potongan kode atau konfigurasi yang tidak boleh dikirim ke layanan AI umum",
          "Bertanya soal topik pribadi seperti kesehatan atau keuangan tanpa meninggalkan riwayat"
        ],
        "uniqueCapabilities": [
          "Ghost mode untuk obrolan yang tidak disimpan di mana pun",
          "Projects untuk mengelompokkan chat dan dokumen yang berkaitan dengan satu pekerjaan",
          "Terhubung dengan ekosistem Proton, termasuk analisis dokumen dari Proton Drive"
        ]
      },
      "interactiveReplica": {
        "llmName": "Lumo AI Simulator",
        "badgeText": "Zero-Knowledge AI",
        "themeColor": "from-purple-600 to-indigo-700",
        "initialPrompt": "Jelaskan perbedaan Ghost mode dan chat biasa di Lumo, dan kapan sebaiknya saya memakainya.",
        "simulatedResponse": "Chat biasa disimpan terenkripsi di akun Anda sehingga bisa dibuka lagi dari riwayat. Ghost mode tidak menyimpan percakapan sama sekali. Pakai chat biasa untuk pekerjaan yang akan dilanjutkan, dan Ghost mode untuk pertanyaan sekali jalan yang tidak perlu tercatat.",
        "hotspots": [
          {
            "id": "lumo-guide-1",
            "x": 0,
            "y": 0,
            "title": "Chat baru dan Tools",
            "description": "Mulai percakapan baru, lalu pilih tools tambahan seperti pencarian web dari tombol di kotak pesan.",
            "tag": "Obrolan"
          },
          {
            "id": "lumo-guide-2",
            "x": 0,
            "y": 0,
            "title": "Menu samping",
            "description": "Pindah antara Chat, Images, Projects, dan History dari satu menu.",
            "tag": "Navigasi"
          },
          {
            "id": "lumo-guide-3",
            "x": 0,
            "y": 0,
            "title": "Images",
            "description": "Buat gambar dari deskripsi teks dan pilih gaya seperti Digital Art, Photorealistic, Anime/Manga, atau Cyberpunk.",
            "tag": "Gambar"
          },
          {
            "id": "lumo-guide-4",
            "x": 0,
            "y": 0,
            "title": "Projects",
            "description": "Kelompokkan chat dan dokumen yang terkait satu pekerjaan dalam satu proyek.",
            "tag": "Ruang kerja"
          },
          {
            "id": "lumo-guide-5",
            "x": 0,
            "y": 0,
            "title": "Settings dan akun",
            "description": "Atur preferensi. Akun gratis diperlukan bila Anda ingin riwayat chat tersimpan.",
            "tag": "Akun"
          }
        ]
      },
      "promptingGuide": {
        "llmName": "Lumo AI",
        "summary": "Cara memakai fitur privasi Lumo dengan tepat, dan menulis prompt yang spesifik agar hasilnya langsung terpakai.",
        "bestPractices": [
          "Pakai Ghost mode untuk pertanyaan sensitif yang tidak perlu dibuka lagi.",
          "Kelompokkan pekerjaan jangka panjang di Projects agar konteksnya tidak tercecer.",
          "Nyalakan web search hanya saat butuh info terbaru, dan jangan menaruh data pribadi di kueri pencarian.",
          "Ganti nama, nomor, dan alamat asli dengan placeholder bila hasil akhirnya akan dibagikan ke orang lain."
        ],
        "tips": [
          {
            "title": "Draf NDA",
            "featureName": "Chat",
            "badge": "Dokumen",
            "promptExample": "Buat draf perjanjian kerahasiaan (NDA) dua pihak untuk kerja sama freelance desain selama 6 bulan. Pihak A: [PT Contoh], pihak B: [Freelancer]. Sertakan definisi informasi rahasia, masa berlaku 2 tahun setelah kontrak, dan sanksi pelanggaran. Bahasa Indonesia formal, maksimal 2 halaman.",
            "explanation": "Prompt menyebut pihak, durasi, klausul wajib, bahasa, dan panjang, sehingga draf tidak perlu ditulis ulang dari nol.",
            "proTip": "Pakai placeholder untuk nama asli, lalu isi sendiri setelah draf selesai. Minta pengacara memeriksa sebelum ditandatangani."
          },
          {
            "title": "Ringkas notulen sensitif",
            "featureName": "Ghost mode",
            "badge": "Privasi",
            "promptExample": "Ringkas notulen rapat berikut menjadi 5 poin keputusan dan daftar tugas dengan penanggung jawab dan tenggat. Tandai bagian yang belum jelas. Notulen: [tempel di sini]",
            "explanation": "Format keluaran yang diminta (keputusan dan tugas) membuat ringkasan langsung bisa dipakai.",
            "proTip": "Aktifkan Ghost mode bila isi notulen tidak perlu tersimpan di riwayat."
          },
          {
            "title": "Proyek riset berkelanjutan",
            "featureName": "Projects",
            "badge": "Ruang kerja",
            "promptExample": "Di proyek ini saya menyusun proposal pindah vendor logistik. Bantu buat tabel perbandingan 3 kriteria: biaya, waktu pengiriman, dan risiko kontrak. Isi dengan data yang saya tempel di bawah.",
            "explanation": "Menyebut tujuan proyek di awal membuat jawaban berikutnya konsisten.",
            "proTip": "Tempel data dalam bentuk daftar, lalu minta revisi di chat yang sama."
          },
          {
            "title": "Cari info terbaru",
            "featureName": "Web search",
            "badge": "Pencarian",
            "promptExample": "Cari perubahan terbaru aturan pelindungan data pribadi di Indonesia untuk perusahaan kecil. Beri 5 poin ringkas dan sertakan sumbernya.",
            "explanation": "Topik regulasi sering berubah, jadi pencarian web berguna. Meminta sumber membuat hasil bisa dicek.",
            "proTip": "Kueri ini tidak memuat data internal. Jangan menaruh nama klien atau angka rahasia di prompt dengan web search aktif."
          }
        ]
      },
      "quiz": [
        {
          "id": "q25-1",
          "question": "Anda ingin bertanya soal gejala kesehatan anggota keluarga dan tidak mau percakapannya tersimpan. Pilihan mana yang tepat di Lumo?",
          "options": [
            "Memakai chat biasa lalu menghapusnya bulan depan",
            "Menaruh pertanyaan di Projects agar ikut terenkripsi",
            "Memakai Ghost mode agar chat tidak disimpan",
            "Menyalakan web search agar jawabannya lebih akurat"
          ],
          "correctAnswer": 2,
          "explanation": "Ghost mode memang dibuat agar percakapan tidak disimpan. Chat biasa tetap tersimpan terenkripsi sampai Anda menghapusnya, dan Projects hanya mengelompokkan chat."
        },
        {
          "id": "q25-2",
          "question": "Apa arti enkripsi zero-access pada riwayat chat Lumo?",
          "options": [
            "Riwayat terenkripsi dan hanya bisa dibuka dengan kunci di perangkat Anda",
            "Chat diproses sepenuhnya di perangkat Anda tanpa melewati server mana pun",
            "Riwayat dienkripsi, tetapi penyedia memegang kunci untuk membukanya bila perlu",
            "Riwayat otomatis terhapus setelah 30 hari agar tidak ada yang tersisa"
          ],
          "correctAnswer": 0,
          "explanation": "Zero-access berarti data tersimpan dalam bentuk terenkripsi yang tidak bisa dibaca penyedia. Istilah ini tidak berarti chat tidak melewati server, dan tidak berkaitan dengan akurasi jawaban."
        },
        {
          "id": "q25-3",
          "question": "Mana prompt yang paling siap dipakai untuk membuat surat di Lumo?",
          "options": [
            "Buat surat untuk vendor yang bagus, rapi, dan profesional sesuai kebutuhan kami, dengan bahasa yang enak dibaca.",
            "Tolong bantu saya menulis surat penolakan ke vendor dan buat sesopan mungkin.",
            "Surat penolakan penawaran vendor, nada sopan, bahasa Indonesia baku.",
            "Buat surat penolakan penawaran vendor, nada sopan, 3 paragraf, alasan anggaran, tanpa janji baru."
          ],
          "correctAnswer": 3,
          "explanation": "Prompt yang baik menyebut tujuan, nada, panjang, alasan, dan batasan. Tiga pilihan lain tidak menyebut sebagian di antaranya sehingga Lumo menebak sisanya."
        },
        {
          "id": "q25-4",
          "question": "Kapan web search di Lumo paling masuk akal dinyalakan?",
          "options": [
            "Setiap kali memulai chat baru",
            "Saat Anda butuh informasi terbaru, misalnya perubahan regulasi",
            "Saat menempel kontrak untuk diringkas",
            "Saat memakai Ghost mode agar jawabannya ikut tidak tersimpan"
          ],
          "correctAnswer": 1,
          "explanation": "Web search mati secara bawaan dan berguna untuk data yang berubah. Meringkas dokumen yang sudah Anda tempel tidak membutuhkannya."
        },
        {
          "id": "q25-5",
          "question": "Anda mengerjakan proposal selama dua minggu dengan banyak dokumen dan chat terkait. Fitur mana yang paling pas?",
          "options": [
            "Ghost mode, supaya semuanya tetap bersih",
            "Images, untuk membuat ringkasan visual",
            "Projects, untuk mengelompokkan chat dan dokumen pekerjaan itu",
            "Chat baru setiap hari tanpa pengelompokan"
          ],
          "correctAnswer": 2,
          "explanation": "Projects dibuat untuk pekerjaan berkelanjutan. Ghost mode justru tidak menyimpan apa pun sehingga konteks dua minggu hilang."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Keunggulan Lumo",
          "question": "Staf HR ingin merapikan draf surat peringatan yang memuat nama dan data gaji karyawan. Mengapa Lumo lebih cocok dipakai di sini daripada asisten AI umum?",
          "options": [
            "Lumo otomatis mengganti nama dan angka asli dengan placeholder sebelum memprosesnya, jadi data selalu aman",
            "Lumo selalu mencari aturan ketenagakerjaan terbaru di web agar isi suratnya tetap akurat dan mutakhir",
            "Proton menyatakan tidak menyimpan log percakapan dan tidak memakainya untuk melatih model",
            "Lumo menjamin surat bebas kesalahan hukum sehingga tidak perlu lagi ditinjau oleh manusia"
          ],
          "correctAnswer": 2,
          "explanation": "Data sensitif butuh layanan yang tidak menyimpan log dan tidak melatih model dari percakapan. Lumo tidak mengganti data secara otomatis (itu harus Anda lakukan sendiri), pencarian web mati secara bawaan, dan hasilnya tetap perlu ditinjau manusia."
        },
        "replica": {
          "title": "Cek Pemahaman: Projects",
          "question": "Anda menyiapkan proposal selama beberapa minggu dengan banyak chat dan dokumen. Apa fungsi Projects di menu samping Lumo untuk kasus ini?",
          "options": [
            "Mengelompokkan chat dan dokumen terkait satu pekerjaan dalam satu proyek",
            "Membuat obrolan sekali pakai yang hilang otomatis setelah jendela ditutup",
            "Membuat gambar sampul proposal dari deskripsi teks dan pilihan gaya visual",
            "Menyalakan pencarian web supaya proposal memakai data terbaru"
          ],
          "correctAnswer": 0,
          "explanation": "Projects menjaga konteks pekerjaan jangka panjang tetap di satu tempat. Obrolan yang tidak disimpan adalah Ghost mode, pembuatan gambar ada di Images, dan pencarian web dinyalakan dari tombol Tools."
        },
        "prompting": {
          "title": "Cek Pemahaman: Memilih mode",
          "question": "Anda ingin meringkas notulen berisi keputusan internal yang tidak perlu dibuka lagi nanti. Langkah mana yang paling tepat?",
          "options": [
            "Memakai chat biasa, karena riwayat terenkripsi sehingga aman disimpan selamanya",
            "Menyimpannya di Projects supaya ringkasan bisa dibuka lagi kapan saja",
            "Menyalakan web search agar ringkasan dilengkapi sumber dari luar",
            "Memakai Ghost mode dan meminta keluaran jelas, misalnya 5 poin keputusan"
          ],
          "correctAnswer": 3,
          "explanation": "Untuk bahan sensitif yang tidak perlu dibuka lagi, Ghost mode mencegah chat tersimpan, dan format keluaran yang jelas membuat ringkasan langsung terpakai. Chat biasa memang terenkripsi, tetapi tetap tersimpan di riwayat."
        }
      }
    }
  },
  {
    "id": 26,
    "slug": "lovable",
    "title": "Lovable AI Simulator",
    "subtitle": "Kuasai Pembuatan Web & Landing Page Instan Berbasis Teks",
    "icon": "Sparkles",
    "badge": "AI Web Builder",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Pembuat aplikasi dan situs web dari deskripsi teks, tanpa perlu menulis kode sendiri",
        "description": "Lovable membuat aplikasi web dari percakapan. Anda menjelaskan apa yang diinginkan, lalu Lovable menghasilkan antarmuka berbasis React dan Tailwind CSS yang bisa dipratinjau langsung, direvisi lewat chat, dan dipublikasikan. Kode bisa disinkronkan ke GitHub dan backend bisa dihubungkan ke Supabase.",
        "developer": "Lovable",
        "releaseYear": "2024 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Kode React dan Tailwind",
            "description": "Hasilnya berupa kode proyek web biasa, bukan format tertutup, sehingga bisa dilanjutkan developer.",
            "icon": "Code"
          },
          {
            "title": "Revisi lewat chat",
            "description": "Minta perubahan dengan kalimat biasa, misalnya mengganti warna tombol atau menambah bagian harga.",
            "icon": "Sliders"
          },
          {
            "title": "Pratinjau langsung",
            "description": "Lihat hasil di panel sebelah chat dan uji tampilan di ukuran desktop, tablet, dan ponsel.",
            "icon": "Eye"
          },
          {
            "title": "Visual edits dan integrasi",
            "description": "Ubah elemen tampilan tanpa mengetik kode, sinkron ke GitHub, dan sambungkan Supabase untuk data dan login.",
            "icon": "Sparkles"
          }
        ],
        "bestFor": [
          "Membuat landing page produk atau acara dengan cepat",
          "Membangun prototipe aplikasi untuk diuji ke calon pengguna",
          "Founder atau pekerja non-teknis yang ingin mencoba ide sebelum menyewa developer"
        ],
        "uniqueCapabilities": [
          "Mode Chat untuk berdiskusi dan merancang, mode Bangun untuk benar-benar mengubah proyek",
          "Visual edits untuk mengubah teks, warna, dan tata letak dengan klik",
          "Sinkronisasi dua arah ke repositori GitHub, sehingga kode tidak terkunci di Lovable"
        ]
      },
      "interactiveReplica": {
        "llmName": "Lovable Simulator",
        "badgeText": "AI Web Builder",
        "themeColor": "from-pink-600 via-purple-600 to-indigo-700",
        "initialPrompt": "Buat landing page untuk aplikasi pencatat tugas tim: hero, tiga kartu fitur, bagian harga, dan tombol Coba Gratis. Tema gelap dengan aksen ungu.",
        "simulatedResponse": "Saya membuat halaman dengan hero, tiga kartu fitur, tiga paket harga, dan tombol Coba Gratis dengan tema gelap beraksen ungu. Pratinjau tampil di panel kanan. Anda bisa meminta perubahan, misalnya mengganti urutan bagian atau menambah testimoni.",
        "hotspots": [
          {
            "id": "lovable-guide-1",
            "x": 0,
            "y": 0,
            "title": "Kolom prompt",
            "description": "Tempat menjelaskan aplikasi yang ingin dibuat, dengan pilihan mode Bangun atau Chat.",
            "tag": "Input"
          },
          {
            "id": "lovable-guide-2",
            "x": 0,
            "y": 0,
            "title": "Chip contoh",
            "description": "Pintasan seperti SaaS, Edu LMS, Portfolio, dan Store yang mengisi contoh prompt.",
            "tag": "Contoh"
          },
          {
            "id": "lovable-guide-3",
            "x": 0,
            "y": 0,
            "title": "Ruang kerja",
            "description": "Chat di sisi kiri dan hasil aplikasi di sisi kanan.",
            "tag": "Area kerja"
          },
          {
            "id": "lovable-guide-4",
            "x": 0,
            "y": 0,
            "title": "Pratinjau dan kode",
            "description": "Beralih antara tampilan aplikasi yang berjalan dan kode komponen, dengan tombol Salin.",
            "tag": "Hasil"
          },
          {
            "id": "lovable-guide-5",
            "x": 0,
            "y": 0,
            "title": "Navigasi atas",
            "description": "Menu Solusi, Sumber daya, Harga, dan Keamanan, serta tombol Masuk dan Mulai.",
            "tag": "Menu"
          }
        ]
      },
      "promptingGuide": {
        "llmName": "Lovable",
        "summary": "Cara menulis prompt untuk Lovable: sebut struktur halaman, gaya, dan isi nyata, lalu revisi satu perubahan per pesan.",
        "bestPractices": [
          "Sebut jenis produk, audiens, bagian halaman, dan gaya visual dalam prompt pertama.",
          "Gunakan mode Chat untuk bertanya atau merencanakan, dan mode Bangun saat ingin proyek benar-benar berubah.",
          "Revisi satu hal per pesan agar mudah ditelusuri bila hasilnya tidak sesuai.",
          "Cek pratinjau di lebar ponsel sebelum mempublikasikan."
        ],
        "tips": [
          {
            "title": "Landing page SaaS",
            "featureName": "Kolom prompt",
            "badge": "Landing page",
            "promptExample": "Buat landing page untuk aplikasi pencatat tugas tim bernama Tugasku. Bagian: hero dengan judul dan tombol Coba Gratis, tiga kartu fitur (papan tugas, pengingat, laporan mingguan), tiga paket harga, FAQ, footer. Tema gelap dengan aksen ungu, teks bahasa Indonesia.",
            "explanation": "Nama produk, daftar bagian, isi kartu, gaya, dan bahasa disebut eksplisit, sehingga pengulangan revisi berkurang.",
            "proTip": "Gunakan teks nyata sebagai ganti lorem ipsum agar tata letak diuji dengan isi yang sebenarnya."
          },
          {
            "title": "Revisi bertahap",
            "featureName": "Chat",
            "badge": "Revisi",
            "promptExample": "Di bagian harga, ubah paket tengah menjadi yang disorot dengan label Paling Populer. Jangan ubah bagian lain.",
            "explanation": "Satu perubahan dengan batas jelas mengurangi risiko bagian lain ikut berubah.",
            "proTip": "Bila hasilnya tidak sesuai, minta kembali ke versi sebelumnya lalu ulangi dengan instruksi lebih sempit."
          },
          {
            "title": "Rencana sebelum membangun",
            "featureName": "Mode Chat",
            "badge": "Perencanaan",
            "promptExample": "Saya ingin membuat situs pendaftaran webinar. Halaman apa saja yang diperlukan, dan data apa yang perlu disimpan dari peserta? Jangan ubah proyek dulu.",
            "explanation": "Mode Chat dipakai untuk berdiskusi tanpa mengubah kode, jadi cocok untuk menyusun rencana.",
            "proTip": "Setelah rencana disepakati, tempel poin pentingnya ke mode Bangun sebagai prompt."
          },
          {
            "title": "Tampilan ponsel",
            "featureName": "Pratinjau",
            "badge": "Responsif",
            "promptExample": "Di layar ponsel, buat kartu fitur tersusun satu kolom, perbesar tombol utama, dan pastikan menu tidak menutupi judul.",
            "explanation": "Menyebut perangkat dan elemen yang bermasalah menghasilkan perbaikan yang terarah.",
            "proTip": "Periksa pratinjau ukuran ponsel setelah setiap perubahan besar."
          }
        ]
      },
      "quiz": [
        {
          "id": "q26-1",
          "question": "Anda ingin berdiskusi tentang struktur situs dulu tanpa mengubah proyek. Mode mana yang tepat?",
          "options": [
            "Mode Bangun, karena paling lengkap",
            "Visual edits, karena bisa menjelaskan",
            "Mode Chat, karena hanya berdiskusi",
            "Publikasi, karena memunculkan pratinjau"
          ],
          "correctAnswer": 2,
          "explanation": "Mode Chat dipakai untuk bertanya dan merencanakan tanpa mengubah kode. Mode Bangun langsung memodifikasi proyek."
        },
        {
          "id": "q26-2",
          "question": "Mana prompt pertama yang paling siap menghasilkan landing page berguna?",
          "options": [
            "Buat landing page kursus kopi online: hero, 3 manfaat, jadwal kelas, harga, FAQ, tema cokelat hangat.",
            "Buat website yang bagus.",
            "Buat landing page.",
            "Saya butuh situs untuk bisnis saya."
          ],
          "correctAnswer": 0,
          "explanation": "Prompt yang menyebut produk, bagian, dan gaya mengurangi tebakan Lovable. Tiga lainnya terlalu umum."
        },
        {
          "id": "q26-3",
          "question": "Anda ingin kode proyek tersimpan di repositori sendiri. Fitur apa yang relevan?",
          "options": [
            "Visual edits",
            "Mode Chat",
            "Pratinjau langsung",
            "Sinkronisasi GitHub"
          ],
          "correctAnswer": 3,
          "explanation": "Lovable dapat menyinkronkan proyek ke GitHub sehingga kode bisa dikelola di luar Lovable."
        },
        {
          "id": "q26-4",
          "question": "Tombol di hero ingin Anda ganti warnanya dan tidak mau menghabiskan banyak chat. Cara paling cepat?",
          "options": [
            "Menulis ulang seluruh prompt awal",
            "Visual edits, lalu pilih elemen dan ubah warnanya",
            "Membuat proyek baru dan menyalin isinya",
            "Mengganti ke mode Chat dan bertanya tentang warna"
          ],
          "correctAnswer": 1,
          "explanation": "Visual edits memungkinkan perubahan tampilan langsung pada elemen. Menulis ulang prompt awal berisiko mengubah bagian lain."
        },
        {
          "id": "q26-5",
          "question": "Aplikasi Anda butuh login dan penyimpanan data pengguna. Layanan apa yang bisa dihubungkan?",
          "options": [
            "GitHub, karena menyimpan data pengguna di repositori",
            "Visual edits, karena membuat tabel pengguna secara otomatis",
            "Supabase, untuk basis data dan autentikasi",
            "Mode Chat, karena memuat basis data bila diminta"
          ],
          "correctAnswer": 2,
          "explanation": "Lovable dapat terhubung ke Supabase untuk backend. GitHub menyimpan kode, bukan data pengguna, dan visual edits serta mode Chat tidak menyediakan basis data."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Kode hasil Lovable",
          "question": "Seorang founder non-teknis membuat prototipe di Lovable dan nanti akan menyerahkannya ke developer. Keunggulan Lovable mana yang paling relevan untuk rencana ini?",
          "options": [
            "Hasilnya berupa gambar desain statis yang nanti ditulis ulang oleh developer",
            "Hasilnya berupa kode React dan Tailwind biasa yang bisa disinkronkan ke GitHub",
            "Proyeknya hanya bisa dijalankan di Lovable, sehingga developer harus ikut memakainya",
            "Backend dan login langsung jadi tanpa perlu menyambungkan layanan lain apa pun"
          ],
          "correctAnswer": 1,
          "explanation": "Karena hasilnya kode proyek web biasa dengan sinkronisasi GitHub, developer bisa melanjutkannya tanpa terkunci. Untuk data dan login, Lovable perlu disambungkan ke layanan seperti Supabase."
        },
        "replica": {
          "title": "Cek Pemahaman: Pratinjau dan kode",
          "question": "Halaman sudah jadi dan Anda ingin melihat kode komponen di baliknya lalu menyalinnya. Kontrol mana di simulator yang dipakai?",
          "options": [
            "Chip contoh seperti SaaS, Edu LMS, atau Portfolio di bawah kolom prompt utama",
            "Pilihan mode Chat di kolom prompt",
            "Menu Solusi, Sumber daya, Harga, dan Keamanan di navigasi atas halaman",
            "Pengalih tampilan aplikasi dan kode di panel hasil, dengan tombol Salin"
          ],
          "correctAnswer": 3,
          "explanation": "Panel hasil bisa beralih antara aplikasi yang berjalan dan kode komponennya, lengkap dengan tombol Salin. Chip contoh hanya mengisi contoh prompt, dan mode Chat dipakai untuk berdiskusi, bukan menampilkan kode."
        },
        "prompting": {
          "title": "Cek Pemahaman: Revisi bertahap",
          "question": "Di landing page Anda, paket tengah di bagian harga ingin disorot dan bagian lain tidak boleh berubah. Prompt mana yang paling tepat?",
          "options": [
            "Di bagian harga, sorot paket tengah dengan label Paling Populer. Bagian lain jangan diubah.",
            "Perbaiki halaman ini supaya tampil lebih menarik dan lebih meyakinkan bagi calon pelanggan baru.",
            "Sorot paket tengah, ganti warna tema, tambah testimoni, dan rapikan footer sekaligus.",
            "Buat ulang seluruh landing page dari awal dengan bagian harga yang lebih menonjol."
          ],
          "correctAnswer": 0,
          "explanation": "Satu perubahan dengan batas yang jelas membuat hasilnya mudah ditelusuri. Prompt yang samar atau memuat banyak perubahan sekaligus meningkatkan risiko bagian lain ikut berubah."
        }
      }
    }
  },
  {
    "id": 27,
    "slug": "gamma",
    "title": "Pengenalan Gamma AI",
    "subtitle": "Mitra Desain AI untuk Presentasi, Dokumen, & Halaman Web",
    "icon": "Presentation",
    "badge": "AI Design & Presentation",
    "estimatedMinutes": 12,
    "content": {
      "overview": {
        "tagline": "Pembuat presentasi, dokumen, dan halaman web dari prompt, teks, atau file",
        "description": "Gamma membuat presentasi, dokumen, dan halaman web dengan bantuan AI. Anda bisa menulis prompt, menempel teks, atau mengimpor file dan URL, lalu Gamma menyusun isinya menjadi kartu dengan tata letak dan tema. Hasilnya bisa disunting lewat chat, dibagikan sebagai tautan, atau diekspor ke PDF dan PowerPoint.",
        "developer": "Gamma",
        "releaseYear": "2023 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Tiga cara memulai",
            "description": "Tulis prompt, tempel teks yang sudah ada, atau impor file dan URL sebagai bahan.",
            "icon": "FileText"
          },
          {
            "title": "Tata letak otomatis",
            "description": "Gamma menata teks, gambar, dan tema menjadi kartu, sehingga Anda tidak mengatur margin satu per satu.",
            "icon": "Sparkles"
          },
          {
            "title": "Revisi lewat chat",
            "description": "Minta perubahan seperti meringkas satu kartu, mengganti nada, atau menambah slide tanpa mengulang dari awal.",
            "icon": "Sliders"
          },
          {
            "title": "Bagikan dan ekspor",
            "description": "Bagikan sebagai tautan web, atau ekspor ke PDF dan PowerPoint. Hasil PowerPoint kadang perlu dirapikan.",
            "icon": "Share2"
          }
        ],
        "bestFor": [
          "Mengubah notulen rapat atau laporan menjadi presentasi yang ringkas",
          "Membuat materi kuliah, pitch, atau proposal dari outline dalam waktu singkat",
          "Menerbitkan dokumen atau halaman web sederhana tanpa tim desain"
        ],
        "uniqueCapabilities": [
          "Gamma Agent yang membantu menyusun konten dan meminta bahan bila belum dilampirkan",
          "Format berbasis kartu yang bisa digulir, bukan slide 16:9 kaku",
          "Galeri templat untuk pitch deck, laporan triwulan, dan materi kuliah"
        ]
      },
      "interactiveReplica": {
        "llmName": "Gamma AI Simulator",
        "badgeText": "AI Design Agent",
        "themeColor": "from-blue-700 via-indigo-600 to-[#0e44b8]",
        "initialPrompt": "Ubah catatan rapat saya menjadi presentasi 8 kartu untuk tim: ringkasan, keputusan, tugas dan penanggung jawab, serta langkah berikutnya.",
        "simulatedResponse": "Saya belum melihat catatan rapatnya. Tempel teks catatan atau unggah filenya, lalu saya susun menjadi 8 kartu: ringkasan, keputusan, tugas dengan penanggung jawab, dan langkah berikutnya.",
        "hotspots": [
          {
            "id": "gamma-guide-1",
            "x": 0,
            "y": 0,
            "title": "Buat dengan AI",
            "description": "Pilih cara memulai: tempel teks, buat dari templat, atau impor file atau URL.",
            "tag": "Mulai"
          },
          {
            "id": "gamma-guide-2",
            "x": 0,
            "y": 0,
            "title": "Galeri templat",
            "description": "Telusuri templat seperti Pitch Deck Startup, Laporan Bisnis Triwulan, dan Materi Kuliah.",
            "tag": "Templat"
          },
          {
            "id": "gamma-guide-3",
            "x": 0,
            "y": 0,
            "title": "Gamma Agent",
            "description": "Buat konten lewat percakapan, termasuk melampirkan catatan rapat atau teks sebagai bahan.",
            "tag": "Agent"
          },
          {
            "id": "gamma-guide-4",
            "x": 0,
            "y": 0,
            "title": "Tata letak otomatis",
            "description": "Gamma menyusun isi menjadi presentasi, dokumen, atau halaman web.",
            "tag": "Hasil"
          },
          {
            "id": "gamma-guide-5",
            "x": 0,
            "y": 0,
            "title": "Navigasi atas",
            "description": "Menu Produk, Solusi, Tentang, dan Harga, serta tombol Masuk dan Mulai gratis.",
            "tag": "Menu"
          }
        ]
      },
      "promptingGuide": {
        "llmName": "Gamma",
        "summary": "Cara memberi Gamma bahan dan arahan yang jelas: tujuan, audiens, jumlah kartu, dan format keluaran.",
        "bestPractices": [
          "Lampirkan bahan asli seperti catatan, outline, atau file agar isi tidak dikarang.",
          "Sebut tujuan, audiens, dan jumlah kartu di prompt pertama.",
          "Revisi per kartu atau per bagian lewat chat, bukan membuat ulang seluruhnya.",
          "Periksa semua angka dan nama sebelum dibagikan, lalu cek tampilan hasil ekspor PowerPoint."
        ],
        "tips": [
          {
            "title": "Dari notulen ke presentasi",
            "featureName": "Gamma Agent",
            "badge": "Rapat",
            "promptExample": "Dari notulen rapat terlampir, buat presentasi 8 kartu untuk tim operasional: ringkasan, 3 keputusan, tugas beserta penanggung jawab dan tenggat, risiko, langkah berikutnya. Jangan menambah fakta di luar notulen.",
            "explanation": "Bahan, jumlah kartu, audiens, dan larangan menambah fakta membuat hasil tetap sesuai catatan.",
            "proTip": "Bila Agent meminta bahan, tempel teks notulen atau unggah filenya, lalu kirim ulang instruksi yang sama."
          },
          {
            "title": "Pitch deck dari outline",
            "featureName": "Tempel teks",
            "badge": "Pitch",
            "promptExample": "Gunakan outline berikut untuk pitch deck investor 10 kartu: masalah, solusi, pasar, model bisnis, traksi, tim, kebutuhan dana. Nada lugas, satu pesan utama per kartu. Outline: [tempel di sini]",
            "explanation": "Pilihan Tempel teks mempertahankan struktur Anda, dan instruksi satu pesan per kartu mencegah kartu terlalu padat.",
            "proTip": "Isi angka traksi sendiri sebelum menyebar, karena Gamma tidak tahu data perusahaan Anda."
          },
          {
            "title": "Revisi lewat chat",
            "featureName": "Edit dengan AI",
            "badge": "Revisi",
            "promptExample": "Pada kartu 4, ringkas jadi tiga poin masing-masing maksimal 12 kata, lalu ganti nadanya menjadi lebih formal. Kartu lain jangan diubah.",
            "explanation": "Menyebut kartu, batas panjang, dan larangan mengubah bagian lain membuat revisi tepat sasaran.",
            "proTip": "Revisi satu kartu dulu, lalu terapkan gaya yang sama ke kartu lain bila hasilnya cocok."
          },
          {
            "title": "Materi kuliah",
            "featureName": "Templat",
            "badge": "Edukasi",
            "promptExample": "Buat materi kuliah 12 kartu tentang dasar-dasar analisis laporan keuangan untuk mahasiswa semester 3. Tiap bagian diawali pertanyaan pemantik, diakhiri satu contoh sederhana dengan angka.",
            "explanation": "Jenjang audiens dan pola tiap bagian membuat materi sesuai kelas.",
            "proTip": "Pilih templat Materi Kuliah di galeri, lalu sesuaikan tema agar konsisten."
          }
        ]
      },
      "quiz": [
        {
          "id": "q27-1",
          "question": "Anda meminta Gamma Agent membuat presentasi dari catatan rapat, tetapi belum melampirkannya. Respons yang wajar?",
          "options": [
            "Agent mengarang isi rapat agar presentasi tetap jadi",
            "Agent menolak tugas dan menutup sesi",
            "Agent meminta Anda menempel catatan atau mengunggah file dulu",
            "Agent mengambil catatan dari email Anda otomatis"
          ],
          "correctAnswer": 2,
          "explanation": "Tanpa bahan sumber, isi presentasi tidak bisa akurat. Karena itu meminta bahan lebih dulu adalah perilaku yang benar."
        },
        {
          "id": "q27-2",
          "question": "Anda sudah punya outline rapi dan ingin strukturnya dipertahankan. Cara memulai yang paling pas?",
          "options": [
            "Tempel teks outline di Gamma",
            "Mulai dari prompt satu kalimat",
            "Impor file kosong sebagai bahan lalu minta Gamma menyusunnya",
            "Pilih templat pitch deck lalu isi manual satu per satu"
          ],
          "correctAnswer": 0,
          "explanation": "Opsi tempel teks memakai struktur yang sudah Anda tulis. Prompt singkat membuat Gamma menyusun ulang sendiri, dan templat atau impor kosong tidak membawa outline Anda."
        },
        {
          "id": "q27-3",
          "question": "Mana prompt yang paling baik untuk presentasi kepada manajemen?",
          "options": [
            "Buat presentasi yang bagus dan meyakinkan untuk bos besar.",
            "Presentasi hasil kuartal ini, secukupnya saja.",
            "Tolong rapikan semuanya dan buat terlihat profesional.",
            "Buat 7 kartu untuk direksi: ringkasan hasil kuartal, 3 temuan utama, risiko, rekomendasi, dan keputusan yang diminta."
          ],
          "correctAnswer": 3,
          "explanation": "Prompt yang baik menyebut audiens, jumlah kartu, dan isi tiap bagian."
        },
        {
          "id": "q27-4",
          "question": "Kartu 3 terlalu padat. Cara revisi yang tepat?",
          "options": [
            "Buat ulang seluruh presentasi dari nol",
            "Minta lewat chat meringkas kartu 3 menjadi tiga poin tanpa mengubah kartu lain",
            "Perkecil font di semua kartu",
            "Hapus kartu 3 tanpa pengganti"
          ],
          "correctAnswer": 1,
          "explanation": "Revisi terarah per kartu menjaga bagian lain tetap utuh."
        },
        {
          "id": "q27-5",
          "question": "Anda mengekspor ke PowerPoint dan tata letaknya sedikit bergeser. Apa penyebab yang paling masuk akal?",
          "options": [
            "Ekspor selalu menurunkan kualitas gambar sehingga tata letak ikut berubah",
            "Tema Gamma tidak bisa dibawa ke PowerPoint sehingga harus dibuat ulang",
            "Gamma memakai format kartu yang berbeda dari slide 16:9 biasa, jadi hasil ekspor perlu dirapikan",
            "Versi PowerPoint di komputer Anda terlalu lama untuk membuka file hasil ekspor"
          ],
          "correctAnswer": 2,
          "explanation": "Perbedaan format kartu dan slide wajar menimbulkan penyesuaian setelah ekspor."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Notulen ke presentasi",
          "question": "Anda punya notulen rapat panjang dan butuh presentasi ringkas untuk tim. Kemampuan Gamma mana yang paling sesuai?",
          "options": [
            "Gamma menulis ulang notulen menjadi slide 16:9 kaku yang tidak bisa direvisi lewat chat",
            "Gamma sudah mengetahui isi rapat Anda sehingga tidak perlu bahan apa pun",
            "Hasil presentasi hanya bisa dilihat di Gamma dan tidak bisa diekspor ke format lain",
            "Anda menempel teks atau impor file, lalu Gamma menatanya menjadi kartu secara otomatis"
          ],
          "correctAnswer": 3,
          "explanation": "Gamma bekerja dari bahan yang Anda berikan lalu menata kartunya sendiri. Hasilnya bisa dibagikan sebagai tautan atau diekspor ke PDF dan PowerPoint, dan formatnya berbasis kartu, bukan slide kaku."
        },
        "replica": {
          "title": "Cek Pemahaman: Gamma Agent",
          "question": "Di Gamma Agent Anda meminta catatan rapat diubah menjadi 8 kartu, tetapi tidak melampirkan apa pun. Apa yang paling mungkin terjadi?",
          "options": [
            "Agent mengarang isi rapat yang masuk akal lalu langsung membuat 8 kartu",
            "Agent meminta Anda menempel teks catatan atau mengunggah file",
            "Gamma membuka galeri templat dan memilihkan templat laporan triwulan untuk Anda",
            "Gamma membuat presentasi 8 kartu kosong tanpa isi sama sekali lalu menunggu"
          ],
          "correctAnswer": 1,
          "explanation": "Gamma Agent meminta bahan bila belum dilampirkan, sehingga isi kartu berasal dari catatan Anda, bukan karangan. Setelah bahan masuk, instruksi yang sama bisa dikirim ulang."
        },
        "prompting": {
          "title": "Cek Pemahaman: Revisi per kartu",
          "question": "Kartu 4 terlalu padat, sedangkan kartu lain sudah baik. Prompt revisi mana yang paling tepat?",
          "options": [
            "Buat ulang seluruh presentasi dengan teks yang lebih singkat di semua kartu.",
            "Tambahkan kartu baru setelah kartu 4 berisi penjelasan yang lebih lengkap.",
            "Pada kartu 4, ringkas jadi tiga poin maksimal 12 kata. Kartu lain tetap.",
            "Kartu ini terlalu padat, tolong perbaiki supaya lebih enak dibaca oleh audiens."
          ],
          "correctAnswer": 2,
          "explanation": "Menyebut kartu, batas panjang, dan larangan mengubah bagian lain membuat revisi tepat sasaran. Membuat ulang seluruhnya berisiko mengubah kartu yang sudah baik."
        }
      }
    }
  },
  {
    "id": 28,
    "slug": "manus",
    "title": "Pengenalan Manus AI",
    "subtitle": "AI Agent Otonom untuk Tugas Kompleks & Eksekusi Bertahap",
    "icon": "Bot",
    "badge": "Autonomous AI Agent",
    "estimatedMinutes": 15,
    "content": {
      "overview": {
        "tagline": "Agent AI yang merencanakan lalu mengerjakan tugas multi-langkah sampai ada hasil jadi",
        "description": "Manus adalah agent AI umum. Anda memberi tugas, lalu ia menyusun rencana dan mengerjakannya di lingkungan komputer virtual di cloud, termasuk menjelajah web, menulis kode, dan membuat berkas. Hasilnya berupa laporan, slide, situs web, atau analisis data yang bisa Anda periksa dan revisi. Meta mengumumkan akuisisi Manus pada akhir Desember 2025.",
        "developer": "Manus",
        "releaseYear": "2025 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Rencana dan Eksekusi Bertahap",
            "description": "Memecah tugas menjadi langkah, menjalankannya satu per satu, dan menampilkan progres di log.",
            "icon": "Terminal"
          },
          {
            "title": "Beragam Jenis Hasil",
            "description": "Menghasilkan laporan riset, slide, situs web, dan analisis data dari satu antarmuka tugas.",
            "icon": "Layout"
          },
          {
            "title": "Lampiran sebagai Konteks",
            "description": "Dokumen dan spreadsheet yang Anda unggah dipakai sebagai bahan kerja, bukan sekadar referensi.",
            "icon": "Paperclip"
          },
          {
            "title": "Revisi di Tugas yang Sama",
            "description": "Anda bisa memberi instruksi lanjutan setelah hasil muncul tanpa memulai dari nol.",
            "icon": "Code2"
          }
        ],
        "bestFor": [
          "Riset kompetitor atau pasar yang butuh banyak sumber dan hasil berupa laporan",
          "Draf slide rapat dari bahan mentah seperti catatan dan spreadsheet",
          "Prototipe situs web atau game sederhana untuk divalidasi sebelum dibangun serius"
        ],
        "uniqueCapabilities": [
          "Log langkah yang memperlihatkan apa yang sedang dikerjakan agent",
          "Wide Research untuk tugas dengan banyak item serupa yang dikerjakan paralel",
          "Hasil berupa berkas jadi yang bisa diunduh, bukan hanya teks di obrolan"
        ]
      },
      "interactiveReplica": {
        "llmName": "Manus AI Simulator",
        "badgeText": "Autonomous Agent",
        "themeColor": "from-slate-900 via-purple-900 to-indigo-950",
        "initialPrompt": "Beri tugas atau tanyakan apa saja",
        "simulatedResponse": "Saya akan memecah tugas Anda menjadi beberapa langkah, mengerjakannya satu per satu, lalu menyerahkan hasilnya di panel kanan.",
        "hotspots": [
          {
            "id": "manus-guide-1",
            "x": 0,
            "y": 0,
            "title": "Kolom Tugas dan Lampiran",
            "description": "Tulis tugas lengkap di sini. Unggah berkas bila agent perlu data atau bahan tertentu.",
            "tag": "Input"
          },
          {
            "id": "manus-guide-2",
            "x": 0,
            "y": 0,
            "title": "Pintasan Jenis Tugas",
            "description": "Tombol seperti buat slide, bangun situs web, analisis data, dan tulis laporan. Pakai sebagai titik awal, lalu tambahkan detail Anda.",
            "tag": "Pintasan"
          },
          {
            "id": "manus-guide-3",
            "x": 0,
            "y": 0,
            "title": "Log Langkah",
            "description": "Daftar langkah yang sedang atau sudah dikerjakan. Periksa di sini bila hasil menyimpang dari yang Anda maksud.",
            "tag": "Transparansi"
          },
          {
            "id": "manus-guide-4",
            "x": 0,
            "y": 0,
            "title": "Hasil Kerja",
            "description": "Panel hasil berisi judul, temuan utama, dan langkah lanjutan. Periksa angka dan sumber sebelum dipakai.",
            "tag": "Output"
          },
          {
            "id": "manus-guide-5",
            "x": 0,
            "y": 0,
            "title": "Tugas Baru dan Navigasi",
            "description": "Mulai tugas baru untuk topik berbeda agar konteks tidak bercampur, dan buka menu produk dari sini.",
            "tag": "Menu"
          }
        ]
      },
      "promptingGuide": {
        "llmName": "Manus AI",
        "summary": "Manus bekerja paling baik bila tugas punya tujuan, bahan, dan bentuk hasil yang jelas.",
        "bestPractices": [
          "Tulis tujuan, audiens, dan format hasil yang diinginkan dalam satu prompt.",
          "Unggah data atau dokumen sumber, dan sebut bagian mana yang harus dipakai.",
          "Pecah tugas besar menjadi tahap, lalu periksa hasil tiap tahap lewat log dan revisi lanjutan.",
          "Minta tautan sumber untuk klaim penting, lalu cek sendiri sebelum dipakai."
        ],
        "tips": [
          {
            "title": "Riset Kompetitor",
            "featureName": "Riset Mendalam",
            "badge": "Riset",
            "promptExample": "Riset 5 kompetitor aplikasi kasir untuk warung dan UMKM di Indonesia. Bandingkan harga, fitur utama, dan ulasan pengguna dalam satu tabel, lalu tulis rekomendasi untuk pemilik warung dalam satu halaman. Cantumkan tautan sumber.",
            "explanation": "Prompt menyebut jumlah objek, kriteria perbandingan, bentuk hasil, dan pembaca, sehingga agent tidak perlu menebak.",
            "proTip": "Buka beberapa tautan sumber secara acak untuk memastikan angka di tabel sesuai."
          },
          {
            "title": "Slide dari Bahan Mentah",
            "featureName": "Buat Slide",
            "badge": "Presentasi",
            "promptExample": "Buat 8 slide untuk rapat evaluasi kuartal dengan manajer. Pakai data penjualan di berkas terlampir. Struktur: ringkasan, tiga temuan utama dengan grafik, masalah, dan tiga usulan tindakan. Bahasa Indonesia, gaya singkat.",
            "explanation": "Lampiran menjadi sumber angka, dan struktur slide yang Anda tentukan mencegah hasil yang melebar.",
            "proTip": "Minta revisi per slide lewat pesan lanjutan, misalnya 'ganti slide 4 dengan perbandingan bulan ke bulan'."
          },
          {
            "title": "Prototipe Situs Web",
            "featureName": "Bangun Situs Web",
            "badge": "Web",
            "promptExample": "Buat situs satu halaman untuk kursus fotografi ponsel di Bandung. Isi: hero dengan tombol daftar, jadwal tiga kelas, harga, dan tanya jawab. Warna hangat, tampil baik di ponsel. Tanpa form pembayaran.",
            "explanation": "Menyebut halaman, isi, gaya, dan batasan membuat hasil bisa langsung dinilai.",
            "proTip": "Buka hasilnya di ponsel dan klik semua tombol sendiri sebelum menganggapnya selesai."
          },
          {
            "title": "Analisis Data Lampiran",
            "featureName": "Analisis Data",
            "badge": "Data",
            "promptExample": "Analisis berkas penjualan terlampir. Cari 3 produk dengan penurunan terbesar dalam 3 bulan terakhir, jelaskan kemungkinan penyebab dari data, dan tandai asumsi yang Anda buat.",
            "explanation": "Meminta agent menandai asumsi membuat bagian yang perlu Anda verifikasi jadi terlihat.",
            "proTip": "Cek satu atau dua angka langsung di spreadsheet asli."
          },
          {
            "title": "Riset Banyak Item",
            "featureName": "Wide Research",
            "badge": "Riset Luas",
            "promptExample": "Kumpulkan profil singkat 20 startup edutech Asia Tenggara: tahun berdiri, model bisnis, dan pendanaan terakhir yang dipublikasikan. Satu baris per perusahaan dalam tabel. Tulis 'tidak ditemukan' bila data tidak ada.",
            "explanation": "Tugas dengan banyak item serupa cocok dikerjakan paralel. Instruksi 'tidak ditemukan' mengurangi risiko data karangan.",
            "proTip": "Periksa baris yang berisi angka pendanaan, karena bagian ini paling sering salah."
          }
        ]
      },
      "quiz": [
        {
          "id": "q28-1",
          "question": "Anda ingin membandingkan harga dan fitur 6 aplikasi akuntansi dari banyak situs resmi, lalu menerima tabel jadi. Mengapa Manus lebih cocok daripada chatbot biasa?",
          "options": [
            "Manus dapat merencanakan beberapa langkah, membuka sumber, dan menyusun hasil akhir dalam satu tugas.",
            "Manus menyimpan data harga semua aplikasi akuntansi sehingga tidak perlu membuka situs lagi.",
            "Manus menjamin angka di tabel benar karena setiap langkahnya tercatat di log.",
            "Chatbot biasa hanya menjawab dari ingatan model sehingga tabel harus Anda susun sendiri."
          ],
          "correctAnswer": 0,
          "explanation": "Nilai Manus ada pada eksekusi multi-langkah. Log langkah membantu pemeriksaan, tetapi tidak menjamin hasilnya bebas salah."
        },
        {
          "id": "q28-2",
          "question": "Manakah prompt yang paling siap dikerjakan agent?",
          "options": [
            "Buatkan presentasi penjualan yang bagus dan mudah dipahami oleh seluruh tim.",
            "Presentasi penjualan, mohon dibuat sesuai pengetahuan Anda dan terserah isinya.",
            "Buat 6 slide untuk rapat tim, pakai data terlampir, tiga temuan utama dengan grafik, dan tutup dengan usulan tindakan.",
            "Presentasi penjualan 6 slide, bikin sebaik mungkin dan lengkap."
          ],
          "correctAnswer": 2,
          "explanation": "Prompt yang baik menyebut jumlah slide, sumber data, struktur, dan tujuan. Kata seperti 'bagus' tidak bisa dikerjakan secara terukur."
        },
        {
          "id": "q28-3",
          "question": "Laporan Manus memuat angka pangsa pasar yang tampak janggal. Langkah paling tepat adalah...",
          "options": [
            "Menyalin angka ke laporan resmi karena sudah dibuat agent.",
            "Menghapus seluruh tugas dan tidak memakai agent lagi.",
            "Membiarkan angka itu dan menambahkan catatan bahwa agent sudah memeriksanya.",
            "Meminta sumber angka, membukanya, lalu memperbaiki laporan bila tidak cocok."
          ],
          "correctAnswer": 3,
          "explanation": "Agent bisa salah mengutip atau menyimpulkan. Memeriksa sumber adalah cara yang realistis, bukan menolak atau menerima mentah-mentah."
        },
        {
          "id": "q28-4",
          "question": "Hasil slide sudah 80 persen sesuai, hanya slide 4 yang perlu diganti. Cara paling efisien?",
          "options": [
            "Menghapus tugas dan menulis prompt baru dari awal.",
            "Mengirim pesan lanjutan di tugas yang sama yang menyebut slide 4 dan isi penggantinya.",
            "Membuka tugas baru tanpa menyebut slide sebelumnya.",
            "Mengedit manual semua slide tanpa menyentuh agent."
          ],
          "correctAnswer": 1,
          "explanation": "Konteks tugas masih tersimpan di tugas yang sama, jadi instruksi lanjutan yang spesifik menghemat waktu dibanding mengulang."
        },
        {
          "id": "q28-5",
          "question": "Untuk apa log langkah di Manus paling berguna?",
          "options": [
            "Menghitung biaya per slide yang dihasilkan agent.",
            "Menyimpan salinan semua berkas yang pernah Anda unggah.",
            "Melihat apakah agent mengambil jalur yang salah sehingga Anda bisa mengoreksi lebih awal.",
            "Menggantikan kebutuhan memeriksa hasil akhir."
          ],
          "correctAnswer": 2,
          "explanation": "Log memperlihatkan proses, sehingga kesalahan arah terdeteksi. Ia tidak menggantikan pemeriksaan hasil akhir."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Agent dan hasil jadi",
          "question": "Anda butuh perbandingan harga dan fitur 5 kompetitor dalam bentuk laporan siap baca. Mengapa Manus lebih cocok untuk tugas ini daripada chatbot biasa?",
          "options": [
            "Ia menyusun rencana, menjelajah web, lalu menyerahkan berkas laporan dengan log langkah",
            "Ia menjawab dari pengetahuan internal tanpa menjelajah sehingga hasilnya tidak perlu dicek",
            "Ia hanya menghasilkan teks di obrolan yang harus Anda susun sendiri menjadi laporan",
            "Ia mengerjakan satu langkah per pesan sehingga Anda yang menentukan langkah berikutnya"
          ],
          "correctAnswer": 0,
          "explanation": "Manus memecah tugas multi-langkah dan menyerahkan hasil berupa berkas, dengan log yang memperlihatkan prosesnya. Hasilnya tetap perlu Anda periksa, terutama angka dan sumber."
        },
        "replica": {
          "title": "Cek Pemahaman: Log Langkah",
          "question": "Hasil riset dari Manus menyimpang dari yang Anda maksud. Bagian simulator mana yang dibuka lebih dulu untuk mencari tahu di langkah mana penyimpangannya?",
          "options": [
            "Pintasan jenis tugas seperti buat slide dan tulis laporan di bawah kolom tugas",
            "Tombol Tugas Baru untuk memulai topik berbeda di bagian navigasi",
            "Log Langkah yang memuat langkah yang sedang atau sudah dikerjakan",
            "Judul dan temuan utama pada panel Hasil Kerja di sisi kanan"
          ],
          "correctAnswer": 2,
          "explanation": "Log Langkah memperlihatkan apa yang dikerjakan agent, sehingga penyimpangan bisa ditelusuri ke langkah tertentu. Pintasan hanya titik awal, Tugas Baru memulai konteks lain, dan panel hasil hanya menampilkan keluarannya."
        },
        "prompting": {
          "title": "Cek Pemahaman: Analisis data",
          "question": "Anda ingin Manus menganalisis penjualan dari berkas lampiran dan hasilnya perlu bisa diverifikasi. Prompt mana yang paling tepat?",
          "options": [
            "Analisis penjualan perusahaan saya dan beri kesimpulan terbaik.",
            "Analisis berkas terlampir, cari 3 produk yang turun paling besar dalam 3 bulan, dan tandai asumsi Anda.",
            "Analisis berkas terlampir, lalu pastikan semua kesimpulan benar sehingga saya tidak perlu mengecek lagi.",
            "Cari tren penjualan di internet dan bandingkan dengan perkiraan Anda tanpa memakai berkas."
          ],
          "correctAnswer": 1,
          "explanation": "Prompt ini menyebut bahan, kriteria, dan meminta asumsi ditandai sehingga bagian yang perlu diverifikasi terlihat. Prompt tanpa berkas atau yang menjanjikan kebenaran mutlak mengundang tebakan."
        }
      }
    }
  },
  {
    "id": 29,
    "slug": "notion-ai",
    "title": "Pengenalan Notion AI",
    "subtitle": "AI Workspace Assistant untuk Database, Penulisan & Analisis Dokumen",
    "icon": "Sparkles",
    "badge": "Workspace AI Assistant",
    "estimatedMinutes": 15,
    "content": {
      "overview": {
        "tagline": "Asisten AI di dalam Notion untuk menulis, menyunting, mengisi database, dan mencari informasi workspace",
        "description": "Notion AI bekerja langsung di halaman dan database Notion Anda. Anda bisa menyusun draf, memperbaiki teks terpilih, merangkum rapat, mengisi properti database otomatis, dan bertanya tentang isi workspace. Fitur seperti Notion Agent, AI Meeting Notes, dan Enterprise Search tersedia di paket Business dan Enterprise, sedangkan paket lain mendapat pemakaian percobaan terbatas.",
        "developer": "Notion Labs, Inc.",
        "releaseYear": "2023 - Sekarang",
        "keyAdvantages": [
          {
            "title": "Bekerja di Dalam Halaman",
            "description": "Draf, ringkasan, dan perbaikan teks muncul di halaman yang sedang Anda edit, tanpa pindah aplikasi.",
            "icon": "Layout"
          },
          {
            "title": "Penyuntingan Teks Terpilih",
            "description": "Pilih teks lalu perbaiki tulisan, ubah nada, perpanjang, persingkat, atau sederhanakan bahasanya.",
            "icon": "Edit3"
          },
          {
            "title": "Pencarian dan Tanya Jawab",
            "description": "Bertanya tentang isi workspace, dan lewat konektor juga ke aplikasi seperti Slack dan Google Drive.",
            "icon": "Search"
          },
          {
            "title": "Autofill Database",
            "description": "Mengisi properti database, misalnya ringkasan atau kategori, berdasarkan isi halaman tiap baris.",
            "icon": "Sparkles"
          }
        ],
        "bestFor": [
          "Tim yang sudah menyimpan dokumen, catatan rapat, dan proyek di Notion",
          "Merapikan dan menyunting draf tulisan tanpa menyalin ke aplikasi lain",
          "Mencari keputusan atau informasi lama yang tersebar di banyak halaman"
        ],
        "uniqueCapabilities": [
          "Hasil AI ditampilkan dengan pilihan terima, buang, atau coba lagi sebelum masuk ke halaman",
          "AI Meeting Notes untuk transkrip dan ringkasan rapat",
          "Enterprise Search lintas workspace dan aplikasi terhubung"
        ]
      },
      "interactiveReplica": {
        "llmName": "Notion AI Simulator",
        "badgeText": "Workspace AI",
        "themeColor": "from-slate-900 via-blue-900 to-indigo-950",
        "initialPrompt": "What do you want to build today?",
        "simulatedResponse": "Saya bisa menyusun draf, menyunting teks terpilih, atau membangun database. Sebutkan hasil yang Anda inginkan dan kolom yang dibutuhkan.",
        "hotspots": [
          {
            "id": "notion-guide-1",
            "x": 0,
            "y": 0,
            "title": "Halaman Kerja",
            "description": "Area dokumen tempat AI menulis dan menyunting langsung di dalam halaman Anda.",
            "tag": "Area Kerja"
          },
          {
            "id": "notion-guide-2",
            "x": 0,
            "y": 0,
            "title": "Draf Dokumen",
            "description": "Minta AI menyusun draf. Tinjau hasilnya, lalu terima, buang, atau coba lagi.",
            "tag": "Menulis"
          },
          {
            "id": "notion-guide-3",
            "x": 0,
            "y": 0,
            "title": "Sunting Teks Terpilih",
            "description": "Pilih teks lalu pakai opsi seperti perbaiki tulisan, koreksi ejaan dan tata bahasa, perpanjang, persingkat, ubah nada, atau sederhanakan bahasa.",
            "tag": "Menyunting"
          },
          {
            "id": "notion-guide-4",
            "x": 0,
            "y": 0,
            "title": "Database Baru",
            "description": "Hasil database bisa ditampilkan sebagai Table, Board, atau Timeline sesuai kebutuhan.",
            "tag": "Database"
          },
          {
            "id": "notion-guide-5",
            "x": 0,
            "y": 0,
            "title": "Pintasan Tugas",
            "description": "Tombol seperti rencanakan proyek, kelola tugas, kumpulkan masukan, lacak pipeline, dan jalankan kampanye sebagai titik awal.",
            "tag": "Pintasan"
          }
        ]
      },
      "promptingGuide": {
        "llmName": "Notion AI",
        "summary": "Notion AI memberi hasil terbaik bila Anda menyebut konteks halaman, kolom, atau nada yang Anda inginkan.",
        "bestPractices": [
          "Sebut kolom dan jenis data saat meminta database, bukan hanya topiknya.",
          "Pilih teks yang ingin diubah dulu, lalu gunakan opsi sunting yang paling spesifik.",
          "Tinjau hasil sebelum menerima, karena AI bisa salah memahami konteks.",
          "Saat bertanya ke workspace, sebut proyek dan periode agar jawabannya terarah."
        ],
        "tips": [
          {
            "title": "Database Tim",
            "featureName": "Pembuat Database",
            "badge": "Database",
            "promptExample": "Buat database tugas kampanye pemasaran dengan kolom: nama tugas, penanggung jawab, status (Belum, Berjalan, Selesai), tenggat, dan prioritas. Tampilkan sebagai Board berdasarkan status.",
            "explanation": "Menyebut kolom dan nilai status membuat skema langsung bisa dipakai tanpa banyak perbaikan.",
            "proTip": "Tambahkan 3 baris contoh agar Anda bisa menilai strukturnya sebelum dipakai tim."
          },
          {
            "title": "Ringkas Catatan Rapat",
            "featureName": "Ringkasan dan Tindakan",
            "badge": "Rapat",
            "promptExample": "Ringkas catatan rapat ini menjadi: keputusan, tindakan (siapa, apa, tenggat), dan hal yang belum diputuskan. Maksimal 150 kata.",
            "explanation": "Struktur yang jelas membuat ringkasan langsung bisa dibagikan ke tim.",
            "proTip": "Cocokkan nama penanggung jawab dengan catatan asli, karena AI bisa salah mengaitkan tugas."
          },
          {
            "title": "Ubah Nada Teks",
            "featureName": "Ubah Nada",
            "badge": "Menyunting",
            "promptExample": "Pilih paragraf email, lalu ubah nadanya menjadi profesional dan sopan untuk klien, tanpa mengubah angka atau tanggal.",
            "explanation": "Larangan mengubah angka dan tanggal menjaga isi tetap sama saat gaya berubah.",
            "proTip": "Bila hasil terlalu kaku, coba lagi dan tambahkan 'tetap ramah'."
          },
          {
            "title": "Isi Properti Otomatis",
            "featureName": "Autofill",
            "badge": "Database",
            "promptExample": "Isi properti Ringkasan dengan satu kalimat dari isi halaman, dan properti Kategori dengan salah satu: Riset, Desain, Operasional.",
            "explanation": "Opsi kategori yang dibatasi membuat hasil seragam dan mudah difilter.",
            "proTip": "Periksa beberapa baris dulu sebelum menerapkan ke seluruh database."
          },
          {
            "title": "Tanya Isi Workspace",
            "featureName": "Pencarian dan Tanya Jawab",
            "badge": "Pencarian",
            "promptExample": "Apa keputusan terakhir tim tentang harga paket di proyek Peluncuran Q3? Sebutkan halaman sumbernya.",
            "explanation": "Menyebut proyek dan meminta halaman sumber membuat jawaban bisa dicek.",
            "proTip": "Buka halaman sumber yang disebut sebelum menyebarkan jawabannya ke orang lain."
          }
        ]
      },
      "quiz": [
        {
          "id": "q29-1",
          "question": "Anda memilih satu paragraf email yang terlalu santai lalu ingin ubah nada tanpa mengubah isi. Pilihan paling tepat?",
          "options": [
            "Memilih paragraf itu dan memakai opsi ubah nada dengan instruksi menjaga angka dan tanggal.",
            "Meminta AI menulis ulang seluruh halaman dari nol.",
            "Memakai opsi persingkat saja.",
            "Menghapus paragraf dan menulis dari memori."
          ],
          "correctAnswer": 0,
          "explanation": "Opsi ubah nada pada teks terpilih mengubah gaya, sedangkan instruksi tambahan menjaga fakta tetap. Persingkat mengubah panjang, bukan nada."
        },
        {
          "id": "q29-2",
          "question": "Database tugas Anda punya kolom 'Ringkasan' yang kosong untuk 80 baris. Fitur yang paling efisien?",
          "options": [
            "Menyalin judul ke kolom Ringkasan.",
            "Menulis ringkasan manual untuk setiap baris.",
            "Memakai Autofill agar properti diisi dari isi halaman tiap baris.",
            "Menghapus kolom lalu merangkum semuanya di satu halaman terpisah"
          ],
          "correctAnswer": 2,
          "explanation": "Autofill mengisi properti berdasarkan isi halaman, lalu Anda memeriksanya. Menyalin judul tidak menghasilkan ringkasan."
        },
        {
          "id": "q29-3",
          "question": "Notion AI menghasilkan draf yang kurang pas. Apa langkah yang benar?",
          "options": [
            "Mengganti paket Notion agar hasilnya lebih baik",
            "Memindahkan draf ke halaman lain lalu menimpa halaman asli",
            "Menerimanya karena sudah ada di halaman.",
            "Memilih coba lagi atau buang, lalu memperjelas instruksi."
          ],
          "correctAnswer": 3,
          "explanation": "Hasil AI muncul dengan pilihan terima, buang, atau coba lagi. Instruksi yang lebih jelas biasanya memperbaiki hasil."
        },
        {
          "id": "q29-4",
          "question": "Mana prompt yang paling baik untuk membuat database proyek?",
          "options": [
            "Buat database proyek yang bagus, lengkap, dan mudah dipakai tim.",
            "Buat database proyek dengan kolom nama, PIC, status, tenggat, dan prioritas, tampil sebagai Board per status.",
            "Buat tabel untuk saya, kolomnya terserah dan tampilannya apa saja.",
            "Isi database dengan data proyek apa saja yang relevan."
          ],
          "correctAnswer": 1,
          "explanation": "Kolom dan tampilan yang disebut jelas membuat skema bisa langsung dipakai. Prompt lain meminta AI menebak."
        },
        {
          "id": "q29-5",
          "question": "Anda bertanya ke Notion AI tentang keputusan harga dan jawabannya terdengar meyakinkan. Langkah berikutnya?",
          "options": [
            "Langsung menyebarkan jawaban ke seluruh tim.",
            "Menanyakan pertanyaan sama tiga kali dan memakai jawaban yang paling sering muncul",
            "Meminta halaman sumber, lalu membukanya untuk memastikan jawabannya sesuai.",
            "Menambahkan halaman keputusan baru agar jawaban AI menjadi sumber resmi"
          ],
          "correctAnswer": 2,
          "explanation": "Jawaban yang meyakinkan belum tentu tepat. Memeriksa halaman sumber adalah cara cepat untuk memastikannya."
        }
      ],
      "checkpoints": {
        "overview": {
          "title": "Cek Pemahaman: Pencarian workspace",
          "question": "Tim Anda menyimpan keputusan di banyak halaman proyek Notion dan perlu menemukan keputusan lama. Kemampuan Notion AI mana yang relevan?",
          "options": [
            "Notion AI hanya bisa mencari di halaman yang sedang Anda buka, bukan di halaman lain milik tim",
            "Anda bisa bertanya tentang isi workspace, juga ke Slack dan Google Drive lewat konektor",
            "Notion AI langsung menerapkan jawabannya ke halaman tanpa perlu Anda tinjau terlebih dulu",
            "Semua fitur AI Notion tersedia penuh tanpa batas pemakaian di setiap paket berlangganan"
          ],
          "correctAnswer": 1,
          "explanation": "Notion AI menjawab pertanyaan tentang isi workspace dan, lewat konektor, aplikasi lain. Fitur seperti Enterprise Search ada di paket Business dan Enterprise, dan hasil AI tetap ditinjau dulu sebelum diterima."
        },
        "replica": {
          "title": "Cek Pemahaman: Draf Dokumen",
          "question": "Anda meminta AI menyusun draf dokumen dan hasilnya kurang pas. Apa yang bisa Anda lakukan di Notion AI?",
          "options": [
            "Memilih buang atau coba lagi sebelum hasilnya masuk ke halaman",
            "Menghapus draf secara manual karena sudah langsung tersimpan permanen",
            "Menutup halaman agar AI otomatis membuat versi baru dengan sendirinya",
            "Menerima draf apa adanya karena tidak ada pilihan lain yang tersedia"
          ],
          "correctAnswer": 0,
          "explanation": "Hasil AI ditampilkan dengan pilihan terima, buang, atau coba lagi, jadi draf yang kurang pas tidak perlu masuk ke halaman. Anda juga bisa memperbaikinya dengan instruksi yang lebih spesifik."
        },
        "prompting": {
          "title": "Cek Pemahaman: Membuat database",
          "question": "Anda meminta Notion AI membuat database tugas kampanye. Prompt mana yang paling tepat?",
          "options": [
            "Buat database untuk kampanye pemasaran yang bagus, lengkap, dan siap dipakai oleh seluruh tim kami.",
            "Buat database tugas dengan kolom sebanyak mungkin supaya tidak ada informasi yang terlewat.",
            "Buat halaman berisi daftar tugas kampanye pemasaran dalam bentuk paragraf panjang yang mengalir.",
            "Buat database tugas dengan kolom nama, penanggung jawab, status (Belum, Berjalan, Selesai), tenggat."
          ],
          "correctAnswer": 3,
          "explanation": "Menyebut kolom dan nilai status membuat skema langsung bisa dipakai. Permintaan yang hanya menyebut topik atau meminta kolom sebanyak mungkin menghasilkan struktur yang harus dirombak."
        }
      }
    }
  }
];
