import { describe, test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import {
  AUTO_SAVE_DEBOUNCE_MS,
  computeSectionFingerprints,
  deriveGlobalSyncSummary,
  deriveModuleAggregateStatus,
  deriveSectionStatus,
  diffDirtySections,
  formatSyncTime,
  loadPersistedSyncMeta,
  savePersistedSyncMeta,
  shouldBlockBeforeUnload,
} from './cloudSync';
import { mergeProgress } from '../services/api';
import { UserProgress } from '../types';

const baseProgress: UserProgress = {
  completedModules: [1],
  moduleScores: { 1: 9 },
  currentModuleId: 2,
  activeSection: 'overview',
  xp: 100,
  streakDays: 2,
  unlockedBadges: [],
  completedCheckpoints: ['m1-flipcards', 'm1-replica-practice'],
  learningNotes: [
    {
      id: 'note-1',
      moduleId: 1,
      title: 'Catatan Modul 1',
      contentHtml: '<p>Ringkasan awal</p>',
      updatedAt: '2026-12-18T05:00:00.000Z',
    },
  ],
};

describe('cloudSync pure state engine', () => {
  const originalLocalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  let store: Map<string, string>;

  beforeEach(() => {
    store = new Map();
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      writable: true,
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => void store.set(k, String(v)),
        removeItem: (k: string) => void store.delete(k),
        clear: () => store.clear(),
      },
    });
  });

  afterEach(() => {
    if (originalLocalStorage) Object.defineProperty(globalThis, 'localStorage', originalLocalStorage);
    else delete (globalThis as Record<string, unknown>).localStorage;
  });

  test('uses a 2.5s auto-save debounce within the 2-3s requirement', () => {
    assert.ok(AUTO_SAVE_DEBOUNCE_MS >= 2000 && AUTO_SAVE_DEBOUNCE_MS <= 3000);
  });

  test('formats sync timestamps as HH:MM', () => {
    const sample = new Date(2026, 11, 18, 14, 5, 0).getTime();
    assert.equal(formatSyncTime(sample), '14:05');
    assert.equal(formatSyncTime(null), '');
  });

  test('isolates dirty sections when learner edits quiz, case study, or notes', () => {
    const syncedFp = computeSectionFingerprints(baseProgress, 20);

    // Passive navigation (switching module/tab) must NOT mark learner work unsaved
    const navigatedFp = computeSectionFingerprints(
      { ...baseProgress, currentModuleId: 3, activeSection: 'quiz', moduleRevisits: { 3: 1 } },
      20
    );
    assert.deepEqual(diffDirtySections(navigatedFp, syncedFp), []);

    // Answering a quiz draft in Module 2 marks ONLY m2:quiz as dirty
    const withQuizDraft: UserProgress = {
      ...baseProgress,
      quizDrafts: {
        2: {
          selectedAnswers: { 0: 'opt-b' },
          dragAnswers: {},
          currentQuestionIdx: 0,
          answeredCount: 1,
          updatedAt: '2026-12-18T05:10:00.000Z',
        },
      },
    };
    assert.deepEqual(diffDirtySections(computeSectionFingerprints(withQuizDraft, 20), syncedFp), ['m2:quiz']);

    // Selecting a case study option in Module 3 marks ONLY m3:practice as dirty
    const withCaseStudy: UserProgress = {
      ...baseProgress,
      practiceDrafts: {
        3: {
          selectedByScenario: { 'sc-1': 'opt-optimal' },
          updatedAt: '2026-12-18T05:11:00.000Z',
        },
      },
    };
    assert.deepEqual(diffDirtySections(computeSectionFingerprints(withCaseStudy, 20), syncedFp), ['m3:practice']);

    // Editing a note marks ONLY notes as dirty
    const withEditedNote: UserProgress = {
      ...baseProgress,
      learningNotes: [
        {
          ...baseProgress.learningNotes![0],
          contentHtml: '<p>Ringkasan diperbarui</p>',
          updatedAt: '2026-12-18T05:12:00.000Z',
        },
      ],
    };
    assert.deepEqual(diffDirtySections(computeSectionFingerprints(withEditedNote, 20), syncedFp), ['notes']);
  });

  test('transitions section & global state: unsaved -> saving -> synced, and handles error & offline', () => {
    const syncTs = new Date(2026, 11, 18, 14, 32, 0).getTime();

    // 1. Unsaved
    const unsavedSummary = deriveGlobalSyncSummary({
      totalModules: 5,
      dirtySet: new Set(['m2:quiz', 'notes']),
      savingSet: new Set(),
      failedSet: new Set(),
      isOnline: true,
      sectionSyncedAt: {},
      globalLastSyncedAt: syncTs,
    });
    assert.equal(unsavedSummary.state, 'unsaved');
    assert.equal(unsavedSummary.unsavedCount, 2);
    assert.equal(unsavedSummary.categories.find((c) => c.key === 'quiz')?.state, 'unsaved');
    assert.equal(unsavedSummary.categories.find((c) => c.key === 'notes')?.state, 'unsaved');
    assert.equal(unsavedSummary.categories.find((c) => c.key === 'capstone')?.state, 'synced');

    // 2. Saving
    const savingSummary = deriveGlobalSyncSummary({
      totalModules: 5,
      dirtySet: new Set(['m2:quiz']),
      savingSet: new Set(['m2:quiz']),
      failedSet: new Set(),
      isOnline: true,
      sectionSyncedAt: {},
      globalLastSyncedAt: syncTs,
    });
    assert.equal(savingSummary.state, 'saving');
    assert.equal(
      deriveModuleAggregateStatus(2, {
        dirtySet: new Set(['m2:quiz']),
        savingSet: new Set(['m2:quiz']),
        failedSet: new Set(),
        isOnline: true,
        sectionSyncedAt: {},
        globalLastSyncedAt: syncTs,
      }).state,
      'saving'
    );

    // 3. Error (simulated server failure)
    const errorSummary = deriveGlobalSyncSummary({
      totalModules: 5,
      dirtySet: new Set(['m2:quiz']),
      savingSet: new Set(),
      failedSet: new Set(['m2:quiz']),
      isOnline: true,
      sectionSyncedAt: {},
      globalLastSyncedAt: syncTs,
    });
    assert.equal(errorSummary.state, 'error');
    assert.equal(
      deriveSectionStatus({
        sectionId: 'm2:quiz',
        dirtySet: new Set(['m2:quiz']),
        savingSet: new Set(),
        failedSet: new Set(['m2:quiz']),
        isOnline: true,
        sectionSyncedAt: {},
        globalLastSyncedAt: syncTs,
      }).state,
      'error'
    );

    // 4. Offline overrides to offline while preserving hasLocalChanges
    const offlineStatus = deriveSectionStatus({
      sectionId: 'm2:quiz',
      dirtySet: new Set(['m2:quiz']),
      savingSet: new Set(),
      failedSet: new Set(),
      isOnline: false,
      sectionSyncedAt: {},
      globalLastSyncedAt: syncTs,
    });
    assert.equal(offlineStatus.state, 'offline');
    assert.equal(offlineStatus.hasLocalChanges, true);

    // 5. Synced
    const syncedSummary = deriveGlobalSyncSummary({
      totalModules: 5,
      dirtySet: new Set(),
      savingSet: new Set(),
      failedSet: new Set(),
      isOnline: true,
      sectionSyncedAt: { 'm2:quiz': syncTs },
      globalLastSyncedAt: syncTs,
    });
    assert.equal(syncedSummary.state, 'synced');
    assert.equal(syncedSummary.unsavedCount, 0);
  });

  test('keeps newer edits dirty if learner edits while an earlier snapshot is saving in flight', () => {
    const v0Fp = computeSectionFingerprints(baseProgress, 5);
    const v1Progress: UserProgress = {
      ...baseProgress,
      learningNotes: [{ ...baseProgress.learningNotes![0], contentHtml: '<p>v1</p>' }],
    };
    const v1SentFp = computeSectionFingerprints(v1Progress, 5);

    // While v1 is in flight, learner types v2
    const v2Progress: UserProgress = {
      ...baseProgress,
      learningNotes: [{ ...baseProgress.learningNotes![0], contentHtml: '<p>v2</p>' }],
    };
    const v2CurrentFp = computeSectionFingerprints(v2Progress, 5);

    // v1 completes -> synced baseline advances to v1SentFp, NOT v2CurrentFp
    const updatedSyncedFp = { ...v0Fp, ...v1SentFp };
    const remainingDirty = diffDirtySections(v2CurrentFp, updatedSyncedFp);
    assert.deepEqual(remainingDirty, ['notes']);
    assert.equal(shouldBlockBeforeUnload(remainingDirty.length), true);
  });

  test('persists sync metadata across page reload so unsynced changes remain flagged after refresh', () => {
    const syncedFp = computeSectionFingerprints(baseProgress, 5);
    const ts = 1797572400000;
    savePersistedSyncMeta({
      globalLastSyncedAt: ts,
      sectionSyncedAt: { notes: ts },
      syncedFingerprints: syncedFp,
    });

    // Learner modifies Capstone while offline and refreshes the page
    const afterRefreshProgress: UserProgress = {
      ...baseProgress,
      capstoneTitle: 'Otomasi Triase Tiket Berbasis AI',
      capstoneUrl: 'https://github.com/example/capstone',
      capstoneStatus: 'submitted',
    };
    const loadedMeta = loadPersistedSyncMeta();
    assert.ok(loadedMeta);
    const dirtyAfterReload = diffDirtySections(
      computeSectionFingerprints(afterRefreshProgress, 5),
      loadedMeta!.syncedFingerprints
    );
    assert.deepEqual(dirtyAfterReload, ['capstone']);
    assert.equal(shouldBlockBeforeUnload(dirtyAfterReload.length), true);
  });

  test('mergeProgress merges notes, quizDrafts, and practiceDrafts monotonically by updatedAt', () => {
    const local = {
      completedModules: [1],
      learningNotes: [
        { id: 'n1', title: 'Newer Local', contentHtml: 'A2', updatedAt: '2026-12-18T10:00:00.000Z' },
      ],
      quizDrafts: {
        2: { selectedAnswers: { 0: 'b' }, dragAnswers: {}, currentQuestionIdx: 1, answeredCount: 1, updatedAt: '2026-12-18T09:00:00.000Z' },
      },
      practiceDrafts: {
        3: { selectedByScenario: { s1: 'o2' }, updatedAt: '2026-12-18T11:00:00.000Z' },
      },
    };
    const cloud = {
      completedModules: [2],
      learningNotes: [
        { id: 'n1', title: 'Older Cloud', contentHtml: 'A1', updatedAt: '2026-12-18T08:00:00.000Z' },
        { id: 'n2', title: 'From Other Device', contentHtml: 'B1', updatedAt: '2026-12-18T09:30:00.000Z' },
      ],
      quizDrafts: {
        2: { selectedAnswers: { 0: 'a', 1: 'c' }, dragAnswers: {}, currentQuestionIdx: 2, answeredCount: 2, updatedAt: '2026-12-18T10:30:00.000Z' },
      },
      practiceDrafts: {
        3: { selectedByScenario: { s1: 'o1' }, updatedAt: '2026-12-18T07:00:00.000Z' },
      },
    };

    const merged = mergeProgress(local, cloud);
    assert.deepEqual(merged.completedModules, [1, 2]);
    const notes = merged.learningNotes as Array<{ id: string; title: string }>;
    assert.equal(notes.find((n) => n.id === 'n1')?.title, 'Newer Local');
    assert.equal(notes.find((n) => n.id === 'n2')?.title, 'From Other Device');
    assert.equal((merged.quizDrafts as Record<string, { answeredCount: number }>)['2'].answeredCount, 2);
    assert.deepEqual((merged.practiceDrafts as Record<string, { selectedByScenario: Record<string, string> }>)['3'].selectedByScenario, { s1: 'o2' });
  });
});
