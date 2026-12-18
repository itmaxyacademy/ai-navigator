import { UserProgress } from '../types';

export type SectionSyncState = 'synced' | 'saving' | 'unsaved' | 'error' | 'offline';

export type SyncCategoryKey = 'overview' | 'practice' | 'quiz' | 'notes' | 'capstone' | 'general';

export type SyncSectionId =
  | 'notes'
  | 'capstone'
  | 'general'
  | `m${number}:overview`
  | `m${number}:practice`
  | `m${number}:quiz`;

export const AUTO_SAVE_DEBOUNCE_MS = 2500;
export const SYNC_META_STORAGE_KEY = 'ai_navigator_sync_meta_v1';

export interface PersistedSyncMeta {
  globalLastSyncedAt: number | null;
  sectionSyncedAt: Record<string, number>;
  syncedFingerprints: Record<string, string>;
}

export interface DerivedSectionStatus {
  sectionId: string;
  state: SectionSyncState;
  hasLocalChanges: boolean;
  lastSyncedAt: number | null;
}

export interface CategorySyncSummary {
  key: SyncCategoryKey;
  labelId: string;
  labelEn: string;
  state: SectionSyncState;
  unsavedCount: number;
  lastSyncedAt: number | null;
}

export interface GlobalSyncSummary {
  state: SectionSyncState;
  unsavedCount: number;
  failedCount: number;
  savingCount: number;
  lastSyncedAt: number | null;
  categories: CategorySyncSummary[];
}

