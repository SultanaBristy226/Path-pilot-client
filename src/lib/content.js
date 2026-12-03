export const PYTHON_COURSE = {
  id: 'cse-101',
  code: 'CSE 101',
  title: 'Python Foundations',
  description: 'A complete beginner-to-intermediate Python path with adaptive lessons, quizzes, and code playgrounds.',
  department: 'CSE',
  semester: 1,
  credits: 3,
  teacher: 'Dr. Rahman',
  topics: [
    { id: 'variables', title: 'Variables & Types', level: 'beginner', prereq: [] },
    { id: 'control',   title: 'Control Flow',       level: 'beginner', prereq: ['variables'] },
    { id: 'loops',     title: 'Loops',              level: 'beginner', prereq: ['control'] },
    { id: 'functions', title: 'Functions',          level: 'beginner', prereq: ['loops'] },
    { id: 'lists',     title: 'Lists & Tuples',     level: 'beginner', prereq: ['variables'] },
    { id: 'dicts',     title: 'Dictionaries',       level: 'intermediate', prereq: ['lists'] },
    { id: 'oop',       title: 'Classes & OOP',      level: 'intermediate', prereq: ['functions', 'dicts'] },
    { id: 'files',     title: 'Files & Exceptions', level: 'intermediate', prereq: ['oop'] },
    { id: 'modules',   title: 'Modules & Packages', level: 'advanced', prereq: ['files'] },
    { id: 'async',     title: 'Async Programming',  level: 'advanced', prereq: ['modules'] },
  ],
  diagnostic: [
    { id: 'q1', topic: 'variables', q: 'What is the output of `x = 5; print(type(x))`?', opts: ['int', 'float', 'str', 'None'], a: 0 },
    { id: 'q2', topic: 'variables', q: 'Which is a valid variable name?', opts: ['2var', 'my-var', 'my_var', 'class'], a: 2 },
    { id: 'q3', topic: 'control', q: 'Which keyword creates a conditional branch?', opts: ['for', 'while', 'if', 'def'], a: 2 },
    { id: 'q4', topic: 'loops', q: 'What does `range(3)` produce?', opts: ['[1,2,3]', '[0,1,2]', '[0,1,2,3]', '3'], a: 1 },
    { id: 'q5', topic: 'loops', q: '`for i in range(2):` runs how many times?', opts: ['1', '2', '3', 'Infinite'], a: 1 },
    { id: 'q6', topic: 'functions', q: '`def add(a,b): return a+b` — what is `add(2,3)`?', opts: ['5', '23', 'Error', 'None'], a: 0 },
    { id: 'q7', topic: 'lists', q: '`[1,2,3][-1]` evaluates to?', opts: ['1', '2', '3', 'Error'], a: 2 },
    { id: 'q8', topic: 'dicts', q: 'Best way to read a key safely?', opts: ['d[k]', 'd.get(k)', 'd[k:]', 'd(key)'], a: 1 },
    { id: 'q9', topic: 'oop', q: 'The keyword to inherit a class is:', opts: ['inherits', 'extends', 'class Child(Parent):', 'super()'], a: 2 },
    { id: 'q10', topic: 'modules', q: 'The file you import is called a:', opts: ['module', 'function', 'class', 'loop'], a: 0 },
  ],
};

export const TOPIC_KNOWLEDGE = {
  variables: 'A variable binds a name to a value. Python is dynamically typed; `type(x)` reveals the type.',
  control: 'Control flow uses if/elif/else. Comparisons return booleans; logical operators are `and`, `or`, `not`.',
  loops: '`for` iterates over iterables; `while` repeats while a condition holds. `range(n)` gives 0..n-1.',
  functions: 'Define with `def`, return with `return`. Arguments can have defaults and keywords.',
  lists: 'Lists are mutable sequences. Tuples are immutable. Negative indexing counts from the end.',
  dicts: 'Dictionaries map keys to values. Use `.get(key, default)` to avoid KeyError.',
  oop: 'Classes bundle state and behavior. `__init__` initializes. Inheritance: `class Child(Parent):` uses `super()`.',
  files: 'Open files with `with open(path) as f:`. Handle errors with try/except/finally.',
  modules: 'A module is any `.py` file. Import it or specific names. Packages are directories with `__init__.py`.',
  async: 'async/await enables concurrency. `asyncio.run(main())` executes the event loop.',
};

