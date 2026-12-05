import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Lightbulb, Play, RotateCcw, CheckCircle2, XCircle, Trophy, Star, Terminal,
  Sparkles, Eye, Loader2, ArrowRight, Lock,
} from 'lucide-react';

/* =====================================================================
   PROBLEM BANK  (replace with your real API data later)
   - tests with hidden:true are not shown to the student, only their label
   - hints go from a small nudge to an almost-complete outline
   ===================================================================== */

const HINT_LEVELS = ['Nudge', 'Approach', 'Structure', 'Almost there'];

const PROBLEMS = [
  {
    id: 'sum-evens',
    title: 'Sum of Evens',
    difficulty: 'Easy',
    topic: 'Loops and arrays',
    fn: 'sumOfEvens',
    statement: 'Write a function that takes an array of integers and returns the sum of only the even numbers. An empty array returns 0.',
    starter: 'function sumOfEvens(nums) {\n  // Your code here\n}\n',
    tests: [
      { args: [[1, 2, 3, 4]], expected: 6, label: 'Mixed numbers' },
      { args: [[7, 9]], expected: 0, label: 'No even numbers' },
      { args: [[]], expected: 0, hidden: true, label: 'Empty array' },
      { args: [[2, 2, 2]], expected: 6, hidden: true, label: 'All even' },
      { args: [[-2, 3, -4]], expected: -6, hidden: true, label: 'Negative numbers' },
    ],
    hints: [
      'What makes a number even? Which operator gives you the remainder after a division?',
      'You need to look at every number exactly once. Which loop, or array method, visits each item?',
      'Keep a running total that starts at 0. Inside the loop, add the number only when it passes the even check.',
      'Shape of the answer: let total = 0; loop over nums; if (n % 2 === 0) add n to total; after the loop, return total.',
    ],
    solution: 'function sumOfEvens(nums) {\n  let total = 0;\n  for (const n of nums) {\n    if (n % 2 === 0) total += n;\n  }\n  return total;\n}\n',
    explain: 'We walk the array once and keep a running total. The check n % 2 === 0 is true for every even number, including negatives and zero.',
    complexity: 'Time O(n), space O(1)',
  },
  {
    id: 'palindrome',
    title: 'Clean Palindrome',
    difficulty: 'Easy',
    topic: 'Strings',
    fn: 'isPalindrome',
    statement: 'Return true if the text reads the same forwards and backwards. Ignore upper and lower case, and ignore everything that is not a letter or digit.',
    starter: 'function isPalindrome(s) {\n  // Your code here\n}\n',
    tests: [
      { args: ['A man, a plan, a canal: Panama'], expected: true, label: 'Sentence with punctuation' },
      { args: ['race a car'], expected: false, label: 'Not a palindrome' },
      { args: [''], expected: true, hidden: true, label: 'Empty string' },
      { args: ["No 'x' in Nixon"], expected: true, hidden: true, label: 'Quotes and spaces' },
      { args: ['0P'], expected: false, hidden: true, label: 'Digits and letters' },
    ],
    hints: [
      'Spaces and punctuation should not matter. How could you turn the text into only letters and digits, all in one case?',
      'toLowerCase handles the case. A regular expression with replace can remove everything that is not a-z or 0-9.',
      'Once the text is cleaned, compare it with its reverse. In JavaScript you can reverse with split, reverse and join. Two pointers moving inward also works.',
      'const clean = s.toLowerCase().replace(/[^a-z0-9]/g, ""); then return whether clean equals the reversed clean.',
    ],
    solution: 'function isPalindrome(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, "");\n  return clean === [...clean].reverse().join("");\n}\n',
    explain: 'Cleaning first means the comparison only deals with characters that matter. An empty string is a palindrome, and the same code handles it.',
    complexity: 'Time O(n), space O(n)',
  },
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Medium',
    topic: 'Hash maps',
    fn: 'twoSum',
    statement: 'Given an array of numbers and a target, return the indices of the two numbers that add up to the target. Exactly one pair works and you cannot use the same element twice. Return the smaller index first.',
    starter: 'function twoSum(nums, target) {\n  // Your code here\n}\n',
    tests: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1], label: 'Basic case' },
      { args: [[3, 2, 4], 6], expected: [1, 2], label: 'Answer not at the start' },
      { args: [[3, 3], 6], expected: [0, 1], hidden: true, label: 'Duplicate values' },
      { args: [[-1, -2, -3, -4, -5], -8], expected: [2, 4], hidden: true, label: 'Negative numbers' },
      { args: [[1, 5, 3, 7], 10], expected: [2, 3], hidden: true, label: 'Pair at the end' },
    ],
    hints: [
      'Checking every pair works, but how many pairs is that for 1,000 numbers? Think about a faster way.',
      'For each number x, the partner you need is target minus x. The question becomes: have I already seen that partner?',
      'A Map from value to index answers "have I seen it?" in one step. Walk the array once and check the map before storing the current number.',
      'const seen = new Map(); loop i over nums; const need = target - nums[i]; if seen.has(need) return [seen.get(need), i]; otherwise seen.set(nums[i], i).',
    ],
    solution: 'function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n}\n',
    explain: 'Instead of comparing every pair, we remember each number and its index. When the current number has its partner in the map, we are done. Checking before storing also stops us using the same element twice.',
    complexity: 'Time O(n), space O(n)',
  },
  {
    id: 'valid-brackets',
    title: 'Valid Brackets',
    difficulty: 'Medium',
    topic: 'Stacks',
    fn: 'isValid',
    statement: 'A string contains only the characters ( ) [ ] { }. Return true if every opening bracket is closed by the same type of bracket, in the correct order.',
    starter: 'function isValid(s) {\n  // Your code here\n}\n',
    tests: [
      { args: ['()[]{}'], expected: true, label: 'Three pairs in a row' },
      { args: ['(]'], expected: false, label: 'Wrong bracket type' },
      { args: ['{[]}'], expected: true, hidden: true, label: 'Nested pairs' },
      { args: ['([)]'], expected: false, hidden: true, label: 'Wrong closing order' },
      { args: [''], expected: true, hidden: true, label: 'Empty string' },
      { args: ['(('], expected: false, hidden: true, label: 'Unclosed brackets' },
      { args: [']'], expected: false, hidden: true, label: 'Closing with nothing open' },
    ],
    hints: [
      'The most recent opening bracket must be the first one closed. Which data structure works as last in, first out?',
      'Use a stack. Push every opening bracket. When you meet a closing bracket, look at what is on top of the stack.',
      'Keep an object that maps each closing bracket to its opener. On a closer, pop the stack and compare. Remember the stack can be empty when you pop.',
      'After the loop the string is valid only if the stack is empty. Otherwise some brackets were never closed.',
    ],
    solution: 'function isValid(s) {\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  const stack = [];\n  for (const ch of s) {\n    if (ch in pairs) {\n      if (stack.pop() !== pairs[ch]) return false;\n    } else {\n      stack.push(ch);\n    }\n  }\n  return stack.length === 0;\n}\n',
    explain: 'The stack always holds the brackets that are still waiting to be closed, newest on top. A closer must match the top. If the stack is empty, pop returns undefined, which never matches, so that case is handled too.',
    complexity: 'Time O(n), space O(n)',
  },
  {
    id: 'max-subarray',
    title: 'Best Streak',
    difficulty: 'Medium',
    topic: 'Dynamic programming',
    fn: 'maxSubArray',
    statement: 'Given an array of integers, find the contiguous subarray with the largest sum and return that sum. The subarray must contain at least one number.',
    starter: 'function maxSubArray(nums) {\n  // Your code here\n}\n',
    tests: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, label: 'Mixed values' },
      { args: [[5, 4, -1, 7, 8]], expected: 23, label: 'Almost everything counts' },
      { args: [[1]], expected: 1, hidden: true, label: 'Single element' },
      { args: [[-3, -1, -2]], expected: -1, hidden: true, label: 'All negative' },
      { args: [[-2, -1]], expected: -1, hidden: true, label: 'Two negatives' },
    ],
    hints: [
      'Checking every start and end works but is slow. Think about what you can reuse as you walk left to right.',
      'At each position you choose: extend the best subarray that ended at the previous position, or start fresh here. When is starting fresh better?',
      'Track two numbers: the best sum of a subarray ending at this position, and the best sum seen anywhere so far. Update both at every step.',
      'Start both at nums[0], not 0, so all-negative arrays work. Then: current = Math.max(nums[i], current + nums[i]); best = Math.max(best, current).',
    ],
    solution: 'function maxSubArray(nums) {\n  let current = nums[0];\n  let best = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    current = Math.max(nums[i], current + nums[i]);\n    best = Math.max(best, current);\n  }\n  return best;\n}\n',
    explain: 'If the running sum becomes smaller than the next number alone, the old part only holds us back, so we restart. This idea is known as Kadane\'s algorithm.',
    complexity: 'Time O(n), space O(1)',
  },
  {
    id: 'longest-unique',
    title: 'Longest Unique Run',
    difficulty: 'Hard',
    topic: 'Sliding window',
    fn: 'lengthOfLongestSubstring',
    statement: 'Return the length of the longest substring that has no repeated characters.',
    starter: 'function lengthOfLongestSubstring(s) {\n  // Your code here\n}\n',
    tests: [
      { args: ['abcabcbb'], expected: 3, label: 'Repeats after three letters' },
      { args: ['bbbbb'], expected: 1, label: 'Same letter repeated' },
      { args: ['pwwkew'], expected: 3, hidden: true, label: 'Window must restart' },
      { args: [''], expected: 0, hidden: true, label: 'Empty string' },
      { args: ['dvdf'], expected: 3, hidden: true, label: 'Tricky restart' },
      { args: ['abba'], expected: 2, hidden: true, label: 'Stale index trap' },
    ],
    hints: [
      'Imagine a window over the string that must never contain a repeat. What has to change when a repeat shows up?',
      'Use a sliding window with two pointers. Grow the right side one character at a time and move the left side only when needed.',
      'Store the last index where each character was seen. If the current character was last seen inside the window, move the left edge just past that spot.',
      'Use a Map. When last.has(ch) and last.get(ch) >= left, set left = last.get(ch) + 1. Then last.set(ch, right) and update best with right - left + 1.',
    ],
    solution: 'function lengthOfLongestSubstring(s) {\n  const last = new Map();\n  let left = 0;\n  let best = 0;\n  for (let right = 0; right < s.length; right++) {\n    const ch = s[right];\n    if (last.has(ch) && last.get(ch) >= left) {\n      left = last.get(ch) + 1;\n    }\n    last.set(ch, right);\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}\n',
    explain: 'The window [left, right] always has unique characters. The check last.get(ch) >= left matters: a repeat that sits before the window is already outside it and must not move the left edge backwards.',
    complexity: 'Time O(n), space O(k) for k distinct characters',
  },
];

