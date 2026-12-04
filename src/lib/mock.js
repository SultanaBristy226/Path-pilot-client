import { PYTHON_COURSE, TOPIC_KNOWLEDGE, MODULE_TEMPLATES, COURSE_MATERIALS, CODEPATH_PROBLEMS } from './content.js';
import { DEPARTMENTS, BATCHES, STUDENTS, TEACHERS, COURSES, NOTICES, DEADLINES, LIVE_REQUESTS, LIBRARY_BOOKS, STUDY_GROUPS } from './university.js';

const DB_KEY = 'pp_db_v3'; // Version change kora holo jate purono data conflict na kore
const SESSION_KEY = 'pp_session';

function seed() {
  return {
    users: [],
    courses: COURSES.map((c) => ({
      ...c,
      description: c.title + ' — university course',
      materials: COURSE_MATERIALS,
      modules: [
        { id: 'm-hero', type: 'hero', title: c.title, subtitle: c.code + ' · ' + c.credits + ' credits' },
        { id: 'm-roadmap', type: 'roadmap', title: 'Adaptive Roadmap', topics: PYTHON_COURSE.topics },
        { id: 'm-note', type: 'note', title: 'Welcome', content: 'Start with a diagnostic to unlock your personalized roadmap.' },
      ],
      announcements: [{ id: 'a1', title: 'Welcome to ' + c.title, body: 'Syllabus is now available.', date: '2024-11-10' }],
    })),
    diagnostics: {},
    quizzes: {},
    tutorLogs: {},
    departments: DEPARTMENTS,
    batches: BATCHES,
    demoStudents: STUDENTS,
    demoTeachers: TEACHERS,
    notices: NOTICES,
    deadlines: DEADLINES,
    liveRequests: LIVE_REQUESTS,
    libraryBooks: LIBRARY_BOOKS,
    studyGroups: STUDY_GROUPS,
    codepathProblems: CODEPATH_PROBLEMS,
  };
}

function load() {
  try { 
    return JSON.parse(localStorage.getItem(DB_KEY)) || (() => { const d = seed(); localStorage.setItem(DB_KEY, JSON.stringify(d)); return d; })(); 
  } catch { 
    const d = seed(); 
    localStorage.setItem(DB_KEY, JSON.stringify(d)); 
    return d; 
  }
}

function save(db) { localStorage.setItem(DB_KEY, JSON.stringify(db)); }
function uid() { return Math.random().toString(36).slice(2, 10); }

// 🟢 EI DELAY FUNCTION TA ADD KORA HOLO JETA ERROR DICCHILO
function delay(ms = 300) { return new Promise((r) => setTimeout(r, ms)); }

function currentUser(db) { const id = localStorage.getItem(SESSION_KEY); return db.users.find((u) => u.id === id) || null; }
function requireUser(db) { const u = currentUser(db); if (!u) throw new Error('Not authenticated'); return u; }

// ============ AUTH ============
export async function register({ name, email, studentId, password, role, department }) {
  await delay();
  const db = load();
  
  if (role === 'student' && db.users.some((u) => u.studentId?.toLowerCase() === studentId?.toLowerCase())) {
    throw new Error('Student ID already registered');
  }
  if (role === 'teacher' && db.users.some((u) => u.email?.toLowerCase() === email?.toLowerCase())) {
    throw new Error('Email already registered');
  }
  
  const user = { 
    id: uid(), 
    name, 
    role, 
    password, 
    department: department || 'CSE',
    semester: role === 'student' ? Math.floor(Math.random() * 4) + 1 : null,
    createdAt: Date.now() 
  };

  if (role === 'student') user.studentId = studentId.toUpperCase();
  if (role === 'teacher') user.email = email.toLowerCase();
  
  db.users.push(user);
  save(db);
  localStorage.setItem(SESSION_KEY, user.id);
  const { password: _p, ...safe } = user;
  return { token: 'mock', user: safe };
}

export async function login({ identifier, password, role }) {
  await delay();
  const db = load();
  const user = db.users.find((u) => {
    if (u.role !== role) return false;
    if (u.password !== password) return false;
    if (role === 'student') return u.studentId?.toLowerCase() === identifier.toLowerCase();
    if (role === 'teacher') return u.email?.toLowerCase() === identifier.toLowerCase();
    return false;
  });

  if (!user) throw new Error(`Invalid ${role === 'student' ? 'Student ID' : 'Email'} or password`);
  
  localStorage.setItem(SESSION_KEY, user.id);
  const { password: _p, ...safe } = user;
  return { token: 'mock', user: safe };
}

