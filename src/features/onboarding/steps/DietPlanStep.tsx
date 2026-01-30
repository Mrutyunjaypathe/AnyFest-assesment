import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import {
    Utensils, Leaf, Drumstick, Fish, Wheat,
    Apple, Salad, Clock, Flame, Heart
} from 'lucide-react';

export const DietPlanStep: React.FC = () => {
    const { userData, updateUserData } = useOnboardingStore();

    const dietPlans = [
        {
            id: 'balanced',
            label: 'Balanced',
            icon: Utensils,
            desc: 'Everything in moderation',
            benefit: 'Flexible & sustainable',
            color: 'emerald',
        },
        {
            id: 'keto',
            label: 'Keto',
            icon: Drumstick,
            desc: 'Low carb, high fat',
            benefit: 'Fat burning focused',
            color: 'orange',
        },
        {
            id: 'vegan',
            label: 'Vegan',
            icon: Leaf,
            desc: 'Plant-based only',
            benefit: 'Ethical & eco-friendly',
            color: 'green',
        },
        {
            id: 'vegetarian',
            label: 'Vegetarian',
            icon: Salad,
            desc: 'No meat, includes dairy/eggs',
            benefit: 'Plant-focused nutrition',
            color: 'lime',
        },
        {
            id: 'paleo',
            label: 'Paleo',
            icon: Apple,
            desc: 'Whole foods, no processed',
            benefit: 'Natural ingredients',
            color: 'amber',
        },
        {
            id: 'mediterranean',
            label: 'Mediterranean',
            icon: Fish,
            desc: 'Heart-healthy, fish-focused',
            benefit: 'Longevity & wellness',
            color: 'blue',
        },
        {
            id: 'lowcarb',
            label: 'Low-Carb',
            icon: Wheat,
            desc: 'Reduced carbohydrates',
            benefit: 'Blood sugar control',
            color: 'yellow',
        },
        {
            id: 'highprotein',
            label: 'High-Protein',
            icon: Flame,
            desc: 'Protein-focused meals',
            benefit: 'Muscle building',
            color: 'red',
        },
        {
            id: 'intermittent',
            label: 'Intermittent Fasting',
            icon: Clock,
            desc: 'Time-restricted eating',
            benefit: 'Metabolic benefits',
            color: 'purple',
        },
        {
            id: 'flexitarian',
            label: 'Flexitarian',
            icon: Heart,
            desc: 'Mostly plants, occasional meat',
            benefit: 'Best of both worlds',
            color: 'pink',
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Choose your diet plan</h1>
                <p className="text-slate-500 mt-2">Select the eating style that matches your lifestyle and preferences.</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
                {dietPlans.map((plan) => (
                    <div
                        key={plan.id}
                        onClick={() => updateUserData({ dietPlan: plan.id })}
                        className={`p-5 rounded-2xl border-2 cursor-pointer transition-all hover:scale-[1.03] active:scale-[0.98] ${userData.dietPlan === plan.id
                                ? 'border-emerald-500 bg-emerald-50 shadow-lg'
                                : 'border-slate-100 bg-white hover:border-slate-200'
                            }`}
                    >
                        <div className="flex flex-col items-center text-center gap-3">
                            <div className={`p-3 rounded-xl ${userData.dietPlan === plan.id
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-slate-100 text-slate-600'
                                }`}>
                                <plan.icon size={24} />
                            </div>

                            <div>
                                <h3 className="font-bold text-slate-900 mb-1">{plan.label}</h3>
                                <p className="text-xs text-slate-500 mb-2">{plan.desc}</p>
                                <div className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${userData.dietPlan === plan.id
                                        ? 'bg-emerald-100 text-emerald-700'
                                        : 'bg-slate-100 text-slate-600'
                                    }`}>
                                    {plan.benefit}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <p className="text-sm text-blue-800">
                    💡 <span className="font-semibold">Note:</span> You can always adjust your diet plan later based on your progress and preferences.
                </p>
            </div>
        </div>
    );
};
