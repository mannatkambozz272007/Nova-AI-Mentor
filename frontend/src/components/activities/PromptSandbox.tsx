import React, { useState } from 'react';
import { Terminal, Check, Sparkles, ArrowRight, Wand2 } from 'lucide-react';

interface PromptSandboxProps {
  activityType?: string;
  onComplete?: () => void;
}

export const PromptSandbox: React.FC<PromptSandboxProps> = ({
  activityType = 'prompt_sandbox',
  onComplete,
}) => {
  const [promptText, setPromptText] = useState(
    "Explain photosynthesis to me."
  );

  const [simulatedOutput, setSimulatedOutput] = useState<string | null>(null);

  // Analyze prompt according to CLEAR framework
  const hasRoleOrAudience = /\b(act as|for a|audience|student|teacher|expert|beginner|coach)\b/i.test(promptText);
  const hasContext = /\b(studying|working on|background|because|scenario|project|class|grade)\b/i.test(promptText);
  const hasLimits = /\b(under \d+|max|words|bullet|points|do not|table|concise|limit)\b/i.test(promptText);
  const hasClearTask = /\b(explain|summarize|compare|write|create|list|debug|analyze)\b/i.test(promptText);

  // Score calculation
  let score = 20; // base score
  if (hasClearTask) score += 20;
  if (hasRoleOrAudience) score += 25;
  if (hasContext) score += 15;
  if (hasLimits) score += 20;

  const handleOptimize = () => {
    const optimized = "Act as an encouraging high school biology coach. Explain the process of photosynthesis for a 9th-grade student. Break it down into 3 clear bullet points using a solar battery recharge analogy. Keep it under 150 words and include one review question at the end.";
    setPromptText(optimized);
    setSimulatedOutput(
      "**Photosynthesis in 3 Simple Steps:**\n\n" +
      "1. **Solar Absorption (Charging the Battery)**: Plant chlorophyll in leaves captures sunlight like tiny solar panels, splitting water molecules into hydrogen and oxygen (which is released into our air!).\n" +
      "2. **Chemical Synthesis (Storing the Energy)**: The plant takes carbon dioxide from the air and bonds it with hydrogen using the captured solar energy.\n" +
      "3. **Glucose Fuel (The Power Pack)**: This reaction produces glucose—usable plant food—stored for growth and sustenance.\n\n" +
      "**Quick Check:** Why is sunlight considered the primary energy engine of the entire food web?"
    );
    if (onComplete) onComplete();
  };

  const handleTestRun = () => {
    if (score < 50) {
      setSimulatedOutput(
        "Photosynthesis is a chemical process that occurs in plants, algae, and some types of bacteria. It converts light energy into chemical energy stored in glucose. The formula is 6CO2 + 6H2O + light -> C6H12O6 + 6O2. (Notice how generic and unstructured this answer is without CLEAR constraints!)"
      );
    } else {
      setSimulatedOutput(
        "**Targeted Response:**\n\n" +
        "Because you provided specific constraints and audience guidance, here is your customized breakdown:\n\n" +
        "- **Phase 1: Light Reactions:** Water is split; oxygen is released.\n" +
        "- **Phase 2: Calvin Cycle:** CO2 is synthesized into energy-dense sugar.\n" +
        "- **Analogy:** Think of leaves as solar panels charging portable biological power banks."
      );
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl border border-charcoal-200/80 shadow-soft space-y-5">
      <div className="flex items-center justify-between text-xs font-semibold text-charcoal-500 uppercase tracking-wider">
        <span className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-lavender-600" /> CLEAR Prompt Sandbox</span>
        <span className={`px-2 py-0.5 rounded-full font-bold ${
          score >= 80 ? 'bg-emerald-100 text-emerald-800' : score >= 50 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
        }`}>
          Prompt Quality: {score}%
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-charcoal-600">
          <span>Draft or refine your prompt:</span>
          <button
            onClick={handleOptimize}
            className="inline-flex items-center gap-1 text-xs font-semibold text-lavender-600 hover:text-lavender-700 hover:underline"
          >
            <Wand2 className="w-3.5 h-3.5" /> Auto-Apply CLEAR Framework
          </button>
        </div>
        <textarea
          rows={3}
          value={promptText}
          onChange={(e) => {
            setPromptText(e.target.value);
            setSimulatedOutput(null);
          }}
          className="w-full p-3 text-sm rounded-xl border border-charcoal-200 focus:outline-none focus:ring-2 focus:ring-lavender-500 text-charcoal-800"
          placeholder="Type your prompt here..."
        />
      </div>

      {/* CLEAR Criteria Checklist */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${hasClearTask ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>
          <Check className={`w-3.5 h-3.5 ${hasClearTask ? 'text-emerald-600' : 'text-gray-400'}`} />
          <span>Task / Goal</span>
        </div>
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${hasRoleOrAudience ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>
          <Check className={`w-3.5 h-3.5 ${hasRoleOrAudience ? 'text-emerald-600' : 'text-gray-400'}`} />
          <span>Role & Audience</span>
        </div>
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${hasContext ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>
          <Check className={`w-3.5 h-3.5 ${hasContext ? 'text-emerald-600' : 'text-gray-400'}`} />
          <span>Rich Context</span>
        </div>
        <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${hasLimits ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-gray-50 border-gray-200 text-gray-500'}`}>
          <Check className={`w-3.5 h-3.5 ${hasLimits ? 'text-emerald-600' : 'text-gray-400'}`} />
          <span>Limits & Format</span>
        </div>
      </div>

      <div className="flex gap-2 justify-end">
        <button
          onClick={handleTestRun}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-lavender-600 rounded-xl hover:bg-lavender-700 transition-colors shadow-sm"
        >
          <Sparkles className="w-3.5 h-3.5" /> Test Prompt Output
        </button>
      </div>

      {simulatedOutput && (
        <div className="p-4 rounded-xl bg-cream-50 border border-cream-200 text-sm text-charcoal-700 space-y-2 animate-fadeIn">
          <div className="text-xs font-semibold text-charcoal-500 uppercase">Simulated AI Response:</div>
          <div className="text-xs sm:text-sm text-charcoal-700 whitespace-pre-line leading-relaxed font-sans">
            {simulatedOutput}
          </div>
        </div>
      )}
    </div>
  );
};
