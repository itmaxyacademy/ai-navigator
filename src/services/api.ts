const API_BASE = (import.meta as unknown as { env?: { VITE_MAXY_API_URL?: string } }).env?.VITE_MAXY_API_URL || 'https://api.maxy.academy/api/v1';

// Parallel 401s on page load (profile + progress) must share one refresh call:
// the API rotates refresh tokens, so a second concurrent refresh fails and logs the user out.
let refreshInFlight: Promise<string | null> | null = null;

function refreshAccessToken(): Promise<string | null> {
  refreshInFlight ??= doRefreshAccessToken().finally(() => { refreshInFlight = null; });
  return refreshInFlight;
}

async function doRefreshAccessToken(): Promise<string | null> {
  const refreshToken = localStorage.getItem('maxy_refresh_token');
  if (!refreshToken) return null;
  const tokenBefore = localStorage.getItem('maxy_access_token');

  // A network failure throws on purpose: callers treat it as "offline", not "session expired", so the learner is not logged out.
  const res = await fetch(`${API_BASE}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });

  const data = await res.json();
  if (data.success && data.data?.access_token) {
    localStorage.setItem('maxy_access_token', data.data.access_token);
    if (data.data.refresh_token) {
      localStorage.setItem('maxy_refresh_token', data.data.refresh_token);
    }
    return data.data.access_token;
  }
  // Another tab may have rotated the refresh token first: reuse the token it stored.
  const tokenNow = localStorage.getItem('maxy_access_token');
  return tokenNow && tokenNow !== tokenBefore ? tokenNow : null;
}

async function fetchWithAuth(url: string, options: RequestInit = {}, customToken?: string, timeoutMs: number = 4000): Promise<Response> {
  const token = customToken || (typeof window !== 'undefined' ? (new URLSearchParams(window.location.search).get('token') || localStorage.getItem('maxy_access_token')) : null);
  const headers = new Headers(options.headers || {});
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  options.headers = headers;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  options.signal = controller.signal;

  let res: Response;
  try {
    res = await fetch(url, options);
  } finally {
    clearTimeout(timeoutId);
  }

  if (res.status === 401) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      const retryHeaders = new Headers(options.headers || {});
      retryHeaders.set('Authorization', `Bearer ${newToken}`);
      options.headers = retryHeaders;
      const retryController = new AbortController();
      const retryTimeoutId = setTimeout(() => retryController.abort(), timeoutMs);
      options.signal = retryController.signal;
      try {
        res = await fetch(url, options);
      } finally {
        clearTimeout(retryTimeoutId);
      }
    }
  }

  return res;
}

export async function fetchUserProfile(token?: string) {
  try {
    const res = await fetchWithAuth(`${API_BASE}/auth/me`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    }, token);
    const json = await res.json();
    return {
      ...json,
      status: res.status,
    };
  } catch (err: unknown) {
    const error = err as { name?: string; message?: string };
    const isTimeout = error?.name === 'AbortError';
    console.warn('API fetchUserProfile warning:', isTimeout ? 'Request timed out' : error?.message);
    return {
      success: false,
      status: isTimeout ? 408 : 0,
      isNetworkError: true,
      message: isTimeout ? 'Koneksi lambat, beralih ke sesi lokal...' : 'Tidak dapat terhubung ke server',
    };
  }
}

// Cloud writes stay blocked until a cloud read succeeds, so an empty local
// state (new device, cleared cache, slow network) can never overwrite saved progress.
let cloudSyncReady = false;
let cloudCompletedCount = 0;
let cloudXp = 0;

const countCompleted = (p: Record<string, unknown> | null | undefined) =>
  Array.isArray(p?.completedModules) ? new Set(p!.completedModules as number[]).size : 0;

export function syncCloudCompletedFloor(count: number) {
  if (Number.isFinite(count) && count > cloudCompletedCount) {
    cloudCompletedCount = count;
  }
}

// Mobile networks regularly need more than the default 4s; progress calls get a longer budget.
const PROGRESS_TIMEOUT_MS = 12_000;
// Best-effort snapshot reads must never hold up a save for long.
const SNAPSHOT_TIMEOUT_MS = 6_000;
const LOAD_BACKOFF_MS = [0, 1000, 2500];
// Browsers cap keepalive request bodies at 64 KiB and drop larger ones silently.
const KEEPALIVE_MAX_BYTES = 60_000;

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

// The API may wrap the record in one or more { success, data } envelopes.
function unwrapProgress(payload: unknown): Record<string, unknown> | null {
  let obj = payload as Record<string, unknown> | null | undefined;
  while (obj && typeof obj === 'object' && 'data' in obj && obj.data && typeof obj.data === 'object') {
    obj = obj.data as Record<string, unknown>;
  }
  if (!obj || typeof obj !== 'object') return null;
  const clean = { ...obj };
  delete clean.success;
  delete clean.data;
  delete clean.message;
  delete clean.error;
  return clean;
}

function isLocalBrowserWithoutToken(customToken?: string): boolean {
  if (customToken) return false;
  if (typeof window === 'undefined' || !window.location) return false;
  const host = window.location.hostname || '';
  if (host !== 'localhost' && host !== '127.0.0.1') return false;
  const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('maxy_access_token') : null;
  const fromQuery = typeof window.location.search === 'string' && window.location.search
    ? new URLSearchParams(window.location.search).get('token')
    : null;
  return !stored && !fromQuery;
}

function getProgressEndpoint(customToken?: string): string {
  if (isLocalBrowserWithoutToken(customToken)) {
    const base = ((import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/').replace(/\/?$/, '/');
    return `${base}api/dev-cloud-progress`;
  }
  return `${API_BASE}/progress`;
}

export function canSyncWithCloud(customToken?: string): boolean {
  if (customToken) return true;
  if (typeof window !== 'undefined') {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('maxy_access_token') : null;
    if (stored) return true;
  }
  return isLocalBrowserWithoutToken(customToken);
}

export async function loadCloudProgress(token?: string): Promise<Record<string, unknown> | null> {
  const endpoint = getProgressEndpoint(token);
  for (let attempt = 0; attempt < LOAD_BACKOFF_MS.length; attempt++) {
    if (LOAD_BACKOFF_MS[attempt] > 0) await sleep(LOAD_BACKOFF_MS[attempt]);
    try {
      const res = await fetchWithAuth(endpoint, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      }, token, PROGRESS_TIMEOUT_MS);
      // Auth failures will not fix themselves by retrying.
      if (res.status === 401 || res.status === 403) return null;
      if (!res.ok) {
        if (res.status >= 500) continue;
        return null;
      }
      const result = await res.json();
      if (result?.success && result?.data) {
        const progressObj = unwrapProgress(result.data);
        if (progressObj) {
          cloudCompletedCount = Math.max(cloudCompletedCount, countCompleted(progressObj));
          cloudXp = Math.max(cloudXp, Number(progressObj.xp) || 0);
          cloudSyncReady = true;
          cloudSnapshot = { ...progressObj };
          return progressObj;
        }
      }
      // Only unlock writes when the server explicitly confirms success (empty record for a new learner).
      if (result?.success) {
        cloudSyncReady = true;
      }
      return null;
    } catch {
      // Network failure or timeout: try again after the next backoff step.
    }
  }
  return null;
}

const UNION_KEYS = ['completedModules', 'completedCheckpoints', 'unlockedBadges', 'openedChests'];
const MAX_MAP_KEYS = ['moduleScores', 'moduleRevisits', 'dailyXpHistory', 'dailyMinutesHistory'];
const MAX_NUM_KEYS = ['xp', 'streakDays', 'currentModuleId'];
const TIMESTAMPED_DRAFT_MAP_KEYS = ['quizDrafts', 'practiceDrafts', 'overviewDrafts'] as const;

function parseUpdatedAtMs(val: unknown): number {
  if (!val || typeof val !== 'object') return 0;
  const raw = (val as { updatedAt?: unknown }).updatedAt;
  if (typeof raw !== 'string') return 0;
  const ms = new Date(raw).getTime();
  return Number.isFinite(ms) ? ms : 0;
}

// The server overwrites on POST, so merge the latest cloud copy in first (union / max, same rules as BACKEND_PROGRESS_MERGE.md).
// shortcut: read-then-write is not atomic; saveCloudProgress re-reads after writing and retries (max 3), so only a sustained 3-way race can still lose data. Server-side merge closes it fully.
export function mergeProgress(local: Record<string, unknown>, cloud: Record<string, unknown> | null): Record<string, unknown> {
  if (!cloud) return local;
  const out: Record<string, unknown> = { ...local };
  for (const k of UNION_KEYS) {
    const a = Array.isArray(local[k]) ? (local[k] as unknown[]) : [];
    const b = Array.isArray(cloud[k]) ? (cloud[k] as unknown[]) : [];
    if (a.length || b.length) out[k] = Array.from(new Set([...a, ...b]));
  }
  if (Array.isArray(out.completedModules)) out.completedModules = (out.completedModules as number[]).sort((x, y) => x - y);
  for (const k of MAX_MAP_KEYS) {
    const a = (local[k] && typeof local[k] === 'object' ? local[k] : {}) as Record<string, number>;
    const b = (cloud[k] && typeof cloud[k] === 'object' ? cloud[k] : {}) as Record<string, number>;
    const m: Record<string, number> = { ...a };
    for (const [id, v] of Object.entries(b)) m[id] = Math.max(Number(m[id]) || 0, Number(v) || 0);
    if (Object.keys(m).length) out[k] = m;
  }
  for (const k of MAX_NUM_KEYS) {
    if (local[k] !== undefined || cloud[k] !== undefined) out[k] = Math.max(Number(local[k]) || 0, Number(cloud[k]) || 0);
  }
  if (Array.isArray(local.learningNotes) || Array.isArray(cloud.learningNotes)) {
    const noteMap = new Map<string, Record<string, unknown>>();
    const localNotes = Array.isArray(local.learningNotes) ? (local.learningNotes as Record<string, unknown>[]) : [];
    const cloudNotes = Array.isArray(cloud.learningNotes) ? (cloud.learningNotes as Record<string, unknown>[]) : [];
    for (const note of [...cloudNotes, ...localNotes]) {
      if (!note || typeof note.id !== 'string') continue;
      const existing = noteMap.get(note.id);
      if (!existing || parseUpdatedAtMs(note) >= parseUpdatedAtMs(existing)) {
        noteMap.set(note.id, note);
      }
    }
    out.learningNotes = Array.from(noteMap.values());
  }
  for (const k of TIMESTAMPED_DRAFT_MAP_KEYS) {
    const a = local[k] && typeof local[k] === 'object' ? (local[k] as Record<string, unknown>) : null;
    const b = cloud[k] && typeof cloud[k] === 'object' ? (cloud[k] as Record<string, unknown>) : null;
    if (!a && !b) continue;
    const mergedMap: Record<string, unknown> = { ...(b || {}) };
    for (const [modKey, entry] of Object.entries(a || {})) {
      const prev = mergedMap[modKey];
      if (!prev || parseUpdatedAtMs(entry) >= parseUpdatedAtMs(prev)) {
        mergedMap[modKey] = entry;
      }
    }
    if (Object.keys(mergedMap).length) out[k] = mergedMap;
  }
  return out;
}

// True when the cloud copy already holds everything in `mine` (nothing of ours was overwritten).
function cloudCovers(cloud: Record<string, unknown>, mine: Record<string, unknown>): boolean {
  const c = mergeProgress(cloud, mine);
  const same = (k: string) => JSON.stringify(c[k]) === JSON.stringify(cloud[k]);
  return UNION_KEYS.every((k) => (Array.isArray(c[k]) ? (c[k] as unknown[]).length : 0) === (Array.isArray(cloud[k]) ? (cloud[k] as unknown[]).length : 0))
    && MAX_MAP_KEYS.every(same) && MAX_NUM_KEYS.every(same);
}

let cloudSnapshot: Record<string, unknown> | null = null;

async function fetchCloudSnapshot(token?: string): Promise<Record<string, unknown> | null> {
  try {
    const res = await fetchWithAuth(getProgressEndpoint(token), { method: 'GET', headers: { 'Content-Type': 'application/json' } }, token, SNAPSHOT_TIMEOUT_MS);
    if (!res.ok) return null;
    return unwrapProgress((await res.json())?.data) ?? {}; // ok but empty = new learner, not a failure
  } catch {
    return null;
  }
}

// Reads the merged record the server returns after a POST ({ success: true, data: mergedProgress }).
async function readMergedFromResponse(res: Response): Promise<Record<string, unknown> | null> {
  try {
    const json = await res.json();
    if (!json?.success) return null;
    const merged = unwrapProgress(json.data);
    return merged && Object.keys(merged).length > 0 ? merged : null;
  } catch {
    return null;
  }
}

const utf8Bytes = (s: string) => new TextEncoder().encode(s).length;

// Keep only the newest `limit` entries (date-keyed maps sort chronologically as strings).
function keepRecentEntries(value: unknown, limit: number): unknown {
  if (!value || typeof value !== 'object') return value;
  const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b));
  return entries.length <= limit ? value : Object.fromEntries(entries.slice(-limit));
}

// Shrinks the least critical fields until the body fits the keepalive limit.
// Omitted keys are not erased server-side (it merges monotonically), and the next normal save sends everything again.
function buildKeepaliveBody(merged: Record<string, unknown>): string {
  let body = JSON.stringify({ progress: merged });
  if (utf8Bytes(body) <= KEEPALIVE_MAX_BYTES) return body;

  const slim: Record<string, unknown> = { ...merged };
  for (const k of ['dailyXpHistory', 'dailyMinutesHistory']) {
    if (k in slim) slim[k] = keepRecentEntries(slim[k], 60);
  }
  body = JSON.stringify({ progress: slim });
  if (utf8Bytes(body) <= KEEPALIVE_MAX_BYTES) return body;

  delete slim.learningNotes;
  delete slim.quizDrafts;
  delete slim.practiceDrafts;
  delete slim.overviewDrafts;
  body = JSON.stringify({ progress: slim });
  if (utf8Bytes(body) <= KEEPALIVE_MAX_BYTES) return body;

  delete slim.dailyXpHistory;
  delete slim.dailyMinutesHistory;
  return JSON.stringify({ progress: slim });
}

export interface SaveCloudOptions {
  /** Unload/hidden flush: no extra GETs, body capped to the browser keepalive limit. */
  keepalive?: boolean;
  /** Caller just read /progress: reuse that snapshot instead of a second GET before the POST. */
  skipSnapshot?: boolean;
}

export async function saveCloudProgress(token: string | undefined, progress: Record<string, unknown>, options: SaveCloudOptions | boolean = {}): Promise<boolean> {
  if (!canSyncWithCloud(token)) return false;
  const endpoint = getProgressEndpoint(token);
  const keepalive = typeof options === 'boolean' ? options : options.keepalive === true;
  if (!cloudSyncReady) {
    // An unload flush cannot wait for the network. Otherwise self-heal: a failed first read must not block saving forever.
    if (keepalive) return false;
    await loadCloudProgress(token);
    if (!cloudSyncReady) return false;
  }
  const localCount = countCompleted(progress);
  const localXp = Number(progress.xp) || 0;
  if (localCount < cloudCompletedCount || localXp < cloudXp) {
    console.warn(`[CloudSync] Skipped: local (${localCount} modules, ${localXp} xp) behind cloud (${cloudCompletedCount}, ${cloudXp})`);
    return false;
  }
  try {
    const cleanProgress = { ...progress };
    delete cleanProgress.success;
    delete cleanProgress.data;
    delete cleanProgress.message;
    delete cleanProgress.error;
    delete cleanProgress.userTier;
    delete cleanProgress.tier;
    delete cleanProgress.maxAllowedModuleId;
    delete cleanProgress.paidTiers;
    delete cleanProgress.hasTier1;
    delete cleanProgress.hasTier2;
    delete cleanProgress.packageName;
    delete cleanProgress.subscriptionExpiredAt;
    delete cleanProgress.userName;
    delete cleanProgress.userEmail;

    // The backend merges monotonically and answers with the merged record, so the GET snapshot before
    // and the verification GET after the POST are best-effort: a slow GET never fails an accepted save.
    // Unload flushes cannot wait for a GET, so they merge with the last snapshot we saw.
    let res: Response | null = null;
    let serverMerged: Record<string, unknown> | null = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const reuseSnapshot = keepalive || (attempt === 0 && typeof options === 'object' && options.skipSnapshot === true);
      const latest = reuseSnapshot ? cloudSnapshot : ((await fetchCloudSnapshot(token)) ?? cloudSnapshot);
      const merged = mergeProgress(cleanProgress, latest);
      cloudSnapshot = merged;

      const simulateHeader: Record<string, string> =
        typeof window !== 'undefined' &&
        Boolean((window as unknown as { __AINAV_SIMULATE_SYNC_ERROR__?: boolean }).__AINAV_SIMULATE_SYNC_ERROR__)
          ? { 'x-simulate-sync-error': '1' }
          : {};
      if (simulateHeader['x-simulate-sync-error'] === '1' && !isLocalBrowserWithoutToken(token)) {
        return false;
      }

      res = await fetchWithAuth(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...simulateHeader },
        body: keepalive ? buildKeepaliveBody(merged) : JSON.stringify({ progress: merged }),
        keepalive,
      }, token, PROGRESS_TIMEOUT_MS);
      if (!res.ok || keepalive) break;

      serverMerged = await readMergedFromResponse(res);
      if (serverMerged) {
        cloudSnapshot = serverMerged;
        break;
      }
      // Older backend without a merged response: verify, but only as a best-effort check.
      const after = await fetchCloudSnapshot(token);
      if (!after || cloudCovers(after, merged)) break;
    }
    if (!res) return false;
    if (!res.ok && res.status !== 502) {
      console.warn(`[CloudSync] Background sync status: ${res.status}`);
    }
    if (res.ok) {
      cloudCompletedCount = Math.max(cloudCompletedCount, localCount, serverMerged ? countCompleted(serverMerged) : 0);
      cloudXp = Math.max(cloudXp, localXp, serverMerged ? Number(serverMerged.xp) || 0 : 0);
    }
    return res.ok;
  } catch (err: unknown) {
    const error = err as { name?: string };
    if (error?.name === 'AbortError') return false; // Debounce abort
    return false;
  }
}

// Saves the profile form to the Maxy account (shared with the LMS and certificates).
// Progress auto-sync never carries the name, so a stale tab cannot overwrite it.
export async function updateAccountProfile(token: string, data: { name: string; phone: string; institution: string }): Promise<boolean> {
  try {
    const res = await fetchWithAuth(`${API_BASE}/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }, token);
    return res.ok;
  } catch {
    return false;
  }
}

