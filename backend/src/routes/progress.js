import { Router } from 'express';
import { dbState } from '../config/db.js';
import { Attempt } from '../models/Attempt.js';
import { getAttemptsFromMemory } from '../services/memoryStore.js';

const router = Router();

function calculateStreak(attempts) {
  const dates = [...new Set(attempts.map((attempt) => new Date(attempt.createdAt).toISOString().slice(0, 10)))].sort().reverse();
  if (!dates.length) return 0;

  let streak = 0;
  const cursor = new Date();

  for (const date of dates) {
    const expected = cursor.toISOString().slice(0, 10);
    if (date === expected) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else if (streak === 0) {
      cursor.setDate(cursor.getDate() - 1);
      if (date === cursor.toISOString().slice(0, 10)) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
    } else {
      break;
    }
  }

  return streak;
}

function summarizeProgress(attempts) {
  const totalXp = attempts.reduce((sum, attempt) => sum + (attempt.xp || 0), 0);
  const averageScore = attempts.length
    ? Number((attempts.reduce((sum, attempt) => sum + attempt.score, 0) / attempts.length).toFixed(1))
    : 0;

  const topicMap = attempts.reduce((map, attempt) => {
    const key = attempt.category || 'General';
    map[key] ||= { topic: key, attempts: 0, total: 0 };
    map[key].attempts += 1;
    map[key].total += attempt.score;
    return map;
  }, {});

  const topicPerformance = Object.values(topicMap).map((topic) => ({
    topic: topic.topic,
    score: Number((topic.total / topic.attempts).toFixed(1)),
    attempts: topic.attempts
  }));

  const weakAreas = attempts
    .flatMap((attempt) => attempt.weakAreas || [])
    .reduce((map, area) => {
      map[area] = (map[area] || 0) + 1;
      return map;
    }, {});

  const badge = totalXp >= 1200 ? 'Expert' : totalXp >= 500 ? 'Intermediate' : 'Beginner';

  return {
    attempts,
    totalAttempts: attempts.length,
    averageScore,
    totalXp,
    streak: calculateStreak(attempts),
    badge,
    scoreHistory: attempts.map((attempt, index) => ({
      name: `Try ${index + 1}`,
      score: attempt.score,
      date: new Date(attempt.createdAt).toLocaleDateString()
    })),
    topicPerformance,
    weakAreas: Object.entries(weakAreas)
      .map(([area, count]) => ({ area, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  };
}

router.get('/', async (req, res, next) => {
  try {
    const userId = req.query.userId || 'anonymous';
    const attempts = dbState.connected
      ? await Attempt.find({ userId }).sort({ createdAt: 1 }).lean()
      : getAttemptsFromMemory(userId);

    res.json(summarizeProgress(attempts));
  } catch (error) {
    next(error);
  }
});

export default router;