/* =====================================================================
   SAFE CODE RUNNER  (Web Worker + 3 second timeout)
   Student code never runs on the page itself, so an infinite loop
   cannot freeze the app.
   ===================================================================== */

const WORKER_SRC = `
self.onmessage = function (e) {
  var d = e.data, logs = [];
  var con = {
    log: function () {
      if (logs.length < 30) {
        logs.push(Array.prototype.map.call(arguments, function (a) {
          try { return typeof a === 'string' ? a : JSON.stringify(a); } catch (x) { return String(a); }
        }).join(' '));
      }
    }
  };
  var f;
  try {
    f = new Function('console', d.code + '\\nreturn typeof ' + d.fn + ' === "function" ? ' + d.fn + ' : undefined;')(con);
  } catch (err) {
    self.postMessage({ fatal: String(err), logs: logs });
    return;
  }
  if (!f) {
    self.postMessage({ fatal: 'Could not find a function named ' + d.fn + '. Keep the function name from the starter code.', logs: logs });
    return;
  }
  var results = [];
  for (var i = 0; i < d.tests.length; i++) {
    var t = d.tests[i];
    try {
      var got = f.apply(null, JSON.parse(JSON.stringify(t.args)));
      var gs = JSON.stringify(got);
      results.push({ pass: gs === JSON.stringify(t.expected), got: gs === undefined ? 'undefined' : gs });
    } catch (err) {
      results.push({ pass: false, error: String(err) });
    }
  }
  self.postMessage({ results: results, logs: logs });
};
`;

