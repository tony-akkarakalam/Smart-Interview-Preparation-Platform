import { AnimatePresence, motion } from 'framer-motion';
import { BrainCircuit, ChevronLeft, ChevronRight, Clock, Send, Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { api } from '../api/client.js';
import { GlassCard } from '../components/GlassCard.jsx';
import { RippleButton } from '../components/RippleButton.jsx';
import { SkeletonBlock } from '../components/SkeletonBlock.jsx';
import { TypingText } from '../components/TypingText.jsx';

const LIMIT_SECONDS = 90;

export function Interview({ userId, addAttempt, resumeQuestions = [] }) {
  const [category, setCategory] = useState('All');
  const [questionSet, setQuestionSet] = useState([]);
  const [categories, setCategories] = useState(['All', 'HR', 'Aptitude', 'Technical']);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [remaining, setRemaining] = useState(LIMIT_SECONDS);
  const [loading, setLoading] = useState(true);
  const [evaluating, setEvaluating] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    api.getQuestions(category)
      .then((data) => {
        if (ignore) return;
        const mergedQuestions = category === 'Resume' ? resumeQuestions : data.questions;
        setQuestionSet(mergedQuestions);
        setCategories(resumeQuestions.length ? [...data.categories, 'Resume'] : data.categories);
        setIndex(0);
        setResult(null);
        setAnswer('');
        setRemaining(LIMIT_SECONDS);
      })
      .catch((err) => setError(err.message))
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [category, resumeQuestions]);

  useEffect(() => {
    if (result || evaluating || loading) return;
    const timer = setInterval(() => {
      setRemaining((value) => Math.max(0, value - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [result, evaluating, loading]);

  const currentQuestion = questionSet[index];
  const progress = useMemo(() => ((LIMIT_SECONDS - remaining) / LIMIT_SECONDS) * 100, [remaining]);
  const timeLabel = `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;

  function moveQuestion(direction) {
    setIndex((current) => {
      const next = Math.min(questionSet.length - 1, Math.max(0, current + direction));
      return next;
    });
    setAnswer('');
    setResult(null);
    setRemaining(LIMIT_SECONDS);
  }

  async function submitAnswer() {
    if (!currentQuestion || !answer.trim()) return;
    setEvaluating(true);
    setError('');

    try {
      const payload = {
        userId,
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        category: currentQuestion.category,
        keywords: currentQuestion.keywords,
        answer,
        timeSpent: LIMIT_SECONDS - remaining
      };
      const data = await api.evaluate(payload);
      setResult(data);
      addAttempt(data.attempt || payload);
    } catch (err) {
      setError(err.message);
    } finally {
      setEvaluating(false);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.72fr_0.28fr]">
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyanline">Mock Interview</p>
            <h1 className="text-3xl font-black text-gray-950 dark:text-gray-100">Practice session</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                disabled={item === 'Resume' && !resumeQuestions.length}
                className={`rounded-lg px-3 py-2 text-sm font-semibold transition disabled:opacity-40 ${
                  category === item
                    ? 'bg-gray-900 text-gray-100 dark:bg-white dark:text-gray-950'
                    : 'surface text-gray-600 hover:bg-gray-900/5 hover:text-gray-950 dark:text-gray-300 dark:hover:bg-white/10 dark:hover:text-gray-100'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <GlassCard className="p-5 sm:p-6">
          {loading ? (
            <div className="space-y-4">
              <SkeletonBlock className="h-8 w-2/3" />
              <SkeletonBlock className="h-40 w-full" />
              <SkeletonBlock className="h-12 w-36" />
            </div>
          ) : currentQuestion ? (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-lg border border-cyan-500/30 bg-cyan-50 px-3 py-1.5 text-sm font-bold text-cyan-700 dark:border-cyanline/20 dark:bg-cyanline/10 dark:text-cyanline">
                  {currentQuestion.category} - {currentQuestion.difficulty}
                </span>
                <div className="surface flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-bold text-gray-700 dark:text-gray-200">
                  <Clock size={16} className="text-rose-600 dark:text-coral" />
                  {timeLabel}
                </div>
              </div>

              <div className="mb-5 h-2 overflow-hidden rounded-full bg-gray-900/10 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyanline to-coral transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="text-sm uppercase text-gray-500 dark:text-gray-400">Question {index + 1} of {questionSet.length}</p>
                  <h2 className="mt-2 text-2xl font-bold leading-snug text-gray-900 dark:text-gray-100">{currentQuestion.question}</h2>
                  <textarea
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    placeholder="Type your answer here..."
                    className="field mt-5 min-h-56 w-full resize-y rounded-lg p-4 text-base leading-7 outline-none transition focus:border-cyanline/60 focus:ring-4 focus:ring-cyanline/10"
                  />
                </motion.div>
              </AnimatePresence>

              {error && <p className="mt-3 rounded-lg bg-rose-50 p-3 text-sm text-rose-600 dark:bg-coral/[0.15] dark:text-coral">{error}</p>}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  <RippleButton variant="secondary" onClick={() => moveQuestion(-1)} disabled={index === 0}>
                    <ChevronLeft size={17} /> Previous
                  </RippleButton>
                  <RippleButton variant="secondary" onClick={() => moveQuestion(1)} disabled={index === questionSet.length - 1}>
                    Next <ChevronRight size={17} />
                  </RippleButton>
                </div>
                <RippleButton onClick={submitAnswer} disabled={!answer.trim() || evaluating}>
                  {evaluating ? <Sparkles size={17} className="animate-pulse" /> : <Send size={17} />}
                  {evaluating ? 'Evaluating' : 'Submit Answer'}
                </RippleButton>
              </div>
            </>
          ) : (
            <div className="py-14 text-center">
              <BrainCircuit className="mx-auto mb-4 text-cyan-700 dark:text-cyanline" size={38} />
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">No questions yet</h2>
              <p className="mt-2 text-gray-600 dark:text-gray-300">Upload a resume to unlock resume-based questions.</p>
            </div>
          )}
        </GlassCard>
      </section>

      <aside className="space-y-5">
        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-cyan-700 dark:text-cyanline">Answer Coach</p>
          <h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-gray-100">Feedback reveal</h2>
          {evaluating && (
            <div className="mt-5 space-y-3">
              <SkeletonBlock className="h-5 w-full" />
              <SkeletonBlock className="h-5 w-5/6" />
              <SkeletonBlock className="h-24 w-full" />
            </div>
          )}
          {!evaluating && !result && (
            <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">Submit an answer to receive a score, coaching feedback, weak-area detection, XP, and an improved sample answer.</p>
          )}
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-5 space-y-4"
            >
              <div className="rounded-lg border border-cyan-500/30 bg-cyan-50 p-4 dark:border-cyanline/20 dark:bg-cyanline/10">
                <p className="text-sm text-cyan-700 dark:text-cyanline">Score</p>
                <p className="text-4xl font-black text-gray-900 dark:text-gray-100">{result.score}<span className="text-base text-gray-500 dark:text-gray-400">/10</span></p>
              </div>
              <TypingText text={result.feedback} className="text-sm leading-6 text-gray-700 dark:text-gray-300" />
              <div className="surface rounded-lg p-4">
                <p className="mb-2 text-sm font-bold text-gray-900 dark:text-gray-100">Improved answer</p>
                <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">{result.improvedAnswer}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(result.weakAreas || []).map((area) => (
                  <span key={area} className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 dark:bg-coral/[0.15] dark:text-coral">{area}</span>
                ))}
              </div>
            </motion.div>
          )}
        </GlassCard>
      </aside>
    </div>
  );
}
