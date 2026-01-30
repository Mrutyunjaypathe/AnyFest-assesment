import React from 'react';
import { useOnboardingStore } from '../../../store/useOnboardingStore';
import { ChefHat, Wallet, Calendar, GraduationCap, Clock, ShoppingCart, Coffee } from 'lucide-react';

const EQUIPMENT = ['Air Fryer', 'Oven', 'Rice Cooker', 'Stove', 'Microwave'];

export const PreferencesStep: React.FC = () => {
    const { userData, updateUserData } = useOnboardingStore();

    const toggleEquipment = (item: string) => {
        const current = userData.equipment || [];
        const updated = current.includes(item)
            ? current.filter((e) => e !== item)
            : [...current, item];
        updateUserData({ equipment: updated });
    };

    const toggleMealPreference = (meal: string) => {
        const current = userData.mealPreferences || [];
        const updated = current.includes(meal)
            ? current.filter((m) => m !== meal)
            : [...current, meal];
        updateUserData({ mealPreferences: updated });
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Final Touches</h1>
                <p className="text-slate-500 mt-2">Tailor your cooking experience to your lifestyle.</p>
            </div>

            <div className="space-y-8">
                {/* Weekly Budget Slider */}
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2 text-slate-700 font-semibold">
                            <Wallet size={18} className="text-emerald-500" />
                            <span>Weekly Budget</span>
                        </div>
                        <span className="text-xl font-bold text-emerald-600">₹{userData.budget}</span>
                    </div>
                    <input
                        type="range"
                        min="500"
                        max="10000"
                        step="100"
                        value={userData.budget}
                        onChange={(e) => updateUserData({ budget: parseInt(e.target.value) })}
                        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                    />
                    <p className="text-xs text-slate-400 text-right">~ ₹{(userData.budget / 21).toFixed(0)} per meal</p>
                </div>

                {/* Kitchen Equipment Tags */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-700 font-semibold">
                        <ChefHat size={18} className="text-emerald-500" />
                        <span>Kitchen Setup</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {EQUIPMENT.map((item) => (
                            <button
                                key={item}
                                onClick={() => toggleEquipment(item)}
                                className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${userData.equipment?.includes(item)
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                        : 'border-slate-100 text-slate-600 hover:border-emerald-200 bg-white'
                                    }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cooking Frequency */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-700 font-semibold">
                        <Calendar size={18} className="text-emerald-500" />
                        <span>Cooking Frequency</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {['Daily', '3x Week', 'Weekends'].map((freq) => (
                            <button
                                key={freq}
                                onClick={() => updateUserData({ cookingFrequency: freq })}
                                className={`p-3 text-xs font-bold rounded-xl border-2 uppercase tracking-tight transition-all ${userData.cookingFrequency === freq
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                        : 'border-slate-100 text-slate-600 hover:bg-slate-50 bg-white'
                                    }`}
                            >
                                {freq}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Cooking Skill Level */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-700 font-semibold">
                        <GraduationCap size={18} className="text-emerald-500" />
                        <span>Cooking Skill Level</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {['beginner', 'intermediate', 'advanced'].map((skill) => (
                            <button
                                key={skill}
                                onClick={() => updateUserData({ cookingSkill: skill })}
                                className={`p-3 text-sm font-medium rounded-xl border-2 capitalize transition-all ${userData.cookingSkill === skill
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                        : 'border-slate-100 text-slate-600 hover:bg-slate-50 bg-white'
                                    }`}
                            >
                                {skill}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Meal Prep Time */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-700 font-semibold">
                        <Clock size={18} className="text-emerald-500" />
                        <span>Available Cooking Time</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            { id: 'quick', label: '< 15 min' },
                            { id: 'standard', label: '15-30 min' },
                            { id: 'elaborate', label: '30+ min' }
                        ].map((time) => (
                            <button
                                key={time.id}
                                onClick={() => updateUserData({ mealPrepTime: time.id })}
                                className={`p-3 text-sm font-medium rounded-xl border-2 transition-all ${userData.mealPrepTime === time.id
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                        : 'border-slate-100 text-slate-600 hover:bg-slate-50 bg-white'
                                    }`}
                            >
                                {time.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Meal Preferences */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-700 font-semibold">
                        <Coffee size={18} className="text-emerald-500" />
                        <span>Meal Preferences</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Smoothies', 'Meal Prep'].map((meal) => (
                            <button
                                key={meal}
                                onClick={() => toggleMealPreference(meal)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${userData.mealPreferences?.includes(meal)
                                        ? 'bg-emerald-500 text-white shadow-md'
                                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                    }`}
                            >
                                {meal}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Shopping Preference */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2 text-slate-700 font-semibold">
                        <ShoppingCart size={18} className="text-emerald-500" />
                        <span>Shopping Preference</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                        {[
                            { id: 'markets', label: 'Local Markets' },
                            { id: 'supermarkets', label: 'Supermarkets' },
                            { id: 'online', label: 'Online Delivery' },
                            { id: 'bulk', label: 'Bulk Buying' }
                        ].map((shop) => (
                            <button
                                key={shop.id}
                                onClick={() => updateUserData({ shoppingPreference: shop.id })}
                                className={`p-3 text-sm font-medium rounded-xl border-2 transition-all ${userData.shoppingPreference === shop.id
                                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                                        : 'border-slate-100 text-slate-600 hover:bg-slate-50 bg-white'
                                    }`}
                            >
                                {shop.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};