function runTests(code, prob) {
  return new Promise((resolve) => {
    let worker;
    let url;
    try {
      url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
      worker = new Worker(url);
    } catch (e) {
      resolve({ fatal: 'This browser blocked the code runner, so tests cannot run here.' });
      return;
    }
    const done = (r) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve(r);
    };
    const timer = setTimeout(() => done({ timedOut: true }), 3000);
    worker.onmessage = (e) => done(e.data);
    worker.onerror = (e) => done({ fatal: e.message || 'Unexpected error while running your code.' });
    worker.postMessage({
      code,
      fn: prob.fn,
      tests: prob.tests.map((t) => ({ args: t.args, expected: t.expected })),
    });
  });
}

/* =====================================================================
   HELPERS
   ===================================================================== */

const STORE_KEY = 'pp_code_mentor_v1';

function loadProgress() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
}

const fresh = (prob) => ({ code: prob.starter, hints: 0, attempts: 0, solved: false, stars: 0, peeked: false });

const callText = (prob, args) => `${prob.fn}(${args.map((a) => JSON.stringify(a)).join(', ')})`;

const starsFor = (hints, peeked) => (peeked ? 1 : hints === 0 ? 3 : hints <= 2 ? 2 : 1);

const DIFF = {
  Easy: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
  Medium: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
  Hard: 'bg-rose-500/10 text-rose-700 dark:text-rose-300',
};

