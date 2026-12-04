import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Check, HelpCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { MODULE_FLIP_CARDS } from '../data/moduleFlipCards';

interface ModuleFlipCardsProps {
  moduleId: number;
}

export const ModuleFlipCards: React.FC<ModuleFlipCardsProps> = ({ moduleId }) => {
  const deck = MODULE_FLIP_CARDS[moduleId];
  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [understoodIds, setUnderstoodIds] = useState<string[]>([]);

  useEffect(() => {
    setIndex(0);
    setIsFlipped(false);
    setUnderstoodIds([]);
  }, [moduleId]);

  if (!deck || deck.cards.length === 0) return null;

  const total = deck.cards.length;
  const safeIndex = index < total ? index : 0;
  const card = deck.cards[safeIndex];
  const isUnderstood = understoodIds.includes(card.id);

  const goTo = (nextIdx: number) => {
    setIsFlipped(false);
    setIndex((nextIdx + total) % total);
  };

  const toggleUnderstood = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUnderstoodIds((prev) =>
      prev.includes(card.id) ? prev.filter((id) => id !== card.id) : [...prev, card.id]
    );
  };

  return (
    <section
      className="rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-4 sm:p-6 space-y-5"
      aria-label={deck.title}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
            <h2 className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white">
              {deck.title}
            </h2>
          </div>
          <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8]">
            {deck.subtitle}
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-md bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#475569] dark:text-[#C0CAD8] tabular-nums shrink-0">
          {understoodIds.length}/{total} Paham
        </span>
      </div>

      {/* Interactive Flip Card */}
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={isFlipped ? 'Sisi jawaban, klik untuk kembali ke pertanyaan' : 'Sisi pertanyaan, klik untuk membalik melihat jawaban'}
        onClick={() => setIsFlipped((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        className={`w-full min-h-[220px] rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-5 cursor-pointer select-none transition-colors focus-visible:outline-2 ${
          isFlipped
            ? 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#A94F00] dark:border-[#FFB034]'
            : 'bg-[#F8FAFC] dark:bg-[#111722] border-[#D7DEE7] dark:border-[#344154] hover:border-[#94A3B8] dark:hover:border-[#475569]'
        }`}
      >
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="px-2.5 py-0.5 rounded-md bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] font-bold text-[#A94F00] dark:text-[#FFC15C]">
            {card.topic}
          </span>
          <span className="font-mono text-[11px] font-bold text-[#475569] dark:text-[#C0CAD8] tabular-nums">
            Kartu {safeIndex + 1} / {total} · {isFlipped ? 'Jawaban' : 'Pertanyaan'}
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!isFlipped ? (
            <motion.div
              key={`${card.id}-front`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="py-2 space-y-2 text-center"
            >
              <p className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white leading-snug max-w-2xl mx-auto">
                {card.question}
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`${card.id}-back`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="py-1 space-y-3"
            >
              <p className="text-base sm:text-lg font-bold text-[#13734D] dark:text-[#64D6A1] leading-snug">
                {card.answer}
              </p>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                {card.explanation}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#D7DEE7] dark:border-[#344154] text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#A94F00] dark:text-[#FFC15C]">
            <RotateCw className="w-3.5 h-3.5" />
            <span>{isFlipped ? 'Klik kartu untuk kembali ke pertanyaan' : 'Klik kartu untuk balik & lihat jawaban'}</span>
          </span>

          {isFlipped && (
            <button
              type="button"
              onClick={toggleUnderstood}
              className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isUnderstood
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-[#13734D] dark:text-[#64D6A1]'
                  : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white hover:border-[#FFB034]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isUnderstood ? 'Sudah Paham' : 'Tandai Paham'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Deck Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(safeIndex - 1)}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white hover:border-[#94A3B8] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih kartu tanya-jawab">
          {deck.cards.map((item, i) => {
            const active = i === safeIndex;
            const done = understoodIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Kartu ${i + 1}`}
                aria-selected={active}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  active
                    ? 'w-7 bg-[#FFB034]'
                    : done
                    ? 'w-2.5 bg-emerald-500'
                    : 'w-2.5 bg-[#D7DEE7] dark:bg-[#344154]'
                }`}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goTo(safeIndex + 1)}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-xs font-bold text-[#17212F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>Berikutnya</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
