import pdfParse from 'pdf-parse/lib/pdf-parse.js';

const skillDictionary = [
  'javascript',
  'typescript',
  'react',
  'node.js',
  'node',
  'express',
  'mongodb',
  'sql',
  'python',
  'java',
  'aws',
  'docker',
  'kubernetes',
  'git',
  'html',
  'css',
  'tailwind',
  'redux',
  'next.js',
  'machine learning',
  'data analysis',
  'rest api',
  'graphql'
];

export async function extractTextFromResume(file, textResume) {
  if (textResume?.trim()) {
    return textResume.trim();
  }

  if (!file) {
    const error = new Error('Upload a PDF resume or paste resume text.');
    error.status = 400;
    throw error;
  }

  if (file.mimetype === 'application/pdf') {
    const parsed = await pdfParse(file.buffer);
    return parsed.text;
  }

  if (file.mimetype.startsWith('text/')) {
    return file.buffer.toString('utf8');
  }

  const error = new Error('Only PDF and text resumes are supported.');
  error.status = 400;
  throw error;
}

export function extractSkills(text) {
  const normalized = text.toLowerCase();
  const found = skillDictionary.filter((skill) => normalized.includes(skill));
  const deduped = [...new Set(found.map((skill) => skill === 'node' ? 'node.js' : skill))];
  return deduped.slice(0, 12);
}

export function generateResumeQuestions(skills) {
  const selectedSkills = skills.length ? skills : ['problem solving', 'communication', 'project experience'];

  return selectedSkills.slice(0, 8).map((skill, index) => ({
    id: `resume-${index + 1}`,
    category: 'Resume',
    difficulty: index > 4 ? 'Intermediate' : 'Beginner',
    question: `Your resume mentions ${skill}. Can you explain a project where you used it and what impact it created?`,
    keywords: [skill, 'project', 'impact', 'challenge', 'result'],
    sampleAnswer: `I used ${skill} in a project by identifying the problem, choosing the right implementation approach, measuring the result, and explaining the business or user impact.`
  }));
}

