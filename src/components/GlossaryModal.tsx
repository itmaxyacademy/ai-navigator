import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, RotateCcw, Search, X, ArrowUpRight } from 'lucide-react';
import { CourseModule } from '../types';
import { useEscapeKey } from '../hooks/useEscapeKey';
import {
  GLOSSARY_CATEGORIES,
  GLOSSARY_TERMS,
  GlossaryCategory,
} from '../data/glossaryData';
import {
  GLOSSARY_CATEGORIES_EN,
  localizeGlossaryTerm,
  useContentLocale,
  useLocalizedModules,
} from '../i18n/contentRegistry';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  modules: CourseModule[];
  initialModuleId?: number | null;
  onSelectModule?: (moduleId: number) => void;
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({
  isOpen,
  onClose,
  modules,
  initialModuleId = null,
  onSelectModule,
}) => {
  const { language, enBundle } = useContentLocale();
  const en = language === 'en';
  const localizedModules = useLocalizedModules(modules);
  const [selectedModuleId, setSelectedModuleId] = useState<number | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<GlossaryCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEscapeKey(isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedModuleId(initialModuleId ?? 'all');
    setSelectedCategory('all');
    setSearchQuery('');
  }, [isOpen, initialModuleId]);

  const moduleTitleMap = useMemo(() => {
    const map = new Map<number, string>();
    localizedModules.forEach((mod) => map.set(mod.id, mod.title));
    return map;
  }, [localizedModules]);

  const localizedTerms = useMemo(
    () => GLOSSARY_TERMS.map((item) => localizeGlossaryTerm(item, language, enBundle)),
    [language, enBundle]
  );

  const filteredTerms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedTerms.filter((item) => {
      if (selectedModuleId !== 'all' && !item.modules.includes(selectedModuleId)) {
        return false;
      }
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        (item.aka?.toLowerCase().includes(q) ?? false) ||
        item.definition.toLowerCase().includes(q) ||
        (item.example?.toLowerCase().includes(q) ?? false)
      );
    }).sort((a, b) => a.term.localeCompare(b.term, en ? 'en' : 'id'));
  }, [localizedTerms, selectedModuleId, selectedCategory, searchQuery, en]);

  if (!isOpen) return null;

  const activeModuleTitle =
    selectedModuleId !== 'all' ? moduleTitleMap.get(selectedModuleId) : undefined;

  const resetFilters = () => {
    setSelectedModuleId('all');
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17212F]/70 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90dvh] flex flex-col overflow-hidden rounded-2xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#D7DEE7] dark:border-[#344154] px-4 py-4 sm:px-6 bg-[#F8FAFC] dark:bg-[#222D3D]">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FFF3E6] dark:bg-[#A94F00]/25 border border-[#F5D0A9] dark:border-[#FFB034]/35 flex items-center justify-center shrink-0 mt-0.5">
              <BookOpen className="w-5 h-5 text-[#A94F00] dark:text-[#FFC15C]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="glossary-modal-title"
                className="text-base sm:text-lg font-bold text-[#17212F] dark:text-white leading-snug"
              >
                {en ? 'AI Terms Glossary' : 'Glosarium Istilah AI'}
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8] mt-0.5">
                {selectedModuleId === 'all'
                  ? (en
                      ? `Showing ${filteredTerms.length} of ${GLOSSARY_TERMS.length} terms across ${localizedModules.length} modules.`
                      : `Menampilkan ${filteredTerms.length} dari ${GLOSSARY_TERMS.length} istilah lintas ${localizedModules.length} modul.`)
                  : (en
                      ? `Showing ${filteredTerms.length} terms for Module ${selectedModuleId}${activeModuleTitle ? `: ${activeModuleTitle}` : ''}.`
                      : `Menampilkan ${filteredTerms.length} istilah untuk Modul ${selectedModuleId}${activeModuleTitle ? `: ${activeModuleTitle}` : ''}.`)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={en ? 'Close glossary' : 'Tutup glosarium'}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:border-[#A94F00] dark:hover:border-[#FFB034] focus-visible:outline-2 focus-visible:outline-[#A94F00] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Filter Controls */}
        <div className="border-b border-[#D7DEE7] dark:border-[#344154] px-4 py-3.5 sm:px-6 space-y-3 bg-white dark:bg-[#1A2230]">
          <div className="flex flex-col sm:flex-row gap-2.5">
            {/* Search input */}
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 text-[#64748B] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={en ? 'Search terms, acronyms, or definitions...' : 'Cari istilah, akronim, atau penjelasan...'}
                aria-label={en ? 'Search glossary terms' : 'Cari istilah glosarium'}
                className="w-full min-h-[44px] pl-10 pr-10 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] text-sm text-[#17212F] dark:text-[#F1F5F9] placeholder-[#64748B] dark:placeholder-[#94A3B8] focus:outline-none focus:border-[#A94F00] dark:focus:border-[#FFB034] focus-visible:outline-2 focus-visible:outline-[#A94F00]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={en ? 'Clear search' : 'Hapus pencarian'}
                  className="absolute right-0 top-1/2 -translate-y-1/2 min-h-[44px] min-w-[44px] flex items-center justify-center text-[#64748B] hover:text-[#17212F] dark:text-[#94A3B8] dark:hover:text-white focus-visible:outline-2 focus-visible:outline-[#A94F00] rounded-xl cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Scope Toggle + Module Selector */}
            <div className="flex flex-wrap items-center gap-2">
              {initialModuleId && (
                <button
                  type="button"
                  aria-pressed={selectedModuleId === initialModuleId}
                  onClick={() => setSelectedModuleId(initialModuleId)}
                  className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#A94F00] ${
                    selectedModuleId === initialModuleId
                      ? 'bg-[#FFF3E6] dark:bg-[#FFB034]/20 border-[#A94F00] dark:border-[#FFB034] text-[#8A3F00] dark:text-[#FFD285]'
                      : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                  }`}
                >
                  {en ? `Module ${initialModuleId}` : `Modul ${initialModuleId}`}
                </button>
              )}

              <button
                type="button"
                aria-pressed={selectedModuleId === 'all'}
                onClick={() => setSelectedModuleId('all')}
                className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-bold whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#A94F00] ${
                  selectedModuleId === 'all'
                    ? 'bg-[#FFF3E6] dark:bg-[#FFB034]/20 border-[#A94F00] dark:border-[#FFB034] text-[#8A3F00] dark:text-[#FFD285]'
                    : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                }`}
              >
                {en ? 'All Modules' : 'Semua Modul'}
              </button>

              <select
                aria-label={en ? 'Filter by module' : 'Filter berdasarkan modul'}
                value={selectedModuleId === 'all' ? 'all' : String(selectedModuleId)}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedModuleId(val === 'all' ? 'all' : Number(val));
                }}
                className="min-h-[44px] max-w-[230px] rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] px-3 text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] focus:outline-none focus:border-[#A94F00] dark:focus:border-[#FFB034] focus-visible:outline-2 focus-visible:outline-[#A94F00] cursor-pointer"
              >
                <option value="all">{en ? `All Modules (1-${localizedModules.length})` : `Semua Modul (1-${localizedModules.length})`}</option>
                {localizedModules.map((mod) => (
                  <option key={mod.id} value={mod.id}>
                    {en ? `Module ${mod.id}: ${mod.title}` : `Modul ${mod.id}: ${mod.title}`}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`min-h-[44px] px-3 rounded-lg border text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#A94F00] ${
                selectedCategory === 'all'
                  ? 'bg-[#17212F] dark:bg-[#F1F5F9] border-[#17212F] dark:border-[#F1F5F9] text-white dark:text-[#17212F]'
                  : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
              }`}
            >
              {en ? 'All Categories' : 'Semua Kategori'}
            </button>
            {GLOSSARY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] px-3 rounded-lg border text-xs font-semibold cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#A94F00] ${
                    active
                      ? 'bg-[#17212F] dark:bg-[#F1F5F9] border-[#17212F] dark:border-[#F1F5F9] text-white dark:text-[#17212F]'
                      : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white'
                  }`}
                >
                  {en ? GLOSSARY_CATEGORIES_EN[category] : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Terms List */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 space-y-3 bg-[#F8FAFC] dark:bg-[#131A26]">
          {selectedModuleId !== 'all' && onSelectModule && selectedModuleId !== initialModuleId && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] px-4 py-2.5">
              <span className="text-xs font-semibold text-[#475569] dark:text-[#C0CAD8]">
                {en ? `Viewing terms specific to Module ${selectedModuleId}` : `Sedang melihat istilah khusus Modul ${selectedModuleId}`}
                {activeModuleTitle ? ` (${activeModuleTitle})` : ''}.
              </span>
              <button
                type="button"
                onClick={() => {
                  onSelectModule(selectedModuleId);
                  onClose();
                }}
                className="min-h-[44px] px-3.5 rounded-lg border border-[#A94F00] dark:border-[#FFB034] bg-[#FFF3E6] dark:bg-[#FFB034]/15 text-xs font-bold text-[#8A3F00] dark:text-[#FFD285] inline-flex items-center gap-1.5 cursor-pointer hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#A94F00]"
              >
                <span>{en ? `Open Module ${selectedModuleId}` : `Buka Modul ${selectedModuleId}`}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          {filteredTerms.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] px-6 py-10 text-center">
              <p className="text-sm font-bold text-[#17212F] dark:text-white">
                {en ? 'No terms found for the current filters' : 'Istilah tidak ditemukan pada filter saat ini'}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#475569] dark:text-[#C0CAD8]">
                {en
                  ? 'Try adjusting your search keywords or resetting the module and category filters.'
                  : 'Coba ubah kata kunci atau reset filter modul dan kategori untuk melihat seluruh istilah.'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 min-h-[44px] px-4 rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] text-xs font-bold text-[#17212F] dark:text-white hover:border-[#A94F00] dark:hover:border-[#FFB034] inline-flex items-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#A94F00]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{en ? 'Reset Filters' : 'Reset Filter'}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredTerms.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#17212F] dark:text-white leading-snug">
                        {item.term}
                      </h3>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] shrink-0">
                        {item.categoryLabel}
                      </span>
                    </div>

                    {item.aka && (
                      <p className="mt-0.5 text-xs font-semibold text-[#8A3F00] dark:text-[#FFC15C]">
                        {item.aka}
                      </p>
                    )}

                    <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[#475569] dark:text-[#C0CAD8]">
                      {item.definition}
                    </p>

                    {item.example && (
                      <p className="mt-2 rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#E2E8F0] dark:border-[#344154] px-3 py-2 text-xs leading-relaxed text-[#334155] dark:text-[#D5DEE9]">
                        <span className="font-bold text-[#17212F] dark:text-white">{en ? 'Example: ' : 'Contoh: '}</span>
                        {item.example}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#2C3748]">
                    {item.modules.map((modId) => {
                      const isCurrent = selectedModuleId === modId;
                      return (
                        <button
                          key={modId}
                          type="button"
                          onClick={() => setSelectedModuleId(modId)}
                          title={moduleTitleMap.get(modId) ?? (en ? `Module ${modId}` : `Modul ${modId}`)}
                          className={`min-h-[44px] px-3 rounded-lg text-xs font-bold border cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#A94F00] ${
                            isCurrent
                              ? 'bg-[#FFF3E6] dark:bg-[#FFB034]/20 border-[#A94F00] dark:border-[#FFB034] text-[#8A3F00] dark:text-[#FFD285]'
                              : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] hover:border-[#A94F00] dark:hover:border-[#FFB034]'
                          }`}
                        >
                          {en ? `Module ${modId}` : `Modul ${modId}`}
                        </button>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
