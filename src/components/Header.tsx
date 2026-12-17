import React, { useState } from 'react';
import { Award, Menu, X, Compass, Trophy, LogOut, FileText, Moon, Sun, Languages, NotebookPen, Cloud, CloudOff, Check } from 'lucide-react';
import { UserProgress } from '../types';
import { getUserLevelInfo } from '../lib/gamification';
import { Tooltip } from './Tooltip';
import { Language, translate } from '../i18n/translations';

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'unsynced' | 'offline';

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
  onOpenUpgradeModal?: () => void;
  onOpenInvoice?: () => void;
  onOpenUserProfile?: () => void;
  onOpenNotes?: () => void;
  allModulesCompleted: boolean;
  syncStatus?: SyncStatus;
  onRetrySync?: () => void;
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
  onOpenUpgradeModal,
  onOpenInvoice,
  onOpenUserProfile,
  onOpenNotes,
  allModulesCompleted,
  syncStatus = 'idle',
  onRetrySync,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const levelInfo = getUserLevelInfo(progress.xp);
  const userTier = progress.userTier || 'free';
  const t = (key: Parameters<typeof translate>[1]) => translate(language, key);

  // Quiet by default: a warning badge only when progress is not safely in the cloud.
  let syncIndicator: React.ReactNode = null;
  if (syncStatus === 'unsynced' || syncStatus === 'offline') {
    const label = syncStatus === 'offline' ? t('sync.offline') : t('sync.unsynced');
    syncIndicator = (
      <button
        type="button"
        onClick={onRetrySync}
        disabled={!onRetrySync}
        aria-label={`${label}. ${t('sync.retry')}`}
        title={t('sync.retry')}
        className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/40 text-[11px] font-bold text-[#A94F00] dark:text-[#FFC15C] transition-colors cursor-pointer whitespace-nowrap"
      >
        <CloudOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{label}</span>
      </button>
    );
  } else if (syncStatus === 'syncing') {
    syncIndicator = (
      <span
        role="status"
        title={t('sync.syncing')}
        aria-label={t('sync.syncing')}
        className="min-h-[34px] min-w-[26px] inline-flex items-center justify-center text-[#475569] dark:text-[#C0CAD8] opacity-70"
      >
        <Cloud className="w-4 h-4" aria-hidden="true" />
      </span>
    );
  } else if (syncStatus === 'synced') {
    syncIndicator = (
      <span
        role="status"
        title={t('sync.synced')}
        aria-label={t('sync.synced')}
        className="min-h-[34px] min-w-[26px] inline-flex items-center justify-center text-[#13734D] dark:text-[#6EE7B7] opacity-80"
      >
        <Check className="w-4 h-4" aria-hidden="true" />
      </span>
    );
  }

  return (
    <header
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
          <nav aria-label={language === 'en' ? 'Main navigation' : 'Navigasi utama'} className="hidden md:flex items-center gap-1 shrink-0">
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
          </nav>

          {/* 3. RIGHT UTILITIES (Restrained, functional controls) */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {syncIndicator}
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
            {userTier === 'tier2' ? (
              <span className="min-h-[34px] inline-flex items-center px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/40 text-[11px] font-bold text-[#A94F00] dark:text-[#FFC15C] whitespace-nowrap">
                {t('nav.tier2')}
              </span>
            ) : (
              <button
                type="button"
                onClick={onOpenUpgradeModal}
                className="min-h-[38px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] text-xs font-semibold text-[#17212F] dark:text-[#F1F5F9] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{userTier === 'free' ? t('nav.freeUpgrade') : t('nav.tier1')}</span>
              </button>
            )}

            {/* Certificate (shown only when eligible) */}
            {allModulesCompleted && (
              <button
                type="button"
                onClick={onOpenCertificate}
                className="min-h-[38px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFB034] hover:bg-amber-400 text-[#17212F] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                title={t('nav.certTitle')}
              >
                <Award className="w-3.5 h-3.5 text-[#13734D] shrink-0" />
                <span>{t('nav.certificate')}</span>
              </button>
            )}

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
            {syncIndicator}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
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

            {allModulesCompleted && (
              <button
                type="button"
                onClick={() => {
                  onOpenCertificate();
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 min-h-[44px] rounded-xl text-xs font-bold flex items-center justify-center gap-2 bg-[#FFB034] text-[#17212F] cursor-pointer"
              >
                <Award className="w-4 h-4 text-[#13734D] shrink-0" />
                <span>{t('nav.certificate')}</span>
              </button>
            )}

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

          {userTier === 'tier2' ? (
            <div className="w-full p-2.5 rounded-xl border border-amber-200 dark:border-amber-800/60 bg-amber-50 dark:bg-amber-950/40 text-[#A94F00] dark:text-[#FFC15C] font-bold text-xs flex items-center justify-center">
              {t('nav.tier2Mobile')}
            </div>
          ) : (
            onOpenUpgradeModal && (
              <button
                type="button"
                onClick={() => {
                  onOpenUpgradeModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full p-3 min-h-[44px] rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                {userTier === 'free' ? t('nav.freeUpgradeMobile') : t('nav.tier1Mobile')}
              </button>
            )
          )}
        </div>
      )}
    </header>
  );
};

export const Header = React.memo(HeaderComponent);
