import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import { TrendingDown, Minus, TrendingUp } from 'lucide-react';

export const GoalStep: React.FC = () => {
  const { userData, updateUserData } = useOnboardingStore();

  const goals = [
    { id: 'lose', label: 'Lose Weight', desc: 'Burn fat & get lean', icon: TrendingDown, color: 'text-orange-500' },
    { id: 'maintain', label: 'Maintain', desc: 'Stay healthy & fit', icon: Minus, color: 'text-emerald-500' },
    { id: 'gain', label: 'Gain Muscle', desc: 'Build strength & bulk', icon: TrendingUp, color: 'text-blue-500' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">What is your goal?</h1>
        <p className="text-slate-500 mt-2">We will adjust your calorie targets based on this.</p>
      </div>

      <div className="space-y-4">
        {goals.map((goal) => (
          <div
            key={goal.id}
            onClick={() => updateUserData({ goal: goal.id as any })}
            className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] ${userData.goal === goal.id
                ? 'border-slate-900 bg-slate-900 text-white shadow-xl'
                : 'border-slate-100 bg-white text-slate-600'
              }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">{goal.label}</h3>
                <p className={`text-sm ${userData.goal === goal.id ? 'text-slate-400' : 'text-slate-500'}`}>
                  {goal.desc}
                </p>
              </div>
              <goal.icon size={28} className={userData.goal === goal.id ? 'text-white' : goal.color} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};