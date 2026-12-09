import React, { useMemo, useState } from 'react';
import { Cpu, Sliders, Languages, RefreshCw } from 'lucide-react';
import { useContentLocale } from '../../i18n/contentRegistry';

interface TokenPlaygroundSimulatorProps {
  onInteract?: () => void;
}

interface TokenWordGroup {
  word: string;
  pieces: string[];
  isPunctuation?: boolean;
}

const getPresets = (en: boolean) => [
  {
    id: 'id-office',
    label: en ? 'Office Sentence (Indonesian)' : 'Kalimat Kantor (Indonesia)',
    text: 'Tim operasional UMKM perlu menyusun laporan penjualan mingguan secara konsisten.',
  },
  {
    id: 'en-equiv',
    label: en ? 'English Version (Fewer Tokens)' : 'Versi Inggris (Lebih Hemat Token)',
    text: 'The SME operations team needs to prepare a weekly sales report consistently.',
  },
  {
    id: 'id-affix',
    label: en ? 'Long Affixed Words (ID)' : 'Kata Berimbuhan Panjang',
    text: 'Kami mempertanggungjawabkan pelaporan keuangan bulanan secara transparan.',
  },
];

const DEFAULT_PRESET_TEXT = 'Tim operasional UMKM perlu menyusun laporan penjualan mingguan secara konsisten.';
const EN_EQUIV_PRESET_TEXT = 'The SME operations team needs to prepare a weekly sales report consistently.';

// Explicit natural splits for common Indonesian/English showcase words so learners see sensible sub-word pieces.
const NATURAL_SPLITS: Record<string, string[]> = {
  operasional: ['operasi', 'onal'],
  menyusun: ['me', 'nyusun'],
  penjualan: ['pen', 'jual', 'an'],
  mingguan: ['minggu', 'an'],
  konsisten: ['kon', 'sisten'],
  mempertanggungjawabkan: ['mem', 'per', 'tanggung', 'jawab', 'kan'],
  pelaporan: ['pe', 'lapor', 'an'],
  keuangan: ['ke', 'uang', 'an'],
  bulanan: ['bulan', 'an'],
  transparan: ['trans', 'paran'],
  operations: ['oper', 'ations'],
  consistently: ['consist', 'ently'],
};

function splitWordToPieces(rawWord: string): string[] {
  const lower = rawWord.toLowerCase();
  if (NATURAL_SPLITS[lower]) {
    // Preserve original casing on the first piece if capitalized
    const base = NATURAL_SPLITS[lower];
    if (rawWord[0] !== lower[0]) {
      return [rawWord[0] + base[0].slice(1), ...base.slice(1)];
    }
    return base;
  }

  const prefixMatch = lower.match(/^(meng|meny|mem|men|ber|ter|per|pen|pem|di|ke|se)(.{4,})$/);
  if (prefixMatch && rawWord.length >= 7) {
    const p1 = rawWord.slice(0, prefixMatch[1].length);
    const rest = rawWord.slice(prefixMatch[1].length);
    const suffixMatch = rest.match(/^(.{3,})(kan|an|nya|lah|i)$/i);
    if (suffixMatch) {
      return [p1, suffixMatch[1], suffixMatch[2]];
    }
    return [p1, rest];
  }

  const suffixOnly = rawWord.match(/^(.{4,})(kan|nya|lah|tion|ment|ing|ly)$/i);
  if (suffixOnly && rawWord.length >= 8) {
    return [suffixOnly[1], suffixOnly[2]];
  }

  if (rawWord.length > 9) {
    const mid = Math.ceil(rawWord.length / 2);
    return [rawWord.slice(0, mid), rawWord.slice(mid)];
  }

  return [rawWord];
}

