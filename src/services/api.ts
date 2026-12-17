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

export async function loadCloudProgress(token?: string): Promise<Record<string, unknown> | null> {
  try {
    const res = await fetchWithAuth(`${API_BASE}/progress`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    }, token);
    if (!res.ok) return null;
    const result = await res.json();
    if (result?.success && result?.data) {
      let progressObj = result.data as Record<string, unknown>;
      while (progressObj && typeof progressObj === 'object' && 'data' in progressObj && progressObj.data && typeof progressObj.data === 'object') {
        progressObj = progressObj.data as Record<string, unknown>;
      }
      delete progressObj.success;
      delete progressObj.data;
      delete progressObj.message;
      delete progressObj.error;
      cloudCompletedCount = Math.max(cloudCompletedCount, countCompleted(progressObj));
      cloudXp = Math.max(cloudXp, Number(progressObj.xp) || 0);
      cloudSyncReady = true;
      cloudSnapshot = { ...progressObj };
      return progressObj;
    }
    // Only unlock writes when the server explicitly confirms success (empty record for a new learner).
    if (result?.success) {
      cloudSyncReady = true;
    }
    return null;
  } catch (err: unknown) {
    const error = err as { name?: string };
    if (error?.name === 'AbortError') return null;
    return null;
  }
}

const UNION_KEYS = ['completedModules', 'completedCheckpoints', 'unlockedBadges', 'openedChests'];
const MAX_MAP_KEYS = ['moduleScores', 'moduleRevisits', 'dailyXpHistory', 'dailyMinutesHistory'];
const MAX_NUM_KEYS = ['xp', 'streakDays', 'currentModuleId'];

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

async function fetchCloudSnapshot(token: string): Promise<Record<string, unknown> | null> {
  try {
    const res = await fetchWithAuth(`${API_BASE}/progress`, { method: 'GET', headers: { 'Content-Type': 'application/json' } }, token);
    if (!res.ok) return null;
    let obj = (await res.json())?.data as Record<string, unknown> | undefined;
    while (obj && typeof obj === 'object' && obj.data && typeof obj.data === 'object') obj = obj.data as Record<string, unknown>;
    return obj && typeof obj === 'object' ? obj : {}; // ok but empty = new learner, not a failure
  } catch {
    return null;
  }
}

export async function saveCloudProgress(token: string, progress: Record<string, unknown>, keepalive: boolean = false): Promise<boolean> {
  const localCount = countCompleted(progress);
  if (!cloudSyncReady) return false;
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

    // Unload flushes cannot wait for a GET, so they merge with the last snapshot we saw.
    // Normal saves verify after writing: if another tab/device overwrote us in between, merge again and rewrite (max 3 rounds).
    let res: Response | null = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      const latest = keepalive ? cloudSnapshot : await fetchCloudSnapshot(token);
      if (!keepalive && !latest) return false; // cannot verify cloud state: keep local, retry on next change
      const merged = mergeProgress(cleanProgress, latest);
      cloudSnapshot = merged;

      res = await fetchWithAuth(`${API_BASE}/progress`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress: merged }),
        keepalive,
      }, token, keepalive ? 10000 : 4000);
      if (!res.ok || keepalive) break;
      const after = await fetchCloudSnapshot(token);
      if (!after || cloudCovers(after, merged)) break;
    }
    if (!res) return false;
    if (!res.ok && res.status !== 502) {
      console.warn(`[CloudSync] Background sync status: ${res.status}`);
    }
    if (res.ok) {
      cloudCompletedCount = Math.max(cloudCompletedCount, localCount);
      cloudXp = Math.max(cloudXp, localXp);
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
    mentor_name?: string | null;
    completed_modules_count?: number;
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

