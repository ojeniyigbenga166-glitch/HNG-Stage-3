'use client';
import React from 'react';

export default function SplashScreen() {
  return (
    <div data-testid="splash-screen" className="flex h-screen w-full items-center justify-center bg-blue-600 text-white">
      <h1 className="text-4xl font-bold">Habit Tracker</h1>
    </div>
  );
}
