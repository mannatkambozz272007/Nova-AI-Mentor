import {
  StudentProfile,
  CurriculumModule,
  QuizData,
  QuizSubmissionResult,
  PracticalProject,
  RecommendationResponse,
  ResponsibleAITopic,
  Language
} from '../types';

const API_BASE = '/api';

export const CURRENT_STUDENT_ID = 'guest-student';

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const errorJson = await res.json().catch(() => ({}));
    throw new Error(errorJson.error || `Request failed with status ${res.status}`);
  }
  return res.json();
}

export const api = {
  // Profile
  async getProfile(studentId: string = CURRENT_STUDENT_ID): Promise<{ exists: boolean; profile: StudentProfile | null }> {
    const res = await fetch(`${API_BASE}/profile/${studentId}`);
    return handleResponse(res);
  },

  async saveProfile(profile: Partial<StudentProfile>): Promise<{ success: boolean; student_id: string; language: string; message: string }> {
    const res = await fetch(`${API_BASE}/profile`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });
    return handleResponse(res);
  },

  async setLanguage(language: Language, studentId: string = CURRENT_STUDENT_ID): Promise<{ success: boolean; language: Language; message: string }> {
    const res = await fetch(`${API_BASE}/profile/language`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: studentId, language }),
    });
    return handleResponse(res);
  },

  async seedDemoProfile(): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/profile/demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    return handleResponse(res);
  },

  async resetProfile(studentId: string = CURRENT_STUDENT_ID): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/profile/reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: studentId }),
    });
    return handleResponse(res);
  },

  // Curriculum
  async getCurriculum(studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<{ modules: CurriculumModule[]; language: string }> {
    const res = await fetch(`${API_BASE}/curriculum?student_id=${studentId}&lang=${lang}`);
    return handleResponse(res);
  },

  async getModule(moduleId: number, studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<CurriculumModule> {
    const res = await fetch(`${API_BASE}/curriculum/${moduleId}?student_id=${studentId}&lang=${lang}`);
    return handleResponse(res);
  },

  async completeModule(moduleId: number, completed: boolean = true, studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<{ success: boolean; module_id: number; completed: boolean }> {
    const res = await fetch(`${API_BASE}/curriculum/${moduleId}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: studentId, completed, lang }),
    });
    return handleResponse(res);
  },

  // Quizzes
  async getQuiz(moduleId: number, lang: string = 'en'): Promise<QuizData> {
    const res = await fetch(`${API_BASE}/quizzes/${moduleId}?lang=${lang}`);
    return handleResponse(res);
  },

  async submitQuiz(moduleId: number, answers: number[], studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<QuizSubmissionResult> {
    const res = await fetch(`${API_BASE}/quizzes/${moduleId}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: studentId, answers, lang }),
    });
    return handleResponse(res);
  },

  async getQuizHistory(studentId: string = CURRENT_STUDENT_ID): Promise<{ history: any[] }> {
    const res = await fetch(`${API_BASE}/quizzes/history?student_id=${studentId}`);
    return handleResponse(res);
  },

  // Projects
  async getProjects(studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<{ projects: PracticalProject[]; language: string }> {
    const res = await fetch(`${API_BASE}/projects?student_id=${studentId}&lang=${lang}`);
    return handleResponse(res);
  },

  async getProject(projectId: string, studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<PracticalProject> {
    const res = await fetch(`${API_BASE}/projects/${projectId}?student_id=${studentId}&lang=${lang}`);
    return handleResponse(res);
  },

  async toggleProjectStep(projectId: string, stepNumber: number, completed: boolean, studentId: string = CURRENT_STUDENT_ID): Promise<{ success: boolean; completed_steps: number[] }> {
    const res = await fetch(`${API_BASE}/projects/${projectId}/step`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: studentId, step_number: stepNumber, completed }),
    });
    return handleResponse(res);
  },

  async completeProject(projectId: string, completed: boolean = true, studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${API_BASE}/projects/${projectId}/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: studentId, completed, lang }),
    });
    return handleResponse(res);
  },

  // Personalization & Dashboard
  async getRecommendations(studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<RecommendationResponse> {
    const res = await fetch(`${API_BASE}/recommendations?student_id=${studentId}&lang=${lang}`);
    return handleResponse(res);
  },

  async getDashboardSummary(studentId: string = CURRENT_STUDENT_ID, lang: string = 'en'): Promise<RecommendationResponse & { recent_activities: any[] }> {
    const res = await fetch(`${API_BASE}/recommendations/dashboard?student_id=${studentId}&lang=${lang}`);
    return handleResponse(res);
  },

  // Chat
  async getChatStatus(): Promise<{ provider: string; is_demo_mode: boolean; is_configured: boolean; supported_languages: string[]; message: string }> {
    const res = await fetch(`${API_BASE}/chat/status`);
    return handleResponse(res);
  },

  async sendChatMessage(
    messages: Array<{ role: string; content: string }>,
    studentId: string = CURRENT_STUDENT_ID,
    language: string = 'en'
  ): Promise<{
    response: string;
    is_demo: boolean;
    provider: string;
    flagged?: boolean;
    flag_reason?: string;
    language?: string;
  }> {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: studentId, messages, language }),
    });
    return handleResponse(res);
  },

  // Responsible AI
  async getResponsibleTopics(lang: string = 'en'): Promise<{ topics: ResponsibleAITopic[]; language: string }> {
    const res = await fetch(`${API_BASE}/responsible-ai?lang=${lang}`);
    return handleResponse(res);
  },
};
