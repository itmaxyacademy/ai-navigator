import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Plus,
  Settings,
  Grid,
  Share2,
  Copy,
  BarChart2,
  Sparkles,
  Sliders,
  MoreVertical,
  ChevronRight,
  Play,
  FileText,
  Upload,
  Globe,
  HardDrive,
  Link,
  X,
  Send,
  HelpCircle,
  Monitor,
  Smartphone,
  Check,
  RefreshCw,
  Mic,
  Video,
  FileSpreadsheet,
  Layers,
  BrainCircuit,
  MessageSquare,
  Award,
  Zap,
  Info,
  CheckSquare,
  Square,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FormattedOutput } from './FormattedOutput';
import { ReplicaModalShell } from './ReplicaModalShell';

interface ModalContent {
  title: string;
  category: string;
  badge: string;
  description: string;
  keyFeatures: string[];
  howToUse: string;
  actionButtonText?: string;
  actionKey?: string;
}

export const GeminiNotebookReplica: React.FC = () => {
  // Device view mode: 'desktop' or 'mobile'
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return 'mobile';
    }
    return 'desktop';
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setViewMode('mobile');
    }
  }, []);
  // Active mobile tab: 'sources' | 'chat' | 'studio'
  const [mobileTab, setMobileTab] = useState<'sources' | 'chat' | 'studio'>('chat');

  // Notebook state
  const [notebookTitle, setNotebookTitle] = useState('Human Capital Development');
  const [isShared, setIsShared] = useState(true);

  // Active Modals
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [explanationModal, setExplanationModal] = useState<ModalContent | null>(null);

  // Configure Chat modal state
  const [chatGoal, setChatGoal] = useState<'Default' | 'Learning Guide' | 'Custom'>('Default');
  const [responseLength, setResponseLength] = useState<'Default' | 'Longer' | 'Shorter'>('Default');

  // Customize Experience modal state
  const [isCustomSummary, setIsCustomSummary] = useState(false);
  const [customSummaryText, setCustomSummaryText] = useState(
    'Buku panduan eksekutif Maxy Academy mengenai transformasi Human Capital Indonesia 2045 berbasis AI, pendidikan inklusif, dan strategi efisiensi talenta digital.'
  );

  // Sources state
  const [sources, setSources] = useState([
    { id: 1, title: 'Coaching for Human Capital Development in Digital Era.pdf', type: 'PDF', checked: true },
    { id: 2, title: 'Data-Driven Decision Making in Entrepreneurship.pdf', type: 'PDF', checked: true },
    { id: 3, title: 'Digital Human Formulasi Pengembangan Talent 2025.pdf', type: 'PDF', checked: true },
    { id: 4, title: 'Education, Human Capital Investment, and AI.pdf', type: 'PDF', checked: true },
    { id: 5, title: 'Human Capital, Innovation, and Disruption Strategy.pdf', type: 'PDF', checked: true },
    { id: 6, title: 'Manajemen Pengembangan Human Capital Maxy Academy.pdf', type: 'PDF', checked: true },
    { id: 7, title: 'Optimal Enterprise Structures & Process Flow.pdf', type: 'PDF', checked: true },
    { id: 8, title: 'Silabus Pengembangan Human Capital Maxy Academy.doc', type: 'DOC', checked: true },
    { id: 9, title: 'SKKNI 2020-149 SKKNI Manajemen Sumber Daya Manusia.pdf', type: 'PDF', checked: true },
    { id: 10, title: 'TEORI PEMBANGUNAN SUMBER DAYA MANUSIA MODERN.pdf', type: 'PDF', checked: true },
    { id: 11, title: 'The Education Myth: How Human Capital Works.pdf', type: 'PDF', checked: true },
    { id: 12, title: 'The Rise of Neoliberal Philosophy in HR.pdf', type: 'PDF', checked: true },
    { id: 13, title: 'Transformasi Human Capital Indonesia 2045 (Maxy).pdf', type: 'PDF', checked: true },
  ]);

  const [selectAll, setSelectAll] = useState(true);
  const [searchSourceQuery, setSearchSourceQuery] = useState('');

  // Interactive Chat State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{
    id: string;
    sender: 'user' | 'gemini';
    text: string;
    sourcesCount?: number;
    citations?: string[];
  }>>([
    {
      id: 'm1',
      sender: 'user',
      text: 'Berdasarkan 13 sumber dokumen ini, apa pilar utama transformasi Human Capital Indonesia 2045 yang dirumuskan oleh Maxy Academy?',
    },
    {
      id: 'm2',
      sender: 'gemini',
      text: `Berdasarkan analisis terintegrasi dari 13 dokumen riset Anda, berikut 3 pilar utama transformasi Human Capital Maxy Academy untuk Golden Indonesia 2045:

1. **Recurve Strategy & Adopsi AI**: Menggabungkan kecerdasan buatan (AI) dengan pengembangan karakter kepemimpinan untuk meningkatkan produktivitas tenaga kerja [Sumber 1, 6, 13].
2. **Standardisasi SKKNI & Sertifikasi Digital**: Penyelarasan silabus pelatihan dengan Standar Kompetensi Kerja Nasional Indonesia (SKKNI) guna menekan mismatch ketenagakerjaan [Sumber 8, 9].
3. **Data-Driven Decision Making**: Menerapkan analitik SDM berbasis data untuk evaluasi kinerja objektif dan pelatihan berkesinambungan [Sumber 2, 7].`,
      sourcesCount: 13,
      citations: ['Sumber 1', 'Sumber 6', 'Sumber 8', 'Sumber 9', 'Sumber 13'],
    }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Audio Player State
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeAudioTitle, setActiveAudioTitle] = useState('Membongkar "Human Capital": Dari Teori ke Eksekusi Maxy Academy');
  const [toastNotice, setToastNotice] = useState<string | null>(null);
  const [studioOutputPreview, setStudioOutputPreview] = useState<{ title: string; badge: string; body: string } | null>(null);
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [inlineSourceType, setInlineSourceType] = useState<'upload' | 'url' | 'copied' | null>(null);
  const [inlineSourceInput, setInlineSourceInput] = useState('');

  const showToastNotice = (msg: string) => {
    setToastNotice(msg);
    setTimeout(() => setToastNotice(null), 3000);
  };

  // Studio Artifacts List
  const [studioArtifacts, setStudioArtifacts] = useState([
    {
      id: 'a1',
      type: 'audio',
      title: 'Membongkar "Human Capital": Dari Teori ke Eksekusi Maxy Academy',
      duration: '19:29',
      sourcesCount: 13,
      timeAgo: 'Baru saja',
    },
    {
      id: 'a2',
      type: 'note',
      title: 'Human Capital Development Quiz for Maxy Academy Students',
      timeAgo: '2 hari lalu',
    },
    {
      id: 'a3',
      type: 'audio',
      title: 'Human Capital Transformation Podcast #2 (Ringkasan Eksekutif)',
      duration: '50:49',
      sourcesCount: 12,
      timeAgo: '5 hari lalu',
    },
    {
      id: 'a4',
      type: 'note',
      title: 'Rekomendasi Kebijakan Pengembangan Talent Digital 2045',
      timeAgo: '1 minggu lalu',
    },
  ]);

  // Feature Explanation Dictionary (ChatGPT Simulator Style)
  const featureModalData: Record<string, ModalContent> = {
    'sources-panel': {
      title: 'Panel Sumber Dokumen (Sources Panel)',
      category: 'Grounded Data Management',
      badge: 'Hingga 50 Dokumen',
      description: 'Fitur unik Gemini Notebook yang memungkinkan Anda mengunggah PDF, Google Docs, link website, teks, dan video YouTube. AI hanya akan memberikan respon berbasis data yang ada di panel ini (Zero Hallucination).',
      keyFeatures: [
        'Dukungan format PDF, DOCX, TXT, Google Drive, URL Web, & YouTube transcript',
        'Toggle centang untuk memilih sumber mana yang ingin diaktifkan pada chat',
        'Pencarian web otomatis langsung dari dalam notebook untuk menambah referensi'
      ],
      howToUse: 'Klik "+ Add sources" untuk mengunggah berkas atau memasukkan link. Centang dokumen yang ingin dijadikan acuan analisa.'
    },
    'configure-chat': {
      title: 'Pengaturan Gaya Chat (Configure Chat)',
      category: 'Persona & Response Customization',
      badge: 'Kustomisasi AI',
      description: 'Sesuaikan gaya percakapan NotebookLM sesuai kebutuhan riset Anda. Anda dapat menentukan peran AI (seperti Learning Guide atau Pakar SDM) dan mengatur panjang respon.',
      keyFeatures: [
        'Pilihan Peran: Default, Learning Guide (Panduan Belajar), atau Custom Persona',
        'Pengaturan Panjang Respon: Default, Longer (Mendalam), atau Shorter (Ringkas)',
        'Respon yang disesuaikan secara dinamis tanpa mengubah isi data sumber'
      ],
      howToUse: 'Klik ikon sliders di header Chat untuk membuka modal "Configure Chat", pilih gaya persona lalu simpan.'
    },
    'audio-overview': {
      title: 'Audio Overview (Podcast AI 2 Narator)',
      category: 'Studio Output',
      badge: 'Fitur Unggulan',
      description: 'Mengubah kumpulan dokumen riset Anda menjadi diskusi podcast audio berdurasi ~10-20 menit secara otomatis. Dibawakan oleh 2 host AI (pria & wanita) dengan gaya percakapan alami, interaktif, dan mudah dipahami.',
      keyFeatures: [
        'Diskusi interaktif 2 narator AI yang mendalami poin-poin krusial dari dokumen',
        'Penyederhanaan materi akademik & teknis menjadi obrolan audio santai',
        'Dapat didengarkan secara streaming atau diunduh untuk belajar saat bepergian'
      ],
      howToUse: 'Klik kartu "Audio Overview" di Studio untuk mendengarkan diskusi podcast yang digenerasi dari dokumen Anda.',
 actionButtonText: ' ️ Putar Podcast Audio AI',
      actionKey: 'play-audio'
    },
    'slide-deck': {
      title: 'Slide Deck (Presentasi Otomatis)',
      category: 'Presentation Studio',
      badge: 'BETA Feature',
      description: 'Menghasilkan struktur slide presentasi yang siap pakai dari seluruh berkas riset Anda. Lengkap dengan poin-poin utama, ringkasan eksekutif, dan susunan materi terstruktur per slide.',
      keyFeatures: [
        'Generasi alur slide otomatis dari pendahuluan hingga kesimpulan',
        'Ekstraksi data statistik dan fakta penting langsung dari sumber terverifikasi',
        'Siap diimpor ke Google Slides atau Microsoft PowerPoint'
      ],
      howToUse: 'Klik "Slide Deck" di Studio untuk menghasilkan draf presentasi otomatis berdasarkan dokumen aktif.',
 actionButtonText: ' Generasi Slide Deck Presentasi',
      actionKey: 'generate-slide-deck'
    },
    'video-overview': {
      title: 'Video Overview (Ringkasan Visual & Skrip Video)',
      category: 'Multimedia Studio',
      badge: 'Visual Content',
      description: 'Membuat ringkasan skrip video pendek (format penjelasan ala YouTube/Reels/TikTok) yang merangkum poin-poin krusial dokumen riset Anda secara dinamis dengan panduan narasi visual.',
      keyFeatures: [
        'Format skrip video lengkap dengan petunjuk adegan visual (b-roll) dan voiceover',
        'Pembagian segmen video berdasarkan bab atau topik utama dokumen',
        'Ideal untuk materi penjelasan cepat dan video pembelajaran singkat'
      ],
      howToUse: 'Klik "Video Overview" di Studio untuk membuat skrip dan ringkasan visual video.',
 actionButtonText: ' Buat Skrip & Video Overview',
      actionKey: 'generate-video'
    },
    'mind-map': {
      title: 'Mind Map (Peta Konsep & Visualisasi Hubungan)',
      category: 'Knowledge Mapping',
      badge: 'Visual Diagram',
      description: 'Memetakan keterkaitan antar konsep, teori, dan data dalam dokumen Anda ke dalam diagram cabang (Mind Map) interaktif untuk mempermudah pemahaman struktur riset.',
      keyFeatures: [
        'Visualisasi hierarki topik dari cabang utama hingga sub-topik mendetail',
        'Menghubungkan benang merah antara berbagai berkas riset yang berbeda',
        'Format interaktif yang dapat diperluas sesuai fokus analisis'
      ],
      howToUse: 'Klik "Mind Map" di Studio untuk menyusun diagram cabang keterkaitan konsep secara visual.',
 actionButtonText: ' Tampilkan Mind Map Konsep',
      actionKey: 'generate-mindmap'
    },
    'reports': {
      title: 'Reports (Laporan Eksekutif & Ringkasan Komprehensif)',
      category: 'Executive Synthesis',
      badge: 'Document Synthesis',
      description: 'Menyusun laporan eksekutif resmi yang menggabungkan temuan utama, analisis SWOT, rekomendasi kebijakan, dan matriks strategi dari seluruh berkas yang Anda analisis.',
      keyFeatures: [
        'Format dokumen profesional dengan bab terstruktur dan ringkasan eksekutif',
        'Penyorotan rekomendasi tindakan nyata (actionable insights) untuk manajemen',
        'Sitasi lengkap yang terhubung langsung ke berkas sumber'
      ],
      howToUse: 'Klik "Reports" di Studio untuk menyusun draft laporan eksekutif komprehensif.',
 actionButtonText: ' Susun Laporan Eksekutif',
      actionKey: 'generate-reports'
    },
    'flashcards': {
      title: 'Flashcards (Kartu Hafalan Interaktif)',
      category: 'Interactive Learning',
      badge: 'Study Assistant',
      description: 'Menghasilkan himpunan kartu hafalan (Flashcards) dua sisi yang berisi istilah kunci, definisi, dan konsep penting dari materi dokumen Anda untuk latihan mandiri.',
      keyFeatures: [
        'Pertanyaan/Terminologi di sisi depan dan Penjelasan di sisi belakang',
        'Deteksi otomatis istilah teknis dan konsep penting dari dokumen',
        'Metode pengulangan berjeda (spaced repetition) untuk memantapkan pemahaman'
      ],
      howToUse: 'Klik "Flashcards" di Studio untuk membuka modul latihan kartu hafalan interaktif.',
 actionButtonText: ' Buka Flashcards Interaktif',
      actionKey: 'generate-flashcards'
    },
    'quiz': {
      title: 'Quiz (Kuis & Soal Pilihan Ganda)',
      category: 'Assessment Studio',
      badge: 'Evaluasi Pemahaman',
      description: 'Membuat bank soal kuis pilihan ganda lengkap dengan kunci jawaban, pembahasan mendetail, dan sitasi dokumen untuk menguji pemahaman Anda atau tim terhadap materi.',
      keyFeatures: [
        'Variasi tingkat kesulitan soal (Dasar, Menengah, Lanjutan)',
        'Kunci jawaban disertai pembahasan ilmiah dari dokumen sumber',
        'Sangat berguna untuk evaluasi peserta pelatihan di Maxy Academy'
      ],
      howToUse: 'Klik "Quiz" di Studio untuk menyusun soal uji pemahaman secara otomatis.',
 actionButtonText: ' Mulai Kuis Pilihan Ganda',
      actionKey: 'generate-quiz'
    },
    'infographic': {
      title: 'Infographic (Infografis Ringkasan Data)',
      category: 'Visual Analytics',
      badge: 'BETA Feature',
      description: 'Merangkum angka, data statistik, tren, dan alur proses dari dokumen menjadi tata letak infografis visual yang bersih dan siap dibagikan.',
      keyFeatures: [
        'Penyajian angka statistik utama dalam format grafik dan diagram ringkas',
        'Highlight poin-poin penting dengan tata letak visual berdaya tarik tinggi',
        'Sangat efisien untuk presentasi laporan visual cepat'
      ],
      howToUse: 'Klik "Infographic" di Studio untuk membuat ringkasan infografis visual.',
 actionButtonText: ' Tampilkan Infografis',
      actionKey: 'generate-infographic'
    },
    'data-table': {
      title: 'Data Table (Tabel Matriks & Spreadsheet Data)',
      category: 'Data Structuring',
      badge: 'Structured Data',
      description: 'Mengekstrak data terstruktur, perbandingan angka, jadwal, dan matriks evaluasi dari berbagai dokumen lalu menyajikannya dalam bentuk tabel yang dapat diekspor.',
      keyFeatures: [
        'Ekstraksi otomatis tabel perbandingan dan matriks indikator KPI',
        'Format bersih yang mudah disalin ke Google Sheets atau Microsoft Excel',
        'Sangat efisien untuk analisis komparatif antar beberapa laporan'
      ],
      howToUse: 'Klik "Data Table" di Studio untuk mengekstrak dan menyusun tabel data terstruktur.',
 actionButtonText: ' Ekstrak Tabel Data Terstruktur',
      actionKey: 'generate-datatable'
    },
    'copy': {
      title: 'Copy Link (Salin Tautan Notebook)',
      category: 'Quick Sharing',
      badge: 'Navigasi Atas',
      description: 'Fitur untuk menyalin tautan unik (URL) NotebookLM ini langsung ke clipboard perangkat Anda. Tautan ini memudahkan berbagi riset dengan rekan kerja.',
      keyFeatures: [
        'Salin URL instan satu kali klik',
        'Akses cepat bagi rekan tim yang sudah diberi izin akses',
        'Mempermudah penyebaran bahan riset di grup komunikasi Maxy Academy'
      ],
      howToUse: 'Klik tombol "Copy" di bar navigasi atas untuk menyalin link notebook.',
 actionButtonText: ' Salin Tautan Sekarang',
      actionKey: 'do-copy'
    },
    'share': {
      title: 'Share (Bagikan Akses Notebook)',
      category: 'Collaboration',
      badge: 'Access Control',
      description: 'Mengatur tingkat privasi dan membagikan akses notebook ini kepada orang lain. Anda dapat mengatur apakah penerima dapat mengedit atau hanya melihat.',
      keyFeatures: [
        'Pengaturan opsi akses: Private, Shared dengan email, atau Public Link',
        'Pengaturan hak akses: Viewer (Hanya Baca) atau Editor (Pengedit)',
        'Kolaborasi interaktif pada berkas dokumen dan chat grounded'
      ],
      howToUse: 'Klik tombol "Share" di bar navigasi atas untuk mengelola hak akses dan mengundang kolaborator.',
 actionButtonText: ' Bagikan Akses Notebook',
      actionKey: 'do-share'
    },
    'analytics': {
      title: 'Analytics (Analitik Penggunaan Notebook)',
      category: 'Performance Insights',
      badge: 'Data Analytics',
      description: 'Dasbor statistik yang memperlihatkan aktivitas riset di dalam notebook ini: jumlah query chat, dokumen terbanyak disitasi, serta durasi penggunaan studio.',
      keyFeatures: [
        'Statistik frekuensi sitasi untuk setiap berkas dokumen di Sources Panel',
        'Metrik pertanyaan paling sering diajukan dan kategori topik riset',
        'Laporan efisiensi riset tim Maxy Academy'
      ],
      howToUse: 'Klik tombol "Analytics" di bar navigasi atas untuk membuka statistik penggunaan notebook.',
 actionButtonText: ' Lihat Analitik Riset',
      actionKey: 'do-analytics'
    },
    'settings': {
      title: 'Settings (Pengaturan & Branding Notebook)',
      category: 'System Configuration',
      badge: 'Preferences',
      description: 'Jendela pengaturan utama notebook untuk mengubah judul proyek, mengunggah banner sampul kustom, menyunting ringkasan manual, dan mengatur privasi.',
      keyFeatures: [
        'Ubah judul proyek riset & upload banner sampul kustom',
        'Set Custom Notebook Summary untuk memberikan instruksi konteks awal pada AI',
        'Pengaturan privasi dan manajemen hapus/ekspor notebook'
      ],
      howToUse: 'Klik tombol "Settings" di bar navigasi atas untuk membuka modal kustomisasi notebook.',
 actionButtonText: ' ️ Buka Pengaturan Notebook',
      actionKey: 'do-settings'
    },
    'studio-tools': {
      title: 'Studio Alat Bantu Belajar & Presentasi',
      category: 'Content Generation',
      badge: 'Multi-Format Output',
      description: 'Menghasilkan berbagai format materi pembelajaran secara otomatis dari sumber Anda, termasuk Mind Map, Slide Deck, Flashcards, Quiz, Infografis, dan Data Table.',
      keyFeatures: [
        'Slide Deck & Mind Map otomatis untuk bahan presentasi',
        'Quiz & Flashcards interaktif untuk menguji pemahaman',
        'Infografis & Data Table untuk merangkum data statistik'
      ],
      howToUse: 'Pilih salah satu kartu di Studio (misalnya Slide Deck atau Quiz) untuk membuat artefak baru secara instan.'
    },
    'customize-experience': {
      title: 'Kustomisasi Pengalaman & Ringkasan Notebook',
      category: 'Notebook Branding',
      badge: 'Metadata & Cover',
      description: 'Ubah judul notebook, unggah gambar sampul khusus, serta tetapkan ringkasan kustom yang menggambarkan inti riset Maxy Academy.',
      keyFeatures: [
        'Pengubahan Judul & Banner Sampul Notebook',
        'Set Custom Notebook Summary untuk instruksi pengenalan khusus',
        'Gunakan sebagai templat riset tim atau organisasi'
      ],
      howToUse: 'Klik tombol "Customize" di bawah judul notebook pada panel Chat untuk membuka opsi kustomisasi.'
    }
  };

  const handleModalAction = (actionKey?: string) => {
    if (!actionKey) return;
    setExplanationModal(null);

    const createStudioPreview = (title: string, badge: string, body: string) => {
      const checkedCount = sources.filter(s => s.checked).length;
      setStudioArtifacts(prev => [
        { id: Date.now().toString(), type: 'note', title, timeAgo: `Baru saja · ${checkedCount} sumber` },
        ...prev,
      ]);
      setStudioOutputPreview({ title, badge, body });
      showToastNotice(`Output "${title}" dibuat di Studio.`);
    };

    switch (actionKey) {
      case 'play-audio':
        setIsPlayingAudio(true);
        setActiveAudioTitle('Membongkar "Human Capital": Dari Teori ke Eksekusi Maxy Academy');
        showToastNotice('Memutar Audio Overview (Interactive Mode siap).');
        break;
      case 'generate-slide-deck':
        createStudioPreview(
          'Slide Deck: Transformasi Human Capital 2045',
          'Slide Deck (6 Slide)',
          'Slide 1: Ringkasan Eksekutif & Target Talenta 2045 [Sumber 1, 13]\nSlide 2: Recurve Strategy & Kolaborasi AI [Sumber 6]\nSlide 3: Penyelarasan SKKNI & Sertifikasi Digital [Sumber 8, 9]\nSlide 4: Matriks KPI Berbasis Data [Sumber 2, 7]\nSlide 5: Peta Jalan 90 Hari Tim HR\nSlide 6: Risiko Privasi & Mitigasi UU PDP'
        );
        break;
      case 'generate-video':
        createStudioPreview(
          'Video Overview & Skrip Narasi',
          'Video Brief (3 Scene)',
          'Scene 1 (00:00-00:25): Masalah kesenjangan talenta digital [Sumber 13]\nScene 2 (00:25-01:10): Solusi SKKNI + AI Recurve [Sumber 6, 9]\nScene 3 (01:10-01:45): Evaluasi KPI berbasis data [Sumber 2]'
        );
        break;
      case 'generate-mindmap':
        createStudioPreview(
          'Mind Map: Peta Konsep Human Capital',
          'Peta Konsep Interaktif',
          'Inti: Human Capital 2045\n├─ Pilar 1: AI & Leadership -> Recurve Strategy [Sumber 1, 6]\n├─ Pilar 2: Standar Kompetensi -> SKKNI MSDM [Sumber 8, 9]\n└─ Pilar 3: Pengukuran -> Data-Driven KPI [Sumber 2, 7]'
        );
        break;
      case 'generate-reports':
        createStudioPreview(
          'Laporan Eksekutif Maxy Academy',
          'Briefing Document',
          'Ringkasan 1 halaman teraudit dari sumber tercentang: memadukan upskilling AI, sertifikasi SKKNI, dan evaluasi KPI triwulanan dengan risiko halusinasi minimal.'
        );
        break;
      case 'generate-flashcards':
        createStudioPreview(
          'Flashcard Hafalan Konsep SDM Digital',
          '5 Kartu Q&A',
          'Kartu 1: Apa itu Recurve Strategy? -> Memadukan AI dan kepemimpinan adaptif [Sumber 6].\nKartu 2: Peran SKKNI 2020-149? -> Standar acuan kompetensi SDM nasional [Sumber 9].'
        );
        break;
      case 'generate-quiz':
        createStudioPreview(
          'Kuis Pilihan Ganda Grounded AI',
          '3 Soal Uji Pemahaman',
          'Soal 1 (Sumber 8-9): Mengapa penyelarasan kurikulum dengan SKKNI penting?\nSoal 2 (Sumber 2): Apa syarat evaluasi kinerja berbasis data?'
        );
        break;
      case 'generate-infographic':
        createStudioPreview(
          'Infografis Transformasi Talent 2045',
          'Visual Statistik',
          'Blok Statistik: 3 Pilar Utama (Recurve AI, SKKNI, Data-Driven KPI) tersusun siap ekspor ke Gamma/Canva.'
        );
        break;
      case 'generate-datatable':
        createStudioPreview(
          'Tabel Matriks KPI Pengembangan Talent',
          'Data Table',
          '| Dimensi | Target 2028-2030 | Rujukan |\n| Adopsi AI | 100% tim HR paham RCTF-A | Sumber 1 |\n| Sertifikasi | Berbasis SKKNI 149 | Sumber 9 |\n| Analitik | Dasbor KPI triwulan | Sumber 2 |'
        );
        break;
      case 'do-copy':
        navigator.clipboard?.writeText(window.location.href)?.catch(() => {});
        showToastNotice('Tautan Notebook disalin ke clipboard.');
        break;
      case 'do-share':
        showToastNotice('Akses berbagi Notebook disetel ke Kolaborator Internal.');
        break;
      case 'do-analytics':
        showToastNotice(`Statistik: ${sources.filter(s => s.checked).length} sumber aktif, 5 sitasi utama diverifikasi.`);
        break;
      case 'do-settings':
        setActiveModal('customize-exp');
        break;
      default:
        break;
    }
  };

  // Select/Deselect All Sources
  const handleToggleSelectAll = () => {
    const nextState = !selectAll;
    setSelectAll(nextState);
    setSources(sources.map(s => ({ ...s, checked: nextState })));
  };

  const handleToggleSource = (id: number) => {
    setSources(sources.map(s => s.id === id ? { ...s, checked: !s.checked } : s));
  };

  // Send Message in Chat
  const handleSendMessage = (overridePrompt?: string) => {
    const raw = overridePrompt !== undefined ? overridePrompt : chatInput;
    if (!raw.trim() || isGenerating) return;
    const userText = raw.trim();
    if (overridePrompt === undefined) setChatInput('');

    const userMsg = {
      id: Date.now().toString(),
      sender: 'user' as const,
      text: userText,
    };

    setChatMessages(prev => [...prev, userMsg]);
    setIsGenerating(true);

    setTimeout(() => {
      const activeCount = sources.filter(s => s.checked).length;
      const isOutOfScope = /harga bitcoin|kripto|cuaca|resep/i.test(userText);
      let aiText = '';
      let citations: string[] = [];

      if (activeCount === 0) {
        aiText = 'Tidak ada sumber yang dicentang di panel kiri. Centang minimal 1 dokumen agar NotebookLM bisa menjawab berdasarkan fakta sumber.';
      } else if (isOutOfScope) {
        aiText = `**Data tidak tersedia di dalam ${activeCount} sumber yang dicentang.** NotebookLM dikunci secara ketat (*Grounded AI*) sehingga menolak menjawab topik di luar dokumen referensi agar bebas halusinasi.`;
      } else {
        aiText = `Berdasarkan ${activeCount} sumber dokumen yang Anda aktifkan:\n\nMengenai "${userText}", analisis dokumen Maxy Academy menunjukkan bahwa penerapan strategi ini membutuhkan koordinasi lintas divisi, evaluasi berbasis matriks KPI digital, serta peningkatan kompetensi hardskill & softskill selaras SKKNI secara terukur [Sumber 1, 3, 6].`;
        if (chatGoal === 'Learning Guide') {
          aiText += `\n\n**Panduan Belajar**: Coba klik kartu **Quiz** atau **Mind Map** di panel Studio kanan untuk menguji pemahaman tim mengenai topik ini.`;
        }
        citations = ['Sumber 1', 'Sumber 3', 'Sumber 6'];
      }

      const aiMsg = {
        id: (Date.now() + 1).toString(),
        sender: 'gemini' as const,
        text: aiText,
        sourcesCount: activeCount,
        citations,
      };

      setChatMessages(prev => [...prev, aiMsg]);
      setIsGenerating(false);
    }, 600);
  };

  const filteredSources = sources.filter(s =>
    s.title.toLowerCase().includes(searchSourceQuery.toLowerCase())
  );

  const activeSourcesCount = sources.filter(s => s.checked).length;

  return (
    <div className="relative space-y-4">
      {toastNotice && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-amber-400 text-slate-950 font-bold text-xs shadow-lg border border-amber-300">
          {toastNotice}
        </div>
      )}
      {/* Device View Mode Switcher Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap max-w-full">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-extrabold shadow-lg shadow-blue-500/20">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap max-w-full">
              <h2 className="text-base font-bold text-white">Gemini Notebook (NotebookLM) Simulator</h2>
              <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                Grounded AI Studio
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Pengalaman interaktif riset berbasis data grounded untuk Maxy Academy.
            </p>
          </div>
        </div>

        {/* Desktop / Mobile View Mode Switcher */}
        <div className="flex items-center gap-2 bg-slate-950 p-1.5 rounded-xl border border-slate-800 flex-wrap max-w-full">
          <button
            onClick={() => setViewMode('desktop')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'desktop'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Desktop View (3 Panel)</span>
          </button>
          <button
            onClick={() => setViewMode('mobile')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'mobile'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Mobile View (Tabbed)</span>
          </button>
        </div>
      </div>

      {/* MAIN NOTEBOOK APPLICATION FRAME                                           */}
      <div className="relative rounded-3xl border border-slate-800 bg-[#12151c] text-slate-100 overflow-hidden shadow-lg font-sans min-h-[680px]">
        {/* TOP BAR / NAVIGATION HEADER (Matching Screenshots) */}
        <div className="bg-[#1a1e28] border-b border-slate-800/80 px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-2">
          {/* Left Logo & Title */}
          <div className="flex items-center gap-2.5 shrink min-w-0 max-w-full">
            {/* Gemini Spiral Logo */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-cyan-400 p-0.5 flex items-center justify-center shadow-md shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-full flex items-center justify-center">
                <BrainCircuit className="w-4 h-4 text-cyan-300 animate-pulse" />
              </div>
            </div>
            
            <span className="text-sm font-bold text-white tracking-tight break-words whitespace-normal leading-snug line-clamp-2">
              {notebookTitle}
            </span>

            <button
              onClick={() => setIsShared(!isShared)}
              className="hidden sm:flex shrink-0 items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs font-medium text-slate-300 border border-slate-700/60 transition-colors"
            >
 <span>{isShared ? ' Shared' : ' Private'}</span>
            </button>
          </div>

          {/* Top Center / Right Navigation Buttons */}
          <div className="flex items-center gap-2 text-xs shrink-0 self-end sm:self-auto w-full sm:w-auto justify-end flex-wrap max-w-full">
            <button
              onClick={() => setActiveModal('add-sources')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-white text-slate-950 font-bold transition-all shadow-md text-xs whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5 text-slate-950" />
              <span className="hidden sm:inline">Create notebook</span>
            </button>

            <button
              onClick={() => setExplanationModal(featureModalData['copy'])}
              className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-colors shrink-0"
              title="Copy Link Notebook"
            >
              <Copy className="w-3.5 h-3.5 text-blue-400" />
            </button>

            <button
              onClick={() => setExplanationModal(featureModalData['analytics'])}
              className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-colors shrink-0"
              title="Notebook Analytics"
            >
              <BarChart2 className="w-3.5 h-3.5 text-amber-400" />
            </button>

            <button
              onClick={() => setExplanationModal(featureModalData['share'])}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-colors shrink-0"
              title="Share Notebook"
            >
              <Share2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">Share</span>
            </button>

            <button
              onClick={() => setExplanationModal(featureModalData['settings'])}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 border border-slate-700/60 transition-colors shrink-0"
              title="Notebook Settings"
            >
              <Settings className="w-3.5 h-3.5 text-purple-400 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap">Settings</span>
            </button>

            <button
              onClick={() => setExplanationModal(featureModalData['sources-panel'])}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 shrink-0"
              title="Panduan Fitur"
            >
              <Grid className="w-4 h-4 shrink-0" />
            </button>

            {/* User Avatar Maxy Academy */}
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-xs flex items-center justify-center border border-indigo-300/40 shadow-sm ml-1 shrink-0">
              MA
            </div>
          </div>
        </div>

        {/* MOBILE TABS (Shown only when viewMode === 'mobile') */}
        {viewMode === 'mobile' && (
          <div className="bg-[#161a23] border-b border-slate-800 flex items-center justify-around text-xs font-bold text-slate-400 px-2 py-2">
            <button
              onClick={() => setMobileTab('sources')}
              className={`pb-1 px-3 border-b-2 transition-all ${
                mobileTab === 'sources'
                  ? 'border-blue-400 text-blue-400 font-extrabold'
                  : 'border-transparent hover:text-slate-200'
              }`}
            >
              Sources ({activeSourcesCount})
            </button>
            <button
              onClick={() => setMobileTab('chat')}
              className={`pb-1 px-3 border-b-2 transition-all ${
                mobileTab === 'chat'
                  ? 'border-blue-400 text-blue-400 font-extrabold'
                  : 'border-transparent hover:text-slate-200'
              }`}
            >
              Chat
            </button>
            <button
              onClick={() => setMobileTab('studio')}
              className={`pb-1 px-3 border-b-2 transition-all ${
                mobileTab === 'studio'
                  ? 'border-blue-400 text-blue-400 font-extrabold'
                  : 'border-transparent hover:text-slate-200'
              }`}
            >
              Studio ({studioArtifacts.length})
            </button>
          </div>
        )}

        {/* AUDIO PLAYER OVERLAY BANNER (When Playing Audio) */}
        {isPlayingAudio && (
          <div className="bg-gradient-to-r from-blue-900/90 via-indigo-900/90 to-purple-900/90 border-b border-blue-500/40 px-4 py-2.5 flex items-center justify-between gap-3 text-xs animate-fadeIn">
            <div className="flex items-center gap-2 overflow-hidden flex-wrap max-w-full">
              <div className="w-7 h-7 rounded-full bg-blue-500 flex items-center justify-center shrink-0 animate-pulse">
                <Mic className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="truncate">
                <span className="font-bold text-white block break-words whitespace-normal leading-snug">{activeAudioTitle}</span>
                <span className="text-[10px] text-blue-200">Sedang Diputar · Audio Overview Podcast (2 Host AI)</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 flex-wrap max-w-full">
              <button
                onClick={() => setIsPlayingAudio(false)}
                className="px-3 py-1 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-lg text-[11px]"
              >
                Hentikan
              </button>
            </div>
          </div>
        )}

        {/* MAIN 3-COLUMN CONTENT GRID (Desktop View or Mobile Tab Switch)             */}
        <div className={`grid grid-cols-1 ${viewMode === 'desktop' ? 'lg:grid-cols-12' : ''} min-h-[600px] text-xs divide-y lg:divide-y-0 lg:divide-x divide-slate-800/80`}>
          
          {/* COLUMN 1: SOURCES PANEL (Matching Image 1 & 5)                          */}
          {(viewMode === 'desktop' || mobileTab === 'sources') && (
            <div className={`${viewMode === 'desktop' ? 'lg:col-span-3 min-w-0' : 'w-full'} bg-[#151922] p-4 flex flex-col justify-between space-y-4`}>
              <div className="space-y-3">
                {/* Panel Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                  <div className="flex items-center gap-2 flex-wrap max-w-full">
                    <h3 className="font-bold text-white text-sm">Sources</h3>
                    <button
                      onClick={() => setExplanationModal(featureModalData['sources-panel'])}
                      className="text-slate-400 hover:text-amber-400"
                      title="Pelajari Sources Panel"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {activeSourcesCount}/{sources.length} aktif
                  </span>
                </div>

                {/* + Add Sources Button */}
                <button
                  onClick={() => setActiveModal('add-sources')}
                  className="w-full py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-bold border border-slate-700/80 flex items-center justify-center gap-2 transition-all shadow-sm"
                >
                  <Plus className="w-4 h-4 text-blue-400" />
                  <span>Add sources</span>
                </button>

                {/* Search sources bar */}
                <div className="relative">
                  <div className="bg-[#0d1322] border border-slate-800 rounded-xl p-2 space-y-2">
                    <input
                      type="text"
                      value={searchSourceQuery}
                      onChange={(e) => setSearchSourceQuery(e.target.value)}
                      placeholder="Search the web for new sources"
                      className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400/70 rounded-md text-xs"
                    />
                    <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/60">
                      <div className="flex items-center gap-1 flex-wrap max-w-full">
                        <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
 Web ▾
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
 Fast Research ▾
                        </span>
                      </div>
                      <Search className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* Select All Checkbox Header */}
                <div className="flex items-center justify-between text-slate-400 pt-1 text-[11px]">
                  <div className="flex items-center gap-2 flex-wrap max-w-full">
                    <button
                      onClick={handleToggleSelectAll}
                      className="flex items-center gap-1.5 hover:text-white font-semibold flex-wrap max-w-full"
                    >
                      {selectAll ? (
                        <CheckSquare className="w-4 h-4 text-blue-400" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400" />
                      )}
                      <span>Select all</span>
                    </button>
                  </div>
                </div>

                {/* Source File Checkbox List */}
                <div className="space-y-1.5 max-h-[360px] overflow-y-auto pr-1">
                  {filteredSources.length === 0 ? (
                    <div className="p-4 rounded-xl border border-slate-800/80 bg-slate-950/60 text-center text-xs text-slate-400">
                      Tidak ada sumber yang cocok dengan pencarian Anda.
                    </div>
                  ) : (
                    filteredSources.map((source) => (
                    <div
                      key={source.id}
                      onClick={() => handleToggleSource(source.id)}
                      className={`group p-2.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        source.checked
                          ? 'bg-[#0d1322] border-slate-700 text-slate-100'
                          : 'bg-slate-950/40 border-slate-900 text-slate-400 opacity-75'
                      }`}
                    >
                      <div className="flex items-center gap-2 overflow-hidden flex-wrap max-w-full">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold shrink-0 ${
                          source.type === 'PDF' 
                            ? 'bg-rose-950 text-rose-300 border border-rose-800'
                            : 'bg-blue-950 text-blue-300 border border-blue-800'
                        }`}>
                          {source.type}
                        </span>
                        <span className="break-words whitespace-normal leading-snug text-xs font-medium group-hover:text-white transition-colors">
                          {source.title}
                        </span>
                      </div>

                      <div className="shrink-0">
                        {source.checked ? (
                          <CheckSquare className="w-4 h-4 text-blue-400" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-600" />
                        )}
                      </div>
                    </div>
                    ))
                  )}
                </div>
              </div>

              {/* Bottom Info Footnote */}
              <div className="pt-2 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Total Grounded Sources: {sources.length}</span>
                <button
                  onClick={() => setActiveModal('add-sources')}
                  className="text-blue-400 hover:underline font-semibold"
                >
                  + Tambah Berkas
                </button>
              </div>
            </div>
          )}

          {/* COLUMN 2: CHAT PANEL (Matching Image 1, 2, 6)                            */}
          {(viewMode === 'desktop' || mobileTab === 'chat') && (
            <div className={`${viewMode === 'desktop' ? 'lg:col-span-6 min-w-0' : 'w-full'} bg-[#12151d] p-4 sm:p-5 flex flex-col justify-between space-y-4`}>
              {/* Chat Header Controls */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2 flex-wrap max-w-full">
                  <h3 className="font-bold text-white text-sm">Chat Grounded AI</h3>
                  <button
                    onClick={() => setExplanationModal(featureModalData['configure-chat'])}
                    className="text-slate-400 hover:text-amber-400"
                    title="Pelajari Chat Grounded"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-2 flex-wrap max-w-full">
                  {/* Configure Chat Button (Sliders icon) */}
                  <button
                    onClick={() => setActiveModal('configure-chat')}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors flex items-center gap-1 text-xs flex-wrap max-w-full"
                    title="Configure Chat"
                  >
                    <Sliders className="w-3.5 h-3.5 text-blue-400" />
                    <span className="hidden sm:inline font-semibold text-[11px]">Configure</span>
                  </button>

                  <button
                    onClick={() => setActiveModal('customize-exp')}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                  >
                    <MoreVertical className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Top Summary Header Banner (Image 1 replica) */}
              <div className="bg-[#181c27] border border-slate-800/90 rounded-2xl p-4 space-y-3 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 flex-wrap max-w-full">
 <span className="text-xl"> </span>
                    <button
                      onClick={() => setActiveModal('customize-exp')}
                      className="px-3 py-1 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700/80 flex items-center gap-1.5 flex-wrap max-w-full"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                      <span>Customize</span>
                    </button>
                  </div>

                  <span className="text-[10px] text-slate-400 font-mono">
                    Updated Apr 20, 2026
                  </span>
                </div>

                <div className="space-y-1">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {notebookTitle}
                  </h2>
                  <p className="text-xs text-slate-400 font-medium">
                    {activeSourcesCount} sources · Maxy Academy Research Studio
                  </p>
                </div>

                <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 text-xs text-slate-300 leading-relaxed max-h-28 overflow-y-auto">
                  {isCustomSummary ? customSummaryText : (
                    <>
                      Teks ini menyajikan analisis komprehensif mengenai transformasi <strong>Human Capital Indonesia 2045</strong> yang dikembangkan oleh <strong>Maxy Academy</strong>. Pembahasan berfokus pada efisiensi talenta digital, adopsi AI, standardisasi kurikulum SKKNI, serta optimasi strategi pengelolaan bakat.
                    </>
                  )}
                </div>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-1 space-y-4 max-h-[380px] overflow-y-auto pr-1 min-w-0">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xl rounded-2xl p-4 space-y-2 text-xs leading-relaxed shadow-md ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-tr-none'
                        : 'bg-[#181c27] border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}>
                      <div className="flex items-center justify-between border-b border-white/10 pb-1 text-[10px] font-bold opacity-80">
                        <span>{msg.sender === 'user' ? 'Maxy Academy' : 'Gemini NotebookLM'}</span>
                        {msg.sourcesCount && (
 <span className="text-blue-300 font-mono"> Grounded on {msg.sourcesCount} sources</span>
                        )}
                      </div>

                      <FormattedOutput text={msg.text} className="text-xs font-normal" />

                      {msg.citations && msg.citations.length > 0 && (
                        <div className="pt-2 border-t border-slate-800 flex flex-wrap gap-1">
                          {msg.citations.map((cit, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded bg-blue-950 text-blue-300 border border-blue-800 text-[10px] font-mono cursor-pointer hover:underline"
                            >
                              {cit}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isGenerating && (
                  <div className="flex justify-start">
                    <div className="bg-[#181c27] border border-slate-800 rounded-2xl rounded-tl-none p-3 text-xs text-slate-400 flex items-center gap-2 flex-wrap max-w-full">
                      <RefreshCw className="w-4 h-4 animate-spin text-blue-400" />
                      <span>Gemini Notebook sedang menganalisis {activeSourcesCount} sumber...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick 1-Click Grounded Prompts + Studio Output Preview */}
              {studioOutputPreview && (
                <div className="p-3.5 rounded-2xl bg-indigo-950/50 border border-indigo-500/50 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 font-mono text-[10px] font-bold">
                        {studioOutputPreview.badge}
                      </span>
                      <span className="font-bold text-white">{studioOutputPreview.title}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStudioOutputPreview(null)}
                      className="text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <pre className="whitespace-pre-wrap font-sans text-[11px] text-slate-200 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800 leading-relaxed">
                    {studioOutputPreview.body}
                  </pre>
                </div>
              )}

              {/* Chat Input Bottom Bar (Matching Screenshots) */}
              <div className="relative pt-2 space-y-2">
                <div className="flex flex-wrap gap-1.5 text-[11px]">
                  <span className="text-slate-400 self-center mr-1">Coba cepat:</span>
                  <button
                    type="button"
                    onClick={() => handleSendMessage('Rangkum strategi KPI & penyelarasan SKKNI dari sumber tercentang')}
                    className="px-2.5 py-1 rounded-lg bg-[#181c27] hover:bg-slate-800 border border-slate-700 text-blue-300 font-semibold cursor-pointer"
                  >
                    + Ringkas KPI + Sitasi
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSendMessage('Berapa harga Bitcoin hari ini?')}
                    className="px-2.5 py-1 rounded-lg bg-[#181c27] hover:bg-slate-800 border border-slate-700 text-amber-300 font-semibold cursor-pointer"
                  >
                    + Uji Soal Luar Sumber (Anti-Halusinasi)
                  </button>
                </div>

                <div className="bg-[#181c27] border border-slate-800 rounded-2xl p-3 space-y-2">
                  <textarea
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Ajukan pertanyaan berbasis sumber tercentang..."
                    className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400/70 rounded-md text-xs resize-none h-12"
                  />

                  <div className="flex items-center justify-between pt-1 border-t border-slate-800/80 text-xs">
                    <div className="flex items-center gap-2 text-slate-400 flex-wrap max-w-full">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-mono">{activeSourcesCount} sources active</span>
                    </div>

                    <button
                      onClick={() => handleSendMessage()}
                      disabled={!chatInput.trim() || isGenerating}
                      className="p-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 text-white rounded-xl transition-all shadow-md shrink-0 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 text-center mt-1.5">
                  Gemini Notebook can be inaccurate; please double check its responses.
                </p>
              </div>
            </div>
          )}

          {/* COLUMN 3: STUDIO PANEL (Matching Image 1 & 5)                            */}
          {(viewMode === 'desktop' || mobileTab === 'studio') && (
            <div className={`${viewMode === 'desktop' ? 'lg:col-span-3 min-w-0' : 'w-full'} bg-[#151922] p-4 flex flex-col justify-between space-y-4`}>
              <div className="space-y-4">
                {/* Panel Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                  <div className="flex items-center gap-2 flex-wrap max-w-full">
                    <h3 className="font-bold text-white text-sm">Studio</h3>
                    <button
                      onClick={() => setExplanationModal(featureModalData['studio-tools'])}
                      className="text-slate-400 hover:text-amber-400"
                      title="Pelajari Studio Tools"
                    >
                      <Info className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">
                    9 Format Output
                  </span>
                </div>

                {/* Studio Output Cards Grid (9 items from Image 1) */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {/* Audio Overview */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['audio-overview'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-blue-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <Mic className="w-4 h-4 text-blue-400 shrink-0" />
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300 shrink-0">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 w-full">
                      <span className="font-bold text-white text-[11px] block leading-tight">Audio Overview</span>
                      <span className="text-[9px] text-slate-400 leading-tight block">Podcast 2 Host</span>
                    </div>
                  </button>

                  {/* Slide Deck (BETA) */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['slide-deck'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-amber-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <Layers className="w-4 h-4 text-amber-400 shrink-0" />
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 shrink-0">
                          BETA
                        </span>
                        <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300 shrink-0">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 w-full">
                      <span className="font-bold text-white text-[11px] block leading-tight">Slide Deck</span>
                      <span className="text-[9px] text-slate-400 leading-tight block">Bahan Presentasi</span>
                    </div>
                  </button>

                  {/* Video Overview */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['video-overview'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-emerald-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <Video className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300 shrink-0">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 w-full">
                      <span className="font-bold text-white text-[11px] block leading-tight">Video Overview</span>
                      <span className="text-[9px] text-slate-400 leading-tight block">Ringkasan Visual</span>
                    </div>
                  </button>

                  {/* Mind Map */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['mind-map'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-purple-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <BrainCircuit className="w-4 h-4 text-purple-400 shrink-0" />
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300 shrink-0">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 w-full">
                      <span className="font-bold text-white text-[11px] block leading-tight">Mind Map</span>
                      <span className="text-[9px] text-slate-400 leading-tight block">Peta Struktur Konsep</span>
                    </div>
                  </button>

                  {/* Reports */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['reports'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-cyan-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300 shrink-0">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 w-full">
                      <span className="font-bold text-white text-[11px] block leading-tight">Reports</span>
                      <span className="text-[9px] text-slate-400 leading-tight block">Laporan Komprehensif</span>
                    </div>
                  </button>

                  {/* Flashcards */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['flashcards'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-rose-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <Award className="w-4 h-4 text-rose-400 shrink-0" />
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300 shrink-0">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 w-full">
                      <span className="font-bold text-white text-[11px] block leading-tight">Flashcards</span>
                      <span className="text-[9px] text-slate-400 leading-tight block">Latihan Mandiri</span>
                    </div>
                  </button>

                  {/* Quiz */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['quiz'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-amber-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300 shrink-0">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="mt-2 w-full">
                      <span className="font-bold text-white text-[11px] block leading-tight">Quiz</span>
                      <span className="text-[9px] text-slate-400 leading-tight block">Uji Pemahaman</span>
                    </div>
                  </button>

                  {/* Infographic (BETA) */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['infographic'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-indigo-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <BarChart2 className="w-4 h-4 text-indigo-400" />
                      <div className="flex items-center gap-1 flex-wrap max-w-full">
                        <span className="text-[8px] font-extrabold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          BETA
                        </span>
                        <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300">
                          <Info className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="font-bold text-white text-[11px] block">Infographic</span>
                      <span className="text-[9px] text-slate-400">Visual Statistik</span>
                    </div>
                  </button>

                  {/* Data Table */}
                  <button
                    onClick={() => setExplanationModal(featureModalData['data-table'])}
                    className="p-2.5 rounded-xl bg-[#1c212e] hover:bg-[#23293a] border border-slate-800/90 hover:border-emerald-500/50 text-left transition-all group flex flex-col justify-between min-h-[5.5rem] h-auto col-span-2 cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex items-start justify-between gap-1 w-full flex-wrap">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                      <span className="p-1 rounded bg-slate-800/80 text-slate-400 group-hover:text-amber-300 flex items-center gap-1 text-[10px] flex-wrap max-w-full">
                        <Info className="w-3 h-3" />
                        <span>Detail Fitur</span>
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-white text-[11px] block">Data Table</span>
                      <span className="text-[9px] text-slate-400">Eksport Matriks & Tabel Analitis</span>
                    </div>
                  </button>
                </div>

                {/* Generated Artefacts List (Matching Image 1) */}
                <div className="pt-3 border-t border-slate-800/80 space-y-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    Artefak & Catatan Tersimpan
                  </span>

                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {studioArtifacts.map((art) => (
                      <div
                        key={art.id}
                        className="p-2.5 rounded-xl bg-[#181d28] border border-slate-800 flex items-center justify-between gap-2 hover:border-slate-700 transition-colors"
                      >
                        <div className="flex items-center gap-2 overflow-hidden flex-wrap max-w-full">
                          {art.type === 'audio' ? (
                            <div className="w-7 h-7 rounded-lg bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0">
                              <Mic className="w-3.5 h-3.5 text-blue-400" />
                            </div>
                          ) : (
                            <div className="w-7 h-7 rounded-lg bg-amber-500/20 border border-amber-500/30 flex items-center justify-center shrink-0">
                              <FileText className="w-3.5 h-3.5 text-amber-400" />
                            </div>
                          )}

                          <div className="truncate">
                            <span className="font-bold text-white text-xs block break-words whitespace-normal leading-snug">{art.title}</span>
                            <span className="text-[10px] text-slate-400">
                              {art.duration ? `${art.duration} · ${art.sourcesCount} sources` : art.timeAgo}
                            </span>
                          </div>
                        </div>

                        {art.type === 'audio' && (
                          <button
                            onClick={() => {
                              setIsPlayingAudio(true);
                              setActiveAudioTitle(art.title);
                            }}
                            className="p-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shrink-0"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Add Note Button / Inline Form */}
              <div className="pt-2">
                {isAddingNote ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newNoteTitle.trim()) return;
                      setStudioArtifacts(prev => [
                        { id: Date.now().toString(), type: 'note', title: newNoteTitle.trim(), timeAgo: 'Baru saja' },
                        ...prev,
                      ]);
                      showToastNotice(`Catatan "${newNoteTitle.trim()}" ditambahkan ke Studio.`);
                      setNewNoteTitle('');
                      setIsAddingNote(false);
                    }}
                    className="p-2.5 rounded-2xl bg-[#181d28] border border-slate-700 space-y-2"
                  >
                    <input
                      type="text"
                      value={newNoteTitle}
                      onChange={(e) => setNewNoteTitle(e.target.value)}
                      placeholder="Judul catatan baru..."
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-xs text-white focus:outline-none"
                    />
                    <div className="flex justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => { setIsAddingNote(false); setNewNoteTitle(''); }}
                        className="px-2.5 py-1 rounded-lg text-[11px] text-slate-300 hover:bg-slate-800 cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-bold cursor-pointer"
                      >
                        Simpan
                      </button>
                    </div>
                  </form>
                ) : (
                  <button
                    onClick={() => setIsAddingNote(true)}
                    className="w-full py-2.5 rounded-full bg-slate-100 hover:bg-white text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-slate-950" />
                    <span>Add note</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL 1: CONFIGURE CHAT MODAL (Matching Image 2 & 6)                     */}
      <AnimatePresence>
        {activeModal === 'configure-chat' && (
          <ReplicaModalShell
            onClose={() => setActiveModal(null)}
            cardClassName="bg-[#181c26] border border-slate-700/80 rounded-3xl p-6 text-slate-100 space-y-5"
          >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-xl font-extrabold text-white">Configure Chat</h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Notebooks can be customized to help you achieve different goals: do research, help learn, show various perspectives, or converse in a particular style and tone.
              </p>

              {/* Goal / Style / Role Chips */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-white block">
                  Define your conversational goal, style, or role
                </label>
                <div className="flex flex-wrap gap-2">
                  {(['Default', 'Learning Guide', 'Custom'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setChatGoal(mode)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                        chatGoal === mode
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-slate-800/90 text-slate-300 border border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {chatGoal === mode && <Check className="w-3.5 h-3.5" />}
                      <span>{mode}</span>
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 pt-1">
                  {chatGoal === 'Default' && 'Best for general purpose research and brainstorming tasks.'}
                  {chatGoal === 'Learning Guide' && 'Best for interactive tutoring, step-by-step explanations, and quiz questions.'}
                  {chatGoal === 'Custom' && 'Set custom role prompt for Maxy Academy HR Senior Advisor.'}
                </p>
              </div>

              {/* Choose Response Length */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <label className="text-xs font-bold text-white block">
                  Choose your response length
                </label>
                <div className="flex flex-wrap gap-2">
                  {(['Default', 'Longer', 'Shorter'] as const).map((len) => (
                    <button
                      key={len}
                      onClick={() => setResponseLength(len)}
                      className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                        responseLength === len
                          ? 'bg-blue-600 text-white shadow-md'
                          : 'bg-slate-800/90 text-slate-300 border border-slate-700 hover:bg-slate-700'
                      }`}
                    >
                      {responseLength === len && <Check className="w-3.5 h-3.5" />}
                      <span>{len}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Save Button */}
              <div className="pt-3 flex justify-end">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg transition-all cursor-pointer"
                >
                  Save
                </button>
              </div>
          </ReplicaModalShell>
        )}
      </AnimatePresence>

      {/* MODAL 2: CUSTOMIZE EXPERIENCE MODAL (Matching Image 3 & 8)               */}
      <AnimatePresence>
        {activeModal === 'customize-exp' && (
          <ReplicaModalShell
            onClose={() => setActiveModal(null)}
            cardClassName="bg-[#181c26] border border-slate-700/80 rounded-3xl p-6 text-slate-100 space-y-5"
          >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-lg font-extrabold text-white truncate pr-4">
                  Customize the experience of &quot;{notebookTitle}&quot;
                </h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Banner Upload Box */}
              <div className="w-full h-36 bg-slate-900 border-2 border-dashed border-slate-700 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                <div className="text-center space-y-2">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                  <button
                    type="button"
                    onClick={() => showToastNotice('Banner sampul bawaan Maxy Academy aktif pada mode simulasi.')}
                    className="px-4 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-600"
                  >
                    Upload banner
                  </button>
                </div>
              </div>

              {/* Notebook Title Input */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-400">Notebook title</label>
                <input
                  type="text"
                  value={notebookTitle}
                  onChange={(e) => setNotebookTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 font-bold"
                />
              </div>

              {/* Custom Summary Toggle */}
              <div className="pt-2 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Set custom notebook summary</span>
                  <button
                    onClick={() => setIsCustomSummary(!isCustomSummary)}
                    className={`w-11 h-6 rounded-full transition-colors relative p-1 ${
                      isCustomSummary ? 'bg-blue-600' : 'bg-slate-700'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full bg-white transition-transform ${
                      isCustomSummary ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed">
                  By default, Gemini Notebook autogenerates a summary that refreshes every time you open the notebook. You can choose to override this by manually setting a custom summary.
                </p>

                {isCustomSummary && (
                  <textarea
                    value={customSummaryText}
                    onChange={(e) => setCustomSummaryText(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-blue-500 h-20"
                  />
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setActiveModal(null)}
                  className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg transition-all cursor-pointer"
                >
                  Done
                </button>
              </div>
          </ReplicaModalShell>
        )}
      </AnimatePresence>

      {/* MODAL 3: ADD SOURCES MODAL (Matching Image 4 & 7)                        */}
      <AnimatePresence>
        {activeModal === 'add-sources' && (
          <ReplicaModalShell
            onClose={() => setActiveModal(null)}
            cardClassName="bg-[#181c26] border border-slate-700/80 rounded-3xl p-6 text-slate-100 space-y-5"
          >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-extrabold text-white">
                  Create Audio and Video Overviews from <span className="text-emerald-400">YouTube videos & Documents</span>
                </h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Web Input */}
              <div className="bg-slate-950 border border-blue-500/60 rounded-2xl p-3 space-y-2">
                <input
                  type="text"
                  placeholder="Search the web for new sources"
                  className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none focus-visible:ring-1 focus-visible:ring-amber-400/70 rounded-md text-xs"
                />
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                  <div className="flex items-center gap-2 flex-wrap max-w-full">
                    <span className="px-2.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
 Web ▾
                    </span>
                    <span className="px-2.5 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
 Fast Research ▾
                    </span>
                  </div>
                  <Search className="w-4 h-4 text-blue-400" />
                </div>
              </div>

              {/* Drop files box */}
              <div className="border-2 border-dashed border-slate-700 bg-slate-900/60 rounded-2xl p-6 text-center space-y-3">
                <p className="text-sm font-bold text-white">or drop your files</p>
                <p className="text-xs text-slate-400">pdf, images, docs, audio, and more</p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  <button
                    onClick={() => { setInlineSourceType('upload'); setInlineSourceInput('SOP_Audit_Vendor_2028.pdf'); }}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5 text-blue-400" />
                    <span>Upload files</span>
                  </button>

                  <button
                    onClick={() => { setInlineSourceType('url'); setInlineSourceInput('https://komdigi.go.id/peta-jalan-ai'); }}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Globe className="w-3.5 h-3.5 text-rose-400" />
                    <span>Websites</span>
                  </button>

                  <button
                    onClick={() => {
                      setSources(prev => [
                        { id: Date.now(), title: 'Drive: Notulen_Operasional_Q4.gdoc', type: 'DOC', checked: true },
                        ...prev,
                      ]);
                      showToastNotice('Sumber Google Drive ditambahkan & dicentang.');
                      setActiveModal(null);
                    }}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <HardDrive className="w-3.5 h-3.5 text-amber-400" />
                    <span>Drive</span>
                  </button>

                  <button
                    onClick={() => { setInlineSourceType('copied'); setInlineSourceInput('Ringkasan kebijakan privasi UU PDP internal.'); }}
                    className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied text</span>
                  </button>
                </div>

                {inlineSourceType && (
                  <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-blue-500/40 text-left space-y-2">
                    <label className="text-[11px] font-bold text-blue-300 block">
                      {inlineSourceType === 'upload' ? 'Nama berkas PDF/DOC:' : inlineSourceType === 'url' ? 'URL Website / YouTube:' : 'Tempel teks acuan:'}
                    </label>
                    <input
                      type="text"
                      value={inlineSourceInput}
                      onChange={(e) => setInlineSourceInput(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setInlineSourceType(null)}
                        className="px-2.5 py-1 rounded-lg text-[11px] text-slate-300 hover:bg-slate-800 cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!inlineSourceInput.trim()) return;
                          const label = inlineSourceType === 'url'
                            ? `Web: ${inlineSourceInput.trim()}`
                            : inlineSourceType === 'copied'
                            ? `Teks: ${inlineSourceInput.trim().slice(0, 28)}...`
                            : inlineSourceInput.trim();
                          setSources(prev => [
                            { id: Date.now(), title: label, type: inlineSourceType === 'upload' ? 'PDF' : 'DOC', checked: true },
                            ...prev,
                          ]);
                          showToastNotice(`Sumber "${label}" berhasil ditambahkan!`);
                          setInlineSourceType(null);
                          setActiveModal(null);
                        }}
                        className="px-3 py-1 rounded-lg bg-blue-600 text-white text-[11px] font-bold cursor-pointer"
                      >
                        Tambahkan ke Sumber
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Progress Bar Limit */}
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>Kapasitas Sumber Dokumen</span>
                  <span>{sources.length} / 50</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-blue-500 h-full rounded-full transition-all"
                    style={{ width: `${(sources.length / 50) * 100}%` }}
                  />
                </div>
              </div>
          </ReplicaModalShell>
        )}
      </AnimatePresence>

      {/* FEATURE EXPLANATION MODAL (ChatGPT Simulator Style)                       */}
      <AnimatePresence>
        {explanationModal && (
          <ReplicaModalShell
            onClose={() => setExplanationModal(null)}
            cardClassName="bg-[#181c26] border border-blue-500/40 rounded-3xl p-6 text-slate-100 space-y-4"
          >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2 flex-wrap max-w-full">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                    {explanationModal.badge}
                  </span>
                  <span className="text-xs text-slate-400">{explanationModal.category}</span>
                </div>
                <button
                  onClick={() => setExplanationModal(null)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <h3 className="text-xl font-extrabold text-white">{explanationModal.title}</h3>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800">
                {explanationModal.description}
              </p>

              <div className="space-y-2">
                <h4 className="text-xs font-bold text-blue-300 flex items-center gap-1.5 flex-wrap max-w-full">
                  <Zap className="w-4 h-4 text-amber-400" /> Key Features & Capabilities:
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {explanationModal.keyFeatures.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 bg-blue-950/40 border border-blue-800/60 rounded-2xl text-xs space-y-1">
 <span className="font-bold text-blue-300"> Cara Mengaplikasikan:</span>
                <p className="text-slate-300">{explanationModal.howToUse}</p>
              </div>

              {explanationModal.actionButtonText && (
                <button
                  onClick={() => handleModalAction(explanationModal.actionKey)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs shadow-lg transition-all border border-blue-400/40"
                >
                  {explanationModal.actionButtonText}
                </button>
              )}

              <button
                onClick={() => setExplanationModal(null)}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-all border border-slate-700 cursor-pointer"
              >
                Tutup
              </button>
          </ReplicaModalShell>
        )}
      </AnimatePresence>
    </div>
  );
};
