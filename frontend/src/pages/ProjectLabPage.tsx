import React, { useState, useEffect } from 'react';
import {
  Hammer,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  Terminal,
  SearchCheck,
  Calendar,
  Leaf,
  Layers,
  Loader2
} from 'lucide-react';
import { PracticalProject, StudentProfile } from '../types';
import { api } from '../services/api';
import { useLanguage } from '../context/LanguageContext';

interface ProjectLabPageProps {
  initialProjectId?: string | null;
  profile: StudentProfile | null;
  onNavigate: (route: string) => void;
}

export const ProjectLabPage: React.FC<ProjectLabPageProps> = ({
  initialProjectId,
  profile,
  onNavigate,
}) => {
  const { language, t } = useLanguage();
  const [projects, setProjects] = useState<PracticalProject[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(initialProjectId || 'project-prompt-builder');
  const [loading, setLoading] = useState(true);

  const studentId = profile?.id || 'guest-student';

  useEffect(() => {
    loadProjects();
  }, [studentId, language]);

  useEffect(() => {
    if (initialProjectId) {
      setSelectedProjectId(initialProjectId);
    }
  }, [initialProjectId]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      const res = await api.getProjects(studentId, language);
      setProjects(res.projects);
    } catch (err) {
      console.error('Failed to load projects:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStep = async (projectId: string, stepNumber: number, currentCompleted: boolean) => {
    try {
      await api.toggleProjectStep(projectId, stepNumber, !currentCompleted, studentId);
      setProjects(prev => prev.map(p => {
        if (p.id !== projectId) return p;
        const currentSteps = new Set(p.completed_steps || []);
        if (currentCompleted) {
          currentSteps.delete(stepNumber);
        } else {
          currentSteps.add(stepNumber);
        }
        return {
          ...p,
          completed_steps: Array.from(currentSteps)
        };
      }));
    } catch (err) {
      console.error('Error toggling step:', err);
    }
  };

  const handleCompleteProject = async (projectId: string, currentCompleted: boolean) => {
    try {
      await api.completeProject(projectId, !currentCompleted, studentId, language);
      setProjects(prev => prev.map(p => {
        if (p.id !== projectId) return p;
        const allSteps = !currentCompleted ? p.steps.map(s => s.step_number) : [];
        return {
          ...p,
          completed: !currentCompleted,
          completed_steps: allSteps
        };
      }));
    } catch (err) {
      console.error('Error completing project:', err);
    }
  };

  const activeProject = projects.find(p => p.id === selectedProjectId) || projects[0];

  const getProjectIcon = (id: string) => {
    if (id.includes('prompt')) return Terminal;
    if (id.includes('fact')) return SearchCheck;
    if (id.includes('study')) return Calendar;
    if (id.includes('environment')) return Leaf;
    return Layers;
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-3">
        <Loader2 className="w-8 h-8 mx-auto text-lavender-600 animate-spin" />
        <p className="text-sm text-charcoal-500">
          {language === 'hi' ? 'प्रोजेक्ट लैब लोड हो रही है...' : language === 'pa' ? 'ਪ੍ਰੋਜੈਕਟ ਲੈਬ ਲੋਡ ਹੋ ਰਹੀ ਹੈ...' : 'Loading hands-on Project Lab...'}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-lavender-50 text-lavender-700 border border-lavender-200">
          <Hammer className="w-3.5 h-3.5 text-lavender-600" />
          <span>{t('project.headerTitle', 'AI Project Lab')}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-charcoal-900 tracking-tight">
          {language === 'hi'
            ? 'प्रोजेक्ट लैब — वास्तविक समाधान बनाएं'
            : language === 'pa'
            ? 'ਪ੍ਰੋਜੈਕਟ ਲੈਬ — ਅਸਲ ਹੱਲ ਬਣਾਓ'
            : 'Project Lab — Build Real Solutions'}
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-600 max-w-2xl">
          {t('project.headerSubtitle', 'Transform theoretical knowledge into practical tools. Build prompt templates, fact-checkers, and classifiers.')}
        </p>
      </div>

      {/* Main Grid: Left Projects List + Right Active Blueprint Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Project Selector (4 cols) */}
        <div className="lg:col-span-4 space-y-3">
          {projects.map((p) => {
            const isSelected = p.id === selectedProjectId;
            const Icon = getProjectIcon(p.id);
            const totalSteps = p.steps.length;
            const completedStepsCount = (p.completed_steps || []).length;
            return (
              <div
                key={p.id}
                onClick={() => setSelectedProjectId(p.id)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                  isSelected
                    ? 'bg-lavender-50/80 border-lavender-500 shadow-soft'
                    : 'bg-white border-charcoal-200/80 hover:border-lavender-300 hover:bg-cream-50/50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-lavender-100 text-lavender-700 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-charcoal-900 leading-snug">
                        {p.title}
                      </h4>
                      <span className="text-[11px] text-charcoal-500">
                        {p.difficulty} • ~{p.estimated_hours}h
                      </span>
                    </div>
                  </div>

                  {p.completed ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      ✓ {t('common.completed', 'Done')}
                    </span>
                  ) : (
                    <span className="text-[11px] text-charcoal-400 font-medium">
                      {completedStepsCount}/{totalSteps}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Active Project Blueprint (8 cols) */}
        {activeProject && (
          <div className="lg:col-span-8 bg-white rounded-3xl border border-charcoal-200/80 shadow-soft overflow-hidden space-y-6">
            {/* Project Header */}
            <div className="p-6 sm:p-8 bg-gradient-to-r from-cream-50 via-lavender-50/40 to-white border-b border-charcoal-200/60 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-lavender-100 text-lavender-800">
                    {activeProject.category}
                  </span>
                  <span className="text-xs font-semibold text-charcoal-500">
                    {language === 'hi' ? 'कठिनाई: ' : language === 'pa' ? 'ਮੁਸ਼ਕਲ: ' : 'Difficulty: '}
                    {activeProject.difficulty}
                  </span>
                  <span className="text-xs text-charcoal-400">
                    • ~{activeProject.estimated_hours} {t('common.hours', 'hours')}
                  </span>
                </div>

                <button
                  onClick={() => handleCompleteProject(activeProject.id, !!activeProject.completed)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition-colors shadow-xs cursor-pointer ${
                    activeProject.completed
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-white text-charcoal-700 border-charcoal-200 hover:bg-cream-100'
                  }`}
                >
                  <CheckCircle2 className={`w-4 h-4 ${activeProject.completed ? 'text-emerald-600' : 'text-charcoal-300'}`} />
                  <span>
                    {activeProject.completed
                      ? (language === 'hi' ? 'प्रोजेक्ट पूर्ण हुआ ✓' : language === 'pa' ? 'ਪ੍ਰੋਜੈਕਟ ਮੁਕੰਮਲ ਹੋਇਆ ✓' : 'Project Completed ✓')
                      : t('project.completeBtn', 'Mark Project as Completed')}
                  </span>
                </button>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-charcoal-900 leading-tight">
                {activeProject.title}
              </h2>

              <p className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                {activeProject.tagline}
              </p>

              {/* Prerequisites & Tags */}
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-charcoal-500">
                <span className="font-semibold text-charcoal-700">
                  {language === 'hi' ? 'पूर्वापेक्षाएं:' : language === 'pa' ? 'ਲੋੜੀਂਦੀਆਂ ਸ਼ਰਤਾਂ:' : 'Prerequisites:'}
                </span>
                {activeProject.prerequisites.map((req, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-cream-100 text-charcoal-700 border border-charcoal-200">
                    {req}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              {/* Problem Statement */}
              <div className="p-5 bg-cream-50 rounded-2xl border border-cream-200 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-800">
                  {t('project.problemStatement', 'The Problem Statement')}
                </h4>
                <p className="text-xs sm:text-sm text-charcoal-700 leading-relaxed font-sans">
                  {activeProject.problem_statement}
                </p>
              </div>

              {/* Learning Objectives */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                  {language === 'hi' ? 'आप क्या सीखेंगे' : language === 'pa' ? 'ਤੁਸੀਂ ਕੀ ਸਿੱਖੋਗੇ' : "What You'll Master"}
                </h4>
                <ul className="space-y-1.5">
                  {activeProject.learning_objectives.map((obj, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-charcoal-700 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-lavender-600 flex-shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Step-by-Step Instructions with Checkable Tasks */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                  {t('project.steps', 'Step-by-Step Blueprint')}
                </h4>
                <div className="space-y-3">
                  {activeProject.steps.map((s) => {
                    const isStepDone = (activeProject.completed_steps || []).includes(s.step_number);
                    return (
                      <div
                        key={s.step_number}
                        onClick={() => handleToggleStep(activeProject.id, s.step_number, isStepDone)}
                        className={`p-4 rounded-2xl border cursor-pointer transition-all space-y-2 ${
                          isStepDone
                            ? 'bg-lavender-50/60 border-lavender-300'
                            : 'bg-white border-charcoal-200 hover:border-lavender-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <h5 className={`text-xs sm:text-sm font-bold ${isStepDone ? 'text-lavender-900 line-through' : 'text-charcoal-800'}`}>
                            {language === 'hi' ? `चरण ${s.step_number}` : language === 'pa' ? `ਕਦਮ ${s.step_number}` : `Step ${s.step_number}`}: {s.title}
                          </h5>
                          <CheckCircle2 className={`w-4 h-4 ${isStepDone ? 'text-lavender-600' : 'text-charcoal-300'}`} />
                        </div>
                        <p className="text-xs text-charcoal-600 leading-relaxed">{s.instruction}</p>
                        <div className="p-2.5 bg-cream-50/80 rounded-xl text-xs text-charcoal-700 border border-cream-200">
                          📦 <strong>{t('project.deliverable', 'Deliverable:')}</strong> {s.deliverable}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Example Input and Output */}
              {activeProject.example_io && (
                <div className="p-5 bg-lavender-50/50 rounded-2xl border border-lavender-200 space-y-3 text-xs">
                  <h4 className="font-bold text-lavender-900 text-xs uppercase tracking-wider">
                    {t('project.exampleIO', 'Example Input & Output')}
                  </h4>
                  {activeProject.example_io.input_template && (
                    <div>
                      <span className="font-semibold text-charcoal-700 block mb-1">
                        {language === 'hi' ? 'नमूना इनपुट प्रॉम्प्ट:' : language === 'pa' ? 'ਨਮੂਨਾ ਇਨਪੁੱਟ ਪ੍ਰੋਂਪਟ:' : 'Sample Input Prompt:'}
                      </span>
                      <pre className="p-3 bg-white rounded-xl border border-charcoal-200 text-charcoal-700 font-mono whitespace-pre-wrap text-[11px]">
                        {activeProject.example_io.input_template}
                      </pre>
                    </div>
                  )}
                  {activeProject.example_io.input_claim && (
                    <div>
                      <span className="font-semibold text-charcoal-700 block mb-1">
                        {language === 'hi' ? 'ऑडिट के लिए दावा:' : language === 'pa' ? 'ਜਾਂਚ ਲਈ ਦਾਅਵਾ:' : 'Target Claim to Audit:'}
                      </span>
                      <div className="p-3 bg-white rounded-xl border border-charcoal-200 text-charcoal-700 text-xs">
                        {activeProject.example_io.input_claim}
                      </div>
                    </div>
                  )}
                  {activeProject.example_io.sample_output && (
                    <div>
                      <span className="font-semibold text-charcoal-700 block mb-1">
                        {language === 'hi' ? 'संरचित मॉडल आउटपुट:' : language === 'pa' ? 'ਸੰਰਚਿਤ ਮਾਡਲ ਆਉਟਪੁੱਟ:' : 'Structured Model Output:'}
                      </span>
                      <div className="p-3 bg-white rounded-xl border border-charcoal-200 text-charcoal-700 whitespace-pre-line text-xs font-sans">
                        {activeProject.example_io.sample_output}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Testing Checklist */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                  {t('project.testingChecklist', 'Verification Checklist')}
                </h4>
                <div className="p-4 bg-cream-50 rounded-2xl border border-cream-200 space-y-2">
                  {activeProject.testing_checklist.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-charcoal-700">
                      <span className="text-lavender-600 font-bold">◻</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Project Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-charcoal-100">
                <button
                  onClick={() => onNavigate('chat')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-charcoal-200 text-xs font-semibold text-charcoal-700 hover:bg-cream-100 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-lavender-600" />
                  <span>
                    {language === 'hi' ? 'नोवा के साथ विचार-मंथन करें' : language === 'pa' ? 'ਨੋਵਾ ਨਾਲ ਵਿਚਾਰ-ਵਟਾਂਦਰਾ ਕਰੋ' : 'Brainstorm with Nova'}
                  </span>
                </button>

                <button
                  onClick={() => handleCompleteProject(activeProject.id, !!activeProject.completed)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-lavender-600 text-white text-xs font-bold hover:bg-lavender-700 transition-colors shadow-soft cursor-pointer"
                >
                  <span>
                    {activeProject.completed
                      ? (language === 'hi' ? 'अपूर्ण चिह्नित करें' : language === 'pa' ? 'ਅਧੂਰਾ ਚਿੰਨ੍ਹਿਤ ਕਰੋ' : 'Mark as Incomplete')
                      : (language === 'hi' ? 'प्रोजेक्ट पूरा करें और बैज प्राप्त करें' : language === 'pa' ? 'ਪ੍ਰੋਜੈਕਟ ਮੁਕੰਮਲ ਕਰੋ ਅਤੇ ਬੈਜ ਪ੍ਰਾਪਤ ਕਰੋ' : 'Finish Project & Claim Badge')}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
