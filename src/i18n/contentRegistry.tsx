import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { BankQuestion, CourseModule } from '../types';
import type { Language } from './translations';
import type { GlossaryCategory, GlossaryTerm } from '../data/glossaryData';
import type { LessonDiagramSpec } from '../data/lessonDiagrams';
import type { ModuleVisualConfig } from '../data/moduleVisualData';
import type { ModuleMatrixConfig } from '../data/simulatorScenarios';
import type { ModuleAnimationScene } from '../data/moduleAnimationScenes';
import type { ModuleFlipCardDeck } from '../data/moduleFlipCards';
import type { DailyChallengeSet } from '../data/dailyChallenges';
import type { Flashcard } from '../data/flashcards';
import type { LearningTip } from '../data/learningTips';
import type { CapstoneTopic } from '../data/capstoneBank';
import type { BadgeDefinition } from '../lib/achievementsData';

export interface TranslatedBankQuestion {
  question: string;
  options?: Record<string, string>;
  matchPairs?: Record<string, { term: string; match: string }>;
  explanation: string;
}

export interface TranslatedGlossaryEntry {
  term: string;
  aka?: string;
  category: string;
  definition: string;
  example?: string;
}

export interface TranslatedCoreBundle {
  dailyChallenges: Record<
    string,
    {
      title: string;
      questions: Record<
        string,
        { topic: string; question: string; options: string[]; explanation: string }
      >;
    }
  >;
  flashcards: Record<string, Flashcard>;
  badges: Record<string, { title: string; description: string; conditionDescription: string }>;
  capstoneBank: Record<string, CapstoneTopic>;
  learningTips: Record<string, LearningTip>;
  roadmapGroups: Record<string, { title: string; subtitle: string; badge: string }>;
  treasureChests: Record<
    string,
    {
      title: string;
      bonusToolName: string;
      badgeReward: string;
      description: string;
      miniTutorial: { overview: string; keyTips: string[]; samplePrompt: string };
    }
  >;
  checkpointMilestones: Record<string, { title: string; levelBadge: string; message: string }>;
}

export interface EnContentBundle {
  modules: Record<string, CourseModule>;
  questionBank: Record<string, TranslatedBankQuestion>;
  glossary: Record<string, TranslatedGlossaryEntry>;
  diagrams: Record<string, LessonDiagramSpec>;
  visuals: Record<string, ModuleVisualConfig>;
  scenarios: Record<string, ModuleMatrixConfig>;
  animations: Record<string, ModuleAnimationScene>;
  flipcards: Record<string, ModuleFlipCardDeck>;
  core: TranslatedCoreBundle;
}

export const GLOSSARY_CATEGORIES_EN: Record<GlossaryCategory, string> = {
  'Fondasi & Mekanisme': 'Foundations & Mechanics',
  'Prompting & Framework': 'Prompting & Frameworks',
  'Platform & Builder': 'Platforms & Builders',
  'Agent, MCP & Skill': 'Agents, MCP & Skills',
  'Etika, Privasi & Strategi': 'Ethics, Privacy & Strategy',
};

let cachedEnBundle: EnContentBundle | null = null;
let pendingPromise: Promise<EnContentBundle> | null = null;

export async function loadEnContentBundle(): Promise<EnContentBundle> {
  if (cachedEnBundle) return cachedEnBundle;
  if (!pendingPromise) {
    pendingPromise = Promise.all([
      import('./en/modulesPart1.en.json'),
      import('./en/modulesPart2.en.json'),
      import('./en/questionBank.en.json'),
      import('./en/glossary.en.json'),
      import('./en/diagrams.en.json'),
      import('./en/visuals.en.json'),
      import('./en/scenarios.en.json'),
      import('./en/animations.en.json'),
      import('./en/flipcards.en.json'),
      import('./en/core.en.json'),
    ])
      .then(([m1, m2, qb, gl, diag, vis, scen, anim, fc, core]) => {
        cachedEnBundle = {
          modules: {
            ...(m1.default as unknown as Record<string, CourseModule>),
            ...(m2.default as unknown as Record<string, CourseModule>),
          },
          questionBank: qb.default as unknown as Record<string, TranslatedBankQuestion>,
          glossary: gl.default as unknown as Record<string, TranslatedGlossaryEntry>,
          diagrams: diag.default as unknown as Record<string, LessonDiagramSpec>,
          visuals: vis.default as unknown as Record<string, ModuleVisualConfig>,
          scenarios: scen.default as unknown as Record<string, ModuleMatrixConfig>,
          animations: anim.default as unknown as Record<string, ModuleAnimationScene>,
          flipcards: fc.default as unknown as Record<string, ModuleFlipCardDeck>,
          core: core.default as unknown as TranslatedCoreBundle,
        };
        return cachedEnBundle;
      })
      .catch((err) => {
        pendingPromise = null;
        throw err;
      });
  }
  return pendingPromise;
}

