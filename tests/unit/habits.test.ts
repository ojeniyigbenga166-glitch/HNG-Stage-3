import { describe, it, expect } from 'vitest';
import { toggleHabitCompletion } from '../../src/lib/habits';
import { Habit } from '../../src/types/habit';

const mockHabit: Habit = {
  id: '1',
  userId: '1',
  name: 'Test',
  description: '',
  frequency: 'daily',
  createdAt: '2026-01-01',
  completions: ['2026-04-28']
};

describe('toggleHabitCompletion', () => {
  it('adds a completion date when the date is not present', () => {
    const result = toggleHabitCompletion(mockHabit, '2026-04-29');
    expect(result.completions).toContain('2026-04-29');
    expect(result.completions.length).toBe(2);
  });

  it('removes a completion date when the date already exists', () => {
    const result = toggleHabitCompletion(mockHabit, '2026-04-28');
    expect(result.completions).not.toContain('2026-04-28');
    expect(result.completions.length).toBe(0);
  });

  it('does not mutate the original habit object', () => {
    toggleHabitCompletion(mockHabit, '2026-04-29');
    expect(mockHabit.completions).not.toContain('2026-04-29');
  });

  it('does not return duplicate completion dates', () => {
    const duplicateHabit: Habit = { ...mockHabit, completions: ['2026-04-28', '2026-04-28'] };
    const result = toggleHabitCompletion(duplicateHabit, '2026-04-28');
    expect(result.completions.length).toBe(0);
  });
});
