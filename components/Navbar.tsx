'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react'; // icon package (install: npm i lucide-react)

export default function Navbar() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // On mount, read the theme from <html>
  useEffect(() => {
    if (document.documentElement.classList.contains('dark')) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setTheme('light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setTheme('dark');
    }
  };

  return (
    <nav className="flex items-center justify-between py-4 border-b border-gray-200 dark:border-gray-700">
      <div className="flex space-x-6">
        <Link href="/" className="font-semibold hover:text-blue-600 dark:hover:text-blue-400">
          Home
        </Link>
        <Link href="/about" className="font-semibold hover:text-blue-600 dark:hover:text-blue-400">
          About
        </Link>
        <Link href="/projects" className="font-semibold hover:text-blue-600 dark:hover:text-blue-400">
          Projects
        </Link>
        <Link href="/contact" className="font-semibold hover:text-blue-600 dark:hover:text-blue-400">
          Contact
        </Link>
      </div>

      {/* Theme toggle button */}
      <button
        onClick={toggleTheme}
        aria-label="Toggle Dark Mode"
        className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800 robotic-hover"
      >
        {theme === 'dark' ? (
          <Sun className="w-5 h-5 text-yellow-400" />
        ) : (
          <Moon className="w-5 h-5 text-slate-800" />
        )}
      </button>
    </nav>
  );
}
