import { describe, test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  AUTO_SAVE_DEBOUNCE_MS,
  computeSectionFingerprints,
  deriveGlobalSyncSummary,
  deriveSectionStatus,
  diffDirtySections,
  formatSyncTime,
  loadPersistedSyncMeta,
  savePersistedSyncMeta,
  shouldBlockBeforeUnload,
} from '../lib/cloudSync';
import { UserProgress } from '../types';

type ApiModule = typeof import('./api');
let importSeq = 0;
async function loadFreshApi(): Promise<ApiModule> {
  return (await import(`./api.ts?integration=${++importSeq}`)) as ApiModule;
}

const jsonRes = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

describe('Cloud Save & Sync End-to-End Lifecycle Integration', () => {
  const origFetch = globalThis.fetch;
  const origLocalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const origWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const origWarn = console.warn;

  let storage: Map<string, string>;
  let serverCloudRecord: Record<string, unknown>;
  let networkOnline: boolean;
  let simulateServer503: boolean;
  let postCount: number;

  beforeEach(() => {
    storage = new Map();
    serverCloudRecord = {
      completedModules: [1],
      moduleScores: { 1: 8 },
      xp: 100,
      streakDays: 1,
      learningNotes: [],
    };
    networkOnline = true;
    simulateServer503 = false;
    postCount = 0;

    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      writable: true,
      value: {
        getItem: (k: string) => storage.get(k) ?? null,
        setItem: (k: string, v: string) => void storage.set(k, String(v)),
        removeItem: (k: string) => void storage.delete(k),
        clear: () => storage.clear(),
      },
    });
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      writable: true,
      value: { location: { search: '', origin: 'http://localhost:5173', hostname: 'localhost' } },
    });
    console.warn = () => {};

    globalThis.fetch = (async (_input: unknown, init: RequestInit = {}) => {
      if (!networkOnline) {
        throw new TypeError('Failed to fetch (network offline)');
      }
      if (simulateServer503) {
        return jsonRes(503, { success: false, message: 'Service Unavailable' });
      }
      const method = (init.method || 'GET').toUpperCase();
      if (method === 'GET') {
        return jsonRes(200, { success: true, data: serverCloudRecord });
      }
      if (method === 'POST') {
        postCount += 1;
        const parsed = JSON.parse(String(init.body || '{}'));
        serverCloudRecord = { ...serverCloudRecord, ...(parsed.progress || {}) };
        return jsonRes(200, { success: true, data: serverCloudRecord });
      }
      return jsonRes(404, { success: false });
    }) as typeof fetch;
  });

  afterEach(() => {
    globalThis.fetch = origFetch;
    if (origLocalStorage) Object.defineProperty(globalThis, 'localStorage', origLocalStorage);
    else delete (globalThis as Record<string, unknown>).localStorage;
    if (origWindow) Object.defineProperty(globalThis, 'window', origWindow);
    else delete (globalThis as Record<string, unknown>).window;
    console.warn = origWarn;
  });

  test('1. Normal save & manual sync: transitions unsaved -> saving -> synced with HH:MM timestamp', async () => {
    const api = await loadFreshApi();
    const initialCloud = await api.loadCloudProgress('learner-jwt');
    assert.ok(initialCloud);

    const progress: UserProgress = {
      completedModules: [1],
      moduleScores: { 1: 8 },
      currentModuleId: 2,
      activeSection: 'quiz',
      xp: 100,
      streakDays: 1,
      unlockedBadges: [],
    };
    let syncedFp = computeSectionFingerprints(progress, 5);
    const sectionSyncedAt: Record<string, number> = {};

    // Learner answers Q1 in Module 2 Quiz -> immediately marks m2:quiz unsaved ahead of 2.5s debounce
    const edited: UserProgress = {
      ...progress,
      quizDrafts: {
        2: {
          selectedAnswers: { 0: 'opt-1' },
          dragAnswers: {},
          currentQuestionIdx: 0,
          answeredCount: 1,
          updatedAt: '2026-12-18T06:00:00.000Z',
        },
      },
    };
    const currentFp = computeSectionFingerprints(edited, 5);
    const dirty = diffDirtySections(currentFp, syncedFp);
    assert.deepEqual(dirty, ['m2:quiz']);
    assert.equal(AUTO_SAVE_DEBOUNCE_MS, 2500);

    // Phase A: Belum tersimpan (unsaved)
    assert.equal(
      deriveSectionStatus({
        sectionId: 'm2:quiz',
        dirtySet: new Set(dirty),
        savingSet: new Set(),
        failedSet: new Set(),
        isOnline: true,
        sectionSyncedAt,
        globalLastSyncedAt: null,
      }).state,
      'unsaved'
    );

    // Phase B: Menyimpan… (saving)
    assert.equal(
      deriveSectionStatus({
        sectionId: 'm2:quiz',
        dirtySet: new Set(dirty),
        savingSet: new Set(dirty),
        failedSet: new Set(),
        isOnline: true,
        sectionSyncedAt,
        globalLastSyncedAt: null,
      }).state,
      'saving'
    );

    // Execute cloud save
    const ok = await api.saveCloudProgress('learner-jwt', edited as unknown as Record<string, unknown>);
    assert.equal(ok, true);
    assert.equal(postCount, 1);

    // Phase C: Tersimpan HH:MM (synced)
    const nowTs = Date.now();
    syncedFp = { ...syncedFp, ...currentFp };
    sectionSyncedAt['m2:quiz'] = nowTs;
    const afterDirty = diffDirtySections(currentFp, syncedFp);
    assert.deepEqual(afterDirty, []);
    const finalStatus = deriveSectionStatus({
      sectionId: 'm2:quiz',
      dirtySet: new Set(afterDirty),
      savingSet: new Set(),
      failedSet: new Set(),
      isOnline: true,
      sectionSyncedAt,
      globalLastSyncedAt: nowTs,
    });
    assert.equal(finalStatus.state, 'synced');
    assert.match(formatSyncTime(finalStatus.lastSyncedAt), /^\d{2}:\d{2}$/);
    assert.ok((serverCloudRecord.quizDrafts as Record<string, unknown>)['2']);
  });

  test('2. Network offline -> edit locally -> back online triggers clean cloud sync without losing data', async () => {
    const api = await loadFreshApi();
    await api.loadCloudProgress('learner-jwt');

    const base: UserProgress = {
      completedModules: [1],
      moduleScores: { 1: 8 },
      currentModuleId: 1,
      activeSection: 'overview',
      xp: 100,
      streakDays: 1,
      unlockedBadges: [],
      learningNotes: [],
    };
    const syncedFp = computeSectionFingerprints(base, 5);

    // Network drops offline
    networkOnline = false;
    const offlineEdited: UserProgress = {
      ...base,
      learningNotes: [
        {
          id: 'note-offline-1',
          moduleId: 1,
          title: 'Catatan Saat Offline',
          contentHtml: '<p>Data penting peserta</p>',
          updatedAt: '2026-12-18T06:05:00.000Z',
        },
      ],
    };
    storage.set('ai_navigator_user_progress_v1', JSON.stringify(offlineEdited));

    const dirtyWhileOffline = diffDirtySections(computeSectionFingerprints(offlineEdited, 5), syncedFp);
    assert.deepEqual(dirtyWhileOffline, ['notes']);

    const offlineSummary = deriveGlobalSyncSummary({
      totalModules: 5,
      dirtySet: new Set(dirtyWhileOffline),
      savingSet: new Set(),
      failedSet: new Set(),
      isOnline: false,
      sectionSyncedAt: {},
      globalLastSyncedAt: null,
    });
    assert.equal(offlineSummary.state, 'offline');
    assert.equal(offlineSummary.unsavedCount, 1);

    // Attempting cloud save while offline fails gracefully, keeping localStorage intact
    const failedOfflineSave = await api.saveCloudProgress(
      'learner-jwt',
      offlineEdited as unknown as Record<string, unknown>
    );
    assert.equal(failedOfflineSave, false);
    assert.ok(storage.get('ai_navigator_user_progress_v1')?.includes('Catatan Saat Offline'));

    // Network returns online -> automatic sync pushes offline note to cloud
    networkOnline = true;
    const cloudCopy = await api.loadCloudProgress('learner-jwt');
    const mergedPayload = api.mergeProgress(
      offlineEdited as unknown as Record<string, unknown>,
      cloudCopy
    );
    const recovered = await api.saveCloudProgress('learner-jwt', mergedPayload);
    assert.equal(recovered, true);
    const savedNotes = serverCloudRecord.learningNotes as Array<{ id: string; title: string }>;
    assert.equal(savedNotes.length, 1);
    assert.equal(savedNotes[0].title, 'Catatan Saat Offline');
  });

  test('3. Simulated 503 server error -> Gagal sinkron + preserve local data -> Retry recovers to synced', async () => {
    const api = await loadFreshApi();
    await api.loadCloudProgress('learner-jwt');

    const base: UserProgress = {
      completedModules: [1],
      moduleScores: { 1: 8 },
      currentModuleId: 3,
      activeSection: 'replica',
      xp: 100,
      streakDays: 1,
      unlockedBadges: [],
    };
    const syncedFp = computeSectionFingerprints(base, 5);

    const caseStudyEdit: UserProgress = {
      ...base,
      practiceDrafts: {
        3: {
          selectedByScenario: { 'trap-1': 'mitigated-answer' },
          updatedAt: '2026-12-18T06:08:00.000Z',
        },
      },
    };
    storage.set('ai_navigator_user_progress_v1', JSON.stringify(caseStudyEdit));
    const dirty = diffDirtySections(computeSectionFingerprints(caseStudyEdit, 5), syncedFp);
    assert.deepEqual(dirty, ['m3:practice']);

    // Server returns HTTP 503
    simulateServer503 = true;
    const saveResult = await api.saveCloudProgress(
      'learner-jwt',
      caseStudyEdit as unknown as Record<string, unknown>
    );
    assert.equal(saveResult, false);

    // Status reflects error ('Gagal sinkron') & local data stays intact + beforeunload armed
    const errStatus = deriveSectionStatus({
      sectionId: 'm3:practice',
      dirtySet: new Set(dirty),
      savingSet: new Set(),
      failedSet: new Set(dirty),
      isOnline: true,
      sectionSyncedAt: {},
      globalLastSyncedAt: null,
    });
    assert.equal(errStatus.state, 'error');
    assert.equal(shouldBlockBeforeUnload(dirty.length), true);
    assert.ok(storage.get('ai_navigator_user_progress_v1')?.includes('mitigated-answer'));

    // Server recovers -> learner clicks "Coba lagi"
    simulateServer503 = false;
    const retryResult = await api.saveCloudProgress(
      'learner-jwt',
      caseStudyEdit as unknown as Record<string, unknown>
    );
    assert.equal(retryResult, true);
    assert.ok((serverCloudRecord.practiceDrafts as Record<string, unknown>)['3']);
  });

  test('4. Page refresh while unsaved changes exist: beforeunload blocks and reload restores dirty state', async () => {
    const api = await loadFreshApi();
    await api.loadCloudProgress('learner-jwt');

    const syncedState: UserProgress = {
      completedModules: [1],
      moduleScores: { 1: 8 },
      currentModuleId: 1,
      activeSection: 'overview',
      xp: 100,
      streakDays: 1,
      unlockedBadges: [],
    };
    const syncedFp = computeSectionFingerprints(syncedState, 5);
    savePersistedSyncMeta({
      globalLastSyncedAt: 1797572000000,
      sectionSyncedAt: {},
      syncedFingerprints: syncedFp,
    });

    // Learner submits/edits Capstone while server fails, then reloads page
    const unsavedLocal: UserProgress = {
      ...syncedState,
      capstoneTitle: 'Sistem Asisten Riset Hukum UU PDP',
      capstoneUrl: 'https://github.com/maxy/uupdp-rag',
      capstoneStatus: 'submitted',
    };
    storage.set('ai_navigator_user_progress_v1', JSON.stringify(unsavedLocal));

    const preUnloadDirty = diffDirtySections(
      computeSectionFingerprints(unsavedLocal, 5),
      syncedFp
    );
    // beforeunload must warn
    assert.equal(shouldBlockBeforeUnload(preUnloadDirty.length), true);

    // Simulate browser reload: hydrate progress + sync meta from localStorage
    const reloadedProgress = JSON.parse(storage.get('ai_navigator_user_progress_v1')!) as UserProgress;
    const reloadedMeta = loadPersistedSyncMeta()!;
    const dirtyAfterReload = diffDirtySections(
      computeSectionFingerprints(reloadedProgress, 5),
      reloadedMeta.syncedFingerprints
    );
    assert.deepEqual(dirtyAfterReload, ['capstone']);
    assert.equal(reloadedProgress.capstoneTitle, 'Sistem Asisten Riset Hukum UU PDP');

    // Auto-sync after reload saves the pending Capstone to cloud and disarms beforeunload
    const syncedOk = await api.saveCloudProgress(
      'learner-jwt',
      reloadedProgress as unknown as Record<string, unknown>
    );
    assert.equal(syncedOk, true);
    assert.equal(serverCloudRecord.capstoneTitle, 'Sistem Asisten Riset Hukum UU PDP');
    assert.equal(shouldBlockBeforeUnload(0), false);
  });
});
