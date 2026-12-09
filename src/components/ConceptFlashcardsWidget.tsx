import React, { useState, useMemo } from 'react';
import { FLASHCARDS_DATA, Flashcard, ConfidenceLevel } from '../data/flashcards';
import { localizeFlashcard, useContentLocale } from '../i18n/contentRegistry';
import { 
  RotateCw, Check, AlertCircle, HelpCircle, ChevronLeft, ChevronRight, 
  Shuffle, Layers, Award, RefreshCw
} from 'lucide-react';

interface ConceptFlashcardsWidgetProps {
  onAwardXp?: (amount: number, label: string) => void;
  className?: string;
}

export const ConceptFlashcardsWidget: React.FC<ConceptFlashcardsWidgetProps> = React.memo(({
  onAwardXp,
  className = '',
}) => {
  const { language, enBundle } = useContentLocale();
  const en = language === 'en';
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [isDebounced, setIsDebounced] = useState<boolean>(false);
  const [confirmReset, setConfirmReset] = useState<boolean>(false);

  // Confidence state stored in localStorage { [cardId]: ConfidenceLevel }
  const [confidenceMap, setConfidenceMap] = useState<Record<string, ConfidenceLevel>>(() => {
    try {
      const saved = localStorage.getItem('ai_navigator_flashcards_confidence_v1');
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  });

  // Track cards that have already awarded XP to prevent re-harvesting
  const [awardedXpCardIds, setAwardedXpCardIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ai_navigator_flashcards_xp_awarded_v1');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const categories = ['Semua', 'Prompting', 'Arsitektur LLM', 'RAG & Memory', 'Parameter & Tuning', 'Keamanan & Etika'];
  const categoryLabels: Record<string, string> = en
    ? {
        Semua: 'All',
        Prompting: 'Prompting',
        'Arsitektur LLM': 'LLM Architecture',
        'RAG & Memory': 'RAG & Memory',
        'Parameter & Tuning': 'Parameters & Tuning',
        'Keamanan & Etika': 'Safety & Ethics',
      }
    : {};

  // Filter flashcards by selected category (memoized)
  const localizedAllCards = useMemo(
    () => FLASHCARDS_DATA.map((c) => localizeFlashcard(c, language, enBundle)),
    [language, enBundle]
  );

  const filteredCards = useMemo(() => {
    const raw =
      selectedCategory === 'Semua'
        ? FLASHCARDS_DATA
        : FLASHCARDS_DATA.filter((c) => c.category === selectedCategory);
    return raw.map((c) => localizeFlashcard(c, language, enBundle));
  }, [selectedCategory, language, enBundle]);

  const safeIndex = currentIndex < filteredCards.length ? currentIndex : 0;
  const currentCard: Flashcard = filteredCards[safeIndex] || localizedAllCards[0];
  const currentConfidence = confidenceMap[currentCard.id];

  // Stats calculation
  const totalCardsCount = FLASHCARDS_DATA.length;
  const masteredCount = Object.values(confidenceMap).filter((v) => v === 'mastered').length;
  const masteredPct = Math.round((masteredCount / totalCardsCount) * 100);

  const handleNext = () => {
    if (isDebounced) return;
    setIsDebounced(true);
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
      setIsDebounced(false);
    }, 150);
  };

  const handlePrev = () => {
    if (isDebounced) return;
    setIsDebounced(true);
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
      setIsDebounced(false);
    }, 150);
  };

  const handleShuffle = () => {
    if (isDebounced) return;
    setIsDebounced(true);
    setIsFlipped(false);
    setTimeout(() => {
      let nextIdx = Math.floor(Math.random() * filteredCards.length);
      if (nextIdx === safeIndex && filteredCards.length > 1) {
        nextIdx = (nextIdx + 1) % filteredCards.length;
      }
      setCurrentIndex(nextIdx);
      setIsDebounced(false);
    }, 150);
  };

  const handleSelectCategory = (cat: string) => {
    setIsFlipped(false);
    setSelectedCategory(cat);
    setCurrentIndex(0);
  };

  const handleSetConfidence = (level: ConfidenceLevel) => {
    if (isDebounced) return;
    setIsDebounced(true);

    const isFirstTimeMastered = level === 'mastered' && !awardedXpCardIds.includes(currentCard.id);

    const nextMap = {
      ...confidenceMap,
      [currentCard.id]: level,
    };
    setConfidenceMap(nextMap);

    try {
      localStorage.setItem('ai_navigator_flashcards_confidence_v1', JSON.stringify(nextMap));
    } catch (e) {
      console.error(e);
    }

    if (isFirstTimeMastered) {
      const updatedAwarded = [...awardedXpCardIds, currentCard.id];
      setAwardedXpCardIds(updatedAwarded);
      try {
        localStorage.setItem('ai_navigator_flashcards_xp_awarded_v1', JSON.stringify(updatedAwarded));
      } catch (e) {
        console.error(e);
      }

      if (onAwardXp) {
        onAwardXp(5, en ? `Mastered Term: ${currentCard.term}` : `Kuasai Istilah: ${currentCard.term}`);
      }
    }

    // Auto-advance to next card
    setTimeout(() => {
      handleNext();
    }, 300);
  };

  const handleResetConfidence = () => {
    setConfidenceMap({});
    setConfirmReset(false);
    try {
      localStorage.removeItem('ai_navigator_flashcards_confidence_v1');
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className={`bg-white border-[#D7DEE7] text-[#17212F] dark:bg-[#1A2230] dark:border-[#344154] dark:text-[#F1F5F9] border rounded-[18px] p-4 sm:p-5 relative overflow-hidden space-y-4 ${className}`}>
      {/* Widget Header */}
      <div className="flex items-center justify-between border-b border-[#D7DEE7] dark:border-[#344154] pb-3 gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 text-[#A94F00] dark:text-[#FFC15C] shrink-0">
            <Layers className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm font-bold text-[#17212F] dark:text-white tracking-tight break-words">
                {en ? 'AI Concept Flashcards' : 'Flashcard Konsep AI'}
              </h3>
            </div>
            <p className="text-xs text-[#475569] dark:text-[#C0CAD8] truncate">
              {en ? 'Test your grasp of key LLM terms & parameters' : 'Uji pemahaman istilah penting & parameter LLM'}
            </p>
          </div>
        </div>

        {/* Mastered Counter Tag */}
        <div className="text-right shrink-0">
          <span className="text-xs font-black text-amber-600 dark:text-amber-400 flex items-center gap-1 justify-end">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            <span>{masteredPct}% Mastered</span>
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">
            {masteredCount}/{totalCardsCount} {en ? 'Terms' : 'Istilah'}
          </span>
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5 pb-1 text-xs">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleSelectCategory(cat)}
            className={`min-h-[36px] px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all cursor-pointer border ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white dark:bg-[#ffb034] dark:text-slate-950 border-transparent shadow-xs'
                : 'bg-slate-100 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {categoryLabels[cat] || cat}
          </button>
        ))}
      </div>

      {/* Flippable Card Container */}
      <div className="relative z-10 min-h-[250px]">
        {filteredCards.length === 0 ? (
          <div className="w-full min-h-[250px] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col items-center justify-center text-center gap-2">
            <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
              {en ? 'No cards in this category.' : 'Tidak ada kartu pada kategori ini.'}
            </p>
            <button
              type="button"
              onClick={() => handleSelectCategory('Semua')}
              className="min-h-[44px] px-3 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-[#A94F00] dark:text-[#FFC15C] text-xs font-bold cursor-pointer"
            >
              {en ? 'Show All Cards' : 'Tampilkan Semua Kartu'}
            </button>
          </div>
        ) : (
          <div
            key={`${currentCard.id}-${selectedCategory}`}
            onClick={() => !isDebounced && setIsFlipped(!isFlipped)}
            className={`animate-fadeIn w-full min-h-[250px] p-5 rounded-2xl border cursor-pointer select-none transition-all duration-300 relative flex flex-col justify-between shadow-lg ${
              isFlipped
                ? 'bg-white dark:bg-slate-900 border-amber-400 text-slate-900 dark:text-white'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-amber-400 text-slate-900 dark:text-white'
            }`}
          >
            {/* Card Header Tag */}
            <div className="flex items-center justify-between text-xs gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 px-2.5 py-0.5 rounded-full text-[10px] truncate">
                  {currentCard.category}
                </span>
                <span className="text-[10px] text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-2 py-0.5 rounded-full font-bold shrink-0">
                  {currentCard.level}
                </span>
              </div>

              {/* Status Badge */}
              <div className="flex items-center gap-1.5 shrink-0">
                {currentConfidence === 'mastered' && (
                  <span className="text-[10px] font-extrabold text-emerald-400 bg-emerald-950 border border-emerald-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Check className="w-3 h-3" /> {en ? 'Got it' : 'Paham'}
                  </span>
                )}
                {currentConfidence === 'medium' && (
                  <span className="text-[10px] font-extrabold text-amber-400 bg-amber-950 border border-amber-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <HelpCircle className="w-3 h-3" /> {en ? 'Unsure' : 'Ragu'}
                  </span>
                )}
                {currentConfidence === 'need_review' && (
                  <span className="text-[10px] font-extrabold text-rose-400 bg-rose-950 border border-rose-800 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Review
                  </span>
                )}
                <span className="text-slate-600 dark:text-slate-400 text-[10px] font-mono">
                  {isFlipped ? (en ? 'Answer' : 'Jawaban') : (en ? 'Click to Open' : 'Klik Buka')}
                </span>
              </div>
            </div>

            {/* Card Main Body */}
            {!isFlipped ? (
              /* FRONT SIDE */
              <div className="my-auto py-4 space-y-2 text-center min-w-0">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#d98200] dark:text-amber-400 block">
                  {en ? `LLM Term #${safeIndex + 1}` : `Istilah LLM #${safeIndex + 1}`}
                </span>
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight break-words">
                  {currentCard.term}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto leading-relaxed italic break-words">
                  "{currentCard.teaser}"
                </p>
                <div className="pt-2 flex items-center justify-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-bold">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{en ? 'Click card to view definition & example' : 'Klik kartu untuk melihat definisi & contoh'}</span>
                </div>
              </div>
            ) : (
              /* BACK SIDE */
              <div className="my-auto py-2 space-y-3 min-w-0">
                <h5 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-amber-300 border-b border-slate-200 dark:border-slate-800 pb-1.5 flex items-center justify-between gap-2">
                  <span className="break-words min-w-0">{currentCard.term}</span>
                  <span className="text-[10px] font-mono font-normal text-slate-500 dark:text-slate-400 shrink-0">
                    {en ? 'Explanation' : 'Penjelasan'}
                  </span>
                </h5>

                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium break-words">
                  {currentCard.definition}
                </p>

                {currentCard.analogy && (
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-xs text-slate-600 dark:text-slate-300 leading-relaxed break-words">
 <strong className="text-amber-600 dark:text-amber-400">{en ? 'Analogy:' : 'Analogi:'}</strong> {currentCard.analogy}
                  </div>
                )}

                {currentCard.example && (
                  <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 font-mono leading-relaxed break-words">
 <strong className="text-amber-600 dark:text-amber-400 font-sans">{en ? 'Example:' : 'Contoh:'}</strong> {currentCard.example}
                  </div>
                )}
              </div>
            )}

            {/* Card Bottom Rating Controls (When Flipped) */}
            {isFlipped ? (
              <div 
                className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 flex-wrap"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 shrink-0">
                  {en ? 'Confidence Level:' : 'Tingkat Pemahaman:'}
                </span>
                <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
                  <button
                    disabled={isDebounced}
                    onClick={() => handleSetConfidence('need_review')}
                    className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer border ${
                      currentConfidence === 'need_review'
                        ? 'bg-rose-600 text-white border-rose-400'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-rose-600 dark:text-rose-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {en ? 'Need Review' : 'Belum Paham'}
                  </button>
                  <button
                    disabled={isDebounced}
                    onClick={() => handleSetConfidence('medium')}
                    className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer border ${
                      currentConfidence === 'medium'
                        ? 'bg-amber-600 text-white border-amber-400'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-amber-600 dark:text-amber-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {en ? 'Unsure' : 'Ragu'}
                  </button>
                  <button
                    disabled={isDebounced}
                    onClick={() => handleSetConfidence('mastered')}
                    className={`px-2.5 py-1 rounded-xl text-[10px] font-extrabold transition-all cursor-pointer border ${
                      currentConfidence === 'mastered'
                        ? 'bg-emerald-600 text-white border-emerald-400'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-emerald-600 dark:text-emerald-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {en ? 'Mastered' : 'Paham'} {!awardedXpCardIds.includes(currentCard.id) ? '(+5 XP)' : ''}
                  </button>
                </div>
              </div>
            ) : (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-600 dark:text-slate-400">
                <span>{en ? `Card ${safeIndex + 1} of ${filteredCards.length}` : `Kartu ${safeIndex + 1} dari ${filteredCards.length}`}</span>
                <span>{en ? 'Click to Flip Card' : 'Klik untuk Balik Kartu'}</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer Navigation Bar */}
      <div className="relative z-10 flex items-center justify-between pt-1">
        <div className="flex items-center gap-1">
          <button
            onClick={handlePrev}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-amber-400 transition-all cursor-pointer"
            title={en ? 'Previous Card' : 'Kartu Sebelumnya'}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleShuffle}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-amber-500 hover:text-slate-900 dark:hover:text-white hover:border-amber-400 transition-all cursor-pointer"
            title={en ? 'Shuffle Card' : 'Acak Kartu'}
          >
            <Shuffle className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-amber-400 transition-all cursor-pointer"
            title={en ? 'Next Card' : 'Kartu Selanjutnya'}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {confirmReset ? (
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
              {en ? 'Reset history?' : 'Reset riwayat?'}
            </span>
            <button
              type="button"
              onClick={handleResetConfidence}
              className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold cursor-pointer"
            >
              {en ? 'Yes, Reset' : 'Ya, Reset'}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-[11px] font-bold cursor-pointer"
            >
              {en ? 'Cancel' : 'Batal'}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="text-[10px] font-bold text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" />
            <span>{en ? 'Reset Status' : 'Reset Status'}</span>
          </button>
        )}
      </div>
    </div>
  );
});
