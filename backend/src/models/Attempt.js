import mongoose from 'mongoose';

const attemptSchema = new mongoose.Schema({
  userId: {
    type: String,
    default: 'anonymous',
    index: true
  },
  questionId: String,
  question: String,
  category: String,
  answer: String,
  score: Number,
  feedback: String,
  improvedAnswer: String,
  weakAreas: [String],
  xp: Number,
  timeSpent: Number
}, {
  timestamps: true
});

export const Attempt = mongoose.model('Attempt', attemptSchema);

