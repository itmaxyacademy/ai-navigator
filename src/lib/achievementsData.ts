import { UserProgress } from '../types';

export interface BadgeDefinition {
  id: string;
  title: string;
  category: 'milestone';
  description: string;
  iconName: 'Zap' | 'Trophy' | 'Flame' | 'Sparkles' | 'Target' | 'CheckCircle2' | 'Award' | 'Star' | 'Compass' | 'ShieldCheck' | 'Video' | 'Music' | 'Bot' | 'Layers';
  gradientBg: string;
  borderColor: string;
  iconColor: string;
  xpReward: number;
  conditionDescription: string;
  checkUnlocked: (progress: UserProgress, totalModules: number) => boolean;
  getCalculatedProgress: (progress: UserProgress, totalModules: number) => { current: number; max: number; percent: number };
}

const checkRangeCompleted = (completedModules: number[] = [], start: number, end: number) => {
  let count = 0;
  for (let i = start; i <= end; i++) {
    if (completedModules.includes(i)) count++;
  }
  return count;
};

export const BADGES_LIST: BadgeDefinition[] = [
  {
    id: 'group_1',
    title: 'KELOMPOK 1: Fondasi & Batasan AI',
    category: 'milestone',
    description: 'Sejarah AI, cara kerja LLM, dan limitasi sistem generatif.',
    iconName: 'Compass',
    gradientBg: 'from-cyan-500/20 via-indigo-900/40 to-slate-900',
    borderColor: 'border-cyan-500/50',
    iconColor: 'text-cyan-400',
    xpReward: 100,
    conditionDescription: 'Selesaikan Modul 1 - 3',
    checkUnlocked: (p) => checkRangeCompleted(p.completedModules, 1, 3) === 3,
    getCalculatedProgress: (p) => {
      const current = checkRangeCompleted(p.completedModules, 1, 3);
      return { current, max: 3, percent: Math.round((current / 3) * 100) };
    },
  },
  {
    id: 'group_2',
    title: 'KELOMPOK 2: Etika, 4D & RCTF-A Prompting',
    category: 'milestone',
    description: 'Regulasi AI di Indonesia, 4D Framework, Effective Prompting, dan RCTF-A.',
    iconName: 'ShieldCheck',
    gradientBg: 'from-emerald-500/20 via-teal-900/40 to-slate-900',
    borderColor: 'border-emerald-500/50',
    iconColor: 'text-emerald-400',
    xpReward: 200,
    conditionDescription: 'Selesaikan Modul 4 - 8',
    checkUnlocked: (p) => checkRangeCompleted(p.completedModules, 4, 8) === 5,
    getCalculatedProgress: (p) => {
      const current = checkRangeCompleted(p.completedModules, 4, 8);
      return { current, max: 5, percent: Math.round((current / 5) * 100) };
    },
  },
  {
    id: 'group_3',
    title: 'KELOMPOK 3: Ekosistem Gemini, GPT & Claude',
    category: 'milestone',
    description: 'Penguasaan workspace lengkap Gemini, ChatGPT, dan Claude.',
    iconName: 'Layers',
    gradientBg: 'from-amber-500/20 via-orange-900/40 to-slate-900',
    borderColor: 'border-amber-500/50',
    iconColor: 'text-amber-400',
    xpReward: 300,
    conditionDescription: 'Selesaikan Modul 9 - 11',
    checkUnlocked: (p) => checkRangeCompleted(p.completedModules, 9, 11) === 3,
    getCalculatedProgress: (p) => {
      const current = checkRangeCompleted(p.completedModules, 9, 11);
      return { current, max: 3, percent: Math.round((current / 3) * 100) };
    },
  },
  {
    id: 'group_4',
    title: 'KELOMPOK 4: Grounded AI, PRD & Ekstensibilitas',
    category: 'milestone',
    description: 'NotebookLM, Google AI Studio & PRD, Connector, Skills, dan Plugin.',
    iconName: 'Bot',
    gradientBg: 'from-purple-500/20 via-indigo-900/40 to-slate-900',
    borderColor: 'border-purple-500/50',
    iconColor: 'text-purple-400',
    xpReward: 400,
    conditionDescription: 'Selesaikan Modul 12 - 16',
    checkUnlocked: (p) => checkRangeCompleted(p.completedModules, 12, 16) === 5,
    getCalculatedProgress: (p) => {
      const current = checkRangeCompleted(p.completedModules, 12, 16);
      return { current, max: 5, percent: Math.round((current / 5) * 100) };
    },
  },
  {
    id: 'group_5',
    title: 'KELOMPOK 5: Lanskap Terkini, Produktivitas, Kompendium & AI Tools',
    category: 'milestone',
    description: 'Lanskap AI & Proyeksi Ekosistem, AI for Productivity, Kompendium 50 Kosakata AI, serta Panduan AI Tools 20 Bidang.',
    iconName: 'Trophy',
    gradientBg: 'from-blue-500/20 via-indigo-900/40 to-slate-900',
    borderColor: 'border-blue-500/50',
    iconColor: 'text-blue-400',
    xpReward: 500,
    conditionDescription: 'Selesaikan Modul 17 - 20',
    checkUnlocked: (p) => checkRangeCompleted(p.completedModules, 17, 20) === 4,
    getCalculatedProgress: (p) => {
      const current = checkRangeCompleted(p.completedModules, 17, 20);
      return { current, max: 4, percent: Math.round((current / 4) * 100) };
    },
  },
];
