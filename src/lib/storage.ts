import { User, Session } from '../types/auth';
import { Habit } from '../types/habit';
import { USERS_KEY, SESSION_KEY, HABITS_KEY } from './constants';

export const storage = {
  getUsers: (): User[] => {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(USERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  setUsers: (users: User[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
  },
  getSession: (): Session | null => {
    if (typeof window === 'undefined') return null;
    try {
      const data = localStorage.getItem(SESSION_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },
  setSession: (session: Session | null) => {
    if (typeof window !== 'undefined') {
      if (session) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    }
  },
  getHabits: (): Habit[] => {
    if (typeof window === 'undefined') return [];
    try {
      const data = localStorage.getItem(HABITS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },
  setHabits: (habits: Habit[]) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    }
  }
};
