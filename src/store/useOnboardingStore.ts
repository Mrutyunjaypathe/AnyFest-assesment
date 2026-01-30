import { create } from 'zustand';

interface OnboardingState {
  step: number;
  userData: {
    gender: string;
    age: number;
    height: number;
    weight: number;
    targetWeight: number;
    goal: 'lose' | 'maintain' | 'gain';
    timeline: string;
    activityLevel: string;
    activities: string[];
    dietPlan: string;
    allergies: string[];
    budget: number;
    equipment: string[];
    cookingFrequency: string;
    cookingSkill: string;
    mealPrepTime: string;
    mealPreferences: string[];
    shoppingPreference: string;
  };
  // Actions
  setStep: (step: number) => void;
  updateUserData: (data: Partial<OnboardingState['userData']>) => void;
  nextStep: () => void;
  prevStep: () => void;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 1,
  userData: {
    gender: '',
    age: 25,
    height: 170,
    weight: 70,
    targetWeight: 65,
    goal: 'maintain',
    timeline: 'moderate',
    activityLevel: 'moderate',
    activities: [],
    dietPlan: 'balanced',
    allergies: [],
    budget: 500,
    equipment: [],
    cookingFrequency: 'Daily',
    cookingSkill: 'intermediate',
    mealPrepTime: 'standard',
    mealPreferences: [],
    shoppingPreference: 'supermarkets',
  },
  setStep: (step) => set({ step }),
  updateUserData: (data) =>
    set((state) => ({ userData: { ...state.userData, ...data } })),
  nextStep: () => set((state) => ({ step: state.step + 1 })),
  prevStep: () => set((state) => ({ step: state.step - 1 })),
}));