// Departments
export const DEPARTMENTS = [
  { id: 'cse', name: 'Computer Science & Engineering', code: 'CSE', students: 480, teachers: 24, color: 'brand' },
  { id: 'eee', name: 'Electrical & Electronic Engineering', code: 'EEE', students: 320, teachers: 18, color: 'green' },
  { id: 'civil', name: 'Civil Engineering', code: 'CIVIL', students: 280, teachers: 16, color: 'amber' },
  { id: 'bba', name: 'Business Administration', code: 'BBA', students: 400, teachers: 20, color: 'brand' },
];

// Batches
export const BATCHES = [
  { id: 'b21', name: 'Batch 21', year: 2021, semester: 7 },
  { id: 'b22', name: 'Batch 22', year: 2022, semester: 5 },
  { id: 'b23', name: 'Batch 23', year: 2023, semester: 3 },
  { id: 'b24', name: 'Batch 24', year: 2024, semester: 1 },
];

// Demo students
export const STUDENTS = [
  { id: 's1', name: 'Ayesha Khan', studentId: 'CSE-21-001', dept: 'cse', batch: 'b21', email: 'ayesha@uni.edu', avatar: 'AK' },
  { id: 's2', name: 'Rakib Hasan', studentId: 'CSE-22-014', dept: 'cse', batch: 'b22', email: 'rakib@uni.edu', avatar: 'RH' },
  { id: 's3', name: 'Fatima Ahmed', studentId: 'EEE-21-007', dept: 'eee', batch: 'b21', email: 'fatima@uni.edu', avatar: 'FA' },
  { id: 's4', name: 'Sakib Mahmud', studentId: 'BBA-23-021', dept: 'bba', batch: 'b23', email: 'sakib@uni.edu', avatar: 'SM' },
  { id: 's5', name: 'Nadia Islam', studentId: 'CSE-23-005', dept: 'cse', batch: 'b23', email: 'nadia@uni.edu', avatar: 'NI' },
];

// Demo teachers
export const TEACHERS = [
  { id: 't1', name: 'Dr. Rahman', designation: 'Professor', dept: 'cse', email: 'rahman@uni.edu', courses: ['cse-101', 'cse-102'], avatar: 'DR' },
  { id: 't2', name: 'Ms. Sultana', designation: 'Assistant Professor', dept: 'cse', email: 'sultana@uni.edu', courses: ['cse-201'], avatar: 'MS' },
  { id: 't3', name: 'Dr. Karim', designation: 'Associate Professor', dept: 'eee', email: 'karim@uni.edu', courses: ['eee-101'], avatar: 'DK' },
];

// Courses list
export const COURSES = [
  { id: 'cse-101', code: 'CSE 101', title: 'Python Foundations', dept: 'cse', credits: 3, teacher: 't1', semester: 1, enrolled: 120 },
  { id: 'cse-102', code: 'CSE 102', title: 'Data Structures', dept: 'cse', credits: 3, teacher: 't1', semester: 2, enrolled: 110 },
  { id: 'cse-201', code: 'CSE 201', title: 'Algorithms', dept: 'cse', credits: 3, teacher: 't2', semester: 3, enrolled: 95 },
  { id: 'eee-101', code: 'EEE 101', title: 'Circuit Analysis', dept: 'eee', credits: 3, teacher: 't3', semester: 1, enrolled: 80 },
];

// Notices
export const NOTICES = [
  { id: 'n1', title: 'Midterm Exam Schedule Published', type: 'exam', date: '2024-11-15', dept: 'all', urgent: true },
  { id: 'n2', title: 'CSE Dept Seminar on AI — Nov 20', type: 'event', date: '2024-11-20', dept: 'cse', urgent: false },
  { id: 'n3', title: 'Library Extended Hours During Exams', type: 'general', date: '2024-11-12', dept: 'all', urgent: false },
  { id: 'n4', title: 'EEE Lab Safety Training Required', type: 'general', date: '2024-11-18', dept: 'eee', urgent: true },
];

// Deadlines
export const DEADLINES = [
  { id: 'd1', title: 'Python Assignment 3', course: 'cse-101', due: '2024-11-20', submitted: false },
  { id: 'd2', title: 'Data Structures Quiz 2', course: 'cse-102', due: '2024-11-18', submitted: false },
  { id: 'd3', title: 'Algorithms Problem Set', course: 'cse-201', due: '2024-11-22', submitted: true },
];

// Live class requests
export const LIVE_REQUESTS = [
  { id: 'lr1', course: 'cse-101', topic: 'Recursion deep dive', requestedBy: 's1', supports: 12, status: 'pending', proposedTime: '2024-11-20 18:00' },
  { id: 'lr2', course: 'cse-102', topic: 'Tree traversal practice', requestedBy: 's2', supports: 8, status: 'approved', proposedTime: '2024-11-19 17:00' },
];

// Library books
export const LIBRARY_BOOKS = [
  { id: 'b1', title: 'Automate the Boring Stuff with Python', author: 'Al Sweigart', category: 'programming', dept: 'cse', cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80', progress: 45 },
  { id: 'b2', title: 'Introduction to Algorithms', author: 'CLRS', category: 'algorithms', dept: 'cse', cover: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&q=80', progress: 20 },
  { id: 'b3', title: 'Clean Code', author: 'Robert Martin', category: 'programming', dept: 'cse', cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&q=80', progress: 80 },
  { id: 'b4', title: 'Principles of Marketing', author: 'Kotler', category: 'business', dept: 'bba', cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', progress: 0 },
];

// Study groups
export const STUDY_GROUPS = [
  { id: 'g1', name: 'CSE Python Warriors', dept: 'cse', course: 'cse-101', members: 24, activity: 'Active now', topics: ['loops', 'functions'] },
  { id: 'g2', name: 'Algo Study Circle', dept: 'cse', course: 'cse-201', members: 18, activity: '2h ago', topics: ['sorting', 'graphs'] },
  { id: 'g3', name: 'EEE Circuit Squad', dept: 'eee', course: 'eee-101', members: 12, activity: 'Yesterday', topics: ['KVL', 'KCL'] },
];