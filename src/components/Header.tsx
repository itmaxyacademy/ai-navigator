import React, { useEffect, useRef, useState, Suspense } from 'react';
import { Sparkles, Award, Flame, Menu, X, Compass, Trophy, StickyNote, Lock, Crown, ShieldCheck, LogOut, Save, Download, Upload, FileText, Moon, Sun, Languages, BookOpenCheck, ChevronDown } from 'lucide-react';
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
  onUpdateGoal: (newGoalMinutes: number) => void;
  onAddMinutes?: (extraMins: number) => void;
  onSelectTab: (tab: 'path') => void;
  activeTab: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onLogout: () => void;
  onOpenCertificate: () => void;
  onOpenStreakModal: () => void;
  onOpenAchievements?: () => void;
  onAwardXp?: (amount: number, label: string) => void;
  onOpenNotes?: () => void;
  onOpenUpgradeModal?: () => void;
  onOpenCapstoneModal?: () => void;
  onOpenInvoice?: () => void;
  onOpenUserProfile?: () => void;
  allModulesCompleted: boolean;
  onManualSave: () => void;
  onExportJSON: () => void;
  onImportJSON: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const HeaderComponent: React.FC<HeaderProps> = ({
  progress,
  theme,
  onToggleTheme,
 language,
 onToggleLanguage,
  onUpdateGoal,
  onAddMinutes,
  onSelectTab,
  activeTab,
  onLogout,
  onOpenCertificate,
  onOpenStreakModal,
  onOpenAchievements,
  onAwardXp,
  onOpenNotes,
  onOpenUpgradeModal,
  onOpenInvoice,
  onOpenUserProfile,
  allModulesCompleted,
  onManualSave,
  onExportJSON,
  onImportJSON,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [practiceOpen, setPracticeOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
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
    <header ref={headerRef} className="sticky top-0 z-40 backdrop-blur-md border-b bg-white/95 dark:bg-[#070b14]/95 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100 shadow-xs transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          
          {/* 1. BRAND LOGO */}
          <div
            onClick={() => onSelectTab('path')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <img
              src="/logo-m.png"
              alt="AI Navigator"
              className="h-8 w-8 object-contain shrink-0 group-hover:scale-105 transition-transform"
            />
            <div className="flex flex-col">
              <div className="flex items-center whitespace-nowrap">
                <span className="font-black text-base text-slate-900 dark:text-white tracking-tight">
                  AI Navigator
                </span>
              </div>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                Maxy Academy
              </span>
            </div>
          </div>

          {/* 2. CENTER NAVIGATION (Segmented Pill Bar) */}
          <nav className="hidden md:flex items-center gap-1 p-1 rounded-2xl border bg-slate-100/90 dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 shrink-0">
            <button
              onClick={() => onSelectTab('path')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'path'
                  ? 'bg-slate-900 text-white dark:bg-[#ffb034] dark:text-slate-950 font-bold shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
 <span>{t('nav.learningPath')}</span>
            </button>

            {onOpenNotes && (
              <button
                onClick={onOpenNotes}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer whitespace-nowrap"
              >
                <StickyNote className="w-3.5 h-3.5 text-amber-500" />
 <span>{t('nav.notes')}</span>
              </button>
            )}

            {onOpenAchievements && (
              <button
                onClick={onOpenAchievements}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800 transition-all cursor-pointer whitespace-nowrap"
              >
                <Award className="w-3.5 h-3.5 text-purple-600" />
 <span>{t('nav.achievements')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setPracticeOpen((open) => !open)}
              aria-expanded={practiceOpen}
              aria-controls="practice-menu"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${practiceOpen ? 'bg-amber-100 text-amber-950 dark:bg-amber-400/20 dark:text-amber-200' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'}`}
            >
              <BookOpenCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>{t('nav.selfStudy')}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${practiceOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </nav>

          {/* 3. RIGHT SECTION (Grouped User Stats & Utilities) */}
          <div className="hidden lg:flex items-center gap-2 sm:gap-2.5 shrink-0 pr-1">
            {/* Streak & Level Stats Pill */}
            <Tooltip
              content={
                <div className="space-y-1 text-left min-w-[180px]">
                  <div className="font-bold text-amber-500 dark:text-amber-400 text-xs flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5 text-amber-500" /> Status Belajar
                  </div>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300">
                    Lvl {levelInfo.level} ({levelInfo.title}) • {progress.xp} XP • {progress.streakDays} Hari Streak
                  </p>
                  <p className="text-[10px] text-slate-400">Klik untuk melihat detail pencapaian &amp; level.</p>
                </div>
              }
            >
              <div
                onClick={onOpenStreakModal}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors cursor-pointer shadow-xs"
              >
                {/* Streak */}
                <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 font-semibold whitespace-nowrap">
                  <Flame className="w-3.5 h-3.5 text-amber-500 stroke-[1.75]" />
                  <span>{progress.streakDays} Hari Streak</span>
                </div>

                <div className="h-3.5 w-px bg-slate-200 dark:bg-slate-800" />

                {/* Level & XP */}
                <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 font-semibold whitespace-nowrap">
                  <Award className="w-3.5 h-3.5 text-amber-500 stroke-[1.75]" />
                  <span>{progress.xp} XP</span>
                </div>
              </div>
            </Tooltip>

            {/* Tier Access Badge (Elegant Luxury Style) */}
            <Tooltip
              content={
                <div className="space-y-1.5 text-left min-w-[200px]">
                  <div className="font-bold text-amber-400 text-xs flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5 text-amber-500" /> Status Akses Paket
                  </div>
                  {progress.userName && (
                    <p className="text-[11px] text-slate-900 font-semibold">{progress.userName}</p>
                  )}
                  {progress.userEmail && (
                    <p className="text-[10px] text-slate-500">{progress.userEmail}</p>
                  )}
                  <div className="border-t border-slate-200 dark:border-slate-800 pt-1 mt-1">
                    <p className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">
                      Paket: {(!progress.packageName || progress.packageName.trim().startsWith('{')) ? (userTier === 'free' ? 'Free Plan' : userTier === 'tier1' ? 'Tier 1 Plan' : 'Tier 2 VIP') : progress.packageName}
                    </p>
                    {progress.subscriptionExpiredAt ? (
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-0.5 font-bold">
                        Aktif s/d {new Date(progress.subscriptionExpiredAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    ) : userTier !== 'free' ? (
                      <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-0.5 font-bold">Akses Aktif</p>
                    ) : (
                      <p className="text-[10px] text-amber-600 dark:text-amber-400 mt-0.5 font-bold">Free Trial (Modul 1-3)</p>
                    )}
                  </div>
                </div>
              }
            >
              {userTier === 'free' ? (
                <button
                  onClick={onOpenUpgradeModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-amber-50 dark:hover:bg-amber-950/30 text-slate-700 dark:text-slate-200 hover:text-amber-900 dark:hover:text-amber-300 border border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700/60 font-bold text-xs transition-all cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <Lock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>Free Trial • Upgrade</span>
                </button>
              ) : userTier === 'tier1' ? (
                <button
                  onClick={onOpenUpgradeModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-bold text-xs transition-all cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>Tier 1 Basic</span>
                </button>
              ) : (
                <button
                  onClick={onOpenUpgradeModal}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900/60 text-amber-900 dark:text-amber-300 border border-amber-300 dark:border-amber-700 font-bold text-xs transition-all cursor-pointer shadow-xs whitespace-nowrap"
                >
                  <Crown className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 fill-amber-500/20 shrink-0" />
                  <span>Tier 2 VIP</span>
                </button>
              )}
            </Tooltip>

            {/* Certificate Button (Always Accessible -> Scrolls to Certificate Section) */}
            <button
              onClick={onOpenCertificate}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 font-bold text-xs shadow-xs transition-all cursor-pointer whitespace-nowrap"
              title="Lihat Bagian Sertifikasi & Kelulusan"
            >
              <Award className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
 <span>{t('nav.certificate')}</span>
            </button>

            {/* User Profile Pill */}
            {progress.userName && (
              <Tooltip
                content={
                  <div className="space-y-1 text-left min-w-[180px]">
                    <div className="font-bold text-slate-900 dark:text-white text-xs">{progress.userName}</div>
                    {progress.userEmail && (
                      <p className="text-[10px] text-slate-600 dark:text-slate-400">{progress.userEmail}</p>
                    )}
                    {progress.userPhone && (
                      <p className="text-[10px] text-slate-400">Telp: {progress.userPhone}</p>
                    )}
                    {progress.userInstitution && (
                      <p className="text-[10px] text-slate-400">Instansi: {progress.userInstitution}</p>
                    )}
                    <p className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold pt-1 border-t border-slate-200 dark:border-slate-800">
                      Klik untuk Edit Profil
                    </p>
                  </div>
                }
              >
                <button
                  onClick={onOpenUserProfile}
                  className="hidden lg:flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 transition-all shadow-xs cursor-pointer hover:border-slate-300"
                >
                  <div className="w-6 h-6 rounded-full bg-[#ffb034] text-slate-950 flex items-center justify-center text-[10px] font-black shrink-0 uppercase shadow-xs">
                    {progress.userName.charAt(0)}
                  </div>
                  <span className="truncate max-w-[100px]">{progress.userName}</span>
                </button>
              </Tooltip>
            )}

            {/* Dark Theme Toggle Button (Beside Profile) */}
 <Tooltip content={<div className="font-bold text-xs">{theme === 'dark' ? t('theme.light') : t('theme.dark')}</div>}>
              <button
                onClick={onToggleTheme}
 aria-label={theme === 'dark' ? t('theme.light') : t('theme.dark')}
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-all shadow-xs cursor-pointer text-xs font-bold"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400 shrink-0" />
 <span className="text-[11px] font-bold">{t('theme.light')}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-slate-700 shrink-0" />
 <span className="text-[11px] font-bold">{t('theme.dark')}</span>
                  </>
                )}
              </button>
            </Tooltip>

 <Tooltip content={<div className="font-bold text-xs">{t('language.label')}</div>}>
 <button
 onClick={onToggleLanguage}
 aria-label={`${t('language.label')}: ${language === 'id' ? t('language.indonesian') : t('language.english')}`}
 className="hidden lg:flex min-h-[44px] items-center gap-1.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800"
 >
 <Languages className="w-4 h-4" aria-hidden="true" />
 {language.toUpperCase()}
 </button>
 </Tooltip>

            {/* Hidden file input for Import JSON */}
            <input
              type="file"
              accept=".json"
              ref={fileInputRef}
              onChange={onImportJSON}
              className="hidden"
            />

 {/* ACTION BUTTONS GROUP (Invoice, Logout) */}
            <div className="flex items-center gap-0.5 p-1 rounded-xl border bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800">
              {/* Invoice Receipt Button */}
              {onOpenInvoice && userTier !== 'free' && (
                <Tooltip content={<div className="font-bold text-xs text-slate-800">Invoice Pembayaran</div>}>
                  <button
                    onClick={onOpenInvoice}
                    aria-label="Invoice"
                    className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-white transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                  </button>
                </Tooltip>
              )}

              {/* Icon Button: Logout */}
              <Tooltip
                content={
                  <div className="space-y-0.5 text-center">
                    <div className="font-bold text-xs text-rose-500">Keluar</div>
                    <p className="text-[10px] text-slate-500">Logout dari AI Navigator</p>
                  </div>
                }
              >
                <button
                  onClick={onLogout}
                  aria-label="Logout"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-white transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </Tooltip>
            </div>

          </div>

          {/* MOBILE MENU BUTTON (Min 44x44px touch target) */}
          <button
            type="button"
            onClick={() => setPracticeOpen((open) => !open)}
            aria-label={t('nav.selfStudy')}
            aria-expanded={practiceOpen}
            aria-controls="practice-menu"
            className={`md:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center gap-1 rounded-xl border shrink-0 cursor-pointer transition-colors text-xs font-bold ${practiceOpen ? 'bg-amber-100 text-amber-950 border-amber-300 dark:bg-amber-400/20 dark:text-amber-200 dark:border-amber-700' : theme === 'light' ? 'bg-white border-slate-200 text-slate-700' : 'bg-slate-900 border-slate-800 text-slate-200'}`}
          >
            <BookOpenCheck className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <span>{t('nav.selfStudyShort')}</span>
          </button>
          <button
            onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setPracticeOpen(false); }}
 aria-label={t('nav.menu')}
            className={`lg:hidden p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border shrink-0 cursor-pointer transition-colors ${
              theme === 'light'
                ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-200'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-b px-4 py-4 space-y-3 animate-fadeIn ${
          theme === 'light' ? 'bg-white border-slate-200 text-slate-900 shadow-xl' : 'bg-[#0d1322] border-slate-800 text-white shadow-xl'
        }`}>
          {progress.userName && (
            <div 
              onClick={() => {
                if (onOpenUserProfile) onOpenUserProfile();
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-3 p-3 min-h-[44px] rounded-2xl border cursor-pointer hover:border-indigo-400 transition-colors ${
                theme === 'light' ? 'bg-slate-100/90 border-slate-200 text-slate-900' : 'bg-slate-950 border-slate-800 text-white'
              }`}
            >
              <div className="w-9 h-9 rounded-full bg-[#ffb034] text-slate-950 flex items-center justify-center text-xs font-black shrink-0 uppercase shadow-xs">
                {progress.userName.charAt(0)}
              </div>
              <div className="flex flex-col min-w-0 flex-1">
                <span className="text-xs font-extrabold truncate">{progress.userName}</span>
                {progress.userEmail && (
                  <span className={`text-[10px] truncate ${theme === 'light' ? 'text-slate-500' : 'text-slate-400'}`}>{progress.userEmail}</span>
                )}
              </div>
              <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400">Edit Profil</span>
            </div>
          )}

 <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                onSelectTab('path');
                setMobileMenuOpen(false);
              }}
              className="p-2.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-2 bg-slate-900 text-white dark:bg-[#ffb034] dark:text-slate-950 shadow-xs cursor-pointer active:scale-95 transition-all"
            >
              <Compass className="w-4 h-4 shrink-0" />
 {t('nav.learningPath')}
 </button>

 <button
 onClick={onToggleLanguage}
 aria-label={`${t('language.label')}: ${language === 'id' ? t('language.indonesian') : t('language.english')}`}
 className={`p-2.5 min-h-[44px] rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-1 border cursor-pointer active:scale-95 transition-all ${
 theme === 'light' ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800' : 'bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-200'
 }`}
 >
 <Languages className="w-4 h-4" aria-hidden="true" />
 {language.toUpperCase()}
            </button>

            <button
              onClick={() => {
                onOpenCertificate();
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-2 border cursor-pointer active:scale-95 transition-all ${
                theme === 'light' ? 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-800' : 'bg-emerald-950/40 hover:bg-emerald-900/50 border-emerald-700/60 text-emerald-300'
              }`}
            >
              <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
 {t('nav.certificate')}
            </button>

            {onOpenNotes && (
              <button
                onClick={() => {
                  onOpenNotes();
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-2 border cursor-pointer active:scale-95 transition-all ${
                  theme === 'light' ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800' : 'bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-200'
                }`}
              >
                <StickyNote className="w-4 h-4 text-amber-500 shrink-0" />
 {t('nav.myNotes')}
              </button>
            )}

            {onOpenAchievements && (
              <button
                onClick={() => {
                  onOpenAchievements();
                  setMobileMenuOpen(false);
                }}
                className={`p-2.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-2 border cursor-pointer active:scale-95 transition-all ${
                  theme === 'light' ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800' : 'bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-200'
                }`}
              >
                <Award className="w-4 h-4 text-purple-500 shrink-0" />
 {t('nav.achievements')}
              </button>
            )}
          </div>

          <div 
            onClick={() => {
              if (onOpenStreakModal) onOpenStreakModal();
              setMobileMenuOpen(false);
            }}
            className={`flex flex-col gap-3 p-3 min-h-[44px] rounded-2xl border cursor-pointer hover:scale-[1.01] transition-transform ${
            theme === 'light' ? 'bg-slate-100 border-slate-200 text-slate-900' : 'bg-slate-950 border-slate-800 text-white'
          }`}>
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-semibold">
                <Flame className="w-4 h-4 text-amber-500 stroke-[1.75]" />
                <span className="text-xs">{progress.streakDays} Hari Streak</span>
              </div>
              <div className="h-4 w-px bg-slate-300 dark:bg-slate-700" />
              <div className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-semibold">
                <Award className="w-4 h-4 text-amber-500 stroke-[1.75]" />
                <span className="text-xs">Lvl {levelInfo.level} • {progress.xp} XP</span>
              </div>
            </div>
          </div>

 <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onToggleTheme}
              className={`p-2.5 min-h-[44px] rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-1 border cursor-pointer active:scale-95 transition-all ${
                theme === 'light' ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800' : 'bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-200'
              }`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
 {theme === 'dark' ? t('theme.light') : t('theme.dark')}
            </button>

            <button
              onClick={() => {
                onLogout();
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 min-h-[44px] rounded-xl text-[10px] font-bold flex flex-col items-center justify-center gap-1 border cursor-pointer active:scale-95 transition-all ${
                theme === 'light' ? 'bg-slate-100 hover:bg-rose-50 border-slate-200 text-rose-600' : 'bg-slate-950 hover:bg-rose-950/30 border-slate-800 text-rose-400'
              }`}
            >
              <LogOut className="w-4 h-4 text-rose-500" />
 {t('nav.logout')}
            </button>
          </div>

          {userTier === 'free' ? (
            <button
              onClick={() => {
                if (onOpenUpgradeModal) onOpenUpgradeModal();
                setMobileMenuOpen(false);
              }}
              className="w-full p-3 min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
            >
              <Lock className="w-4 h-4" />
              Upgrade ke Tier 1 / Tier 2
            </button>
          ) : userTier === 'tier1' ? (
            <button
              onClick={() => {
                if (onOpenUpgradeModal) onOpenUpgradeModal();
                setMobileMenuOpen(false);
              }}
              className="w-full p-3 min-h-[44px] rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 cursor-pointer transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              Tier 1 Full
            </button>
          ) : (
            <button
              onClick={() => {
                if (onOpenUpgradeModal) onOpenUpgradeModal();
                setMobileMenuOpen(false);
              }}
              className="w-full p-3 min-h-[44px] rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
            >
              <Crown className="w-4 h-4 fill-slate-950" />
              Tier 2 VIP
            </button>
          )}
        </div>
      )}

      {practiceOpen && (
        <div id="practice-menu" className="absolute inset-x-3 top-full z-50 mt-2 mx-auto max-w-7xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-[#111722]">
          <div className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-extrabold text-slate-900 dark:text-white">{t('nav.selfStudy')}</h2>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{t('nav.selfStudyDescription')}</p>
              </div>
              <button type="button" onClick={() => setPracticeOpen(false)} aria-label={t('nav.closeSelfStudy')} className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 flex items-center justify-center">
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2 xl:grid-cols-3">
              <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />}>
                <DailyChallengeWidget onAwardXp={onAwardXp} />
              </Suspense>
              <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />}>
                <ConceptFlashcardsWidget onAwardXp={onAwardXp} />
              </Suspense>
              <Suspense fallback={<div className="h-40 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800" />}>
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
