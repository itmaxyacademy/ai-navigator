import React, { useEffect, useRef, useState, Suspense } from 'react';
import { Award, Menu, X, Compass, Trophy, LogOut, FileText, Moon, Sun, Languages, BookOpenCheck, ChevronDown, NotebookPen, BookOpen } from 'lucide-react';
import { UserProgress } from '../types';
import { getUserLevelInfo } from '../lib/gamification';
import { Tooltip } from './Tooltip';
import { Language, translate } from '../i18n/translations';

const DailyChallengeWidget = React.lazy(() => import('./DailyChallengeWidget').then(m => ({ default: m.DailyChallengeWidget })));
const ConceptFlashcardsWidget = React.lazy(() => import('./ConceptFlashcardsWidget').then(m => ({ default: m.ConceptFlashcardsWidget })));
const LearningTipsWidget = React.lazy(() => import('./LearningTipsWidget').then(m => ({ default: m.LearningTipsWidget })));

interface HeaderProps {
  progress: UserProgress;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  language: Language;
  onToggleLanguage: () => void;
  onSelectTab: (tab: 'path') => void;
  activeTab: string;
  onLogout: () => void;
  onOpenCertificate: () => void;
  onOpenStreakModal: () => void;
  onOpenAchievements?: () => void;
  onAwardXp?: (amount: number, label: string) => void;
  onOpenUpgradeModal?: () => void;
  onOpenInvoice?: () => void;
  onOpenUserProfile?: () => void;
  onOpenNotes?: () => void;
  onOpenGlossary?: () => void;
  allModulesCompleted: boolean;
}

