import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cloud,
  CloudOff,
  Loader2,
  RefreshCw,
  RotateCcw,
  X,
} from 'lucide-react';
import {
  DerivedSectionStatus,
  GlobalSyncSummary,
  SectionSyncState,
  SyncSectionId,
  formatSyncTime,
} from '../lib/cloudSync';
import { useTranslation } from '../i18n/translations';

export interface SyncToastData {
  id: number;
  variant: 'success' | 'error' | 'info';
  title: string;
  message: string;
}

export interface CloudSyncContextValue {
  summary: GlobalSyncSummary;
  isOnline: boolean;
  isSyncing: boolean;
  getSectionStatus: (sectionId: SyncSectionId) => DerivedSectionStatus;
  getModuleStatus: (moduleId: number) => DerivedSectionStatus;
  manualSync: () => Promise<boolean>;
  retrySync: () => Promise<boolean>;
}

const defaultSummary: GlobalSyncSummary = {
  state: 'synced',
  unsavedCount: 0,
  failedCount: 0,
  savingCount: 0,
  lastSyncedAt: null,
  categories: [],
};

const fallbackStatus = (sectionId: string): DerivedSectionStatus => ({
  sectionId,
  state: 'synced',
  hasLocalChanges: false,
  lastSyncedAt: null,
});

export const CloudSyncContext = createContext<CloudSyncContextValue>({
  summary: defaultSummary,
  isOnline: true,
  isSyncing: false,
  getSectionStatus: (id) => fallbackStatus(id),
  getModuleStatus: (moduleId) => fallbackStatus(`m${moduleId}`),
  manualSync: async () => false,
  retrySync: async () => false,
});

export const useCloudSync = () => useContext(CloudSyncContext);

function getStateVisuals(
  state: SectionSyncState,
  lastSyncedAt: number | null,
  hasLocalChanges: boolean,
  en: boolean,
  unsavedCount?: number
) {
  const timeStr = formatSyncTime(lastSyncedAt);

  switch (state) {
    case 'saving':
      return {
        pillClass:
          'bg-[#F8FAFC] dark:bg-[#222D3D] text-[#334155] dark:text-[#E2E8F0] border-[#D7DEE7] dark:border-[#344154]',
        icon: <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden="true" />,
        label: en ? 'Saving…' : 'Menyimpan…',
        shortLabel: en ? 'Saving…' : 'Menyimpan…',
      };
    case 'unsaved':
      return {
        pillClass:
          'bg-[#FFFBEB] dark:bg-[#2B1F10] text-[#8A4B00] dark:text-[#FFC15C] border-[#A94F00]/30 dark:border-[#FFC15C]/35',
        icon: <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
        label:
          unsavedCount && unsavedCount > 1
            ? en
              ? `${unsavedCount} unsaved sections`
              : `${unsavedCount} belum tersimpan`
            : en
            ? 'Unsaved changes'
            : 'Belum tersimpan',
        shortLabel:
          unsavedCount && unsavedCount > 1
            ? en
              ? `${unsavedCount} unsaved`
              : `${unsavedCount} lokal`
            : en
            ? 'Unsaved'
            : 'Belum tersimpan',
      };
    case 'error':
      return {
        pillClass:
          'bg-[#FFF1F2] dark:bg-[#2D141C] text-[#B42335] dark:text-[#FDA4AF] border-[#B42335]/30 dark:border-[#FDA4AF]/35',
        icon: <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
        label: en ? 'Sync failed' : 'Gagal sinkron',
        shortLabel: en ? 'Failed' : 'Gagal sinkron',
      };
    case 'offline':
      return {
        pillClass:
          'bg-[#F1F5F9] dark:bg-[#222D3D] text-[#334155] dark:text-[#CBD5E1] border-[#CBD5E1] dark:border-[#475569]',
        icon: <CloudOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
        label: hasLocalChanges
          ? en
            ? 'Offline · Saved locally'
            : 'Offline · Tersimpan lokal'
          : 'Offline',
        shortLabel: 'Offline',
      };
    case 'synced':
    default:
      return {
        pillClass:
          'bg-[#ECFDF5] dark:bg-[#132A26] text-[#13734D] dark:text-[#64D6A1] border-[#13734D]/25 dark:border-[#64D6A1]/30',
        icon: <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
        label: timeStr
          ? en
            ? `Saved ${timeStr}`
            : `Tersimpan ${timeStr}`
          : en
          ? 'Saved to cloud'
          : 'Tersimpan di cloud',
        shortLabel: timeStr
          ? en
            ? `Saved ${timeStr}`
            : `Tersimpan ${timeStr}`
          : en
          ? 'Saved'
          : 'Tersimpan',
      };
  }
}

