export const questionBank = [
  {
    id: 'hr-001',
    category: 'HR',
    difficulty: 'Beginner',
    question: 'Tell me about yourself and why you are interested in this role.',
    keywords: ['experience', 'skills', 'role', 'company', 'goals'],
    sampleAnswer: 'I would summarize my background, connect my strongest skills to the role, and explain why the company and responsibilities align with my goals.'
  },
  {
    id: 'hr-002',
    category: 'HR',
    difficulty: 'Intermediate',
    question: 'Describe a time you handled conflict in a team.',
    keywords: ['conflict', 'communication', 'resolution', 'team', 'outcome'],
    sampleAnswer: 'I would describe the situation, explain how I listened to both sides, share the action I took, and close with the measurable outcome.'
  },
  {
    id: 'apt-001',
    category: 'Aptitude',
    difficulty: 'Beginner',
    question: 'A train travels 180 km in 3 hours. What is its average speed?',
    keywords: ['speed', 'distance', 'time', '60'],
    sampleAnswer: 'Average speed equals distance divided by time, so 180 divided by 3 is 60 km/h.'
  },
  {
    id: 'apt-002',
    category: 'Aptitude',
    difficulty: 'Intermediate',
    question: 'If a product price increases by 20% and then decreases by 20%, what is the net percentage change?',
    keywords: ['percentage', 'increase', 'decrease', '96', '4'],
    sampleAnswer: 'Assume the original price is 100. After a 20% increase it becomes 120. A 20% decrease from 120 gives 96, so the net change is a 4% decrease.'
  },
  {
    id: 'tech-001',
    category: 'Technical',
    difficulty: 'Beginner',
    question: 'Explain the difference between var, let, and const in JavaScript.',
    keywords: ['scope', 'hoisting', 'reassign', 'block', 'function'],
    sampleAnswer: 'var is function-scoped and hoisted, while let and const are block-scoped. let can be reassigned, but const cannot be reassigned after declaration.'
  },
  {
    id: 'tech-002',
    category: 'Technical',
    difficulty: 'Intermediate',
    question: 'How would you optimize a slow React component?',
    keywords: ['memo', 'state', 'render', 'profiling', 'callback', 'virtualization'],
    sampleAnswer: 'I would profile the component, reduce unnecessary state updates, memoize expensive calculations, stabilize callbacks, split components, and use virtualization for large lists.'
  },
  {
    id: 'tech-003',
    category: 'Technical',
    difficulty: 'Expert',
    question: 'Explain how indexes improve MongoDB query performance and when they can hurt performance.',
    keywords: ['index', 'query', 'write', 'compound', 'cardinality', 'memory'],
    sampleAnswer: 'Indexes reduce scan time by letting MongoDB locate matching documents faster. They can hurt write performance and memory usage, especially if indexes are unused or poorly matched to query patterns.'
  }
];

export function getQuestions(category) {
  if (!category || category === 'All') {
    return questionBank;
  }

  return questionBank.filter((question) => question.category.toLowerCase() === category.toLowerCase());
}

export function findQuestion(questionId) {
  return questionBank.find((question) => question.id === questionId);
}