export function formatSyncTime(timestamp: number | null | undefined): string {
  if (!timestamp || !Number.isFinite(timestamp)) return '';
  const d = new Date(timestamp);
  if (Number.isNaN(d.getTime())) return '';
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

function stableObjectEntries<T>(rec: Record<string, T> | undefined | null): Array<[string, T]> {
  if (!rec || typeof rec !== 'object') return [];
  return Object.entries(rec).sort(([a], [b]) => a.localeCompare(b));
}

export function computeSectionFingerprints(
  progress: Partial<UserProgress>,
  totalModules: number = 20
): Record<string, string> {
  const completedModules = Array.isArray(progress.completedModules)
    ? [...progress.completedModules].sort((a, b) => a - b)
    : [];
  const completedCheckpoints = Array.isArray(progress.completedCheckpoints)
    ? [...progress.completedCheckpoints].sort()
    : [];
  const unlockedBadges = Array.isArray(progress.unlockedBadges)
    ? [...progress.unlockedBadges].sort()
    : [];
  const openedChests = Array.isArray(progress.openedChests)
    ? [...progress.openedChests].sort((a, b) => a - b)
    : [];

  const out: Record<string, string> = {};

  out.general = JSON.stringify({
    xp: Number(progress.xp) || 0,
    streakDays: Number(progress.streakDays) || 1,
    unlockedBadges,
    openedChests,
    dailyXp: stableObjectEntries(progress.dailyXpHistory),
    dailyMins: stableObjectEntries(progress.dailyMinutesHistory),
    phone: progress.userPhone || progress.certPhone || '',
    institution: progress.userInstitution || progress.certInstitution || '',
    certName: progress.certName || '',
    certEmail: progress.certEmail || '',
    compUuid: progress.completionCertUuid || progress.certUuid || '',
    capUuid: progress.capstoneCertUuid || '',
  });

  const notesList = Array.isArray(progress.learningNotes)
    ? [...progress.learningNotes]
        .filter((n) => n && typeof n.id === 'string')
        .sort((a, b) => a.id.localeCompare(b.id))
        .map((n) => ({
          id: n.id,
          moduleId: n.moduleId ?? null,
          title: n.title || '',
          contentHtml: n.contentHtml || '',
          deleted: Boolean(n.deleted),
        }))
    : [];
  out.notes = JSON.stringify(notesList);

  out.capstone = JSON.stringify({
    title: progress.capstoneTitle || progress.capstoneSubmission?.title || '',
    url: progress.capstoneUrl || progress.capstoneSubmission?.capstoneUrl || '',
    name: progress.capstoneSubmission?.name || '',
    email: progress.capstoneSubmission?.email || '',
    submittedAt: progress.capstoneSubmission?.submittedAt || '',
    status: progress.capstoneStatus || '',
  });

  for (let id = 1; id <= totalModules; id++) {
    const prefix = `m${id}-`;
    const practiceId = `m${id}-replica-practice`;
    const overviewCps = completedCheckpoints.filter((cp) => cp.startsWith(prefix) && cp !== practiceId);
    const ovDraft = progress.overviewDrafts?.[id];
    out[`m${id}:overview`] = JSON.stringify({
      cps: overviewCps,
      flip: ovDraft?.openedFlipCards ? [...ovDraft.openedFlipCards].sort() : [],
      sel: stableObjectEntries(ovDraft?.selectedCheckpoints),
    });

    const prDraft = progress.practiceDrafts?.[id];
    out[`m${id}:practice`] = JSON.stringify({
      done: completedCheckpoints.includes(practiceId),
      scen: stableObjectEntries(prDraft?.selectedByScenario),
      act: prDraft?.lastAction || '',
    });

    const qzDraft = progress.quizDrafts?.[id];
    out[`m${id}:quiz`] = JSON.stringify({
      done: completedModules.includes(id),
      score: progress.moduleScores?.[id] ?? null,
      ans: stableObjectEntries(qzDraft?.selectedAnswers as Record<string, string> | undefined),
      drag: stableObjectEntries(qzDraft?.dragAnswers as Record<string, Record<string, string>> | undefined).map(
        ([qIdx, slots]) => [qIdx, stableObjectEntries(slots)]
      ),
    });
  }

  return out;
}

export function diffDirtySections(
  currentFp: Record<string, string>,
  syncedFp: Record<string, string>
): string[] {
  const keys = new Set([...Object.keys(currentFp), ...Object.keys(syncedFp)]);
  const dirty: string[] = [];
  for (const key of keys) {
    if ((currentFp[key] ?? '') !== (syncedFp[key] ?? '')) {
      dirty.push(key);
    }
  }
  return dirty;
}

export function deriveSectionStatus(params: {
  sectionId: string;
  dirtySet: ReadonlySet<string>;
  savingSet: ReadonlySet<string>;
  failedSet: ReadonlySet<string>;
  isOnline: boolean;
  sectionSyncedAt: Record<string, number>;
  globalLastSyncedAt: number | null;
}): DerivedSectionStatus {
  const { sectionId, dirtySet, savingSet, failedSet, isOnline, sectionSyncedAt, globalLastSyncedAt } = params;
  const lastSyncedAt = sectionSyncedAt[sectionId] ?? globalLastSyncedAt ?? null;
  const isDirty = dirtySet.has(sectionId) || failedSet.has(sectionId) || savingSet.has(sectionId);

  if (!isOnline) {
    return {
      sectionId,
      state: 'offline',
      hasLocalChanges: isDirty,
      lastSyncedAt,
    };
  }
  if (savingSet.has(sectionId)) {
    return {
      sectionId,
      state: 'saving',
      hasLocalChanges: true,
      lastSyncedAt,
    };
  }
  if (failedSet.has(sectionId)) {
    return {
      sectionId,
      state: 'error',
      hasLocalChanges: true,
      lastSyncedAt,
    };
  }
  if (dirtySet.has(sectionId)) {
    return {
      sectionId,
      state: 'unsaved',
      hasLocalChanges: true,
      lastSyncedAt,
    };
  }
  return {
    sectionId,
    state: 'synced',
    hasLocalChanges: false,
    lastSyncedAt,
  };
}

const STATE_PRIORITY: Record<SectionSyncState, number> = {
  offline: 5,
  error: 4,
  saving: 3,
  unsaved: 2,
  synced: 1,
};

export function aggregateStatuses(items: DerivedSectionStatus[]): {
  state: SectionSyncState;
  unsavedCount: number;
  lastSyncedAt: number | null;
} {
  if (items.length === 0) {
    return { state: 'synced', unsavedCount: 0, lastSyncedAt: null };
  }
  let topState: SectionSyncState = 'synced';
  let unsavedCount = 0;
  let latestSync: number | null = null;

  for (const item of items) {
    if (STATE_PRIORITY[item.state] > STATE_PRIORITY[topState]) {
      topState = item.state;
    }
    if (item.hasLocalChanges) {
      unsavedCount += 1;
    }
    if (item.lastSyncedAt && (!latestSync || item.lastSyncedAt > latestSync)) {
      latestSync = item.lastSyncedAt;
    }
  }
  return { state: topState, unsavedCount, lastSyncedAt: latestSync };
}

export function deriveModuleAggregateStatus(
  moduleId: number,
  ctx: Omit<Parameters<typeof deriveSectionStatus>[0], 'sectionId'>
): DerivedSectionStatus {
  const parts: DerivedSectionStatus[] = (['overview', 'practice', 'quiz'] as const).map((sub) =>
    deriveSectionStatus({ ...ctx, sectionId: `m${moduleId}:${sub}` })
  );
  const agg = aggregateStatuses(parts);
  return {
    sectionId: `m${moduleId}`,
    state: agg.state,
    hasLocalChanges: agg.unsavedCount > 0,
    lastSyncedAt: agg.lastSyncedAt,
  };
}

export function deriveGlobalSyncSummary(params: {
  totalModules?: number;
  dirtySet: ReadonlySet<string>;
  savingSet: ReadonlySet<string>;
  failedSet: ReadonlySet<string>;
  isOnline: boolean;
  sectionSyncedAt: Record<string, number>;
  globalLastSyncedAt: number | null;
  isManualSyncing?: boolean;
}): GlobalSyncSummary {
  const totalModules = params.totalModules ?? 20;
  const baseCtx = {
    dirtySet: params.dirtySet,
    savingSet: params.savingSet,
    failedSet: params.failedSet,
    isOnline: params.isOnline,
    sectionSyncedAt: params.sectionSyncedAt,
    globalLastSyncedAt: params.globalLastSyncedAt,
  };

  const overviewStatuses: DerivedSectionStatus[] = [];
  const practiceStatuses: DerivedSectionStatus[] = [];
  const quizStatuses: DerivedSectionStatus[] = [];

  for (let id = 1; id <= totalModules; id++) {
    overviewStatuses.push(deriveSectionStatus({ ...baseCtx, sectionId: `m${id}:overview` }));
    practiceStatuses.push(deriveSectionStatus({ ...baseCtx, sectionId: `m${id}:practice` }));
    quizStatuses.push(deriveSectionStatus({ ...baseCtx, sectionId: `m${id}:quiz` }));
  }

  const notesStatus = deriveSectionStatus({ ...baseCtx, sectionId: 'notes' });
  const capstoneStatus = deriveSectionStatus({ ...baseCtx, sectionId: 'capstone' });
  const generalStatus = deriveSectionStatus({ ...baseCtx, sectionId: 'general' });

  const categoryDefs: Array<{
    key: SyncCategoryKey;
    labelId: string;
    labelEn: string;
    items: DerivedSectionStatus[];
  }> = [
    { key: 'overview', labelId: 'Materi & Checkpoint', labelEn: 'Lessons & Checkpoints', items: overviewStatuses },
    { key: 'practice', labelId: 'Studi Kasus & Praktik', labelEn: 'Case Studies & Practice', items: practiceStatuses },
    { key: 'quiz', labelId: 'Kuis Evaluasi', labelEn: 'Module Quizzes', items: quizStatuses },
    { key: 'notes', labelId: 'Catatan Belajar', labelEn: 'Learning Notes', items: [notesStatus] },
    { key: 'capstone', labelId: 'Proyek Capstone', labelEn: 'Capstone Project', items: [capstoneStatus] },
    { key: 'general', labelId: 'Progres & Profil', labelEn: 'Progress & Profile', items: [generalStatus] },
  ];

  const categories: CategorySyncSummary[] = categoryDefs.map((def) => {
    const agg = aggregateStatuses(def.items);
    return {
      key: def.key,
      labelId: def.labelId,
      labelEn: def.labelEn,
      state: params.isOnline && params.isManualSyncing && agg.state === 'synced' ? 'saving' : agg.state,
      unsavedCount: agg.unsavedCount,
      lastSyncedAt: agg.lastSyncedAt ?? params.globalLastSyncedAt,
    };
  });

  const allItems = [
    ...overviewStatuses,
    ...practiceStatuses,
    ...quizStatuses,
    notesStatus,
    capstoneStatus,
    generalStatus,
  ];
  const overall = aggregateStatuses(allItems);
  const topState: SectionSyncState = !params.isOnline
    ? 'offline'
    : params.isManualSyncing || params.savingSet.size > 0
    ? 'saving'
    : overall.state;

  return {
    state: topState,
    unsavedCount: overall.unsavedCount,
    failedCount: params.failedSet.size,
    savingCount: params.savingSet.size,
    lastSyncedAt: overall.lastSyncedAt ?? params.globalLastSyncedAt,
    categories,
  };
}

export function shouldBlockBeforeUnload(dirtyCount: number): boolean {
  return dirtyCount > 0;
}

export function loadPersistedSyncMeta(): PersistedSyncMeta | null {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SYNC_META_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      globalLastSyncedAt: typeof parsed.globalLastSyncedAt === 'number' ? parsed.globalLastSyncedAt : null,
      sectionSyncedAt:
        parsed.sectionSyncedAt && typeof parsed.sectionSyncedAt === 'object' ? parsed.sectionSyncedAt : {},
      syncedFingerprints:
        parsed.syncedFingerprints && typeof parsed.syncedFingerprints === 'object' ? parsed.syncedFingerprints : {},
    };
  } catch {
    return null;
  }
}

export function savePersistedSyncMeta(meta: PersistedSyncMeta): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(SYNC_META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // storage full or unavailable
  }
}
