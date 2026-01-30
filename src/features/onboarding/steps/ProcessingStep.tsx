import React, { useEffect } from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import { Loader2, CheckCircle2 } from 'lucide-react';

export const ProcessingStep: React.FC = () => {
  const { nextStep } = useOnboardingStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      // In a real app, you'd trigger a final API call here
      console.log("Analysis Complete");
    }, 3000);
    return () => clearTimeout(timer);
  }, [nextStep]);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12 text-center animate-in fade-in zoom-in duration-700">
      <div className="relative">
        <Loader2 size={80} className="text-emerald-500 animate-spin" />
        <CheckCircle2 size={30} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-emerald-600 opacity-0 animate-pulse delay-1000" />
      </div>

      <div>
        <h2 className="text-2xl font-bold text-slate-900">Creating your AnyFeast Plan</h2>
        <p className="text-slate-500 mt-2">Analyzing metabolism, dietary preferences, and budget...</p>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden max-w-xs mx-auto">
        <div className="h-full bg-emerald-500 animate-progress-indefinite w-1/2" />
      </div>
    </div>
  );
};