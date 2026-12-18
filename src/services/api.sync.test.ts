import { test, describe, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';

// api.ts keeps module-level state (cloudSyncReady, cloudCompletedCount, cloudXp, cloudSnapshot)
// and exposes no reset helper. Importing with a unique query string gives every test a fresh
// module instance, so no production code has to change.
type ApiModule = typeof import('./api');
let importCounter = 0;
async function freshApi(): Promise<ApiModule> {
  const spec = `./api.ts?sync-test=${++importCounter}`;
  return (await import(spec)) as ApiModule;
}

interface RecordedCall {
  url: string;
  method: string;
  body: string | null;
  keepalive: boolean;
}

type Step = Response | Error | ((call: RecordedCall) => Response | Promise<Response>);

const json = (status: number, payload: unknown) =>
  new Response(JSON.stringify(payload), { status, headers: { 'Content-Type': 'application/json' } });

const originals = {
  fetch: globalThis.fetch,
  localStorage: Object.getOwnPropertyDescriptor(globalThis, 'localStorage'),
  window: Object.getOwnPropertyDescriptor(globalThis, 'window'),
  warn: console.warn,
};

let calls: RecordedCall[];
let queue: Step[];
let store: Map<string, string>;

function defineGlobal(name: 'localStorage' | 'window', value: unknown) {
  Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
}

function restoreGlobal(name: 'localStorage' | 'window') {
  const desc = originals[name];
  if (desc) Object.defineProperty(globalThis, name, desc);
  else delete (globalThis as Record<string, unknown>)[name];
}

/** Queue responses consumed in order, one per fetch call. Errors are thrown (network failure). */
function enqueue(...steps: Step[]) {
  queue.push(...steps);
}

beforeEach(() => {
  calls = [];
  queue = [];
  store = new Map();

  defineGlobal('localStorage', {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, String(v)),
    removeItem: (k: string) => void store.delete(k),
    clear: () => store.clear(),
  });
  defineGlobal('window', { location: { search: '', origin: 'http://localhost' } });

  console.warn = () => {};

  globalThis.fetch = (async (input: unknown, init: RequestInit = {}) => {
    const call: RecordedCall = {
      url: String(input),
      method: (init.method ?? 'GET').toUpperCase(),
      body: typeof init.body === 'string' ? init.body : null,
      keepalive: init.keepalive === true,
    };
    calls.push(call);
    const step = queue.shift();
    if (!step) throw new Error(`Unexpected fetch #${calls.length}: ${call.method} ${call.url}`);
    if (step instanceof Error) throw step;
    return typeof step === 'function' ? step(call) : step;
  }) as typeof fetch;
});

afterEach(() => {
  globalThis.fetch = originals.fetch;
  restoreGlobal('localStorage');
  restoreGlobal('window');
  console.warn = originals.warn;
});

const isProgress = (c: RecordedCall) => c.url.endsWith('/progress');

describe('loadCloudProgress', () => {
  test('retries on network error and 5xx, then returns data on the 3rd attempt', async () => {
    const api = await freshApi();
    enqueue(
      new TypeError('fetch failed'),
      json(500, { success: false }),
      json(200, { success: true, data: { completedModules: [1, 2, 3], xp: 300 } }),
    );

    const result = await api.loadCloudProgress('tok');

    assert.equal(calls.length, 3);
    assert.ok(calls.every((c) => c.method === 'GET' && isProgress(c)));
    assert.deepEqual(result?.completedModules, [1, 2, 3]);
    assert.equal(result?.xp, 300);
  });

  test('does not retry on 401 (no refresh token available)', async () => {
    const api = await freshApi();
    enqueue(json(401, { success: false }));

    const result = await api.loadCloudProgress('expired');

    assert.equal(result, null);
    assert.equal(calls.length, 1);
  });
});

