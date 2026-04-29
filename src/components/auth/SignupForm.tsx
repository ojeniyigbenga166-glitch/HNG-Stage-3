'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { storage } from '../../lib/storage';
import { generateId } from '../../lib/auth';

export default function SignupForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const users = storage.getUsers();
    if (users.find(u => u.email === email)) {
      setError('User already exists');
      return;
    }

    const newUser = {
      id: generateId(),
      email,
      password,
      createdAt: new Date().toISOString()
    };

    storage.setUsers([...users, newUser]);
    storage.setSession({ userId: newUser.id, email: newUser.email });
    router.push('/dashboard');
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Sign Up</h2>
      {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
      <div className="flex flex-col">
        <label htmlFor="signup-email" className="mb-1 text-sm font-medium text-gray-700">Email</label>
        <input
          id="signup-email"
          type="email"
          data-testid="auth-signup-email"
          className="border border-gray-300 rounded p-2 text-gray-900"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="signup-password" className="mb-1 text-sm font-medium text-gray-700">Password</label>
        <input
          id="signup-password"
          type="password"
          data-testid="auth-signup-password"
          className="border border-gray-300 rounded p-2 text-gray-900"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
      </div>
      <button
        type="submit"
        data-testid="auth-signup-submit"
        className="mt-4 bg-green-600 text-white font-medium py-2 px-4 rounded hover:bg-green-700 transition"
      >
        Sign Up
      </button>
      <div className="mt-4 text-center text-sm text-gray-600">
        Already have an account?{' '}
        <a href="/login" className="text-blue-600 hover:underline">
          Log in
        </a>
      </div>
    </form>
  );
}
