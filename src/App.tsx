import React, { useState, useEffect, useCallback, Suspense, useRef, useMemo } from 'react';
import { MODULES_DATA } from './data/modulesData';
import {
  UserProgress,
  CapstoneSubmission,
  UserTier,
  UserLearningNote,
  QuizDraftRecord,
  PracticeDraftRecord,
  OverviewDraftRecord,
} from './types';
import { Header } from './components/Header';
import type { SyncStatus } from './components/Header';
import {
  CloudSyncContext,
  CloudSyncToast,
  SyncToastData,
} from './components/CloudSyncStatus';
import {
  AUTO_SAVE_DEBOUNCE_MS,
  SYNC_META_STORAGE_KEY,
  SyncSectionId,
  computeSectionFingerprints,
  deriveGlobalSyncSummary,
  deriveModuleAggregateStatus,
  deriveSectionStatus,
  diffDirtySections,
  formatSyncTime,
  loadPersistedSyncMeta,
  savePersistedSyncMeta,
  shouldBlockBeforeUnload,
} from './lib/cloudSync';
import { LearningPathRoadmap } from './components/LearningPathRoadmap';
import { ModuleView } from './components/ModuleView';
import { StreakModal } from './components/StreakModal';
import { Achievements } from './components/Achievements';
import { UpgradeModal } from './components/UpgradeModal';
import { PaymentInvoiceModal } from './components/PaymentInvoiceModal';
import { MilestoneCelebrationModal } from './components/MilestoneCelebrationModal';

// Lazy-load heavy modals, only downloaded when user opens them
const CertificateModal = React.lazy(() => import('./components/CertificateModal').then(m => ({ default: m.CertificateModal })));
const CapstoneModal = React.lazy(() => import('./components/CapstoneModal').then(m => ({ default: m.CapstoneModal })));
const UserProfileModal = React.lazy(() => import('./components/UserProfileModal').then(m => ({ default: m.UserProfileModal })));
const NotesModal = React.lazy(() => import('./components/NotesModal').then(m => ({ default: m.NotesModal })));
const GlossaryModal = React.lazy(() => import('./components/GlossaryModal').then(m => ({ default: m.GlossaryModal })));
const SelfStudyModal = React.lazy(() => import('./components/SelfStudyModal').then(m => ({ default: m.SelfStudyModal })));

import { useTierAccess, isLocalDevEnv } from './hooks/useTierAccess';
import { useEscapeKey } from './hooks/useEscapeKey';
import { BADGES_LIST } from './lib/achievementsData';
import { FloatingXpNotification, FloatingXpItem } from './components/FloatingXpNotification';
import { getLocalDateString, getDaysDifference, isCertificateEligible, normalizeModuleScore, normalizeModuleScores } from './lib/gamification';
import { Compass, CheckCircle2, Clock, Lock, Award, X, BookOpenCheck, BookOpen, NotebookPen, Trophy, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Language, LanguageContext, translate } from './i18n/translations';
import { ContentLocaleProvider } from './i18n/contentRegistry';

import {
  fetchUserProfile,
  checkoutUpgrade,
  loadCloudProgress,
  saveCloudProgress,
  mergeProgress,
  updateAccountProfile,
  syncCloudCompletedFloor,
  fetchAiNavigatorPackages,
  verifyPaymentOrder,
  canSyncWithCloud,
} from './services/api';

const STORAGE_KEY = 'ai_navigator_user_progress_v1';
const BACKUP_KEY = 'ai_navigator_user_progress_backup_v1';
// Auto retry after a failed cloud save: 3s -> 8s -> 20s, then wait for a new change, 'online' or a manual retry.
const SYNC_RETRY_DELAYS_MS = [3000, 8000, 20000];
// Minimum gap between cloud refetches triggered by tab focus / visibility / reconnect.
const CLOUD_REFETCH_THROTTLE_MS = 30_000;
// Longest a single sync may keep the UI in "Menyimpan…" before it is reported as failed and retried.
const SYNC_HARD_TIMEOUT_MS = 20_000;
// Coalesces bursts of progress changes into a single localStorage write + fingerprint pass.
const LOCAL_PERSIST_DEBOUNCE_MS = 350;

const defaultProgress: UserProgress = {
  completedModules: [],
  moduleScores: {},
  currentModuleId: 1,
  activeSection: 'overview',
  xp: 0,
  streakDays: 1,
  unlockedBadges: [],
};

const WIDGET_STATE_PREFIXES = [
  'ai_navigator_quiz_session_v5_',
  'ai_navigator_flipcards_v1_',
  'ai_navigator_checkpoint_v1_',
];

// Per-learner widget state is not user-scoped: drop it whenever the account's progress is dropped.
function clearWidgetState() {
  Object.keys(localStorage)
    .filter((k) => WIDGET_STATE_PREFIXES.some((p) => k.startsWith(p)))
    .forEach((k) => localStorage.removeItem(k));
}

function resolveSubscriptionPayload(sub: Record<string, any> | undefined) {
  const rawTier = String(sub?.active_tier || sub?.tier || (sub?.is_paid ? 'tier1' : 'free')).toLowerCase();
  const paidTiers: UserTier[] = Array.isArray(sub?.paid_tiers)
    ? sub.paid_tiers.map((t: string) => (t === 'tier_2' ? 'tier2' : t === 'tier_1' ? 'tier1' : t) as UserTier)
    : [];
  const hasTier2 = Boolean(sub?.has_tier2 || rawTier === 'tier_2' || rawTier === 'tier2' || paidTiers.includes('tier2'));
  const hasTier1 = Boolean(hasTier2 || sub?.has_tier1 || rawTier === 'tier_1' || rawTier === 'tier1' || paidTiers.includes('tier1'));
  const userTier: UserTier = hasTier2 ? 'tier2' : hasTier1 ? 'tier1' : 'free';
  const resolvedPaidTiers: UserTier[] = paidTiers.length > 0 ? paidTiers : (hasTier2 ? ['tier1', 'tier2'] : hasTier1 ? ['tier1'] : []);
  const tierCap = userTier === 'tier2' ? 20 : userTier === 'tier1' ? 10 : 3;
  const maxAllowedModuleId = userTier === 'tier2'
    ? 20
    : sub?.max_allowed_module_id
    ? Math.min(tierCap, Number(sub.max_allowed_module_id))
    : tierCap;
  return { userTier, maxAllowedModuleId, paidTiers: resolvedPaidTiers, hasTier1, hasTier2 };
}

function readJwtEmail(jwt: string): string | null {
  try {
    const part = jwt.split('.')[1];
    if (!part) return null;
    const base64 = part.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const json = JSON.parse(atob(padded));
    const email = json?.email ?? json?.user?.email;
    return typeof email === 'string' ? email.toLowerCase() : null;
  } catch {
    return null;
  }
}

function persistTierCache(
  resolved: ReturnType<typeof resolveSubscriptionPayload>,
  packageName?: string,
  userName?: string,
  userEmail?: string
) {
  if (userName) localStorage.setItem('maxy_user_name', userName);
  if (userEmail) localStorage.setItem('maxy_user_email', userEmail);
  if (resolved.userTier !== 'free') {
    localStorage.setItem('maxy_user_tier', resolved.userTier);
    localStorage.setItem('maxy_has_tier1', resolved.hasTier1 ? 'true' : 'false');
    localStorage.setItem('maxy_has_tier2', resolved.hasTier2 ? 'true' : 'false');
    if (packageName) localStorage.setItem('maxy_package_name', packageName);
  } else {
    localStorage.setItem('maxy_user_tier', 'free');
    localStorage.setItem('maxy_has_tier1', 'false');
    localStorage.setItem('maxy_has_tier2', 'false');
    localStorage.removeItem('maxy_package_name');
  }
}

function buildSubscriptionPatch(
  profileData: Record<string, any>,
  prev: UserProgress
): Partial<UserProgress> {
  const sub = profileData.subscription;
  const user = profileData.user;
  const { userTier, maxAllowedModuleId, paidTiers, hasTier1, hasTier2 } = resolveSubscriptionPayload(sub);
  const serverUserName = typeof user?.name === 'string' ? user.name.trim() : '';
  if (serverUserName) {
    try { localStorage.setItem('maxy_user_name', serverUserName); } catch (_) {}
  }

  let fallbackModules = Array.isArray(prev.completedModules) ? prev.completedModules : [];
  // CMS may send a count (20) or a list of ids ([1..20]); accept both, plus camelCase.
  const cmsRaw = profileData?.progress?.completed_modules ?? profileData?.progress?.completedModules;
  const cmsIds = Array.isArray(cmsRaw)
    ? (cmsRaw as unknown[]).map(Number).filter((n) => Number.isInteger(n) && n >= 1 && n <= MODULES_DATA.length)
    : [];
  const cmsCompletedCount = Math.min(
    MODULES_DATA.length,
    Array.isArray(cmsRaw) ? cmsIds.length : Math.max(0, Number(cmsRaw) || 0)
  );
  if (cmsCompletedCount > fallbackModules.length) {
    const cmsModules = cmsIds.length ? cmsIds : Array.from({ length: cmsCompletedCount }, (_, i) => i + 1);
    fallbackModules = Array.from(new Set([...fallbackModules, ...cmsModules])).sort((a, b) => a - b);
    syncCloudCompletedFloor(fallbackModules.length);
  }

  const cmsXp = Number(profileData?.progress?.xp);
  const cmsStreak = Number(profileData?.progress?.streak_days ?? profileData?.progress?.streakDays);

  return {
    completedModules: fallbackModules,
    ...(Number.isFinite(cmsXp) && cmsXp > (prev.xp || 0) ? { xp: cmsXp } : {}),
    ...(Number.isFinite(cmsStreak) && cmsStreak > (prev.streakDays || 1) ? { streakDays: cmsStreak } : {}),
    userTier,
    maxAllowedModuleId,
    paidTiers,
    hasTier1,
    hasTier2,
    // Server account name (users.name) always wins over any local copy
    ...(serverUserName
      ? { userName: serverUserName, certName: serverUserName }
      : { userName: prev.userName || undefined }),
    userEmail: user?.email || prev.userEmail || undefined,
    packageName: sub?.package_name || prev.packageName || undefined,
    subscriptionExpiredAt: sub?.expired_at || null,
    isExpired: Boolean(sub?.is_expired),
    expiredAt: sub?.expired_at || null,
    expiredDays: sub?.expired_days || null,
    assignedMentorId: sub?.assigned_mentor_id || prev.assignedMentorId || null,
    assignedMentorName: sub?.assigned_mentor_name || prev.assignedMentorName || null,
    mentorAssignedAt: sub?.mentor_assigned_at || prev.mentorAssignedAt || null,
    capstoneTitle: sub?.capstone_title || prev.capstoneTitle || null,
    capstoneUrl: sub?.capstone_url || prev.capstoneUrl || null,
    capstoneStatus: sub?.capstone_status || prev.capstoneStatus || null,
    capstoneScore: sub?.capstone_score !== undefined ? sub.capstone_score : (prev.capstoneScore ?? null),
    capstoneNotes: sub?.capstone_notes || prev.capstoneNotes || null,
    capstoneReviewedAt: sub?.capstone_reviewed_at || prev.capstoneReviewedAt || null,
    capstoneAssignedByMentor: sub?.capstone_assigned_by_mentor || prev.capstoneAssignedByMentor || null,
    capstoneAssignedAt: sub?.capstone_assigned_at || prev.capstoneAssignedAt || null,
  };
}

// Local progress is not keyed per user, so a different account on the same browser must not inherit it.
// Runs before the first state is built: wiping later (in an effect) is too late, state would re-save it.
function wipeLocalAccountData() {
  ['maxy_user_name', 'maxy_user_email', 'maxy_user_tier', 'maxy_has_tier1', 'maxy_has_tier2', 'maxy_package_name',
    STORAGE_KEY, BACKUP_KEY, SYNC_META_STORAGE_KEY, 'ai_navigator_opened_chests'].forEach((k) => localStorage.removeItem(k));
  clearWidgetState();
}