export async function me() {
  await delay(100);
  const db = load();
  const user = currentUser(db);
  if (!user) throw new Error('Not authenticated');
  const { password: _p, ...safe } = user;
  return safe;
}

// ============ COURSES ============
export async function listCourses() {
  await delay();
  const db = load();
  const user = requireUser(db);
  if (user.role === 'teacher') return db.courses.filter((c) => c.teacher === 't1' || c.teacher === 't2');
  return db.courses;
}

export async function getCourse(id) {
  await delay();
  const db = load();
  const course = db.courses.find((c) => c.id === id);
  if (!course) throw new Error('Course not found');
  return course;
}

export async function generateCourse({ prompt, title }) {
  await delay(800);
  const db = load();
  const user = requireUser(db);
  if (user.role !== 'teacher') throw new Error('Only teachers can create courses');
  const course = {
    id: uid(), teacher: 't1', code: 'NEW 101', title: title || PYTHON_COURSE.title,
    description: prompt || PYTHON_COURSE.description, dept: 'cse', credits: 3, semester: 1, enrolled: 0,
    createdAt: Date.now(), announcements: [],
    modules: [
      { id: uid(), type: 'hero', title: title || PYTHON_COURSE.title, subtitle: prompt || PYTHON_COURSE.description },
      { id: uid(), type: 'roadmap', title: 'Adaptive Roadmap', topics: PYTHON_COURSE.topics },
    ],
    materials: [],
  };
  db.courses.push(course);
  save(db);
  return course;
}

// ============ DIAGNOSTIC ============
export async function saveDiagnostic({ courseId, answers }) {
  await delay(600);
  const db = load();
  const user = requireUser(db);
  if (user.role !== 'student') throw new Error('Only students take diagnostics');
  const byTopic = {};
  PYTHON_COURSE.diagnostic.forEach((q, i) => {
    const correct = answers[i] === q.a;
    byTopic[q.topic] = byTopic[q.topic] || { correct: 0, total: 0 };
    byTopic[q.topic].total += 1;
    if (correct) byTopic[q.topic].correct += 1;
  });
  const topicScores = Object.fromEntries(Object.entries(byTopic).map(([k, v]) => [k, Math.round((v.correct / v.total) * 100)]));
  const overall = Math.round(Object.values(topicScores).reduce((a, b) => a + b, 0) / Object.values(topicScores).length);
  const gaps = Object.entries(topicScores).filter(([, v]) => v < 60).map(([k]) => k);
  const dna = { userId: user.id, courseId, overall, topicScores, gaps, learningStyle: overall >= 70 ? 'fast' : overall >= 40 ? 'balanced' : 'guided', createdAt: Date.now() };
  db.diagnostics[`${user.id}:${courseId}`] = dna;
  save(db);
  return dna;
}

export async function getLearningDna() {
  await delay(200);
  const db = load();
  const user = requireUser(db);
  if (user.role !== 'student') return null;
  const entry = Object.entries(db.diagnostics).find(([k]) => k.startsWith(`${user.id}:`));
  return entry ? entry[1] : null;
}

// ============ QUIZ ============
export async function generateQuiz({ topic }) {
  await delay(500);
  const pool = PYTHON_COURSE.diagnostic.filter((q) => !topic || q.topic === topic);
  const questions = (pool.length ? pool : PYTHON_COURSE.diagnostic).slice(0, 5).map((q, i) => ({ id: `gq${i}`, topic: q.topic, q: q.q, opts: q.opts, a: q.a }));
  return { topic: topic || 'mixed', questions };
}

export async function submitQuiz({ courseId, topic, answers, questions }) {
  await delay(400);
  const db = load();
  const user = requireUser(db);
  const correct = questions.reduce((n, q, i) => n + (answers[i] === q.a ? 1 : 0), 0);
  const score = Math.round((correct / questions.length) * 100);
  const key = `${user.id}:${courseId}`;
  const dna = db.diagnostics[key];
  if (dna) {
    const prev = dna.topicScores[topic] ?? 50;
    dna.topicScores[topic] = Math.round((prev + score) / 2);
    dna.overall = Math.round(Object.values(dna.topicScores).reduce((a, b) => a + b, 0) / Object.values(dna.topicScores).length);
    dna.gaps = Object.entries(dna.topicScores).filter(([, v]) => v < 60).map(([k]) => k);
    save(db);
  }
  return { score, correct, total: questions.length, dna };
}

