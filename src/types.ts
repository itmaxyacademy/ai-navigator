export interface Hotspot {
  id: string;
  x: number; // percentage position X
  y: number; // percentage position Y
  title: string;
  description: string;
  iconName?: string;
  tag?: string;
}

export interface DragDropMatchPair {
  id: string;
  term: string;
  match: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  questionType?: 'multiple-choice' | 'drag-drop';
  matchPairs?: DragDropMatchPair[];
}

export interface BankQuestionOption {
  id: string;
  text: string;
}

export type QuestionSource = 'lesson' | 'visual' | 'flashcard' | 'practice' | 'guide';

export interface BankQuestion {
  id: string;
  question: string;
  options: BankQuestionOption[];
  correctOptionId: string;
  explanation: string;
  source?: QuestionSource;
  questionType?: 'multiple-choice' | 'drag-drop';
  matchPairs?: DragDropMatchPair[];
}

export interface ModuleQuestionBank {
  moduleId: number;
  moduleName: string;
  questions: BankQuestion[];
}

export interface QuestionBankDatabase {
  modules: ModuleQuestionBank[];
}

export interface LLMAdvantage {
  title: string;
  description: string;
  icon: string;
}

export interface LessonSection {
  title: string;
  content: string;
}

export interface ModuleSectionContent {
  overview: {
    tagline: string;
    description: string;
    developer: string;
    releaseYear: string;
    keyAdvantages: LLMAdvantage[];
    lessonSections?: LessonSection[];
    bestFor: string[];
    uniqueCapabilities: string[];
  };
  interactiveReplica: {
    llmName: string;
    badgeText: string;
    themeColor: string;
    initialPrompt: string;
    simulatedResponse: string;
    hotspots: Hotspot[];
    specialControls?: {
      type:
        | 'matrix-lab'
        | 'token-playground'
        | 'before-after-prompt'
        | 'rctfa-builder'
        | 'gemini-workspace'
        | 'chatgpt-workspace'
        | 'claude-workspace'
        | 'notebooklm-studio'
        | 'google-ai-studio'
        | 'skill-builder'
        | 'productivity-planner';
      title: string;
      description: string;
    };
  };
  quiz?: QuizQuestion[];
  checkpoints?: Partial<Record<'overview' | 'replica' | 'prompting', Omit<QuizQuestion, 'id'> & { title: string }>>;
}

export interface CourseModule {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  icon: string;
  badge: string;
  estimatedMinutes: number;
  content: ModuleSectionContent;
}

export type UserTier = 'free' | 'tier1' | 'tier2';

export interface CapstoneSubmission {
  name: string;
  email: string;
  title: string;
  capstoneUrl: string; // Link URL or text description of the capstone project
  submittedAt: string;
}

export interface UserLearningNote {
  id: string;
  moduleId: number | null;
  title: string;
  contentHtml: string;
  updatedAt: string;
  deleted?: boolean;
}

export interface QuizDraftRecord {
  selectedAnswers: Record<number, string>;
  dragAnswers: Record<number, Record<string, string>>;
  currentQuestionIdx: number;
  answeredCount: number;
  updatedAt: string;
}

export interface PracticeDraftRecord {
  selectedByScenario?: Record<string, string>;
  lastAction?: string;
  updatedAt: string;
}

export interface OverviewDraftRecord {
  openedFlipCards?: string[];
  selectedCheckpoints?: Record<string, number>;
  updatedAt: string;
}

export interface UserProgress {
  userTier?: UserTier; // 'free' (Free Trial), 'tier1' (Modul 1-10), 'tier2' (VIP Master Modul 1-20)
  maxAllowedModuleId?: number; // e.g. 3 for free, 10 for tier1, 20 for tier2
  paidTiers?: UserTier[]; // List of owned tiers e.g. ['tier1', 'tier2']
  hasTier1?: boolean;
  hasTier2?: boolean;
  userName?: string;   // Display name from API session
  userEmail?: string;  // Email from API session
  userPhone?: string;  // Phone / WhatsApp number
  userInstitution?: string; // University / Institution / Organization
  hasDismissedOnboarding?: boolean; // Track if onboarding popup has been completed/dismissed
  packageName?: string; // e.g. 'Free Plan', 'Tier 1 - AI Practitioner', 'Tier 2 - VIP Master'
  subscriptionExpiredAt?: string | null; // ISO date string or null if no expiry
  completedModules: number[]; // Module IDs
  moduleScores: Record<number, number>; // moduleId -> score out of questions length
  currentModuleId: number;
  activeSection: 'overview' | 'replica' | 'quiz';
  xp: number;
  streakDays: number;
  unlockedBadges: string[];
  lastCompletedDate?: string;
  lastActiveDate?: string;
  dailyXpHistory?: Record<string, number>;
  dailyGoalMinutes?: number; // e.g. 15 minutes default
  dailyMinutesHistory?: Record<string, number>; // dateStr -> minutes learned today
  completedCheckpoints?: string[]; // IDs of mini-quiz checkpoints completed
  openedChests?: number[]; // IDs of opened treasure chests
  moduleRevisits?: Record<number, number>; // moduleId -> count of times revisited/practiced
  hasSeenCertPopup?: boolean; // track if user has seen certificate pop-up
  certName?: string;
  certEmail?: string;
  certPhone?: string;
  certInstitution?: string;
  certRequested?: boolean;
  certUuid?: string;
  certNumber?: string;
  completionCertUuid?: string;
  completionCertNumber?: string;
  capstoneCertUuid?: string;
  capstoneCertNumber?: string;
  isExpired?: boolean;
  expiredAt?: string | null;
  expiredDays?: number | null;
  assignedMentorId?: number | null;
  assignedMentorName?: string | null;
  mentorAssignedAt?: string | null;
  capstoneTitle?: string | null;
  capstoneUrl?: string | null;
  capstoneStatus?: string | null;
  capstoneScore?: number | null;
  capstoneNotes?: string | null;
  capstoneReviewedAt?: string | null;
  capstoneAssignedByMentor?: boolean | null;
  capstoneAssignedAt?: string | null;
  capstoneSubmission?: CapstoneSubmission;
  learningNotes?: UserLearningNote[];
  quizDrafts?: Record<number, QuizDraftRecord>;
  practiceDrafts?: Record<number, PracticeDraftRecord>;
  overviewDrafts?: Record<number, OverviewDraftRecord>;
  adminOverrideAt?: string;
}

export interface RCTFState {
  role: string;
  context: string;
  task: string;
  format: string;
  action: string;
}
