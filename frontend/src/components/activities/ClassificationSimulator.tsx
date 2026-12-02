import React, { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';

interface ScenarioItem {
  id: string;
  title: string;
  description: string;
  correctCategory: string;
  explanation: string;
}

interface ClassificationSimulatorProps {
  activityType?: string;
  onComplete?: () => void;
}

export const ClassificationSimulator: React.FC<ClassificationSimulatorProps> = ({
  activityType = 'ai_or_code',
  onComplete,
}) => {
  // Activity scenarios based on module
  const scenarios: ScenarioItem[] = activityType === 'ml_matcher' ? [
    {
      id: 's1',
      title: 'Pedestrian Detection for Self-Driving Cars',
      description: 'Training an algorithm using 500,000 photos with human-drawn bounding boxes around pedestrians.',
      correctCategory: 'Supervised Learning',
      explanation: 'Supervised Learning uses human-provided ground truth labels (bounding boxes) to teach the model.'
    },
    {
      id: 's2',
      title: 'Customer Shopping Behavior Grouping',
      description: 'An online supermarket clusters shoppers into 6 shopping habits without any pre-existing tags or labels.',
      correctCategory: 'Unsupervised Learning',
      explanation: 'Unsupervised Learning finds natural mathematical clusters in unlabeled transaction data.'
    },
    {
      id: 's3',
      title: 'Drone Obstacle Course Navigation',
      description: 'A drone learns to fly through a windy forest by receiving penalty points for collisions and points for forward speed.',
      correctCategory: 'Reinforcement Learning',
      explanation: 'Reinforcement Learning relies on trial, error, state exploration, and reward signals.'
    }
  ] : [
    {
      id: 's1',
      title: 'Calculator: Area of a Triangle',
      description: 'Computing area = 0.5 * base * height with an explicit formula.',
      correctCategory: 'Traditional Code',
      explanation: 'Exact mathematical formula with fixed deterministic logic. No learning or training data needed!'
    },
    {
      id: 's2',
      title: 'Voice Assistant Speech-to-Text',
      description: 'Transcribing acoustic sound vibrations into typed words across thousands of accents.',
      correctCategory: 'AI / Machine Learning',
      explanation: 'Requires acoustic pattern recognition learned from thousands of audio hours.'
    },
    {
      id: 's3',
      title: 'ATM Pin Number Verification',
      description: 'Checking whether the entered 4 digits match the encrypted stored database hash.',
      correctCategory: 'Traditional Code',
      explanation: 'Strict conditional check (if input_pin == stored_hash). Deterministic security rule.'
    },
    {
      id: 's4',
      title: 'Email Spam Filter',
      description: 'Filtering incoming emails by analyzing shifting phishing phrases, formatting quirks, and sender patterns.',
      correctCategory: 'AI / Machine Learning',
      explanation: 'Spam filters learn and adapt to new deceptive patterns continuously using classifier models.'
    }
  ];

  const categories = activityType === 'ml_matcher'
    ? ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning']
    : ['Traditional Code', 'AI / Machine Learning'];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentItem = scenarios[currentIndex];

  const handleSelect = (category: string) => {
    if (showResult) return;
    setSelectedCategory(category);
    setShowResult(true);
    const isCorrect = category === currentItem.correctCategory;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    setSelectedCategory(null);
    setShowResult(false);
    if (currentIndex + 1 < scenarios.length) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setIsFinished(true);
      if (onComplete) onComplete();
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedCategory(null);
    setShowResult(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const passed = score >= Math.ceil(scenarios.length * 0.7);
    return (
      <div className="p-6 bg-lavender-50/60 rounded-2xl border border-lavender-200 text-center space-y-4">
        <div className="w-12 h-12 mx-auto rounded-full bg-lavender-100 flex items-center justify-center text-lavender-600">
          <Sparkles className="w-6 h-6" />
        </div>
        <h4 className="text-lg font-bold text-charcoal-800">
          Activity Completed! Score: {score}/{scenarios.length}
        </h4>
        <p className="text-sm text-charcoal-600 max-w-md mx-auto">
          {passed
            ? "Awesome work! You clearly grasp the difference between deterministic rules and learned AI patterns."
            : "Good effort! Remember: traditional code uses fixed human rules, while AI models learn patterns from training data."}
        </p>
        <button
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-lavender-700 bg-white border border-lavender-300 rounded-xl hover:bg-lavender-50 transition-colors shadow-sm"
        >
          <RotateCcw className="w-4 h-4" /> Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-5">
      <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
        <span>Interactive Mini-Activity</span>
        <span>Scenario {currentIndex + 1} of {scenarios.length}</span>
      </div>

      <div className="p-4 bg-cream-50 rounded-xl border border-cream-200">
        <h4 className="font-bold text-charcoal-800 text-base mb-1">{currentItem.title}</h4>
        <p className="text-sm text-charcoal-600 leading-relaxed">{currentItem.description}</p>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium text-charcoal-500">Select the correct classification:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            const isCorrect = cat === currentItem.correctCategory;

            let btnStyle = "bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-400 hover:bg-lavender-50/50";
            if (showResult) {
              if (isCorrect) {
                btnStyle = "bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold";
              } else if (isSelected && !isCorrect) {
                btnStyle = "bg-rose-50 border-rose-300 text-rose-800";
              } else {
                btnStyle = "bg-gray-50 border-gray-200 text-gray-400 opacity-60";
              }
            }

            return (
              <button
                key={cat}
                disabled={showResult}
                onClick={() => handleSelect(cat)}
                className={`px-4 py-3 text-sm rounded-xl border transition-all text-left flex items-center justify-between ${btnStyle}`}
              >
                <span>{cat}</span>
                {showResult && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
                {showResult && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {showResult && (
        <div className="p-4 rounded-xl bg-lavender-50 border border-lavender-200 text-sm text-charcoal-700 space-y-2 animate-fadeIn">
          <div className="font-semibold text-lavender-800 flex items-center gap-1.5">
            {selectedCategory === currentItem.correctCategory ? (
              <><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Correct!</>
            ) : (
              <><XCircle className="w-4 h-4 text-rose-600" /> Not quite.</>
            )}
          </div>
          <p className="text-xs sm:text-sm text-charcoal-600">{currentItem.explanation}</p>
          <div className="pt-2 text-right">
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-lavender-600 rounded-lg hover:bg-lavender-700 transition-colors"
            >
              Next Scenario <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
