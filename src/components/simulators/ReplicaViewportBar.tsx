import React from 'react';
import { Monitor, Smartphone } from 'lucide-react';

interface ReplicaViewportBarProps {
  title: string;
  badge?: string;
  viewMode: 'desktop' | 'mobile';
  onChangeViewMode: (mode: 'desktop' | 'mobile') => void;
  leftExtra?: React.ReactNode;
}

/** Shared top bar for toggling 1440px desktop and 390px mobile preview inside ecosystem replicas. */
export const ReplicaViewportBar: React.FC<ReplicaViewportBarProps> = ({
  title,
  badge,
  viewMode,
  onChangeViewMode,
  leftExtra,
}) => (
  <div
    className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border text-xs"
    style={{
      backgroundColor: 'var(--color-surface-raised)',
      borderColor: 'var(--color-border)',
      color: 'var(--color-text)',
    }}
  >
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-bold">{title}</span>
      {badge && (
        <span
          className="text-[10px] px-2 py-0.5 rounded-full border"
          style={{
            backgroundColor: 'var(--color-surface)',
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-muted)',
          }}
        >
          {badge}
        </span>
      )}
      {leftExtra}
    </div>

    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => onChangeViewMode('desktop')}
        aria-pressed={viewMode === 'desktop'}
        className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1 cursor-pointer"
        style={
          viewMode === 'desktop'
            ? {
                backgroundColor: 'var(--color-brand-action)',
                borderColor: 'var(--color-brand-action)',
                color: 'var(--color-on-brand-action)',
              }
            : {
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }
        }
      >
        <Monitor className="w-3.5 h-3.5" />
        <span>Desktop (1440)</span>
      </button>
      <button
        type="button"
        onClick={() => onChangeViewMode('mobile')}
        aria-pressed={viewMode === 'mobile'}
        className="min-h-[44px] sm:min-h-[34px] px-2.5 rounded-lg border text-xs font-semibold flex items-center gap-1 cursor-pointer"
        style={
          viewMode === 'mobile'
            ? {
                backgroundColor: 'var(--color-brand-action)',
                borderColor: 'var(--color-brand-action)',
                color: 'var(--color-on-brand-action)',
              }
            : {
                backgroundColor: 'var(--color-surface)',
                borderColor: 'var(--color-border)',
                color: 'var(--color-text)',
              }
        }
      >
        <Smartphone className="w-3.5 h-3.5" />
        <span>Mobile (390)</span>
      </button>
    </div>
  </div>
);
