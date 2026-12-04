import React, { useMemo, useState } from 'react';
import { Cpu, Sliders, Languages, RefreshCw } from 'lucide-react';

interface TokenPlaygroundSimulatorProps {
  onInteract?: () => void;
}

const PRESETS = [
  {
    label: 'Indonesia (Operasional)',
    text: 'Tim operasional UMKM perlu menyusun laporan penjualan mingguan secara konsisten.',
  },
  {
    label: 'English (Equivalent)',
    text: 'The SME operations team needs to prepare a weekly sales report consistently.',
  },
  {
    label: 'Ekstraksi Data',
    text: 'Ekstrak tanggal transaksi, nama vendor, dan total tagihan ke format JSON.',
  },
];

// Deterministic educational sub-word approximation showing how Indonesian affixes split into extra tokens.
function tokenizeEducational(input: string): string[] {
  const cleaned = input.trim();
  if (!cleaned) return [];
  const words = cleaned.split(/(\s+|[.,!?;:()"])/).filter((p) => p.length > 0 && !/^\s+$/.test(p));
  const tokens: string[] = [];

  for (const w of words) {
    if (/^[.,!?;:()"]$/.test(w)) {
      tokens.push(w);
      continue;
    }
    const lower = w.toLowerCase();
    // Split common Indonesian prefixes/suffixes or long words into sub-word pieces
    const prefixMatch = lower.match(/^(meng|meny|mem|men|ber|ter|per|pen|pem|di|ke|se)(.{3,})$/);
    if (prefixMatch && w.length >= 7) {
      const p1 = w.slice(0, prefixMatch[1].length);
      const rest = w.slice(prefixMatch[1].length);
      const suffixMatch = rest.match(/^(.{3,})(kan|an|nya|lah|i)$/);
      if (suffixMatch) {
        tokens.push(p1, suffixMatch[1], suffixMatch[2]);
      } else {
        tokens.push(p1, rest);
      }
    } else if (w.length > 8) {
      const mid = Math.ceil(w.length / 2);
      tokens.push(w.slice(0, mid), w.slice(mid));
    } else {
      tokens.push(w);
    }
  }
  return tokens;
}

const TOKEN_COLORS = [
  'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-200 dark:border-amber-700',
  'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-200 dark:border-sky-700',
  'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700',
  'bg-slate-200 text-slate-900 border-slate-300 dark:bg-slate-800 dark:text-slate-100 dark:border-slate-600',
];

export const TokenPlaygroundSimulator: React.FC<TokenPlaygroundSimulatorProps> = ({ onInteract }) => {
  const [text, setText] = useState(PRESETS[0].text);
  const [temperature, setTemperature] = useState(0.2);
  const [sampleSeed, setSampleSeed] = useState(0);

  const tokens = useMemo(() => tokenizeEducational(text), [text]);
  const englishCounterpartTokens = useMemo(
    () => tokenizeEducational(PRESETS[1].text),
    []
  );

  const isEnglishInput = /\b(the|needs|weekly|sales|report|consistently|extract|invoice)\b/i.test(text);

  const candidates = useMemo(() => {
    const lowTemp = temperature <= 0.3;
    const highTemp = temperature >= 0.9;
    if (isEnglishInput) {
      return [
        {
          token: ' so',
          prob: lowTemp ? 68 : highTemp ? 36 : 52,
          continuation: 'so inventory and cashflow decisions can be audited every Friday.',
          tone: 'Lurus & faktual',
        },
        {
          token: ' before',
          prob: lowTemp ? 22 : highTemp ? 33 : 29,
          continuation: 'before the monthly evaluation meeting begins with the business owner.',
          tone: 'Terjadwal & prosedural',
        },
        {
          token: ' like',
          prob: lowTemp ? 10 : highTemp ? 31 : 19,
          continuation: 'like a steady compass keeping the business ship on course.',
          tone: 'Kreatif & metaforis',
        },
      ];
    }
    return [
      {
        token: ' agar',
        prob: lowTemp ? 68 : highTemp ? 36 : 52,
        continuation: 'agar keputusan stok dan arus kas lebih mudah diaudit setiap Jumat.',
        tone: 'Langsung & faktual',
      },
      {
        token: ' sebelum',
        prob: lowTemp ? 22 : highTemp ? 33 : 29,
        continuation: 'sebelum rapat evaluasi bulanan dimulai bersama pemilik usaha.',
        tone: 'Terjadwal & prosedural',
      },
      {
        token: ' layaknya',
        prob: lowTemp ? 10 : highTemp ? 31 : 19,
        continuation: 'layaknya kompas navigasi yang menjaga arah kapal bisnis tetap stabil.',
        tone: 'Kreatif & metaforis',
      },
    ];
  }, [temperature, isEnglishInput]);

  const activeCandidate = candidates[sampleSeed % candidates.length];
  const recommendedCandidate = temperature <= 0.3 ? candidates[0] : activeCandidate;

  return (
    <div className="rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] overflow-hidden shadow-sm">
      <div className="px-5 py-3.5 bg-[#F8FAFC] dark:bg-[#222D3D] border-b border-[#D7DEE7] dark:border-[#344154] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
          <span className="text-sm font-bold text-[#17212F] dark:text-[#F1F5F9]">
            Token &amp; Next-Token Prediction Playground
          </span>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]">
          {tokens.length} token terdeteksi
        </span>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setText(preset.text);
                onInteract?.();
              }}
              className="min-h-[44px] px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-amber-50 dark:hover:bg-amber-950/40 text-[#17212F] dark:text-[#F1F5F9] border border-[#D7DEE7] dark:border-[#344154] cursor-pointer transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          <label htmlFor="token-input" className="block text-xs font-bold text-[#17212F] dark:text-[#F1F5F9]">
            Teks Input (ubah untuk melihat pemecahan token):
          </label>
          <textarea
            id="token-input"
            rows={3}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              onInteract?.();
            }}
            placeholder="Ketik kalimat bahasa Indonesia atau Inggris..."
            className="w-full rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#111722] p-3 text-sm text-[#17212F] dark:text-[#F1F5F9] focus:outline-none focus:ring-2 focus:ring-[#A94F00] dark:focus:ring-[#FFC15C]"
          />
        </div>

        {/* Token blocks visualization */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#17212F] dark:text-[#F1F5F9]">Pecahan Blok Token:</span>
            <span className="text-[#475569] dark:text-[#C0CAD8] flex items-center gap-1">
              <Languages className="w-3.5 h-3.5" />
              {isEnglishInput
                ? `Setara Indonesia: ${tokenizeEducational(PRESETS[0].text).length} token`
                : `Setara Inggris: ${englishCounterpartTokens.length} token (makin sedikit token = kuota lebih hemat)`}
            </span>
          </div>
          <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">
            AI tidak membaca per kata utuh, melainkan memotong kata berimbuhan menjadi beberapa potongan kecil (token) seperti warna di bawah.
          </p>
          {tokens.length === 0 ? (
            <p className="p-3 rounded-lg border border-dashed border-[#D7DEE7] dark:border-[#344154] text-xs text-[#475569] dark:text-[#C0CAD8]">
              Ketik minimal satu kata di atas untuk melihat blok tokennya.
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5 p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#111722] border border-[#D7DEE7] dark:border-[#344154]">
              {tokens.map((tok, idx) => (
                <span
                  key={`${tok}-${idx}`}
                  className={`px-2 py-1 rounded text-xs font-mono border ${TOKEN_COLORS[idx % TOKEN_COLORS.length]}`}
                >
                  {tok}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Temperature slider */}
        <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="temp-slider" className="text-xs font-bold text-[#17212F] dark:text-[#F1F5F9] flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
              Temperature Sampling: <span className="font-mono">{temperature.toFixed(1)}</span>
            </label>
            <button
              type="button"
              onClick={() => {
                setSampleSeed((prev) => prev + 1);
                onInteract?.();
              }}
              className="min-h-[44px] px-3 py-1.5 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Simulasikan Sampling Ulang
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
            <span>0.1 (Konsisten / Data &amp; Kode)</span>
            <span>0.7 (Seimbang)</span>
            <span>1.2 (Beragam / Ide Kreatif)</span>
          </div>
        </div>

        {/* Probability candidates */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold text-[#17212F] dark:text-[#F1F5F9]">
            Kandidat Token Berikutnya &amp; Peluangnya:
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
                      "{cand.token.trim()}" <span className="font-sans font-normal text-[#475569] dark:text-[#C0CAD8]">({cand.tone})</span>
                    </span>
                    <span className="font-mono font-bold text-[#A94F00] dark:text-[#FFC15C]">
                      {cand.prob}%
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden mb-1.5">
                    <div
                      className="h-full bg-[#FFB034] transition-all duration-200"
                      style={{ width: `${cand.prob}%` }}
                    />
                  </div>
                  <p className="text-[#475569] dark:text-[#C0CAD8]">
                    Kelanjutan simulasi: <span className="text-[#17212F] dark:text-[#F1F5F9]">{text.trim()} {cand.continuation}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Educational feedback */}
        <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200">
          <strong>Umpan balik:</strong>{' '}
          {temperature <= 0.3
            ? 'Pada temperature rendah, token berpeluang tertinggi mendominasi sehingga hasil antarpercobaan stabil dan cocok untuk ekstraksi data atau kode.'
            : temperature >= 0.9
            ? 'Pada temperature tinggi, peluang antar kandidat lebih merata sehingga muncul pilihan kata metaforis atau kreatif, namun berisiko melenceng dari fakta.'
            : 'Temperature sedang menyeimbangkan kejelasan dan variasi kalimat. Perhatikan juga bagaimana imbuhan bahasa Indonesia memecah kata menjadi token tambahan.'}
        </div>
      </div>
    </div>
  );
};
