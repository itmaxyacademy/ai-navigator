import React, { useState } from 'react';
import { CourseModule, UserProgress } from '../types';
import { 
  Flame, Sparkles, AlertTriangle, CheckCircle2, RefreshCw, 
  Target, BarChart3, HelpCircle, ArrowRight, Zap, BookOpen, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { normalizeModuleScore } from '../lib/gamification';

interface KnowledgeHeatmapProps {
  modules: CourseModule[];
  progress: UserProgress;
  onSelectModule: (moduleId: number) => void;
  onIncrementRevisit?: (moduleId: number) => void;
  searchQuery?: string;
  canAccessModule?: (moduleId: number) => boolean;
  onOpenUpgradeModal?: (moduleId: number) => void;
}

export type HeatmapFilter = 'all' | 'struggling' | 'revisited' | 'mastered';

interface HeatmapNode {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  score: number; // 0 - 100
  isCompleted: boolean;
  revisits: number;
  struggleIndex: number; // 0 - 100
  category: string;
  quizTotalQuestions: number;
}

export const KnowledgeHeatmap: React.FC<KnowledgeHeatmapProps> = ({
  modules,
  progress,
  onSelectModule,
  onIncrementRevisit,
  searchQuery = '',
  canAccessModule = () => true,
  onOpenUpgradeModal,
}) => {
  const [activeFilter, setActiveFilter] = useState<HeatmapFilter>('all');
  const [selectedHeatmapNode, setSelectedHeatmapNode] = useState<HeatmapNode | null>(null);

  // Process data for each module
  const heatmapData: HeatmapNode[] = modules.map((m) => {
    const isCompleted = progress.completedModules.includes(m.id);
    const quizCount = Math.max(m.content.quiz?.length || 5, 10);
    const rawScore = normalizeModuleScore(progress.moduleScores[m.id]);
    
    let score = 0;
    if (rawScore !== undefined) {
      score = Math.min(100, Math.round((rawScore / quizCount) * 100));
    } else if (isCompleted) {
      score = 80;
    }

    const revisits = progress.moduleRevisits?.[m.id] ?? 0;

    const unmasteredGap = Math.max(0, 100 - score);
    const struggleIndex = Math.min(
      100,
      Math.round(unmasteredGap * (1 + (revisits > 0 ? Math.min(revisits, 5) * 0.2 : 0)))
    );

    return {
      id: m.id,
      title: m.title,
      subtitle: m.subtitle,
      badge: m.badge,
      score,
      isCompleted,
      revisits,
      struggleIndex,
      category: m.badge || 'AI Topic',
      quizTotalQuestions: quizCount,
    };
  });

  // Derived Summary Metrics
  const completedNodes = heatmapData.filter((d) => d.isCompleted);
  const strugglingNodes = heatmapData.filter((d) => d.isCompleted && d.struggleIndex > 45);
  const highlyRevisitedNodes = heatmapData.filter((d) => d.revisits >= 2);
  const masteredNodes = heatmapData.filter((d) => d.score >= 80 && d.isCompleted);

  const totalRevisitsCount = heatmapData.reduce((acc, curr) => acc + curr.revisits, 0);
  const avgScore = completedNodes.length > 0
    ? Math.round(completedNodes.reduce((acc, curr) => acc + curr.score, 0) / completedNodes.length)
    : 0;

  // Filtered data based on selected activeFilter
  const query = searchQuery.trim().toLocaleLowerCase();
  const searchedData = heatmapData.filter((node) =>
    !query || `${node.title} ${node.subtitle} ${node.badge}`.toLocaleLowerCase().includes(query)
  );
  const filteredData = searchedData.filter((node) => {
    if (activeFilter === 'struggling') {
      return node.isCompleted && node.struggleIndex > 45;
    }
    if (activeFilter === 'revisited') {
      return node.revisits >= 2;
    }
    if (activeFilter === 'mastered') {
      return node.score >= 80 && node.isCompleted;
    }
    return true;
  });

  return (
    <div className="bg-white border-[#D7DEE7] text-[#17212F] dark:bg-[#1A2230] dark:border-[#344154] dark:text-[#F1F5F9] border rounded-[18px] p-5 sm:p-6 space-y-6 relative overflow-hidden">
      {/* Header Title Section */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D7DEE7] dark:border-[#344154] pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#A94F00] dark:text-[#FFC15C]" />
            <h2 className="text-lg sm:text-xl font-bold text-[#17212F] dark:text-white">
              Peta Penguasaan Materi
            </h2>
            <span className="text-xs font-mono font-bold bg-[#F8FAFC] dark:bg-[#222D3D] text-[#475569] dark:text-[#C0CAD8] border border-[#D7DEE7] dark:border-[#344154] px-2.5 py-0.5 rounded-md">
              {filteredData.length} Modul
            </span>
          </div>
          <p className="text-[#475569] dark:text-[#C0CAD8] text-xs leading-relaxed max-w-xl">
            Gunakan nilai kuis dan riwayat latihan untuk menentukan modul berikutnya.
          </p>
        </div>

        {/* Legend Indicator */}
        <div className="bg-[#F8FAFC] dark:bg-[#222D3D] p-3 rounded-xl border border-[#D7DEE7] dark:border-[#344154] text-xs space-y-1.5 shrink-0">
          <div className="text-[11px] font-bold text-[#475569] dark:text-[#C0CAD8]">Skala Penguasaan</div>
          <div className="flex items-center gap-2.5 text-[11px]">
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-xs bg-rose-500 inline-block" />
              <span className="text-rose-700 dark:text-rose-300 font-bold">&lt;60%</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-xs bg-amber-500 inline-block" />
              <span className="text-[#A94F00] dark:text-[#FFC15C] font-bold">60-75%</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-xs bg-blue-500 inline-block" />
              <span className="text-blue-700 dark:text-blue-300 font-bold">75-85%</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 inline-block" />
              <span className="text-[#13734D] dark:text-[#64D6A1] font-bold">85-100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
        <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Perlu Fokus Latihan</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-xl font-black text-rose-700 dark:text-rose-300">{strugglingNodes.length} Modul</div>
          <p className="text-[10px] text-slate-600 dark:text-slate-300">Nilai rendah atau perlu penguatan</p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Total Revisit &amp; Latihan</span>
            <RefreshCw className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-xl font-black text-amber-800 dark:text-amber-300">{totalRevisitsCount} Sesi</div>
          <p className="text-[10px] text-slate-600 dark:text-slate-300">Frekuensi pengulangan materi</p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Rata-Rata Skor</span>
            <Target className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-xl font-black text-blue-800 dark:text-blue-300">{avgScore}%</div>
          <p className="text-[10px] text-slate-600 dark:text-slate-300">Dari {completedNodes.length} modul selesai</p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-3.5 space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Sudah Dikuasai</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xl font-black text-emerald-800 dark:text-emerald-300">{masteredNodes.length} Modul</div>
          <p className="text-[10px] text-slate-600 dark:text-slate-300">Pencapaian skor &ge;80%</p>
        </div>
      </div>

      {/* Filter Tabs Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 relative z-10">
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
              activeFilter === 'all'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Semua Modul ({searchedData.length})
          </button>
          <button
            onClick={() => setActiveFilter('struggling')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeFilter === 'struggling'
                ? 'bg-rose-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Perlu Latihan ({strugglingNodes.length})</span>
          </button>
          <button
            onClick={() => setActiveFilter('revisited')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeFilter === 'revisited'
                ? 'bg-amber-600 text-slate-900 dark:text-white shadow'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sering Dilihat ({highlyRevisitedNodes.length})</span>
          </button>
          <button
            onClick={() => setActiveFilter('mastered')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
              activeFilter === 'mastered'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Dikuasai ({masteredNodes.length})</span>
          </button>
        </div>

        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
          <span>Klik kartu modul untuk membuka &amp; latihan ulang</span>
        </div>
      </div>

      {/* Responsive Clean HTML/CSS Grid of Module Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 relative z-10">
        {filteredData.map((node) => {
          const isStruggling = node.isCompleted && node.struggleIndex > 45;
          const canOpen = canAccessModule(node.id);
          return (
            <button
              type="button"
              key={node.id}
              onClick={() => setSelectedHeatmapNode(node)}
              className="w-full min-h-32 text-left bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 transition-colors hover:border-slate-400 dark:hover:border-slate-600 cursor-pointer flex flex-col justify-between gap-3 group"
            >
              {/* Card Header Row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2 py-0.5 rounded-lg bg-indigo-500/10 dark:bg-indigo-950 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-mono font-bold text-[11px] shrink-0">
                    #{node.id}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-amber-400 transition-colors truncate">
                    {node.title}
                  </h3>
                </div>

                {isStruggling && (
                  <span className="px-2 py-1 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300 text-[10px] font-semibold shrink-0 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Perlu latihan
                  </span>
                )}
                {!canOpen && (
                  <span className="px-2 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-300 text-[10px] font-semibold shrink-0 flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Terkunci
                  </span>
                )}
              </div>

              {/* Subtitle / Badge */}
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {node.badge || node.subtitle || 'Modul AI'}
              </p>

              {/* Footer Row (Score + Revisit chip) */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800/80">
                <div>
                  {node.isCompleted ? (
                    <span
                      className={`text-xs font-extrabold ${
                        node.score >= 80
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : node.score >= 60
                          ? 'text-amber-800 dark:text-amber-300'
                          : 'text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      Skor: {node.score}%
                    </span>
                  ) : (
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                      Belum Selesai
                    </span>
                  )}
                </div>

                <span className="px-2 py-0.5 rounded-md bg-[#F8FAFC] dark:bg-[#222D3D] border border-[#D7DEE7] dark:border-[#344154] text-[#475569] dark:text-[#C0CAD8] text-[10px] font-bold flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 text-[#A94F00] dark:text-[#FFC15C]" />
                  <span>{node.revisits}x</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>
      {filteredData.length === 0 && (
        <p className="rounded-xl border border-[#D7DEE7] dark:border-[#344154] p-5 text-sm text-[#475569] dark:text-[#C0CAD8] text-center">
          Tidak ada modul pada kategori ini.
        </p>
      )}

      {/* Detail Modal / Quick Action Popup when cell clicked */}
      <AnimatePresence>
        {selectedHeatmapNode && (
          <div className="fixed inset-0 z-50 bg-[#17212F]/70 flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="bg-white dark:bg-[#1A2230] border border-[#D7DEE7] dark:border-[#344154] rounded-[24px] p-6 max-w-md w-full shadow-lg space-y-5 relative"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A94F00] dark:text-[#FFC15C]">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Modul {selectedHeatmapNode.id} · {selectedHeatmapNode.badge}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#17212F] dark:text-white">{selectedHeatmapNode.title}</h3>
                </div>
                <button
                  type="button"
                  aria-label="Tutup detail modul"
                  onClick={() => setSelectedHeatmapNode(null)}
                  className="text-[#475569] dark:text-[#C0CAD8] hover:text-[#17212F] dark:hover:text-white font-bold p-1.5 rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#222D3D] cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Status Breakdown */}
              <div className="bg-[#F8FAFC] dark:bg-[#222D3D] p-4 rounded-xl border border-[#D7DEE7] dark:border-[#344154] space-y-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#475569] dark:text-[#C0CAD8]">Skor Kuis Saat Ini:</span>
                  <span className={`font-bold ${selectedHeatmapNode.score >= 80 ? 'text-[#13734D] dark:text-[#64D6A1]' : selectedHeatmapNode.score < 60 ? 'text-rose-700 dark:text-rose-300' : 'text-[#A94F00] dark:text-[#FFC15C]'}`}>
                    {selectedHeatmapNode.isCompleted ? `${selectedHeatmapNode.score}%` : 'Belum Pernah Diuji'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#475569] dark:text-[#C0CAD8]">Frekuensi Dilihat Ulang:</span>
                  <span className="font-bold text-[#17212F] dark:text-white">{selectedHeatmapNode.revisits}x Sesi Latihan</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#475569] dark:text-[#C0CAD8]">Rekomendasi Tindakan:</span>
                  <span className="font-bold text-[#17212F] dark:text-white">
                    {!canAccessModule(selectedHeatmapNode.id)
                      ? 'Upgrade Paket untuk Akses Modul'
                      : !selectedHeatmapNode.isCompleted
                      ? 'Selesaikan Modul Ini Pertama Kali'
                      : selectedHeatmapNode.score < 70
                      ? 'Ulangi Kuis Modul Ini'
                      : 'Pertahankan Mastery'}
                  </span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    if (!canAccessModule(selectedHeatmapNode.id)) {
                      onOpenUpgradeModal?.(selectedHeatmapNode.id);
                      setSelectedHeatmapNode(null);
                      return;
                    }
                    if (onIncrementRevisit) {
                      onIncrementRevisit(selectedHeatmapNode.id);
                    }
                    onSelectModule(selectedHeatmapNode.id);
                    setSelectedHeatmapNode(null);
                  }}
                  className="w-full min-h-[42px] bg-[#FFB034] hover:bg-amber-400 text-[#17212F] font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 text-xs transition-colors cursor-pointer"
                >
                  <span>
                    {!canAccessModule(selectedHeatmapNode.id)
                      ? 'Upgrade untuk membuka modul'
                      : selectedHeatmapNode.isCompleted
                      ? 'Mulai Latihan Ulang'
                      : 'Mulai Modul Ini'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {onIncrementRevisit && canAccessModule(selectedHeatmapNode.id) && (
                  <button
                    type="button"
                    onClick={() => {
                      onIncrementRevisit(selectedHeatmapNode.id);
                    }}
                    className="w-full sm:w-auto min-h-[42px] bg-[#F8FAFC] dark:bg-[#222D3D] hover:bg-[#E2E8F0] dark:hover:bg-[#344154] border border-[#D7DEE7] dark:border-[#344154] text-[#17212F] dark:text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#A94F00] dark:text-[#FFC15C]" />
                    <span>Catat Revisit (+1)</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
