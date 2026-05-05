import { evaluateWithNvidia } from './nvidia.js';

const weakAreaLabels = {
  length: 'Depth',
  keywords: 'Concept Coverage',
  clarity: 'Clarity',
  structure: 'Structure'
};

function scoreLength(answer) {
  const words = answer.trim().split(/\s+/).filter(Boolean).length;
  if (words >= 90) return 2.5;
  if (words >= 55) return 2;
  if (words >= 30) return 1.3;
  if (words >= 12) return 0.7;
  return 0.2;
}

function scoreKeywords(answer, keywords) {
  const normalized = answer.toLowerCase();
  const matches = keywords.filter((keyword) => normalized.includes(keyword.toLowerCase()));
  return {
    score: keywords.length ? (matches.length / keywords.length) * 3 : 1.5,
    matches
  };
}

function scoreClarity(answer) {
  const sentences = answer.split(/[.!?]/).filter((sentence) => sentence.trim().length > 0).length;
  const hasStructureWords = /\b(first|second|because|therefore|result|impact|example|finally)\b/i.test(answer);
  return Math.min(2, (sentences >= 2 ? 1 : 0.5) + (hasStructureWords ? 1 : 0.4));
}

function buildRuleFeedback({ answer, keywords, keywordMatches }) {
  const wordCount = answer.trim().split(/\s+/).filter(Boolean).length;
  const missingKeywords = keywords.filter((keyword) => !keywordMatches.includes(keyword));

  const strengths = [];
  const improvements = [];

  if (wordCount >= 55) strengths.push('Your answer has enough detail to show reasoning.');
  else improvements.push('Add more context, a concrete example, and a measurable result.');

  if (keywordMatches.length > 0) strengths.push(`You covered ${keywordMatches.slice(0, 3).join(', ')}.`);
  if (missingKeywords.length > 0) improvements.push(`Work in key concepts such as ${missingKeywords.slice(0, 3).join(', ')}.`);

  improvements.push('Use a crisp structure: situation, action, result, and reflection.');

  return `${strengths.join(' ')} ${improvements.join(' ')}`.trim();
}

function detectWeakAreas({ lengthScore, keywordScore, clarityScore }) {
  return [
    lengthScore < 1.5 ? weakAreaLabels.length : null,
    keywordScore < 1.6 ? weakAreaLabels.keywords : null,
    clarityScore < 1.4 ? weakAreaLabels.clarity : null,
    weakAreaLabels.structure
  ].filter(Boolean).slice(0, 3);
}

export async function evaluateAnswer({ question, answer }) {
  const safeAnswer = answer.trim();
  const lengthScore = scoreLength(safeAnswer);
  const keywordResult = scoreKeywords(safeAnswer, question.keywords);
  const clarityScore = scoreClarity(safeAnswer);
  const structureScore = /\b(situation|task|action|result|learned|impact)\b/i.test(safeAnswer) ? 1.5 : 0.8;
  const ruleScore = Math.min(10, lengthScore + keywordResult.score + clarityScore + structureScore + 1);

  const aiEvaluation = await evaluateWithNvidia({
    question: question.question,
    answer: safeAnswer,
    keywords: question.keywords
  });

  const aiScore = Number(aiEvaluation?.qualityScore);
  const blendedScore = Number.isFinite(aiScore)
    ? Math.round(((ruleScore * 0.45) + (aiScore * 0.55)) * 10) / 10
    : Math.round(ruleScore * 10) / 10;

  const feedback = aiEvaluation
    ? `${aiEvaluation.clarityFeedback} ${aiEvaluation.suggestions?.join(' ') || ''}`.trim()
    : buildRuleFeedback({
      answer: safeAnswer,
      keywords: question.keywords,
      keywordMatches: keywordResult.matches
    });

  return {
    score: Math.max(0, Math.min(10, blendedScore)),
    feedback,
    improvedAnswer: aiEvaluation?.improvedAnswer || question.sampleAnswer,
    weakAreas: detectWeakAreas({
      lengthScore,
      keywordScore: keywordResult.score,
      clarityScore
    }),
    xp: Math.max(15, Math.round(blendedScore * 12))
  };
}