// shortcut: needs an email claim in the JWT; without it the account cannot be told apart here.
function dropForeignAccountData() {
  try {
    const q = new URLSearchParams(window.location.search);
    const token = q.get('token') || localStorage.getItem('maxy_access_token');
    const incoming = token ? readJwtEmail(token) : null;
    // maxy_user_email is only written after /auth/me; the owner tag inside saved progress covers the gap.
    const owner = (localStorage.getItem('maxy_user_email')
      || JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}').userEmail || '').toLowerCase();
    const isUpgradeReturn = q.get('upgrade') === 'true' || q.get('payment') === 'success'
      || Boolean(sessionStorage.getItem('ai_navigator_checkout_in_progress'));
    if (incoming && owner && incoming !== owner && !isUpgradeReturn) wipeLocalAccountData();
  } catch { /* unreadable storage: keep as is */ }
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    dropForeignAccountData();
    let parsed: Partial<UserProgress> = {};
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        parsed = JSON.parse(saved);
      }
      // Safety fail-safe: jika storage utama kosong/ter-reset tapi ada backup, pulihkan dari backup
      if (!parsed.completedModules || parsed.completedModules.length === 0) {
        const backupSaved = localStorage.getItem(BACKUP_KEY);
        if (backupSaved) {
          const parsedBackup = JSON.parse(backupSaved);
          if (parsedBackup && Array.isArray(parsedBackup.completedModules) && parsedBackup.completedModules.length > 0) {
            parsed = { ...parsedBackup, ...parsed, completedModules: parsedBackup.completedModules };
          }
        }
      }
      delete (parsed as any).userTier;
      delete (parsed as any).tier;
      delete (parsed as any).maxAllowedModuleId;
      delete (parsed as any).paidTiers;
      delete (parsed as any).hasTier1;
      delete (parsed as any).hasTier2;
      delete (parsed as any).packageName;
    } catch (e) {
      console.error('Failed to load progress', e);
    }

    const cachedName = localStorage.getItem('maxy_user_name');
    const cachedEmail = localStorage.getItem('maxy_user_email');
    const cachedTier = (localStorage.getItem('maxy_user_tier') as UserTier) || undefined;
    const cachedHasTier1 = localStorage.getItem('maxy_has_tier1') === 'true';
    const cachedHasTier2 = localStorage.getItem('maxy_has_tier2') === 'true';
    const cachedPackageName = localStorage.getItem('maxy_package_name') || undefined;

    const resolvedTier: UserTier = isLocalDevEnv
      ? 'tier2'
      : cachedHasTier2 || cachedTier === 'tier2'
      ? 'tier2'
      : cachedHasTier1 || cachedTier === 'tier1'
      ? 'tier1'
      : 'free';
    const resolvedMaxAllowed = resolvedTier === 'tier2' ? MODULES_DATA.length : (resolvedTier === 'tier1' ? 10 : 3);
    const resolvedHasTier1 = resolvedTier === 'tier1' || resolvedTier === 'tier2';
    const resolvedHasTier2 = resolvedTier === 'tier2';
    const resolvedPaidTiers = resolvedTier === 'tier2' ? ['tier1', 'tier2'] : (resolvedTier === 'tier1' ? ['tier1'] : []);

    let initialOpenedChests: number[] = Array.isArray(parsed.openedChests) ? parsed.openedChests : [];
    try {
      const standalone = localStorage.getItem('ai_navigator_opened_chests');
      if (standalone) {
        const parsedStandalone = JSON.parse(standalone);
        if (Array.isArray(parsedStandalone)) {
          initialOpenedChests = Array.from(new Set([...initialOpenedChests, ...parsedStandalone]));
        }
      }
    } catch (_) {}

    const baseProgress: UserProgress = {
      ...defaultProgress,
      ...parsed,
      completedModules: Array.isArray(parsed.completedModules)
        ? parsed.completedModules.filter((id: number) => id >= 1 && id <= MODULES_DATA.length)
        : [],
      openedChests: initialOpenedChests,
      completedCheckpoints: Array.isArray(parsed.completedCheckpoints) ? parsed.completedCheckpoints : [],
      unlockedBadges: Array.isArray(parsed.unlockedBadges) ? parsed.unlockedBadges : [],
      moduleScores: normalizeModuleScores(parsed.moduleScores),
      xp: Number(parsed.xp) || 0,
      streakDays: Number(parsed.streakDays) || 1,
      currentModuleId: Math.min(MODULES_DATA.length, Math.max(1, Number(parsed.currentModuleId) || 1)),
      userTier: resolvedTier,
      maxAllowedModuleId: resolvedMaxAllowed,
      paidTiers: resolvedPaidTiers as UserTier[],
      hasTier1: resolvedHasTier1,
      hasTier2: resolvedHasTier2,
      userName: cachedName || parsed.userName || undefined,
      userEmail: cachedEmail || parsed.userEmail || undefined,
      userPhone: parsed.userPhone || parsed.certPhone || undefined,
      userInstitution: parsed.userInstitution || parsed.certInstitution || undefined,
      packageName: cachedPackageName || undefined,
      capstoneTitle: parsed.capstoneTitle || parsed.capstoneSubmission?.title || undefined,
      capstoneUrl: parsed.capstoneUrl || parsed.capstoneSubmission?.capstoneUrl || undefined,
      capstoneStatus: parsed.capstoneStatus || (parsed.capstoneSubmission ? 'submitted' : undefined),
      capstoneScore: parsed.capstoneScore,
      capstoneNotes: parsed.capstoneNotes,
      capstoneSubmission: parsed.capstoneSubmission,
      assignedMentorName: parsed.assignedMentorName,
      assignedMentorId: parsed.assignedMentorId,
    };

    return baseProgress;
  });

  const { canAccessModule } = useTierAccess(progress.userTier, progress.maxAllowedModuleId, progress.isExpired);

  const [activeTab, setActiveTab] = useState<'path' | 'module'>('path');
  const [selectedModuleId, setSelectedModuleId] = useState<number | null>(null);

  // Browser Back from a module returns to the map instead of leaving the app (no router: one history entry per open module).
  useEffect(() => {
    if (window.history.state?.maxyView === 'module') window.history.replaceState(null, '');
    const onPop = () => {
      if (window.history.state?.maxyView !== 'module') {
        setActiveTab('path');
        setSelectedModuleId(null);
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  useEffect(() => {
    const inModuleEntry = window.history.state?.maxyView === 'module';
    if (activeTab === 'module' && !inModuleEntry) window.history.pushState({ maxyView: 'module' }, '');
    if (activeTab === 'path' && inModuleEntry) window.history.back();
  }, [activeTab]);
  const [searchQuery, setSearchQuery] = useState('');
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [streakModalOpen, setStreakModalOpen] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
  const [targetUpgradeModuleId, setTargetUpgradeModuleId] = useState<number | null>(null);
  const [capstoneModalOpen, setCapstoneModalOpen] = useState(false);
  const [expiredModalOpen, setExpiredModalOpen] = useState(false);
  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [activeInvoiceOrderId, setActiveInvoiceOrderId] = useState<string | null>(null);
  const [isCloudProgressLoaded, setIsCloudProgressLoaded] = useState<boolean>(false);
  const [isAuthValidating, setIsAuthValidating] = useState<boolean>(() => {
    if (isLocalDevEnv) return false;
    return true;
  });
  const [isPaymentLoading, setIsPaymentLoading] = useState<boolean>(false);
  const [paymentLoadingTier, setPaymentLoadingTier] = useState<'tier1' | 'tier2' | null>(null);
  const [cmsPackages, setCmsPackages] = useState<Record<string, { price: number; fake_price: number; name?: string }>>({});
  const [isVerifyingPayment, setIsVerifyingPayment] = useState<boolean>(false);
  const [paymentVerifyStatus, setPaymentVerifyStatus] = useState<'success' | 'cancelled' | 'timeout' | null>(null);
  const [selectedCertType, setSelectedCertType] = useState<'capstone' | 'completion'>('capstone');
  const [userProfileModalOpen, setUserProfileModalOpen] = useState<boolean>(false);
  const [notesModalOpen, setNotesModalOpen] = useState<boolean>(false);
  const [notesInitialModuleId, setNotesInitialModuleId] = useState<number | null>(null);
  const [glossaryOpen, setGlossaryOpen] = useState<boolean>(false);
  const [glossaryInitialModuleId, setGlossaryInitialModuleId] = useState<number | null>(null);
  const [selfStudyOpen, setSelfStudyOpen] = useState<boolean>(false);
  const [appNotice, setAppNotice] = useState<{ title: string; message: string } | null>(null);
  const [milestoneModalState, setMilestoneModalState] = useState<{ isOpen: boolean; tierCompleted: 'tier1' | 'tier2' }>({
    isOpen: false,
    tierCompleted: 'tier1',
  });

  // Direct login entrance: user profile modal is available on demand / when printing certificates
  // without blocking immediate access to the app
  useEffect(() => {
    // Keep onboarding dismissed by default to allow instant access to learning materials
  }, []);


  useEffect(() => {
    fetchAiNavigatorPackages().then((res) => {
      if (res.success && res.data) {
        setCmsPackages(res.data);
      }
    });
  }, []);

  // Deteksi redirect dari landing-navigator: ?upgrade=true&tier=tier1|tier2&voucher=XXXX
  const [upgradePrefilledVoucher, setUpgradePrefilledVoucher] = useState<string>('');
  const [upgradePrefilledTier, setUpgradePrefilledTier] = useState<'tier1' | 'tier2' | null>(null);

  // Single-pass URL query parameter processing: prevents race conditions and multiple replaceState calls
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get('token');
    const refreshTokenFromUrl = urlParams.get('refresh_token');
    const upgradeParam = urlParams.get('upgrade');
    const tierParam = urlParams.get('tier');
    const voucherParam = urlParams.get('voucher');
    const paymentParam = urlParams.get('payment');
    const orderId = urlParams.get('order_id');

    // 1. Process Auth Tokens immediately into storage (preserve progress on upgrade/same-account return)
    if (tokenFromUrl) {
      sessionStorage.removeItem('ai_navigator_checkout_in_progress');
      localStorage.setItem('maxy_access_token', tokenFromUrl);
    }
    if (refreshTokenFromUrl) {
      localStorage.setItem('maxy_refresh_token', refreshTokenFromUrl);
    }

    // 2. Process Voucher / Upgrade Intent
    if (upgradeParam === 'true') {
      try {
        sessionStorage.setItem('ai_navigator_pending_upgrade', JSON.stringify({
          tier: tierParam === 'tier1' || tierParam === 'tier2' ? tierParam : null,
          voucher: voucherParam || '',
        }));
      } catch (_) { /* storage penuh/diblokir */ }
    }

    // 3. Process Payment Return Callback
    if (paymentParam && !isLocalDevEnv) {
      if (paymentParam === 'cancelled') {
        setPaymentVerifyStatus('cancelled');
        setTimeout(() => setPaymentVerifyStatus(null), 5000);
      } else if (paymentParam === 'success' && orderId) {
        setActiveInvoiceOrderId(orderId);
        setIsVerifyingPayment(true);

        const MAX_POLLS = 5;
        const POLL_INTERVAL_MS = 2500;
        let pollCount = 0;

        const pollStatus = async () => {
          pollCount++;
          const result = await verifyPaymentOrder(orderId);

          if (result.isPaid) {
            setIsVerifyingPayment(false);
            setPaymentVerifyStatus('success');

            const token = localStorage.getItem('maxy_access_token');
            if (token) {
              fetchUserProfile(token).then((res) => {
                if (res.success && res.data) {
                  const sub = res.data.subscription;
                  const user = res.data.user;
                  const resolved = resolveSubscriptionPayload(sub);
                  persistTierCache(resolved, sub?.package_name, user?.name, user?.email);

                  setProgress((prev) => ({
                    ...prev,
                    ...buildSubscriptionPatch(res.data, prev),
                  }));

                  try {
                    confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 }, colors: ['#f59e0b', '#6366f1', '#10b981'] });
                  } catch (_) { /* ignore */ }
                }
              });
            }

            setTimeout(() => setPaymentVerifyStatus(null), 8000);
            return;
          }

          if (pollCount < MAX_POLLS) {
            setTimeout(pollStatus, POLL_INTERVAL_MS);
          } else {
            setIsVerifyingPayment(false);
            setPaymentVerifyStatus('timeout');
            setTimeout(() => setPaymentVerifyStatus(null), 15000);
          }
        };

        setTimeout(pollStatus, 1500);
      }
    }

    // 4. Single-pass URL cleanup: remove processed query parameters cleanly without reload
    const hasHandledParams = Boolean(tokenFromUrl || refreshTokenFromUrl || upgradeParam || paymentParam);
    if (hasHandledParams) {
      ['token', 'refresh_token', 'upgrade', 'tier', 'voucher', 'payment', 'order_id'].forEach((k) => urlParams.delete(k));
      const rest = urlParams.toString();
      window.history.replaceState({}, document.title, window.location.pathname + (rest ? `?${rest}` : ''));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Buka UpgradeModal hanya setelah auth selesai DAN token ada. Saat redirectToLogin token sudah dihapus,
  // jadi niat klaim tidak terpakai sebelum user kembali dari login.
  useEffect(() => {
    if (isAuthValidating) return;
    if (!isLocalDevEnv && !localStorage.getItem('maxy_access_token')) return;

    let pending: { tier: 'tier1' | 'tier2' | null; voucher: string } | null = null;
    try {
      const raw = sessionStorage.getItem('ai_navigator_pending_upgrade');
      if (raw) pending = JSON.parse(raw);
      sessionStorage.removeItem('ai_navigator_pending_upgrade');
    } catch (_) { /* data korup: abaikan */ }
    if (!pending) return;

    setUpgradePrefilledTier(pending.tier);
    setUpgradePrefilledVoucher(pending.voucher || '');
    setUpgradeModalOpen(true);
  }, [isAuthValidating]);


  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('ai_navigator_theme_v3');
      if (saved === 'dark' || saved === 'light') return saved;
 return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
 return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
 }
 });
 const [language, setLanguage] = useState<Language>(() => {
 try {
 return localStorage.getItem('ai_navigator_language_v1') === 'en' ? 'en' : 'id';
 } catch {
 return 'id';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ai_navigator_theme_v3', theme);
    } catch (e) {
      console.error('Failed to save theme preference', e);
    }
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

 const handleToggleLanguage = useCallback(() => {
 setLanguage((prev) => (prev === 'id' ? 'en' : 'id'));
 }, []);

 useEffect(() => {
 document.documentElement.lang = language;
 try {
 localStorage.setItem('ai_navigator_language_v1', language);
 } catch { /* language preference is optional */ }
 }, [language]);

  // Merges a cloud progress record into local state (union / max, never loses local data).
  // Safe to call repeatedly: returns the same state object when the cloud brings nothing new.
  const applyCloudProgress = useCallback((cloudDataRaw: Record<string, unknown>) => {
    const cloudData = { ...(cloudDataRaw as unknown as UserProgress) };
    const cloudRecord = cloudData as unknown as Record<string, unknown>;
    // Subscription fields come from /auth/me only, never from the progress record.
    for (const key of ['userTier', 'tier', 'maxAllowedModuleId', 'paidTiers', 'hasTier1', 'hasTier2', 'packageName', 'subscriptionExpiredAt']) {
      delete cloudRecord[key];
    }

    // Pure merge: no ref/localStorage writes, so it is safe as a React state updater (StrictMode double-invoke, concurrent rendering).
    const mergeInto = (prev: UserProgress): UserProgress => {
      const cloudModules = Array.isArray(cloudData.completedModules) ? cloudData.completedModules : [];
      const prevModules = Array.isArray(prev.completedModules) ? prev.completedModules : [];
      const mergedCompletedModules = Array.from(new Set([...prevModules, ...cloudModules])).sort((a, b) => a - b);

      const mergedUnlockedBadges = Array.from(new Set([
        ...(Array.isArray(prev.unlockedBadges) ? prev.unlockedBadges : []),
        ...(Array.isArray(cloudData.unlockedBadges) ? cloudData.unlockedBadges : [])
      ]));

      const cloudChests = Array.isArray(cloudData.openedChests) ? cloudData.openedChests : [];
      const prevChests = Array.isArray(prev.openedChests) ? prev.openedChests : [];
      let standaloneChests: number[] = [];
      try {
        const s = localStorage.getItem('ai_navigator_opened_chests');
        if (s) {
          const parsedS = JSON.parse(s);
          if (Array.isArray(parsedS)) standaloneChests = parsedS;
        }
      } catch (_) {}
      const mergedOpenedChests = Array.from(new Set([...cloudChests, ...prevChests, ...standaloneChests])).sort((a, b) => a - b);

      const mergedCompletedCheckpoints = Array.from(new Set([
        ...(Array.isArray(prev.completedCheckpoints) ? prev.completedCheckpoints : []),
        ...(Array.isArray(cloudData.completedCheckpoints) ? cloudData.completedCheckpoints : [])
      ]));

      const mergedModuleScores: Record<number, number> = normalizeModuleScores(prev.moduleScores);
      if (cloudData.moduleScores && typeof cloudData.moduleScores === 'object') {
        for (const [k, v] of Object.entries(cloudData.moduleScores as Record<string, number>)) {
          const modId = Number(k);
          const normalized = normalizeModuleScore(Number(v)) ?? 0;
          mergedModuleScores[modId] = Math.max(mergedModuleScores[modId] || 0, normalized);
        }
      }

      const mergedModuleRevisits: Record<number, number> = { ...(prev.moduleRevisits || {}) };
      if (cloudData.moduleRevisits && typeof cloudData.moduleRevisits === 'object') {
        for (const [k, v] of Object.entries(cloudData.moduleRevisits as Record<string, number>)) {
          const modId = Number(k);
          const count = Number(v) || 0;
          mergedModuleRevisits[modId] = Math.max(mergedModuleRevisits[modId] || 0, count);
        }
      }

      const mergedXp = Math.max(Number(prev.xp || 0), Number(cloudData.xp || 0));
      const mergedStreakDays = Math.max(Number(prev.streakDays || 1), Number(cloudData.streakDays || 1));
      const mergedCurrentModuleId = Math.max(Number(prev.currentModuleId || 1), Number(cloudData.currentModuleId || 1));

      const mergedDailyXp: Record<string, number> = { ...(prev.dailyXpHistory || {}) };
      if (cloudData.dailyXpHistory && typeof cloudData.dailyXpHistory === 'object') {
        for (const [d, amount] of Object.entries(cloudData.dailyXpHistory as Record<string, number>)) {
          mergedDailyXp[d] = Math.max(mergedDailyXp[d] || 0, Number(amount) || 0);
        }
      }

      const mergedDailyMins: Record<string, number> = { ...(prev.dailyMinutesHistory || {}) };
      if (cloudData.dailyMinutesHistory && typeof cloudData.dailyMinutesHistory === 'object') {
        for (const [d, mins] of Object.entries(cloudData.dailyMinutesHistory as Record<string, number>)) {
          mergedDailyMins[d] = Math.max(mergedDailyMins[d] || 0, Number(mins) || 0);
        }
      }

      const noteMap = new Map<string, UserLearningNote>();
      const prevNotes = Array.isArray(prev.learningNotes) ? prev.learningNotes : [];
      const cloudNotes = Array.isArray(cloudData.learningNotes) ? cloudData.learningNotes : [];
      [...prevNotes, ...cloudNotes].forEach((note) => {
        if (!note || typeof note.id !== 'string') return;
        const existing = noteMap.get(note.id);
        if (!existing || new Date(note.updatedAt || 0).getTime() >= new Date(existing.updatedAt || 0).getTime()) {
          noteMap.set(note.id, note);
        }
      });
      const mergedLearningNotes = Array.from(noteMap.values());

      const mergeTimestampMap = <T extends { updatedAt?: string }>(
        localRec?: Record<number, T>,
        cloudRec?: Record<number, T>
      ): Record<number, T> | undefined => {
        if (!localRec && !cloudRec) return undefined;
        const out: Record<number, T> = { ...(cloudRec || {}) };
        for (const [k, v] of Object.entries(localRec || {})) {
          const id = Number(k);
          const existing = out[id];
          const vTime = new Date(v?.updatedAt || 0).getTime() || 0;
          const eTime = new Date(existing?.updatedAt || 0).getTime() || 0;
          if (!existing || vTime >= eTime) out[id] = v;
        }
        return Object.keys(out).length > 0 ? out : undefined;
      };

      const mergedQuizDrafts = mergeTimestampMap(prev.quizDrafts, cloudData.quizDrafts);
      const mergedPracticeDrafts = mergeTimestampMap(prev.practiceDrafts, cloudData.practiceDrafts);
      const mergedOverviewDrafts = mergeTimestampMap(prev.overviewDrafts, cloudData.overviewDrafts);

      const serverName = typeof cloudData.userName === 'string' ? cloudData.userName.trim() : '';

      const patch = {
        // Identity follows the Maxy account, not the local copy
        userPhone: cloudData.userPhone || prev.userPhone,
        userInstitution: cloudData.userInstitution || prev.userInstitution,
        certName: serverName || cloudData.certName || prev.certName,
        ...(serverName ? { userName: serverName } : {}),
        completedModules: mergedCompletedModules,
        unlockedBadges: mergedUnlockedBadges,
        completedCheckpoints: mergedCompletedCheckpoints,
        openedChests: mergedOpenedChests,
        moduleScores: mergedModuleScores,
        moduleRevisits: mergedModuleRevisits,
        learningNotes: mergedLearningNotes,
        ...(mergedQuizDrafts ? { quizDrafts: mergedQuizDrafts } : {}),
        ...(mergedPracticeDrafts ? { practiceDrafts: mergedPracticeDrafts } : {}),
        ...(mergedOverviewDrafts ? { overviewDrafts: mergedOverviewDrafts } : {}),
        ...(cloudData.capstoneSubmission && !prev.capstoneSubmission
          ? {
              capstoneSubmission: cloudData.capstoneSubmission,
              capstoneTitle: prev.capstoneTitle || cloudData.capstoneTitle || cloudData.capstoneSubmission.title,
              capstoneUrl: prev.capstoneUrl || cloudData.capstoneUrl || cloudData.capstoneSubmission.capstoneUrl,
            }
          : {}),
        dailyXpHistory: mergedDailyXp,
        dailyMinutesHistory: mergedDailyMins,
        xp: mergedXp,
        streakDays: mergedStreakDays,
        currentModuleId: mergedCurrentModuleId,
      };

      // Nothing new from the cloud: keep the same reference to avoid a re-render and a redundant save.
      const prevRecord = prev as unknown as Record<string, unknown>;
      const unchanged = (Object.keys(patch) as Array<keyof typeof patch>).every(
        (k) => JSON.stringify(prevRecord[k]) === JSON.stringify(patch[k])
      );
      if (unchanged) return prev;
      return { ...prev, ...patch };
    };

    const serverNameRaw = typeof cloudData.userName === 'string' ? cloudData.userName.trim() : '';
    if (serverNameRaw) {
      try { localStorage.setItem('maxy_user_name', serverNameRaw); } catch (_) {}
    }

    // Cloud-provided sections count as already synced. Updated here, outside the updater;
    // sections the learner has pending edits for stay dirty. localStorage is persisted by the debounced save effect.
    const mergedFp = computeSectionFingerprints(mergeInto(progressRef.current), MODULES_DATA.length);
    for (const [secKey, fp] of Object.entries(mergedFp)) {
      if (!dirtySectionsRef.current.has(secKey)) {
        syncedFingerprintsRef.current[secKey] = fp;
      }
    }

    setProgress((prev) => mergeInto(prev));
  }, []);

  // Auth Guard: Sync user profile & active tier subscription from API Gateway api.maxy.academy
  useEffect(() => {
    const token = localStorage.getItem('maxy_access_token');

    const getLandingUrl = () => {
      let returnUrl = window.location.href;
      try {
        const pending = sessionStorage.getItem('ai_navigator_pending_upgrade');
        if (pending) {
          const { tier, voucher } = JSON.parse(pending);
          const u = new URL(window.location.href);
          u.searchParams.set('upgrade', 'true');
          if (tier) u.searchParams.set('tier', tier);
          if (voucher) u.searchParams.set('voucher', voucher);
          returnUrl = u.toString();
        }
      } catch (_) { /* ignore */ }
      return `https://ainavigator.maxy.academy?login=true&redirect=${encodeURIComponent(returnUrl)}`;
    };

    // Expired session: drop only the tokens. Local progress and the cached email stay,
    // so the same learner gets everything back after login; a different account is
    // detected by email on return (token-from-URL handler) and cleared there.
    const redirectToLogin = () => {
      if (!isLocalDevEnv) {
        localStorage.removeItem('maxy_access_token');
        localStorage.removeItem('maxy_refresh_token');
        setIsAuthValidating(false);
        window.location.href = getLandingUrl();
      } else {
        setIsAuthValidating(false);
      }
    };

    if (!token) {
      if (!isLocalDevEnv) {
        redirectToLogin();
        return;
      }
      loadCloudProgress()
        .then((cloudDataRaw) => {
          if (cloudDataRaw) applyCloudProgress(cloudDataRaw);
          const nowTs = Date.now();
          setGlobalLastSyncedAt((prevTs) => prevTs ?? nowTs);
          if (dirtyRef.current && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
            void syncNowRef.current(false, 'reconnect');
          }
        })
        .catch(() => {})
        .finally(() => {
          setIsCloudProgressLoaded(true);
          setIsAuthValidating(false);
        });
      return;
    }

    // Safety fallback: ensure loading screen clears promptly even if network is slow/offline
    const safetyTimeout = setTimeout(() => {
      setIsCloudProgressLoaded(true);
      setIsAuthValidating(false);
    }, 1200);

    // 1. Fetch Cloud Progress independently & apply immediately
    loadCloudProgress(token)
      .then((cloudDataRaw) => {
        if (cloudDataRaw) applyCloudProgress(cloudDataRaw);
        const nowTs = Date.now();
        setGlobalLastSyncedAt((prevTs) => prevTs ?? nowTs);
        if (dirtyRef.current && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
          void syncNowRef.current(false, 'reconnect');
        }
      })
      .catch((err) => console.warn('loadCloudProgress non-critical error:', err))
      .finally(() => {
        setIsCloudProgressLoaded(true);
        clearTimeout(safetyTimeout);
      });

    // 2. Fetch User Profile & Subscription in parallel
    fetchUserProfile(token)
      .then((res) => {
        if (res && res.success && res.data) {
          const sub = res.data.subscription;
          const user = res.data.user;
          const resolved = resolveSubscriptionPayload(sub);
          const resolvedName = user?.name || user?.nickname || user?.email || undefined;
          const resolvedEmail = user?.email || undefined;
          persistTierCache(resolved, sub?.package_name, resolvedName, resolvedEmail);

          setProgress((prev) => ({
            ...prev,
            ...buildSubscriptionPatch(res.data, prev),
          }));
        } else if (res?.status === 401) {
          redirectToLogin();
        }
      })
      .catch((err) => console.warn('fetchUserProfile non-critical error:', err))
      .finally(() => {
        setIsAuthValidating(false);
      });
  }, []);

  const handleLogout = async () => {
    // Unsynced progress (offline / failed save) would be wiped below: give it one short chance to reach the cloud first.
    if (dirtyRef.current && canSyncWithCloud()) {
      const saved = await Promise.race([syncNowRef.current(false, 'manual'), new Promise<boolean>((r) => setTimeout(() => r(false), 3000))]).catch(() => false);
      if (!saved && !window.confirm('Progres terbaru belum tersimpan ke server (koneksi bermasalah). Jika keluar sekarang, progres itu akan hilang. Tetap keluar?')) return;
    }
    localStorage.removeItem('maxy_access_token');
    localStorage.removeItem('maxy_refresh_token');
    wipeLocalAccountData();
    sessionStorage.clear();

    const isLocalDev = typeof window !== 'undefined' && (
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname.startsWith('192.168.') ||
      window.location.hostname.startsWith('10.')
    );
    if (isLocalDev) {
      window.location.reload();
      return;
    }
    const target = 'https://ainavigator.maxy.academy';
    window.location.href = target;
  };

  // Floating XP Notifications State
  const [floatingXpItems, setFloatingXpItems] = useState<FloatingXpItem[]>([]);

  const addFloatingXp = (amount: number, label: string, type: FloatingXpItem['type']) => {
    const newItem: FloatingXpItem = {
      id: `${Date.now()}-${Math.random()}`,
      amount,
      label,
      type,
    };
    setFloatingXpItems((prev) => [...prev, newItem]);
  };

  const handleDismissFloatingXp = (id: string) => {
    setFloatingXpItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Startup streak check: if last completed date is older than yesterday, reset streakDays = 1
  useEffect(() => {
    if (progress.lastCompletedDate) {
      const todayStr = getLocalDateString();
      const diff = getDaysDifference(progress.lastCompletedDate, todayStr);
      if (diff > 1 && progress.streakDays !== 1) {
        setProgress((prev) => ({
          ...prev,
          streakDays: 1,
        }));
      }
    }
  }, []);

  // Check and unlock new badges automatically when milestones are hit
  useEffect(() => {
    const currentlyUnlocked = progress.unlockedBadges || [];
    const newlyUnlockedIds: string[] = [];

    BADGES_LIST.forEach((badge) => {
      if (!currentlyUnlocked.includes(badge.id)) {
        if (badge.checkUnlocked(progress, MODULES_DATA.length)) {
          newlyUnlockedIds.push(badge.id);
        }
      }
    });

    if (newlyUnlockedIds.length > 0) {
      setProgress((prev) => ({
        ...prev,
        unlockedBadges: [...(prev.unlockedBadges || []), ...newlyUnlockedIds],
      }));
    }
  }, [
    progress.completedModules,
    progress.moduleScores,
    progress.streakDays,
    progress.xp,
    progress.completedCheckpoints,
    progress.dailyMinutesHistory,
  ]);

  const progressRef = useRef(progress);
  progressRef.current = progress;
  const languageRef = useRef(language);
  languageRef.current = language;
  const lastSavedLocalRef = useRef<string>('');

  // --- Cloud sync state: per-section dirty tracking + 2.5s debounce + offline/retry + toasts ---
  const initialSyncState = useMemo(() => {
    const persisted = loadPersistedSyncMeta();
    const initialFp = computeSectionFingerprints(progress, MODULES_DATA.length);
    if (persisted && Object.keys(persisted.syncedFingerprints).length > 0) {
      const mergedSyncedFp = { ...initialFp, ...persisted.syncedFingerprints };
      const initialDirty = diffDirtySections(initialFp, mergedSyncedFp);
      return {
        syncedFp: mergedSyncedFp,
        dirty: initialDirty,
        globalLastSyncedAt: persisted.globalLastSyncedAt,
        sectionSyncedAt: persisted.sectionSyncedAt,
      };
    }
    return {
      syncedFp: initialFp,
      dirty: [] as string[],
      globalLastSyncedAt: null as number | null,
      sectionSyncedAt: {} as Record<string, number>,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const syncedFingerprintsRef = useRef<Record<string, string>>(initialSyncState.syncedFp);
  const [dirtySections, setDirtySections] = useState<Set<string>>(() => new Set(initialSyncState.dirty));
  const dirtySectionsRef = useRef<Set<string>>(dirtySections);
  dirtySectionsRef.current = dirtySections;

  const [savingSections, setSavingSections] = useState<Set<string>>(() => new Set());
  const [failedSections, setFailedSections] = useState<Set<string>>(() => new Set());
  const [isManualSyncing, setIsManualSyncing] = useState(false);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine !== false : true
  );
  const [globalLastSyncedAt, setGlobalLastSyncedAt] = useState<number | null>(
    initialSyncState.globalLastSyncedAt
  );
  const [sectionSyncedAt, setSectionSyncedAt] = useState<Record<string, number>>(
    initialSyncState.sectionSyncedAt
  );
  const sectionSyncedAtRef = useRef(sectionSyncedAt);
  sectionSyncedAtRef.current = sectionSyncedAt;
  const globalLastSyncedAtRef = useRef(globalLastSyncedAt);
  globalLastSyncedAtRef.current = globalLastSyncedAt;

  const [syncToast, setSyncToast] = useState<SyncToastData | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showSyncToast = useCallback((variant: SyncToastData['variant'], title: string, message: string) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setSyncToast({ id: Date.now(), variant, title, message });
    toastTimerRef.current = setTimeout(() => {
      setSyncToast(null);
      toastTimerRef.current = null;
    }, variant === 'error' ? 7500 : 4500);
  }, []);

  const dismissSyncToast = useCallback(() => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setSyncToast(null);
  }, []);

  const [syncStatus, setSyncStatus] = useState<SyncStatus>('idle');
  const dirtyRef = useRef(initialSyncState.dirty.length > 0);
  const syncSeqRef = useRef(0);
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastCloudRefetchRef = useRef<number>(Date.now());
  const lastFlushRef = useRef(0);
  type SyncSource = 'auto' | 'manual' | 'reconnect' | 'retry';
  const syncNowRef = useRef<(pullFirst: boolean, source?: SyncSource) => Promise<boolean>>(async () => false);

  const clearRetryTimer = useCallback(() => {
    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
      retryTimerRef.current = null;
    }
  }, []);

  const clearAutoSaveTimer = useCallback(() => {
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
      autoSaveTimerRef.current = null;
    }
  }, []);

  // Single place that resets the "Menyimpan…" UI; keeps the same Set reference when already empty (no extra render).
  const clearSavingUi = useCallback(() => {
    setSavingSections((prev) => (prev.size === 0 ? prev : new Set()));
    setIsManualSyncing(false);
  }, []);

  const syncNow = useCallback(async (pullFirst: boolean, source: SyncSource = 'auto'): Promise<boolean> => {
    const en = languageRef.current === 'en';
    const onlineNow = typeof navigator === 'undefined' || navigator.onLine !== false;
    if (!onlineNow) {
      clearSavingUi();
      setIsOnline(false);
      setSyncStatus('offline');
      if (source === 'manual' || source === 'retry') {
        showSyncToast(
          'error',
          en ? 'You are offline' : 'Perangkat sedang offline',
          en
            ? 'Your work is saved locally in this browser and will sync automatically when you reconnect.'
            : 'Pekerjaan Anda tersimpan aman di perangkat ini dan otomatis disinkronkan saat internet kembali aktif.'
        );
      }
      return false;
    }

    const token = typeof window !== 'undefined' ? (localStorage.getItem('maxy_access_token') || undefined) : undefined;
    if (!canSyncWithCloud(token)) {
      clearSavingUi();
      if (source === 'manual' || source === 'retry') {
        showSyncToast(
          'error',
          en ? 'Cloud session unavailable' : 'Sesi cloud belum aktif',
          en
            ? 'Changes remain saved locally in your browser.'
            : 'Perubahan tetap tersimpan aman di browser ini.'
        );
      }
      return false;
    }

    const sendingProgress = progressRef.current;
    const sentFp = computeSectionFingerprints(sendingProgress, MODULES_DATA.length);
    const targetSections = diffDirtySections(sentFp, syncedFingerprintsRef.current);

    // Nothing dirty and no pull requested: no empty POST and no phantom "general" saving state.
    // Returns before claiming a sequence number, so an in-flight sync keeps ownership of the UI state.
    if (targetSections.length === 0 && !pullFirst && source === 'auto') {
      clearAutoSaveTimer();
      dirtyRef.current = false;
      setSyncStatus((prev) => (prev === 'syncing' ? prev : 'synced'));
      return true;
    }

    clearAutoSaveTimer();
    const seq = ++syncSeqRef.current;
    let hardTimeoutId: ReturnType<typeof setTimeout> | null = null;

    try {
      setSyncStatus('syncing');
      if (source === 'manual' || source === 'retry') setIsManualSyncing(true);
      setSavingSections(new Set(targetSections.length > 0 ? targetSections : ['general']));

      const startedAt = Date.now();
      const work = (async () => {
        let cloud: Record<string, unknown> | null = null;
        if (pullFirst) {
          cloud = await loadCloudProgress(token);
          if (cloud) applyCloudProgress(cloud);
        }
        const local = progressRef.current as unknown as Record<string, unknown>;
        return saveCloudProgress(token, cloud ? mergeProgress(local, cloud) : local);
      })().catch(() => false);
      // Hard cap so "Menyimpan…" never spins for minutes on a slow network; the retry timer picks it up again.
      const ok = await Promise.race([
        work,
        new Promise<boolean>((resolve) => {
          hardTimeoutId = setTimeout(() => resolve(false), SYNC_HARD_TIMEOUT_MS);
        }),
      ]);
      console.info(`[CloudSync] ${source} ${ok ? 'saved' : 'failed'} in ${Date.now() - startedAt} ms`);

      if (ok) {
        const nowTs = Date.now();
        const nextSyncedFp = { ...syncedFingerprintsRef.current, ...sentFp };
        syncedFingerprintsRef.current = nextSyncedFp;

        const nextSectionTimes = { ...sectionSyncedAtRef.current };
        const touched = targetSections.length > 0 ? targetSections : ['general'];
        for (const sec of touched) {
          nextSectionTimes[sec] = nowTs;
        }

        if (seq === syncSeqRef.current) {
          const latestFp = computeSectionFingerprints(progressRef.current, MODULES_DATA.length);
          const remainingDirty = diffDirtySections(latestFp, syncedFingerprintsRef.current);
          dirtyRef.current = remainingDirty.length > 0;
          setDirtySections(new Set(remainingDirty));
          setFailedSections(new Set());
          setSectionSyncedAt(nextSectionTimes);
          setGlobalLastSyncedAt(nowTs);
          savePersistedSyncMeta({
            globalLastSyncedAt: nowTs,
            sectionSyncedAt: nextSectionTimes,
            syncedFingerprints: syncedFingerprintsRef.current,
          });
          retryCountRef.current = 0;
          clearRetryTimer();
          setSyncStatus(remainingDirty.length > 0 ? 'unsynced' : 'synced');

          const timeLabel = formatSyncTime(nowTs);
          if (source === 'manual') {
            showSyncToast(
              'success',
              en ? 'Saved to cloud' : 'Berhasil disimpan ke cloud',
              en
                ? `All sections synced at ${timeLabel}.`
                : `Seluruh pekerjaan berhasil disinkronkan pukul ${timeLabel}.`
            );
          } else if (source === 'retry') {
            showSyncToast(
              'success',
              en ? 'Sync recovered' : 'Sinkronisasi berhasil',
              en
                ? `Pending changes saved to cloud at ${timeLabel}.`
                : `Perubahan tertunda berhasil disimpan ke cloud pukul ${timeLabel}.`
            );
          } else if (source === 'reconnect' && targetSections.length > 0) {
            showSyncToast(
              'success',
              en ? 'Back online · Synced' : 'Kembali online · Tersinkron',
              en
                ? `Offline changes synced to cloud at ${timeLabel}.`
                : `Perubahan saat offline berhasil disinkronkan pukul ${timeLabel}.`
            );
          }
        }
        return true;
      }

      // A newer sync owns the UI state now; it will clear it itself.
      if (seq !== syncSeqRef.current) return false;

      const offlineAfter = typeof navigator !== 'undefined' && navigator.onLine === false;
      if (offlineAfter) setIsOnline(false);

      // Only stay "dirty" when something is actually pending; never flag a clean state as dirty.
      dirtyRef.current = targetSections.length > 0 || dirtySectionsRef.current.size > 0;
      const failedTargets = targetSections.length > 0 ? targetSections : Array.from(dirtySectionsRef.current);
      if (!offlineAfter) {
        setFailedSections(new Set(failedTargets.length > 0 ? failedTargets : ['general']));
      }
      setSyncStatus(offlineAfter ? 'offline' : 'unsynced');

      if (source === 'manual' || source === 'retry') {
        showSyncToast(
          'error',
          offlineAfter
            ? en
              ? 'You are offline'
              : 'Koneksi terputus (Offline)'
            : en
            ? 'Cloud sync failed'
            : 'Gagal sinkron ke cloud',
          en
            ? 'Your changes are safely stored on this device. You can retry anytime.'
            : 'Perubahan Anda tetap tersimpan aman di perangkat ini dan dapat dicoba ulang.'
        );
      }

      if (dirtyRef.current && !offlineAfter && !retryTimerRef.current && retryCountRef.current < SYNC_RETRY_DELAYS_MS.length) {
        const delay = SYNC_RETRY_DELAYS_MS[retryCountRef.current++];
        retryTimerRef.current = setTimeout(() => {
          retryTimerRef.current = null;
          void syncNowRef.current(true, 'auto');
        }, delay);
      }
      return false;
    } finally {
      if (hardTimeoutId) clearTimeout(hardTimeoutId);
      // Deterministic cleanup for every exit path (success, timeout, error, throw): only the latest sync owns the UI state.
      if (seq === syncSeqRef.current) clearSavingUi();
    }
  }, [applyCloudProgress, clearAutoSaveTimer, clearRetryTimer, clearSavingUi, showSyncToast]);
  syncNowRef.current = syncNow;

  const triggerManualSync = useCallback(async (): Promise<boolean> => {
    retryCountRef.current = 0;
    clearRetryTimer();
    clearAutoSaveTimer();
    return syncNow(true, 'manual');
  }, [syncNow, clearRetryTimer, clearAutoSaveTimer]);

  const retryManualSync = useCallback(async (): Promise<boolean> => {
    retryCountRef.current = 0;
    clearRetryTimer();
    clearAutoSaveTimer();
    return syncNow(true, 'retry');
  }, [syncNow, clearRetryTimer, clearAutoSaveTimer]);

  // Pull the latest cloud progress when the tab/app becomes active again (phone -> laptop),
  // and push pending changes automatically as soon as the connection is back.
  useEffect(() => {
    const refetchOnResume = async (fromOnlineEvent = false) => {
      const token = localStorage.getItem('maxy_access_token') || undefined;
      if (!canSyncWithCloud(token)) return;
      if (typeof document !== 'undefined' && document.visibilityState === 'hidden' && !fromOnlineEvent) return;
      const now = Date.now();
      if (!dirtyRef.current && !fromOnlineEvent && now - lastCloudRefetchRef.current < CLOUD_REFETCH_THROTTLE_MS) return;
      lastCloudRefetchRef.current = now;

      // Only push when there is something to push; iOS fires online/focus often and a forced pull+save each time disrupts work.
      if (dirtyRef.current) {
        retryCountRef.current = 0;
        clearRetryTimer();
        await syncNowRef.current(true, fromOnlineEvent ? 'reconnect' : 'auto');
        return;
      }
      const cloud = await loadCloudProgress(token);
      if (cloud) applyCloudProgress(cloud);
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') void refetchOnResume(false);
    };
    const handleFocus = () => { void refetchOnResume(false); };
    const handleOnline = () => {
      setIsOnline(true);
      void refetchOnResume(true);
    };
    const handleOffline = () => {
      setIsOnline(false);
      clearRetryTimer();
      clearAutoSaveTimer();
      setSavingSections(new Set());
      setIsManualSyncing(false);
      setSyncStatus('offline');
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('focus', handleFocus);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [applyCloudProgress, clearAutoSaveTimer, clearRetryTimer]);

  useEffect(() => () => {
    clearRetryTimer();
    clearAutoSaveTimer();
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
  }, [clearRetryTimer, clearAutoSaveTimer]);

  // Unload, pagehide & visibility change listener: warn beforeunload if unsynced changes remain,
  // and attempt immediate keepalive flush when leaving/hiding tab.
  useEffect(() => {
    const handleFlushSync = () => {
      const token = typeof window !== 'undefined' ? (localStorage.getItem('maxy_access_token') || undefined) : undefined;
      if (!canSyncWithCloud(token) || !progressRef.current) return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      const now = Date.now();
      if (now - lastFlushRef.current < 1000) return;
      lastFlushRef.current = now;
      saveCloudProgress(token, progressRef.current as unknown as Record<string, unknown>, { keepalive: true })
        .then((ok) => { if (!ok) dirtyRef.current = true; })
        .catch(() => { dirtyRef.current = true; });
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      const hasUnsynced = shouldBlockBeforeUnload(dirtySectionsRef.current.size);
      handleFlushSync();
      if (hasUnsynced) {
        e.preventDefault();
        e.returnValue = '';
        return '';
      }
      return undefined;
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && dirtyRef.current) {
        handleFlushSync();
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handleFlushSync);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handleFlushSync);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Serializes + writes progress to localStorage. Writes STORAGE_KEY, BACKUP_KEY and the sync meta only when the
  // serialized payload really changed, so repeated calls (debounce, flush) cost one stringify and no storage I/O.
  const persistLocalProgress = useCallback((p: UserProgress) => {
    try {
      const cleanLocal = { ...p } as Record<string, unknown>;
      delete cleanLocal.userTier;
      delete cleanLocal.tier;
      delete cleanLocal.maxAllowedModuleId;
      delete cleanLocal.paidTiers;
      delete cleanLocal.hasTier1;
      delete cleanLocal.hasTier2;
      delete cleanLocal.packageName;
      delete cleanLocal.subscriptionExpiredAt;
      delete cleanLocal.userName;
      delete cleanLocal.userEmail;

      const serializedLocal = JSON.stringify(cleanLocal);
      if (serializedLocal === lastSavedLocalRef.current) return;
      lastSavedLocalRef.current = serializedLocal;
      localStorage.setItem(STORAGE_KEY, serializedLocal);
      if (Array.isArray(p.completedModules) && p.completedModules.length > 0) {
        localStorage.setItem(BACKUP_KEY, serializedLocal);
      }
      savePersistedSyncMeta({
        globalLastSyncedAt: globalLastSyncedAtRef.current,
        sectionSyncedAt: sectionSyncedAtRef.current,
        syncedFingerprints: syncedFingerprintsRef.current,
      });
    } catch (e: unknown) {
      const err = e as { name?: string; code?: number };
      if (err?.name === 'QuotaExceededError' || err?.code === 22) {
        try {
          const keysToPrune = ['notion_ai_state', 'ai_navigator_flashcards_confidence_v1'];
          keysToPrune.forEach((k) => localStorage.removeItem(k));
          const essential = {
            completedModules: p.completedModules,
            currentModuleId: p.currentModuleId,
            moduleScores: p.moduleScores,
            xp: p.xp,
            streakDays: p.streakDays,
            unlockedBadges: p.unlockedBadges,
            hasSeenCertPopup: p.hasSeenCertPopup,
            learningNotes: p.learningNotes,
            capstoneSubmission: p.capstoneSubmission,
          };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(essential));
          if (Array.isArray(p.completedModules) && p.completedModules.length > 0) {
            localStorage.setItem(BACKUP_KEY, JSON.stringify(essential));
          }
        } catch (_) {}
      }
    }
  }, []);

  // Synchronous flush when the tab is hidden/closed, so the debounce window can never lose data.
  useEffect(() => {
    const flushLocal = () => persistLocalProgress(progressRef.current);
    const handleHidden = () => {
      if (document.visibilityState === 'hidden') flushLocal();
    };
    window.addEventListener('beforeunload', flushLocal);
    window.addEventListener('pagehide', flushLocal);
    document.addEventListener('visibilitychange', handleHidden);
    return () => {
      window.removeEventListener('beforeunload', flushLocal);
      window.removeEventListener('pagehide', flushLocal);
      document.removeEventListener('visibilitychange', handleHidden);
      flushLocal();
    };
  }, [persistLocalProgress]);

  // Debounced (350ms) local persistence + section fingerprints + dirty tracking, then the 2.5s cloud auto-save
  // (belum tersimpan -> menyimpan -> tersimpan). Rapid progress changes only cost one pass after the burst.
  useEffect(() => {
    const localTimer = setTimeout(() => {
      const current = progressRef.current;
      persistLocalProgress(current);

      const currentFp = computeSectionFingerprints(current, MODULES_DATA.length);
      const nextDirty = diffDirtySections(currentFp, syncedFingerprintsRef.current);
      const nextDirtySet = new Set(nextDirty);
      dirtyRef.current = nextDirty.length > 0;
      setDirtySections((prev) => {
        if (prev.size === nextDirtySet.size && nextDirty.every((k) => prev.has(k))) return prev;
        return nextDirtySet;
      });
      // Fresh user edits transition failed sections back into 'unsaved' ahead of the new debounce attempt
      setFailedSections((prev) => {
        if (prev.size === 0) return prev;
        return new Set();
      });

      if (nextDirty.length === 0) {
        setSyncStatus((prev) => (prev === 'syncing' ? prev : isOnline ? 'synced' : 'offline'));
        return;
      }

      setSyncStatus((prev) => (prev === 'syncing' ? prev : isOnline ? 'unsynced' : 'offline'));
      const token = typeof window !== 'undefined' ? (localStorage.getItem('maxy_access_token') || undefined) : undefined;
      if (!isOnline || !canSyncWithCloud(token)) return;

      if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
      autoSaveTimerRef.current = setTimeout(() => {
        autoSaveTimerRef.current = null;
        retryCountRef.current = 0;
        clearRetryTimer();
        void syncNow(false, 'auto');
      }, AUTO_SAVE_DEBOUNCE_MS);
    }, LOCAL_PERSIST_DEBOUNCE_MS);

    return () => {
      clearTimeout(localTimer);
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
        autoSaveTimerRef.current = null;
      }
    };
  }, [progress, isOnline, syncNow, clearRetryTimer, persistLocalProgress]);

  const cloudSyncContextValue = useMemo(() => {
    const baseCtx = {
      dirtySet: dirtySections,
      savingSet: savingSections,
      failedSet: failedSections,
      isOnline,
      sectionSyncedAt,
      globalLastSyncedAt,
    };
    const summary = deriveGlobalSyncSummary({
      ...baseCtx,
      totalModules: MODULES_DATA.length,
      isManualSyncing,
    });
    return {
      summary,
      isOnline,
      isSyncing: isManualSyncing || savingSections.size > 0,
      getSectionStatus: (sectionId: SyncSectionId) => deriveSectionStatus({ ...baseCtx, sectionId }),
      getModuleStatus: (modId: number) => deriveModuleAggregateStatus(modId, baseCtx),
      manualSync: triggerManualSync,
      retrySync: retryManualSync,
    };
  }, [
    dirtySections,
    savingSections,
    failedSections,
    isOnline,
    sectionSyncedAt,
    globalLastSyncedAt,
    isManualSyncing,
    triggerManualSync,
    retryManualSync,
  ]);

  const handleSelectModule = useCallback((moduleId: number) => {
    if (!isLocalDevEnv && progress.isExpired && progress.userTier !== 'free') {
      setExpiredModalOpen(true);
      return;
    }
    if (!canAccessModule(moduleId)) {
      setTargetUpgradeModuleId(moduleId);
      setUpgradeModalOpen(true);
      return;
    }
    const isUnlocked =
      isLocalDevEnv ||
      moduleId <= 1 ||
      progress.completedModules.includes(moduleId) ||
      progress.completedModules.includes(moduleId - 1);
    if (!isUnlocked) {
      setAppNotice({
        title: language === 'en' ? `Module ${moduleId} Locked` : `Modul ${moduleId} Belum Terbuka`,
        message:
          language === 'en'
            ? `Complete Module ${moduleId - 1} quiz first before opening Module ${moduleId}.`
            : `Selesaikan kuis Modul ${moduleId - 1} terlebih dahulu sebelum membuka Modul ${moduleId}.`,
      });
      return;
    }
    setSelectedModuleId(moduleId);
    setProgress((prev) => ({
      ...prev,
      currentModuleId: moduleId,
      activeSection: 'overview',
      moduleRevisits: {
        ...(prev.moduleRevisits || {}),
        [moduleId]: ((prev.moduleRevisits || {})[moduleId] || 0) + 1,
      },
    }));
    setActiveTab('module');
  }, [progress.isExpired, progress.userTier, progress.completedModules, canAccessModule]);

  const handleAwardXp = useCallback((amount: number, label: string) => {
    const todayStr = getLocalDateString();
    setProgress((prev) => {
      const currentHistory = prev.dailyXpHistory || {};
      const currentTodayXp = currentHistory[todayStr] || 0;
      return {
        ...prev,
        xp: prev.xp + amount,
        dailyXpHistory: {
          ...currentHistory,
          [todayStr]: currentTodayXp + amount,
        },
      };
    });
    addFloatingXp(amount, label, 'xp_new');
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#a855f7', '#f59e0b', '#10b981', '#3b82f6'],
      });
    } catch (e) {
      // Ignore
    }
  }, []);

  const handleSectionChange = useCallback((section: 'overview' | 'replica' | 'quiz') => {
    setProgress((prev) => (
      prev.activeSection === section
        ? prev
        : { ...prev, activeSection: section }
    ));
  }, []);

  const handleQuizComplete = (moduleId: number, score: number) => {
    const isAlreadyCompleted = progress.completedModules.includes(moduleId);
    let addedXp = isAlreadyCompleted ? 20 : 100;

    if (isAlreadyCompleted) {
      addFloatingXp(20, 'Pengulangan Kuis Modul', 'xp_repeat');
    } else {
      addFloatingXp(100, 'Modul Selesai!', 'xp_new');
    }

    let newCompleted = progress.completedModules;
    if (!isAlreadyCompleted) {
      newCompleted = [...progress.completedModules, moduleId];

      // Milestone Check: Midpoint (+200 XP bonus)
      const midpoint = Math.floor(MODULES_DATA.length / 2);
      if (newCompleted.length === midpoint || moduleId === midpoint) {
        addedXp += 200;
        setTimeout(() => {
          addFloatingXp(200, 'Milestone Pertengahan Kurikulum!', 'xp_milestone');
        }, 400);
      }

      // Graduation Check: Final completion (+500 XP bonus)
      if (newCompleted.length === MODULES_DATA.length) {
        addedXp += 500;
        setTimeout(() => {
          addFloatingXp(500, 'Bonus Kelulusan Seluruh Modul!', 'xp_graduation');
        }, 800);
      }
    }

    // Calculate Streak & Date logic
    const todayStr = getLocalDateString();
    let newStreak = progress.streakDays || 1;

    if (!progress.lastCompletedDate) {
      newStreak = 1;
    } else {
      const diff = getDaysDifference(progress.lastCompletedDate, todayStr);
      if (diff === 1) {
        // Last completed yesterday -> increment streak
        newStreak = (progress.streakDays || 1) + 1;
      } else if (diff > 1) {
        // Missed > 1 day -> reset streak to 1
        newStreak = 1;
      } else if (diff === 0) {
        // Already completed today -> keep current streak
        newStreak = progress.streakDays || 1;
      }
    }

    setProgress((prev) => {
      const currentHistory = prev.dailyXpHistory || {};
      const currentTodayXp = currentHistory[todayStr] || 0;
      const currentMinHistory = prev.dailyMinutesHistory || {};
      const currentTodayMins = currentMinHistory[todayStr] || 0;
      const moduleEstMins = MODULES_DATA.find((m) => m.id === moduleId)?.estimatedMinutes || 10;

      return {
        ...prev,
        completedModules: newCompleted,
        moduleScores: {
          ...prev.moduleScores,
          [moduleId]: Math.max(
            normalizeModuleScore(prev.moduleScores[moduleId]) ?? 0,
            normalizeModuleScore(score) ?? 0
          ),
        },
        xp: prev.xp + addedXp,
        streakDays: newStreak,
        lastCompletedDate: todayStr,
        dailyXpHistory: {
          ...currentHistory,
          [todayStr]: currentTodayXp + addedXp,
        },
        dailyMinutesHistory: {
          ...currentMinHistory,
          [todayStr]: currentTodayMins + moduleEstMins,
        },
      };
    });

    // Milestone Celebration Check (Tier 1: Module 10, Tier 2: Module 18)
    if (!isAlreadyCompleted) {
      if (moduleId === 10 || newCompleted.length === 10) {
        setTimeout(() => {
          setMilestoneModalState({ isOpen: true, tierCompleted: 'tier1' });
        }, 500);
      } else if (moduleId === 18 || newCompleted.length === 18) {
        setTimeout(() => {
          setMilestoneModalState({ isOpen: true, tierCompleted: 'tier2' });
        }, 500);
      }
    }
  };

  const handleCompleteCheckpoint = (checkpointId: string, xpBonus: number) => {
    if (progressRef.current.completedCheckpoints?.includes(checkpointId)) return;
    const todayStr = getLocalDateString();

    setProgress((prev) => {
      const currentCheckpoints = prev.completedCheckpoints || [];
      if (currentCheckpoints.includes(checkpointId)) return prev;

      const currentHistory = prev.dailyXpHistory || {};
      const currentTodayXp = currentHistory[todayStr] || 0;

      return {
        ...prev,
        xp: prev.xp + xpBonus,
        completedCheckpoints: [...currentCheckpoints, checkpointId],
        dailyXpHistory: {
          ...currentHistory,
          [todayStr]: currentTodayXp + xpBonus,
        },
      };
    });

    addFloatingXp(xpBonus, 'Checkpoint Mid-Module', 'xp_new');
  };

  const handleUpgradeTier = async (selectedTier: 'tier1' | 'tier2', voucherCode?: string, customAmount?: number) => {
    setIsPaymentLoading(true);
    setPaymentLoadingTier(selectedTier);

    try {
      const res = await checkoutUpgrade(selectedTier, customAmount, voucherCode);
      const dataObj = res?.data?.data || res?.data || res;
      const invoiceUrl =
        dataObj?.payment_url ||
        dataObj?.invoice_url ||
        res?.payment_url ||
        res?.invoice_url;

      // Check if order was activated directly for free (100% Discount / Giveaway Voucher)
      const statusLower = String(dataObj?.status || res?.status || '').toLowerCase();
      const isPaidDirectly =
        statusLower === 'paid' ||
        statusLower === 'settled' ||
        statusLower === 'active' ||
        Boolean(dataObj?.is_giveaway || res?.is_giveaway || dataObj?.free_upgrade) ||
        (dataObj?.amount === 0 && (res?.success || res?.status === 200)) ||
        Boolean(res?.success && !invoiceUrl);

      if (isPaidDirectly) {
        // Persist unlocked tier optimistically while confirming from /auth/me
        const activatedResolved = {
          userTier: selectedTier,
          maxAllowedModuleId: selectedTier === 'tier2' ? 18 : 10,
          paidTiers: (selectedTier === 'tier2' ? ['tier1', 'tier2'] : ['tier1']) as UserTier[],
          hasTier1: true,
          hasTier2: selectedTier === 'tier2',
        };
        persistTierCache(activatedResolved, undefined, progressRef.current.userName, progressRef.current.userEmail);
        setProgress((prev) => ({
          ...prev,
          ...activatedResolved,
          isExpired: false,
        }));
        setTargetUpgradeModuleId(null);
        setUpgradeModalOpen(false);
        setPaymentVerifyStatus('success');

        const token = localStorage.getItem('maxy_access_token');
        if (token) {
          fetchUserProfile(token).then((profileRes) => {
            if (profileRes?.success && profileRes?.data) {
              const sub = profileRes.data.subscription;
              const user = profileRes.data.user;
              const resolved = resolveSubscriptionPayload(sub);
              // Keep activated tier if profile endpoint hasn't propagated yet
              const finalResolved =
                selectedTier === 'tier2' && resolved.userTier !== 'tier2'
                  ? activatedResolved
                  : resolved;
              persistTierCache(finalResolved, sub?.package_name, user?.name, user?.email);

              setProgress((prev) => ({
                ...prev,
                ...buildSubscriptionPatch(profileRes.data, prev),
                userTier: finalResolved.userTier,
                maxAllowedModuleId: finalResolved.maxAllowedModuleId,
                paidTiers: finalResolved.paidTiers,
                hasTier1: finalResolved.hasTier1,
                hasTier2: finalResolved.hasTier2,
                isExpired: false,
              }));
            }
          });
        }

        try {
          confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 }, colors: ['#f59e0b', '#6366f1', '#10b981'] });
        } catch (_) { /* ignore */ }

        setTimeout(() => setPaymentVerifyStatus(null), 8000);
        return;
      }

      if (invoiceUrl) {
        // Flush current module/quiz progress synchronously before leaving for Xendit
        try {
          const snapshot = JSON.stringify(progressRef.current);
          localStorage.setItem(STORAGE_KEY, snapshot);
          localStorage.setItem(BACKUP_KEY, snapshot);
          sessionStorage.setItem('ai_navigator_checkout_in_progress', '1');
        } catch (_) { /* ignore */ }
        const token = localStorage.getItem('maxy_access_token');
        if (token) {
          await saveCloudProgress(token, progressRef.current as unknown as Record<string, unknown>, true);
        }
        window.location.href = invoiceUrl;
        return;
      }

      setAppNotice({
        title: language === 'en' ? 'Payment Failed' : 'Pembayaran Belum Berhasil',
        message:
          res?.message ||
          res?.error ||
          (language === 'en'
            ? 'Failed to create payment checkout page. Please try again.'
            : 'Gagal membuat halaman pembayaran. Silakan coba lagi.'),
      });
    } catch (err) {
      console.error('Payment checkout error:', err);
      setAppNotice({
        title: language === 'en' ? 'Transaction Error' : 'Terjadi Kesalahan Transaksi',
        message:
          language === 'en'
            ? 'An error occurred while processing the transaction. Please try again shortly.'
            : 'Terjadi kesalahan saat memproses transaksi. Silakan coba lagi beberapa saat.',
      });
    } finally {
      setIsPaymentLoading(false);
      setPaymentLoadingTier(null);
    }
  };

  const handleSubmitCapstone = useCallback((submission: CapstoneSubmission) => {
    setProgress((prev) => ({
      ...prev,
      capstoneSubmission: submission,
      capstoneTitle: submission.title,
      certTitle: submission.title,
      capstoneUrl: submission.capstoneUrl,
      capstoneStatus: prev.capstoneStatus === 'approved' ? 'approved' : 'submitted',
      capstoneAssignedAt: submission.submittedAt,
      certName: submission.name,
      certEmail: submission.email,
      certRequested: true,
    }));
    setTimeout(() => {
      void syncNowRef.current(false, 'manual');
    }, 0);
    setCapstoneModalOpen(false);
    addFloatingXp(500, 'Capstone Project Berhasil Disimpan!', 'xp_graduation');
    setTimeout(() => {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.5 },
        colors: ['#f59e0b', '#6366f1', '#10b981', '#ec4899'],
      });
    }, 150);
  }, []);

  const handleSaveCertDetails = useCallback((
    name: string,
    email: string,
    phone?: string,
    institution?: string,
    certUuid?: string,
    certNumber?: string,
    certType?: 'capstone' | 'completion'
  ) => {
    setProgress((prev) => {
      const isCapstone = certType === 'capstone';
      return {
        ...prev,
        certName: name,
        certEmail: email,
        userName: name,
        userEmail: email,
        userPhone: phone || prev.userPhone || prev.certPhone || undefined,
        userInstitution: institution || prev.userInstitution || prev.certInstitution || undefined,
        certPhone: phone || prev.certPhone || undefined,
        certInstitution: institution || prev.certInstitution || undefined,
        certRequested: true,
        ...(isCapstone
          ? {
            capstoneCertUuid: certUuid || prev.capstoneCertUuid || undefined,
            capstoneCertNumber: certNumber || prev.capstoneCertNumber || undefined,
          }
          : {
            completionCertUuid: certUuid || prev.completionCertUuid || prev.certUuid || undefined,
            completionCertNumber: certNumber || prev.completionCertNumber || prev.certNumber || undefined,
            certUuid: certUuid || prev.certUuid || undefined,
            certNumber: certNumber || prev.certNumber || undefined,
          }),
      };
    });
  }, []);

  const handleUpdateQuizDraft = useCallback((moduleId: number, draft: QuizDraftRecord) => {
    setProgress((prev) => {
      const existing = prev.quizDrafts?.[moduleId];
      if (
        existing &&
        JSON.stringify(existing.selectedAnswers) === JSON.stringify(draft.selectedAnswers) &&
        JSON.stringify(existing.dragAnswers) === JSON.stringify(draft.dragAnswers)
      ) {
        return prev;
      }
      return {
        ...prev,
        quizDrafts: {
          ...(prev.quizDrafts || {}),
          [moduleId]: draft,
        },
      };
    });
  }, []);

  const handleUpdatePracticeDraft = useCallback((moduleId: number, draft: PracticeDraftRecord) => {
    setProgress((prev) => {
      const existing = prev.practiceDrafts?.[moduleId];
      if (
        existing &&
        JSON.stringify(existing.selectedByScenario || {}) === JSON.stringify(draft.selectedByScenario || {}) &&
        (existing.lastAction || '') === (draft.lastAction || '')
      ) {
        return prev;
      }
      return {
        ...prev,
        practiceDrafts: {
          ...(prev.practiceDrafts || {}),
          [moduleId]: draft,
        },
      };
    });
  }, []);

  const handleUpdateOverviewDraft = useCallback((moduleId: number, patch: Partial<OverviewDraftRecord>) => {
    setProgress((prev) => {
      const existing = prev.overviewDrafts?.[moduleId] || { updatedAt: '' };
      const nextEntry: OverviewDraftRecord = {
        ...existing,
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      if (
        JSON.stringify(existing.openedFlipCards || []) === JSON.stringify(nextEntry.openedFlipCards || []) &&
        JSON.stringify(existing.selectedCheckpoints || {}) === JSON.stringify(nextEntry.selectedCheckpoints || {})
      ) {
        return prev;
      }
      return {
        ...prev,
        overviewDrafts: {
          ...(prev.overviewDrafts || {}),
          [moduleId]: nextEntry,
        },
      };
    });
  }, []);

  // Advance to next module from quiz
  const handleNextModule = () => {
    if (!selectedModuleId) return;
    const userTier = progress.userTier || 'free';
    const maxModuleForTier = progress.maxAllowedModuleId || (userTier === 'tier2' ? MODULES_DATA.length : userTier === 'tier1' ? 10 : 3);
    const completedCount = progress.completedModules.filter((id) => id <= maxModuleForTier).length;
    const nextId = selectedModuleId + 1;

    if (nextId > MODULES_DATA.length || !canAccessModule(nextId)) {
      if (progress.isExpired && userTier !== 'free') {
        setExpiredModalOpen(true);
      } else if (completedCount >= maxModuleForTier && userTier !== 'free') {
        setActiveTab('path');
        // Finishing all modules earns the Completion certificate (the CAAI one comes from the capstone).
        setSelectedCertType('completion');
        setCertificateOpen(true);
      } else {
        setTargetUpgradeModuleId(Math.min(nextId, MODULES_DATA.length));
        setUpgradeModalOpen(true);
      }
      return;
    }

    setSelectedModuleId(nextId);
    setProgress((prev) => ({
      ...prev,
      currentModuleId: nextId,
      activeSection: 'overview',
    }));
  };

  const currentModule = MODULES_DATA.find((m) => m.id === selectedModuleId);
  // Sertifikat hanya aktif jika user 100% menyelesaikan seluruh modul (Tier 1: Modul 1-10, Tier 2: Modul 1-18)
  const allModulesCompleted = isCertificateEligible(progress);

  const hasTopmostModal = Boolean(
    appNotice ||
    invoiceModalOpen ||
    selfStudyOpen ||
    notesModalOpen ||
    userProfileModalOpen ||
    expiredModalOpen ||
    upgradeModalOpen ||
    capstoneModalOpen ||
    certificateOpen ||
    milestoneModalState.isOpen ||
    streakModalOpen ||
    achievementsOpen
  );

  useEscapeKey(hasTopmostModal, () => {
    if (appNotice) setAppNotice(null);
    else if (invoiceModalOpen) setInvoiceModalOpen(false);
    else if (selfStudyOpen) setSelfStudyOpen(false);
    else if (notesModalOpen) setNotesModalOpen(false);
    else if (userProfileModalOpen) setUserProfileModalOpen(false);
    else if (expiredModalOpen) setExpiredModalOpen(false);
    else if (upgradeModalOpen) setUpgradeModalOpen(false);
    else if (capstoneModalOpen) setCapstoneModalOpen(false);
    else if (certificateOpen) setCertificateOpen(false);
    else if (milestoneModalState.isOpen) setMilestoneModalState((prev) => ({ ...prev, isOpen: false }));
    else if (streakModalOpen) setStreakModalOpen(false);
    else if (achievementsOpen) setAchievementsOpen(false);
  });

  const handleOpenCertificateSection = useCallback(() => {
    setActiveTab('path');
    setSelectedModuleId(null);
    setTimeout(() => {
      const certElem = document.getElementById('certificate-section');
      if (certElem) {
        certElem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        certElem.classList.add('ring-4', 'ring-amber-400', 'transition-all');
        setTimeout(() => {
          certElem.classList.remove('ring-4', 'ring-amber-400');
        }, 2500);
      }
    }, 120);
  }, []);

  const handleOpenStreakModal = useCallback(() => setStreakModalOpen(true), []);
  const handleCloseStreakModal = useCallback(() => setStreakModalOpen(false), []);

  const handleOpenAchievements = useCallback(() => setAchievementsOpen(true), []);
  const handleCloseAchievements = useCallback(() => setAchievementsOpen(false), []);

  const handleOpenUpgradeModal = useCallback((targetId?: number | unknown) => {
    if (typeof targetId === 'number' && targetId > 0) {
      setTargetUpgradeModuleId(targetId);
    } else {
      setTargetUpgradeModuleId(null);
    }
    setUpgradeModalOpen(true);
  }, []);
  const handleCloseUpgradeModal = useCallback(() => {
    setUpgradeModalOpen(false);
    setUpgradePrefilledVoucher('');
    setUpgradePrefilledTier(null);
  }, []);

  const handleOpenCapstoneModal = useCallback(() => {
    // Capstone can be submitted anytime; only the certificate requires 20/20 modules.
    setCapstoneModalOpen(true);
  }, []);
  const handleCloseCapstoneModal = useCallback(() => setCapstoneModalOpen(false), []);

  const handleOpenInvoiceModal = useCallback(() => setInvoiceModalOpen(true), []);
  const handleCloseInvoiceModal = useCallback(() => setInvoiceModalOpen(false), []);

  const handleOpenNotes = useCallback((moduleId: number | null = null) => {
    setNotesInitialModuleId(moduleId);
    setNotesModalOpen(true);
  }, []);
  const handleCloseNotes = useCallback(() => setNotesModalOpen(false), []);

  const handleOpenGlossary = useCallback((moduleId: number | null = null) => {
    setGlossaryInitialModuleId(moduleId);
    setGlossaryOpen(true);
  }, []);
  const handleCloseGlossary = useCallback(() => setGlossaryOpen(false), []);

  const handleOpenSelfStudy = useCallback(() => setSelfStudyOpen(true), []);
  const handleCloseSelfStudy = useCallback(() => setSelfStudyOpen(false), []);

  const handleUpsertNote = useCallback((note: UserLearningNote) => {
    setProgress((prev) => {
      const current = Array.isArray(prev.learningNotes) ? prev.learningNotes : [];
      const idx = current.findIndex((n) => n.id === note.id);
      const nextNotes =
        idx >= 0
          ? current.map((n, i) => (i === idx ? note : n))
          : [note, ...current];
      return {
        ...prev,
        learningNotes: nextNotes,
      };
    });
  }, []);

  const handleDeleteNote = useCallback((noteId: string) => {
    setProgress((prev) => {
      const current = Array.isArray(prev.learningNotes) ? prev.learningNotes : [];
      return {
        ...prev,
        learningNotes: current.map((n) =>
          n.id === noteId ? { ...n, deleted: true, updatedAt: new Date().toISOString() } : n
        ),
      };
    });
  }, []);

  const handleSyncNotesToDatabase = useCallback(async (): Promise<'cloud' | 'local' | 'error'> => {
    const token = typeof window !== 'undefined' ? (localStorage.getItem('maxy_access_token') || undefined) : undefined;
    if (!canSyncWithCloud(token)) return 'local';
    const ok = await syncNowRef.current(false, 'manual');
    return ok ? 'cloud' : 'error';
  }, []);

  const handleOpenUserProfile = useCallback(() => setUserProfileModalOpen(true), []);
  const handleCloseUserProfile = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      hasDismissedOnboarding: true,
    }));
    setUserProfileModalOpen(false);
  }, []);

  const handleSelectTab = useCallback((tab: 'path') => {
    setActiveTab(tab);
    if (tab === 'path') {
      setSelectedModuleId(null);
    }
  }, []);

  const handleBackToPath = useCallback(() => {
    setActiveTab('path');
    setSelectedModuleId(null);
  }, []);

  const handleSearchChange = useCallback((q: string) => setSearchQuery(q), []);

  const handleOpenCertificateModal = useCallback((certType?: 'capstone' | 'completion') => {
    if (certType) setSelectedCertType(certType);
    setCertificateOpen(true);
  }, []);
  const handleCloseCertificateModal = useCallback(() => setCertificateOpen(false), []);

  const handleCloseMilestoneModal = useCallback(() => {
    setMilestoneModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);
  const handleOpenCertificateFromMilestone = useCallback(() => {
    setMilestoneModalState((prev) => ({ ...prev, isOpen: false }));
    setSelectedCertType('completion');
    setCertificateOpen(true);
  }, []);

  const handleSaveProfile = useCallback(async (data: { name: string; email: string; phone: string; institution: string }): Promise<boolean> => {
    const accountToken = localStorage.getItem('maxy_access_token');
    if (accountToken && !(await updateAccountProfile(accountToken, data))) return false;
    localStorage.setItem('maxy_user_name', data.name);
    setProgress((prev) => ({
      ...prev,
      userName: data.name,
      certName: data.name,
      userEmail: data.email,
      userPhone: data.phone,
      userInstitution: data.institution,
      hasDismissedOnboarding: true,
    }));
    setTimeout(() => {
      void syncNowRef.current(false, 'manual');
    }, 0);
    setUserProfileModalOpen(false);
    return true;
  }, []);

  const handleOpenChest = useCallback((chestId: number, xpReward: number, chestTitle: string) => {
    if (Array.isArray(progressRef.current.openedChests) && progressRef.current.openedChests.includes(chestId)) return;
    setProgress((prev) => {
      const currentChests = Array.isArray(prev.openedChests) ? prev.openedChests : [];
      if (currentChests.includes(chestId)) return prev;
      
      const nextOpened = Array.from(new Set([...currentChests, chestId]));
      const nextXp = (Number(prev.xp) || 0) + xpReward;

      // Persist immediately to dedicated key so hard refresh never loses it
      try {
        localStorage.setItem('ai_navigator_opened_chests', JSON.stringify(nextOpened));
      } catch (_) {}

      return {
        ...prev,
        openedChests: nextOpened,
        xp: nextXp,
      };
    });
    addFloatingXp(xpReward, `Peti: ${chestTitle}`, 'xp_milestone');
  }, []);

  // Smart Loading Gate:
  // Hold on loading screen UNTIL cloud progress is completely loaded into state,
  // guaranteeing that when the map appears, it is ALREADY 100% populated with progress.
  const hasToken = typeof window !== 'undefined' && Boolean(
    new URLSearchParams(window.location.search).get('token') || localStorage.getItem('maxy_access_token')
  );

  const shouldShowInitialLoading = hasToken && !isCloudProgressLoaded;

  if (shouldShowInitialLoading) {
    return (
      <LanguageContext.Provider value={language}>
        <div className={`min-h-screen flex flex-col items-center justify-center p-4 font-sans ${
          theme === 'light' ? 'bg-[#F5F6F7] text-[#17212F]' : 'bg-[#111722] text-[#F1F5F9]'
        }`}>
          <div className="mb-5 w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center">
            <Compass className="w-7 h-7 text-[#A94F00] dark:text-[#FFC15C]" />
          </div>
          <div className="text-center space-y-1.5 max-w-xs">
            <h3 className="text-sm font-bold text-[#17212F] dark:text-white">
              {translate(language, 'app.loadingTitle')}
            </h3>
            <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
              {translate(language, 'app.loadingSubtitle')}
            </p>
          </div>
        </div>
      </LanguageContext.Provider>
    );
  }

  return (
 <LanguageContext.Provider value={language}>
 <ContentLocaleProvider language={language}>
 <CloudSyncContext.Provider value={cloudSyncContextValue}>
 <div className="app-shell min-h-screen flex flex-col font-sans bg-app-canvas text-[var(--color-text)] selection:bg-[#ffb034] selection:text-slate-950">
      {/* Header */}
      <Header
        progress={progress}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        language={language}
        onToggleLanguage={handleToggleLanguage}
        activeTab={activeTab === 'module' ? 'path' : activeTab}
        onSelectTab={handleSelectTab}
        onLogout={handleLogout}
        onOpenCertificate={allModulesCompleted ? () => handleOpenCertificateModal('completion') : handleOpenCertificateSection}
        onOpenStreakModal={handleOpenStreakModal}
        onOpenAchievements={handleOpenAchievements}
        onOpenUpgradeModal={handleOpenUpgradeModal}
        onOpenInvoice={handleOpenInvoiceModal}
        onOpenUserProfile={handleOpenUserProfile}
        onOpenNotes={() => handleOpenNotes(null)}
        allModulesCompleted={allModulesCompleted}
        syncStatus={syncStatus}
        onRetrySync={retryManualSync}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {activeTab === 'path' && (
          <LearningPathRoadmap
            language={language}
            modules={MODULES_DATA}
            progress={progress}
            onSelectModule={handleSelectModule}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onOpenStreakModal={handleOpenStreakModal}
            onOpenAchievements={handleOpenAchievements}
            onAwardXp={handleAwardXp}
            onOpenChest={handleOpenChest}
            onOpenUpgradeModal={handleOpenUpgradeModal}
            onOpenCapstoneModal={handleOpenCapstoneModal}
            onOpenCertificateModal={handleOpenCertificateModal}
          />
        )}

        {activeTab === 'module' && currentModule && (
          <ModuleView
            module={currentModule}
            progress={progress}
            onBackToPath={handleBackToPath}
            onSectionChange={handleSectionChange}
            onQuizComplete={handleQuizComplete}
            onNextModule={handleNextModule}
            onCompleteCheckpoint={handleCompleteCheckpoint}
            onOpenNotes={(modId) => handleOpenNotes(modId)}
            onOpenGlossary={(modId) => handleOpenGlossary(modId)}
            onUpdateQuizDraft={handleUpdateQuizDraft}
            onUpdatePracticeDraft={handleUpdatePracticeDraft}
            onUpdateOverviewDraft={handleUpdateOverviewDraft}
          />
        )}
      </main>

      {/* Upgrade Modal (Tier 1 / Tier 2) */}
      <UpgradeModal
        isOpen={upgradeModalOpen}
        onClose={handleCloseUpgradeModal}
        currentTier={progress.userTier || 'free'}
        onSelectTier={handleUpgradeTier}
        targetModuleId={targetUpgradeModuleId}
        isLoading={isPaymentLoading}
        loadingTier={paymentLoadingTier}
        packages={cmsPackages}
        prefilledVoucher={upgradePrefilledVoucher}
        prefilledTier={upgradePrefilledTier}
      />

      {/* Capstone Project Submission Modal */}
      <Suspense fallback={null}>
        <CapstoneModal
          isOpen={capstoneModalOpen}
          onClose={handleCloseCapstoneModal}
          progress={progress}
          onSubmit={handleSubmitCapstone}
          onSubmitCapstone={handleSubmitCapstone}
          initialName={progress.userName || progress.certName || ''}
          initialEmail={progress.certEmail || ''}
        />
      </Suspense>

      {/* Certificate Modal */}
      <Suspense fallback={null}>
        <CertificateModal
          isOpen={certificateOpen}
          onClose={handleCloseCertificateModal}
          progress={progress}
          certType={selectedCertType}
          onSaveCertDetails={handleSaveCertDetails}
          onOpenCapstone={handleOpenCapstoneModal}
          packages={cmsPackages}
        />
      </Suspense>

      {/* Onboarding User Profile Modal (For Google OAuth or incomplete profiles) */}
      <Suspense fallback={null}>
        <UserProfileModal
          isOpen={userProfileModalOpen}
          onClose={handleCloseUserProfile}
          progress={progress}
          onSaveProfile={handleSaveProfile}
        />
      </Suspense>

      {/* Rich-Text Learning Notes Modal */}
      <Suspense fallback={null}>
        <NotesModal
          isOpen={notesModalOpen}
          onClose={handleCloseNotes}
          notes={progress.learningNotes || []}
          modules={MODULES_DATA}
          initialModuleId={notesInitialModuleId}
          authorName={progress.userName || progress.certName || ''}
          onUpsertNote={handleUpsertNote}
          onDeleteNote={handleDeleteNote}
          onSyncDatabase={handleSyncNotesToDatabase}
        />
      </Suspense>

      {/* AI Glossary Modal (All 20 Modules + Per-Module) */}
      <Suspense fallback={null}>
        <GlossaryModal
          isOpen={glossaryOpen}
          onClose={handleCloseGlossary}
          modules={MODULES_DATA}
          initialModuleId={glossaryInitialModuleId}
          onSelectModule={handleSelectModule}
        />
      </Suspense>

      {/* Optional Self-Study Practice Modal (Accessed via Footer) */}
      <Suspense fallback={null}>
        <SelfStudyModal
          isOpen={selfStudyOpen}
          onClose={handleCloseSelfStudy}
          onAwardXp={handleAwardXp}
        />
      </Suspense>

      {/* Milestone Celebration Modal */}
      <MilestoneCelebrationModal
        isOpen={milestoneModalState.isOpen}
        onClose={handleCloseMilestoneModal}
        tierCompleted={milestoneModalState.tierCompleted}
        onOpenCertificate={handleOpenCertificateFromMilestone}
      />

      {/* Streak & Gamification Modal */}
      <StreakModal
        isOpen={streakModalOpen}
        onClose={handleCloseStreakModal}
        progress={progress}
        totalModulesCount={MODULES_DATA.length}
      />

      {/* Achievements & Badges Modal */}
      <Achievements
        isModal
        isOpen={achievementsOpen}
        onClose={handleCloseAchievements}
        progress={progress}
        totalModulesCount={MODULES_DATA.length}
      />

      {/* Floating XP Animation Feedback Overlay */}
      <FloatingXpNotification
        notifications={floatingXpItems}
        onDismiss={handleDismissFloatingXp}
      />

      {/* ── Payment Verification Overlays ── */}

      {/* Loading Screen: Memverifikasi pembayaran setelah redirect dari Xendit */}
      {isVerifyingPayment && (
        <div className="fixed inset-0 z-[200] bg-[#17212F]/80 flex flex-col items-center justify-center gap-5 text-white">
          <div className="w-12 h-12 rounded-full border-4 border-amber-400/30 border-t-amber-400 animate-spin" />
          <div className="text-center space-y-1.5">
            <h3 className="text-lg font-bold text-white">
              {language === 'en' ? 'Verifying Payment...' : 'Memverifikasi Pembayaran...'}
            </h3>
            <p className="text-xs text-[#C0CAD8] max-w-xs">
              {language === 'en'
                ? 'Please wait a moment while we confirm your payment with Xendit.'
                : 'Mohon tunggu sebentar, kami sedang mengkonfirmasi pembayaran Anda dengan Xendit.'}
            </p>
          </div>
        </div>
      )}

      {/* Expiration Lock Modal (Masa Aktif 6 Bulan Berakhir) */}
      {expiredModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#17212F]/70 flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-lg text-[#17212F] dark:text-[#F1F5F9] text-center">
            <button
              type="button"
              aria-label={language === 'en' ? 'Close access modal' : 'Tutup modal masa akses'}
              onClick={() => setExpiredModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-14 h-14 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center mx-auto text-[#A94F00] dark:text-[#FFC15C]">
              <Clock className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-md bg-amber-50 dark:bg-amber-950/60 text-[#A94F00] dark:text-[#FFC15C] border border-amber-200 dark:border-amber-800/60 text-xs font-bold inline-block">
                {language === 'en' ? 'Module Access Ended (6 Months)' : 'Masa Akses Modul Selesai (6 Bulan)'}
              </span>
              <h3 className="text-xl font-bold text-[#17212F] dark:text-white">
                {language === 'en' ? 'Module Access Has Ended' : 'Akses Modul Telah Berakhir'}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#475569] dark:text-[#C0CAD8] leading-relaxed max-w-sm mx-auto">
                {language === 'en'
                  ? 'Your 6-month active access period to open and revisit interactive modules has ended. Your official certificate and academic transcript remain active for life and can be downloaded anytime.'
                  : 'Masa akses aktif 6 bulan untuk membuka dan mengulang modul interaktif telah berakhir. Sertifikat dan transkrip kelulusan resmi Anda tetap aktif dan dapat diunduh kapan saja.'}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-xs space-y-2 text-left">
              <div className="flex justify-between font-bold text-[#17212F] dark:text-white">
                <span>{language === 'en' ? 'Access Status:' : 'Status Akses:'}</span>
                <span className="text-[#A94F00] dark:text-[#FFC15C]">{progress.userTier === 'tier2' ? 'Tier 2 VIP Master (Expired)' : 'Tier 1 Basic (Expired)'}</span>
              </div>
              <div className="flex justify-between text-[#475569] dark:text-[#C0CAD8]">
                <span>{language === 'en' ? 'Certificate & Transcript Access:' : 'Akses Sertifikat & Transkrip:'}</span>
                <span className="text-[#13734D] dark:text-[#64D6A1] font-bold">
                  {language === 'en' ? 'Lifetime Access' : 'Aktif Seumur Hidup'}
                </span>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setExpiredModalOpen(false);
                  setSelectedCertType('completion');
                  setCertificateOpen(true);
                }}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Award className="w-4 h-4" />
                <span>{language === 'en' ? 'Open & Download Graduation Certificate' : 'Buka & Unduh Sertifikat Kelulusan'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setExpiredModalOpen(false);
                  setUpgradeModalOpen(true);
                }}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white font-bold text-xs transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Extend Access / Upgrade Plan' : 'Perpanjang Masa Akses / Upgrade Paket'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Invoice Modal */}
      <PaymentInvoiceModal
        isOpen={invoiceModalOpen}
        onClose={() => setInvoiceModalOpen(false)}
        orderId={activeInvoiceOrderId}
        userName={progress.userName}
        userEmail={progress.userEmail}
      />

      {/* Toast: Pembayaran berhasil dikonfirmasi */}
      {paymentVerifyStatus === 'success' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[201]">
          <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-emerald-700 text-white shadow-lg max-w-md border border-emerald-600">
            <CheckCircle2 className="w-5 h-5 text-emerald-200 shrink-0" />
            <div className="flex-1">
              <p className="font-bold text-sm">{language === 'en' ? 'Payment Confirmed' : 'Pembayaran Berhasil Dikonfirmasi'}</p>
              <p className="text-xs text-emerald-100 mt-0.5">
                {language === 'en' ? 'Your module access is now active. Enjoy learning.' : 'Akses modul Anda sudah aktif. Selamat belajar.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setInvoiceModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-white text-[#17212F] font-bold text-xs hover:bg-emerald-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              {language === 'en' ? 'View Invoice' : 'Lihat Invoice'}
            </button>
          </div>
        </div>
      )}

      {/* Toast: Pembayaran dibatalkan */}
      {paymentVerifyStatus === 'cancelled' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[201]">
          <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-[#1A2230] text-white shadow-lg max-w-sm border border-[#344154]">
            <X className="w-5 h-5 text-[#C0CAD8] shrink-0" />
            <div>
              <p className="font-bold text-sm">{language === 'en' ? 'Payment Cancelled' : 'Pembayaran Dibatalkan'}</p>
              <p className="text-xs text-[#C0CAD8] mt-0.5">
                {language === 'en'
                  ? 'You can pick a plan anytime from the upgrade menu.'
                  : 'Anda dapat memilih tier kapan saja dari menu upgrade.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Toast: Timeout, webhook belum tiba */}
      {paymentVerifyStatus === 'timeout' && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[201]">
          <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-amber-700 text-white shadow-lg max-w-sm border border-amber-600">
            <Clock className="w-5 h-5 text-amber-200 shrink-0" />
            <div>
              <p className="font-bold text-sm">{language === 'en' ? 'Payment Still Processing' : 'Pembayaran Masih Diproses'}</p>
              <p className="text-xs text-amber-100 mt-0.5">
                {language === 'en'
                  ? 'Confirmation is being sent by Xendit. Please reload the page in 1-2 minutes if your status is not active yet.'
                  : 'Konfirmasi sedang dikirim oleh Xendit. Silakan muat ulang halaman dalam 1-2 menit jika status belum aktif.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {appNotice && (
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="app-notice-title"
          aria-describedby="app-notice-desc"
          className="fixed inset-0 z-[260] flex items-center justify-center p-4 bg-[#17212F]/70 animate-fadeIn"
          onClick={() => setAppNotice(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 shadow-xl space-y-4"
          >
            <h3 id="app-notice-title" className="text-base font-bold text-[#17212F] dark:text-white">
              {appNotice.title}
            </h3>
            <p id="app-notice-desc" className="text-sm text-[#475569] dark:text-[#C0CAD8] leading-relaxed">
              {appNotice.message}
            </p>
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setAppNotice(null)}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#FFB034] hover:bg-amber-400 text-[#17212F] text-xs font-bold transition-colors cursor-pointer"
              >
                {language === 'en' ? 'Got It' : 'Mengerti'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white dark:bg-[#1A2230] border-t border-[#D7DEE7] dark:border-[#344154] text-xs text-[#475569] dark:text-[#C0CAD8] py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src={`${import.meta.env.BASE_URL}logo-m.png`}
                alt="AI Navigator"
                className="h-6 w-6 object-contain"
              />
              <span className="font-bold text-sm text-[#17212F] dark:text-white">
                AI Navigator
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] font-semibold">
                Maxy Academy
              </span>
            </div>
            <p className="leading-relaxed max-w-sm">
              {translate(language, 'footer.tagline')}
            </p>
          </div>

          {/* Latihan & Referensi */}
          <div className="md:col-span-4 space-y-2.5">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#17212F] dark:text-white">
              {language === 'en' ? 'Practice & Reference' : 'Latihan & Referensi'}
            </h3>
            <div className="flex flex-col items-start gap-1.5">
              <button
                type="button"
                onClick={handleOpenSelfStudy}
                className="inline-flex items-center gap-2 py-1 hover:text-[#A94F00] dark:hover:text-[#FFC15C] font-medium transition-colors cursor-pointer text-left"
              >
                <BookOpenCheck className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>
                  {language === 'en'
                    ? 'Self-Study (Daily Quiz, Flashcards, Tips)'
                    : 'Latihan Mandiri (Kuis Harian, Flashcard, Tips)'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenGlossary(null)}
                className="inline-flex items-center gap-2 py-1 hover:text-[#A94F00] dark:hover:text-[#FFC15C] font-medium transition-colors cursor-pointer text-left"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>{translate(language, 'nav.glossaryFull')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleOpenNotes(null)}
                className="inline-flex items-center gap-2 py-1 hover:text-[#A94F00] dark:hover:text-[#FFC15C] font-medium transition-colors cursor-pointer text-left"
              >
                <NotebookPen className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>{translate(language, 'nav.myNotes')}</span>
              </button>
            </div>
          </div>

          {/* Kurikulum & Sertifikasi */}
          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#17212F] dark:text-white">
              {language === 'en' ? 'Curriculum & Verification' : 'Kurikulum & Verifikasi'}
            </h3>
            <div className="flex flex-col items-start gap-1.5">
              <button
                type="button"
                onClick={() => {
                  handleSelectTab('path');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 py-1 hover:text-[#A94F00] dark:hover:text-[#FFC15C] font-medium transition-colors cursor-pointer text-left"
              >
                <Compass className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>{translate(language, 'nav.learningPath')}</span>
              </button>
              <button
                type="button"
                onClick={handleOpenAchievements}
                className="inline-flex items-center gap-2 py-1 hover:text-[#A94F00] dark:hover:text-[#FFC15C] font-medium transition-colors cursor-pointer text-left"
              >
                <Trophy className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>{translate(language, 'nav.achievements')}</span>
              </button>
              <a
                href="https://maxy.academy/verifier"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1 hover:text-[#A94F00] dark:hover:text-[#FFC15C] font-medium transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C] shrink-0" />
                <span>
                  {language === 'en' ? 'Verify Certificate' : 'Verifikasi Sertifikat'}
                </span>
              </a>
            </div>
          </div>
        </div>
      </footer>
      <CloudSyncToast
        toast={syncToast}
        onDismiss={dismissSyncToast}
        onRetry={() => void retryManualSync()}
      />
    </div>
    </CloudSyncContext.Provider>
    </ContentLocaleProvider>
    </LanguageContext.Provider>
  );
}
