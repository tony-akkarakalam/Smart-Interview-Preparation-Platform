import { Router } from 'express';
import { getQuestions } from '../data/questions.js';

const router = Router();

router.get('/', (req, res) => {
  const { category } = req.query;
  res.json({
    questions: getQuestions(category),
    categories: ['All', 'HR', 'Aptitude', 'Technical']
  });
});

export default router;

