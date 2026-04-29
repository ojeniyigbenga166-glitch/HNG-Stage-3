'use client';
import React, { useState } from 'react';
import { Habit } from '../../types/habit';
import HabitCard from './HabitCard';
import HabitForm from './HabitForm';
import { storage } from '../../lib/storage';

type HabitListProps = {
  habits: Habit[];
  userId: string;
  onHabitsChange: (habits: Habit[]) => void;
};

export default function HabitList({ habits, userId, onHabitsChange }: HabitListProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | undefined>(undefined);

  const handleSave = (habit: Habit) => {
    let newHabits;
    if (editingHabit) {
      newHabits = habits.map(h => h.id === habit.id ? habit : h);
    } else {
      newHabits = [...habits, habit];
    }
    storage.setHabits(newHabits);
    onHabitsChange(newHabits);
    setShowForm(false);
    setEditingHabit(undefined);
  };

  const handleUpdate = (habit: Habit) => {
    const newHabits = habits.map(h => h.id === habit.id ? habit : h);
    storage.setHabits(newHabits);
    onHabitsChange(newHabits);
  };

  const handleDelete = (id: string) => {
    const newHabits = habits.filter(h => h.id !== id);
    storage.setHabits(newHabits);
    onHabitsChange(newHabits);
  };

  const openEdit = (habit: Habit) => {
    setEditingHabit(habit);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingHabit(undefined);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Your Habits</h2>
        {!showForm && (
          <button
            data-testid="create-habit-button"
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700"
          >
            Create Habit
          </button>
        )}
      </div>

      {showForm && (
        <div className="mb-4">
          <HabitForm habit={editingHabit} userId={userId} onSave={handleSave} onCancel={closeForm} />
        </div>
      )}

      {!showForm && habits.length === 0 ? (
        <div data-testid="empty-state" className="p-8 text-center bg-gray-50 rounded border border-gray-200 text-gray-500">
          No habits found. Create one to get started!
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {habits.map(habit => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
              onEdit={() => openEdit(habit)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
