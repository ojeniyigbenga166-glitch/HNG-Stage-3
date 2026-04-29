'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { storage } from '../../lib/storage';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const users = storage.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      storage.setSession({ userId: user.id, email: user.email });
      router.push('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-sm p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Login</h2>
      {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
      <div className="flex flex-col">
        <label htmlFor="email" className="mb-1 text-sm font-medium text-gray-700">Email</label>
        <input
          id="email"
          type="email"
          data-testid="auth-login-email"
          className="border border-gray-300 rounded p-2 text-gray-900"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
      </div>
      <div className="flex flex-col">
        <label htmlFor="password" className="mb-1 text-sm font-medium text-gray-700">Password</label>
        <input
          id="password"
          type="password"
          data-testid="auth-login-password"
          className="border border-gray-300 rounded p-2 text-gray-900"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
      </div>
      <button
        type="submit"
        data-testid="auth-login-submit"
        className="mt-4 bg-blue-600 text-white font-medium py-2 px-4 rounded hover:bg-blue-700 transition"
      >
        Log In
      </button>
      <div className="mt-4 text-center text-sm text-gray-600">
        Don't have an account?{' '}
        <a href="/signup" className="text-blue-600 hover:underline">
          Sign up
        </a>
      </div>
    </form>
  );
}