function mentorFeedback(run, prob) {
  if (!run) return null;
  if (run.timedOut) {
    return { tone: 'warn', text: 'Your code ran for more than 3 seconds. Look for a loop that never ends, or work that repeats more than it needs to.' };
  }
  if (run.fatal) return { tone: 'error', text: run.fatal };
  const total = run.results.length;
  const passed = run.results.filter((r) => r.pass).length;
  if (passed === total) return { tone: 'ok', text: `All ${total} tests pass.` };
  const f = run.results.findIndex((r) => !r.pass);
  const t = prob.tests[f];
  const r = run.results[f];
  let detail;
  if (r.error) detail = `${callText(prob, t.args)} threw an error: ${r.error}.`;
  else if (t.hidden) detail = `A hidden test failed: "${t.label}". Think about what makes that kind of input special.`;
  else detail = `For ${callText(prob, t.args)} your function returned ${r.got}, but the expected result is ${JSON.stringify(t.expected)}.`;
  return { tone: 'warn', text: `${passed} of ${total} tests pass. ${detail}` };
}

/* =====================================================================
   UI PIECES
   ===================================================================== */

function Card({ children, className = '' }) {
  return (
    <div className={`rounded-[1.75rem] border border-[#BFDBFE]/60 bg-white p-5 shadow-[0_10px_40px_-20px_rgba(37,99,235,.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1E293B]/60 sm:p-6 ${className}`}>
      {children}
    </div>
  );
}

