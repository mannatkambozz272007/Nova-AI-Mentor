import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';

interface HallucinationDetectorProps {
  onComplete?: () => void;
}

export const HallucinationDetector: React.FC<HallucinationDetectorProps> = ({ onComplete }) => {
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const claims = [
    {
      id: 'c1',
      text: "According to a 2022 study by Dr. Angela Sterling at the Oxford Neuroscience Institute,",
      isHallucination: true,
      explanation: "Hallucination Alert! Dr. Angela Sterling does not exist at Oxford, and no such study exists in PubMed. The AI generated a prestigious-sounding name."
    },
    {
      id: 'c2',
      text: "regular aerobic exercise improves blood flow to the hippocampus and supports memory consolidation.",
      isHallucination: false,
      explanation: "Verified Fact: Decades of medical literature corroborate that aerobic exercise enhances neurogenesis and hippocampal volume."
    },
    {
      id: 'c3',
      text: "Furthermore, drinking exactly 3.4 liters of alkaline ionized water increases exam recall scores by 47%.",
      isHallucination: true,
      explanation: "Hallucination Alert! The hyper-specific '47%' and '3.4 liters' are statistical hallucinations created by language models to sound authoritative."
    }
  ];

  const handleToggle = (id: string) => {
    setRevealed(prev => {
      const next = { ...prev, [id]: true };
      if (Object.keys(next).length >= 3 && onComplete) {
        onComplete();
      }
      return next;
    });
  };

  return (
    <div className="p-6 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
        <span className="flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> Spot the Hallucination</span>
        <span>Click each segment to inspect</span>
      </div>

      <p className="text-sm text-charcoal-600">
        Review the paragraph below. Click on any sentence to run a fact-audit and reveal whether it is grounded in real science or an invented AI hallucination:
      </p>

      <div className="p-4 bg-cream-50 rounded-xl border border-cream-200 space-y-2 leading-relaxed text-sm">
        {claims.map((c) => {
          const isInspected = revealed[c.id];
          return (
            <span
              key={c.id}
              onClick={() => handleToggle(c.id)}
              className={`cursor-pointer px-1.5 py-0.5 rounded transition-all inline-block mr-1 ${
                isInspected
                  ? c.isHallucination
                    ? 'bg-rose-100 text-rose-900 border border-rose-300 font-medium'
                    : 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-medium'
                  : 'hover:bg-lavender-100/70 border-b-2 border-dotted border-charcoal-300'
              }`}
            >
              {c.text}
            </span>
          );
        })}
      </div>

      {/* Explanations drawer */}
      <div className="space-y-2 pt-2">
        {claims.map((c) => {
          if (!revealed[c.id]) return null;
          return (
            <div
              key={c.id}
              className={`p-3 rounded-xl border text-xs flex items-start gap-2 animate-fadeIn ${
                c.isHallucination
                  ? 'bg-rose-50/70 border-rose-200 text-rose-800'
                  : 'bg-emerald-50/70 border-emerald-200 text-emerald-800'
              }`}
            >
              {c.isHallucination ? (
                <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              )}
              <div>
                <span className="font-bold">{c.isHallucination ? "Fabricated Claim: " : "Verified Claim: "}</span>
                <span>{c.explanation}</span>
              </div>
            </div>
          );
        })}
      </div>

      {Object.keys(revealed).length === 0 && (
        <p className="text-xs text-charcoal-400 italic text-center">
          💡 Click any underlined segment above to start auditing!
        </p>
      )}
    </div>
  );
};
