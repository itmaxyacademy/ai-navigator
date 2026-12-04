import { useEffect } from 'react';

/**
 * Invoke onClose when the Escape key is pressed while a modal or overlay is active.
 */
export function useEscapeKey(enabled: boolean, onClose: () => void): void {
  useEffect(() => {
    if (!enabled) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onClose]);
}
