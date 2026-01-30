import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import { User, UserRound, Users } from 'lucide-react';

export const GenderStep: React.FC = () => {
  const { userData, updateUserData } = useOnboardingStore();

  const options = [
    { id: 'male', label: 'Male', icon: User },
    { id: 'female', label: 'Female', icon: UserRound },
    { id: 'other', label: 'Other', icon: Users },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Tell us about yourself</h1>
        <p className="text-slate-500 mt-2">We use this to calculate accurate health metrics.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {options.map((opt) => (
          <button
            key={opt.id}
            onClick={() => updateUserData({ gender: opt.id })}
            className={`flex items-center p-5 rounded-2xl border-2 transition-all ${userData.gender === opt.id
                ? 'border-emerald-500 bg-emerald-50 text-emerald-700 shadow-md'
                : 'border-slate-100 hover:border-slate-200 text-slate-600 bg-white'
              }`}
          >
            <div className={`p-3 rounded-xl mr-4 ${userData.gender === opt.id ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'}`}>
              <opt.icon size={24} />
            </div>
            <span className="font-semibold">{opt.label}</span>
          </button>
        ))}
      </div>

      <div className="pt-4">
        <label className="text-sm font-semibold text-slate-700 block mb-2">How old are you?</label>
        <input
          type="number"
          value={userData.age}
          onChange={(e) => updateUserData({ age: parseInt(e.target.value) || 0 })}
          className="w-full p-4 rounded-xl border-2 border-slate-100 bg-white text-slate-900 focus:border-emerald-500 focus:outline-none transition-colors"
          placeholder="Enter age"
        />
      </div>
    </div>
  );
};