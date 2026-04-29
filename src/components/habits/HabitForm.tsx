'use client';
import React, { useState } from 'react';
import { Habit } from '../../types/habit';
import { validateHabitName } from '../../lib/validators';
import { generateId } from '../../lib/auth';

type HabitFormProps = {
  habit?: Habit;
  userId: string;
  onSave: (habit: Habit) => void;
  onCancel: () => void;
};

export default function HabitForm({ habit, userId, onSave, onCancel }: HabitFormProps) {
  const [name, setName] = useState(habit?.name || '');
  const [description, setDescription] = useState(habit?.description || '');
  const [frequency, setFrequency] = useState<'daily'>('daily');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateHabitName(name);
    if (!validation.valid) {
      setError(validation.error!);
      return;
    }

    const newHabit: Habit = habit ? {
      ...habit,
      name: validation.value,
      description,
    } : {
      id: generateId(),
      userId,
      name: validation.value,
      description,
      frequency: 'daily',
      createdAt: new Date().toISOString(),
      completions: []
    };

    onSave(newHabit);
  };

  return (
    <form data-testid="habit-form" onSubmit={handleSubmit} className="flex flex-col gap-4 p-4 bg-white rounded shadow border border-gray-200 text-gray-900">
      {error && <div className="text-red-500 text-sm font-medium">{error}</div>}
      <div className="flex flex-col">
        <label htmlFor="habit-name" className="mb-1 text-sm font-medium text-gray-700">Habit Name</label>
        <input
          id="habit-name"
          data-testid="habit-name-input"
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          className="border border-gray-300 rounded p-2 bg-white"
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="habit-description" className="mb-1 text-sm font-medium text-gray-700">Description</label>
        <textarea
          id="habit-description"
          data-testid="habit-description-input"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="border border-gray-300 rounded p-2 bg-white"
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="habit-frequency" className="mb-1 text-sm font-medium text-gray-700">Frequency</label>
        <select
          id="habit-frequency"
          data-testid="habit-frequency-select"
          value={frequency}
          onChange={() => setFrequency('daily')}
          className="border border-gray-300 rounded p-2 bg-white"
        >
          <option value="daily">Daily</option>
        </select>
      </div>
      <div className="flex gap-2 mt-2">
        <button type="submit" data-testid="habit-save-button" className="bg-blue-600 text-white px-4 py-2 rounded font-medium hover:bg-blue-700">Save</button>
        <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-800 px-4 py-2 rounded font-medium hover:bg-gray-300">Cancel</button>
      </div>
    </form>
  );
}
