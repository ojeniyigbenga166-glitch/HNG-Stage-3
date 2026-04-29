import { Habit } from '../types/habit';

export function toggleHabitCompletion(habit: Habit, date: string): Habit {
  const newCompletions = new Set(habit.completions);
  if (newCompletions.has(date)) {
    newCompletions.delete(date);
  } else {
    newCompletions.add(date);
  }
  
  return {
    ...habit,
    completions: Array.from(newCompletions)
  };
}
