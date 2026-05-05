import { randomUUID } from 'node:crypto';

const attempts = [];

export function saveAttemptInMemory(attempt) {
  const savedAttempt = {
    ...attempt,
    _id: randomUUID(),
    createdAt: new Date().toISOString()
  };
  attempts.push(savedAttempt);
  return savedAttempt;
}

export function getAttemptsFromMemory(userId = 'anonymous') {
  return attempts
    .filter((attempt) => attempt.userId === userId)
    .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
}
