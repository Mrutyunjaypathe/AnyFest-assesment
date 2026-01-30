import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';

export const MeasurementStep: React.FC = () => {
  const { userData, updateUserData } = useOnboardingStore();

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">What are your metrics?</h1>
        <p className="text-slate-500 mt-2">These help us calculate your basal metabolic rate (BMR).</p>
      </div>

      <div className="space-y-8">
        {/* Height Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-slate-700">Height</label>
            <span className="text-2xl font-bold text-emerald-600">{userData.height} <span className="text-sm text-slate-400">cm</span></span>
          </div>
          <input
            type="range"
            min="120"
            max="220"
            value={userData.height}
            onChange={(e) => updateUserData({ height: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>

        {/* Weight Slider */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <label className="text-sm font-semibold text-slate-700">Weight</label>
            <span className="text-2xl font-bold text-emerald-600">{userData.weight} <span className="text-sm text-slate-400">kg</span></span>
          </div>
          <input
            type="range"
            min="40"
            max="150"
            value={userData.weight}
            onChange={(e) => updateUserData({ weight: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
        </div>
      </div>
    </div>
  );
};