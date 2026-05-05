import { Monitor, Moon, Sun } from 'lucide-react';

const options = [
  { id: 'dark', icon: Moon, label: 'Dark' },
  { id: 'light', icon: Sun, label: 'Light' },
  { id: 'auto', icon: Monitor, label: 'Auto' }
];

export function ThemeToggle({ theme, setTheme }) {
  return (
    <div className="surface flex rounded-lg p-1">
      {options.map((option) => {
        const Icon = option.icon;
        const active = theme === option.id;
        return (
          <button
            key={option.id}
            title={option.label}
            onClick={() => setTheme(option.id)}
            className={`grid h-8 w-8 place-items-center rounded-md transition ${
              active
                ? 'bg-gray-900 text-gray-100 dark:bg-white dark:text-gray-950'
                : 'text-gray-600 hover:bg-gray-900/5 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-gray-100'
            }`}
          >
            <Icon size={15} />
          </button>
        );
      })}
    </div>
  );
}
