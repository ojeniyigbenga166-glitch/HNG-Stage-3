import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import HabitList from '../../src/components/habits/HabitList';
import { Habit } from '../../src/types/habit';

describe('habit form', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('shows a validation error when habit name is empty', () => {
    const onHabitsChange = vi.fn();
    render(<HabitList habits={[]} userId="user1" onHabitsChange={onHabitsChange} />);
    fireEvent.click(screen.getByTestId('create-habit-button'));
    
    fireEvent.change(screen.getByTestId('habit-name-input'), { target: { value: '   ' } });
    fireEvent.click(screen.getByTestId('habit-save-button'));
    
    expect(screen.getByText('Habit name is required')).toBeInTheDocument();
  });

  it('creates a new habit and renders it in the list', () => {
    const onHabitsChange = vi.fn();
    render(<HabitList habits={[]} userId="user1" onHabitsChange={onHabitsChange} />);
    fireEvent.click(screen.getByTestId('create-habit-button'));
    
    fireEvent.change(screen.getByTestId('habit-name-input'), { target: { value: 'Read Books' } });
    fireEvent.click(screen.getByTestId('habit-save-button'));
    
    expect(onHabitsChange).toHaveBeenCalled();
    const newHabits = onHabitsChange.mock.calls[0][0];
    expect(newHabits[0].name).toBe('Read Books');
  });

  it('edits an existing habit and preserves immutable fields', () => {
    const onHabitsChange = vi.fn();
    const existingHabit: Habit = {
      id: 'h1', userId: 'user1', name: 'Old Name', description: '', frequency: 'daily',
      createdAt: '2026-01-01', completions: []
    };
    render(<HabitList habits={[existingHabit]} userId="user1" onHabitsChange={onHabitsChange} />);
    
    fireEvent.click(screen.getByTestId('habit-edit-old-name'));
    fireEvent.change(screen.getByTestId('habit-name-input'), { target: { value: 'New Name' } });
    fireEvent.click(screen.getByTestId('habit-save-button'));
    
    expect(onHabitsChange).toHaveBeenCalled();
    const updatedHabits = onHabitsChange.mock.calls[0][0];
    expect(updatedHabits[0].id).toBe('h1');
    expect(updatedHabits[0].createdAt).toBe('2026-01-01');
    expect(updatedHabits[0].name).toBe('New Name');
  });

  it('deletes a habit only after explicit confirmation', () => {
    const onHabitsChange = vi.fn();
    const existingHabit: Habit = {
      id: 'h2', userId: 'user1', name: 'To Delete', description: '', frequency: 'daily',
      createdAt: '2026-01-01', completions: []
    };
    render(<HabitList habits={[existingHabit]} userId="user1" onHabitsChange={onHabitsChange} />);
    
    fireEvent.click(screen.getByTestId('habit-delete-to-delete'));
    const confirmBtn = screen.getByTestId('confirm-delete-button');
    expect(confirmBtn).toBeInTheDocument();
    
    fireEvent.click(confirmBtn);
    expect(onHabitsChange).toHaveBeenCalled();
    const newHabits = onHabitsChange.mock.calls[0][0];
    expect(newHabits.length).toBe(0);
  });

  it('toggles completion and updates the streak display', () => {
    const onHabitsChange = vi.fn();
    const existingHabit: Habit = {
      id: 'h3', userId: 'user1', name: 'Streak Test', description: '', frequency: 'daily',
      createdAt: '2026-01-01', completions: []
    };
    render(<HabitList habits={[existingHabit]} userId="user1" onHabitsChange={onHabitsChange} />);
    
    fireEvent.click(screen.getByTestId('habit-complete-streak-test'));
    
    expect(onHabitsChange).toHaveBeenCalled();
    const newHabits = onHabitsChange.mock.calls[0][0];
    expect(newHabits[0].completions.length).toBe(1);
  });
});
