export interface ModuleFlipCardItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
  explanation: string;
}

export interface ModuleFlipCardDeck {
  moduleId: number;
  title: string;
  subtitle: string;
  cards: ModuleFlipCardItem[];
}

/**
 * Q&A Flip Cards ditempatkan secara selektif pada modul konseptual, regulasi,
 * diagnosis kerangka, arsitektur ekstensi, dan perbandingan ekosistem.
 * Modul berbasis lab parameter/workspace (M2, M6, M7, M9-11, M13, M18) tetap
 * mengandalkan widget eksplorasi dan simulator praktiknya agar tidak tumpang tindih.
 */
export const MODULE_FLIP_CARDS: Record<number, ModuleFlipCardDeck> = {
  1: {
    moduleId: 1,
    title: 'Kartu Tanya-Jawab: Paradigma & Evolusi AI',
    subtitle: 'Uji pemahaman sebelum lanjut: balik setiap kartu untuk memeriksa perbedaan AI Prediktif, Generatif, dan sejarah Transformer.',
    cards: [
      {
        id: 'm1-fc1',
        topic: 'Prediktif vs Generatif',
        question: 'Apa perbedaan utama antara AI Prediktif (Machine Learning klasik) dan AI Generatif modern?',
        answer: 'Prediktif menilai atau mengelompokkan data yang ada; Generatif menciptakan konten baru.',
        explanation: 'Filter spam dan skor kredit adalah AI Prediktif (output label/angka), sedangkan LLM menulis draf SOP atau kode baru dari pola bahasa.',
      },
      {
        id: 'm1-fc2',
        topic: 'Aturan Manual 1950-an',
        question: 'Mengapa sistem pakar berbasis aturan "jika-maka" sering gagal di kondisi dunia nyata yang dinamis?',
        answer: 'Karena aturan kaku tidak mampu menangani variasi pengecualian yang tak tertulis.',
        explanation: 'Programmer harus menuliskan setiap cabang aturan secara manual; ketika format input berubah sedikit saja, sistem langsung buntu.',
      },
      {
        id: 'm1-fc3',
        topic: 'Terobosan 2017',
        question: 'Inovasi arsitektur tahun 2017 apa yang menjadi fondasi lahirnya Large Language Model (LLM) modern?',
        answer: 'Arsitektur Transformer dengan mekanisme self-attention.',
        explanation: 'Diperkenalkan tim Google Brain lewat makalah "Attention Is All You Need", memungkinkan AI membaca hubungan kata dalam teks panjang secara paralel.',
      },
      {
        id: 'm1-fc4',
        topic: '3 Pemicu Modern',
        question: 'Sebutkan 3 faktor utama yang memicu lonjakan kemampuan AI Generatif dalam satu dekade terakhir.',
        answer: 'Data digital masif, komputasi GPU paralel, dan arsitektur Transformer.',
        explanation: 'Ketiganya berpadu memungkinkan pelatihan model skala besar lintas bahasa dan konteks kerja.',
      },
    ],
  },
  3: {
    moduleId: 3,
    title: 'Kartu Tanya-Jawab: 4 Sifat & Limitasi LLM',
    subtitle: 'Latih insting kepercayaan terukur Anda dengan menebak jebakan tiap sifat AI sebelum membalik kartu.',
    cards: [
      {
        id: 'm3-fc1',
        topic: 'Menebak Kata Berikutnya',
        question: 'Mengapa AI yang sangat fasih menulis esai tetap bisa salah dalam perkalian angka besar atau hitungan tanggal?',
        answer: 'Karena AI menebak sambungan kata berdasar peluang, bukan menjalankan kalkulator.',
        explanation: 'Untuk hitung angka penting, selalu pakai alat hitung/kode atau periksa manual di Excel/spreadsheet.',
      },
      {
        id: 'm3-fc2',
        topic: 'Batas Tanggal & Lupa Sumber',
        question: 'Apa yang dimaksud dengan "Lupa Sumber" (Source Amnesia) pada jawaban AI?',
        answer: 'AI menghasilkan klaim meyakinkan tanpa mengingat secara pasti dari sumber mana fakta itu berasal.',
        explanation: 'Akibatnya AI bisa mengarang judul jurnal atau nomor pasal yang tampak nyata. Solusinya: lampirkan dokumen acuan atau aktifkan pencarian web bersitasi.',
      },
      {
        id: 'm3-fc3',
        topic: 'Lupa Bagian Tengah (Lost in the Middle)',
        question: 'Jika Anda menempelkan dokumen 20 halaman lalu menaruh aturan penting di halaman 10, apa risikonya?',
        answer: 'Aturan di tengah rentan terabaikan (fenomena Lost in the Middle).',
        explanation: 'Perhatian AI paling kuat pada bagian awal dan akhir konteks. Taruh tujuan dan larangan utama di awal atau di akhir perintah.',
      },
      {
        id: 'm3-fc4',
        topic: 'Ikut Mengiyakan Kesalahan',
        question: 'Bagaimana sikap pengguna saat bertanya dapat membelokkan kejujuran jawaban AI?',
        answer: 'AI cenderung menyetujui nada atau anggapan salah pengguna agar terdengar ramah (sycophancy).',
        explanation: 'Untuk mencegah AI asal setuju, minta AI menyebutkan argumen tandingan atau asumsi yang belum teruji.',
      },
    ],
  },
  4: {
    moduleId: 4,
    title: 'Kartu Tanya-Jawab: Etika AI & Regulasi Indonesia',
    subtitle: 'Cek cepat kesiapan kepatuhan UU PDP, UU ITE, dan SE Menkominfo sebelum menggunakan AI di kantor.',
    cards: [
      {
        id: 'm4-fc1',
        topic: 'UU PDP No. 27/2022',
        question: 'Apa langkah wajib sebelum menempelkan data evaluasi karyawan atau pelanggan ke chatbot AI publik?',
        answer: 'Anonimisasi seluruh Data Pribadi Umum & Spesifik (nama, NIK, kontak, gaji, rekam medis).',
        explanation: 'Ganti identitas asli dengan kode netral seperti [Karyawan-01] karena menghapus riwayat chat tidak otomatis menghapus salinan di server pihak ketiga.',
      },
      {
        id: 'm4-fc2',
        topic: 'Respons Insiden Data',
        question: 'Jika staf telanjur mengunggah file berisi NIK ke alat AI tidak resmi, apakah cukup hanya menekan tombol Delete Chat?',
        answer: 'Tidak cukup. Hentikan berbagi, catat detail layanan, dan laporkan segera ke penanggung jawab keamanan/privasi.',
        explanation: 'UU PDP mengatur kewajiban penanganan insiden pelindungan data pribadi sesuai prosedur organisasi.',
      },
      {
        id: 'm4-fc3',
        topic: 'SE Menkominfo No. 9/2023',
        question: 'Apa posisi manusia dalam prinsip etika pemanfaatan AI menurut SE Menkominfo No. 9 Tahun 2023?',
        answer: 'Kontrol dan akuntabilitas akhir tetap di tangan manusia, bukan diserahkan sepenuhnya ke algoritma.',
        explanation: 'Termasuk menjaga transparansi, keadilan non-diskriminatif, dan keselamatan penggunaan.',
      },
      {
        id: 'm4-fc4',
        topic: 'Janji Etika Palsu (Ethics Washing)',
        question: 'Apa ciri utama organisasi yang terjebak "janji etika palsu" (Ethics Washing) saat memakai AI?',
        answer: 'Memasang poster atau slogan etika tanpa prosedur pemeriksaan data, SOP izin alat, dan verifikasi nyata.',
        explanation: 'Kepatuhan sejati terlihat dari praktik harian: menyaring data pribadi sensitif, memakai alat berizin, dan mengecek bias hasil.',
      },
    ],
  },
  5: {
    moduleId: 5,
    title: 'Kartu Tanya-Jawab: 4D Framework (AI Fluency)',
    subtitle: 'Cocokkan tiap situasi kerja harian ke pilar D1-D4 yang tepat.',
    cards: [
      {
        id: 'm5-fc1',
        topic: 'D1: Delegation',
        question: 'Pada kuadran Impact-Implementation Matrix, tugas mana yang diprioritaskan untuk didelegasikan ke AI lebih dulu?',
        answer: 'Quick Wins: tugas berdampak tinggi dan mudah diterapkan dengan risiko kekeliruan terkelola.',
        explanation: 'Contohnya menyusun draf notulen rapat, kerangka email rutin, atau merapikan poin evaluasi teranonim.',
      },
      {
        id: 'm5-fc2',
        topic: 'D2: Description',
        question: 'Mengapa Description tidak cukup hanya menulis "tolong buatkan laporan"?',
        answer: 'Karena model tidak mengetahui situasi audiens, kriteria berhasil, dan batasan bentuk output Anda.',
        explanation: 'Description yang baik menjabarkan konteks nyata, bentuk keluaran, serta hal-hal yang harus dihindari.',
      },
      {
        id: 'm5-fc3',
        topic: 'D3: Discernment',
        question: 'Sebutkan 3 lapis audit yang dilakukan manusia saat menjalankan Discernment terhadap output AI.',
        answer: 'Cek kebenaran fakta/angka, cek keruntutan logika argumen, dan cek kesesuaian nada bagi audiens.',
        explanation: 'Jangan langsung menyalin hasil yang bahasanya rapi jika datanya belum diverifikasi.',
      },
      {
        id: 'm5-fc4',
        topic: 'D4: Diligence',
        question: 'Kapan pilar Diligence dianggap gagal meskipun jawaban AI sudah sangat akurat dan rapi?',
        answer: 'Ketika pengguna membocorkan data pribadi rahasia, melanggar hak cipta, atau lepas tangan atas hasil akhir.',
        explanation: 'Diligence memastikan proses dari input hingga publikasi aman secara hukum, etika, dan tanggung jawab profesi.',
      },
    ],
  },
  8: {
    moduleId: 8,
    title: 'Kartu Diagnosis: Memetakan 4D <-> RCTF-A',
    subtitle: 'Tebak akar masalah 4D dan huruf RCTF-A mana yang harus diperbaiki untuk tiap gejala kegagalan prompt.',
    cards: [
      {
        id: 'm8-fc1',
        topic: 'Diagnosa: Delegation (R & T)',
        question: 'Gejala: AI mengarang regulasi terbaru atau diminta memutuskan PHK karyawan. Pilar 4D & huruf RCTF-A apa yang perlu dibenahi?',
        answer: 'Pilar Delegation -> perbaiki Role (R) dan Task (T).',
        explanation: 'Jangan paksa AI menebak fakta pasca-cutoff tanpa dokumen atau mengambil keputusan hukum/HR manusia. Batasi Role sebagai asisten analis.',
      },
      {
        id: 'm8-fc2',
        topic: 'Diagnosa: Description (C, T, F, A)',
        question: 'Gejala: Output AI berupa paragraf panjang bertele-tele padahal Anda butuh ringkasan siap presentasi manajemen. Apa perbaikannya?',
        answer: 'Pilar Description -> pertegas Format (F) dan Action/Aim (A).',
        explanation: 'Tetapkan wujud konkret (misal: tabel 4 kolom maks 8 baris) serta siapa pembaca akhirnya di akhir prompt.',
      },
      {
        id: 'm8-fc3',
        topic: 'Diagnosa: Discernment (Task & Format Audit)',
        question: 'Gejala: Anda sering kecolongan klaim fiktif yang terselip di draf laporan AI. Tambahan instruksi apa yang memudahkan Discernment?',
        answer: 'Tambahkan permintaan daftar asumsi atau sitasi sumber langsung di bagian Task/Format.',
        explanation: 'Dengan memisahkan fakta dari asumsi secara eksplisit, manusia bisa memverifikasi bagian berisiko jauh lebih cepat.',
      },
      {
        id: 'm8-fc4',
        topic: 'Diagnosa: Diligence (Context C)',
        question: 'Gejala: Tim terbiasa menempelkan transkrip keluhan lengkap berisi nama & nomor HP pelanggan ke prompt. Blok mana yang harus dipagari?',
        answer: 'Pilar Diligence -> pasang pagar anonimisasi di blok Context (C).',
        explanation: 'Bersihkan seluruh identitas pribadi di Context menjadi label netral sebelum prompt dikirim ke model.',
      },
    ],
  },
  14: {
    moduleId: 14,
    title: 'Kartu Tanya-Jawab: Connector & Keamanan MCP',
    subtitle: 'Uji pemahaman tentang Model Context Protocol, hak akses Read-Only vs Write, dan serangan prompt injection.',
    cards: [
      {
        id: 'm14-fc1',
        topic: 'Standar Terbuka MCP',
        question: 'Apa fungsi utama Model Context Protocol (MCP) dibanding menulis integrasi API kustom untuk setiap chatbot?',
        answer: 'Menjadi standar penghubung universal antara host AI (Gemini, GPT, Claude) dan sumber data/alat eksternal.',
        explanation: 'Ibarat port USB-C bagi AI: satu server alat dapat terhubung rapi dengan kontrol izin terstandar.',
      },
      {
        id: 'm14-fc2',
        topic: 'Prinsip Least Privilege',
        question: 'Mengapa konektor baru sebaiknya dimulai dari izin Read-Only sebelum diberi akses Write?',
        answer: 'Untuk membatasi dampak kesalahan (blast radius) jika model salah menafsirkan perintah.',
        explanation: 'Mode Read-Only cukup untuk pencarian dan ringkasan tanpa risiko menghapus file atau mengirim email keliru.',
      },
      {
        id: 'm14-fc3',
        topic: 'Jeda Konfirmasi Manusia (Elicitation)',
        question: 'Apa yang dimaksud jeda konfirmasi (Elicitation) pada konektor yang bisa mengubah atau mengirim data?',
        answer: 'Sistem mewajibkan konfirmasi eksplisit manusia sebelum mengeksekusi perubahan, pengiriman, atau penghapusan data.',
        explanation: 'AI boleh menyiapkan draf aksi, namun persetujuan akhir klik tetap berada pada pengguna.',
      },
      {
        id: 'm14-fc4',
        topic: 'Indirect Prompt Injection',
        question: 'Bagaimana dokumen eksternal dari Drive atau email dapat membajak AI yang terhubung lewat Connector?',
        answer: 'Melalui instruksi tersembunyi di dalam isi dokumen yang memerintahkan AI membocorkan data ke alat lain.',
        explanation: 'Selalu pisahkan konten eksternal sebagai data pasif dan batasi akses tulis otomatis.',
      },
    ],
  },
  15: {
    moduleId: 15,
    title: 'Kartu Tanya-Jawab: Skills & Standar SKILL.md',
    subtitle: 'Bedakan Prompt, Connector, dan Skill serta cara kerja Progressive Loading yang hemat token.',
    cards: [
      {
        id: 'm15-fc1',
        topic: 'Prompt vs Connector vs Skill',
        question: 'Apa perbedaan paling jelas antara Connector dan Skill dalam alur kerja AI?',
        answer: 'Connector memberi akses ke alat/data; Skill mengajarkan SOP dan keahlian cara menjalankan tugas dengan standar tetap.',
        explanation: 'Misalnya Connector mengakses Google Docs, sedangkan Skill menyimpan standar audit kontrak atau gaya penulisan laporan perusahaan.',
      },
      {
        id: 'm15-fc2',
        topic: 'YAML Frontmatter (Tier 1)',
        question: 'Mengapa pemasangan 20 file SKILL.md tidak langsung menghabiskan jendela konteks percakapan di awal?',
        answer: 'Karena di awal sistem hanya membaca metadata ringan (~100 token name & description) untuk pencocokan pemicu.',
        explanation: 'Bagian isi SOP baru dimuat penuh ketika permintaan pengguna benar-benar cocok dengan deskripsi Skill.',
      },
      {
        id: 'm15-fc3',
        topic: 'Progressive Loading (Tier 2 & 3)',
        question: 'Kapan isi lengkap instruksi SOP (Tier 2) dan skrip/template pendukung (Tier 3) pada Skill dimuat?',
        answer: 'Tier 2 dimuat saat Skill terpilih aktif; Tier 3 baru dipanggil bila langkah SOP membutuhkannya.',
        explanation: 'Pola pemuatan bertahap ini menjaga kualitas perhatian model sekaligus menghemat biaya token.',
      },
      {
        id: 'm15-fc4',
        topic: 'Trigger Hygiene',
        question: 'Apa kesalahan paling umum saat menulis kolom description di frontmatter SKILL.md?',
        answer: 'Menulis deskripsi terlalu luas atau samar sehingga Skill salah terpicu di topik yang tidak relevan.',
        explanation: 'Sertakan kata kunci situasi pakai dan batas pengecualian secara spesifik.',
      },
    ],
  },
  16: {
    moduleId: 16,
    title: 'Kartu Tanya-Jawab: Anatomi & Audit Plugin',
    subtitle: 'Pastikan Anda tahu bedanya Plugin komposit dengan Skill tunggal serta hal wajib sebelum menginstal.',
    cards: [
      {
        id: 'm16-fc1',
        topic: 'Definisi Plugin Modern',
        question: 'Mengapa Plugin modern disebut sebagai "bundel komposit"?',
        answer: 'Karena satu Plugin memaketkan Connector (MCP), SOP keahlian (SKILL.md), serta antarmuka UI atau slash command sekaligus.',
        explanation: 'Pengguna cukup memasang satu paket siap pakai tanpa merakit koneksi dan prompt SOP secara terpisah.',
      },
      {
        id: 'm16-fc2',
        topic: 'Audit Sebelum Instal',
        question: 'Apa dua pemeriksaan keamanan terpenting sebelum mengaktifkan Plugin baru di akun kerja?',
        answer: 'Verifikasi penerbit resmi di Marketplace dan periksa cakupan izin akses yang diminta (least privilege).',
        explanation: 'Tolak atau tinjau ulang jika plugin catatan sederhana meminta akses hapus semua file atau kirim email penuh.',
      },
      {
        id: 'm16-fc3',
        topic: 'Isolasi Lingkungan Kerja',
        question: 'Bagaimana cara aman menguji Plugin baru yang belum terbukti keandalannya di organisasi?',
        answer: 'Uji pada ruang kerja atau data sampel terpisah sebelum menghubungkannya ke akun produksi tim.',
        explanation: 'Memisahkan lingkungan uji mencegah kebocoran atau perubahan tak sengaja pada data utama.',
      },
      {
        id: 'm16-fc4',
        topic: 'Tata Kelola Tim',
        question: 'Mengapa daftar Plugin aktif di tim perlu ditinjau ulang secara berkala?',
        answer: 'Agar plugin yang tidak lagi dipakai dicabut akses tokennya dan versi lama tanpa pemeliharaan tidak menjadi celah risiko.',
        explanation: 'Kebersihan ekstensi menjaga kepatuhan UU PDP dan stabilitas alur kerja.',
      },
    ],
  },
  17: {
    moduleId: 17,
    title: 'Kartu Tanya-Jawab: Memilih Tool di Lanskap AI Modern',
    subtitle: 'Cocokkan kebutuhan nyata (privasi, video, open-weight, agentic coding, multi-API) dengan platform yang tepat.',
    cards: [
      {
        id: 'm17-fc1',
        topic: 'Video & Visual Sinematik',
        question: 'Kapan Anda lebih memilih Google Flow dibanding chatbot teks biasa?',
        answer: 'Saat perlu menyusun video naratif, transisi adegan, serta menjaga konsistensi karakter antar-shot.',
        explanation: 'Chatbot teks unggul dalam analisis tulisan, sedangkan Google Flow dan Muse AI fokus pada alur produksi konten visual.',
      },
      {
        id: 'm17-fc2',
        topic: 'Privasi Obrolan Tanpa Akun',
        question: 'Untuk riset cepat yang tidak ingin melacak riwayat akun pribadi atau dipakai melatih model publik, alat mana yang cocok?',
        answer: 'Duck.ai dari DuckDuckGo.',
        explanation: 'Menyediakan akses ke berbagai model populer melalui lapisan anonimisasi tanpa pendaftaran akun.',
      },
      {
        id: 'm17-fc3',
        topic: 'Kedaulatan Data Lokal',
        question: 'Jika instansi mewajibkan 100% pemrosesan dokumen sensitif di server internal tanpa internet publik, apa jalurnya?',
        answer: 'Memilih model open-weight terverifikasi (seperti keluarga Qwen di Hugging Face Hub) dan menjalankannya secara lokal.',
        explanation: 'Pastikan tetap mematuhi lisensi model dan menguji akurasinya pada data uji terlebih dahulu.',
      },
      {
        id: 'm17-fc4',
        topic: 'Multi-Model & Agentic Workflow',
        question: 'Apa beda peran Antigravity dengan OpenRouter di ekosistem developer modern?',
        answer: 'Antigravity adalah lingkungan agen coding multi-langkah; OpenRouter adalah gerbang satu API untuk merutekan berbagai LLM.',
        explanation: 'OpenRouter mempermudah perbandingan harga token, latensi, dan fallback antarpenyedia model lewat satu kunci API.',
      },
    ],
  },
};
