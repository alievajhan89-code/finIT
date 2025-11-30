import { Moon, Sun } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export function ThemeToggle() {
  const { theme, setTheme } = useApp();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
        isDark ? 'bg-gray-700' : 'bg-indigo-600'
      }`}
      aria-label="Toggle theme"
    >
      <span
        className={`inline-flex h-6 w-6 items-center justify-center transform rounded-full shadow-lg transition-transform ${
          isDark ? 'translate-x-7 bg-gray-900' : 'translate-x-1 bg-white'
        }`}
      >
        {isDark ? (
          <Moon className="h-3.5 w-3.5 text-yellow-400" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-yellow-500" />
        )}
      </span>
    </button>
  );
}