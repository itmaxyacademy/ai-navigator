import React, { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, LockOpen } from 'lucide-react';
import { MODULE_FLIP_CARDS } from '../data/moduleFlipCards';
import { useTranslation } from '../i18n/translations';
import { localizeFlipDeck, useContentLocale } from '../i18n/contentRegistry';
import { antiCopyHandlers } from '../lib/antiCopy';

interface ModuleFlipCardsProps {
  moduleId: number;
  isModuleCompleted?: boolean;
  completedCheckpoints?: string[];
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
  cloudOpenedCards?: string[];
  onOpenedCardsChange?: (openedIds: string[]) => void;
}

const getStorageKey = (moduleId: number) => `ai_navigator_flipcards_v1_m${moduleId}`;

const loadOpenedCards = (moduleId: number): string[] => {
  try {
    const raw = localStorage.getItem(getStorageKey(moduleId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
};

export const ModuleFlipCards: React.FC<ModuleFlipCardsProps> = ({
  moduleId,
  isModuleCompleted = false,
  completedCheckpoints = [],
  onCompleteCheckpoint,
  cloudOpenedCards,
  onOpenedCardsChange,
}) => {
  const { language } = useTranslation();
  const { enBundle } = useContentLocale();
  const en = language === 'en';
  const deck = localizeFlipDeck(moduleId, MODULE_FLIP_CARDS[moduleId], language, enBundle);
  const checkpointId = `m${moduleId}-flipcards`;
  const isDeckCompleted = Boolean(isModuleCompleted || completedCheckpoints.includes(checkpointId));

  const [openedIds, setOpenedIds] = useState<string[]>(() => {
    const deckIds = MODULE_FLIP_CARDS[moduleId]?.cards?.map((c) => c.id) || [];
    if (isDeckCompleted) return deckIds;
    const merged = Array.from(new Set([...loadOpenedCards(moduleId), ...(cloudOpenedCards || [])]));
    return merged.filter((id) => deckIds.includes(id));
  });

  useEffect(() => {
    const deckIds = MODULE_FLIP_CARDS[moduleId]?.cards?.map((c) => c.id) || [];
    const done = Boolean(isModuleCompleted || completedCheckpoints.includes(`m${moduleId}-flipcards`));
    if (done) {
      setOpenedIds(deckIds);
    } else {
      const merged = Array.from(new Set([...loadOpenedCards(moduleId), ...(cloudOpenedCards || [])]));
      setOpenedIds(merged.filter((id) => deckIds.includes(id)));
    }
  }, [moduleId, isModuleCompleted, completedCheckpoints, cloudOpenedCards]);

  const storedAllOpened = Boolean(deck?.cards.length) && openedIds.length >= (deck?.cards.length ?? 0);
  // All cards were opened before but the checkpoint record is gone: re-register it, else Lanjut stays locked.
  useEffect(() => {
    if (storedAllOpened && !isDeckCompleted && onCompleteCheckpoint) onCompleteCheckpoint(checkpointId, 25);
  }, [storedAllOpened, isDeckCompleted, onCompleteCheckpoint, checkpointId]);

  if (!deck || deck.cards.length === 0) return null;

  const total = deck.cards.length;
  const openedSet = new Set(isDeckCompleted ? deck.cards.map((c) => c.id) : openedIds);
  const openedCount = openedSet.size;
  const allOpened = openedCount >= total;

  const handleOpenCard = (cardId: string) => {
    if (openedSet.has(cardId)) return;
    const nextIds = [...Array.from(openedSet), cardId];
    setOpenedIds(nextIds);
    try {
      localStorage.setItem(getStorageKey(moduleId), JSON.stringify(nextIds));
    } catch {
      // ignore storage errors
    }
    if (nextIds.length >= total && onCompleteCheckpoint && !isDeckCompleted) {
      onCompleteCheckpoint(checkpointId, 25);
    } else {
      onOpenedCardsChange?.(nextIds);
    }
  };

  return (
    <section
      {...antiCopyHandlers}
      className="select-none rounded-[18px] bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] p-4 sm:p-6 space-y-4"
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
          <p className="text-xs sm:text-[13px] font-medium text-[#A94F00] dark:text-[#FFC15C]">
            {en ? 'Click all cards to continue' : 'Klik semua kartu untuk melanjutkan'}
          </p>
        </div>

        <span
          className={`px-2.5 py-1 rounded-md border text-xs font-bold tabular-nums shrink-0 ${
            allOpened
              ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70 text-[#13734D] dark:text-[#64D6A1]'
              : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
          }`}
        >
          {en ? `${openedCount}/${total} cards opened` : `${openedCount}/${total} kartu dibuka`}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {deck.cards.map((card, idx) => {
          const isOpen = openedSet.has(card.id);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleOpenCard(card.id)}
              aria-expanded={isOpen}
              className={`text-left rounded-2xl border p-4 transition-all flex flex-col justify-between gap-3 ${
                isOpen
                  ? 'bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/70 cursor-default'
                  : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] hover:border-[#A94F00] dark:hover:border-[#FFB034] cursor-pointer'
              }`}
            >
              <div className="space-y-2 w-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-[#A94F00] dark:text-[#FFC15C] tabular-nums">
                    {card.topic || `0${idx + 1}`}
                  </span>
                  {isOpen ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#13734D] dark:text-[#64D6A1]">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{en ? 'Opened' : 'Dibuka'}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#475569] dark:text-[#C0CAD8]">
                      <LockOpen className="w-3 h-3" aria-hidden="true" />
                      <span>{en ? 'Click to open' : 'Klik untuk buka'}</span>
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-[#17212F] dark:text-white leading-snug">
                  {card.question}
                </h3>

                {isOpen && (
                  <div className="pt-2.5 mt-2 border-t border-emerald-200/80 dark:border-emerald-800/50 space-y-2">
                    <p className="text-xs font-bold text-[#13734D] dark:text-[#64D6A1]">
                      {card.answer}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
                      {card.explanation}
                    </p>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
