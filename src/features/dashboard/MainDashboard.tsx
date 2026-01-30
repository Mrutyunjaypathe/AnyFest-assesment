import React, { useState } from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import {
    Flame, Target, Zap, Clock, ChefHat,
    TrendingDown, Calendar, Droplet, PieChart, Trophy, Sparkles
} from 'lucide-react';

export const MainDashboard: React.FC = () => {
    const { userData } = useOnboardingStore();
    const [waterGlasses, setWaterGlasses] = useState(5);

    const weightDifference = Math.abs(userData.targetWeight - userData.weight);
    const currentBMI = (userData.weight / (userData.height / 100) ** 2).toFixed(1);

    return (
        <div className="min-h-screen bg-[#F8FAFC] p-4 lg:p-10 font-sans">
            {/* Top Header */}
            <header className="mb-8 flex justify-between items-end">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">AnyFeast Dashboard</h1>
                    <p className="text-slate-500 font-medium">Personalized for your {userData.goal} goal</p>
                </div>
                <div className="flex gap-2">
                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 text-slate-900 font-bold">
                        BMI: {currentBMI}
                    </div>
                </div>
            </header>

            {/* BENTO GRID SYSTEM */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[160px]">

                {/* Main Calorie Ring - Large Vertical Bento */}
                <div className="md:col-span-2 md:row-span-3 bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col justify-between overflow-hidden relative">
                    <div className="relative z-10">
                        <span className="bg-orange-100 text-orange-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest">Energy Intake</span>
                        <div className="mt-8">
                            <h2 className="text-7xl font-black text-slate-900">1,840</h2>
                            <p className="text-slate-400 text-lg font-medium">Calories left for today</p>
                        </div>
                    </div>

                    <div className="space-y-4 relative z-10">
                        <div className="flex justify-between text-sm font-bold text-slate-600">
                            <span>Protein: 120g</span>
                            <span>Carbs: 200g</span>
                            <span>Fat: 60g</span>
                        </div>
                        <div className="h-4 w-full bg-slate-100 rounded-full overflow-hidden flex">
                            <div className="h-full bg-orange-500 w-[40%]" />
                            <div className="h-full bg-emerald-500 w-[30%]" />
                            <div className="h-full bg-blue-500 w-[20%]" />
                        </div>
                    </div>
                    <Flame size={300} className="absolute -bottom-10 -right-10 text-slate-50 opacity-[0.03]" />
                </div>

                {/* Progress Tracker Widget - NEW */}
                <div className="md:col-span-2 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-[2.5rem] p-8 text-white relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-white/80 font-bold text-xs uppercase tracking-[0.2em] mb-4">Progress Tracker</h3>
                        <div className="flex items-end gap-4 mb-4">
                            <div>
                                <p className="text-sm opacity-80">Current</p>
                                <p className="text-3xl font-black">{userData.weight}kg</p>
                            </div>
                            <TrendingDown size={24} className="mb-2" />
                            <div>
                                <p className="text-sm opacity-80">Target</p>
                                <p className="text-3xl font-black">{userData.targetWeight}kg</p>
                            </div>
                        </div>
                        <div className="bg-white/20 rounded-full h-3 overflow-hidden">
                            <div className="bg-white h-full rounded-full" style={{ width: `${Math.min((weightDifference / 10) * 100, 100)}%` }} />
                        </div>
                        <p className="text-sm mt-2 opacity-90">{weightDifference.toFixed(1)}kg to go • {Math.ceil(weightDifference / 0.5)} weeks remaining</p>
                    </div>
                    <Target className="absolute right-6 bottom-6 text-white/10" size={120} />
                </div>

                {/* Water Intake Widget - NEW */}
                <div className="bg-blue-500 rounded-[2.5rem] p-6 text-white flex flex-col justify-between">
                    <div>
                        <Droplet size={28} className="mb-2" />
                        <p className="text-xs font-bold uppercase opacity-80">Hydration</p>
                        <p className="text-3xl font-black">{waterGlasses}/8</p>
                    </div>
                    <div className="flex gap-1">
                        {[...Array(8)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setWaterGlasses(i + 1)}
                                className={`w-full h-2 rounded-full transition-all ${i < waterGlasses ? 'bg-white' : 'bg-white/30'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* Activity Tracker Widget - NEW */}
                <div className="bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm">
                    <Zap size={28} className="mb-2 text-orange-500" />
                    <p className="text-xs font-bold uppercase text-slate-400">Activity</p>
                    <p className="text-3xl font-black text-slate-900">320</p>
                    <p className="text-xs text-slate-500 mt-1">kcal burned today</p>
                </div>

                {/* Nutrition Breakdown Widget - NEW */}
                <div className="md:col-span-2 bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2 mb-6">
                        <PieChart size={24} className="text-emerald-500" />
                        <h3 className="font-bold text-slate-900">Macro Breakdown</h3>
                    </div>
                    <div className="space-y-3">
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-600 font-medium">Protein</span>
                                <span className="font-bold text-orange-600">40%</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-500 w-[40%]" />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-600 font-medium">Carbs</span>
                                <span className="font-bold text-emerald-600">35%</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 w-[35%]" />
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between text-sm mb-1">
                                <span className="text-slate-600 font-medium">Fats</span>
                                <span className="font-bold text-blue-600">25%</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 w-[25%]" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Motivational Widget - NEW */}
                <div className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-[2.5rem] p-8 text-white relative overflow-hidden flex flex-col justify-between">
                    <div>
                        <Sparkles size={32} className="mb-4" />
                        <p className="text-2xl font-bold leading-tight">"Small progress is still progress. Keep going!"</p>
                    </div>
                    <div className="flex gap-4 mt-4">
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2">
                            <Trophy size={20} />
                            <div>
                                <p className="text-xs opacity-80">Streak</p>
                                <p className="font-black">7 Days</p>
                            </div>
                        </div>
                        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2">
                            <Flame size={20} />
                            <div>
                                <p className="text-xs opacity-80">Achievements</p>
                                <p className="font-black">12</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Weekly Meal Plan Widget - NEW */}
                <div className="md:col-span-2 md:row-span-3 bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2">
                            <Calendar size={24} className="text-emerald-500" />
                            <h3 className="font-bold text-slate-900">This Week's Plan</h3>
                        </div>
                        <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">7 Days</span>
                    </div>
                    <div className="space-y-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                            <div key={day} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                                        <span className="text-xs font-bold text-emerald-700">{day}</span>
                                    </div>
                                    <span className="text-sm font-medium text-slate-700">Meal Plan {i + 1}</span>
                                </div>
                                <span className="text-xs text-slate-500 font-medium">1,850 kcal</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cooking Efficiency */}
                <div className="bg-emerald-500 rounded-[2.5rem] p-6 text-white flex flex-col justify-center items-center text-center">
                    <Clock size={32} className="mb-2" />
                    <p className="text-xs font-bold uppercase opacity-80">Max Prep Time</p>
                    <p className="text-2xl font-black capitalize">{userData.mealPrepTime}</p>
                </div>

                {/* Chef Preference */}
                <div className="bg-white rounded-[2.5rem] p-6 border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
                    <ChefHat size={32} className="mb-2 text-slate-400" />
                    <p className="text-xs font-bold uppercase text-slate-400">Skill Level</p>
                    <p className="text-xl font-black text-slate-900 capitalize">{userData.cookingSkill}</p>
                </div>

                {/* Meal Preview Card */}
                <div className="md:col-span-2 md:row-span-2 bg-white rounded-[2.5rem] overflow-hidden shadow-lg border border-slate-100 relative group">
                    <img
                        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        alt="Lunch"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8">
                        <span className="bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-bold w-fit mb-2">UPCOMING LUNCH</span>
                        <h3 className="text-white text-2xl font-bold">Avocado Quinoa Salad</h3>
                        <div className="flex gap-4 mt-2 text-white/70 text-sm">
                            <span className="flex items-center gap-1"><Zap size={14} /> 450 kcal</span>
                            <span className="flex items-center gap-1"><Clock size={14} /> 15 mins</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};