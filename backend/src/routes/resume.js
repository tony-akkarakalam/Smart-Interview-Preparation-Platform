import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { extractSkills, extractTextFromResume, generateResumeQuestions } from '../services/resumeParser.js';

const router = Router();

router.post('/', upload.single('resume'), async (req, res, next) => {
  try {
    const text = await extractTextFromResume(req.file, req.body.textResume);
    const skills = extractSkills(text);
    const questions = generateResumeQuestions(skills);

    res.json({
      skills,
      questions,
      excerpt: text.replace(/\s+/g, ' ').slice(0, 500)
    });
  } catch (error) {
    next(error);
  }
});

export default router;

