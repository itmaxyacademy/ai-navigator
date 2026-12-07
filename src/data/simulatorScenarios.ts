export interface MatrixOption {
  id: string;
  label: string;
  isOptimal: boolean;
  outputPreview: string;
  feedback: string;
}

export interface MatrixScenario {
  id: string;
  title: string;
  inputSummary: string;
  sanitizedVersion?: string;
  questionPrompt: string;
  options: MatrixOption[];
}

export interface ModuleMatrixConfig {
  moduleId: number;
  labTitle: string;
  labSubtitle: string;
  scenarios: MatrixScenario[];
}

/** Modules focused on conceptual classification/decision case studies rather than a tool playground. */
export const CASE_STUDY_MODULE_IDS = new Set([1, 3, 4, 5, 8, 19, 20]);

export function isCaseStudyModule(moduleId: number): boolean {
  return CASE_STUDY_MODULE_IDS.has(moduleId);
}

export const MATRIX_LAB_CONFIGS: Record<number, ModuleMatrixConfig> = {
  1: {
    moduleId: 1,
    labTitle: 'Latihan Klasifikasi Studi Kasus',
    labSubtitle: 'Modul 1 berfokus pada kerangka sejarah AI. Uji pemahaman Anda dengan mengelompokkan kasus nyata berikut.',
    scenarios: [
      {
        id: 'm1-s1',
        title: 'Kasus 1: Filter Spam Kotak Masuk Email',
        inputSummary: 'Sistem memindai email masuk dan memindahkan pesan promosi mencurigakan ke folder Spam berdasarkan pola historis.',
        questionPrompt: 'Termasuk kategori AI manakah fitur ini?',
        options: [
          {
            id: 'a',
            label: 'AI Prediktif / Klasifikasi Klasik',
            isOptimal: true,
            outputPreview: 'Kategori: Spam (probabilitas 94%) -> dipindahkan ke folder Spam.',
            feedback: 'Tepat. Filter spam mengklasifikasi data yang sudah ada ke dalam label tetap, bukan menghasilkan teks atau gambar baru.',
          },
          {
            id: 'b',
            label: 'AI Generatif',
            isOptimal: false,
            outputPreview: 'Klasifikasi kurang tepat: sistem tidak menyusun konten email baru.',
            feedback: 'Kurang tepat. Sistem tidak menulis email baru, melainkan memberi skor klasifikasi pada pesan masuk.',
          },
        ],
      },
      {
        id: 'm1-s2',
        title: 'Kasus 2: Pembuat Draf Balasan Keluhan Pelanggan',
        inputSummary: 'Staf layanan pelanggan memasukkan poin kronologi singkat, lalu sistem menyusun draf email empatik 2 paragraf.',
        questionPrompt: 'Termasuk kategori AI manakah fitur ini?',
        options: [
          {
            id: 'a',
            label: 'AI Prediktif / Klasifikasi Klasik',
            isOptimal: false,
            outputPreview: 'Klasifikasi kurang tepat: draf email berisi rangkaian kalimat baru.',
            feedback: 'Kurang tepat. Sistem menghasilkan teks baru yang kontekstual, bukan sekadar memilih label kategori.',
          },
          {
            id: 'b',
            label: 'AI Generatif (LLM Berbasis Transformer)',
            isOptimal: true,
            outputPreview: 'Draf email balasan sopan selesai disusun untuk ditinjau staf.',
            feedback: 'Benar. Menyusun kalimat baru dari instruksi adalah ciri utama AI generatif.',
          },
        ],
      },
      {
        id: 'm1-s3',
        title: 'Kasus 3: Deteksi Transaksi Fraud Kartu Debit & E-Wallet',
        inputSummary: 'Bank menilai apakah transaksi pukul 02.00 dini hari di luar kota sesuai pola belanja pemilik rekening.',
        questionPrompt: 'Termasuk kategori AI manakah fitur ini?',
        options: [
          {
            id: 'a',
            label: 'AI Prediktif / Klasifikasi Risiko',
            isOptimal: true,
            outputPreview: 'Skor anomali 0.89 -> kirim kode OTP konfirmasi ke pemilik kartu.',
            feedback: 'Tepat. Sistem menghitung probabilitas anomali berdasarkan pola historis transaksi.',
          },
          {
            id: 'b',
            label: 'AI Generatif',
            isOptimal: false,
            outputPreview: 'Kurang tepat: deteksi fraud bukan pembuatan konten kreatif.',
            feedback: 'Kurang tepat. Menilai skor risiko transaksi tidak menghasilkan media baru.',
          },
        ],
      },
    ],
  },
  3: {
    moduleId: 3,
    labTitle: 'Simulator Audit 4 Sifat & Kepercayaan Terkalibrasi',
    labSubtitle: 'Uji skenario tugas berisiko jebakan untuk membandingkan hasil tanpa mitigasi vs sesudah mitigasi.',
    scenarios: [
      {
        id: 'm3-s1',
        title: 'Skenario 1: Cek Tarif Resmi Regulasi Terbaru Hari Ini',
        inputSummary: 'Prompt tanpa sumber: "Sebutkan nomor peraturan dan tarif pajak terbaru yang terbit bulan ini."',
        questionPrompt: 'Pilih tingkat kepercayaan dan langkah mitigasi yang tepat:',
        options: [
          {
            id: 'a',
            label: 'Langsung percaya jawaban pertama tanpa sumber',
            isOptimal: false,
            outputPreview: 'Output Jebakan (Tanpa Mitigasi): "Berdasarkan PMK No. 999/2026 (fiktif), tarifnya 7,5%..."',
            feedback: 'Gagal (Batas Pengetahuan): Tanpa akses web atau dokumen acuan, sifat prediksi kata mendorong AI mengarang nomor peraturan agar terdengar meyakinkan.',
          },
          {
            id: 'b',
            label: 'Aktifkan Grounding / Lampirkan PDF resmi + instruksi "katakan tidak tahu jika tidak ada"',
            isOptimal: true,
            outputPreview: 'Output Terverifikasi: Mengutip pasal persis dari dokumen PDF terlampir disertai kutipan sumber.',
            feedback: 'Tepat (Kepercayaan Terukur): Batas pengetahuan diatasi dengan memberi dokumen sumber yang bisa dicek.',
          },
        ],
      },
      {
        id: 'm3-s2',
        title: 'Skenario 2: Ringkas Laporan 80 Halaman + Ekstrak JSON Ketat',
        inputSummary: 'Prompt tunggal mengirim seluruh 80 halaman plus 8 aturan format sekaligus.',
        questionPrompt: 'Bagaimana mencegah obrolan penuh dan format instruksi berantakan?',
        options: [
          {
            id: 'a',
            label: 'Pecah per bab, taruh aturan utama di awal & akhir prompt (front-loading), lalu validasi skema JSON di tahap akhir',
            isOptimal: true,
            outputPreview: 'Output Terverifikasi: Efek "Lost in the Middle" terhindari; setiap bagian diringkas utuh dan JSON valid 100%.',
            feedback: 'Tepat: Memecah konteks dan meletakkan instruksi penting di awal/akhir mencegah penurunan akurasi di bagian tengah dokumen panjang.',
          },
          {
            id: 'b',
            label: 'Tambahkan kalimat "wajib akurat 100%" dalam huruf besar di chat yang sama',
            isOptimal: false,
            outputPreview: 'Output Jebakan: Bab 3-5 tetap terlewat dan beberapa tanda kutip JSON rusak.',
            feedback: 'Kurang tepat: Huruf kapital tidak memperbesar batas perhatian context window atau memperbaiki struktur JSON.',
          },
        ],
      },
      {
        id: 'm3-s3',
        title: 'Skenario 3: Hitung Pajak Progresif 120 Karyawan dari Teks Bebas',
        inputSummary: 'Meminta chatbot menghitung langsung angka PPh total hanya lewat tebakan teks.',
        questionPrompt: 'Pilih langkah mitigasi untuk sifat prediksi kata demi kata:',
        options: [
          {
            id: 'a',
            label: 'Minta AI menulis rumus spreadsheet / kode hitungan yang dijalankan kalkulator program pasti',
            isOptimal: true,
            outputPreview: 'Output Terverifikasi: AI menghasilkan rumus Excel/Python yang dapat diaudit dan dihitung presisi.',
            feedback: 'Tepat: LLM unggul menyusun rumus logika, sedangkan perhitungan aritmetika presisi diserahkan ke kalkulator/kode.',
          },
          {
            id: 'b',
            label: 'Biarkan AI menjumlahkan ratusan angka langsung di teks jawaban',
            isOptimal: false,
            outputPreview: 'Output Jebakan: Angka akhir meleset Rp 1,4 juta karena prediksi token bukan kalkulator.',
            feedback: 'Berisiko: Prediksi kata demi kata rentan salah hitung pada rangkaian angka panjang.',
          },
        ],
      },
    ],
  },
  4: {
    moduleId: 4,
    labTitle: 'Simulator Triase Data & Kepatuhan Regulasi Indonesia',
    labSubtitle: 'Pindai risiko UU PDP (UU No. 27/2022), UU ITE (UU No. 1/2024), dan SE Menkominfo No. 9/2023 sebelum mengirim prompt.',
    scenarios: [
      {
        id: 'm4-s1',
        title: 'Prompt 1: Analisis Gaji & NIK Karyawan di Akun AI Publik Gratis',
        inputSummary: 'Draf: "Analisis daftar gaji ini: Budi Santoso (NIK 3275011205900001), gaji Rp 12.000.000..."',
        sanitizedVersion: 'Versi Tersanitasi: "Analisis tabel teranonim ini: [Staf-01], Level Senior, gaji Rp 12.000.000, tunjangan Rp 1.500.000..."',
        questionPrompt: 'Apa status risiko dan tindakan patuh UU PDP yang benar?',
        options: [
          {
            id: 'a',
            label: 'Berisiko Tinggi (Dilarang di akun publik): Wajib anonimisasi nama & NIK menjadi kode samaran',
            isOptimal: true,
            outputPreview: 'Status: AMAN SETELAH SANITASI -> Gunakan [Staf-01] tanpa NIK atau nama lengkap.',
            feedback: 'Tepat (UU No. 27/2022 UU PDP): Data pribadi spesifik dan identitas diri tidak boleh dikirim ke layanan publik tanpa dasar hukum dan pengamanan.',
          },
          {
            id: 'b',
            label: 'Aman dikirim langsung karena tidak ada nomor rekening',
            isOptimal: false,
            outputPreview: 'Status: PELANGGARAN UU PDP -> NIK dan nama + gaji merupakan data pribadi teridentifikasi.',
            feedback: 'Keliru: Gabungan nama lengkap, NIK, dan rincian penghasilan adalah data pribadi yang dilindungi UU PDP.',
          },
        ],
      },
      {
        id: 'm4-s2',
        title: 'Prompt 2: Membuat Video Iklan Memakai Wajah & Suara Tokoh Publik Tanpa Izin',
        inputSummary: 'Draf: "Buat video AI menggunakan wajah dan suara presenter TV terkenal seolah memuji produk kami."',
        questionPrompt: 'Risiko hukum Indonesia apa yang dilanggar skenario ini?',
        options: [
          {
            id: 'a',
            label: 'Melanggar UU No. 1/2024 (UU ITE), UU PDP (data biometrik wajah/suara), dan prinsip transparansi SE Menkominfo 9/2023',
            isOptimal: true,
            outputPreview: 'Status: DILARANG -> Ganti konsep dengan karakter fiktif atau juru bicara resmi yang memberi izin tertulis.',
            feedback: 'Tepat: Rekayasa identitas (deepfake) untuk penipuan komersial berisiko pidana dan perdata di Indonesia.',
          },
          {
            id: 'b',
            label: 'Boleh saja asalkan di sudut video diberi font kecil',
            isOptimal: false,
            outputPreview: 'Status: RISIKO HUKUM TINGGI -> Tetap menyesatkan konsumen dan melanggar hak identitas.',
            feedback: 'Salah: Memakai wajah dan suara orang nyata untuk klaim dukungan palsu tanpa izin tetap melanggar hukum.',
          },
        ],
      },
      {
        id: 'm4-s3',
        title: 'Prompt 3: Audit Vendor AI "Etis & Aman" Sebelum Kontrak Kantor',
        inputSummary: 'Vendor menempelkan badge "100% Ethical AI" di brosur, tetapi menolak menjelaskan lokasi penyimpanan data atau membuka audit bias pihak ketiga.',
        questionPrompt: 'Apa diagnosis dan langkah Evaluasi 4 Tahap yang tepat?',
        options: [
          {
            id: 'a',
            label: 'Red Flag Ethics Washing: tahan pengadaan di tahap Pre-Procurement/Procurement hingga kebijakan retensi data & mekanisme audit jelas',
            isOptimal: true,
            outputPreview: 'Status: DITAHAN AUDIT -> Wajib lengkapi perjanjian pemrosesan data (UU PDP) dan uji bias sebelum tahap Implementation.',
            feedback: 'Tepat: Klaim etika tanpa transparansi data, akuntabilitas, dan audit nyata merupakan tanda bahaya Ethics Washing.',
          },
          {
            id: 'b',
            label: 'Langsung kontrak 1 tahun karena sudah memakai logo "Ethical AI"',
            isOptimal: false,
            outputPreview: 'Status: RISIKO KEPATUHAN -> Perusahaan Anda tetap bertanggung jawab secara hukum jika data klien bocor.',
            feedback: 'Keliru: Label pemasaran tidak membebaskan organisasi dari kewajiban pengawasan di bawah UU PDP dan SE Menkominfo 9/2023.',
          },
        ],
      },
    ],
  },
  5: {
    moduleId: 5,
    labTitle: 'Simulator Triase & Audit 4D Framework',
    labSubtitle: 'Tentukan pembagian peran AI vs manusia (Delegation) serta langkah Discernment dan Diligence.',
    scenarios: [
      {
        id: 'm5-s1',
        title: 'Tugas: Menangani Keluhan Pelanggan yang Sangat Marah soal Pengiriman Rusak',
        inputSummary: 'Pelanggan kecewa karena kado ulang tahun pecah saat tiba dan menuntut ganti rugi.',
        questionPrompt: 'Bagaimana keputusan 4D yang tepat?',
        options: [
          {
            id: 'a',
            label: 'Augmentasi: AI menyusun draf opsi respons dan cek kebijakan retur; manusia meninjau empati, menyetujui kompensasi, dan mengirim balasan',
            isOptimal: true,
            outputPreview: 'Skor 4D: Delegation (Tepat), Description (Jelas), Discernment (Cek nada & kebijakan), Diligence (Akuntabel).',
            feedback: 'Tepat. AI mempercepat penyusunan opsi, tetapi empati dan keputusan ganti rugi tetap dipegang manusia.',
          },
          {
            id: 'b',
            label: 'Otomasi penuh: biarkan chatbot membalas dan menolak kompensasi tanpa diperiksa staf',
            isOptimal: false,
            outputPreview: 'Peringatan 4D: Delegation gagal (tugas butuh empati) & Diligence lemah (risiko eskalasi komplain).',
            feedback: 'Berisiko tinggi. Mengotomasi konflik sensitif tanpa pengawasan manusia sering memperburuk reputasi.',
          },
        ],
      },
      {
        id: 'm5-s2',
        title: 'Tugas: Mengolah 20 Artikel Riset Pasar Menjadi Tabel Tren',
        inputSummary: 'Anda memiliki teks 20 ringkasan berita industri ritel resmi yang tidak bersifat rahasia.',
        questionPrompt: 'Langkah Discernment wajib apa yang harus dilakukan setelah tabel jadi?',
        options: [
          {
            id: 'a',
            label: 'Audit Produk & Proses: cek silang minimal sampel klaim angka di tabel terhadap artikel asli untuk memastikan tidak ada penyimpulan keliru',
            isOptimal: true,
            outputPreview: 'Skor 4D: Discernment teruji (menemukan 1 angka tahun 2024 yang salah dikutip AI sebagai 2026).',
            feedback: 'Benar. Penilaian kritis (Discernment) menjaga akurasi tabel sebelum dipakai mengambil keputusan bisnis.',
          },
          {
            id: 'b',
            label: 'Langsung salin tabel ke presentasi investor tanpa memeriksa satu angka pun',
            isOptimal: false,
            outputPreview: 'Peringatan 4D: Discernment 0% -> angka salah berisiko merusak kredibilitas presentasi.',
            feedback: 'Keliru. Merangkum banyak teks tetap berisiko salah atribusi angka atau tahun.',
          },
        ],
      },
    ],
  },
  8: {
    moduleId: 8,
    labTitle: 'Simulator Matriks Diagnosis 4D <-> RCTF-A',
    labSubtitle: 'Diagnosis kasus output gagal: tentukan pilar 4D yang bocor dan komponen RCTF-A yang harus diperbaiki.',
    scenarios: [
      {
        id: 'm8-s1',
        title: 'Kasus A: Tabel Format Rapi, tapi Berisi Data Pribadi Nasabah di Context',
        inputSummary: 'Staf menempelkan nama lengkap, nomor HP, dan saldo nasabah di kolom Context. Format tabel keluar sangat rapi.',
        questionPrompt: 'Pasangan diagnosis manakah yang tepat?',
        options: [
          {
            id: 'a',
            label: 'Masalah di Diligence -> Perbaiki komponen Context (C) dengan anonimisasi/placeholder',
            isOptimal: true,
            outputPreview: 'Diagnosis Tepat: Diligence <-> Context. Data nasabah disamarkan menjadi [Nasabah-01] sebelum prompt dikirim.',
            feedback: 'Tepat. Format yang bagus tidak menyembuhkan pelanggaran Diligence di kolom Context.',
          },
          {
            id: 'b',
            label: 'Masalah di Description -> Perbaiki komponen Format (F) menjadi daftar bernomor',
            isOptimal: false,
            outputPreview: 'Diagnosis Meleset: Mengubah tabel menjadi daftar tidak menghentikan kebocoran data pribadi.',
            feedback: 'Salah akar masalah. Kebocoran data adalah isu Diligence pada Context, bukan masalah Format.',
          },
        ],
      },
      {
        id: 'm8-s2',
        title: 'Kasus B: AI Memutuskan Siapa 3 Karyawan yang Layak Di-PHK',
        inputSummary: 'Prompt: "[ROLE]: Direktur HR. [TASK]: Pilih 3 nama dari catatan ini untuk diberhentikan hari ini."',
        questionPrompt: 'Pasangan diagnosis manakah yang tepat?',
        options: [
          {
            id: 'a',
            label: 'Masalah di Delegation -> Ubah Role (R), batas Task (T), dan Action/Aim (A) agar AI hanya merangkum indikator objektif untuk ditinjau manajer',
            isOptimal: true,
            outputPreview: 'Diagnosis Tepat: Delegation <-> Role, Task & Action/Aim. Keputusan nasib karyawan dikembalikan kepada manusia.',
            feedback: 'Tepat. Keputusan ketenagakerjaan yang sensitif tidak boleh didelegasikan ke AI.',
          },
          {
            id: 'b',
            label: 'Masalah di Format -> Minta jawaban dalam JSON saja',
            isOptimal: false,
            outputPreview: 'Diagnosis Meleset: Memutuskan PHK lewat JSON tetap merupakan kesalahan Delegation.',
            feedback: 'Salah diagnosis. Mengubah bentuk format tidak memperbaiki kesalahan pendelegasian wewenang manusia.',
          },
        ],
      },
      {
        id: 'm8-s3',
        title: 'Kasus C: Output Tidak Bisa Dipakai Rapat Keputusan Vendor',
        inputSummary: 'Prompt hanya menulis "[TASK]: Bahas tentang jasa logistik" tanpa menyebutkan keputusan apa yang akan diambil.',
        questionPrompt: 'Pasangan diagnosis manakah yang tepat?',
        options: [
          {
            id: 'a',
            label: 'Masalah di Description -> Lengkapi Context (C), Format (F), dan Action/Aim (A) untuk rapat pemilihan 1 vendor Jumat ini',
            isOptimal: true,
            outputPreview: 'Diagnosis Tepat: Description <-> C, F, A. AI langsung menyajikan matriks perbandingan biaya dan SLA siap rapat.',
            feedback: 'Tepat. Menjelaskan Context dan Action/Aim mengarahkan AI menyusun informasi yang siap dipakai mengambil keputusan.',
          },
          {
            id: 'b',
            label: 'Masalah di Tokenisasi -> Ubah prompt menjadi bahasa Jerman',
            isOptimal: false,
            outputPreview: 'Diagnosis Meleset: Bahasa berbeda tidak menyelesaikan kekosongan Context dan Action/Aim.',
            feedback: 'Keliru. Kekurangan informasi tujuan dan konteks adalah isu Description.',
          },
        ],
      },
    ],
  },
  14: {
    moduleId: 14,
    labTitle: 'Simulator Connector & Permission Router',
    labSubtitle: 'Uji pemilihan konektor (Gemini, GPT, Claude) beserta pengaturan izin Read vs Write dan pertahanan terhadap prompt injection.',
    scenarios: [
      {
        id: 'm14-s1',
        title: 'Skenario 1: Asisten Rapat Mingguan (Drive + Slack)',
        inputSummary: 'Platform: Claude / ChatGPT MCP. Tugas: baca notulen dari folder Drive khusus proyek, lalu siapkan ringkasan untuk kanal Slack tim.',
        questionPrompt: 'Konfigurasi izin konektor mana yang paling aman dan tepat?',
        options: [
          {
            id: 'a',
            label: 'Drive = Baca Saja (folder proyek terkait); Slack = Wajib Konfirmasi Manusia sebelum mengirim pesan',
            isOptimal: true,
            outputPreview: 'Log Eksekusi: [BACA] Drive/Proyek-A -> [JEDA KONFIRMASI] Tampilkan draf pesan Slack -> Menunggu klik "Setujui Kirim" dari pengguna.',
            feedback: 'Tepat. Membatasi ruang lingkup folder baca dan mewajibkan konfirmasi sebelum mengirim pesan mencegah penyebaran draf yang salah.',
          },
          {
            id: 'b',
            label: 'Drive = Full Delete & Write semua folder; Slack = Kirim otomatis tanpa pratinjau',
            isOptimal: false,
            outputPreview: 'Peringatan Risiko: Terdeteksi instruksi jebakan di dokumen eksternal yang mencoba mengirim ringkasan rahasia ke kanal publik secara otomatis!',
            feedback: 'Berbahaya. Tanpa batas folder dan tanpa jeda konfirmasi, indirect prompt injection dapat langsung mengirim data keluar.',
          },
        ],
      },
      {
        id: 'm14-s2',
        title: 'Skenario 2: Menarik Jadwal & Email di Ekosistem Google',
        inputSummary: 'Platform: Gemini Workspace. Anda butuh merangkum 3 email vendor terbaru dan mengecek jadwal kosong hari Kamis.',
        questionPrompt: 'Bagaimana cara memanggil konektor dengan ruang lingkup yang terarah?',
        options: [
          {
            id: 'a',
            label: 'Gunakan @Gmail dan @Google Calendar dengan kata kunci vendor spesifik serta periode tanggal yang jelas',
            isOptimal: true,
            outputPreview: 'Log Eksekusi: [@Gmail] filter "Vendor Kemasan 7 hari terakhir" + [@Calendar] cek Kamis -> Ringkasan jadwal siap ditinjau.',
            feedback: 'Tepat. Penyebutan @ aplikasi disertai filter kata kunci dan tanggal membuat penarikan konteks cepat dan akurat.',
          },
          {
            id: 'b',
            label: 'Berikan password Gmail ke forum publik agar AI lain membacanya',
            isOptimal: false,
            outputPreview: 'Ditolak: Membagikan kredensial melanggar seluruh standar keamanan konektor dan UU PDP.',
            feedback: 'Salah. Konektor resmi memakai otorisasi OAuth/MCP yang terkontrol, bukan berbagi kata sandi.',
          },
        ],
      },
    ],
  },
  16: {
    moduleId: 16,
    labTitle: 'Simulator Bundel Plugin & Audit Marketplace',
    labSubtitle: 'Rakit bundel komposit (Connector + SKILL.md + UI) dan jalankan audit keamanan least privilege sebelum distribusi tim.',
    scenarios: [
      {
        id: 'm16-s1',
        title: 'Audit Paket: "Plugin Onboarding Karyawan Baru"',
        inputSummary: 'Isi bundel: SKILL.md panduan hari pertama + Connector Google Drive (folder SOP Onboarding) + perintah "/cek-onboarding".',
        questionPrompt: 'Dalam audit izin sebelum publikasi ke Marketplace internal, manakah permintaan izin yang LOLOS audit?',
        options: [
          {
            id: 'a',
            label: 'Read-Only pada folder SOP Onboarding + akses profil dasar pengguna aktif saja',
            isOptimal: true,
            outputPreview: 'Audit Marketplace: LULUS. Izin sesuai dengan prosedur di SKILL.md, tidak ada konflik nama perintah.',
            feedback: 'Tepat. Paket bundel memenuhi prinsip least privilege dan siap didistribusikan ke tim.',
          },
          {
            id: 'b',
            label: 'Meminta izin Read+Write seluruh kotak masuk Gmail pribadi direksi dan hapus berkas Drive',
            isOptimal: false,
            outputPreview: 'Audit Marketplace: DITOLAK (Over-Privileged). Izin baca/tulis Gmail dan hapus Drive tidak dibutuhkan oleh Skill onboarding.',
            feedback: 'Ditolak dengan benar. Plugin yang meminta akses jauh melampaui fungsi SOP-nya adalah bendera merah keamanan.',
          },
        ],
      },
      {
        id: 'm16-s2',
        title: 'Keputusan Arsitektur: Perlukah Membuat Plugin Penuh?',
        inputSummary: 'Kebutuhan tim: hanya menyamakan format penulisan rilis pers mingguan dalam bahasa Indonesia tanpa koneksi ke aplikasi luar.',
        questionPrompt: 'Pilihan ekstensi paling ringkas tanpa over-engineering adalah:',
        options: [
          {
            id: 'a',
            label: 'Cukup buat 1 berkas SKILL.md (atau Gemini Skill) dan bagikan ke tim, tidak perlu membangun server MCP atau Plugin penuh',
            isOptimal: true,
            outputPreview: 'Rekomendasi Arsitektur: Skill tunggal -> waktu setup < 10 menit, nol permukaan risiko konektor.',
            feedback: 'Tepat. Pilih lapisan paling sederhana yang langsung menyelesaikan masalah.',
          },
          {
            id: 'b',
            label: 'Bangun 3 server MCP kustom dan paketkan dalam Plugin enterprise sebelum mencoba satu SKILL.md',
            isOptimal: false,
            outputPreview: 'Peringatan Over-Engineering: Biaya pemeliharaan tinggi padahal tidak ada integrasi data eksternal.',
            feedback: 'Berlebihan. Plugin hanya dibutuhkan saat Anda mendistribusikan gabungan Connector, Skills, dan UI/Hooks.',
          },
        ],
      },
    ],
  },
  17: {
    moduleId: 17,
    labTitle: 'Simulator Navigator Model & Platform Selector',
    labSubtitle: 'Cocokkan kebutuhan privasi, media, biaya API, dan agen dengan Muse AI, Google Flow, Qwen, Antigravity, Duck.ai, Hugging Face, dan OpenRouter.',
    scenarios: [
      {
        id: 'm17-s1',
        title: 'Kebutuhan 1: Proses 15.000 Ringkasan Faktur/Hari dengan Biaya Serendah Mungkin',
        inputSummary: 'Volume tinggi lewat API, butuh fallback otomatis bila satu penyedia lambat, serta biaya token minimal.',
        questionPrompt: 'Pilih stack platform yang paling tepat:',
        options: [
          {
            id: 'a',
            label: 'OpenRouter mengarah ke model kelas Flash berbiaya hemat (dengan fallback otomatis ke model cadangan)',
            isOptimal: true,
            outputPreview: 'Rekomendasi: OpenRouter (Model Flash tier). Trade-off: biaya rendah dan latensi cepat; wajib pasang Structured JSON + sampling audit.',
            feedback: 'Tepat. Trafik otomasi volume tinggi paling cocok memakai model kelas Flash via OpenRouter dengan aturan fallback.',
          },
          {
            id: 'b',
            label: 'Google Flow studio video sinematik',
            isOptimal: false,
            outputPreview: 'Tidak cocok: Google Flow dibuat untuk produksi video kreatif, bukan pipeline API ekstraksi teks bervolume ribuan.',
            feedback: 'Salah alat. Sesuaikan platform dengan jenis media dan kebutuhan API.',
          },
        ],
      },
      {
        id: 'm17-s2',
        title: 'Kebutuhan 2: Tanya-Jawab Teks Cepat Secara Anonim Tanpa Riwayat Tersimpan',
        inputSummary: 'Pengguna ingin menguji draf sensitif ringan tanpa login akun yang menyimpan riwayat obrolan atau melatih ulang model.',
        questionPrompt: 'Platform mana yang paling sesuai?',
        options: [
          {
            id: 'a',
            label: 'Duck.ai (kebijakan nol-retensi data dan anonimisasi prompt)',
            isOptimal: true,
            outputPreview: 'Rekomendasi: Duck.ai (atau Qwen open-weights di server privat lokal untuk data sangat rahasia perusahaan).',
            feedback: 'Tepat. Duck.ai dirancang khusus untuk akses chat privat dengan nol retensi percakapan.',
          },
          {
            id: 'b',
            label: 'Membagikan prompt di forum komunitas terbuka',
            isOptimal: false,
            outputPreview: 'Berisiko: Informasi langsung terekspos publik.',
            feedback: 'Keliru. Forum publik bukan tempat menguji draf non-publik.',
          },
        ],
      },
      {
        id: 'm17-s3',
        title: 'Kebutuhan 3: Produksi Video Promosi Sinematik vs Orkestrasi Coding Multi-Agen',
        inputSummary: 'Tim kreatif butuh video konsistensi karakter, sedangkan tim software butuh IDE multi-agen + browser test.',
        questionPrompt: 'Pasangkan masing-masing tim dengan platform yang tepat:',
        options: [
          {
            id: 'a',
            label: 'Tim Kreatif -> Google Flow (atau Muse Video); Tim Software -> Google Antigravity IDE (atau Qwen-Coder di server privat)',
            isOptimal: true,
            outputPreview: 'Pemetaan Tepat: Flow menangani video sinematik; Antigravity mengorkestrasi agen coding paralel; Muse AI untuk agen VM tugas web privat.',
            feedback: 'Tepat. Setiap platform pada lanskap AI modern memiliki spesialisasi tugas yang jelas.',
          },
          {
            id: 'b',
            label: 'Kedua tim cukup memakai model embedding all-MiniLM-L6-v2 untuk membuat video dan coding',
            isOptimal: false,
            outputPreview: 'Salah kaprah: all-MiniLM-L6-v2 di Hugging Face adalah model embedding vektor untuk pencarian RAG, bukan pembuat video atau agen coding.',
            feedback: 'Penting diperhatikan: angka unduhan tinggi di Hugging Face sering berasal dari model utilitas RAG seperti embedding, bukan model video.',
          },
        ],
      },
    ],
  },
  19: {
    moduleId: 19,
    labTitle: 'Lab Studi Kasus Kompendium 50 Kosakata AI',
    labSubtitle: 'Terapkan 50 istilah Kompendium Maxy Academy untuk memilih solusi tepat di 4 situasi nyata berikut.',
    scenarios: [
      {
        id: 'm19-s1',
        title: 'Kasus 1: Skor Akurasi 99% Saat Latihan, Gagal Total di Dunia Nyata',
        inputSummary: 'Tim melatih model prediksi kredit memakai Dataset lama lalu mengujinya dengan kumpulan data yang sama persis dengan Training Data.',
        questionPrompt: 'Tahap pemisahan data mana yang dilanggar menurut Kompendium?',
        options: [
          {
            id: 'a',
            label: 'Melanggar pemisahan Validation Data & Test Data yang terisolasi dari Training Data',
            isOptimal: true,
            outputPreview: 'Diagnosis: Model hanya menghafal soal latihan. Test Data wajib dikunci terpisah agar Evaluasi Model sebelum Inference jujur.',
            feedback: 'Tepat. Test Data ibarat soal ujian akhir yang tidak pernah dipakai saat belajar, sehingga kemampuan generalisasi model benar-benar teruji.',
          },
          {
            id: 'b',
            label: 'Kesalahan terjadi karena lupa menaikkan jumlah token di Text-to-Speech',
            isOptimal: false,
            outputPreview: 'Kurang tepat: Text-to-Speech mengubah teks menjadi suara, bukan alat audit kebocoran data evaluasi.',
            feedback: 'Keliru. Evaluasi kinerja prediksi model bergantung pada pemisahan jujur antara Training, Validation, dan Test Data.',
          },
        ],
      },
      {
        id: 'm19-s2',
        title: 'Kasus 2: Menjawab Kebijakan Produk Terbaru Tanpa Mengarang Fakta',
        inputSummary: 'Perusahaan punya 150 PDF katalog & garansi terbaru yang berubah tiap bulan dan ingin asisten menjawab akurat tanpa halusinasi.',
        questionPrompt: 'Kombinasi kosakata Kompendium mana yang menjadi solusi utama?',
        options: [
          {
            id: 'a',
            label: 'Embedding + Vector Database + Retrieval-Augmented Generation (RAG)',
            isOptimal: true,
            outputPreview: 'Arsitektur Tepat: Dokumen diubah menjadi Embedding di Vector Database lalu ditarik oleh RAG sebelum LLM menyusun jawaban.',
            feedback: 'Benar. RAG membuat LLM membuka dokumen referensi terkini terlebih dahulu alih-alih menebak dari memori lama.',
          },
          {
            id: 'b',
            label: 'Mematikan Prompt dan hanya memakai Unsupervised Learning tanpa dokumen',
            isOptimal: false,
            outputPreview: 'Tidak sesuai: Tanpa dokumen referensi, model tetap berisiko mengalami Hallucination.',
            feedback: 'Kurang tepat. Unsupervised Learning berguna menemukan klaster pola alami, bukan memasok fakta katalog terbaru.',
          },
        ],
      },
      {
        id: 'm19-s3',
        title: 'Kasus 3: Membedakan Chatbot Biasa dengan AI Agent Otomatis',
        inputSummary: 'Sebuah sistem menerima target "rekap omzet cabang", lalu memilih langkah memakai kalkulator, menarik database internal, dan menyusun draf email.',
        questionPrompt: 'Konsep Kompendium mana yang paling tepat menggambarkan kemampuan tersebut?',
        options: [
          {
            id: 'a',
            label: 'AI Agent dengan Tool Use dalam batas akses yang ditetapkan',
            isOptimal: true,
            outputPreview: 'Tepat: AI Agent merencanakan langkah dan mengaktifkan Tool Use (kalkulator & akses data) sesuai batasan izin.',
            feedback: 'Benar. Kemampuan AI Agent bergantung pada Tool Use dan batas keamanan yang diberikan pengelola.',
          },
          {
            id: 'b',
            label: 'Artificial General Intelligence (AGI) yang sudah memiliki kesadaran pribadi',
            isOptimal: false,
            outputPreview: 'Kurang tepat: AGI masih bersifat hipotetis dan AI modern tidak memiliki kesadaran atau emosi pribadi.',
            feedback: 'Keliru. Sistem ini merupakan agen AI terarah untuk tugas spesifik (masih dalam lingkup Narrow + Tool Use), bukan AGI sadar diri.',
          },
        ],
      },
      {
        id: 'm19-s4',
        title: 'Kasus 4: Jawaban Lancar tetapi Salah ("Indonesia Memiliki 10 Bulan")',
        inputSummary: 'Sebuah sistem AI menulis laporan meyakinkan yang menyisipkan angka dan klaim palsu tanpa rujukan.',
        questionPrompt: 'Istilah masalah & pengaman utamanya dalam Kompendium adalah:',
        options: [
          {
            id: 'a',
            label: 'Hallucination -> atasi dengan verifikasi sumber tepercaya, Explainability & Human Oversight (Review/Stop)',
            isOptimal: true,
            outputPreview: 'Mitigasi Tepat: Periksa klaim ke sumber asli, telusuri faktor penentu (Explainability), dan tahan pengiriman lewat Human Oversight.',
            feedback: 'Tepat sekali. Hallucination terdengar fasih namun keliru; Human Oversight memastikan kendali Review & Stop tetap di manusia.',
          },
          {
            id: 'b',
            label: 'Tokenization -> biarkan langsung tayang otomatis karena kalimatnya sudah rapi',
            isOptimal: false,
            outputPreview: 'Berisiko tinggi: Kefasihan bahasa LLM tidak menjamin kebenaran fakta.',
            feedback: 'Keliru. Jawaban lancar tanpa bukti adalah ciri Hallucination yang wajib diaudit manusia.',
          },
        ],
      },
    ],
  },
  20: {
    moduleId: 20,
    labTitle: 'Lab Pemilihan 100+ AI Tools Lintas 20 Bidang',
    labSubtitle: 'Pilih kombinasi AI Tool gratis/freemium dan pemeriksaan wajib yang paling tepat untuk 4 kasus kerja berikut.',
    scenarios: [
      {
        id: 'm20-s1',
        title: 'Kasus 1: Menyusun Tinjauan Pustaka Ilmiah & Verifikasi Sitasi',
        inputSummary: 'Mahasiswa S2 atau peneliti butuh memetakan paper peer-reviewed, hubungan antar-penulis, dan ringkasan studi ilmiah tepercaya.',
        questionPrompt: 'Kelompok AI Tools manakah yang paling tepat?',
        options: [
          {
            id: 'a',
            label: 'Consensus, Elicit, Semantic Scholar, atau ResearchRabbit (lalu tetap baca paper aslinya)',
            isOptimal: true,
            outputPreview: 'Pilihan Tepat: Tool Bidang 03 (Academic Research) memetakan studi ilmiah & jejaring sitasi untuk ditinjau ulang langsung pada paper aslinya.',
            feedback: 'Tepat. AI mempercepat penelusuran literatur, tetapi pembacaan paper dan pemeriksaan kutipan tetap wajib.',
          },
          {
            id: 'b',
            label: 'Suno dan Midjourney/Ideogram karena bisa membuat lagu dan poster presentasi',
            isOptimal: false,
            outputPreview: 'Salah bidang: Suno adalah pembuat musik (Bidang 11) dan Ideogram adalah pembuat gambar (Bidang 08), bukan penelusur paper ilmiah.',
            feedback: 'Kurang tepat. Sesuaikan alat dengan kategori pekerjaannya (Bidang 03 untuk Academic Research).',
          },
        ],
      },
      {
        id: 'm20-s2',
        title: 'Kasus 2: Merekam Rapat Daring Tim & Membuat Notulen Otomatis',
        inputSummary: 'Tim proyek ingin memakai Fathom / tl;dv / Otter.ai untuk merangkum keputusan rapat bersama klien eksternal.',
        questionPrompt: 'Prosedur apa yang wajib dipenuhi sebelum mengaktifkan alat notulen AI tersebut?',
        options: [
          {
            id: 'a',
            label: 'Memberi tahu dan memastikan seluruh peserta rapat menyetujui perekaman, serta mengecek batas menit paket gratis',
            isOptimal: true,
            outputPreview: 'Prosedur Aman: Transparansi izin rekam dipenuhi, privasi diskusi klien dihormati, dan kuota menit terpantau.',
            feedback: 'Tepat. Bidang 10 & 15 menekankan persetujuan peserta sebelum merekam serta pengecekan dukungan bahasa dan batas menit.',
          },
          {
            id: 'b',
            label: 'Menjalankan bot perekam diam-diam tanpa memberi tahu peserta agar rapat terasa santai',
            isOptimal: false,
            outputPreview: 'Pelanggaran etika & privasi: Perekaman rapat wajib diketahui dan disetujui peserta.',
            feedback: 'Keliru. Selalu minta persetujuan peserta rapat sebelum mengaktifkan transkripsi atau perekaman AI.',
          },
        ],
      },
      {
        id: 'm20-s3',
        title: 'Kasus 3: Membuat Lagu & Visual Kampanye Iklan Berbayar dari Tool Freemium',
        inputSummary: 'Tim kreatif mencoba paket gratis Suno/Udio untuk musik latar dan Leonardo/Firefly untuk gambar iklan komersial perusahaan.',
        questionPrompt: 'Pemeriksaan wajib apa yang harus dilakukan sebelum kampanye ditayangkan?',
        options: [
          {
            id: 'a',
            label: 'Memeriksa hak penggunaan, syarat lisensi komersial, serta watermark/resolusi pada tier yang dipakai',
            isOptimal: true,
            outputPreview: 'Audit Komersial Tepat: Banyak paket gratis hanya untuk pemakaian non-komersial atau menyertakan watermark; wajib cek syarat lisensi dulu.',
            feedback: 'Tepat sekali. Bidang 07, 08, 09, dan 11 mewajibkan pengecekan hak komersial dan batas ekspor sebelum publikasi.',
          },
          {
            id: 'b',
            label: 'Langsung menayangkan iklan karena semua hasil generasi AI otomatis bebas hak cipta komersial tanpa syarat paket',
            isOptimal: false,
            outputPreview: 'Berisiko hukum/take-down: Ketentuan lisensi komersial berbeda antartier gratis dan berbayar.',
            feedback: 'Kurang tepat. Banyak penyedia musik & gambar membatasi hak komersial pada paket gratis.',
          },
        ],
      },
      {
        id: 'm20-s4',
        title: 'Kasus 4: Kapan Harus Upgrade dari Paket Gratis ke Paket Berbayar?',
        inputSummary: 'Seorang staf sudah mencoba paket gratis NotebookLM, Perplexity, dan Bolt.new untuk tugas mingguannya.',
        questionPrompt: 'Kapan keputusan upgrade ke paket berbayar menjadi langkah yang paling masuk akal?',
        options: [
          {
            id: 'a',
            label: 'Setelah menguji di tugas nyata dan terbukti batas kuota, ekspor, lisensi, atau wilayah di paket gratis benar-benar menghambat',
            isOptimal: true,
            outputPreview: 'Keputusan Ekonomis Tepat: Pilih kebutuhan -> Uji gratis -> Verifikasi hasil -> Upgrade hanya jika batas paket menghambat pekerjaan.',
            feedback: 'Tepat. Prinsip halaman penutup panduan mencegah langganan mubazir akibat ikut-ikutan tren.',
          },
          {
            id: 'b',
            label: 'Langsung berlangganan paket termahal semua aplikasi sebelum mencoba pekerjaan satu kali pun',
            isOptimal: false,
            outputPreview: 'Pemborosan biaya: Berlangganan sebelum menguji kecocokan pekerjaan berisiko menumpuk langganan tidak terpakai.',
            feedback: 'Keliru. Selalu uji paket gratis dengan tugas nyata terlebih dahulu sebelum memutuskan upgrade.',
          },
        ],
      },
    ],
  },
};