const HeaderComponent: React.FC<HeaderProps> = ({
  progress,
  theme,
  onToggleTheme,
  language,
  onToggleLanguage,
  onSelectTab,
  activeTab,
  onLogout,
  onOpenCertificate,
  onOpenStreakModal,
  onOpenAchievements,
  onAwardXp,
  onOpenUpgradeModal,
  onOpenInvoice,
  onOpenUserProfile,
  onOpenNotes,
  onOpenGlossary,
  allModulesCompleted,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const levelInfo = getUserLevelInfo(progress.xp);
  const userTier = progress.userTier || 'free';
 const t = (key: Parameters<typeof translate>[1]) => translate(language, key);

 useEffect(() => {
   if (!practiceOpen) return;
   const closeWhenOutside = (event: PointerEvent) => {
     if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setPracticeOpen(false);
   };
   const closeOnEscape = (event: KeyboardEvent) => {
     if (event.key === 'Escape') setPracticeOpen(false);
   };
   document.addEventListener('pointerdown', closeWhenOutside);
   window.addEventListener('keydown', closeOnEscape);
   return () => {
     document.removeEventListener('pointerdown', closeWhenOutside);
     window.removeEventListener('keydown', closeOnEscape);
   };
 }, [practiceOpen]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* 1. BRAND LOGO */}
          <button
            type="button"
            onClick={() => onSelectTab('path')}
            className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0 rounded-lg focus-visible:outline-2"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo-m.png`}
              alt="AI Navigator"
              className="h-7 w-7 object-contain shrink-0"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-[15px] text-[#17212F] dark:text-white tracking-tight whitespace-nowrap">
                AI Navigator
              </span>
              <span className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">
                Maxy Academy
              </span>
            </div>
          </button>

          {/* 2. CENTER NAVIGATION (Minimal calm text tabs) */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('path')}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'path'
                  ? 'bg-[#F8FAFC] dark:bg-[#222D3D] text-[#A94F00] dark:text-[#FFC15C] font-bold border border-[#D7DEE7] dark:border-[#344154]'
                  : 'text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:bg-[#F5F6F7] dark:hover:bg-[#222D3D]/60 font-medium'
              }`}
            >
              {t('nav.learningPath')}
            </button>

            {onOpenAchievements && (
              <button
                type="button"
                onClick={onOpenAchievements}
                className="min-h-[38px] px-3 py-1.5 rounded-lg text-[13px] font-medium text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:bg-[#F5F6F7] dark:hover:bg-[#222D3D]/60 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('nav.achievements')}
              </button>
            )}

            {onOpenNotes && (
              <button
                type="button"
                onClick={onOpenNotes}
                className="min-h-[38px] px-3 py-1.5 rounded-lg text-[13px] font-medium text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:bg-[#F5F6F7] dark:hover:bg-[#222D3D]/60 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('nav.myNotes')}
              </button>
            )}

            {onOpenGlossary && (
              <button
                type="button"
                onClick={onOpenGlossary}
                className="min-h-[38px] px-3 py-1.5 rounded-lg text-[13px] font-medium text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:bg-[#F5F6F7] dark:hover:bg-[#222D3D]/60 transition-colors cursor-pointer whitespace-nowrap"
              >
                Glosarium
              </button>
            )}

            <button
              type="button"
              onClick={() => setPracticeOpen((open) => !open)}
              aria-expanded={practiceOpen}
              aria-controls="practice-menu"
              className={`min-h-[38px] flex items-center gap-1 px-3 py-1.5 rounded-lg text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                practiceOpen
                  ? 'bg-[#F8FAFC] dark:bg-[#222D3D] text-[#A94F00] dark:text-[#FFC15C] font-bold border border-[#D7DEE7] dark:border-[#344154]'
                  : 'text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white hover:bg-[#F5F6F7] dark:hover:bg-[#222D3D]/60 font-medium'
              }`}
            >
              <span>{t('nav.selfStudy')}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${practiceOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </nav>

          {/* 3. RIGHT UTILITIES (Restrained, functional controls) */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Progress summary button */}
            <Tooltip
              content={
                <div className="space-y-1 text-left min-w-[180px]">
                  <div className="font-bold text-[#A94F00] dark:text-[#FFC15C] text-xs">
                    {t('nav.streakStatus')}
                  </div>
                  <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8]">
                    Lvl {levelInfo.level} ({levelInfo.title}) · {progress.xp} XP · {progress.streakDays} {t('nav.daysLabel')}
                  </p>
                </div>
              }
            >
              <button
                type="button"
                onClick={onOpenStreakModal}
                className="min-h-[38px] flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] hover:border-[#A94F00]/40 text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span className="text-[#475569] dark:text-[#C0CAD8]">{progress.streakDays}{t('nav.daysShort')}</span>
                <span aria-hidden="true" className="text-[#D7DEE7] dark:text-[#344154]">·</span>
                <span className="text-[#A94F00] dark:text-[#FFC15C] font-bold">{progress.xp} XP</span>
              </button>
            </Tooltip>

            {/* Tier Status / Upgrade */}
            <button
              type="button"
              onClick={onOpenUpgradeModal}
              className="min-h-[38px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
            >
              {userTier === 'free' ? (
                <span>{t('nav.freeUpgrade')}</span>
              ) : userTier === 'tier1' ? (
                <span>{t('nav.tier1')}</span>
              ) : (
                <span>{t('nav.tier2')}</span>
              )}
            </button>

            {/* Certificate */}
            <button
              type="button"
              onClick={onOpenCertificate}
              className={`min-h-[38px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                allModulesCompleted
                  ? 'bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold'
                  : 'border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-[#17212F] dark:text-[#F1F5F9]'
              }`}
              title={t('nav.certTitle')}
            >
              <Award className="w-3.5 h-3.5 text-[#13734D] dark:text-[#64D6A1] shrink-0" />
              <span>{t('nav.certificate')}</span>
            </button>

            <div className="h-5 w-px bg-[#D7DEE7] dark:bg-[#344154] mx-0.5" aria-hidden="true" />

            {/* Theme toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t('theme.light') : t('theme.dark')}
              title={theme === 'dark' ? t('theme.light') : t('theme.dark')}
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-[#475569] dark:text-[#C0CAD8] transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#FFC15C]" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Language toggle */}
            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={`${t('language.label')}: ${language === 'id' ? t('language.indonesian') : t('language.english')}`}
              className="min-h-[38px] px-2.5 flex items-center justify-center rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-xs font-semibold text-[#475569] dark:text-[#C0CAD8] transition-colors cursor-pointer"
            >
              {language.toUpperCase()}
            </button>

            {/* Profile */}
            {progress.userName && (
              <button
                type="button"
                onClick={onOpenUserProfile}
                title={t('nav.profile')}
                className="min-h-[38px] flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] transition-colors cursor-pointer"
              >
                <span className="w-6 h-6 rounded-md bg-[#FFB034] text-[#17212F] flex items-center justify-center text-[11px] font-bold shrink-0 uppercase">
                  {progress.userName.charAt(0)}
                </span>
                <span className="truncate max-w-[90px]">{progress.userName}</span>
              </button>
            )}

            {onOpenInvoice && userTier !== 'free' && (
              <button
                type="button"
                onClick={onOpenInvoice}
                aria-label={t('nav.invoice')}
                title={t('nav.invoice')}
                className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-[#475569] dark:text-[#C0CAD8] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={onLogout}
              aria-label={t('nav.logout')}
              title={t('nav.logout')}
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:text-[#B42335] dark:hover:text-[#FDA4AF] text-[#475569] dark:text-[#C0CAD8] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPracticeOpen((open) => !open)}
              aria-label={t('nav.selfStudy')}
              aria-expanded={practiceOpen}
              aria-controls="practice-menu"
              className={`md:hidden px-3 min-h-[44px] flex items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                practiceOpen
                  ? 'bg-[#F8FAFC] dark:bg-[#222D3D] text-[#A94F00] dark:text-[#FFC15C] border-[#D7DEE7] dark:border-[#344154]'
                  : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9]'
              }`}
            >
              <BookOpenCheck className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" aria-hidden="true" />
              <span>{t('nav.selfStudyShort')}</span>
            </button>
            <button
              type="button"
              onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setPracticeOpen(false); }}
              aria-label={t('nav.menu')}
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-[#17212F] dark:text-[#F1F5F9] cursor-pointer transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b px-4 py-4 space-y-3 bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9]">
          {progress.userName && (
            <button
              type="button"
              onClick={() => {
                if (onOpenUserProfile) onOpenUserProfile();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-3 p-3 min-h-[44px] rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] text-left cursor-pointer"
            >
              <span className="w-9 h-9 rounded-lg bg-[#FFB034] text-[#17212F] flex items-center justify-center text-xs font-bold shrink-0 uppercase">
                {progress.userName.charAt(0)}
              </span>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-xs font-bold truncate">{progress.userName}</span>
                {progress.userEmail && (
                  <span className="text-[11px] text-[#475569] dark:text-[#C0CAD8] truncate">{progress.userEmail}</span>
                )}
              </div>
              <span className="text-xs font-semibold text-[#A94F00] dark:text-[#FFC15C]">{t('nav.profileShort')}</span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onSelectTab('path');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-2 bg-[#FFB034] text-[#17212F] cursor-pointer"
            >
              <Compass className="w-4 h-4 shrink-0" />
              <span>{t('nav.learningPath')}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onOpenCertificate();
                setMobileMenuOpen(false);
              }}
              className="p-2.5 min-h-[44px] rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] cursor-pointer"
            >
              <Award className="w-4 h-4 text-[#13734D] dark:text-[#64D6A1] shrink-0" />
              <span>{t('nav.certificate')}</span>
            </button>

            {onOpenAchievements && (
              <button
                type="button"
                onClick={() => {
                  onOpenAchievements();
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 min-h-[44px] rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>{t('nav.achievements')}</span>
              </button>
            )}

            {onOpenNotes && (
              <button
                type="button"
                onClick={() => {
                  onOpenNotes();
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 min-h-[44px] rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] cursor-pointer"
              >
                <NotebookPen className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>{t('nav.myNotes')}</span>
              </button>
            )}

            {onOpenGlossary && (
              <button
                type="button"
                onClick={() => {
                  onOpenGlossary();
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 min-h-[44px] rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>Glosarium AI</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              if (onOpenStreakModal) onOpenStreakModal();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-between p-3 min-h-[44px] rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] cursor-pointer text-xs font-semibold"
          >
            <span>{progress.streakDays} {t('nav.streakDaysSuffix')}</span>
            <span className="text-[#A94F00] dark:text-[#FFC15C] font-bold">Lvl {levelInfo.level} · {progress.xp} XP</span>
          </button>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2.5 min-h-[44px] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-[#FFC15C]" /> : <Moon className="w-4 h-4" />}
              <span>{theme === 'dark' ? t('theme.lightShort') : t('theme.darkShort')}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLanguage}
              className="p-2.5 min-h-[44px] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] cursor-pointer"
            >
              <Languages className="w-4 h-4" />
              <span>{language.toUpperCase()}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onLogout();
                setMobileMenuOpen(false);
              }}
              className="p-2.5 min-h-[44px] rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] text-[#B42335] dark:text-[#FDA4AF] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>{t('nav.logout')}</span>
            </button>
          </div>

          {onOpenUpgradeModal && (
            <button
              type="button"
              onClick={() => {
                onOpenUpgradeModal();
                setMobileMenuOpen(false);
              }}
              className="w-full p-3 min-h-[44px] rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              {userTier === 'free' ? t('nav.freeUpgradeMobile') : userTier === 'tier1' ? t('nav.tier1Mobile') : t('nav.tier2Mobile')}
            </button>
          )}
        </div>
      )}

      {practiceOpen && (
        <div
          id="practice-menu"
          className="absolute inset-x-3 top-full z-50 mt-2 mx-auto max-w-7xl overflow-hidden rounded-[18px] border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] shadow-md"
        >
          <div className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-[#17212F] dark:text-white">{t('nav.selfStudy')}</h2>
                <p className="mt-0.5 text-xs text-[#475569] dark:text-[#C0CAD8]">{t('nav.selfStudyDescription')}</p>
              </div>
              <div className="flex items-center gap-2">
                {onOpenGlossary && (
                  <button
                    type="button"
                    onClick={() => {
                      setPracticeOpen(false);
                      onOpenGlossary();
                    }}
                    className="min-h-[44px] px-3.5 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] hover:border-[#A94F00] dark:hover:border-[#FFB034] text-xs font-bold text-[#17212F] dark:text-white inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" aria-hidden="true" />
                    <span>Glosarium (20 Modul)</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPracticeOpen(false)}
                  aria-label={t('nav.closeSelfStudy')}
                  className="min-h-[44px] min-w-[44px] rounded-lg border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] flex items-center justify-center"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 xl:grid-cols-3">
              <Suspense fallback={<div className="h-40 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D]" />}>
                <DailyChallengeWidget onAwardXp={onAwardXp} />
              </Suspense>
              <Suspense fallback={<div className="h-40 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D]" />}>
                <ConceptFlashcardsWidget onAwardXp={onAwardXp} />
              </Suspense>
              <Suspense fallback={<div className="h-40 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D]" />}>
                <LearningTipsWidget onAwardXp={onAwardXp} className="xl:col-span-1" />
              </Suspense>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export const Header = React.memo(HeaderComponent);
