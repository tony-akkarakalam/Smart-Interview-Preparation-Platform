export function StatTile({ icon: Icon, label, value, tone = 'cyan' }) {
  const tones = {
    cyan: 'from-cyanline/[0.18] to-white text-cyan-700 dark:from-cyanline/20 dark:to-cyanline/5 dark:text-cyanline',
    coral: 'from-coral/[0.18] to-white text-rose-600 dark:from-coral/20 dark:to-coral/5 dark:text-coral',
    violet: 'from-violetline/[0.18] to-white text-violet-700 dark:from-violetline/20 dark:to-violetline/5 dark:text-violetline'
  };

  return (
    <div className={`rounded-lg border border-gray-200 bg-gradient-to-br ${tones[tone]} p-4 dark:border-white/10`}>
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gray-900/5 dark:bg-white/10">
        <Icon size={20} />
      </div>
      <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</div>
      <div className="text-sm text-gray-600 dark:text-gray-300">{label}</div>
    </div>
  );
}
