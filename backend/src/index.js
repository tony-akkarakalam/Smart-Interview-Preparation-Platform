import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDatabase } from './config/db.js';
import questionsRouter from './routes/questions.js';
import evaluateRouter from './routes/evaluate.js';
import resumeRouter from './routes/resume.js';
import progressRouter from './routes/progress.js';

const app = express();
const port = process.env.PORT || 5000;

app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',') : '*',
  credentials: false
}));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'Smart Interview Preparation Platform API' });
});

app.use('/api/questions', questionsRouter);
app.use('/api/evaluate', evaluateRouter);
app.use('/api/resume-parse', resumeRouter);
app.use('/api/progress', progressRouter);

app.use((req, res) => {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({
    message: error.message || 'Something went wrong',
    details: process.env.NODE_ENV === 'production' ? undefined : error.stack
  });
});

connectDatabase().finally(() => {
  app.listen(port, () => {
    console.log(`API running on http://localhost:${port}`);
  });
});

