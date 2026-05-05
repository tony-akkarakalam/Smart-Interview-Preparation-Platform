import { Award, Flame, Gauge, Target, Trophy } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { api } from '../api/client.js';
import { CircularProgress } from '../components/CircularProgress.jsx';
import { GlassCard } from '../components/GlassCard.jsx';
import { SkeletonBlock } from '../components/SkeletonBlock.jsx';
import { StatTile } from '../components/StatTile.jsx';

function summarizeLocal(history) {
  const attempts = history || [];
  const totalXp = attempts.reduce((sum, attempt) => sum + (attempt.xp || 0), 0);
  const averageScore = attempts.length
    ? Number((attempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / attempts.length).toFixed(1))
    : 0;
  const topicGroups = attempts.reduce((map, attempt) => {
    const key = attempt.category || 'General';
    map[key] ||= { topic: key, total: 0, attempts: 0 };
    map[key].total += attempt.score || 0;
    map[key].attempts += 1;
    return map;
  }, {});
  const weakAreaGroups = attempts
    .flatMap((attempt) => attempt.weakAreas || [])
    .reduce((map, area) => {
      map[area] = (map[area] || 0) + 1;
      return map;
    }, {});

  return {
    attempts,
    totalAttempts: attempts.length,
    totalXp,
    averageScore,
    streak: attempts.length ? 1 : 0,
    badge: totalXp >= 1200 ? 'Expert' : totalXp >= 500 ? 'Intermediate' : 'Beginner',
    scoreHistory: attempts.map((attempt, index) => ({
      name: `Try ${index + 1}`,
      score: attempt.score || 0
    })),
    topicPerformance: Object.values(topicGroups).map((topic) => ({
      topic: topic.topic,
      score: Number((topic.total / topic.attempts).toFixed(1))
    })),
    weakAreas: Object.entries(weakAreaGroups)
      .map(([area, count]) => ({ area, count }))
      .sort((a, b) => b.count - a.count)
  };
}

export function Dashboard({ userId, localHistory }) {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    api.getProgress(userId)
      .then((data) => !ignore && setProgress(data))
      .catch(() => !ignore && setProgress(summarizeLocal(localHistory)))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [userId, localHistory]);

  const data = useMemo(() => progress || summarizeLocal(localHistory), [progress, localHistory]);
  const nextBadgeXp = data.totalXp >= 1200 ? 1200 : data.totalXp >= 500 ? 1200 : 500;
  const previousBadgeXp = data.totalXp >= 1200 ? 0 : data.totalXp >= 500 ? 500 : 0;
  const xpProgress = data.totalXp >= 1200
    ? 100
    : Math.min(100, ((data.totalXp - previousBadgeXp) / (nextBadgeXp - previousBadgeXp)) * 100);
  const chartTooltipStyle = {
    background: 'var(--tooltip-bg)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    color: 'var(--tooltip-text)'
  };
  const chartTextStyle = { color: 'var(--tooltip-text)' };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-cyan-700 dark:text-cyanline">Smart Dashboard</p>
          <h1 className="text-3xl font-black text-gray-950 dark:text-gray-100">Performance intelligence</h1>
        </div>
        <div className="surface rounded-lg px-4 py-2 text-sm font-bold text-gray-700 dark:text-gray-300">
          Badge: <span className="text-rose-600 dark:text-coral">{data.badge}</span>
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-4">
          {[1, 2, 3, 4].map((item) => <SkeletonBlock key={item} className="h-32" />)}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-4">
          <StatTile icon={Gauge} label="Average score" value={`${data.averageScore}/10`} />
          <StatTile icon={Trophy} label="Total XP" value={data.totalXp} tone="violet" />
          <StatTile icon={Flame} label="Daily streak" value={`${data.streak}d`} tone="coral" />
          <StatTile icon={Target} label="Attempts" value={data.totalAttempts} />
        </div>
      )}

      <div className="grid gap-5 lg:grid-cols-[0.64fr_0.36fr]">
        <GlassCard className="p-5">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Score history</h2>
          <div className="mt-5 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.scoreHistory}>
                <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--chart-axis)" />
                <YAxis domain={[0, 10]} stroke="var(--chart-axis)" />
                <Tooltip
                  contentStyle={chartTooltipStyle}
                  labelStyle={chartTextStyle}
                  itemStyle={chartTextStyle}
                />
                <Line type="monotone" dataKey="score" stroke="#62e6ff" strokeWidth={3} dot={{ fill: '#ff8b7b', r: 5 }} animationDuration={900} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Gamification</h2>
          <div className="mt-5">
            <CircularProgress value={xpProgress} label={`${data.totalXp} XP`} caption="Progress toward next badge" />
          </div>
          <div className="mt-5 space-y-3">
            {['Beginner', 'Intermediate', 'Expert'].map((badge) => {
              const active = data.badge === badge;
              return (
                <div key={badge} className={`flex items-center gap-3 rounded-lg border p-3 ${
                  active ? 'border-rose-500/40 bg-rose-50 dark:border-coral/40 dark:bg-coral/[0.12]' : 'surface'
                }`}>
                  <Award size={18} className={active ? 'text-rose-600 dark:text-coral' : 'text-gray-500 dark:text-gray-400'} />
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{badge}</span>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <GlassCard className="p-5">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Topic performance</h2>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.topicPerformance}>
                <CartesianGrid stroke="var(--chart-grid)" vertical={false} />
                <XAxis dataKey="topic" stroke="var(--chart-axis)" />
                <YAxis domain={[0, 10]} stroke="var(--chart-axis)" />
                <Tooltip contentStyle={chartTooltipStyle} labelStyle={chartTextStyle} itemStyle={chartTextStyle} />
                <Bar dataKey="score" fill="#b489ff" radius={[8, 8, 0, 0]} animationDuration={850} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Weak areas</h2>
          <div className="mt-5 space-y-3">
            {data.weakAreas.length ? data.weakAreas.map((area) => (
              <div key={area.area} className="surface flex items-center justify-between rounded-lg p-4">
                <span className="font-semibold text-gray-900 dark:text-gray-100">{area.area}</span>
                <span className="rounded-lg bg-rose-50 px-3 py-1 text-sm font-bold text-rose-600 dark:bg-coral/[0.15] dark:text-coral">{area.count}x</span>
              </div>
            )) : (
              <p className="surface rounded-lg p-5 text-sm text-gray-600 dark:text-gray-300">
                Complete a few attempts and the platform will surface recurring weak areas here.
              </p>
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
