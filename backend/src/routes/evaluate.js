import { Router } from 'express';
import { dbState } from '../config/db.js';
import { findQuestion } from '../data/questions.js';
import { Attempt } from '../models/Attempt.js';
import { evaluateAnswer } from '../services/evaluator.js';
import { saveAttemptInMemory } from '../services/memoryStore.js';

const router = Router();

router.post('/', async (req, res, next) => {
  try {
    const {
      userId = 'anonymous',
      questionId,
      question: customQuestion,
      category = 'Technical',
      answer,
      timeSpent = 0,
      keywords = []
    } = req.body;

    if (!answer?.trim()) {
      return res.status(400).json({ message: 'Answer is required.' });
    }

    const bankQuestion = questionId ? findQuestion(questionId) : null;
    const question = bankQuestion || {
      id: questionId || 'custom',
      question: customQuestion,
      category,
      keywords: keywords.length ? keywords : ['project', 'impact', 'result', 'challenge'],
      sampleAnswer: 'A strong answer should be specific, structured, and supported by measurable impact.'
    };

    if (!question.question) {
      return res.status(400).json({ message: 'Question is required.' });
    }

    const result = await evaluateAnswer({ question, answer });
    const attemptPayload = {
      userId,
      questionId: question.id,
      question: question.question,
      category: question.category,
      answer,
      timeSpent,
      ...result
    };

    const savedAttempt = dbState.connected
      ? await Attempt.create(attemptPayload)
      : saveAttemptInMemory(attemptPayload);

    res.json({
      attempt: savedAttempt,
      ...result
    });
  } catch (error) {
    next(error);
  }
});

export default router;

