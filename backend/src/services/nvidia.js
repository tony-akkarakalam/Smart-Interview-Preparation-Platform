import axios from 'axios';

const endpoint = 'https://integrate.api.nvidia.com/v1/chat/completions';

export async function evaluateWithNvidia({ question, answer, keywords }) {
  if (!process.env.NVIDIA_API_KEY) {
    return null;
  }

  const prompt = `
Evaluate this interview answer.

Question: ${question}
Expected concepts: ${keywords.join(', ')}
Candidate answer: ${answer}

Return strict JSON only:
{
  "qualityScore": number from 0 to 10,
  "clarityFeedback": "2 concise sentences",
  "suggestions": ["short suggestion", "short suggestion"],
  "improvedAnswer": "polished sample answer"
}
`;

  try {
    const response = await axios.post(endpoint, {
      model: process.env.NVIDIA_MODEL || 'meta/llama-3.1-8b-instruct',
      messages: [
        { role: 'system', content: 'You are a precise interview coach. Return only valid JSON.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.25,
      top_p: 0.7,
      max_tokens: 700
    }, {
      headers: {
        Authorization: `Bearer ${process.env.NVIDIA_API_KEY}`,
        'Content-Type': 'application/json'
      },
      timeout: 12000
    });

    const content = response.data?.choices?.[0]?.message?.content || '';
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    return jsonMatch ? JSON.parse(jsonMatch[0]) : null;
  } catch (error) {
    console.warn('NVIDIA evaluation failed; using rule-based fallback.');
    console.warn(error.message);
    return null;
  }
}