function Stars({ count, size = 'h-4 w-4' }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${count} of 3 stars`}>
      {[1, 2, 3].map((n) => (
        <Star key={n} className={`${size} ${n <= count ? 'fill-amber-400 text-amber-400' : 'text-[#1E3A8A]/20 dark:text-white/20'}`} />
      ))}
    </span>
  );
}

function CodeEditor({ value, onChange, onRun }) {
  const taRef = useRef(null);
  const gutterRef = useRef(null);
  const escaped = useRef(false);
  const lines = value.split('\n').length;

  const apply = (next, caret) => {
    onChange(next);
    requestAnimationFrame(() => {
      const t = taRef.current;
      if (t) { t.selectionStart = caret; t.selectionEnd = caret; }
    });
  };

  const onKeyDown = (e) => {
    const t = e.target;
    const s = t.selectionStart;
    const en = t.selectionEnd;

    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); onRun(); return; }

    if (e.key === 'Escape') { escaped.current = true; return; }

    if (e.key === 'Tab') {
      if (escaped.current) { escaped.current = false; return; }   // lets keyboard users leave the editor
      e.preventDefault();
      apply(value.slice(0, s) + '  ' + value.slice(en), s + 2);
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      const before = value.slice(0, s);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      const indent = line.match(/^\s*/)[0];
      const extra = /[{(\[]\s*$/.test(line) ? '  ' : '';
      apply(before + '\n' + indent + extra + value.slice(en), s + 1 + indent.length + extra.length);
    }
  };

  return (
    <div className="flex h-[360px] overflow-hidden rounded-2xl border border-[#1E3A8A]/30 bg-[#0B1220] shadow-inner">
      <div
        ref={gutterRef}
        aria-hidden="true"
        className="select-none overflow-hidden border-r border-white/10 py-4 pl-3 pr-3 text-right font-mono text-[13px] leading-6 text-slate-500"
      >
        {Array.from({ length: lines }, (_, i) => <div key={i}>{i + 1}</div>)}
      </div>
      <textarea
        ref={taRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => { escaped.current = false; }}
        onScroll={(e) => { if (gutterRef.current) gutterRef.current.scrollTop = e.target.scrollTop; }}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
        wrap="off"
        aria-label="Code editor"
        className="h-full w-full resize-none overflow-auto whitespace-pre bg-transparent p-4 font-mono text-[13px] leading-6 text-slate-100 caret-[#60A5FA] outline-none"
      />
    </div>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function CodeMentor() {
  const [progress, setProgress] = useState(loadProgress);
  const [activeId, setActiveId] = useState(() => {
    const saved = loadProgress();
    return (PROBLEMS.find((p) => !saved[p.id]?.solved) || PROBLEMS[0]).id;
  });
  const [run, setRun] = useState(null);
  const [running, setRunning] = useState(false);

  const prob = PROBLEMS.find((p) => p.id === activeId);
  const p = { ...fresh(prob), ...progress[prob.id] };

  useEffect(() => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch { /* storage unavailable */ }
  }, [progress]);

  const update = (id, patch) =>
    setProgress((all) => {
      const base = PROBLEMS.find((x) => x.id === id);
      return { ...all, [id]: { ...fresh(base), ...all[id], ...patch } };
    });

  const select = (id) => { setActiveId(id); setRun(null); };

  const execute = async () => {
    if (running) return;
    setRunning(true);
    const out = await runTests(p.code, prob);
    setRun(out);
    setRunning(false);

    const attempts = p.attempts + 1;
    const allPass = out.results && out.results.every((r) => r.pass);
    if (allPass && !p.solved) {
      update(prob.id, { attempts, solved: true, stars: starsFor(p.hints, p.peeked) });
    } else {
      update(prob.id, { attempts });
    }
  };

  const reset = () => { update(prob.id, { code: prob.starter }); setRun(null); };

  const nextHint = () => { if (p.hints < prob.hints.length) update(prob.id, { hints: p.hints + 1 }); };

  const solvedCount = PROBLEMS.filter((x) => progress[x.id]?.solved).length;
  const totalStars = PROBLEMS.reduce((sum, x) => sum + (progress[x.id]?.stars || 0), 0);
  const nextProblem = PROBLEMS.find((x) => x.id !== prob.id && !progress[x.id]?.solved);

  const feedback = useMemo(() => mentorFeedback(run, prob), [run, prob]);
  const passed = run?.results ? run.results.filter((r) => r.pass).length : 0;
  const showSolution = p.solved || p.peeked;
  const allHintsUsed = p.hints >= prob.hints.length;

  const toneClass = {
    ok: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200',
    warn: 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200',
    error: 'border-rose-500/30 bg-rose-500/10 text-rose-800 dark:text-rose-200',
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">
      {/* header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1E3A8A] dark:text-white sm:text-4xl">Code Mentor</h1>
          <p className="mt-2 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">
            Solve problems in JavaScript. Ask for hints one step at a time, and the fewer you need, the more stars you earn.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE]/70 bg-white px-4 py-2 text-xs font-bold text-[#1E3A8A] dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-white">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {solvedCount} of {PROBLEMS.length} solved
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE]/70 bg-white px-4 py-2 text-xs font-bold text-[#1E3A8A] dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-white">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {totalStars} of {PROBLEMS.length * 3}
          </span>
        </div>
      </div>

      {/* problem picker */}
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Problems">
        {PROBLEMS.map((x) => {
          const done = progress[x.id]?.solved;
          const active = x.id === activeId;
          return (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => select(x.id)}
              className={`flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-bold transition-all ${
                active
                  ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1E3A8A] shadow-[0_8px_24px_-12px_rgba(37,99,235,.6)] dark:text-white'
                  : 'border-[#BFDBFE]/70 bg-white text-[#1E3A8A]/70 hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-white/10 dark:bg-[#1E293B]/60 dark:text-[#BFDBFE]/70 dark:hover:text-white'
              }`}
            >
              {done ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <span className={`h-2 w-2 rounded-full ${x.difficulty === 'Easy' ? 'bg-emerald-500' : x.difficulty === 'Medium' ? 'bg-amber-500' : 'bg-rose-500'}`} />}
              {x.title}
            </button>
          );
        })}
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,440px)_minmax(0,1fr)]">
        {/* LEFT: problem + mentor */}
        <div className="space-y-5">
          <Card key={prob.id} className="animate-fade-in">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${DIFF[prob.difficulty]}`}>{prob.difficulty}</span>
              <span className="rounded-full bg-[#2563EB]/10 px-2.5 py-1 text-[11px] font-bold text-[#2563EB] dark:text-[#60A5FA]">{prob.topic}</span>
              {p.solved && <Stars count={p.stars} />}
            </div>
            <h2 className="mt-3 font-display text-xl font-extrabold text-[#1E3A8A] dark:text-white">{prob.title}</h2>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#1E3A8A]/75 dark:text-[#BFDBFE]/75">{prob.statement}</p>

            <p className="mt-5 text-[11px] font-extrabold uppercase tracking-widest text-[#1E3A8A]/55 dark:text-[#BFDBFE]/55">Examples</p>
            <div className="mt-2 space-y-2">
              {prob.tests.filter((t) => !t.hidden).slice(0, 2).map((t, i) => (
                <div key={i} className="rounded-xl bg-[#2563EB]/5 p-3 font-mono text-xs leading-relaxed text-[#1E3A8A] dark:bg-white/5 dark:text-[#BFDBFE]">
                  <div className="break-all">{callText(prob, t.args)}</div>
                  <div className="mt-1 break-all font-bold text-emerald-600 dark:text-emerald-300">returns {JSON.stringify(t.expected)}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#1E3A8A] text-white shadow-[0_8px_20px_-8px_rgba(37,99,235,.7)]">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-[#1E3A8A] dark:text-white">Your mentor</h3>
                <p className="text-xs font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                  {p.hints} of {prob.hints.length} hints used
                </p>
              </div>
              <div className="ml-auto flex gap-1" aria-hidden="true">
                {prob.hints.map((_, i) => (
                  <span key={i} className={`h-2 w-5 rounded-full transition-colors ${i < p.hints ? 'bg-[#2563EB]' : 'bg-[#DBEAFE] dark:bg-white/10'}`} />
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm font-medium leading-relaxed text-[#1E3A8A]/80 dark:text-[#BFDBFE]/80">
              {p.solved
                ? `You solved this with ${p.hints} hint${p.hints === 1 ? '' : 's'}. Check the walkthrough, then try the next one.`
                : p.attempts === 0
                ? 'Read the problem and try it on your own first. When you get stuck, ask for a hint and I will point you in the right direction without giving the answer away.'
                : 'Keep going. Read the test feedback carefully, it usually shows where your logic differs from what is expected.'}
            </p>

            {!p.solved && p.attempts >= 2 && p.hints === 0 && (
              <p className="mt-3 rounded-xl border border-[#2563EB]/30 bg-[#2563EB]/10 px-3.5 py-2.5 text-xs font-semibold text-[#1E3A8A] dark:text-[#BFDBFE]">
                You have tried a couple of times. A small nudge costs very little, so ask for one if you feel stuck.
              </p>
            )}

            {p.hints > 0 && (
              <ol className="mt-4 space-y-3">
                {prob.hints.slice(0, p.hints).map((h, i) => (
                  <li key={i} className="animate-fade-in flex gap-3 rounded-2xl border border-[#BFDBFE]/60 bg-[#F0F7FF] p-3.5 dark:border-white/10 dark:bg-[#0F172A]/50">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#2563EB] text-[11px] font-extrabold text-white">{i + 1}</span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-extrabold text-[#2563EB] dark:text-[#60A5FA]">{HINT_LEVELS[i]}</p>
                      <p className="mt-0.5 break-words text-sm font-medium leading-relaxed text-[#1E3A8A] dark:text-white">{h}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}

            <button
              type="button"
              onClick={nextHint}
              disabled={allHintsUsed}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#2563EB]/40 bg-[#2563EB]/10 py-2.5 text-sm font-bold text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-[#2563EB]/10 disabled:hover:text-[#2563EB] dark:text-[#60A5FA]"
            >
              <Lightbulb className="h-4 w-4" />
              {allHintsUsed ? 'No more hints' : `Get hint ${p.hints + 1} of ${prob.hints.length} (${HINT_LEVELS[p.hints]})`}
            </button>

            {!p.solved && !p.peeked && (
              <button
                type="button"
                disabled={!allHintsUsed}
                onClick={() => update(prob.id, { peeked: true })}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl py-2 text-xs font-bold text-[#1E3A8A]/60 transition-colors hover:bg-[#2563EB]/10 hover:text-[#2563EB] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent disabled:hover:text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 dark:hover:text-white dark:disabled:hover:text-[#BFDBFE]/60"
              >
                {allHintsUsed ? <Eye className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                {allHintsUsed ? 'Show the solution (limits this problem to 1 star)' : 'Solution unlocks after all hints'}
              </button>
            )}
          </Card>
        </div>

        {/* RIGHT: editor + results */}
        <div className="space-y-5">
          <Card>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h3 className="flex items-center gap-2 font-display text-base font-bold text-[#1E3A8A] dark:text-white">
                <Terminal className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" /> Your code
                <span className="rounded-md bg-[#2563EB]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#2563EB] dark:text-[#60A5FA]">JavaScript</span>
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-[#1E3A8A]/70 transition-colors hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-[#BFDBFE]/70 dark:hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
                <button
                  type="button"
                  onClick={execute}
                  disabled={running}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-5 py-2 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,.6)] transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 dark:from-[#60A5FA] dark:to-[#2563EB]"
                >
                  {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                  {running ? 'Running' : 'Run tests'}
                </button>
              </div>
            </div>

            <CodeEditor key={prob.id} value={p.code} onChange={(code) => update(prob.id, { code })} onRun={execute} />

            <p className="mt-2 text-[11px] font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50">
              Press Ctrl or Cmd + Enter to run. Tab inserts two spaces. Press Esc, then Tab, to leave the editor.
            </p>
          </Card>

          {p.solved && (
            <div className="animate-fade-in flex flex-col gap-4 rounded-[1.75rem] border border-emerald-500/30 bg-emerald-500/10 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-amber-500/15 text-amber-500">
                  <Trophy className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold text-[#1E3A8A] dark:text-white">Problem solved</p>
                  <div className="mt-1 flex items-center gap-2 text-xs font-semibold text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70">
                    <Stars count={p.stars} /> {p.hints} hint{p.hints === 1 ? '' : 's'} used, {p.attempts} run{p.attempts === 1 ? '' : 's'}
                  </div>
                </div>
              </div>
              {nextProblem && (
                <button
                  type="button"
                  onClick={() => select(nextProblem.id)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 dark:from-[#60A5FA] dark:to-[#2563EB]"
                >
                  Next: {nextProblem.title} <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          )}

          {(run || running) && (
            <Card className="animate-fade-in">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-[#1E3A8A] dark:text-white">Test results</h3>
                {run?.results && (
                  <span className="text-xs font-bold text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70">
                    {passed} of {run.results.length} passed
                  </span>
                )}
              </div>

              {feedback && (
                <p className={`mt-3 rounded-xl border px-3.5 py-2.5 text-sm font-semibold leading-relaxed ${toneClass[feedback.tone]}`} role="status">
                  {feedback.text}
                </p>
              )}

              {run?.results && (
                <ul className="mt-3 space-y-2">
                  {run.results.map((r, i) => {
                    const t = prob.tests[i];
                    return (
                      <li
                        key={i}
                        className={`flex items-start gap-3 rounded-xl border p-3 ${
                          r.pass ? 'border-emerald-500/25 bg-emerald-500/5' : 'border-rose-500/25 bg-rose-500/5'
                        }`}
                      >
                        {r.pass
                          ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          : <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />}
                        <div className="min-w-0 text-xs">
                          <p className="font-bold text-[#1E3A8A] dark:text-white">
                            {t.hidden ? `Hidden test: ${t.label}` : t.label}
                          </p>
                          {!t.hidden && (
                            <p className="mt-1 break-all font-mono text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70">{callText(prob, t.args)}</p>
                          )}
                          {!r.pass && !t.hidden && (
                            <p className="mt-1 break-all font-mono text-rose-600 dark:text-rose-300">
                              {r.error ? r.error : `expected ${JSON.stringify(t.expected)}, got ${r.got}`}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}

              {run?.logs?.length > 0 && (
                <div className="mt-3">
                  <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#1E3A8A]/55 dark:text-[#BFDBFE]/55">Console output</p>
                  <pre className="mt-1 max-h-32 overflow-auto rounded-xl bg-[#0B1220] p-3 font-mono text-xs text-slate-300">{run.logs.join('\n')}</pre>
                </div>
              )}
            </Card>
          )}

          {showSolution && (
            <Card className="animate-fade-in">
              <h3 className="font-display text-base font-bold text-[#1E3A8A] dark:text-white">Solution walkthrough</h3>
              <pre className="mt-3 overflow-auto rounded-2xl bg-[#0B1220] p-4 font-mono text-[13px] leading-6 text-slate-100">{prob.solution}</pre>
              <p className="mt-4 text-sm font-medium leading-relaxed text-[#1E3A8A]/80 dark:text-[#BFDBFE]/80">{prob.explain}</p>
              <p className="mt-3 inline-flex rounded-lg bg-[#2563EB]/10 px-3 py-1.5 text-xs font-bold text-[#2563EB] dark:text-[#60A5FA]">
                {prob.complexity}
              </p>
              {!p.solved && (
                <button
                  type="button"
                  onClick={() => update(prob.id, { code: prob.solution })}
                  className="mt-4 block text-xs font-bold text-[#1E3A8A]/60 underline-offset-2 hover:text-[#2563EB] hover:underline dark:text-[#BFDBFE]/60 dark:hover:text-white"
                >
                  Copy the solution into my editor
                </button>
              )}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}