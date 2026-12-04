import { CourseModule } from '../types';
import { MiniQuizQuestion } from '../components/MiniQuizCheckpoint';

/**
 * Returns a tailored MiniQuizQuestion for a specific module and section.
 */
export function getSectionCheckpointQuestion(
  module: CourseModule,
  section: 'overview' | 'replica' | 'prompting'
): MiniQuizQuestion {
  const modId = module.id;
  const modTitle = module.title;

  const written = module.content.checkpoints?.[section];
  if (written) return { id: `m${modId}-${section}-cp`, ...written };

  if (section === 'overview') {
    const tag = module.content.overview.tagline;
    return {
      id: `m${modId}-overview-cp`,
      title: `Cek Pemahaman: ${modTitle}`,
      question: `Berdasarkan pengenalan ${modTitle}, manakah pernyataan yang paling tepat mengenai fokus utamanya?`,
      options: [
        'Hanya dapat berjalan tanpa koneksi internet dan tanpa instruksi pengguna.',
        'Menjamin hasil 100% bebas kesalahan tanpa perlu pemeriksaan manusia.',
        tag,
        'Hanya ditujukan untuk menulis kode mesin tingkat rendah.',
      ],
      correctAnswer: 2,
      explanation: `Tepat. ${modTitle} berfokus pada: ${tag}`,
    };
  }

  if (section === 'replica') {
    return {
      id: `m${modId}-replica-cp`,
      title: `Cek Praktik: ${modTitle}`,
      question: `Apa hal terpenting yang perlu diperhatikan saat mempraktikkan ${modTitle} di simulator?`,
      options: [
        'Menutup simulator tanpa menguji variasi skenario atau umpan balik.',
        'Mengamati bagaimana perubahan input dan parameter langsung memengaruhi ketepatan serta batasan output.',
        'Mengabaikan peringatan privasi dan batasan konteks pada hasil keluaran.',
        'Menyalin hasil mentah tanpa mengecek kesesuaian dengan tujuan tugas.',
      ],
      correctAnswer: 1,
      explanation:
        'Benar. Menguji perubahan input dan membaca umpan balik membantu Anda membangun kendali atas perilaku sistem.',
    };
  }

  return {
    id: `m${modId}-prompting-cp`,
    title: `Cek Panduan Kerja: ${modTitle}`,
    question: `Langkah mana yang paling efektif untuk menjaga kualitas hasil kerja pada topik ${modTitle}?`,
    options: [
      'Memberi instruksi satu kata agar model menebak seluruh kebutuhan sendiri.',
      'Memasukkan data pribadi sensitif apa adanya agar konteks lebih lengkap.',
      'Menganggap jawaban pertama selalu siap kirim ke publik tanpa suntingan.',
      'Menetapkan tujuan, batasan, dan format yang jelas, lalu memverifikasi output sebelum digunakan.',
    ],
    correctAnswer: 3,
    explanation:
      'Tepat. Instruksi yang jelas, perlindungan data, dan pemeriksaan hasil adalah fondasi kerja AI yang andal.',
  };
}
