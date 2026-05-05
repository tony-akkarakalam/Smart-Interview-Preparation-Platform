const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Request failed');
  }

  return data;
}

export const api = {
  getQuestions: (category = 'All') => request(`/questions?category=${encodeURIComponent(category)}`),
  evaluate: (payload) => request('/evaluate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }),
  parseResume: (formData) => request('/resume-parse', {
    method: 'POST',
    body: formData
  }),
  getProgress: (userId) => request(`/progress?userId=${encodeURIComponent(userId)}`)
};

