import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import { Turtle, Gauge, Zap, Calendar, TrendingUp } from 'lucide-react';

export const TimelineStep: React.FC = () => {
    const { userData, updateUserData } = useOnboardingStore();

    const weightDifference = Math.abs(userData.targetWeight - userData.weight);

    const timelines = [
        {
            id: 'slow',
            label: 'Slow & Steady',
            icon: Turtle,
            rate: '0.25 kg/week',
            weeks: Math.ceil(weightDifference / 0.25),
            color: 'emerald',
            pros: 'Most sustainable, minimal lifestyle change',
            cons: 'Takes longer to see results',
        },
        {
            id: 'moderate',
            label: 'Moderate',
            icon: Gauge,
            rate: '0.5 kg/week',
            weeks: Math.ceil(weightDifference / 0.5),
            color: 'blue',
            pros: 'Balanced approach, steady progress',
            cons: 'Requires consistent effort',
        },
        {
            id: 'aggressive',
            label: 'Aggressive',
            icon: Zap,
            rate: '1 kg/week',
            weeks: Math.ceil(weightDifference / 1),
            color: 'orange',
            pros: 'Fast results, high motivation',
            cons: 'Requires strong commitment',
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">How fast do you want to reach your goal?</h1>
                <p className="text-slate-500 mt-2">Choose a pace that fits your lifestyle and commitment level.</p>
            </div>

            <div className="space-y-4">
                {timelines.map((timeline) => (
                    <div
                        key={timeline.id}
                        onClick={() => updateUserData({ timeline: timeline.id })}
                        className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98] ${userData.timeline === timeline.id
                                ? `border-${timeline.color}-500 bg-${timeline.color}-50 shadow-lg`
                                : 'border-slate-100 bg-white hover:border-slate-200'
                            }`}
                    >
                        <div className="flex items-start gap-4">
                            <div className={`p-3 rounded-xl ${userData.timeline === timeline.id
                                    ? `bg-${timeline.color}-500 text-white`
                                    : 'bg-slate-100 text-slate-600'
                                }`}>
                                <timeline.icon size={24} />
                            </div>

                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="font-bold text-lg text-slate-900">{timeline.label}</h3>
                                    <span className={`text-sm font-bold ${userData.timeline === timeline.id ? `text-${timeline.color}-600` : 'text-slate-500'
                                        }`}>
                                        {timeline.rate}
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 mb-3">
                                    <Calendar size={16} className="text-slate-400" />
                                    <p className="text-sm text-slate-600">
                                        Estimated: <span className="font-semibold">{timeline.weeks} weeks</span> to reach goal
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-3 text-xs">
                                    <div className="flex items-start gap-1">
                                        <TrendingUp size={14} className="text-emerald-500 mt-0.5 shrink-0" />
                                        <span className="text-slate-600">{timeline.pros}</span>
                                    </div>
                                    <div className="flex items-start gap-1">
                                        <span className="text-slate-400">⚠️</span>
                                        <span className="text-slate-500">{timeline.cons}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                <p className="text-sm text-blue-800">
                    💡 <span className="font-semibold">Tip:</span> Sustainable weight changes are typically 0.5-1 kg per week. Choose what feels right for you!
                </p>
            </div>
        </div>
    );
};
