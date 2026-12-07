import React, { useEffect } from 'react';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;
}

function isBlockedShortcut(e: { ctrlKey: boolean; metaKey: boolean; key: string }): boolean {
  if (!(e.ctrlKey || e.metaKey)) return false;
  return ['c', 'x', 'a', 'u'].includes(e.key.toLowerCase());
}

/** React event props preventing copy, cut, drag, context-menu, and Ctrl/Cmd+C on protected blocks. */
export const antiCopyHandlers = {
  onCopy: (e: React.ClipboardEvent) => {
    if (!isEditableTarget(e.target)) e.preventDefault();
  },
  onCut: (e: React.ClipboardEvent) => {
    if (!isEditableTarget(e.target)) e.preventDefault();
  },
  onContextMenu: (e: React.MouseEvent) => {
    if (!isEditableTarget(e.target)) e.preventDefault();
  },
  onDragStart: (e: React.DragEvent) => {
    if (!(e.target instanceof HTMLElement && e.target.closest('[data-allow-drag="true"]'))) {
      e.preventDefault();
    }
  },
  onKeyDown: (e: React.KeyboardEvent) => {
    if (!isEditableTarget(e.target) && isBlockedShortcut(e)) {
      e.preventDefault();
    }
  },
};

/** Capture-phase window/document guard blocking Ctrl/Cmd+C and clipboard copy while active. */
export function useAntiCopyGuard(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (!isEditableTarget(e.target) && isBlockedShortcut(e)) {
        e.preventDefault();
      }
    };
    const onClipboard = (e: ClipboardEvent) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('copy', onClipboard, true);
    document.addEventListener('cut', onClipboard, true);

    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('copy', onClipboard, true);
      document.removeEventListener('cut', onClipboard, true);
    };
  }, [active]);
}
