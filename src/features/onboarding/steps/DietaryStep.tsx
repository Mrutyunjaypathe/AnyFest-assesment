import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import { ShieldAlert, Leaf } from 'lucide-react';

const ALLERGY_OPTIONS = [
  'Peanuts', 'Tree Nuts', 'Dairy', 'Eggs', 'Soy', 'Wheat', 'Fish', 'Shellfish'
];

export const DietaryStep: React.FC = () => {
  const { userData, updateUserData } = useOnboardingStore();

  const toggleAllergy = (allergy: string) => {
    const current = userData.allergies;
    const updated = current.includes(allergy)
      ? current.filter((a) => a !== allergy)
      : [...current, allergy];
    updateUserData({ allergies: updated });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dietary Needs</h1>
        <p className="text-slate-500 mt-2">Safety first. Select any allergies or intolerances.</p>
      </div>

      <div className="space-y-6">
        <section>
          <div className="flex items-center gap-2 mb-4 text-orange-600 font-semibold">
            <ShieldAlert size={20} />
            <span>Common Allergies</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {ALLERGY_OPTIONS.map((item) => (
              <button
                key={item}
                onClick={() => toggleAllergy(item)}
                className={`px-5 py-2.5 rounded-full border-2 transition-all font-medium ${userData.allergies.includes(item)
                    ? 'border-orange-500 bg-orange-50 text-orange-700'
                    : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200'
                  }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
          <div className="flex gap-3">
            <Leaf className="text-emerald-600 shrink-0" />
            <p className="text-sm text-emerald-800 italic">
              "We'll automatically filter out recipes containing these ingredients once you finish your setup."
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};