interface SectionSyncBadgeProps {
  sectionId?: SyncSectionId;
  moduleId?: number;
  compact?: boolean;
  nonInteractive?: boolean;
  className?: string;
}

export const SectionSyncBadge: React.FC<SectionSyncBadgeProps> = ({
  sectionId,
  moduleId,
  compact = false,
  nonInteractive = false,
  className = '',
}) => {
  const { language } = useTranslation();
  const en = language === 'en';
  const { getSectionStatus, getModuleStatus, retrySync, isSyncing } = useCloudSync();

  const status =
    typeof moduleId === 'number'
      ? getModuleStatus(moduleId)
      : sectionId
      ? getSectionStatus(sectionId)
      : fallbackStatus('general');

  const visuals = getStateVisuals(status.state, status.lastSyncedAt, status.hasLocalChanges, en);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      data-sync-section={status.sectionId}
      data-sync-state={status.state}
      className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}
    >
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold leading-tight whitespace-nowrap ${visuals.pillClass}`}
      >
        <Cloud className="w-3 h-3 shrink-0 opacity-75" aria-hidden="true" />
        {visuals.icon}
        <span>{compact ? visuals.shortLabel : visuals.label}</span>
      </span>

      {status.state === 'error' && !nonInteractive && (
        <button
          type="button"
          onClick={() => void retrySync()}
          disabled={isSyncing}
          className="min-h-[44px] sm:min-h-[30px] px-2.5 py-1 rounded-lg border border-[#B42335]/35 dark:border-[#FDA4AF]/40 bg-white dark:bg-[#1A2230] hover:bg-[#FFF1F2] dark:hover:bg-[#2D141C] text-[#B42335] dark:text-[#FDA4AF] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
        >
          <RotateCcw className="w-3 h-3 shrink-0" aria-hidden="true" />
          <span>{en ? 'Retry' : 'Coba lagi'}</span>
        </button>
      )}
    </div>
  );
};

export const GlobalCloudSyncControl: React.FC<{ mobileDrawerMode?: boolean }> = ({
  mobileDrawerMode = false,
}) => {
  const { language } = useTranslation();
  const en = language === 'en';
  const { summary, isSyncing, manualSync, retrySync } = useCloudSync();
  const [panelOpen, setPanelOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panelOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setPanelOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [panelOpen]);

  const visuals = getStateVisuals(
    summary.state,
    summary.lastSyncedAt,
    summary.unsavedCount > 0,
    en,
    summary.unsavedCount
  );
  const tinyLabel =
    summary.state === 'synced'
      ? formatSyncTime(summary.lastSyncedAt) || visuals.shortLabel
      : summary.state === 'unsaved'
      ? (en ? 'Unsaved' : 'Belum sync')
      : summary.state === 'error'
      ? (en ? 'Failed' : 'Gagal')
      : visuals.shortLabel;
  const isError = summary.state === 'error';

  if (mobileDrawerMode) {
    return (
      <div className="rounded-xl border border-[#D7DEE7] dark:border-[#344154] bg-[#F8FAFC] dark:bg-[#222D3D] p-3 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold ${visuals.pillClass}`}
          >
            {visuals.icon}
            <span>{visuals.label}</span>
          </div>
          <button
            type="button"
            onClick={() => void manualSync()}
            disabled={isSyncing}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#17212F] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
          >
            {isSyncing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            ) : (
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>
              {isSyncing
                ? en
                  ? 'Syncing…'
                  : 'Menyimpan…'
                : en
                ? 'Save / Sync now'
                : 'Simpan / Sync sekarang'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-[#D7DEE7] dark:border-[#344154]">
          {summary.categories.map((cat) => {
            const catVis = getStateVisuals(
              cat.state,
              cat.lastSyncedAt,
              cat.unsavedCount > 0,
              en,
              cat.unsavedCount
            );
            return (
              <div
                key={cat.key}
                className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] text-[11px]"
              >
                <span className="font-semibold text-[#17212F] dark:text-[#F1F5F9] truncate">
                  {en ? cat.labelEn : cat.labelId}
                </span>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-bold shrink-0 ${catVis.pillClass}`}
                >
                  {catVis.icon}
                  <span>{catVis.shortLabel}</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative inline-flex items-center gap-1.5">
      {/* Global Cloud Status Summary Pill + Section Breakdown Trigger */}
      <button
        type="button"
        onClick={() => setPanelOpen((o) => !o)}
        aria-expanded={panelOpen}
        aria-haspopup="dialog"
        aria-label={
          en
            ? `Cloud storage status: ${visuals.label}. Click to inspect per-section status`
            : `Status penyimpanan cloud: ${visuals.label}. Klik untuk melihat status tiap bagian`
        }
        data-testid="global-sync-status-btn"
        data-sync-state={summary.state}
        className={`min-h-[44px] xl:min-h-[38px] px-2.5 py-1.5 rounded-lg border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C] ${visuals.pillClass}`}
      >
        <Cloud className="w-3.5 h-3.5 shrink-0 hidden sm:inline opacity-80" aria-hidden="true" />
        {visuals.icon}
        <span role="status" aria-live="polite" aria-atomic="true">
          {/* Phones get a short label so logo, status and menu fit on one row at 375px. */}
          <span className="sm:hidden">{tinyLabel}</span>
          <span className="hidden sm:inline">{visuals.shortLabel}</span>
        </span>
        <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-75 hidden sm:inline" aria-hidden="true" />
      </button>

      {/* Phones use the button inside the panel and the menu drawer instead. */}
      <span className="hidden sm:contents">

      {/* Direct Manual Save / Sync Button */}
      {summary.state === 'error' ? (
        <button
          type="button"
          onClick={() => void retrySync()}
          disabled={isSyncing}
          data-testid="header-retry-sync-btn"
          className="min-h-[44px] xl:min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-lg border border-[#B42335]/40 dark:border-[#FDA4AF]/45 bg-[#FFF1F2] dark:bg-[#2D141C] hover:bg-rose-100 dark:hover:bg-rose-950/70 text-[#B42335] dark:text-[#FDA4AF] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00] dark:focus-visible:ring-[#FFC15C]"
        >
          <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{en ? 'Retry' : 'Coba lagi'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => void manualSync()}
          disabled={isSyncing}
          data-testid="header-manual-sync-btn"
          title={en ? 'Force save and sync to cloud now' : 'Simpan dan sinkronkan ke cloud sekarang'}
          className="min-h-[44px] xl:min-h-[38px] px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#FFB034] hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#17212F] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
        >
          {isSyncing ? (
            <Loader2 className="w-3.5 h-3.5 shrink-0 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          ) : (
            <RefreshCw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          )}
          <span className="hidden sm:inline 2xl:hidden">
            {isSyncing ? (en ? 'Saving…' : 'Menyimpan…') : en ? 'Sync now' : 'Sync sekarang'}
          </span>
          <span className="hidden 2xl:inline">
            {isSyncing
              ? en
                ? 'Saving…'
                : 'Menyimpan…'
              : en
              ? 'Save / Sync now'
              : 'Simpan / Sync sekarang'}
          </span>
        </button>
      )}
      </span>

      {/* Per-Section Cloud Breakdown Popover */}
      {panelOpen && (
        <div
          role="dialog"
          aria-label={en ? 'Cloud Sync Details' : 'Rincian Penyimpanan Cloud'}
          className="fixed inset-x-3 top-[72px] max-h-[calc(100dvh-88px)] overflow-y-auto sm:absolute sm:inset-x-auto sm:right-0 sm:top-[calc(100%+8px)] sm:w-[340px] sm:max-h-none sm:overflow-visible z-50 rounded-[18px] border border-[#D7DEE7] dark:border-[#344154] bg-white dark:bg-[#1A2230] shadow-xl p-4 space-y-3.5 text-left"
        >
          <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#D7DEE7] dark:border-[#344154]">
            <div className="space-y-0.5">
              <h3 className="text-xs font-extrabold text-[#17212F] dark:text-white">
                {en ? 'Cloud Storage Status' : 'Status Penyimpanan Cloud'}
              </h3>
              <p className="text-[11px] text-[#475569] dark:text-[#C0CAD8] leading-snug">
                {en
                  ? 'Auto-saved 2.5s after edits. Local copy stays safe even while offline.'
                  : 'Tersimpan otomatis 2,5 detik setelah perubahan. Salinan lokal tetap aman meski offline.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label={en ? 'Close cloud sync panel' : 'Tutup panel status cloud'}
              className="min-h-[36px] min-w-[36px] -mt-1 -mr-1 rounded-lg flex items-center justify-center text-[#475569] dark:text-[#C0CAD8] hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ul className="space-y-1.5" aria-label={en ? 'Status by section' : 'Status per bagian'}>
            {summary.categories.map((cat) => {
              const catVis = getStateVisuals(
                cat.state,
                cat.lastSyncedAt,
                cat.unsavedCount > 0,
                en,
                cat.unsavedCount
              );
              return (
                <li
                  key={cat.key}
                  data-sync-category={cat.key}
                  data-sync-state={cat.state}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs"
                >
                  <span className="font-semibold text-[#17212F] dark:text-[#F1F5F9] truncate">
                    {en ? cat.labelEn : cat.labelId}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-bold shrink-0 ${catVis.pillClass}`}
                  >
                    {catVis.icon}
                    <span>{catVis.shortLabel}</span>
                  </span>
                </li>
              );
            })}
          </ul>

          <div className="pt-1 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => void (isError ? retrySync() : manualSync())}
              disabled={isSyncing}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#17212F] text-xs font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
            >
              {isSyncing ? (
                <Loader2 className="w-4 h-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
              ) : (
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
              )}
              <span>
                {isSyncing
                  ? en
                    ? 'Saving to cloud…'
                    : 'Menyimpan ke cloud…'
                  : isError
                  ? (en ? 'Retry' : 'Coba lagi')
                  : en
                  ? 'Save / Sync now'
                  : 'Simpan / Sync sekarang'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const CloudSyncToast: React.FC<{
  toast: SyncToastData | null;
  onDismiss: () => void;
  onRetry?: () => void;
}> = ({ toast, onDismiss, onRetry }) => {
  const { language } = useTranslation();
  const en = language === 'en';
  if (!toast) return null;

  const isError = toast.variant === 'error';
  const isSuccess = toast.variant === 'success';

  const containerStyle = isError
    ? 'bg-[#FFF1F2] dark:bg-[#2D141C] border-[#B42335]/40 dark:border-[#FDA4AF]/45 text-[#17212F] dark:text-[#F1F5F9]'
    : isSuccess
    ? 'bg-[#ECFDF5] dark:bg-[#132A26] border-[#13734D]/35 dark:border-[#64D6A1]/40 text-[#17212F] dark:text-[#F1F5F9]'
    : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-[#F1F5F9]';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic="true"
      data-testid="cloud-sync-toast"
      data-toast-variant={toast.variant}
      className={`fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[380px] z-[255] rounded-2xl border p-4 shadow-xl flex items-start gap-3 ${containerStyle}`}
    >
      <div className="mt-0.5 shrink-0">
        {isError ? (
          <AlertCircle className="w-5 h-5 text-[#B42335] dark:text-[#FDA4AF]" aria-hidden="true" />
        ) : isSuccess ? (
          <CheckCircle2 className="w-5 h-5 text-[#13734D] dark:text-[#64D6A1]" aria-hidden="true" />
        ) : (
          <Cloud className="w-5 h-5 text-[#A94F00] dark:text-[#FFC15C]" aria-hidden="true" />
        )}
      </div>

      <div className="flex-1 min-w-0 space-y-1">
        <p className="text-xs font-extrabold leading-snug">{toast.title}</p>
        <p className="text-xs text-[#475569] dark:text-[#C0CAD8] leading-relaxed">{toast.message}</p>
        {isError && onRetry && (
          <div className="pt-1.5">
            <button
              type="button"
              onClick={onRetry}
              className="min-h-[44px] sm:min-h-[34px] px-3 py-1.5 rounded-lg bg-[#B42335] hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{en ? 'Retry now' : 'Coba lagi'}</span>
            </button>
          </div>
        )}
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label={en ? 'Dismiss notification' : 'Tutup notifikasi'}
        className="min-h-[44px] min-w-[44px] -mt-2 -mr-2 rounded-lg flex items-center justify-center text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A94F00]"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
