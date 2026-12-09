import { CourseModule } from '../types';
import { MiniQuizQuestion } from '../components/MiniQuizCheckpoint';
import { Language } from '../i18n/translations';

/**
 * Returns a tailored MiniQuizQuestion for a specific module and section.
 */
export function getSectionCheckpointQuestion(
  module: CourseModule,
  section: 'overview' | 'replica' | 'prompting',
  language: Language = 'id'
): MiniQuizQuestion {
  const modId = module.id;
  const modTitle = module.title;

  const written = module.content.checkpoints?.[section];
  if (written) return { id: `m${modId}-${section}-cp`, ...written };

  const en = language === 'en';

  if (section === 'overview') {
    const tag = module.content.overview.tagline;
    return {
      id: `m${modId}-overview-cp`,
      title: en ? `Understanding Check: ${modTitle}` : `Cek Pemahaman: ${modTitle}`,
      question: en
        ? `Based on the introduction to ${modTitle}, which statement best describes its main focus?`
        : `Berdasarkan pengenalan ${modTitle}, manakah pernyataan yang paling tepat mengenai fokus utamanya?`,
      options: en
        ? [
            'It only runs offline without any user instructions.',
            'It guarantees 100% error-free results without human verification.',
            tag,
            'It is solely meant for writing low-level machine code.',
          ]
        : [
            'Hanya dapat berjalan tanpa koneksi internet dan tanpa instruksi pengguna.',
            'Menjamin hasil 100% bebas kesalahan tanpa perlu pemeriksaan manusia.',
            tag,
            'Hanya ditujukan untuk menulis kode mesin tingkat rendah.',
          ],
      correctAnswer: 2,
      explanation: en
        ? `Correct. ${modTitle} focuses on: ${tag}`
        : `Tepat. ${modTitle} berfokus pada: ${tag}`,
    };
  }

  if (section === 'replica') {
    return {
      id: `m${modId}-replica-cp`,
      title: en ? `Practice Check: ${modTitle}` : `Cek Praktik: ${modTitle}`,
      question: en
        ? `What is the most important thing to pay attention to when practicing ${modTitle} in the simulator?`
        : `Apa hal terpenting yang perlu diperhatikan saat mempraktikkan ${modTitle} di simulator?`,
      options: en
        ? [
            'Closing the simulator without testing scenario variations or feedback.',
            'Observing how changes in inputs and parameters directly affect output accuracy and limits.',
            'Ignoring privacy warnings and context limits in the generated output.',
            'Copying raw output without checking alignment with the task goal.',
          ]
        : [
            'Menutup simulator tanpa menguji variasi skenario atau umpan balik.',
            'Mengamati bagaimana perubahan input dan parameter langsung memengaruhi ketepatan serta batasan output.',
            'Mengabaikan peringatan privasi dan batasan konteks pada hasil keluaran.',
            'Menyalin hasil mentah tanpa mengecek kesesuaian dengan tujuan tugas.',
          ],
      correctAnswer: 1,
      explanation: en
        ? 'Correct. Testing input changes and reading feedback helps you build control over system behavior.'
        : 'Benar. Menguji perubahan input dan membaca umpan balik membantu Anda membangun kendali atas perilaku sistem.',
    };
  }

  return {
    id: `m${modId}-prompting-cp`,
    title: en ? `Work Guide Check: ${modTitle}` : `Cek Panduan Kerja: ${modTitle}`,
    question: en
      ? `Which step is most effective to keep output quality high for ${modTitle}?`
      : `Langkah mana yang paling efektif untuk menjaga kualitas hasil kerja pada topik ${modTitle}?`,
    options: en
      ? [
          'Giving a one-word instruction so the model guesses every requirement.',
          'Pasting sensitive personal data as-is to provide fuller context.',
          'Assuming the first answer is always ready to publish without editing.',
          'Defining clear goals, constraints, and format, then verifying the output before use.',
        ]
      : [
          'Memberi instruksi satu kata agar model menebak seluruh kebutuhan sendiri.',
          'Memasukkan data pribadi sensitif apa adanya agar konteks lebih lengkap.',
          'Menganggap jawaban pertama selalu siap kirim ke publik tanpa suntingan.',
          'Menetapkan tujuan, batasan, dan format yang jelas, lalu memverifikasi output sebelum digunakan.',
        ],
    correctAnswer: 3,
    explanation: en
      ? 'Correct. Clear instructions, data protection, and output verification are the foundation of reliable AI work.'
      : 'Tepat. Instruksi yang jelas, perlindungan data, dan pemeriksaan hasil adalah fondasi kerja AI yang andal.',
  };
}
