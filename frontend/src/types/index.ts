export type Language = 'en' | 'hi' | 'pa';

export type AgeGroup = '13-15' | '16-18';
export type KnowledgeLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type LearningGoal = 'Understand AI' | 'Use AI tools' | 'Learn prompting' | 'Build AI projects';
export type LearningStyle = 'Examples' | 'Visual explanations' | 'Practice' | 'Mixed';

export interface StudentProfile {
  id: string;
  name: string;
  age_group: AgeGroup;
  knowledge_level: KnowledgeLevel;
  tool_familiarity: string;
  interests: string;
  learning_goal: LearningGoal;
  learning_style: LearningStyle;
  language?: Language;
  current_streak: number;
  last_active_date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CurriculumModule {
  id: number;
  title: string;
  slug: string;
  category: string;
  level: KnowledgeLevel;
  estimated_minutes: number;
  icon: string;
  summary: string;
  objectives: string[];
  explanation: string;
  key_takeaways: string[];
  practical_examples: Array<{
    domain: string;
    description?: string;
    bad_prompt?: string;
    good_prompt?: string;
    scenario?: string;
    action?: string;
  }>;
  worked_example: Record<string, any>;
  interactive_activity: {
    type: string;
    component: string;
    title: string;
    instructions: string;
  };
  completed?: boolean;
  completed_at?: string | null;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
}

export interface QuizData {
  module_id: number;
  title: string;
  passing_percentage: number;
  total_questions: number;
  questions: QuizQuestion[];
}

export interface QuestionFeedback {
  question_id: string;
  question: string;
  options: string[];
  user_choice: number | null;
  correct_choice: number;
  is_correct: boolean;
  explanation: string;
}

export interface QuizSubmissionResult {
  success: boolean;
  module_id: number;
  score: number;
  total_questions: number;
  percentage: number;
  passed: boolean;
  feedback: QuestionFeedback[];
  recommendation: string;
  attempted_at: string;
}

export interface ProjectStep {
  step_number: number;
  title: string;
  instruction: string;
  deliverable: string;
}

export interface PracticalProject {
  id: string;
  title: string;
  tagline: string;
  category: string;
  difficulty: KnowledgeLevel;
  estimated_hours: number;
  prerequisites: string[];
  tags: string[];
  problem_statement: string;
  learning_objectives: string[];
  steps: ProjectStep[];
  example_io: Record<string, any>;
  testing_checklist: string[];
  completed?: boolean;
  is_completed?: boolean;
  completed_steps?: number[];
  last_updated_at?: string | null;
  relevance_score?: number;
}

export interface BadgeItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
}

export interface RecommendationResponse {
  student_profile: StudentProfile;
  recommended_lesson: CurriculumModule & {
    recommendation_type: 'revision' | 'goal_aligned' | 'sequential' | 'all_completed';
    recommendation_reason: string;
  } | null;
  needs_revision: {
    module_id: number;
    title: string;
    score: number;
    reason: string;
  } | null;
  recommended_projects: PracticalProject[];
  progress_percentage: number;
  completed_modules_count: number;
  total_modules_count: number;
  completed_module_ids: number[];
  average_quiz_score: number;
  current_streak: number;
  badges: BadgeItem[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  is_demo?: boolean;
  flagged?: boolean;
  provider?: string;
}

export type AvatarState = 'idle' | 'listening' | 'thinking' | 'speaking' | 'error';

export interface ResponsibleScenarioOption {
  text: string;
  correct: boolean;
  debrief: string;
}

export interface ResponsibleScenario {
  title: string;
  situation: string;
  options: ResponsibleScenarioOption[];
}

export interface ResponsibleAITopic {
  id: string;
  title: string;
  summary: string;
  icon: string;
  core_principles: string[];
  scenario: ResponsibleScenario;
}
