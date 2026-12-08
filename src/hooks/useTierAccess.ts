import { UserTier } from '../types';

export const isLocalDevEnv =
  typeof window !== 'undefined' &&
  !(typeof localStorage !== 'undefined' && localStorage.getItem('maxy_dev_respect_tier') === '1') &&
  (window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname.startsWith('192.168.') ||
    window.location.hostname.startsWith('10.'));

export function useTierAccess(
  userTier: UserTier = 'free',
  maxAllowedModuleId?: number,
  isExpired: boolean = false
) {
  const effectiveMaxModule = isLocalDevEnv
    ? Math.max(maxAllowedModuleId || 20, 20)
    : userTier === 'tier2'
    ? Math.max(maxAllowedModuleId || 20, 20)
    : maxAllowedModuleId || (userTier === 'tier1' ? 10 : 3);

  /**
   * Checks if a given module is accessible based on the user's tier & expiration.
   * - On localhost / local dev (unless `maxy_dev_respect_tier=1`): all modules unlocked.
   * - If expired (for paid tiers): modules cannot be rewatched/accessed.
   * - Free Trial: Modules 1 to 3
   * - Tier 1: Modules 1 to 10
   * - Tier 2 VIP: Modules 1 to 20 (All Modules)
   */
  const canAccessModule = (moduleId: number): boolean => {
    if (isLocalDevEnv) return true;
    if (isExpired && userTier !== 'free') {
      return false;
    }
    return moduleId <= effectiveMaxModule;
  };

  /**
   * Helper function that checks access for a module.
   * If expired or locked for current tier, triggers the appropriate callback and returns false.
   * Returns true if accessible.
   */
  const checkAndAccessModule = (
    moduleId: number,
    onUpgradeNeeded?: (targetModuleId: number) => void,
    onExpiredNotice?: () => void
  ): boolean => {
    if (!isLocalDevEnv && isExpired && userTier !== 'free') {
      if (onExpiredNotice) {
        onExpiredNotice();
      } else if (onUpgradeNeeded) {
        onUpgradeNeeded(moduleId);
      }
      return false;
    }
    if (canAccessModule(moduleId)) {
      return true;
    }
    if (onUpgradeNeeded) {
      onUpgradeNeeded(moduleId);
    }
    return false;
  };

  return {
    userTier,
    effectiveMaxModule,
    isExpired,
    isFree: userTier === 'free',
    isTier1: userTier === 'tier1',
    isTier2: userTier === 'tier2',
    hasFullAccess: userTier === 'tier2' && !isExpired,
    canAccessModule,
    checkAndAccessModule,
  };
}

