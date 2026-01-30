import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import { Armchair, Footprints, Bike, Dumbbell, Flame } from 'lucide-react';

export const ActivityLevelStep: React.FC = () => {
    const { userData, updateUserData } = useOnboardingStore();

    const activityLevels = [
        {
            id: 'sedentary',
            label: 'Sedentary',
            icon: Armchair,
            desc: 'Desk job, minimal movement',
            multiplier: '1.2x BMR',
        },
        {
            id: 'light',
            label: 'Lightly Active',
            icon: Footprints,
            desc: 'Light exercise 1-3 days/week',
            multiplier: '1.375x BMR',
        },
        {
            id: 'moderate',
            label: 'Moderately Active',
            icon: Bike,
            desc: 'Moderate exercise 3-5 days/week',
            multiplier: '1.55x BMR',
        },
        {
            id: 'very',
            label: 'Very Active',
            icon: Dumbbell,
            desc: 'Hard exercise 6-7 days/week',
            multiplier: '1.725x BMR',
        },
        {
            id: 'extreme',
            label: 'Extremely Active',
            icon: Flame,
            desc: 'Physical job + daily training',
            multiplier: '1.9x BMR',
        },
    ];

    const activities = [
        'Running', 'Cycling', 'Swimming', 'Yoga', 'Weightlifting',
        'Walking', 'Dancing', 'Sports', 'Hiking', 'Gym'
    ];

    const toggleActivity = (activity: string) => {
        const current = userData.activities || [];
        const updated = current.includes(activity)
            ? current.filter((a) => a !== activity)
            : [...current, activity];
        updateUserData({ activities: updated });
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">How active are you?</h1>
                <p className="text-slate-500 mt-2">This helps us calculate your daily calorie needs accurately.</p>
            </div>

            {/* Activity Level Selection */}
            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-700 mb-3">Daily Activity Level</h3>
                {activityLevels.map((level) => (
                    <div
                        key={level.id}
                        onClick={() => updateUserData({ activityLevel: level.id })}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:scale-[1.01] ${userData.activityLevel === level.id
                                ? 'border-emerald-500 bg-emerald-50 shadow-md'
                                : 'border-slate-100 bg-white hover:border-slate-200'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${userData.activityLevel === level.id
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-slate-100 text-slate-600'
                                }`}>
                                <level.icon size={20} />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-semibold text-slate-900">{level.label}</h4>
                                    <span className="text-xs font-mono text-slate-500">{level.multiplier}</span>
                                </div>
                                <p className="text-sm text-slate-500">{level.desc}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Specific Activities */}
            <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-700">What activities do you enjoy?</h3>
                <div className="flex flex-wrap gap-2">
                    {activities.map((activity) => (
                        <button
                            key={activity}
                            onClick={() => toggleActivity(activity)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${userData.activities?.includes(activity)
                                    ? 'bg-emerald-500 text-white shadow-md'
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                        >
                            {activity}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};