// ============ AI TUTOR ============
export async function tutorAsk({ courseId, question }) {
  await delay(700);
  const db = load();
  const user = requireUser(db);
  const course = db.courses.find((c) => c.id === courseId);
  const materials = course?.materials || [];
  const q = question.toLowerCase();
  let best = null;
  for (const [topic, text] of Object.entries(TOPIC_KNOWLEDGE)) {
    if (q.includes(topic)) { best = { topic, text }; break; }
  }
  if (!best) {
    for (const m of materials) {
      if (q.split(/\s+/).some((w) => w.length > 3 && m.text.toLowerCase().includes(w))) {
        best = { topic: m.name, text: m.text.slice(0, 500) }; break;
      }
    }
  }
  const answer = best
    ? `Based on your course material on **${best.topic}**:\n\n${best.text}\n\nWould you like a practice question or a simpler explanation?`
    : `Here's a beginner-friendly answer:\n\n${TOPIC_KNOWLEDGE.functions}\n\nTip: try asking about a specific topic like "loops", "functions", or "classes".`;
  const log = db.tutorLogs[user.id] || [];
  log.push({ q: question, a: answer, at: Date.now() });
  db.tutorLogs[user.id] = log;
  save(db);
  return { answer, sources: best ? [best.topic] : [] };
}

// ============ MODULES + MATERIALS ============
export async function uploadMaterial(courseId, { name, text }) {
  await delay(400);
  const db = load();
  const course = db.courses.find((c) => c.id === courseId);
  if (!course) throw new Error('Course not found');
  course.materials.push({ id: uid(), name, text, createdAt: Date.now() });
  save(db);
  return course;
}

export async function addModule(courseId, { prompt }) {
  await delay(700);
  const db = load();
  const course = db.courses.find((c) => c.id === courseId);
  if (!course) throw new Error('Course not found');
  const p = prompt.toLowerCase();
  let type = 'note', topic = 'functions';
  if (p.includes('flashcard')) type = 'flashcards';
  else if (p.includes('code') || p.includes('playground')) type = 'code';
  else if (p.includes('mock') || p.includes('test')) type = 'mocktest';
  const topicMatch = Object.keys(TOPIC_KNOWLEDGE).find((t) => p.includes(t));
  if (topicMatch) topic = topicMatch;
  const tpl = MODULE_TEMPLATES[type]?.(topic) || MODULE_TEMPLATES.note(topic);
  course.modules.push({ id: uid(), ...tpl });
  save(db);
  return course;
}

// ============ ANALYTICS ============
export async function getAnalytics() {
  await delay(200);
  const db = load();
  const user = requireUser(db);
  if (user.role === 'student') {
    const dna = Object.values(db.diagnostics).find((d) => d.userId === user.id);
    return { dna, history: dna ? ['Week 1', 'Week 2', 'Week 3', 'Week 4'].map((w, i) => ({ week: w, score: Math.min(100, dna.overall + i * 6 - 4) })) : [] };
  }
  return { courses: db.courses, students: db.demoStudents };
}

// ============ UNIVERSITY DATA ============
export async function getDepartments() { await delay(); return load().departments; }
export async function getBatches() { await delay(); return load().batches; }
export async function getStudents() { await delay(); return load().demoStudents; }
export async function getTeachers() { await delay(); return load().demoTeachers; }
export async function getNotices() { await delay(); return load().notices; }
export async function getDeadlines() { await delay(); return load().deadlines; }
export async function getLiveRequests() { await delay(); return load().liveRequests; }
export async function getLibraryBooks() { await delay(); return load().libraryBooks; }
export async function getStudyGroups() { await delay(); return load().studyGroups; }
export async function getCodePathProblems() { await delay(); return load().codepathProblems; }

export async function submitLiveRequest({ course, topic }) {
  await delay(400);
  const db = load();
  const user = requireUser(db);
  const req = { id: uid(), course, topic, requestedBy: user.id, supports: 1, status: 'pending', proposedTime: 'TBD' };
  db.liveRequests.push(req);
  save(db);
  return req;
}

export async function supportLiveRequest(id) {
  await delay(200);
  const db = load();
  const r = db.liveRequests.find((x) => x.id === id);
  if (r) { r.supports += 1; save(db); }
  return r;
}

export async function reviewContent(body) { await delay(200); return { ok: true, ...body }; }