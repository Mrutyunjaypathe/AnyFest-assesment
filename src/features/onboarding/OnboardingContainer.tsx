import React, { useState, useEffect } from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { LiveMetabolicCard } from '../../components/Intelligence/LiveMetabolicCard';
import { GenderStep } from './steps/GenderStep';
import { MeasurementStep } from './steps/MeasurementStep';
import { TargetWeightStep } from './steps/TargetWeightStep';
import { GoalStep } from './steps/GoalStep';
import { TimelineStep } from './steps/TimelineStep';
import { ActivityLevelStep } from './steps/ActivityLevelStep';
import { DietPlanStep } from './steps/DietPlanStep';
import { DietaryStep } from './steps/DietaryStep';
import { PreferencesStep } from './steps/PreferencesStep';
import { ProcessingStep } from './steps/ProcessingStep';
import { MainDashboard } from '../dashboard/MainDashboard';

export const OnboardingContainer: React.FC = () => {
  const { step, nextStep, prevStep } = useOnboardingStore();
  const [showDashboard, setShowDashboard] = useState(false);

  const totalSteps = 10;

  // Auto-transition to dashboard after processing
  useEffect(() => {
    if (step === 10) {
      const timer = setTimeout(() => {
        setShowDashboard(true);
      }, 3000); // 3 seconds of processing animation
      return () => clearTimeout(timer);
    }
  }, [step]);

  // If onboarding is complete, show dashboard
  if (showDashboard) {
    return <MainDashboard />;
  }

  const renderStep = () => {
    switch (step) {
      case 1: return <GenderStep />;
      case 2: return <MeasurementStep />;
      case 3: return <TargetWeightStep />;
      case 4: return <GoalStep />;
      case 5: return <TimelineStep />;
      case 6: return <ActivityLevelStep />;
      case 7: return <DietPlanStep />;
      case 8: return <DietaryStep />;
      case 9: return <PreferencesStep />;
      case 10: return <ProcessingStep />;
      default: return <GenderStep />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden transition-colors duration-300">
      {/* LEFT SIDE: The Form Wizard */}
      <div className="w-full lg:w-1/2 flex flex-col p-12 relative overflow-y-auto">
        <div className="mb-12">
          <span className="text-sm font-bold text-emerald-600 uppercase tracking-widest">Step {step} of {totalSteps}</span>
          <div className="mt-2 h-1.5 w-32 bg-slate-200 rounded-full">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <main className="flex-1 flex flex-col max-w-md mx-auto w-full">
          {renderStep()}
        </main>

        {/* Hide navigation on processing step */}
        {step !== 10 && (
          <footer className="flex justify-between mt-auto pt-8 pb-4">
            <button
              onClick={prevStep}
              disabled={step === 1}
              className="px-6 py-2 text-slate-500 font-medium disabled:opacity-0 transition-opacity"
            >
              Back
            </button>
            <button
              onClick={nextStep}
              className="px-8 py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-colors shadow-lg"
            >
              Continue
            </button>
          </footer>
        )}
      </div>

      {/* RIGHT SIDE: Visual Motivation & Live Stats */}
      <div className="hidden lg:block lg:w-1/2 relative">
        <img
          src="https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80"
          alt="Healthy food"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

        <div className="absolute bottom-12 left-12 right-12">
          <LiveMetabolicCard />
        </div>
      </div>
    </div>
  );
};