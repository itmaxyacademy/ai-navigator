import React, { useEffect, useRef, useState } from 'react';
import { GripHorizontal } from 'lucide-react';

interface ReplicaModalShellProps {
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  cardClassName?: string;
  backdropClassName?: string;
}

/**
 * Contained, scrollable, and draggable modal shell for simulator replicas.
 * Keeps the popup scoped inside the simulator container instead of locking the
 * entire browser viewport, and lets users drag/reposition it freely.
 */
export const ReplicaModalShell: React.FC<ReplicaModalShellProps> = ({
  onClose,
  children,
  maxWidthClass = 'max-w-lg',
  cardClassName = '',
  backdropClassName = 'bg-black/45',
}) => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ pointerX: number; pointerY: number; startX: number; startY: number } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!isDragging) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (!dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.pointerX;
      const dy = e.clientY - dragStartRef.current.pointerY;
      setOffset({
        x: dragStartRef.current.startX + dx,
        y: dragStartRef.current.startY + dy,
      });
    };

    const handlePointerUp = () => {
      setIsDragging(false);
      dragStartRef.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [isDragging]);

  const startDrag = (e: React.PointerEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select')) return;
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      startX: offset.x,
      startY: offset.y,
    };
    setIsDragging(true);
  };

  return (
    <div
      onClick={onClose}
      className={`absolute inset-0 z-50 overflow-y-auto p-3 sm:p-4 flex items-start sm:items-center justify-center ${backdropClassName} animate-in fade-in duration-150`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
        className={`w-full ${maxWidthClass} max-h-[92%] overflow-y-auto relative my-auto shadow-2xl ${cardClassName}`}
      >
        <div
          onPointerDown={startDrag}
          title="Seret untuk menggeser posisi popup"
          className="flex items-center justify-center py-1.5 -mt-2 mb-1 cursor-grab active:cursor-grabbing select-none opacity-60 hover:opacity-100 transition-opacity"
        >
          <GripHorizontal className="w-5 h-4 text-current" />
        </div>
        {children}
      </div>
    </div>
  );
};
