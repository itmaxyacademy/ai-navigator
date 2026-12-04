import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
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

export const FloatingXpNotification: React.FC<FloatingXpNotificationProps> = ({
  notifications,
  onDismiss,
}) => {
  return (
    <div className="fixed top-20 right-6 sm:right-12 z-50 pointer-events-none flex flex-col items-end gap-3">
      <AnimatePresence>
        {notifications.map((item) => {
          let bgColor = 'bg-slate-900';
          let borderColor = 'border-indigo-400';
          let textColor = 'text-amber-300';
          let Icon = Sparkles;

          if (item.type === 'xp_repeat') {
            bgColor = 'bg-slate-900';
            borderColor = 'border-emerald-500';
            textColor = 'text-emerald-300';
            Icon = Zap;
          } else if (item.type === 'xp_milestone') {
            bgColor = 'bg-slate-900';
            borderColor = 'border-purple-400';
            textColor = 'text-purple-300';
            Icon = Award;
          } else if (item.type === 'xp_graduation') {
            bgColor = 'bg-slate-900';
            borderColor = 'border-amber-400';
            textColor = 'text-amber-300';
            Icon = Trophy;
          } else if (item.type === 'streak') {
            bgColor = 'bg-slate-900';
            borderColor = 'border-amber-500';
            textColor = 'text-amber-400';
            Icon = Flame;
          }

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30, scale: 0.6, rotate: -5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -40, scale: 0.8, filter: 'blur(4px)' }}
              transition={{ type: 'spring', stiffness: 350, damping: 22 }}
              onAnimationComplete={() => {
                setTimeout(() => onDismiss(item.id), 2500);
              }}
              className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl ${bgColor} border ${borderColor} shadow-lg text-white cursor-pointer transition-opacity`}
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
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
