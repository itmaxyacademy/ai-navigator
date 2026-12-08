export type AnimTone = 'amber' | 'sky' | 'emerald' | 'rose' | 'violet';

export type ModuleAnimationScene =
  | {
      kind: 'timeline-compare';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      stages: {
        period: string;
        heading: string;
        desc: string;
        tag: string;
      }[];
      leftPanel: {
        title: string;
        lines: string[];
        output: string;
        tone: AnimTone;
      };
      rightPanel: {
        title: string;
        lines: string[];
        output: string;
        tone: AnimTone;
      };
    }
  | {
      kind: 'token-temperature';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      tokens: { text: string; tone: AnimTone }[];
      promptText: string;
      candidates: {
        word: string;
        pctByStep: [number, number, number, number];
        tone: AnimTone;
      }[];
      temps: {
        value: string;
        label: string;
        desc: string;
        thumbPercent: number;
        tone: AnimTone;
      }[];
    }
  | {
      kind: 'quad-checklist';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      cards: {
        title: string;
        desc: string;
        activeFoot: string;
        idleFoot: string;
        tone: AnimTone;
      }[];
      panelTitle: string;
      panelFooter: string;
      steps: string[];
    }
  | {
      kind: 'three-column-flow';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 3;
      variant: 'compliance' | 'mcp';
      leftTitle: string;
      leftTone: AnimTone;
      leftRows: { text: string; tone?: AnimTone }[];
      centerTitle: string;
      centerTone: AnimTone;
      centerRows: { title: string; desc: string; tone?: AnimTone }[];
      rightTitle: string;
      rightTone: AnimTone;
      rightRows: { text: string; tone?: AnimTone }[];
    }
  | {
      kind: 'pillars-matrix';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      pillars: { title: string; desc: string; tone: AnimTone }[];
      matrixTitle: string;
      quadrants: { title: string; desc: string; tone: AnimTone }[];
    }
  | {
      kind: 'before-after-meter';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      beforeTitle: string;
      beforePrompt: string;
      beforeIssues: string[];
      afterTitle: string;
      layers: { title: string; desc: string }[];
      scores: number[];
    }
  | {
      kind: 'rctfa-compiler';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 5;
      blocks: {
        letter: string;
        name: string;
        desc: string;
        tone: AnimTone;
      }[];
      blueprintTitle: string;
      sample: { tag: string; line: string }[];
    }
  | {
      kind: 'mapping-rows';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      rows: {
        left: string;
        middle: string;
        right: string;
      }[];
    }
  | {
      kind: 'env-grid';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      boxes: {
        title: string;
        tag: string;
        desc: string;
        tone: AnimTone;
      }[];
    }
  | {
      kind: 'notebook-pipeline';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      sourcesTitle: string;
      sources: string[];
      engineTitle: string;
      engineSubtitle: string;
      citationBox: { title: string; desc: string };
      guardBox: { title: string; desc: string };
      studioTitle: string;
      studioOutputs: { name: string; desc: string }[];
    }
  | {
      kind: 'flow-json';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      steps: {
        title: string;
        desc: string;
        tag: string;
        tone: AnimTone;
      }[];
      jsonTitle: string;
      jsonLines: string[];
    }
  | {
      kind: 'progressive-tiers';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 3;
      tiers: {
        title: string;
        desc: string;
        tone: AnimTone;
      }[];
      codeTitle: string;
      codeLines: { text: string; tone: AnimTone; tier: number }[];
    }
  | {
      kind: 'composite-plugin';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 4;
      parts: { title: string; desc: string; tone: AnimTone }[];
      bundleTitle: string;
      auditItems: string[];
    }
  | {
      kind: 'landscape-hub';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 5;
      nodes: {
        title: string;
        desc: string;
        tone: AnimTone;
      }[];
    }
  | {
      kind: 'hitl-roadmap';
      moduleId: number;
      title: string;
      subtitle: string;
      footer: string;
      stepCount: 3;
      barTitle: string;
      aiShareLabel: string;
      humanShareLabel: string;
      phases: {
        period: string;
        title: string;
        desc: string;
        tone: AnimTone;
      }[];
    };