describe('saveCloudProgress', () => {
  test('self-heals: reads cloud first when cloudSyncReady is false, then POSTs and returns true', async () => {
    const api = await freshApi();
    enqueue(
      // self-heal read (loadCloudProgress)
      json(200, { success: true, data: { completedModules: [1, 2], xp: 200 } }),
      // best-effort snapshot read before the POST
      json(200, { success: true, data: { completedModules: [1, 2], xp: 200 } }),
      // POST answered with the merged record
      json(200, { success: true, data: { completedModules: [1, 2, 3], xp: 300 } }),
    );

    const ok = await api.saveCloudProgress('tok', { completedModules: [1, 2, 3], xp: 300 });

    assert.equal(ok, true);
    assert.deepEqual(calls.map((c) => c.method), ['GET', 'GET', 'POST']);
    assert.ok(calls.every(isProgress));
    const sent = JSON.parse(calls[2].body!);
    assert.deepEqual(sent.progress.completedModules, [1, 2, 3]);
    assert.equal(sent.progress.xp, 300);
  });

  test('self-heal that still fails never POSTs and returns false', async () => {
    const api = await freshApi();
    enqueue(new TypeError('fetch failed'), json(503, {}), new TypeError('fetch failed'));
    // Skip the real backoff cost: the 3 attempts above are all consumed by loadCloudProgress.
    const ok = await api.saveCloudProgress('tok', { completedModules: [1], xp: 10 });

    assert.equal(ok, false);
    assert.ok(calls.every((c) => c.method === 'GET'));
  });

  test('best-effort snapshot GET: failed GET does not cancel an accepted POST that returns data', async () => {
    const api = await freshApi();
    enqueue(
      json(200, { success: true, data: { completedModules: [1], xp: 100 } }), // unlock via load
    );
    await api.loadCloudProgress('tok');
    calls.length = 0;

    enqueue(
      new DOMException('The operation was aborted', 'AbortError'), // snapshot timeout
      json(200, { success: true, data: { completedModules: [1, 2, 3, 4, 5], xp: 500 } }), // POST
    );

    const ok = await api.saveCloudProgress('tok', { completedModules: [1, 2, 3, 4, 5], xp: 500 });

    assert.equal(ok, true);
    assert.deepEqual(calls.map((c) => c.method), ['GET', 'POST']);
    assert.equal(queue.length, 0);
  });

  test('keepalive body stays under 60000 bytes while completedModules and xp are intact', async () => {
    const api = await freshApi();
    enqueue(json(200, { success: true, data: { completedModules: [1], xp: 100 } }));
    await api.loadCloudProgress('tok');
    calls.length = 0;

    const notes = { 'module-1': 'x'.repeat(80_000) };
    const progress = { completedModules: [1, 2, 3], xp: 450, learningNotes: notes };
    assert.ok(Buffer.byteLength(JSON.stringify({ progress })) > 70_000);

    enqueue(json(200, { success: true }));
    const ok = await api.saveCloudProgress('tok', progress, { keepalive: true });

    assert.equal(ok, true);
    assert.equal(calls.length, 1, 'keepalive flush must not issue extra GETs');
    const [post] = calls;
    assert.equal(post.method, 'POST');
    assert.equal(post.keepalive, true);
    assert.ok(Buffer.byteLength(post.body!) < 60_000, `body was ${Buffer.byteLength(post.body!)} bytes`);

    const sent = JSON.parse(post.body!).progress;
    assert.deepEqual(sent.completedModules, [1, 2, 3]);
    assert.equal(sent.xp, 450);
    assert.equal(sent.learningNotes, undefined);
  });

  test('keepalive flush is skipped (false, no fetch) while cloud was never read', async () => {
    const api = await freshApi();

    const ok = await api.saveCloudProgress('tok', { completedModules: [1], xp: 10 }, { keepalive: true });

    assert.equal(ok, false);
    assert.equal(calls.length, 0);
  });
});

describe('saveCloudProgress skipSnapshot', () => {
  test('after a fresh load it POSTs directly without a second snapshot GET', async () => {
    const api = await freshApi();
    enqueue(
      json(200, { success: true, data: { completedModules: [1], xp: 100 } }),
      json(200, { success: true, data: { completedModules: [1, 2], xp: 200 } }),
    );

    await api.loadCloudProgress('tok');
    const ok = await api.saveCloudProgress('tok', { completedModules: [1, 2], xp: 200 }, { skipSnapshot: true });

    assert.equal(ok, true);
    assert.deepEqual(calls.map((c) => c.method), ['GET', 'POST']);
  });
});