interface ContentLocaleContextValue {
  language: Language;
  enBundle: EnContentBundle | null;
  isLoadingEn: boolean;
}

const ContentLocaleContext = createContext<ContentLocaleContextValue>({
  language: 'id',
  enBundle: null,
  isLoadingEn: false,
});

export const ContentLocaleProvider: React.FC<{
  language: Language;
  children: React.ReactNode;
}> = ({ language, children }) => {
  const [enBundle, setEnBundle] = useState<EnContentBundle | null>(cachedEnBundle);
  const [isLoadingEn, setIsLoadingEn] = useState(false);

  useEffect(() => {
    if (language !== 'en') return;
    if (cachedEnBundle) {
      setEnBundle(cachedEnBundle);
      return;
    }
    let cancelled = false;
    setIsLoadingEn(true);
    loadEnContentBundle()
      .then((bundle) => {
        if (!cancelled) {
          setEnBundle(bundle);
          setIsLoadingEn(false);
        }
      })
      .catch((err) => {
        console.error('Failed loading English content bundle:', err);
        if (!cancelled) setIsLoadingEn(false);
      });
    return () => {
      cancelled = true;
    };
  }, [language]);

  const value = useMemo<ContentLocaleContextValue>(
    () => ({
      language,
      enBundle: language === 'en' ? enBundle : null,
      isLoadingEn: language === 'en' && isLoadingEn,
    }),
    [language, enBundle, isLoadingEn]
  );

  return <ContentLocaleContext.Provider value={value}>{children}</ContentLocaleContext.Provider>;
};

export function useContentLocale() {
  return useContext(ContentLocaleContext);
}

export function localizeModule(
  mod: CourseModule,
  language: Language,
  enBundle: EnContentBundle | null
): CourseModule {
  if (language !== 'en' || !enBundle) return mod;
  return enBundle.modules[String(mod.id)] || mod;
}

export function useLocalizedModules(modules: CourseModule[]): CourseModule[] {
  const { language, enBundle } = useContentLocale();
  return useMemo(() => {
    if (language !== 'en' || !enBundle) return modules;
    return modules.map((m) => enBundle.modules[String(m.id)] || m);
  }, [modules, language, enBundle]);
}

export function useLocalizedModule(module: CourseModule | undefined): CourseModule | undefined {
  const { language, enBundle } = useContentLocale();
  return useMemo(() => {
    if (!module || language !== 'en' || !enBundle) return module;
    return enBundle.modules[String(module.id)] || module;
  }, [module, language, enBundle]);
}

export function localizeQuestion(
  q: BankQuestion,
  language: Language,
  enBundle: EnContentBundle | null
): BankQuestion {
  if (language !== 'en' || !enBundle) return q;
  const tr = enBundle.questionBank[q.id];
  if (!tr) return q;
  return {
    ...q,
    question: tr.question || q.question,
    explanation: tr.explanation || q.explanation,
    options: tr.options
      ? q.options.map((opt) => ({
          ...opt,
          text: tr.options?.[opt.id] || opt.text,
        }))
      : q.matchPairs && tr.matchPairs
      ? q.options.map((opt) => ({
          ...opt,
          text: tr.matchPairs?.[opt.id]?.term || opt.text,
        }))
      : q.options,
    matchPairs:
      q.matchPairs && tr.matchPairs
        ? q.matchPairs.map((pair) => ({
            ...pair,
            term: tr.matchPairs?.[pair.id]?.term || pair.term,
            match: tr.matchPairs?.[pair.id]?.match || pair.match,
          }))
        : q.matchPairs,
  };
}

