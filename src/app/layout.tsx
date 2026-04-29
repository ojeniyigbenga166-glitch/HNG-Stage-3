import type { Metadata } from 'next';
import './globals.css';
import PwaRegister from '../components/shared/PwaRegister';

export const metadata: Metadata = {
  title: 'Habit Tracker',
  description: 'A Habit Tracker PWA',
  manifest: '/manifest.json',
};

export const viewport = {
  themeColor: '#2563eb',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased text-gray-900 bg-gray-50">
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
