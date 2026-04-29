'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '../../components/shared/ProtectedRoute';
import HabitList from '../../components/habits/HabitList';
import { Habit } from '../../types/habit';
import { storage } from '../../lib/storage';

export default function DashboardPage() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const session = storage.getSession();
    if (session) {
      setUserId(session.userId);
      const allHabits = storage.getHabits();
      setHabits(allHabits.filter(h => h.userId === session.userId));
    }
  }, []);

  const handleLogout = () => {
    storage.setSession(null);
    router.push('/login');
  };

  const handleHabitsChange = (newHabits: Habit[]) => {
    setHabits(newHabits.filter(h => h.userId === userId));
  };

  if (!userId) return null;

  return (
    <ProtectedRoute>
      <div data-testid="dashboard-page" className="min-h-screen bg-gray-100 p-4">
        <header className="max-w-2xl mx-auto flex justify-between items-center mb-8 bg-white p-4 rounded shadow border border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Habit Tracker</h1>
          <button
            data-testid="auth-logout-button"
            onClick={handleLogout}
            className="text-gray-600 hover:text-gray-900 font-medium px-3 py-1 bg-gray-100 rounded hover:bg-gray-200"
          >
            Logout
          </button>
        </header>
        <HabitList habits={habits} userId={userId} onHabitsChange={handleHabitsChange} />
      </div>
    </ProtectedRoute>
  );
}