export const MODULE_ANIMATION_SCENES: Record<number, ModuleAnimationScene> = {
  1: {
    kind: 'timeline-compare',
    moduleId: 1,
    title: 'Sejarah & Evolusi AI',
    subtitle: 'Dari Sistem Pakar (1950) menuju Transformer & Era Agentic',
    footer: 'Kunci: 3 pemicu ledakan AI modern adalah data masif, komputasi GPU, dan arsitektur Transformer.',
    stepCount: 4,
    stages: [
      { period: '1950-1980', heading: 'Aturan Manual', desc: 'Logika jika-maka untuk kondisi sempit', tag: 'Rule-Based' },
      { period: '1990s-2012', heading: 'Machine Learning', desc: 'Belajar pola statistik dari data + GPU', tag: 'Prediktif' },
      { period: '2017', heading: 'Transformer', desc: 'Mekanisme attention baca konteks panjang', tag: 'Terobosan' },
      { period: '2022-2030', heading: 'LLM & Agentic AI', desc: 'Membuat teks, kode, dan alur kerja otonom', tag: 'Generatif' },
    ],
    leftPanel: {
      title: 'AI Prediktif / Klasifikasi',
      lines: [
        'Contoh: Deteksi spam email, skor kredit bank,',
        'prediksi cuaca, rekomendasi belanja e-commerce.',
      ],
      output: 'Output: Angka, label kategori, atau probabilitas.',
      tone: 'sky',
    },
    rightPanel: {
      title: 'AI Generatif & Agentic',
      lines: [
        'Contoh: Draf laporan SOP, kode aplikasi, ringkasan',
        'rapat, analisis multi-sumber dengan alat.',
      ],
      output: 'Output: Konten baru berbasis arsitektur Transformer.',
      tone: 'amber',
    },
  },
  2: {
    kind: 'token-temperature',
    moduleId: 2,
    title: 'Cara Kerja AI Memilih Kata',
    subtitle: 'Potongan Kata, Tebak Kata Berikutnya & Tombol Main Aman vs Berani Coba',
    footer: 'AI menulis kalimat dengan menebak kata berikutnya satu per satu, seperti memilih menu favorit atau mencoba menu baru.',
    stepCount: 4,
    tokens: [
      { text: 'Strategi', tone: 'sky' },
      { text: 'pemasaran', tone: 'emerald' },
      { text: 'UMKM', tone: 'amber' },
      { text: 'harus', tone: 'violet' },
      { text: '___', tone: 'sky' },
    ],
    promptText: 'Kalimat: "Strategi pemasaran UMKM harus ___"',
    candidates: [
      { word: 'terukur', pctByStep: [92, 74, 55, 32], tone: 'emerald' },
      { word: 'kreatif', pctByStep: [5, 14, 25, 27], tone: 'amber' },
      { word: 'fokus', pctByStep: [2, 8, 13, 23], tone: 'sky' },
      { word: 'berani', pctByStep: [1, 4, 7, 18], tone: 'violet' },
    ],
    temps: [
      {
        value: '0.1',
        label: 'Main Aman',
        desc: 'Jawaban hampir selalu sama; cocok untuk ringkasan fakta, mengambil data ke tabel, dan JSON.',
        thumbPercent: 8,
        tone: 'sky',
      },
      {
        value: '0.3',
        label: 'Terarah',
        desc: 'Tetap fokus dan rapi dengan sedikit variasi kalimat.',
        thumbPercent: 35,
        tone: 'sky',
      },
      {
        value: '0.6',
        label: 'Seimbang',
        desc: 'Campuran aman dan variasi; cocok untuk email, SOP, dan materi belajar.',
        thumbPercent: 64,
        tone: 'amber',
      },
      {
        value: '0.9',
        label: 'Berani Coba',
        desc: 'Jawaban lebih beragam; AI lebih sering memilih kata tidak biasa untuk brainstorming.',
        thumbPercent: 92,
        tone: 'amber',
      },
    ],
  },
  3: {
    kind: 'quad-checklist',
    moduleId: 3,
    title: 'Limitasi LLM & Kepercayaan Terkalibrasi',
    subtitle: 'Memahami 4 Sifat Mesin LLM Sebelum Mempercayai Output',
    footer: 'Kelancaran bahasa bukan bukti kebenaran fakta; audit output sesuai dampak risikonya.',
    stepCount: 4,
    cards: [
      {
        title: '1. Prediksi Token',
        desc: 'Fasih menyusun kalimat, tetapi bisa keliru hitung & logika.',
        activeFoot: 'Risiko: Halusinasi tampak meyakinkan',
        idleFoot: 'Perlu verifikasi kontekstual',
        tone: 'sky',
      },
      {
        title: '2. Batas Pengetahuan',
        desc: 'Ada knowledge cutoff & sering lupa sumber (amnesia).',
        activeFoot: 'Risiko: Halusinasi tampak meyakinkan',
        idleFoot: 'Perlu verifikasi kontekstual',
        tone: 'amber',
      },
      {
        title: '3. Memori Terbatas',
        desc: "Stateless per sesi & rentan 'Lost in the Middle' di teks panjang.",
        activeFoot: 'Risiko: Halusinasi tampak meyakinkan',
        idleFoot: 'Perlu verifikasi kontekstual',
        tone: 'violet',
      },
      {
        title: '4. Steerability',
        desc: 'Mudah belok oleh gaya bahasa atau terjebak prompt injection.',
        activeFoot: 'Risiko: Halusinasi tampak meyakinkan',
        idleFoot: 'Perlu verifikasi kontekstual',
        tone: 'rose',
      },
    ],
    panelTitle: 'Filter Verifikasi',
    panelFooter: 'Calibrated Trust',
    steps: [
      'Cek angka & kutipan',
      'Pasok sumber primer',
      'Tanya asumsi yang hilang',
      'Keputusan tetap di manusia',
    ],
  },
  4: {
    kind: 'three-column-flow',
    moduleId: 4,
    title: 'Etika AI & Regulasi Indonesia',
    subtitle: 'Perlindungan Data Pribadi (UU PDP), UU ITE 2024 & SE Menkominfo',
    footer: "Hindari 'ethics washing': terapkan anonimisasi sebelum prompt dikirim ke layanan AI publik.",
    stepCount: 3,
    variant: 'compliance',
    leftTitle: 'Data Internal / Sensitif',
    leftTone: 'rose',
    leftRows: [
      { text: 'Nama: Budi Santoso', tone: 'rose' },
      { text: 'NIK: 3201051990xxxx', tone: 'rose' },
      { text: 'Gaji: Rp 14.500.000', tone: 'amber' },
      { text: 'Skor Kinerja: 88/100' },
    ],
    centerTitle: 'Gerbang Kepatuhan RI',
    centerTone: 'amber',
    centerRows: [
      { title: 'UU PDP No. 27/2022', desc: 'Anonimisasi PII (NIK, kontak)' },
      { title: 'UU ITE No. 1/2024', desc: 'Cegah konten fitnah & fraud' },
      { title: 'SE Menkominfo 9/2023', desc: 'Transparansi, keadilan, kontrol' },
    ],
    rightTitle: 'Prompt Aman Ter-anonim',
    rightTone: 'emerald',
    rightRows: [
      { text: 'Subjek: [KANDIDAT-A]', tone: 'emerald' },
      { text: 'NIK: [DIHAPUS]', tone: 'emerald' },
      { text: 'Rentang: [LEVEL-3]', tone: 'emerald' },
      { text: 'Skor Kinerja: 88/100' },
    ],
  },
  5: {
    kind: 'pillars-matrix',
    moduleId: 5,
    title: 'Kerangka 4D Framework',
    subtitle: 'Menyeimbangkan Peran AI & Kendali Manusia untuk AI Fluency',
    footer: 'Gunakan 4D secara utuh: Delegation -> Description -> Discernment -> Diligence.',
    stepCount: 4,
    pillars: [
      { title: 'D1 · Delegation', desc: 'Pilih tugas berulang vs keputusan kritis manusia.', tone: 'amber' },
      { title: 'D2 · Description', desc: 'Jelaskan konteks, batas, dan format output.', tone: 'sky' },
      { title: 'D3 · Discernment', desc: 'Audit fakta, logika, dan potensi bias AI.', tone: 'emerald' },
      { title: 'D4 · Diligence', desc: 'Lindungi data privasi & tanggung jawab akhir.', tone: 'violet' },
    ],
    matrixTitle: 'Impact-Implementation Matrix (D1)',
    quadrants: [
      { title: 'QUICK WINS', desc: 'Dampak tinggi, mudah diterapkan', tone: 'emerald' },
      { title: 'STRATEGIS', desc: 'Dampak tinggi, butuh integrasi', tone: 'sky' },
      { title: 'OTOMASI RINGAN', desc: 'Dampak sedang, hemat waktu rutin', tone: 'amber' },
      { title: 'HINDARI / MANUAL', desc: 'Risiko tinggi, tetap kendali manusia', tone: 'rose' },
    ],
  },
  6: {
    kind: 'before-after-meter',
    moduleId: 6,
    title: 'Effective Prompting',
    subtitle: 'Transformasi Prompt Kabur Menjadi Instruksi Presisi & Teruji',
    footer: 'Semakin jelas kriteria berhasil dan larangannya, semakin sedikit revisi manual.',
    stepCount: 4,
    beforeTitle: 'Prompt Kabur (Before)',
    beforePrompt: '"Buatkan materi rapat AI."',
    beforeIssues: [
      'Terlalu umum & klise',
      'Format tidak siap pakai',
      'Nada bicara salah sasaran',
    ],
    afterTitle: '4 Penguat Presisi (After)',
    layers: [
      { title: '1. Spesifisitas Aksi', desc: 'Kata kerja tegas + audiens manajer operasional' },
      { title: '2. Few-Shot Examples', desc: 'Sertakan 1-2 contoh format jawaban ideal' },
      { title: '3. Prompt Chaining', desc: 'Pecah tugas: Kerangka -> Draf -> Audit' },
      { title: '4. Batasan Negatif', desc: 'Larang jargon bertele-tele & klaim tanpa data' },
    ],
    scores: [28, 52, 76, 95],
  },
  7: {
    kind: 'rctfa-compiler',
    moduleId: 7,
    title: 'Formula Prompting RCTF-A',
    subtitle: 'Menyusun Prompt Profesional dengan 5 Komponen Terstruktur',
    footer: 'RCTF-A memastikan konteks tidak hilang dan output langsung sesuai kebutuhan audiens.',
    stepCount: 5,
    blocks: [
      { letter: 'R', name: 'Role', desc: 'Peran & keahlian spesifik model', tone: 'amber' },
      { letter: 'C', name: 'Context', desc: 'Situasi nyata & batas data aman', tone: 'sky' },
      { letter: 'T', name: 'Task', desc: 'Tugas tunggal terukur yang diminta', tone: 'emerald' },
      { letter: 'F', name: 'Format', desc: 'Struktur tabel, poin, atau JSON', tone: 'violet' },
      { letter: 'A', name: 'Action / Aim', desc: 'Tujuan keputusan & audiens akhir', tone: 'rose' },
    ],
    blueprintTitle: 'Prompt Blueprint Terkompilasi',
    sample: [
      { tag: '[Role]', line: 'Sebagai Konsultan Operasional UMKM,' },
      { tag: '[Context]', line: 'untuk kafe 4 staf dengan data teranonim,' },
      { tag: '[Task]', line: 'susun SOP pergantian shift harian,' },
      { tag: '[Format]', line: 'dalam tabel 4 kolom maks 10 baris,' },
      { tag: '[Aim]', line: 'siap diputuskan Kepala Shift Kamis sore.' },
    ],
  },
  8: {
    kind: 'mapping-rows',
    moduleId: 8,
    title: 'Hubungan 4D <-> RCTF-A',
    subtitle: 'Matriks Diagnosis: Memperbaiki Kegagalan Output dari Akarnya',
    footer: 'Salah diagnosa -> buang waktu; kenali pilar 4D mana yang bocor lalu perbaiki blok RCTF-A.',
    stepCount: 4,
    rows: [
      { left: 'D1 · Delegation', middle: 'Role (R) & Task (T)', right: 'Jangan paksa AI menebak fakta tanpa sumber' },
      { left: 'D2 · Description', middle: 'C, T, F, & Aim (A)', right: 'Letakkan tujuan & larangan di awal/akhir' },
      { left: 'D3 · Discernment', middle: 'Audit Task & Format', right: 'Minta asumsi & sitasi untuk cek halusinasi' },
      { left: 'D4 · Diligence', middle: 'Pagar Context (C)', right: 'Hapus PII sebelum mengirim prompt' },
    ],
  },
  9: {
    kind: 'env-grid',
    moduleId: 9,
    title: 'Ekosistem Google Gemini',
    subtitle: 'Workspace Terpadu, Canvas Split View, Gems & Deep Research',
    footer: 'Tips Gemini: Gunakan @Drive untuk menyambungkan dokumen asli sebelum membuat draf.',
    stepCount: 4,
    boxes: [
      { title: 'Workspace Terpadu (@)', tag: 'INTEGRASI', desc: 'Panggil @Gmail, @Google Drive, dan @Docs langsung dari kotak prompt.', tone: 'sky' },
      { title: 'Canvas Split View', tag: 'KOLABORASI', desc: 'Sunting draf dokumen atau kode interaktif di panel kanan tanpa scroll ulang.', tone: 'amber' },
      { title: 'Gems & Skills Kustom', tag: 'REUSABLE', desc: 'Simpan instruksi peran berulang dan lampiran referensi sebagai asisten tetap.', tone: 'emerald' },
      { title: 'Deep Research & Think', tag: 'PENALARAN', desc: 'Riset multi-langkah ber-sitasi dan penalaran mendalam untuk analisis kompleks.', tone: 'violet' },
    ],
  },
  10: {
    kind: 'env-grid',
    moduleId: 10,
    title: 'Ekosistem OpenAI ChatGPT',
    subtitle: 'Projects Terisolasi, Canvas Inline Edit, Custom GPTs & Apps',
    footer: 'Tips ChatGPT: Pisahkan pekerjaan sensitif ke dalam Project khusus agar konteks tidak tercampur.',
    stepCount: 4,
    boxes: [
      { title: 'Projects Terisolasi', tag: 'WORKSPACE', desc: 'Kumpulkan file, instruksi sistem, dan riwayat chat proyek dalam ruang terpisah.', tone: 'emerald' },
      { title: 'Canvas Inline Edit', tag: 'REVISI', desc: 'Blok paragraf atau fungsi kode spesifik untuk dipoles tanpa menulis ulang semua.', tone: 'sky' },
      { title: 'Deep Research', tag: 'LAPORAN', desc: 'Menelusuri puluhan sumber web lalu menyusun laporan riset terverifikasi.', tone: 'amber' },
      { title: 'Custom GPTs & Apps', tag: 'EKSTENSI', desc: 'Asisten kustom dengan Actions/MCP Apps serta kendali privasi memori.', tone: 'violet' },
    ],
  },
  11: {
    kind: 'env-grid',
    moduleId: 11,
    title: 'Ekosistem Anthropic Claude',
    subtitle: 'Projects 200K+, Artifacts Live Preview, Styles & Extended Thinking',
    footer: 'Tips Claude: Buka jendela chat baru saat berganti topik agar jendela konteks tetap tajam dan hemat.',
    stepCount: 4,
    boxes: [
      { title: 'Projects Konteks Besar', tag: 'MEMORI', desc: 'Simpan basis pengetahuan dokumen besar dan instruksi tim di satu Project.', tone: 'amber' },
      { title: 'Artifacts Panel', tag: 'LIVE PREVIEW', desc: 'Hasilkan HTML, React, SVG, atau dokumen langsung di panel pratinjau samping.', tone: 'sky' },
      { title: 'Styles & Tone Preset', tag: 'GAYA BAHASA', desc: 'Atur gaya penulisan Formal, Ringkas, atau Edukatif secara konsisten.', tone: 'emerald' },
      { title: 'Extended Thinking & MCP', tag: 'AGENTIK', desc: 'Tampilkan alur berpikir sebelum menjawab serta sambungkan alat via MCP.', tone: 'violet' },
    ],
  },
  12: {
    kind: 'notebook-pipeline',
    moduleId: 12,
    title: 'NotebookLM & Grounded AI',
    subtitle: 'Jawaban Terkunci pada Sumber Anda + Sitasi Klik Langsung',
    footer: 'NotebookLM ideal untuk riset dokumen tebal karena setiap klaim tertaut ke halaman sumbernya.',
    stepCount: 4,
    sourcesTitle: '1. Sumber Terunggah',
    sources: [
      'PDF Regulasi UU PDP',
      'Google Docs SOP Tim',
      'Slide Materi Pelatihan',
      'Tautan Artikel Resmi',
    ],
    engineTitle: '2. Grounded Engine',
    engineSubtitle: 'Fakta dikunci ke sumber pilihan',
    citationBox: {
      title: 'Jawaban + Sitasi [1] [2]',
      desc: 'Klik nomor untuk lompat ke kutipan',
    },
    guardBox: {
      title: 'Anti-Halusinasi Eksternal',
      desc: 'Jika info absen -> akui tidak ada',
    },
    studioTitle: '3. Studio Output',
    studioOutputs: [
      { name: 'Audio Overview', desc: 'Podcast diskusi >50 bahasa' },
      { name: 'Video Overview', desc: 'Ringkasan visual naratif' },
      { name: 'Mind Map', desc: 'Peta konsep interaktif' },
      { name: 'Study Guide', desc: 'Ringkasan & kartu kuis' },
    ],
  },
  13: {
    kind: 'flow-json',
    moduleId: 13,
    title: 'Google AI Studio, PRD & Turunannya',
    subtitle: 'Dari System Instructions hingga Skema JSON & Build Mode',
    footer: 'Gunakan PRD sebagai jembatan dari ide chat menjadi spesifikasi teknis yang konsisten.',
    stepCount: 4,
    steps: [
      { title: '1. Workbench', desc: 'System Instructions + Search Grounding', tag: 'Parameter temp & batas', tone: 'sky' },
      { title: '2. Dokumen PRD', desc: 'User flow, scope, dan kriteria terima', tag: 'Blueprint produk', tone: 'amber' },
      { title: '3. Structured JSON', desc: 'Output skema ketat siap dibaca API/DB', tag: 'Anti-format berantakan', tone: 'emerald' },
      { title: '4. Build Mode', desc: 'Prototipe aplikasi web -> Firebase / Cloud Run', tag: 'Jalur produksi', tone: 'violet' },
    ],
    jsonTitle: 'Contoh Turunan Structured Output (JSON Schema):',
    jsonLines: [
      '{ "modul": "AI Studio", "target_user": "Tim Produk", "prioritas": "P0",',
      '  "kriteria_lulus": ["Validasi skema JSON", "Siap deploy Firebase Studio"] }',
    ],
  },
  14: {
    kind: 'three-column-flow',
    moduleId: 14,
    title: 'Connector: Gemini, GPT, Claude',
    subtitle: 'Standar MCP (Model Context Protocol), Izin Baca/Tulis, dan Guardrail Elicitation (Jeda Izin Manusia)',
    footer: 'Prinsip least privilege: berikan akses Read-Only lebih dulu; wajibkan konfirmasi untuk aksi Write.',
    stepCount: 3,
    variant: 'mcp',
    leftTitle: 'Host AI Client',
    leftTone: 'sky',
    leftRows: [
      { text: 'Gemini @Apps' },
      { text: 'ChatGPT MCP Apps' },
      { text: 'Claude Connectors' },
    ],
    centerTitle: 'Protokol MCP + Guard',
    centerTone: 'amber',
    centerRows: [
      { title: 'Read-Only Default', desc: 'Baca email/dokumen aman', tone: 'emerald' },
      { title: 'Write + Elicitation', desc: 'Konfirmasi manusia sebelum kirim/hapus', tone: 'amber' },
      { title: 'Anti Prompt-Injection', desc: 'Tolak perintah tersembunyi di dokumen', tone: 'rose' },
    ],
    rightTitle: 'Alat Eksternal',
    rightTone: 'emerald',
    rightRows: [
      { text: 'Google Drive / Docs' },
      { text: 'Notion / Database' },
      { text: 'Slack / Email Tim' },
    ],
  },
  15: {
    kind: 'progressive-tiers',
    moduleId: 15,
    title: 'Skills: Standar Terbuka SKILL.md',
    subtitle: 'Pemuatan Progresif 3 Tingkat untuk Hemat Token & Akurasi Trigger',
    footer: 'Progressive Loading mencegah prompt bengkak: hemat konteks meski puluhan Skill terpasang.',
    stepCount: 3,
    tiers: [
      {
        title: 'Tier 1: YAML Frontmatter (~100 token)',
        desc: 'name & description dipindai selalu agar trigger tepat saat topik cocok.',
        tone: 'emerald',
      },
      {
        title: 'Tier 2: Instruksi SOP (SKILL.md Body)',
        desc: 'Langkah kerja dimuat penuh HANYA ketika Skill terpilih aktif.',
        tone: 'amber',
      },
      {
        title: 'Tier 3: Scripts / Templates / Assets',
        desc: 'Skrip utilitas & contoh referensi dipanggil seperlunya saat eksekusi.',
        tone: 'sky',
      },
    ],
    codeTitle: 'Struktur SKILL.md',
    codeLines: [
      { text: '---', tone: 'emerald', tier: 0 },
      { text: 'name: audit-kontrak-umkm', tone: 'emerald', tier: 0 },
      { text: 'description: Audit klausul', tone: 'emerald', tier: 0 },
      { text: '  risiko & kewajiban UU PDP', tone: 'emerald', tier: 0 },
      { text: '---', tone: 'emerald', tier: 0 },
      { text: '# Langkah Eksekusi (SOP)', tone: 'amber', tier: 1 },
      { text: '1. Tandai klausul penalti', tone: 'amber', tier: 1 },
      { text: '2. Cek PII tanpa enkripsi', tone: 'amber', tier: 1 },
      { text: 'scripts/export_ringkasan.py', tone: 'sky', tier: 2 },
    ],
  },
  16: {
    kind: 'composite-plugin',
    moduleId: 16,
    title: 'Plugin: Bundel Komposit Modern',
    subtitle: 'Menggabungkan Connector MCP + SKILL.md + UI/Perintah dalam Satu Paket',
    footer: 'Plugin = paket komposit; sebelum memasang, audit sumber & cakupan izin aksesnya.',
    stepCount: 4,
    parts: [
      { title: 'Connector (MCP)', desc: 'Akses data & tool eksternal', tone: 'sky' },
      { title: 'SKILL.md', desc: 'SOP & keahlian terstruktur', tone: 'amber' },
      { title: 'UI / Slash Command', desc: 'Tombol, panel & slash command', tone: 'violet' },
    ],
    bundleTitle: 'Plugin Terpaket (Gemini / GPT / Claude)',
    auditItems: [
      '1. Verifikasi penerbit & sumber marketplace resmi',
      '2. Cek izin minimal (apakah minta akses berlebih?)',
      '3. Pisahkan akun kerja dari plugin eksperimental',
      '4. Tinjau ulang izin secara berkala di tim',
    ],
  },
  17: {
    kind: 'landscape-hub',
    moduleId: 17,
    title: 'Lanskap AI & Proyeksi Ekosistem (Menuju 2030)',
    subtitle: 'Memilih Platform Tepat untuk Visual, Privasi, Open-Weight & Agent',
    footer: 'Jangan terpaku pada 1 chatbot: cocokkan kebutuhan privasi, visual, biaya API, dan agen.',
    stepCount: 5,
    nodes: [
      { title: 'Google Flow & Muse AI', desc: 'Produksi video, adegan sinematik & aset kreatif', tone: 'rose' },
      { title: 'Duck.ai', desc: 'Obrolan multi-model anonim berfokus privasi tinggi', tone: 'emerald' },
      { title: 'Qwen & Hugging Face', desc: 'Model open-weight (bobot terbuka bisa pasang lokal) & hub komunitas riset', tone: 'sky' },
      { title: 'Google Antigravity', desc: 'Lingkungan agen coding & otomasi tugas multi-step', tone: 'amber' },
      { title: 'OpenRouter', desc: 'Satu API router untuk ratusan model dengan benchmark (uji patokan) biaya', tone: 'violet' },
    ],
  },
  18: {
    kind: 'hitl-roadmap',
    moduleId: 18,
    title: 'AI for Productivity (Human-in-the-Loop)',
    subtitle: 'Menghemat Jam Kerja Rutin dengan Rencana Adopsi 30-60-90 Hari',
    footer: 'Produktivitas sejati datang dari kombinasi kecepatan AI dan validasi akhir manusia.',
    stepCount: 3,
    barTitle: 'Formula Human-in-the-Loop (Reclaim the Clock)',
    aiShareLabel: 'Draf Awal AI (70%): Ringkasan, Kerangka, Ide',
    humanShareLabel: 'Kendali Manusia (30%)',
    phases: [
      {
        period: 'Hari 1 - 30',
        title: 'Fondasi Pribadi',
        desc: 'Bangun Pustaka Prompt (RCTF-A / PREP) & terapkan pada 2 tugas rutin mingguan.',
        tone: 'sky',
      },
      {
        period: 'Hari 31 - 60',
        title: 'Otomasi Alur Kerja',
        desc: 'Gabungkan AI + Sheets + Slide, sesuai cek keamanan UU PDP.',
        tone: 'amber',
      },
      {
        period: 'Hari 61 - 90',
        title: 'Skala Tim & Audit',
        desc: 'Dokumentasikan SOP tim, evaluasi efisiensi jam kerja & akurasi.',
        tone: 'emerald',
      },
    ],
  },
  19: {
    kind: 'env-grid',
    moduleId: 19,
    title: 'Peta 50 Kosakata AI Compendium',
    subtitle: 'Menyatukan Bahasa Dasar AI, Data & Model, LLM/RAG, hingga AI Safety',
    footer: 'Alur Kompendium: Data menjadi pondasi -> Model mengenali pola -> Manusia memberi arah & makna.',
    stepCount: 4,
    boxes: [
      { title: '1. Dasar AI & Manusia (01-08)', tag: 'FONDASI', desc: 'Sistem AI, Otomasi, ANI (AI khusus 1 tugas) vs AGI (AI serbaguna hipotetis) & Human-in-the-Loop.', tone: 'sky' },
      { title: '2. Data, ML & Evaluasi (09-27)', tag: 'PROSES BELAJAR', desc: 'Dataset berlabel, Bias Data, Neural Network, Training/Validation/Test & Inference (pakai nyata).', tone: 'amber' },
      { title: '3. LLM, Vector DB & RAG (28-37)', tag: 'GENERATIF', desc: 'Token, Context Window, Embedding (peta makna), Vector DB & Fine-Tuning (latih ulang khusus).', tone: 'emerald' },
      { title: '4. Agen, Safety & Oversight (38-50)', tag: 'TATA KELOLA', desc: 'Multimodal, Tool Use, antisipasi Hallucination (karangan palsu), Explainability & Review/Stop.', tone: 'violet' },
    ],
  },
  20: {
    kind: 'env-grid',
    moduleId: 20,
    title: 'Peta 20 Bidang & 100+ AI Tools (Edisi 2026)',
    subtitle: 'Pilih Tool Berdasarkan Pekerjaan yang Ingin Diselesaikan, Bukan Sekadar Tren',
    footer: 'Alur seleksi: 01 Pilih kebutuhan -> 02 Uji paket gratis -> 03 Verifikasi hasil -> 04 Upgrade bila perlu.',
    stepCount: 4,
    boxes: [
      { title: 'Riset, PDF & Tulis (01-05)', tag: 'AKURASI', desc: 'ChatGPT/Claude/Gemini, Perplexity, Consensus/Elicit, NotebookLM & LanguageTool.', tone: 'sky' },
      { title: 'Slide, Desain, Video & Musik (06-11)', tag: 'KREATIF', desc: 'Gamma, Canva, Firefly/Ideogram, CapCut/Runway, ElevenLabs & Suno (cek lisensi).', tone: 'amber' },
      { title: 'Coding, Builder, Rapat & Data (12-16)', tag: 'TEKNIS & TIM', desc: 'Cursor/Copilot, Lovable/Bolt/v0, Notion, Fathom/tl;dv & Google Colab/Julius AI.', tone: 'emerald' },
      { title: 'Pasar, Bahasa, Belajar & Upgrade (17-20)', tag: 'STRATEGI', desc: 'Google Trends, Buffer, DeepL, Khanmigo/Quizlet + cek Kuota, Ekspor, Lisensi & Wilayah.', tone: 'violet' },
    ],
  },
};
