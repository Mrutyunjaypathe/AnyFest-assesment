import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import { Target, TrendingDown, TrendingUp } from 'lucide-react';

export const TargetWeightStep: React.FC = () => {
    const { userData, updateUserData } = useOnboardingStore();

    const weightDifference = userData.targetWeight - userData.weight;
    const isLosing = weightDifference < 0;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">What's your target weight?</h1>
                <p className="text-slate-500 mt-2">Set a realistic goal that aligns with your health objectives.</p>
            </div>

            <div className="space-y-8">
                {/* Target Weight Slider */}
                <div className="space-y-4">
                    <div className="flex justify-between items-end">
                        <label className="text-sm font-semibold text-slate-700">Target Weight</label>
                        <span className="text-2xl font-bold text-emerald-600">{userData.targetWeight} <span className="text-sm text-slate-400">kg</span></span>
                    </div>
                    <input
                        type="range"
                        min="30"
                        max="150"
                        value={userData.targetWeight}
                        onChange={(e) => updateUserData({ targetWeight: parseInt(e.target.value) })}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                </div>

                {/* Weight Comparison Card */}
                <div className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-2xl p-6 border-2 border-emerald-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <Target className="text-emerald-600" size={24} />
                            <h3 className="font-bold text-slate-900">Weight Goal</h3>
                        </div>
                        {weightDifference !== 0 && (
                            <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${isLosing ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                                }`}>
                                {isLosing ? <TrendingDown size={16} /> : <TrendingUp size={16} />}
                                <span className="text-sm font-bold">
                                    {Math.abs(weightDifference).toFixed(1)} kg
                                </span>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white rounded-xl p-4">
                            <p className="text-xs text-slate-500 mb-1">Current Weight</p>
                            <p className="text-2xl font-bold text-slate-900">{userData.weight} kg</p>
                        </div>
                        <div className="bg-white rounded-xl p-4">
                            <p className="text-xs text-slate-500 mb-1">Target Weight</p>
                            <p className="text-2xl font-bold text-emerald-600">{userData.targetWeight} kg</p>
                        </div>
                    </div>

                    {weightDifference !== 0 && (
                        <div className="mt-4 p-3 bg-white rounded-xl">
                            <p className="text-sm text-slate-600">
                                {isLosing ? (
                                    <>You want to <span className="font-bold text-orange-600">lose {Math.abs(weightDifference).toFixed(1)} kg</span></>
                                ) : (
                                    <>You want to <span className="font-bold text-blue-600">gain {Math.abs(weightDifference).toFixed(1)} kg</span></>
                                )}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
