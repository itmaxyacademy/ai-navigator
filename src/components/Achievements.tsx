import React, { useState } from 'react';
import {
  Award, Trophy, Flame, Sparkles, Target, CheckCircle2, ShieldCheck, Lock, Star, Zap, Compass, Filter, Check, X, ArrowUpRight,
  Video, Music, Bot, Layers
} from 'lucide-react';
import { UserProgress } from '../types';
import { BADGES_LIST, BadgeDefinition } from '../lib/achievementsData';
import { localizeBadge, useContentLocale } from '../i18n/contentRegistry';
import confetti from 'canvas-confetti';

interface AchievementsProps {
  progress: UserProgress;
  totalModulesCount: number;
  isOpen?: boolean;
  onClose?: () => void;
  isModal?: boolean;
}

export const Achievements: React.FC<AchievementsProps> = ({
  progress,
  totalModulesCount,
  isOpen = true,
  onClose,
  isModal = false,
}) => {
  const { language, enBundle } = useContentLocale();
  const en = language === 'en';
  const [filterTab, setFilterTab] = useState<'all' | 'unlocked' | 'locked'>('all');
  const [selectedBadgeId, setSelectedBadgeId] = useState<string | null>(null);

  if (isModal && !isOpen) return null;

  // Calculate unlocked statuses
  const badgeStatuses = BADGES_LIST.map((rawBadge) => {
    const badge = localizeBadge(rawBadge, language, enBundle);
    const isUnlocked = badge.checkUnlocked(progress, totalModulesCount);
    const progressInfo = badge.getCalculatedProgress(progress, totalModulesCount);
    return {
      badge,
      isUnlocked,
      progressInfo,
    };
  });
  const selectedBadge = selectedBadgeId
    ? badgeStatuses.find((b) => b.badge.id === selectedBadgeId)?.badge ?? null
    : null;

  const unlockedCount = badgeStatuses.filter((b) => b.isUnlocked).length;
  const totalCount = BADGES_LIST.length;
  const overallPercent = Math.round((unlockedCount / totalCount) * 100);

  // Filtering
  const filteredBadges = badgeStatuses.filter((item) => {
    if (filterTab === 'unlocked' && !item.isUnlocked) return false;
    if (filterTab === 'locked' && item.isUnlocked) return false;
    return true;
  });

  const renderIcon = (name: BadgeDefinition['iconName'], isUnlocked: boolean, colorClass: string) => {
    const iconProps = { className: `w-6 h-6 ${isUnlocked ? colorClass : 'text-slate-500 dark:text-slate-400'}` };
    switch (name) {
      case 'Zap': return <Zap {...iconProps} />;
      case 'Trophy': return <Trophy {...iconProps} />;
      case 'Flame': return <Flame {...iconProps} />;
      case 'Sparkles': return <Sparkles {...iconProps} />;
      case 'Target': return <Target {...iconProps} />;
      case 'CheckCircle2': return <CheckCircle2 {...iconProps} />;
      case 'Award': return <Award {...iconProps} />;
      case 'Star': return <Star {...iconProps} />;
      case 'Compass': return <Compass {...iconProps} />;
      case 'ShieldCheck': return <ShieldCheck {...iconProps} />;
      case 'Video': return <Video {...iconProps} />;
      case 'Music': return <Music {...iconProps} />;
      case 'Bot': return <Bot {...iconProps} />;
      case 'Layers': return <Layers {...iconProps} />;
      default: return <Award {...iconProps} />;
    }
  };

  const handleTestConfetti = (e: React.MouseEvent) => {
    e.stopPropagation();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const content = (
    <div className="space-y-6 text-slate-800 dark:text-slate-100">
      {/* Top Banner / Summary */}
      <div className="rounded-[18px] bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] p-5 sm:p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pr-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/60 flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6 text-[#A94F00] dark:text-[#FFC15C]" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#A94F00] dark:text-[#FFC15C]">
                  {en ? 'Badges & Achievements' : 'Lencana & Pencapaian'}
                </span>
                <span className="text-xs text-[#475569] dark:text-[#C0CAD8] font-medium">
                  · {en ? `${unlockedCount} of ${totalCount} Unlocked` : `${unlockedCount} dari ${totalCount} Terbuka`}
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#17212F] dark:text-white mt-0.5">
                {en ? 'Learning Achievements' : 'Pencapaian Belajar (Achievements)'}
              </h2>
              <p className="text-xs text-[#475569] dark:text-[#C0CAD8] mt-1 max-w-md leading-relaxed">
                {en
                  ? 'Complete modules in each group to unlock milestone badges.'
                  : 'Selesaikan modul dalam setiap kelompok untuk membuka lencana pencapaian.'}
              </p>
            </div>
          </div>

          {/* Overall Progress Gauge */}
          <div className="w-full md:w-auto bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-xl p-4 min-w-[200px] space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#475569] dark:text-[#C0CAD8]">{en ? 'Total Progress' : 'Total Progres'}</span>
              <span className="text-[#A94F00] dark:text-[#FFC15C] font-bold">{overallPercent}%</span>
            </div>
            <div className="w-full bg-[#F8FAFC] dark:bg-[#222D3D] rounded-full h-2.5 overflow-hidden border border-[#D7DEE7] dark:border-[#344154]">
              <div
                className="h-full rounded-full bg-[#FFB034] transition-all duration-300"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <div className="text-[11px] text-[#475569] dark:text-[#C0CAD8] text-right">
              {en ? `${totalCount - unlockedCount} badges remaining` : `${totalCount - unlockedCount} lencana tersisa`}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-100 dark:bg-slate-950/60 p-2 rounded-2xl border border-slate-200 dark:border-slate-800">
        {/* Status Filter Tabs */}
        <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setFilterTab('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              filterTab === 'all'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {en ? `All (${totalCount})` : `Semua (${totalCount})`}
          </button>
          <button
            onClick={() => setFilterTab('unlocked')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              filterTab === 'unlocked'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {en ? `Unlocked (${unlockedCount})` : `Terbuka (${unlockedCount})`}
          </button>
          <button
            onClick={() => setFilterTab('locked')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              filterTab === 'locked'
                ? 'bg-purple-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {en ? `Locked (${totalCount - unlockedCount})` : `Terkunci (${totalCount - unlockedCount})`}
          </button>
        </div>

      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBadges.map(({ badge, isUnlocked, progressInfo }) => {
          return (
            <div
              key={badge.id}
              onClick={() => setSelectedBadgeId(badge.id)}
              className={`relative rounded-[18px] border p-4 transition-colors cursor-pointer flex flex-col justify-between ${
                isUnlocked
                  ? `bg-white dark:bg-[#1A2230] ${badge.borderColor}`
                  : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] opacity-85 hover:opacity-100'
              }`}
            >
              {/* Card Header: Icon & XP Badge */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${
                    isUnlocked
                      ? `bg-[#F8FAFC] dark:bg-[#222D3D] ${badge.borderColor}`
                      : 'bg-white dark:bg-[#1A2230] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}
                >
                  {isUnlocked ? (
                    renderIcon(badge.iconName, true, badge.iconColor)
                  ) : (
                    <Lock className="w-5 h-5 text-slate-600" />
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-400/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" /> +{badge.xpReward} XP
                  </span>

                  {isUnlocked ? (
                    <span className="p-1 rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-[#13734D] dark:text-[#64D6A1] border border-emerald-300 dark:border-emerald-500/30">
                      <Check className="w-3 h-3" />
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border border-slate-300 dark:border-slate-700">
                      {en ? 'Locked' : 'Terkunci'}
                    </span>
                  )}
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-1.5 mb-4">
                <h3
                  className={`text-sm font-extrabold flex items-center gap-1.5 ${
                    isUnlocked ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {badge.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                  {badge.description}
                </p>
              </div>

              {/* Bottom Condition / Progress Bar */}
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800/80 space-y-1.5 mt-auto">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400 font-medium">{badge.conditionDescription}</span>
                  <span
                    className={`font-mono font-bold ${
                      isUnlocked ? 'text-[#13734D] dark:text-[#64D6A1]' : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {progressInfo.current} / {progressInfo.max}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-white dark:bg-slate-900 rounded-full h-2 overflow-hidden p-0.5 border border-slate-200 dark:border-slate-800">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isUnlocked
                        ? 'bg-emerald-500'
                        : 'bg-indigo-600/70'
                    }`}
                    style={{ width: `${progressInfo.percent}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredBadges.length === 0 && (
        <div className="text-center py-12 bg-[#F8FAFC] dark:bg-[#222D3D] rounded-[18px] border border-[#D7DEE7] dark:border-[#344154] space-y-3">
          <Award className="w-10 h-10 text-[#475569] dark:text-[#C0CAD8] mx-auto" />
          <h4 className="text-sm font-bold text-[#17212F] dark:text-white">
            {en ? 'No Badges Found' : 'Tidak Ada Lencana Ditemukan'}
          </h4>
          <p className="text-xs text-[#475569] dark:text-[#C0CAD8]">
            {en ? 'Try switching the status filter above.' : 'Coba ubah filter status atau kategori di atas.'}
          </p>
        </div>
      )}

      {/* Badge Detail Modal */}
      {selectedBadge && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17212F]/70">
          <div
            className="w-full max-w-md bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 shadow-lg space-y-5 text-[#17212F] dark:text-[#F1F5F9] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label={en ? 'Close badge details' : 'Tutup detail lencana'}
              onClick={() => setSelectedBadgeId(null)}
              className="absolute top-4 right-4 p-2 text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Icon Banner */}
            <div className="text-center space-y-3 pt-2">
              <div className="relative inline-block">
                <div
                  className={`w-16 h-16 rounded-2xl border mx-auto flex items-center justify-center ${
                    selectedBadge.checkUnlocked(progress, totalModulesCount)
                      ? `bg-[#1A2230] ${selectedBadge.borderColor}`
                      : 'bg-[#F8FAFC] dark:bg-[#222D3D] border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8]'
                  }`}
                >
                  {renderIcon(
                    selectedBadge.iconName,
                    selectedBadge.checkUnlocked(progress, totalModulesCount),
                    selectedBadge.iconColor
                  )}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-[#A94F00] dark:text-[#FFC15C]">
                  {en ? 'Module Group Badge' : 'Lencana Kelompok Modul'}
                </span>
                <h3 className="text-lg font-bold text-[#17212F] dark:text-white mt-0.5">{selectedBadge.title}</h3>
              </div>
            </div>

            <p className="text-xs text-[#475569] dark:text-[#C0CAD8] text-center leading-relaxed">
              {selectedBadge.description}
            </p>

            <div className="bg-[#F8FAFC] dark:bg-[#222D3D] p-4 rounded-xl border border-[#D7DEE7] dark:border-[#344154] space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#475569] dark:text-[#C0CAD8]">
                <span>{en ? 'Unlock Requirement:' : 'Kriteria Buka:'}</span>
                <span className="font-bold text-[#17212F] dark:text-white">{selectedBadge.conditionDescription}</span>
              </div>
              <div className="flex items-center justify-between text-[#475569] dark:text-[#C0CAD8]">
                <span>{en ? 'XP Reward:' : 'Hadiah XP:'}</span>
                <span className="font-bold text-[#A94F00] dark:text-[#FFC15C] flex items-center gap-1">
                  +{selectedBadge.xpReward} XP
                </span>
              </div>
              <div className="flex items-center justify-between text-[#475569] dark:text-[#C0CAD8]">
                <span>Status:</span>
                <span
                  className={`font-bold ${
                    selectedBadge.checkUnlocked(progress, totalModulesCount)
                      ? 'text-[#13734D] dark:text-[#64D6A1]'
                      : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {selectedBadge.checkUnlocked(progress, totalModulesCount)
                    ? (en ? 'Unlocked' : 'Terbuka')
                    : (en ? 'Locked' : 'Belum Terbuka')}
                </span>
              </div>
            </div>

            {selectedBadge.checkUnlocked(progress, totalModulesCount) && (
              <button
                type="button"
                onClick={handleTestConfetti}
                className="w-full min-h-[42px] py-2.5 bg-[#FFB034] hover:bg-amber-400 text-[#17212F] text-xs font-bold rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" /> {en ? 'Celebrate This Badge' : 'Rayakan Lencana Ini'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setSelectedBadgeId(null)}
              className="w-full min-h-[40px] py-2 bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              {en ? 'Close' : 'Tutup'}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17212F]/70">
        <div
          className="relative w-full max-w-4xl bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] shadow-lg p-6 max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {onClose && (
            <button
              type="button"
              aria-label="Tutup lencana"
              onClick={onClose}
              className="absolute top-4 right-4 z-30 p-2 text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white rounded-lg bg-[#F8FAFC] dark:bg-[#222D3D] transition-colors cursor-pointer border border-[#D7DEE7] dark:border-[#344154]"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          {content}
        </div>
      </div>
    );
  }

  return content;
};
