import React from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';

export const LiveMetabolicCard: React.FC = () => {
  const { userData, step } = useOnboardingStore();

  // Activity level multipliers for TDEE calculation
  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very: 1.725,
    extreme: 1.9,
  };

  // BMR Calculation using Mifflin-St Jeor Equation
  const calculateBMR = () => {
    const { weight, height, age, gender } = userData;

    // Return 0 if essential data is missing
    if (!weight || !height || !age || !gender) return 0;

    if (gender === 'male') {
      return 10 * weight + 6.25 * height - 5 * age + 5;
    }
    return 10 * weight + 6.25 * height - 5 * age - 161;
  };

  const bmr = calculateBMR();
  const activityMultiplier = activityMultipliers[userData.activityLevel] || 1.55;
  const tdee = Math.round(bmr * activityMultiplier);

  return (
    <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl text-white">
      <h3 className="text-xs uppercase tracking-widest opacity-70">Live Prediction</h3>
      <div className="mt-2 text-3xl font-bold">
        {tdee > 0 ? tdee : '---'} <span className="text-sm font-normal">kcal/day</span>
      </div>
      <p className="text-xs mt-1 text-emerald-300">Based on your current inputs</p>

      <div className="mt-4 h-1 w-full bg-white/20 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-400 transition-all duration-500"
          style={{ width: `${(step / 10) * 100}%` }}
        />
      </div>
    </div>
  );
};