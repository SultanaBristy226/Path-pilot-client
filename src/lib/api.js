const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false';
const BASE = import.meta.env.VITE_API_BASE || '';

import * as mock from './mock.js';

async function realRequest(path, options = {}) {
  const token = localStorage.getItem('pp_token');
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: res.statusText }));
    throw new Error(err.message || 'Request failed');
  }
  return res.json();
}

const real = {
  login: (body) => realRequest('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  register: (body) => realRequest('/api/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  me: () => realRequest('/api/auth/me'),
  listCourses: () => realRequest('/api/courses'),
  getCourse: (id) => realRequest(`/api/courses/${id}`),
  generateCourse: (body) => realRequest('/api/courses/generate', { method: 'POST', body: JSON.stringify(body) }),
  saveDiagnostic: (body) => realRequest('/api/diagnostic', { method: 'POST', body: JSON.stringify(body) }),
  getLearningDna: () => realRequest('/api/learning-dna'),
  generateQuiz: (body) => realRequest('/api/quiz/generate', { method: 'POST', body: JSON.stringify(body) }),
  submitQuiz: (body) => realRequest('/api/quiz/submit', { method: 'POST', body: JSON.stringify(body) }),
  tutorAsk: (body) => realRequest('/api/tutor/ask', { method: 'POST', body: JSON.stringify(body) }),
  addModule: (courseId, body) => realRequest(`/api/courses/${courseId}/modules`, { method: 'POST', body: JSON.stringify(body) }),
  uploadMaterial: (courseId, body) => realRequest(`/api/courses/${courseId}/materials`, { method: 'POST', body: JSON.stringify(body) }),
  getAnalytics: () => realRequest('/api/analytics'),
  getStudents: () => realRequest('/api/students'),
  getTeachers: () => realRequest('/api/teachers'),
  getDepartments: () => realRequest('/api/departments'),
  getBatches: () => realRequest('/api/batches'),
  getNotices: () => realRequest('/api/notices'),
  getDeadlines: () => realRequest('/api/deadlines'),
  getLiveRequests: () => realRequest('/api/live-requests'),
  getLibraryBooks: () => realRequest('/api/library'),
  getStudyGroups: () => realRequest('/api/study-groups'),
  getCodePathProblems: () => realRequest('/api/codepath'),
  submitLiveRequest: (body) => realRequest('/api/live-requests', { method: 'POST', body: JSON.stringify(body) }),
  supportLiveRequest: (id) => realRequest(`/api/live-requests/${id}/support`, { method: 'POST' }),
  reviewContent: (body) => realRequest('/api/review', { method: 'POST', body: JSON.stringify(body) }),
};

export const api = USE_MOCK ? mock : real;
export const isMock = USE_MOCK;