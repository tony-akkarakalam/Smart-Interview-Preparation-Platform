import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar.jsx';
import { SkeletonBlock } from './components/SkeletonBlock.jsx';
import { useSessionHistory } from './hooks/useSessionHistory.js';
import { useTheme } from './hooks/useTheme.js';

const Home = lazy(() => import('./pages/Home.jsx').then((module) => ({ default: module.Home })));
const Interview = lazy(() => import('./pages/Interview.jsx').then((module) => ({ default: module.Interview })));
const ResumeUpload = lazy(() => import('./pages/ResumeUpload.jsx').then((module) => ({ default: module.ResumeUpload })));
const Dashboard = lazy(() => import('./pages/Dashboard.jsx').then((module) => ({ default: module.Dashboard })));

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 }
};

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [resumeQuestions, setResumeQuestions] = useState([]);
  const { theme, setTheme } = useTheme();
  const { userId, history, addAttempt } = useSessionHistory();

  const pages = useMemo(() => ({
    home: <Home onNavigate={setActivePage} />,
    interview: (
      <Interview
        userId={userId}
        addAttempt={addAttempt}
        resumeQuestions={resumeQuestions}
      />
    ),
    resume: (
      <ResumeUpload
        onQuestionsGenerated={(questions) => {
          setResumeQuestions(questions);
          setActivePage('interview');
        }}
      />
    ),
    dashboard: <Dashboard userId={userId} localHistory={history} />
  }), [resumeQuestions, userId, history, addAttempt]);

  return (
    <div className="app-bg min-h-screen text-gray-900 dark:text-gray-100">
      <Navbar activePage={activePage} onNavigate={setActivePage} theme={theme} setTheme={setTheme} />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.26 }}
          >
            <Suspense fallback={<SkeletonBlock className="h-[70vh] w-full" />}>
              {pages[activePage]}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
