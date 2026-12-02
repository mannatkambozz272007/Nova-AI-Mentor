import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Award, Loader2 } from 'lucide-react';
import { QuizData, QuizSubmissionResult } from '../../types';
import { api } from '../../services/api';
import { useLanguage } from '../../context/LanguageContext';

interface QuizEngineProps {
  moduleId: number;
  studentId?: string;
  onQuizCompleted?: (result: QuizSubmissionResult) => void;
  onGoToNextLesson?: () => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  moduleId,
  studentId,
  onQuizCompleted,
  onGoToNextLesson,
}) => {
  const { language, t } = useLanguage();
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<QuizSubmissionResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadQuiz();
  }, [moduleId, language]);

  const loadQuiz = async () => {
    try {
      setLoading(true);
      setError(null);
      setResult(null);
      setCurrentQuestionIndex(0);
      setUserAnswers([]);
      setSelectedOption(null);
      const data = await api.getQuiz(moduleId, language);
      setQuizData(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load quiz');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (idx: number) => {
    setSelectedOption(idx);
  };

  const handleNextQuestion = () => {
    if (selectedOption === null || !quizData) return;

    const nextAnswers = [...userAnswers, selectedOption];
    setUserAnswers(nextAnswers);
    setSelectedOption(null);

    if (currentQuestionIndex + 1 < quizData.questions.length) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      submitAnswers(nextAnswers);
    }
  };

  const submitAnswers = async (answers: number[]) => {
    try {
      setSubmitting(true);
      const res = await api.submitQuiz(moduleId, answers, studentId, language);
      setResult(res);

      if (res.passed) {
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
          });
        } catch (_) {}
      }

      if (onQuizCompleted) {
        onQuizCompleted(res);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-charcoal-200/80 shadow-soft">
        <Loader2 className="w-8 h-8 mx-auto text-lavender-600 animate-spin mb-2" />
        <p className="text-sm text-charcoal-500">
          {language === 'hi'
            ? 'मॉड्यूल ज्ञान जांच क्विज लोड हो रहा है...'
            : language === 'pa'
            ? 'ਮੋਡੀਊਲ ਗਿਆਨ ਪਰਖ ਕੁਇਜ਼ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...'
            : 'Loading module knowledge check...'}
        </p>
      </div>
    );
  }

  if (error || !quizData) {
    return (
      <div className="p-6 bg-rose-50 border border-rose-200 rounded-2xl text-center space-y-3">
        <p className="text-sm font-medium text-rose-700">{error || 'Quiz not available.'}</p>
        <button
          onClick={loadQuiz}
          className="px-4 py-2 text-xs font-semibold text-white bg-rose-600 rounded-xl hover:bg-rose-700 transition-colors cursor-pointer"
        >
          {language === 'hi' ? 'पुनः प्रयास करें' : language === 'pa' ? 'ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ' : 'Retry Loading'}
        </button>
      </div>
    );
  }

  // Quiz Results View
  if (result) {
    return (
      <div className="p-6 sm:p-8 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-6 animate-fadeIn">
        <div className="text-center space-y-2">
          <div className={`w-14 h-14 mx-auto rounded-full flex items-center justify-center ${
            result.passed ? 'bg-emerald-100 text-emerald-600' : 'bg-amber-100 text-amber-600'
          }`}>
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-charcoal-800">
            {result.passed ? t('quiz.passedTitle', 'Congratulations! You Passed!') : t('quiz.retryTitle', 'Review Recommended')}
          </h3>
          <p className="text-sm text-charcoal-600 max-w-md mx-auto">
            {result.recommendation}
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full text-base font-black bg-lavender-50 text-lavender-700 border border-lavender-200">
            {t('quiz.yourScore', 'Score:')} {result.score} / {result.total_questions} ({result.percentage}%)
          </div>
        </div>

        {/* Detailed Question Review with Explanations */}
        <div className="space-y-4 pt-4 border-t border-charcoal-200/60">
          <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
            {language === 'hi'
              ? 'विस्तृत प्रतिक्रिया और स्पष्टीकरण'
              : language === 'pa'
              ? 'ਵਿਸਤ੍ਰਿਤ ਫੀਡਬੈਕ ਅਤੇ ਵਿਆਖਿਆਵਾਂ'
              : 'Detailed Feedback & Explanations'}
          </h4>
          {result.feedback.map((item, i) => (
            <div
              key={item.question_id}
              className={`p-4 rounded-xl border text-sm space-y-2 ${
                item.is_correct ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/50 border-rose-200'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-semibold text-charcoal-800">
                  {i + 1}. {item.question}
                </span>
                {item.is_correct ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0 mt-0.5" />
                )}
              </div>

              <div className="text-xs space-y-1">
                <div className="text-charcoal-600">
                  <span className="font-medium">
                    {language === 'hi' ? 'आपका उत्तर: ' : language === 'pa' ? 'ਤੁਹਾਡਾ ਜਵਾਬ: ' : 'Your Answer: '}
                  </span>
                  <span className={item.is_correct ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                    {item.user_choice !== null ? item.options[item.user_choice] : 'None'}
                  </span>
                </div>
                {!item.is_correct && (
                  <div className="text-emerald-700">
                    <span className="font-medium">
                      {language === 'hi' ? 'सही उत्तर: ' : language === 'pa' ? 'ਸਹੀ ਜਵਾਬ: ' : 'Correct Answer: '}
                    </span>
                    <span className="font-semibold">{item.options[item.correct_choice]}</span>
                  </div>
                )}
              </div>

              <div className="p-2.5 bg-white/80 rounded-lg text-xs text-charcoal-600 border border-black/5">
                <span className="font-semibold text-charcoal-700">
                  {t('quiz.explanation', 'Explanation:')}{' '}
                </span>
                {item.explanation}
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-charcoal-200/60">
          <button
            onClick={loadQuiz}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-charcoal-200 text-xs sm:text-sm font-semibold text-charcoal-700 hover:bg-cream-100 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> {t('quiz.retryBtn', 'Retry Quiz')}
          </button>

          {result.passed && onGoToNextLesson && (
            <button
              onClick={onGoToNextLesson}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-lavender-600 text-white text-xs sm:text-sm font-semibold hover:bg-lavender-700 transition-colors shadow-soft cursor-pointer"
            >
              {t('quiz.nextModuleBtn', 'Continue to Next Lesson')} <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Active Question View
  const currentQ = quizData.questions[currentQuestionIndex];
  const progressPercent = ((currentQuestionIndex + 1) / quizData.questions.length) * 100;

  return (
    <div className="p-6 sm:p-8 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-6">
      {/* Progress header */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
          <span>{quizData.title}</span>
          <span>
            {t('quiz.question', 'Question')} {currentQuestionIndex + 1} {t('quiz.of', 'of')} {quizData.questions.length}
          </span>
        </div>
        <div className="w-full bg-cream-200 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-lavender-600 h-1.5 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question prompt */}
      <div className="space-y-2">
        <h3 className="text-base sm:text-lg font-bold text-charcoal-800 leading-snug">
          {currentQ.question}
        </h3>
        <p className="text-xs text-charcoal-500">
          {language === 'hi'
            ? 'नीचे दिए गए विकल्पों में से सबसे सही उत्तर चुनें:'
            : language === 'pa'
            ? 'ਹੇਠਾਂ ਦਿੱਤੇ ਵਿਕਲਪਾਂ ਵਿੱਚੋਂ ਸਭ ਤੋਂ ਢੁਕਵਾਂ ਜਵਾਬ ਚੁਣੋ:'
            : 'Select the single best answer below:'}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {currentQ.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          return (
            <button
              key={idx}
              onClick={() => handleSelectOption(idx)}
              className={`w-full p-4 text-left rounded-xl border text-sm transition-all flex items-start gap-3 cursor-pointer ${
                isSelected
                  ? 'bg-lavender-50 border-lavender-500 text-lavender-900 font-medium shadow-xs'
                  : 'bg-white border-charcoal-200/80 text-charcoal-700 hover:border-lavender-300 hover:bg-cream-50/50'
              }`}
            >
              <span className={`w-5 h-5 rounded-full border flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 ${
                isSelected ? 'bg-lavender-600 text-white border-lavender-600' : 'border-charcoal-300 text-charcoal-500'
              }`}>
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="flex-1 leading-relaxed">{opt}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Nav */}
      <div className="flex items-center justify-between pt-4 border-t border-charcoal-200/60">
        <span className="text-xs text-charcoal-400">
          {language === 'hi' ? 'उत्तीर्ण सीमा: ' : language === 'pa' ? 'ਪਾਸ ਹੋਣ ਦੀ ਸੀਮਾ: ' : 'Passing threshold: '}
          {quizData.passing_percentage}%
        </span>
        <button
          disabled={selectedOption === null || submitting}
          onClick={handleNextQuestion}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-soft ${
            selectedOption !== null && !submitting
              ? 'bg-lavender-600 text-white hover:bg-lavender-700 cursor-pointer'
              : 'bg-charcoal-200 text-charcoal-400 cursor-not-allowed'
          }`}
        >
          {submitting ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> {language === 'hi' ? 'मूल्यांकन हो रहा है...' : language === 'pa' ? 'ਮੁਲਾਂਕਣ ਹੋ ਰਿਹਾ ਹੈ...' : 'Evaluating...'}</>
          ) : currentQuestionIndex + 1 < quizData.questions.length ? (
            <>{t('common.next', 'Next Question')} <ArrowRight className="w-4 h-4" /></>
          ) : (
            <>{t('quiz.submitAnswers', 'Submit Quiz Answers')} <ArrowRight className="w-4 h-4" /></>
          )}
        </button>
      </div>
    </div>
  );
};
