const RELOAD_GUARD_KEY = 'sst_reloaded_for_build';
const CHECK_THROTTLE_MS = 15_000;
const POLL_INTERVAL_MS = 60_000;

let lastCheckAt = 0;
let pendingBuildId: string | null = null;
let initialized = false;

function isUserBusy(): boolean {
  const el = document.activeElement;
  if (el instanceof HTMLElement) {
    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable) {
      return true;
    }
  }
  return Boolean(document.querySelector('[role="dialog"][aria-modal="true"]'));
}

function reloadOnceFor(buildId: string): void {
  try {
    if (window.sessionStorage.getItem(RELOAD_GUARD_KEY) === buildId) return;
    window.sessionStorage.setItem(RELOAD_GUARD_KEY, buildId);
  } catch {
    // Proceed cleanly if storage is unavailable (e.g. strict private mode)
  }
  window.location.reload();
}

function applyPendingIfIdle(): void {
  if (!pendingBuildId || isUserBusy()) return;
  const targetBuild = pendingBuildId;
  pendingBuildId = null;
  reloadOnceFor(targetBuild);
}

async function checkForUpdate(force = false): Promise<void> {
  if (!import.meta.env.PROD || typeof __APP_BUILD_ID__ === 'undefined') return;
  if (document.visibilityState === 'hidden') return;
  const now = Date.now();
  if (!force && now - lastCheckAt < CHECK_THROTTLE_MS) return;
  lastCheckAt = now;

  try {
    const res = await fetch(`/version.json?t=${now}`, {
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return;
    const data = (await res.json()) as { buildId?: unknown };
    const remoteBuildId = typeof data?.buildId === 'string' ? data.buildId : '';
    if (!remoteBuildId || remoteBuildId === __APP_BUILD_ID__) return;

    try {
      if (window.sessionStorage.getItem(RELOAD_GUARD_KEY) === remoteBuildId) return;
    } catch {
      // continue
    }

    pendingBuildId = remoteBuildId;
    applyPendingIfIdle();
  } catch {
    // Offline / transient network error — ignore silently
  }
}

/**
 * Keeps already-open production tabs fresh automatically for ANY website change
 * (code, text, layout, styles, routes, or images) without interrupting form input:
 * - Checks /version.json every 60s while visible
 * - Checks immediately on tab focus, visibilitychange, popstate, and iOS/mobile bfcache pageshow
 * - Applies queued updates once active input/modal closes
 * - Recovers automatically from stale chunk errors after a deploy (vite:preloadError)
 * - Loop-protected via sessionStorage so a single build can never reload twice
 */
export function initVersionCheck(): void {
  if (!import.meta.env.PROD || initialized || typeof window === 'undefined') return;
  initialized = true;

  // Recover gracefully if an open tab tries to load a chunk removed by a newer deploy
  window.addEventListener('vite:preloadError', (event) => {
    event.preventDefault();
    reloadOnceFor(`preload-${__APP_BUILD_ID__}`);
  });

  // Catch iOS Safari / mobile Chrome Back-Forward Cache (bfcache) serving an old snapshot
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      void checkForUpdate(true);
    }
  });

  window.addEventListener('focus', () => {
    void checkForUpdate();
  });

  window.addEventListener('popstate', () => {
    void checkForUpdate();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkForUpdate();
    }
  });

  // Apply queued update once user finishes typing or closes a modal
  document.addEventListener('focusout', () => {
    if (pendingBuildId) {
      window.setTimeout(applyPendingIfIdle, 250);
    }
  });

  document.addEventListener('click', () => {
    if (pendingBuildId) {
      window.setTimeout(applyPendingIfIdle, 250);
    }
  });

  window.setInterval(() => {
    void checkForUpdate();
  }, POLL_INTERVAL_MS);
}