export function localizeGlossaryTerm(
  term: GlossaryTerm,
  language: Language,
  enBundle: EnContentBundle | null
): GlossaryTerm & { categoryLabel: string } {
  if (language !== 'en' || !enBundle) {
    return { ...term, categoryLabel: term.category };
  }
  const tr = enBundle.glossary[term.id];
  const categoryLabel = GLOSSARY_CATEGORIES_EN[term.category] || term.category;
  if (!tr) return { ...term, categoryLabel };
  return {
    ...term,
    term: tr.term || term.term,
    aka: tr.aka ?? term.aka,
    definition: tr.definition || term.definition,
    example: tr.example ?? term.example,
    categoryLabel: tr.category || categoryLabel,
  };
}

export function localizeDiagram(
  key: string,
  spec: LessonDiagramSpec | undefined,
  language: Language,
  enBundle: EnContentBundle | null
): LessonDiagramSpec | undefined {
  if (!spec || language !== 'en' || !enBundle) return spec;
  return enBundle.diagrams[key] || spec;
}

export function localizeVisual(
  moduleId: number,
  config: ModuleVisualConfig | undefined,
  language: Language,
  enBundle: EnContentBundle | null
): ModuleVisualConfig | undefined {
  if (!config || language !== 'en' || !enBundle) return config;
  return enBundle.visuals[String(moduleId)] || config;
}

export function localizeScenario(
  moduleId: number,
  config: ModuleMatrixConfig | undefined,
  language: Language,
  enBundle: EnContentBundle | null
): ModuleMatrixConfig | undefined {
  if (!config || language !== 'en' || !enBundle) return config;
  return enBundle.scenarios[String(moduleId)] || config;
}

export function localizeAnimation(
  moduleId: number,
  scene: ModuleAnimationScene | undefined,
  language: Language,
  enBundle: EnContentBundle | null
): ModuleAnimationScene | undefined {
  if (!scene || language !== 'en' || !enBundle) return scene;
  return enBundle.animations[String(moduleId)] || scene;
}

export function localizeFlipDeck(
  moduleId: number,
  deck: ModuleFlipCardDeck | undefined,
  language: Language,
  enBundle: EnContentBundle | null
): ModuleFlipCardDeck | undefined {
  if (!deck || language !== 'en' || !enBundle) return deck;
  return enBundle.flipcards[String(moduleId)] || deck;
}

export function localizeBadge(
  badge: BadgeDefinition,
  language: Language,
  enBundle: EnContentBundle | null
): BadgeDefinition {
  if (language !== 'en' || !enBundle) return badge;
  const tr = enBundle.core.badges?.[badge.id];
  if (!tr) return badge;
  return { ...badge, ...tr };
}

export function localizeDailySet(
  set: DailyChallengeSet,
  language: Language,
  enBundle: EnContentBundle | null
): DailyChallengeSet {
  if (language !== 'en' || !enBundle) return set;
  const trSet = enBundle.core.dailyChallenges?.[set.id];
  if (!trSet) return set;
  return {
    ...set,
    title: trSet.title || set.title,
    questions: set.questions.map((q) => {
      const trQ = trSet.questions?.[q.id];
      if (!trQ) return q;
      return {
        ...q,
        topic: trQ.topic || q.topic,
        question: trQ.question || q.question,
        options: trQ.options?.length === q.options.length ? trQ.options : q.options,
        explanation: trQ.explanation || q.explanation,
      };
    }),
  };
}

export function localizeFlashcard(
  card: Flashcard,
  language: Language,
  enBundle: EnContentBundle | null
): Flashcard {
  if (language !== 'en' || !enBundle) return card;
  return enBundle.core.flashcards?.[card.id] || card;
}

export function localizeTip(
  tip: LearningTip,
  language: Language,
  enBundle: EnContentBundle | null
): LearningTip {
  if (language !== 'en' || !enBundle) return tip;
  return enBundle.core.learningTips?.[tip.id] || tip;
}

export function localizeCapstoneTopic(
  topic: CapstoneTopic,
  language: Language,
  enBundle: EnContentBundle | null
): CapstoneTopic {
  if (language !== 'en' || !enBundle) return topic;
  return enBundle.core.capstoneBank?.[topic.id] || topic;
}
