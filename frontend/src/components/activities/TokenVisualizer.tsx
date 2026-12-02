import React, { useState } from 'react';
import { Sliders, Hash, Sparkles } from 'lucide-react';

interface TokenVisualizerProps {
  activityType?: string;
  onComplete?: () => void;
}

export const TokenVisualizer: React.FC<TokenVisualizerProps> = ({
  activityType = 'token_inspector',
  onComplete,
}) => {
  // Mode A: Tokenizer Inspector
  const [inputText, setInputText] = useState(
    "Artificial intelligence transforms complex data into helpful predictions."
  );

  // Mode B: Neural Dial Tuning
  const [weightStudy, setWeightStudy] = useState(0.2);
  const [weightSleep, setWeightSleep] = useState(0.8);
  const targetScore = 85;
  const sampleStudyHours = 6;
  const sampleSleepHours = 8;

  // Simple pedagogical BPE approximation: splits on punctuation/spaces and word chunks
  const tokenize = (text: string) => {
    if (!text.trim()) return [];
    const regex = /(\s+|[.,!?;:'"()\-]+|\w+)/g;
    const rawTokens = text.match(regex) || [];
    const subTokens: string[] = [];
    
    for (const token of rawTokens) {
      if (token.length > 5 && !token.includes(' ')) {
        // Break long words into 2 sub-tokens for visual realism
        const mid = Math.ceil(token.length / 2);
        subTokens.push(token.slice(0, mid));
        subTokens.push(token.slice(mid));
      } else {
        subTokens.push(token);
      }
    }
    return subTokens;
  };

  const tokens = tokenize(inputText);
  const tokenColors = [
    'bg-purple-100 text-purple-800 border-purple-200',
    'bg-indigo-100 text-indigo-800 border-indigo-200',
    'bg-lavender-100 text-lavender-800 border-lavender-200',
    'bg-emerald-100 text-emerald-800 border-emerald-200',
    'bg-amber-100 text-amber-800 border-amber-200',
    'bg-rose-100 text-rose-800 border-rose-200',
  ];

  // Neural dial tuning calculations
  const predictedScore = Math.min(100, Math.round((sampleStudyHours * weightStudy * 10) + (sampleSleepHours * weightSleep * 5)));
  const lossError = Math.abs(targetScore - predictedScore);

  if (activityType === 'weights_simulation') {
    return (
      <div className="p-6 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-5">
        <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
          <span className="flex items-center gap-1.5"><Sliders className="w-3.5 h-3.5 text-lavender-600" /> Neural Dial Tuning</span>
          <span>Target Score: {targetScore}</span>
        </div>

        <p className="text-sm text-charcoal-600">
          Neural networks optimize by tuning internal <strong>weights</strong> to minimize prediction error (loss). Adjust the weights below to get the predicted score as close to the real target (85) as possible!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-cream-50 rounded-xl border border-cream-200">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-charcoal-700">
              <span>Study Hours Weight (w1)</span>
              <span className="text-lavender-700 font-mono">{weightStudy.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="1.5"
              step="0.05"
              value={weightStudy}
              onChange={(e) => setWeightStudy(parseFloat(e.target.value))}
              className="w-full accent-lavender-600 cursor-pointer"
            />
            <p className="text-xs text-charcoal-500">How much studying influences the grade</p>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-charcoal-700">
              <span>Sleep Hours Weight (w2)</span>
              <span className="text-lavender-700 font-mono">{weightSleep.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="1.5"
              step="0.05"
              value={weightSleep}
              onChange={(e) => setWeightSleep(parseFloat(e.target.value))}
              className="w-full accent-lavender-600 cursor-pointer"
            />
            <p className="text-xs text-charcoal-500">How much sleep influences retention</p>
          </div>
        </div>

        {/* Prediction & Loss Gauge */}
        <div className="p-4 rounded-xl bg-lavender-50 border border-lavender-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-medium text-charcoal-500">Model Prediction vs Actual</div>
            <div className="text-2xl font-black text-charcoal-800">
              {predictedScore} / 100 <span className="text-xs font-normal text-charcoal-500">(Target: 85)</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-medium text-charcoal-500">Error (Loss Function)</div>
            <div className={`text-2xl font-black ${lossError <= 3 ? 'text-emerald-600' : 'text-amber-600'}`}>
              ± {lossError} points
            </div>
          </div>
          {lossError <= 3 && (
            <div className="w-full sm:w-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold animate-pulse">
              <Sparkles className="w-3.5 h-3.5" /> High Convergence!
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
        <span className="flex items-center gap-1.5"><Hash className="w-3.5 h-3.5 text-lavender-600" /> Interactive Token Inspector</span>
        <span>{tokens.length} Tokens</span>
      </div>

      <p className="text-sm text-charcoal-600">
        Large Language Models don't read complete words at once. They break sentences into discrete mathematical chunks called <strong>tokens</strong>. Type any phrase to observe token boundaries:
      </p>

      <div>
        <textarea
          rows={2}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type any sentence here..."
          className="w-full p-3 text-sm rounded-xl border border-charcoal-200 focus:outline-none focus:ring-2 focus:ring-lavender-500 text-charcoal-800"
        />
      </div>

      {/* Visual Token Output */}
      <div className="p-4 bg-cream-50 rounded-xl border border-cream-200">
        <div className="text-xs font-medium text-charcoal-500 mb-2">Tokenized Representation:</div>
        <div className="flex flex-wrap gap-1.5 items-center">
          {tokens.map((token, idx) => {
            const isWhitespace = /^\s+$/.test(token);
            if (isWhitespace) {
              return <span key={idx} className="w-2 inline-block"></span>;
            }
            const colorClass = tokenColors[idx % tokenColors.length];
            return (
              <span
                key={idx}
                className={`inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-mono font-medium shadow-xs ${colorClass}`}
                title={`Token #${idx + 1}`}
              >
                {token}
              </span>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2 rounded-lg bg-gray-50 border border-gray-200">
          <span className="text-charcoal-400 block">Characters</span>
          <span className="font-bold text-charcoal-800 text-sm">{inputText.length}</span>
        </div>
        <div className="p-2 rounded-lg bg-gray-50 border border-gray-200">
          <span className="text-charcoal-400 block">Words</span>
          <span className="font-bold text-charcoal-800 text-sm">
            {inputText.trim() ? inputText.trim().split(/\s+/).length : 0}
          </span>
        </div>
        <div className="p-2 rounded-lg bg-lavender-50 border border-lavender-200">
          <span className="text-lavender-700 block">Tokens</span>
          <span className="font-bold text-lavender-800 text-sm">{tokens.length}</span>
        </div>
      </div>
    </div>
  );
};
