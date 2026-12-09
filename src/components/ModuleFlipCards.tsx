import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw, Check, HelpCircle } from 'lucide-react';
import { MODULE_FLIP_CARDS } from '../data/moduleFlipCards';
import { useTranslation } from '../i18n/translations';
import { localizeFlipDeck, useContentLocale } from '../i18n/contentRegistry';
import { antiCopyHandlers } from '../lib/antiCopy';

interface ModuleFlipCardsProps {
  moduleId: number;
  isModuleCompleted?: boolean;
  completedCheckpoints?: string[];
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
}

export const ModuleFlipCards: React.FC<ModuleFlipCardsProps> = ({
  moduleId,
  isModuleCompleted = false,
  completedCheckpoints = [],
  onCompleteCheckpoint,
}) => {
  const { language } = useTranslation();
  const { enBundle } = useContentLocale();
  const deck = localizeFlipDeck(moduleId, MODULE_FLIP_CARDS[moduleId], language, enBundle);
  const checkpointId = `m${moduleId}-flipcards`;
  const isDeckCompleted = Boolean(isModuleCompleted || completedCheckpoints.includes(checkpointId));

  const [index, setIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [understoodIds, setUnderstoodIds] = useState<string[]>(() =>
    isDeckCompleted && deck ? deck.cards.map((c) => c.id) : []
  );

  useEffect(() => {
    setIndex(0);
    setIsFlipped(false);
    const nextDeck = MODULE_FLIP_CARDS[moduleId];
    const done = Boolean(isModuleCompleted || completedCheckpoints.includes(`m${moduleId}-flipcards`));
    setUnderstoodIds(done && nextDeck ? nextDeck.cards.map((c) => c.id) : []);
  }, [moduleId, isModuleCompleted, completedCheckpoints.includes(checkpointId)]);

  if (!deck || deck.cards.length === 0) return null;

  const total = deck.cards.length;
  const safeIndex = index < total ? index : 0;
  const card = deck.cards[safeIndex];
  const isUnderstood = isDeckCompleted || understoodIds.includes(card.id);
  const understoodCount = isDeckCompleted ? total : understoodIds.length;

  const goTo = (nextIdx: number) => {
    setIsFlipped(false);
    setIndex((nextIdx + total) % total);
  };

  const toggleUnderstood = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDeckCompleted) return;
    const nextIds = understoodIds.includes(card.id)
      ? understoodIds.filter((id) => id !== card.id)
      : [...understoodIds, card.id];
    setUnderstoodIds(nextIds);
    if (nextIds.length >= total && onCompleteCheckpoint) {
      onCompleteCheckpoint(checkpointId, 25);
    }
  };

  return (
    <section
      {...antiCopyHandlers}
      className="select-none rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-4 sm:p-6 space-y-5"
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

        <span
          className={`px-2.5 py-1 rounded-md border text-xs font-bold tabular-nums shrink-0 ${
            understoodCount >= total
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70 text-[#13734D] dark:text-[#64D6A1]'
              : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
          }`}
        >
          {understoodCount}/{total} {language === 'en' ? 'Mastered' : 'Paham'}
          {understoodCount >= total ? ' (+25 XP)' : ''}
        </span>
      </div>

      {understoodCount < total && (
        <p className="text-xs font-semibold text-[#8A4B00] dark:text-[#FFC15C]">
          {language === 'en'
            ? `Flip and mark all ${total} cards as understood before moving to Practice.`
            : `Balik dan tandai paham semua ${total} kartu di bawah sebelum lanjut ke Praktik.`}
        </p>
      )}

      {/* Interactive Flip Card */}
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={
          isFlipped
            ? (language === 'en' ? 'Answer side, click to return to question' : 'Sisi jawaban, klik untuk kembali ke pertanyaan')
            : (language === 'en' ? 'Question side, click to flip and view answer' : 'Sisi pertanyaan, klik untuk membalik melihat jawaban')
        }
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
            {language === 'en' ? 'Card' : 'Kartu'} {safeIndex + 1} / {total} · {isFlipped ? (language === 'en' ? 'Answer' : 'Jawaban') : (language === 'en' ? 'Question' : 'Pertanyaan')}
          </span>
        </div>

        {!isFlipped ? (
          <div className="py-2 space-y-2 text-center">
            <p className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white leading-snug max-w-2xl mx-auto">
              {card.question}
            </p>
          </div>
        ) : (
          <div className="py-1 space-y-3">
            <p className="text-base sm:text-lg font-bold text-[#13734D] dark:text-[#64D6A1] leading-snug">
              {card.answer}
            </p>
            <p className="text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
              {card.explanation}
            </p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#D7DEE7] dark:border-[#344154] text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#A94F00] dark:text-[#FFC15C]">
            <RotateCw className="w-3.5 h-3.5" />
            <span>
              {isFlipped
                ? (language === 'en' ? 'Click card to return to question' : 'Klik kartu untuk kembali ke pertanyaan')
                : (language === 'en' ? 'Click card to flip & see answer' : 'Klik kartu untuk balik & lihat jawaban')}
            </span>
          </span>

          {isFlipped && (
            <button
              type="button"
              onClick={toggleUnderstood}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                isUnderstood
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-[#13734D] dark:text-[#64D6A1]'
                  : 'bg-[#FFB034] border-amber-500 text-[#17212F] hover:bg-amber-400'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>{isUnderstood ? (language === 'en' ? 'Understood' : 'Sudah Paham') : (language === 'en' ? 'Mark Understood' : 'Tandai Paham')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Deck Navigation */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => goTo(safeIndex - 1)}
          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs font-bold text-[#17212F] dark:text-white hover:border-[#94A3B8] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{language === 'en' ? 'Previous' : 'Sebelumnya'}</span>
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label={language === 'en' ? 'Select Q&A card' : 'Pilih kartu tanya-jawab'}>
          {deck.cards.map((item, i) => {
            const active = i === safeIndex;
            const done = isDeckCompleted || understoodIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                aria-label={language === 'en' ? `Card ${i + 1}` : `Kartu ${i + 1}`}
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
          className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-xs font-bold text-[#17212F] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          <span>{language === 'en' ? 'Next' : 'Berikutnya'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
