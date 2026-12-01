import React, { useEffect, useState } from 'react';
import { CourseModule, UserProgress } from '../types';
import { ModuleOverview } from './ModuleOverview';
import { InteractiveReplicaViewer } from './InteractiveReplicaViewer';
import { PromptingGuideSection } from './PromptingGuideSection';
import { QuizComponent } from './QuizComponent';
import { PersonalNotes } from './PersonalNotes';
import { getSectionCheckpointQuestion } from '../lib/miniQuizData';
import { ArrowLeft, BookOpen, Monitor, HelpCircle, CheckCircle2, Sparkles } from 'lucide-react';

interface ModuleViewProps {
  module: CourseModule;
  progress: UserProgress;
  onBackToPath: () => void;
  onSectionChange: (section: 'overview' | 'replica' | 'prompting' | 'quiz') => void;
  onQuizComplete: (moduleId: number, score: number) => void;
  onNextModule?: () => void;
  onCompleteCheckpoint?: (checkpointId: string, xpBonus: number) => void;
}

export const ModuleView: React.FC<ModuleViewProps> = ({
  module,
  progress,
  onBackToPath,
  onSectionChange,
  onQuizComplete,
  onNextModule,
  onCompleteCheckpoint,
}) => {
  const activeSection = progress.activeSection || 'overview';
  const isCompleted = progress.completedModules.includes(module.id);
 const completedCheckpoints = progress.completedCheckpoints || [];
 const isCheckpointComplete = (checkpointId: string) => isCompleted || completedCheckpoints.includes(checkpointId);
 const canAdvanceToReplica = isCheckpointComplete(getSectionCheckpointQuestion(module, 'overview').id);
 const canAdvanceToPrompting = isCompleted || (
 canAdvanceToReplica &&
 isCheckpointComplete(`m${module.id}-replica-practice`) &&
 isCheckpointComplete(getSectionCheckpointQuestion(module, 'replica').id)
 );
 const canAdvanceToQuiz = isCompleted || (
 canAdvanceToPrompting && isCheckpointComplete(getSectionCheckpointQuestion(module, 'prompting').id)
 );
 const visibleSection = activeSection === 'quiz' && !canAdvanceToQuiz
 ? 'overview'
 : activeSection === 'prompting' && !canAdvanceToPrompting
 ? 'overview'
 : activeSection === 'replica' && !canAdvanceToReplica
 ? 'overview'
 : activeSection;
  const [toastMessage, setToastMessage] = useState<string | null>(null);

 useEffect(() => {
 if (visibleSection !== activeSection) onSectionChange(visibleSection);
 }, [activeSection, onSectionChange, visibleSection]);

 const requestSectionChange = (section: 'overview' | 'replica' | 'prompting' | 'quiz') => {
 const allowed = section === 'overview'
 || (section === 'replica' && canAdvanceToReplica)
 || (section === 'prompting' && canAdvanceToPrompting)
 || (section === 'quiz' && canAdvanceToQuiz);
 if (!allowed) return;
 if (visibleSection === 'quiz' && section !== 'quiz' && !isCompleted && !window.confirm('Progres kuis tersimpan otomatis. Yakin keluar dari kuis?')) return;
 onSectionChange(section);
 };

 const handleBackToPath = () => {
 if (visibleSection === 'quiz' && !isCompleted && !window.confirm('Progres kuis tersimpan otomatis. Yakin keluar dari kuis?')) return;
 onBackToPath();
 };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6 pb-12 relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-2xl bg-slate-900 dark:bg-slate-800 text-white font-bold text-xs shadow-2xl border border-slate-700 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Header Navigation */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white dark:bg-[#0d1322] border border-slate-200 dark:border-slate-800 shadow-sm p-3.5 sm:p-4 rounded-3xl">
        <button
 onClick={handleBackToPath}
          className="px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white text-xs font-bold flex items-center gap-2 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer shrink-0 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 text-slate-700 dark:text-slate-300" /> Kembali <span className="hidden sm:inline">ke Peta Jalan</span>
        </button>

        {/* Section Tabs Stepper */}
        <div className="flex items-center gap-1.5 bg-slate-100/90 dark:bg-slate-900/90 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 w-full md:w-auto overflow-x-auto">
          <button
 onClick={() => requestSectionChange('overview')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap cursor-pointer ${
 visibleSection === 'overview'
                ? 'bg-slate-900 text-white dark:bg-[#ffb034] dark:text-slate-950 font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            1. Pengenalan & Keunggulan
          </button>

          <button
 onClick={() => requestSectionChange('replica')}
 disabled={!canAdvanceToReplica}
 title={!canAdvanceToReplica ? 'Jawab checkpoint pengenalan terlebih dahulu.' : undefined}
 className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
 visibleSection === 'replica'
                ? 'bg-slate-900 text-white dark:bg-[#ffb034] dark:text-slate-950 font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            2. Tampilan Interaktif
          </button>

          <button
 onClick={() => requestSectionChange('prompting')}
 disabled={!canAdvanceToPrompting}
 title={!canAdvanceToPrompting ? 'Coba simulasi dan jawab checkpoint terlebih dahulu.' : undefined}
 className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
 visibleSection === 'prompting'
                ? 'bg-slate-900 text-white dark:bg-[#ffb034] dark:text-slate-950 font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            3. Cara Prompting
          </button>

          <button
 onClick={() => requestSectionChange('quiz')}
 disabled={!canAdvanceToQuiz}
 title={!canAdvanceToQuiz ? 'Selesaikan seluruh checkpoint dan praktik sebelum kuis akhir.' : undefined}
 className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all whitespace-nowrap cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${
 visibleSection === 'quiz'
                ? 'bg-slate-900 text-white dark:bg-[#ffb034] dark:text-slate-950 font-bold shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white dark:hover:bg-slate-800'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            4. Kuis Akhir
            {isCompleted && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-1" />}
          </button>
        </div>
      </div>

      {/* Active Section Content */}
      <div className="animate-fadeIn space-y-6">
 {!canAdvanceToQuiz && (
 <p className="text-xs text-slate-600 dark:text-slate-400">
 Selesaikan checkpoint dan praktik simulasi secara berurutan untuk membuka kuis akhir.
 </p>
 )}
 {visibleSection === 'overview' && (
          <ModuleOverview
            module={module}
 canAdvance={canAdvanceToReplica}
 onAdvanceToReplica={() => requestSectionChange('replica')}
            completedCheckpoints={progress.completedCheckpoints}
            onCompleteCheckpoint={onCompleteCheckpoint}
          />
        )}

 {visibleSection === 'replica' && (
          <InteractiveReplicaViewer
            module={module}
 canAdvance={canAdvanceToPrompting}
 onAdvanceToQuiz={() => requestSectionChange('prompting')}
            completedCheckpoints={progress.completedCheckpoints}
            onCompleteCheckpoint={onCompleteCheckpoint}
          />
        )}

 {visibleSection === 'prompting' && (
          <PromptingGuideSection
            module={module}
 canAdvance={canAdvanceToQuiz}
 onAdvanceToQuiz={() => requestSectionChange('quiz')}
            completedCheckpoints={progress.completedCheckpoints}
            onCompleteCheckpoint={onCompleteCheckpoint}
          />
        )}

 {visibleSection === 'quiz' && (
          <QuizComponent
            module={module}
            onQuizComplete={(score) => onQuizComplete(module.id, score)}
            onNextModule={onNextModule}
          />
        )}

        {/* Personal Notes Section for the Current Module */}
        <PersonalNotes module={module} onShowToast={showToast} />
      </div>
    </div>
  );
};
