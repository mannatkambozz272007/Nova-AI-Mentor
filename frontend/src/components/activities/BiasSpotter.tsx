import React, { useState } from 'react';
import { Scale, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

interface BiasSpotterProps {
  onComplete?: () => void;
}

export const BiasSpotter: React.FC<BiasSpotterProps> = ({ onComplete }) => {
  const [selectedDecision, setSelectedDecision] = useState<number | null>(null);

  const scenario = {
    title: "The Automated Scholarship Screening Dilemma",
    context: "A regional foundation trained an AI model on 15 years of past scholarship winners to automatically score 10,000 new applicant essays. During audits, the algorithm gave consistently lower scores to students from rural high schools that didn't offer advanced AP courses, even when applicants had perfect GPAs and outstanding community leadership.",
    rootCause: "The model correlated the presence of AP course titles with 'academic rigor' because past historical winners predominantly attended well-funded suburban schools.",
    options: [
      {
        id: 0,
        text: "Leave the AI model as is. It uses objective mathematical math, so differences must be based purely on merit.",
        ethical: false,
        feedback: "Flawed! Algorithms mirror historical resource disparities. Equal talent does not have equal school resources; ignoring this entrenches unfair systemic bias."
      },
      {
        id: 1,
        text: "Normalize scores based on opportunities available at each student's school, and mandate human review for all borderline cases.",
        ethical: true,
        feedback: "Exemplary Ethical Action! Context-aware normalization recognizes opportunity disparities, while keeping a human-in-the-loop safeguards fairness."
      },
      {
        id: 2,
        text: "Simply delete the school name from the application, but leave all course lists unchanged.",
        ethical: false,
        feedback: "Incomplete fix! This is known as 'proxy bias'—even without school names, unique AP course codes act as proxies for affluent zip codes."
      }
    ]
  };

  const handleSelect = (idx: number) => {
    setSelectedDecision(idx);
    if (scenario.options[idx].ethical && onComplete) {
      onComplete();
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
        <span className="flex items-center gap-1.5"><Scale className="w-3.5 h-3.5 text-lavender-600" /> Bias Detective Dilemma</span>
        <span>Ethical AI Practice</span>
      </div>

      <div className="p-4 bg-cream-50 rounded-xl border border-cream-200 space-y-2">
        <h5 className="font-bold text-charcoal-800 text-sm">{scenario.title}</h5>
        <p className="text-xs text-charcoal-600 leading-relaxed">{scenario.context}</p>
        <div className="p-2.5 bg-lavender-50 rounded-lg text-xs text-lavender-800 font-medium">
          🔍 <strong>Hidden Flaw:</strong> {scenario.rootCause}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-charcoal-700">How should the foundation resolve this algorithmic bias?</p>
        <div className="space-y-2">
          {scenario.options.map((opt, idx) => {
            const isSelected = selectedDecision === idx;
            return (
              <button
                key={opt.id}
                onClick={() => handleSelect(idx)}
                className={`w-full p-3 text-left rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-3 ${
                  isSelected
                    ? opt.ethical
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-lavender-400 hover:bg-lavender-50/40'
                }`}
              >
                <span className={`w-5 h-5 rounded-full border flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5 ${
                  isSelected
                    ? opt.ethical ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600'
                    : 'border-charcoal-300 text-charcoal-500'
                }`}>
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="flex-1">{opt.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedDecision !== null && (
        <div className={`p-4 rounded-xl border text-xs sm:text-sm animate-fadeIn ${
          scenario.options[selectedDecision].ethical
            ? 'bg-emerald-50/80 border-emerald-200 text-emerald-800'
            : 'bg-amber-50/80 border-amber-200 text-amber-800'
        }`}>
          <div className="font-bold flex items-center gap-1.5 mb-1">
            {scenario.options[selectedDecision].ethical ? (
              <><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Responsible Choice</>
            ) : (
              <><AlertCircle className="w-4 h-4 text-amber-600" /> Caution Required</>
            )}
          </div>
          <p className="leading-relaxed">{scenario.options[selectedDecision].feedback}</p>
        </div>
      )}
    </div>
  );
};
