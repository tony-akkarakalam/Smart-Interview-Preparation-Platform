import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, BrainCircuit, FileText, Flame, LineChart, Timer } from 'lucide-react';
import { GlassCard } from '../components/GlassCard.jsx';
import { RippleButton } from '../components/RippleButton.jsx';

const features = [
  {
    icon: BrainCircuit,
    title: 'Adaptive Mock Interviews',
    text: 'Practice HR, aptitude, and technical questions with timer-based answer sessions.'
  },
  {
    icon: BadgeCheck,
    title: 'AI Feedback',
    text: 'Blend keyword scoring with NVIDIA-powered coaching for clarity and stronger answers.'
  },
  {
    icon: LineChart,
    title: 'Progress Intelligence',
    text: 'Track score trends, weak areas, XP, streaks, and topic-wise performance.'
  }
];

export function Home({ onNavigate }) {
  return (
    <div className="space-y-8">
      <section className="grid min-h-[calc(100vh-8rem)] items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-50 px-3 py-2 text-sm font-semibold text-cyan-700 dark:border-cyanline/25 dark:bg-cyanline/10 dark:text-cyanline"
          >
            <BrainCircuit size={16} />
            Smart Interview Preparation Platform
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="max-w-4xl text-4xl font-black leading-tight text-gray-950 dark:text-gray-100 sm:text-6xl"
          >
            Practice sharper interviews with instant AI coaching.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="mt-5 max-w-2xl text-base leading-7 text-gray-700 dark:text-gray-300 sm:text-lg"
          >
            Run timed mock sessions, upload your resume for tailored questions, and watch your performance improve through score history, weak-area detection, XP, streaks, and badges.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="mt-7 flex flex-wrap gap-3"
          >
            <RippleButton onClick={() => onNavigate('interview')}>
              Start Interview <ArrowRight size={17} />
            </RippleButton>
            <RippleButton variant="secondary" onClick={() => onNavigate('resume')}>
              <FileText size={17} /> Upload Resume
            </RippleButton>
          </motion.div>
        </div>

        <div className="grid gap-4">
          <GlassCard className="p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-300">Live interview session</p>
                <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">React Performance</h2>
              </div>
              <span className="rounded-lg bg-rose-50 px-3 py-1 text-sm font-bold text-rose-600 dark:bg-coral/[0.15] dark:text-coral">02:45</span>
            </div>
            <div className="surface rounded-lg p-4">
              <p className="text-sm uppercase tracking-wide text-cyan-700 dark:text-cyanline">Question</p>
              <p className="mt-2 text-lg font-semibold text-gray-900 dark:text-gray-100">How would you optimize a slow React component?</p>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                ['Score', '8.4'],
                ['XP', '+96'],
                ['Badge', 'Intermediate']
              ].map(([label, value]) => (
                <div key={label} className="surface rounded-lg p-3">
                  <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
                  <p className="mt-1 text-lg font-bold text-gray-900 dark:text-gray-100">{value}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-2">
            <GlassCard className="p-5" delay={0.08}>
              <Timer className="mb-4 text-cyan-700 dark:text-cyanline" />
              <p className="text-3xl font-black text-gray-900 dark:text-gray-100">90s</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Focused answer windows</p>
            </GlassCard>
            <GlassCard className="p-5" delay={0.12}>
              <Flame className="mb-4 text-rose-600 dark:text-coral" />
              <p className="text-3xl font-black text-gray-900 dark:text-gray-100">7 day</p>
              <p className="text-sm text-gray-600 dark:text-gray-300">Streak-ready practice</p>
            </GlassCard>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <GlassCard key={feature.title} className="p-5" delay={index * 0.08}>
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-lg bg-gray-900/5 text-cyan-700 dark:bg-white/10 dark:text-cyanline">
                <Icon size={22} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{feature.text}</p>
            </GlassCard>
          );
        })}
      </section>
    </div>
  );
}
