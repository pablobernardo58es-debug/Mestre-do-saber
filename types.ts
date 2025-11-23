export enum AppView {
  DASHBOARD = 'DASHBOARD',
  WORKOUT = 'WORKOUT',
  DIET = 'DIET',
  ROUTINE = 'ROUTINE'
}

// Workout Types
export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  notes: string;
}

export interface WorkoutPlan {
  title: string;
  difficulty: string;
  durationMinutes: number;
  exercises: Exercise[];
}

// Diet Types
export interface FoodItem {
  item: string;
  quantity: string;
}

export interface Meal {
  name: string; // Breakfast, Lunch, etc.
  time: string;
  foods: FoodItem[];
  calories?: number;
}

export interface DietPlan {
  goal: string;
  totalCalories: number;
  meals: Meal[];
}

// Routine Types
export interface RoutineTask {
  time: string;
  activity: string;
  category: 'work' | 'health' | 'leisure' | 'chore';
}

export interface RoutinePlan {
  date: string;
  tasks: RoutineTask[];
  motivationalQuote: string;
}