function tokenizeIntoGroups(input: string): TokenWordGroup[] {
  const cleaned = input.trim();
  if (!cleaned) return [];
  const parts = cleaned.split(/(\s+|[.,!?;:()"])/).filter((p) => p.length > 0 && !/^\s+$/.test(p));

  return parts.map((part) => {
    if (/^[.,!?;:()"]$/.test(part)) {
      return { word: part, pieces: [part], isPunctuation: true };
    }
    return { word: part, pieces: splitWordToPieces(part) };
  });
}

const PIECE_COLORS = [
  'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700',
  'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-700',
  'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700',
  'bg-slate-200 text-slate-900 border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600',
];

export const TokenPlaygroundSimulator: React.FC<TokenPlaygroundSimulatorProps> = ({ onInteract }) => {
  const { language } = useContentLocale();
  const en = language === 'en';
  const presets = useMemo(() => getPresets(en), [en]);

  const [text, setText] = useState(DEFAULT_PRESET_TEXT);
  const [temperature, setTemperature] = useState(0.2);
  const [sampleSeed, setSampleSeed] = useState(0);

  const groups = useMemo(() => tokenizeIntoGroups(text), [text]);
  const wordCount = useMemo(() => groups.filter((g) => !g.isPunctuation).length, [groups]);
  const tokenCount = useMemo(() => groups.reduce((acc, g) => acc + g.pieces.length, 0), [groups]);
  const splitWordsCount = useMemo(
    () => groups.filter((g) => !g.isPunctuation && g.pieces.length > 1).length,
    [groups]
  );

  const idBaselineCount = useMemo(
    () => tokenizeIntoGroups(DEFAULT_PRESET_TEXT).reduce((acc, g) => acc + g.pieces.length, 0),
    []
  );
  const enBaselineCount = useMemo(
    () => tokenizeIntoGroups(EN_EQUIV_PRESET_TEXT).reduce((acc, g) => acc + g.pieces.length, 0),
    []
  );

  const isPresetIdOffice = text.trim() === DEFAULT_PRESET_TEXT;
  const isPresetEnEquiv = text.trim() === EN_EQUIV_PRESET_TEXT;
  const isEnglishInput = /\b(the|needs|weekly|sales|report|consistently|operations|prepare)\b/i.test(text);

  const candidates = useMemo(() => {
    const lowTemp = temperature <= 0.3;
    const highTemp = temperature >= 0.9;
    if (isEnglishInput) {
      return [
        {
          token: 'so',
          prob: lowTemp ? 68 : highTemp ? 36 : 52,
          continuation: 'so inventory and cashflow decisions stay accurate every Friday.',
          tone: en ? 'Direct & certain (safe for reports)' : 'Lurus & pasti (aman untuk laporan)',
        },
        {
          token: 'before',
          prob: lowTemp ? 22 : highTemp ? 33 : 29,
          continuation: 'before the monthly evaluation meeting begins with the owner.',
          tone: en ? 'Scheduled & structured' : 'Terjadwal & rapi',
        },
        {
          token: 'like',
          prob: lowTemp ? 10 : highTemp ? 31 : 19,
          continuation: 'like a steady compass keeping the business ship on course.',
          tone: en ? 'Creative & figurative' : 'Kreatif & kiasan',
        },
      ];
    }
    return [
      {
        token: 'agar',
        prob: lowTemp ? 68 : highTemp ? 36 : 52,
        continuation: 'agar stok dan arus kas mudah diperiksa setiap hari Jumat.',
        tone: en ? 'Direct & certain (safe for reports)' : 'Lurus & pasti (aman untuk laporan)',
      },
      {
        token: 'sebelum',
        prob: lowTemp ? 22 : highTemp ? 33 : 29,
        continuation: 'sebelum rapat evaluasi bulanan dimulai bersama pemilik usaha.',
        tone: en ? 'Scheduled & structured' : 'Terjadwal & rapi',
      },
      {
        token: 'layaknya',
        prob: lowTemp ? 10 : highTemp ? 31 : 19,
        continuation: 'layaknya kompas navigasi yang menjaga arah kapal bisnis tetap stabil.',
        tone: en ? 'Creative & figurative' : 'Kreatif & kiasan',
      },
    ];
  }, [temperature, isEnglishInput, en]);

  const activeCandidate = candidates[sampleSeed % candidates.length];
  const recommendedCandidate = temperature <= 0.3 ? candidates[0] : activeCandidate;
  const cleanPrefix = text.trim().replace(/[.!?]+$/, '');

  let globalPieceIdx = 0;

  return (
    <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] overflow-hidden shadow-sm">
      <div className="px-5 py-4 bg-[#F8FAFC] dark:bg-[#222D3D] border-b border-[#D7DEE7] dark:border-[#344154] flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
            <span className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">
              {en
                ? 'Word Piece (Token) & AI Next-Word Prediction Simulator'
                : 'Simulasi Potongan Kata (Token) & Cara AI Menebak Kata'}
            </span>
          </div>
          <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">
            {en ? (
              <>
                <strong>Exercise Goal:</strong> Understand how your input sentence is split into token pieces (which
                determine quota) and how AI predicts the continuation into output.
              </>
            ) : (
              <>
                <strong>Tujuan Latihan:</strong> Pahami bagaimana kalimat input Anda dipecah jadi kepingan token
                (penentu kuota) lalu ditebak kelanjutannya menjadi output AI.
              </>
            )}
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1.5 rounded-lg bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9] tabular-nums shrink-0">
          {en
            ? `${wordCount} ${wordCount === 1 ? 'word' : 'words'} → ${tokenCount} ${tokenCount === 1 ? 'token' : 'tokens'}`
            : `${wordCount} kata → ${tokenCount} token`}
        </span>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex flex-wrap gap-2">
          {presets.map((preset) => {
            const isActive = text.trim() === preset.text;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setText(preset.text);
                  onInteract?.();
                }}
                className={`min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-[#FFB034] border-amber-500 text-[#17212F]'
                    : 'bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-amber-50 dark:hover:bg-amber-950/40 text-[#17212F] dark:text-[#F1F5F9] border-[#D7DEE7] dark:border-[#344154]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          <label htmlFor="token-input" className="block text-xs font-bold text-[#17212F] dark:text-[#F1F5F9]">
            {en ? '1. Your Input (type or edit a sentence here):' : '1. Input Anda (ketik atau ubah kalimat di sini):'}
          </label>
          <textarea
            id="token-input"
            rows={2}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              onInteract?.();
            }}
            placeholder={
              en
                ? 'Try typing a long affixed Indonesian word, e.g., mempertanggungjawabkan...'
                : 'Coba ketik kata panjang berimbuhan, misalnya: mempertanggungjawabkan...'
            }
            className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-3 text-sm text-[#17212F] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#A94F00] dark:focus:ring-[#FFC15C]"
          />
        </div>

        {/* Word-grouped Token blocks */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#17212F] dark:text-[#F1F5F9]">
              {en
                ? `2. How AI Splits Input (${splitWordsCount} words split into more than 1 piece):`
                : `2. Cara AI Memecah Input (${splitWordsCount} kata terpecah jadi lebih dari 1 keping):`}
            </span>
            <span className="text-[#475569] dark:text-[#C0CAD8] flex items-center gap-1">
              <Languages className="w-3.5 h-3.5 shrink-0" />
              {isPresetIdOffice
                ? en
                  ? `English version of this sentence is only ${enBaselineCount} tokens (more efficient)`
                  : `Versi Inggris kalimat ini cuma ${enBaselineCount} token (lebih hemat)`
                : isPresetEnEquiv
                ? en
                  ? `Indonesian version of this sentence needs ${idBaselineCount} tokens`
                  : `Versi Indonesia kalimat ini butuh ${idBaselineCount} token`
                : wordCount > 0
                ? en
                  ? `Average ${(tokenCount / wordCount).toFixed(1)} tokens per word`
                  : `Rata-rata ${(tokenCount / wordCount).toFixed(1)} token per kata`
                : en
                ? '0 tokens'
                : '0 token'}
            </span>
          </div>

          {groups.length === 0 ? (
            <p className="p-3 rounded-lg border border-dashed border-[#D7DEE7] dark:border-[#344154] text-xs text-[#475569] dark:text-[#C0CAD8]">
              {en
                ? 'Type at least one word above to see its token pieces.'
                : 'Ketik minimal satu kata di atas untuk melihat kepingan tokennya.'}
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-2 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154]">
              {groups.map((grp, gIdx) => {
                const isSplit = !grp.isPunctuation && grp.pieces.length > 1;
                return (
                  <div
                    key={`${grp.word}-${gIdx}`}
                    title={
                      isSplit
                        ? en
                          ? `"${grp.word}" split into ${grp.pieces.length} tokens`
                          : `"${grp.word}" dipecah menjadi ${grp.pieces.length} token`
                        : grp.word
                    }
                    className={`inline-flex items-center gap-0.5 ${
                      isSplit
                        ? 'p-1 rounded-lg bg-white dark:bg-[#1A2230] border border-dashed border-[#94A3B8] dark:border-[#475569]'
                        : ''
                    }`}
                  >
                    {grp.pieces.map((piece, pIdx) => {
                      const colorClass = PIECE_COLORS[globalPieceIdx % PIECE_COLORS.length];
                      globalPieceIdx++;
                      return (
                        <span
                          key={`${piece}-${pIdx}`}
                          className={`px-2 py-0.5 rounded text-xs font-mono border ${colorClass}`}
                        >
                          {piece}
                        </span>
                      );
                    })}
                    {isSplit && (
                      <span className="text-[10px] font-bold text-[#A94F00] dark:text-[#FFC15C] px-1 tabular-nums">
                        ×{grp.pieces.length}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Temperature slider */}
        <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <label htmlFor="temp-slider" className="text-xs font-bold text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
                {en ? 'How Boldly Does AI Pick Words?' : 'Seberapa Berani AI Memilih Kata?'} (Temperature:{' '}
                <span className="font-mono">{temperature.toFixed(1)}</span>)
              </label>
              <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8] mt-0.5">
                {en
                  ? 'Slide left for certain, tidy answers; slide right if you want more varied ideas.'
                  : 'Geser ke kiri untuk jawaban pasti dan rapi; geser ke kanan jika ingin ide yang lebih beragam.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSampleSeed((prev) => prev + 1);
                onInteract?.();
              }}
              className="min-h-[44px] px-3.5 py-1.5 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              {en ? 'Resample Word Choice' : 'Coba Acak Pilihan Kata'}
            </button>
          </div>
          <input
            id="temp-slider"
            type="range"
            min="0.1"
            max="1.2"
            step="0.1"
            value={temperature}
            onChange={(e) => {
              setTemperature(parseFloat(e.target.value));
              onInteract?.();
            }}
            className="w-full accent-[#A94F00] dark:accent-[#FFC15C] cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-[#475569] dark:text-[#C0CAD8]">
            <span>{en ? '0.1 · Play Safe (Data & Facts)' : '0.1 · Main Aman (Data & Fakta)'}</span>
            <span>{en ? '0.7 · Balanced' : '0.7 · Seimbang'}</span>
            <span>{en ? '1.2 · Creative (Explore New Ideas)' : '1.2 · Kreatif (Cari Ide Baru)'}</span>
          </div>
        </div>

        {/* Output preview + Probability candidates */}
        <div className="space-y-3">
          {cleanPrefix && (
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-[#A94F00]/40 dark:border-[#FFB034]/40 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[#A94F00] dark:text-[#FFC15C]">
                  {en
                    ? `3. AI Sentence Output (Selected Word: "${recommendedCandidate.token}")`
                    : `3. Output Kalimat AI (Kata Terpilih: "${recommendedCandidate.token}")`}
                </span>
                <span className="text-[11px] font-semibold text-[#475569] dark:text-[#C0CAD8]">
                  Temperature {temperature.toFixed(1)} · {en ? 'Probability' : 'Peluang'} {recommendedCandidate.prob}%
                </span>
              </div>
              <p className="text-sm font-medium text-[#17212F] dark:text-white leading-relaxed">
                <span>{cleanPrefix} </span>
                <span className="px-1.5 py-0.5 rounded bg-[#FFB034] text-[#17212F] font-bold">
                  {recommendedCandidate.token}
                </span>
                <span> {recommendedCandidate.continuation.replace(new RegExp(`^${recommendedCandidate.token}\\s*`), '')}</span>
              </p>
            </div>
          )}

          <div className="text-xs font-bold text-[#17212F] dark:text-[#F1F5F9]">
            {en ? 'Probability Comparison of Words Considered by AI:' : 'Perbandingan Peluang Kata yang Dipertimbangkan AI:'}
          </div>
          <div className="space-y-2">
            {candidates.map((cand) => {
              const isPicked = cand.token === recommendedCandidate.token;
              return (
                <div
                  key={cand.token}
                  className={`p-3 rounded-lg border text-xs ${
                    isPicked
                      ? 'border-[#A94F00] dark:border-[#FFC15C] bg-amber-50/70 dark:bg-amber-950/30'
                      : 'border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#111722]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-mono font-bold text-[#17212F] dark:text-[#F1F5F9]">
                      "{cand.token}" <span className="font-sans font-normal text-[#475569] dark:text-[#C0CAD8]">({cand.tone})</span>
                    </span>
                    <span className="font-mono font-bold text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
                      {cand.prob}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-1.5">
                    <div
                      className="h-full bg-[#FFB034] transition-all duration-200"
                      style={{ width: `${cand.prob}%` }}
                    />
                  </div>
                  {cleanPrefix && (
                    <p className="text-[#475569] dark:text-[#C0CAD8]">
                      {en ? 'Example sentence:' : 'Contoh kalimat:'}{' '}
                      <span className="text-[#17212F] dark:text-[#F1F5F9]">{cleanPrefix} {cand.continuation}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Practical takeaway */}
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed">
          <strong>{en ? 'Key takeaway for daily work:' : 'Intinya buat kerja harian:'}</strong>{' '}
          {temperature <= 0.3
            ? en
              ? 'In Play Safe mode (0.1–0.3), AI almost always picks the most certain word (#1), making it ideal for organizing tables, invoices, or JSON formats. Also remember, sentences with long affixed words use more tokens and consume quota faster.'
              : 'Pada mode Main Aman (0.1–0.3), AI hampir selalu memilih kata paling pasti (#1) sehingga cocok untuk merapikan tabel, faktur, atau format JSON. Ingat juga, kalimat berimbuhan panjang memakai lebih banyak token sehingga cepat memakan kuota.'
            : temperature >= 0.9
            ? en
              ? 'In Creative mode (0.9+), each word has a nearly equal chance so AI dares to try new phrasing—great for slogan ideas, but never use it for number crunching or legal facts.'
              : 'Pada mode Kreatif (0.9+), peluang tiap kata hampir setara sehingga AI berani mencoba gaya bahasa baru, bagus untuk ide slogan, tetapi jangan dipakai untuk hitung angka atau fakta hukum.'
            : en
            ? 'Balanced mode (0.4–0.8) fits daily emails and writing drafts. The more concise your sentence, the fewer tokens used and the sharper AI’s focus.'
            : 'Mode Seimbang (0.4–0.8) pas untuk email dan draf tulisan harian. Semakin ringkas kalimat Anda, semakin hemat token dan semakin fokus ingatan AI.'}
        </div>
      </div>
    </div>
  );
};
