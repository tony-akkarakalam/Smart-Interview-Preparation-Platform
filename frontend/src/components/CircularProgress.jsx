export function CircularProgress({ value = 0, label, caption }) {
  const normalized = Math.max(0, Math.min(100, value));
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (normalized / 100) * circumference;

  return (
    <div className="flex items-center gap-4">
      <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="none" stroke="var(--progress-track)" strokeWidth="10" />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="url(#progressGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-700"
        />
        <defs>
          <linearGradient id="progressGradient" x1="0" x2="1">
            <stop stopColor="#62e6ff" />
            <stop offset="1" stopColor="#ff8b7b" />
          </linearGradient>
        </defs>
      </svg>
      <div>
        <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{label}</div>
        <div className="text-sm text-gray-600 dark:text-gray-300">{caption}</div>
      </div>
    </div>
  );
}
