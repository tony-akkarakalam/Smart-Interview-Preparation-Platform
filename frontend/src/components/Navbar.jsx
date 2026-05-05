import { BarChart3, BrainCircuit, FileText, Home, Sparkles } from 'lucide-react';
import { RippleButton } from './RippleButton.jsx';
import { ThemeToggle } from './ThemeToggle.jsx';

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'interview', label: 'Interview', icon: BrainCircuit },
  { id: 'resume', label: 'Resume', icon: FileText },
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 }
];

export function Navbar({ activePage, onNavigate, theme, setTheme }) {
  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/[0.88] backdrop-blur-xl dark:border-white/10 dark:bg-gray-900/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
        <button
          onClick={() => onNavigate('home')}
          className="flex min-w-0 items-center gap-3 rounded-lg text-left"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-cyanline via-violetline to-coral text-gray-950 dark:text-gray-950 shadow-glow">
            <Sparkles size={20} />
          </span>
          <span className="hidden min-w-0 sm:block">
            <span className="block truncate text-sm font-bold text-gray-900 dark:text-gray-100">Smart Interview</span>
            <span className="block truncate text-xs text-gray-600 dark:text-gray-300">AI preparation studio</span>
          </span>
        </button>

        <nav className="surface flex items-center gap-1 overflow-x-auto rounded-lg p-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                title={item.label}
                className={`flex h-9 items-center gap-2 rounded-md px-3 text-xs font-semibold transition ${
                  active
                    ? 'bg-gray-900 text-gray-100 shadow-glow dark:bg-white dark:text-gray-950'
                    : 'text-gray-600 hover:bg-gray-900/5 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-gray-100'
                }`}
              >
                <Icon size={16} />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <RippleButton className="hidden sm:inline-flex" onClick={() => onNavigate('interview')}>
            Start
          </RippleButton>
        </div>
      </div>
    </header>
  );
}