export async function verifyVoucher(code: string, amount?: number, packageId?: number, tierKey?: string) {
  try {
    const res = await fetch(`${API_BASE}/payments/verify-voucher`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, amount, package_id: packageId, tier_key: tierKey }),
    });
    return await res.json();
  } catch (err) {
    console.error('API verifyVoucher failed:', err);
    return { success: false, message: 'Gagal verifikasi voucher' };
  }
}

export async function checkoutUpgrade(tier: 'tier1' | 'tier2' | 'tier_1' | 'tier_2', amount?: number, voucherCode?: string) {
  try {
    const isTier1 = tier === 'tier1' || tier === 'tier_1';
    const finalAmount = amount !== undefined ? amount : (isTier1 ? 49900 : 299900);
    const description = `Upgrade Paket ${isTier1 ? 'Tier 1' : 'Tier 2'} AI Navigator`;

    const payload: Record<string, any> = {
      tier_key: isTier1 ? 'tier1' : 'tier2',
      amount: finalAmount,
      description,
      redirect_url: typeof window !== 'undefined' ? `${window.location.origin}/app` : 'https://ainavigator.maxy.academy/app',
    };

    if (voucherCode) {
      payload.voucher_code = voucherCode;
    }

    const res = await fetchWithAuth(`${API_BASE}/payments/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();

    // Normalise: pastikan order_id dan payment_url selalu ada di top-level
    if (json && json.success) {
      const data = json.data || {};
      json.order_id = json.order_id || data.order_number || data.external_id || null;
      json.payment_url = json.payment_url || data.payment_url || data.invoice_url || null;
    }

    return json;
  } catch (err) {
    console.error('API checkoutUpgrade failed:', err);
    return { success: false, message: 'Gagal membuat checkout upgrade' };
  }
}

/**
 * Poll status pembayaran berdasarkan order_id (external_id / order_number).
 * Dipanggil frontend setelah kembali dari halaman Xendit dengan ?payment=success
 */
export async function verifyPaymentOrder(orderId: string): Promise<{ isPaid: boolean; status: string }> {
  try {
    const res = await fetchWithAuth(`${API_BASE}/payments/status/${encodeURIComponent(orderId)}`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });
    const json = await res.json();
    const status = json?.data?.status || json?.status || 'pending';
    const isPaid = status === 'paid' || status === 'PAID' || status === 'SETTLED' || status === 'settled';
    return { isPaid, status };
  } catch (err) {
    console.error('API verifyPaymentOrder failed:', err);
    return { isPaid: false, status: 'error' };
  }
}

export async function fetchAiNavigatorPackages() {
  const endpoints = [
    `${API_BASE}/packages/ai-navigator`,
    `${API_BASE}/ai-navigator/packages`,
    'https://cms.maxy.academy/api/m2m/ai-navigator/packages',
    'https://ainavigator.maxy.academy/api/m2m/ai-navigator/packages',
    'https://ainavigator.maxy.academy/api/packages/ai-navigator',
  ];

  const probe = async (url: string) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      if (!json || !json.data) throw new Error('Empty payload');
      return json;
    } finally {
      clearTimeout(timeoutId);
    }
  };

  try {
    return await Promise.any(endpoints.map(probe));
  } catch {
    return { success: false };
  }
}

export async function issueCertificateApi(
  name: string,
  email: string,
  certType: 'standard' | 'capstone' | 'completion' = 'standard',
  extraData?: {
    capstone_title?: string | null;
    capstone_url?: string | null;
    capstone_status?: string | null;
    capstone_score?: number | null;
    mentor_name?: string | null;
    completed_modules_count?: number;
    lang?: 'id' | 'en';
  }
) {
  try {
    const token = localStorage.getItem('maxy_access_token');
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000); // 6s max

    const bodyPayload: Record<string, unknown> = {
      name,
      email,
      type: certType,
      ...(extraData || {}),
    };

    const res = await fetch(`${API_BASE}/certificates/issue`, {
      method: 'POST',
      headers,
      body: JSON.stringify(bodyPayload),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    return await res.json();
  } catch (err) {
    console.error('API issueCertificateApi failed:', err);
    return { success: false, message: 'Gagal menerbitkan sertifikat' };
  }
}

const localCapstoneTranslateMemCache = new Map<string, { primaryText: string; translatedText: string }>();

export async function translateCapstoneTitleApi(text: string): Promise<{ primaryText: string; translatedText: string }> {
  const cleaned = text.trim();
  if (!cleaned) return { primaryText: '', translatedText: '' };

  const memCached = localCapstoneTranslateMemCache.get(cleaned);
  if (memCached) return memCached;

  const storageKey = `ainav_cap_bilingual_v2_${cleaned}`;
  if (typeof localStorage !== 'undefined') {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.primaryText && parsed?.translatedText) {
          localCapstoneTranslateMemCache.set(cleaned, parsed);
          return parsed;
        }
      }
    } catch {
      // Ignore storage parse error
    }
  }

  const baseUrl = ((import.meta as unknown as { env?: { BASE_URL?: string } }).env?.BASE_URL || '/app/').replace(/\/?$/, '/');
  const candidateUrls = [`${baseUrl}api/translate-capstone`, '/api/translate-capstone'];

  for (const url of candidateUrls) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleaned }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      if (!res.ok) continue;
      const data = await res.json();
      if (data?.primaryText && data?.translatedText) {
        const result = { primaryText: String(data.primaryText), translatedText: String(data.translatedText) };
        if (!data.fallback) {
          localCapstoneTranslateMemCache.set(cleaned, result);
          if (typeof localStorage !== 'undefined') {
            try {
              localStorage.setItem(storageKey, JSON.stringify(result));
            } catch {
              // Ignore quota error
            }
          }
        }
        return result;
      }
    } catch {
      clearTimeout(timeoutId);
    }
  }

  return { primaryText: cleaned, translatedText: cleaned };
}