export const MODULE_TEMPLATES = {
  flashcards: (topic) => ({
    type: 'flashcards',
    title: `${topic} Flashcards`,
    cards: [
      { front: `Define: ${topic}`, back: TOPIC_KNOWLEDGE[topic] || 'Learn by doing.' },
      { front: `Common pitfall in ${topic}?`, back: 'Read the docs and test small snippets.' },
    ],
  }),
  code: (topic) => ({
    type: 'code',
    title: `${topic} Playground`,
    starter: topic === 'loops'
      ? 'for i in range(5):\n    print(i)'
      : topic === 'functions'
        ? 'def greet(name):\n    return f"Hi, {name}!"\n\nprint(greet("PathPilot"))'
        : 'print("Hello, PathPilot!")',
  }),
  mocktest: (topic) => ({
    type: 'mocktest',
    title: `Weekly Mock Test — ${topic}`,
    questions: [
      { q: `Which best describes ${topic}?`, opts: ['A', 'B', 'C', 'D'], a: 0 },
      { q: `True or false: ${topic} is testable.`, opts: ['True', 'False'], a: 0 },
    ],
  }),
  note: (topic) => ({
    type: 'note',
    title: `${topic} — AI Summary`,
    content: TOPIC_KNOWLEDGE[topic] || 'Summary generated from your course materials.',
  }),
};

// Course materials (for AI tutor grounding)
export const COURSE_MATERIALS = [
  { id: 'm1', name: 'Week 1 - Variables.pdf', text: 'Variables store data. Types include int, float, str, bool. Use type() to check.' },
  { id: 'm2', name: 'Week 2 - Control Flow.pdf', text: 'if/elif/else execute blocks conditionally. Comparisons: ==, !=, <, >, <=, >=.' },
  { id: 'm3', name: 'Week 3 - Loops.pdf', text: 'for loops iterate sequences. while loops run until condition is false. range(start, stop, step).' },
  { id: 'm4', name: 'Week 4 - Functions.pdf', text: 'def creates functions. return sends value back. Default args: def f(x=0).' },
  { id: 'm5', name: 'Week 5 - Lists.pdf', text: 'Lists are ordered, mutable. Index from 0. Negative index from end. .append(), .pop(), .sort().' },
];

// CodePath problems
export const CODEPATH_PROBLEMS = [
  {
    id: 'p1',
    title: 'Sum of Array',
    topic: 'arrays',
    level: 'easy',
    description: 'Given an array of integers, return the sum of all elements.',
    examples: [{ in: '[1, 2, 3, 4]', out: '10' }],
    hints: [
      'Start with a variable to track the total.',
      'Loop through each element in the array.',
      'Add each element to your total.',
      'Return the total at the end.',
    ],
    solution: 'def solve(arr):\n    total = 0\n    for x in arr:\n        total += x\n    return total',
    starter: 'def solve(arr):\n    # Write your code here\n    pass',
  },
  {
    id: 'p2',
    title: 'Find Maximum',
    topic: 'arrays',
    level: 'easy',
    description: 'Return the largest number in an array.',
    examples: [{ in: '[3, 1, 9, 4]', out: '9' }],
    hints: [
      'Assume the first element is the maximum.',
      'Loop through the remaining elements.',
      'If you find a bigger one, update your maximum.',
      'Return the maximum.',
    ],
    solution: 'def solve(arr):\n    m = arr[0]\n    for x in arr:\n        if x > m: m = x\n    return m',
    starter: 'def solve(arr):\n    # Write your code here\n    pass',
  },
  {
    id: 'p3',
    title: 'Reverse String',
    topic: 'strings',
    level: 'easy',
    description: 'Reverse a given string.',
    examples: [{ in: '"hello"', out: '"olleh"' }],
    hints: [
      'Strings in Python are sequences.',
      'Python has slicing: s[start:stop:step].',
      'A step of -1 reverses the string.',
      'Return s[::-1].',
    ],
    solution: 'def solve(s):\n    return s[::-1]',
    starter: 'def solve(s):\n    # Write your code here\n    pass',
  },
  {
    id: 'p4',
    title: 'Count Vowels',
    topic: 'strings',
    level: 'medium',
    description: 'Count how many vowels appear in a string.',
    examples: [{ in: '"pathpilot"', out: '3' }],
    hints: [
      'Define which letters are vowels.',
      'Loop through each character.',
      'Check if the character (lowercase) is in the vowel set.',
      'Increment a counter when it is.',
    ],
    solution: 'def solve(s):\n    vowels = set("aeiou")\n    return sum(1 for c in s.lower() if c in vowels)',
    starter: 'def solve(s):\n    # Write your code here\n    pass',
  },
];