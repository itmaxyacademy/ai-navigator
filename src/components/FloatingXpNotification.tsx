import React, { useEffect } from 'react';
import { Sparkles, Flame, Award, Zap, Trophy, CheckCircle2 } from 'lucide-react';

export interface FloatingXpItem {
  id: string;
  amount: number;
  label: string;
  type: 'xp_new' | 'xp_repeat' | 'xp_milestone' | 'xp_graduation' | 'streak';
}

interface FloatingXpNotificationProps {
  notifications: FloatingXpItem[];
  onDismiss: (id: string) => void;
}

const XpToastCard: React.FC<{ item: FloatingXpItem; onDismiss: (id: string) => void }> = ({
  item,
  onDismiss,
}) => {
  useEffect(() => {
    const timer = setTimeout(() => onDismiss(item.id), 2660);
    return () => clearTimeout(timer);
  }, [item.id, onDismiss]);

  let borderColor = 'border-indigo-400';
  let textColor = 'text-amber-300';
  let Icon = Sparkles;

  if (item.type === 'xp_repeat') {
    borderColor = 'border-emerald-500';
    textColor = 'text-emerald-300';
    Icon = Zap;
  } else if (item.type === 'xp_milestone') {
    borderColor = 'border-purple-400';
    textColor = 'text-purple-300';
    Icon = Award;
  } else if (item.type === 'xp_graduation') {
    borderColor = 'border-amber-400';
    textColor = 'text-amber-300';
    Icon = Trophy;
  } else if (item.type === 'streak') {
    borderColor = 'border-amber-500';
    textColor = 'text-amber-400';
    Icon = Flame;
  }

  return (
    <div
      className={`animate-fadeIn pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-900 border ${borderColor} shadow-lg text-white cursor-pointer transition-opacity`}
      onClick={() => onDismiss(item.id)}
    >
      <div className="p-2 rounded-lg bg-white/10 border border-white/15 shrink-0">
        <Icon className={`w-5 h-5 ${textColor}`} />
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-2">
          <span className={`text-lg font-bold ${textColor} tracking-tight font-mono`}>
            +{item.amount} XP
          </span>
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
        </div>
        <span className="text-xs font-medium text-slate-100">
          {item.label}
        </span>
      </div>
    </div>
  );
};

export const FloatingXpNotification: React.FC<FloatingXpNotificationProps> = ({
  notifications,
  onDismiss,
}) => {
  return (
    <div className="fixed top-20 right-6 sm:right-12 z-50 pointer-events-none flex flex-col items-end gap-3">
      {notifications.map((item) => (
        <XpToastCard key={item.id} item={item} onDismiss={onDismiss} />
      ))}
    </div>
  );
};
