import React, { useState } from 'react';
import { SearchCheck, CheckCircle2, ShieldCheck, ExternalLink } from 'lucide-react';

interface FactCheckChecklistProps {
  onComplete?: () => void;
}

export const FactCheckChecklist: React.FC<FactCheckChecklistProps> = ({ onComplete }) => {
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const steps = [
    {
      id: 'step_s',
      letter: 'S',
      title: 'STOP & Pause',
      task: 'Do not share, quote, or cite this claim yet. Notice if it triggers surprise or confirms your pre-existing assumption.',
      proTip: 'Ask: Is this too convenient or sensational to be true?'
    },
    {
      id: 'step_i',
      letter: 'I',
      title: 'INVESTIGATE the Source',
      task: 'Who originally published or uttered this claim? Check whether the author or organization is a recognized authority.',
      proTip: 'Search: “[author name] credentials” or check Wikipedia for known controversies.'
    },
    {
      id: 'step_f',
      letter: 'F',
      title: 'FIND Better Coverage',
      task: 'Use Lateral Reading: Open 3 new browser tabs. Do established news organizations, peer-reviewed journals, or government bureaus corroborate this?',
      proTip: 'Look for consensus, not single isolated blog posts.'
    },
    {
      id: 'step_t',
      letter: 'T',
      title: 'TRACE Claims to the Original Context',
      task: 'Find the primary research paper or video transcript. Was the quote stripped of vital context or caveats?',
      proTip: 'Never cite “an AI said so”—always cite the primary paper.'
    }
  ];

  const toggleStep = (id: string) => {
    setCheckedSteps(prev => {
      const next = { ...prev, [id]: !prev[id] };
      const allDone = steps.every(s => next[s.id]);
      if (allDone && onComplete) onComplete();
      return next;
    });
  };

  const completedCount = Object.values(checkedSteps).filter(Boolean).length;
  const isAllComplete = completedCount === steps.length;

  return (
    <div className="p-6 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
        <span className="flex items-center gap-1.5"><SearchCheck className="w-3.5 h-3.5 text-lavender-600" /> SIFT Verification Protocol</span>
        <span>{completedCount} / {steps.length} Steps Verified</span>
      </div>

      <div className="p-3.5 bg-cream-50 rounded-xl border border-cream-200 text-xs text-charcoal-700">
        <span className="font-bold text-charcoal-800">Sample Claim to Audit: </span>
        <span className="italic">“AI generated report claims that carrots were originally purple until Dutch breeders genetically engineered them with laser radiation in 1950.”</span>
      </div>

      <div className="space-y-2.5">
        {steps.map((s) => {
          const isDone = !!checkedSteps[s.id];
          return (
            <div
              key={s.id}
              onClick={() => toggleStep(s.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                isDone
                  ? 'bg-lavender-50/70 border-lavender-300'
                  : 'bg-white border-charcoal-200 hover:border-lavender-300 hover:bg-cream-50/50'
              }`}
            >
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs flex-shrink-0 transition-colors ${
                isDone ? 'bg-lavender-600 text-white' : 'bg-charcoal-100 text-charcoal-600'
              }`}>
                {s.letter}
              </div>
              <div className="flex-1 space-y-0.5">
                <div className="flex items-center justify-between">
                  <h5 className={`text-xs sm:text-sm font-bold ${isDone ? 'text-lavender-900 line-through' : 'text-charcoal-800'}`}>
                    {s.title}
                  </h5>
                  <CheckCircle2 className={`w-4 h-4 ${isDone ? 'text-lavender-600' : 'text-charcoal-300'}`} />
                </div>
                <p className="text-xs text-charcoal-600 leading-relaxed">{s.task}</p>
                <div className="text-[11px] text-lavender-700 font-medium pt-1">
                  💡 {s.proTip}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {isAllComplete && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 flex items-center gap-2 animate-fadeIn">
          <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          <div>
            <span className="font-bold">SIFT Verification Mastered! </span>
            (Outcome: Carrots *were* historically purple/yellow in Central Asia, but selective breeding occurred in the 16th-17th century Netherlands without modern radiation. Half-truth identified and corrected!)
          </div>
        </div>
      )}
    </div>
  );
};
