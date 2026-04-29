'use client';
import React, { useState } from 'react';
import { Habit } from '../../types/habit';
import { getHabitSlug } from '../../lib/slug';
import { calculateCurrentStreak } from '../../lib/streaks';
import { toggleHabitCompletion } from '../../lib/habits';

type HabitCardProps = {
  habit: Habit;
  onUpdate: (habit: Habit) => void;
  onDelete: (id: string) => void;
  onEdit: () => void;
};

export default function HabitCard({ habit, onUpdate, onDelete, onEdit }: HabitCardProps) {
  const slug = getHabitSlug(habit.name);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const today = new Date().toISOString().split('T')[0];
  const isCompletedToday = habit.completions.includes(today);
  const streak = calculateCurrentStreak(habit.completions);

  const handleToggle = () => {
    const updatedHabit = toggleHabitCompletion(habit, today);
    onUpdate(updatedHabit);
  };

  return (
    <div data-testid={`habit-card-${slug}`} className={`p-4 rounded shadow border ${isCompletedToday ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-gray-900">{habit.name}</h3>
          {habit.description && <p className="text-gray-600 text-sm mt-1">{habit.description}</p>}
          <div className="mt-2 text-sm font-medium text-gray-700" data-testid={`habit-streak-${slug}`}>
            Streak: {streak}
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <button
            data-testid={`habit-complete-${slug}`}
            onClick={handleToggle}
            className={`px-3 py-1 rounded text-sm font-medium ${isCompletedToday ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'}`}
          >
            {isCompletedToday ? 'Completed' : 'Complete'}
          </button>
          <button
            data-testid={`habit-edit-${slug}`}
            onClick={onEdit}
            className="px-3 py-1 rounded text-sm font-medium bg-blue-100 text-blue-800 hover:bg-blue-200"
          >
            Edit
          </button>
          {!confirmDelete ? (
            <button
              data-testid={`habit-delete-${slug}`}
              onClick={() => setConfirmDelete(true)}
              className="px-3 py-1 rounded text-sm font-medium bg-red-100 text-red-800 hover:bg-red-200"
            >
              Delete
            </button>
          ) : (
            <button
              data-testid="confirm-delete-button"
              onClick={() => onDelete(habit.id)}
              className="px-3 py-1 rounded text-sm font-medium bg-red-600 text-white hover:bg-red-700"
            >
              Confirm
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
