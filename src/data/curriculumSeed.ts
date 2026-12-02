import type { Course, Exercise, Lesson } from '../types/academy';
import { HTML_FOUNDATIONS_LESSON } from './htmlFoundationsLesson';

export const PROGRAMMING_CATEGORIES = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'Python',
  'PHP',
  'Java',
  'C',
  'C++',
  'C#',
  'React',
  'Node.js',
  'SQL',
  'MySQL',
  'MongoDB',
  'Git & GitHub',
  'Web Development',
  'API Development',
  'Software Engineering',
  'Cybersecurity Fundamentals',
] as const;

export const LEARNING_LEVELS = [
  { level: 1 as const, label: 'Beginner' as const },
  { level: 2 as const, label: 'Elementary' as const },
  { level: 3 as const, label: 'Intermediate' as const },
  { level: 4 as const, label: 'Advanced' as const },
  { level: 5 as const, label: 'Professional' as const },
];

export const COURSE_IMAGES = {
  web: '/src/assets/images/course_web_architecture_1796181220556.jpg',
  python: '/src/assets/images/course_python_systems_1796181220550.jpg',
  security: '/src/assets/images/course_systems_security_1796181220638.jpg',
  hero: '/src/assets/images/hero_academy_workspace_1796181220254.jpg',
  avatar: '/src/assets/images/avatar_instructor_lead_1796181223863.jpg',
};

export interface ProjectTemplate {
  id: string;
  name: string;
  description: string;
  language: string;
  files: Array<{ path: string; name: string; type: 'file' | 'folder'; language: string; content: string }>;
}

export const PROJECT_TEMPLATES: ProjectTemplate[] = [
  {
    id: 'web-starter',
    name: 'HTML5 + CSS3 + JS Web App',
    description: 'Interactive multi-file frontend project with live preview.',
    language: 'html',
    files: [
      {
        path: 'index.html',
        name: 'index.html',
        type: 'file',
        language: 'html',
        content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Interactive Task Board</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <main class="container">
    <h1>Sprint Task Tracker</h1>
    <form id="task-form" class="row">
      <input id="task-input" type="text" placeholder="Add an engineering task..." required />
      <button type="submit">Add Task</button>
    </form>
    <ul id="task-list"></ul>
  </main>
  <script src="script.js"></script>
</body>
</html>`,
      },
      {
        path: 'style.css',
        name: 'style.css',
        type: 'file',
        language: 'css',
        content: `* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #0d1117;
  color: #f0f6fc;
  padding: 2rem;
}
.container {
  max-width: 560px;
  margin: 0 auto;
  background: #161b22;
  border: 1px solid #30363d;
  border-radius: 12px;
  padding: 1.5rem;
}
h1 { font-size: 1.25rem; margin-bottom: 1rem; }
.row { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
input {
  flex: 1;
  background: #0d1117;
  border: 1px solid #30363d;
  color: #f0f6fc;
  padding: 0.6rem 0.85rem;
  border-radius: 8px;
}
button {
  background: #2563eb;
  color: #fff;
  border: none;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}
ul { list-style: none; display: grid; gap: 0.5rem; }
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.65rem 0.85rem;
  background: #1c2128;
  border-radius: 8px;
}`,
      },
      {
        path: 'script.js',
        name: 'script.js',
        type: 'file',
        language: 'javascript',
        content: `const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

const tasks = ['Configure CI pipeline', 'Write unit tests'];

function render() {
  list.innerHTML = '';
  tasks.forEach((task, idx) => {
    const li = document.createElement('li');
    li.textContent = task;
    const btn = document.createElement('button');
    btn.textContent = 'Done';
    btn.onclick = () => {
      tasks.splice(idx, 1);
      render();
    };
    li.appendChild(btn);
    list.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!input.value.trim()) return;
  tasks.push(input.value.trim());
  input.value = '';
  console.log('Task added. Total:', tasks.length);
  render();
});

render();`,
      },
      {
        path: 'assets',
        name: 'assets',
        type: 'folder',
        language: 'plaintext',
        content: '',
      },
      {
        path: 'README.md',
        name: 'README.md',
        type: 'file',
        language: 'markdown',
        content: `# Sprint Task Tracker\n\nBuilt inside Code Master Academy VS Code Workspace.\n`,
      },
    ],
  },
  {
    id: 'python-cli',
    name: 'Python Algorithm & Data Pipeline',
    description: 'Isolated Python 3 workspace with test runner support.',
    language: 'python',
    files: [
      {
        path: 'main.py',
        name: 'main.py',
        type: 'file',
        language: 'python',
        content: `def fibonacci_sequence(n: int) -> list[int]:
    if n <= 0:
        return []
    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq[:n]

if __name__ == "__main__":
    result = fibonacci_sequence(10)
    print("Fibonacci(10):", result)
    print("Sum:", sum(result))`,
      },
      {
        path: 'README.md',
        name: 'README.md',
        type: 'file',
        language: 'markdown',
        content: `# Python Algorithm Workspace\n\nRun main.py directly inside the isolated Python 3 sandbox.\n`,
      },
    ],
  },
  {
    id: 'typescript-node',
    name: 'TypeScript Service Module',
    description: 'Strongly typed TypeScript project compiled via esbuild.',
    language: 'typescript',
    files: [
      {
        path: 'index.ts',
        name: 'index.ts',
        type: 'file',
        language: 'typescript',
        content: `interface CourseMetric {
  title: string;
  completed: number;
  total: number;
}

function calculateCompletion(metric: CourseMetric): string {
  const pct = Math.round((metric.completed / metric.total) * 100);
  return \`\${metric.title}: \${pct}% (\${metric.completed}/\${metric.total})\`;
}

const stats: CourseMetric[] = [
  { title: 'TypeScript Architecture', completed: 8, total: 10 },
  { title: 'API Security', completed: 5, total: 6 },
];

for (const item of stats) {
  console.log(calculateCompletion(item));
}`,
      },
      {
        path: 'package.json',
        name: 'package.json',
        type: 'file',
        language: 'json',
        content: `{\n  "name": "typescript-service",\n  "version": "1.0.0",\n  "type": "module"\n}`,
      },
    ],
  },
  {
    id: 'cpp-systems',
    name: 'C++17 Systems Lab',
    description: 'Compiled C++17 workspace using GCC/G++.',
    language: 'cpp',
    files: [
      {
        path: 'main.cpp',
        name: 'main.cpp',
        type: 'file',
        language: 'cpp',
        content: `#include <iostream>
#include <vector>
#include <numeric>

int main() {
    std::vector<int> latencyMs = {12, 18, 15, 22, 14};
    double avg = std::accumulate(latencyMs.begin(), latencyMs.end(), 0.0) / latencyMs.size();
    std::cout << "Samples: " << latencyMs.size() << "\\n";
    std::cout << "Average Latency: " << avg << " ms\\n";
    return 0;
}`,
      },
    ],
  },
];

function makeLesson(
  id: string,
  courseId: string,
  orderIndex: number,
  title: string,
  description: string,
  language: string,
  codeSnippet: string,
  expectedOutput: string,
  quizQuestion: { question: string; options: string[]; correctIndex: number; explanation: string }
): Lesson {
  return {
    id,
    courseId,
    orderIndex,
    title,
    description,
    durationMinutes: 15 + orderIndex * 5,
    published: true,
    objectives: [
      `Understand the core syntax and execution model behind ${title}`,
      `Write clean, maintainable ${language} code without common anti-patterns`,
      'Validate output directly inside the interactive sandbox',
    ],
    expectedOutput,
    commonMistakes: [
      `Forgetting boundary validation or edge-case handling in ${language}`,
      'Mutating shared state unintentionally instead of returning pure values',
      'Ignoring compiler or runtime warning messages before deploying',
    ],
    summary: `In this lesson you mastered ${title}, practiced writing production-ready ${language} syntax, and verified expected runtime behavior.`,
    blocks: [
      {
        id: `${id}-b1`,
        type: 'heading',
        title: 'Conceptual Foundation',
      },
      {
        id: `${id}-b2`,
        type: 'paragraph',
        content: `${description} Clean software engineering starts by making data flow explicit and predictable. Below is the canonical syntax pattern used in real production systems.`,
      },
      {
        id: `${id}-b3`,
        type: 'info',
        title: 'Architecture Note',
        content: `Always keep functions focused on a single responsibility and verify edge cases before committing code to GitHub.`,
      },
      {
        id: `${id}-b4`,
        type: 'code',
        title: 'Production Syntax Example',
        language,
        content: codeSnippet,
      },
      {
        id: `${id}-b5`,
        type: 'explanation',
        title: 'Line-by-Line Walkthrough',
        content: `1. Declarations establish explicit types and predictable initial state.\n2. Core logic transforms inputs deterministically.\n3. Output is emitted cleanly so automated tests and learners can verify behavior.`,
      },
      {
        id: `${id}-b6`,
        type: 'warning',
        title: 'Common Pitfall',
        content: `Avoid hardcoding magic constants or bypassing input checks—validate parameters at module boundaries.`,
      },
      {
        id: `${id}-b7`,
        type: 'exercise',
        title: 'Practical Coding Exercise',
        language,
        starterCode: codeSnippet,
        expectedOutput,
        content: `Modify or run the code below in the live sandbox so it produces the expected output cleanly.`,
      },
      {
        id: `${id}-b8`,
        type: 'quiz',
        title: 'Knowledge Check Quiz',
        questions: [quizQuestion],
      },
    ],
  };
}

export const SEED_COURSES: Course[] = [
  {
    id: 'course-html5-foundations',
    title: 'HTML5 Semantic Architecture',
    slug: 'html5-semantic-architecture',
    category: 'HTML5',
    language: 'html',
    level: 1,
    levelLabel: 'Beginner',
    description: 'Build accessible, standards-compliant web documents using semantic HTML5 elements, forms, and media structures.',
    introduction: 'Modern web engineering begins with semantic structure. Learn how browsers, screen readers, and search engines interpret landmarks, forms, and accessible DOM trees.',
    objectives: ['Structure pages with semantic landmarks', 'Build validated accessible HTML5 forms', 'Embed responsive media and metadata'],
    thumbnailUrl: COURSE_IMAGES.web,
    lessonCount: 3,
    estimatedHours: 8,
    published: true,
    featured: true,
    finalProjectTitle: 'Accessible Technical Documentation Portal',
    finalProjectDescription: 'Create a multi-section semantic HTML5 documentation site with landmark navigation and accessible forms.',
  },
  {
    id: 'course-css3-layouts',
    title: 'CSS3 Grid, Flexbox & Design Systems',
    slug: 'css3-grid-flexbox-design-systems',
    category: 'CSS3',
    language: 'css',
    level: 1,
    levelLabel: 'Beginner',
    description: 'Master responsive layouts with CSS Grid, Flexbox, custom properties, fluid typography, and modern dual-theme tokens.',
    introduction: 'Move beyond trial-and-error styling. Design deterministic layouts that adapt gracefully across mobile, tablet, and 1440px desktop viewports.',
    objectives: ['Construct 12-column responsive CSS Grids', 'Build token-driven light and dark themes', 'Optimize animations for 60fps compositing'],
    thumbnailUrl: COURSE_IMAGES.web,
    lessonCount: 2,
    estimatedHours: 8,
    published: true,
    featured: true,
    finalProjectTitle: 'Responsive SaaS Pricing & Grid System',
    finalProjectDescription: 'Implement a fluid CSS Grid layout with CSS variables for light and dark theme switching.',
  },
  {
    id: 'course-javascript-core',
    title: 'Modern JavaScript ES2025 Engineering',
    slug: 'modern-javascript-engineering',
    category: 'JavaScript',
    language: 'javascript',
    level: 2,
    levelLabel: 'Elementary',
    description: 'Master closures, async/await, event loop concurrency, DOM orchestration, and functional array transformations.',
    introduction: 'JavaScript powers both interactive interfaces and high-throughput servers. Learn how the V8 runtime schedules tasks, handles promises, and structures clean modules.',
    objectives: ['Master closures, scope, and prototypes', 'Handle async/await and Promise combinators', 'Build state-driven DOM applications'],
    thumbnailUrl: COURSE_IMAGES.web,
    lessonCount: 2,
    estimatedHours: 14,
    published: true,
    featured: true,
    finalProjectTitle: 'Async Data Fetcher & Cache Engine',
    finalProjectDescription: 'Build a concurrency-safe JavaScript utility with retry backoff and in-memory caching.',
  },
  {
    id: 'course-typescript-pro',
    title: 'TypeScript Type Systems & Architecture',
    slug: 'typescript-type-systems',
    category: 'TypeScript',
    language: 'typescript',
    level: 3,
    levelLabel: 'Intermediate',
    description: 'Eliminate entire classes of runtime bugs using generics, discriminated unions, type guards, and strict compiler contracts.',
    introduction: 'TypeScript turns architectural invariants into compile-time guarantees. Learn how senior engineers model complex domain states safely.',
    objectives: ['Model domain state with discriminated unions', 'Author reusable generic constraints', 'Enforce runtime validation with Zod schemas'],
    thumbnailUrl: COURSE_IMAGES.web,
    lessonCount: 2,
    estimatedHours: 12,
    published: true,
    featured: true,
    finalProjectTitle: 'Type-Safe Event Bus & State Machine',
    finalProjectDescription: 'Design a strictly typed event dispatcher with compile-time payload inference.',
  },
  {
    id: 'course-python-mastery',
    title: 'Python Engineering & Algorithms',
    slug: 'python-engineering-algorithms',
    category: 'Python',
    language: 'python',
    level: 2,
    levelLabel: 'Elementary',
    description: 'Write idiomatic Python 3 for automation, data structures, algorithmic problem solving, and backend services.',
    introduction: 'Python pairs expressive syntax with an unmatched ecosystem. Build solid foundations in data structures, comprehensions, decorators, and testing.',
    objectives: ['Implement core data structures and algorithms', 'Use generators, decorators, and type hints', 'Process structured JSON and file pipelines'],
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 2,
    estimatedHours: 16,
    published: true,
    featured: true,
    finalProjectTitle: 'Automated Log Analyzer CLI',
    finalProjectDescription: 'Parse and summarize structured server metrics using Python generators and dataclasses.',
  },
  {
    id: 'course-php-backend',
    title: 'Modern PHP 8 Backend Development',
    slug: 'modern-php-8-backend',
    category: 'PHP',
    language: 'php',
    level: 2,
    levelLabel: 'Elementary',
    description: 'Build typed object-oriented PHP 8 applications, REST controllers, Composer packages, and PDO database layers.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 10,
    published: true,
  },
  {
    id: 'course-java-enterprise',
    title: 'Java Object-Oriented Systems',
    slug: 'java-object-oriented-systems',
    category: 'Java',
    language: 'java',
    level: 3,
    levelLabel: 'Intermediate',
    description: 'Design strongly typed concurrent Java applications using interfaces, streams, generics, and clean service layers.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 18,
    published: true,
  },
  {
    id: 'course-c-systems',
    title: 'C Systems & Memory Architecture',
    slug: 'c-systems-memory-architecture',
    category: 'C',
    language: 'c',
    level: 3,
    levelLabel: 'Intermediate',
    description: 'Understand pointers, stack vs heap allocation, structs, bitwise operations, and systems-level performance in C.',
    thumbnailUrl: COURSE_IMAGES.security,
    lessonCount: 1,
    estimatedHours: 16,
    published: true,
  },
  {
    id: 'course-cpp-performance',
    title: 'Modern C++17 & STL Engineering',
    slug: 'modern-cpp-stl-engineering',
    category: 'C++',
    language: 'cpp',
    level: 4,
    levelLabel: 'Advanced',
    description: 'Master RAII, smart pointers, move semantics, templates, and high-performance STL containers in C++17.',
    thumbnailUrl: COURSE_IMAGES.security,
    lessonCount: 1,
    estimatedHours: 20,
    published: true,
  },
  {
    id: 'course-csharp-dotnet',
    title: 'C# & .NET Clean Architecture',
    slug: 'csharp-dotnet-architecture',
    category: 'C#',
    language: 'csharp',
    level: 3,
    levelLabel: 'Intermediate',
    description: 'Build scalable C# applications with LINQ, async tasks, dependency injection, and strongly typed domain models.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 14,
    published: true,
  },
  {
    id: 'course-react-architecture',
    title: 'React 19 Component Architecture',
    slug: 'react-19-component-architecture',
    category: 'React',
    language: 'typescript',
    level: 3,
    levelLabel: 'Intermediate',
    description: 'Architect modular React apps using custom hooks, context isolation, code splitting, and accessible UI patterns.',
    thumbnailUrl: COURSE_IMAGES.web,
    lessonCount: 1,
    estimatedHours: 15,
    published: true,
    featured: true,
  },
  {
    id: 'course-nodejs-runtime',
    title: 'Node.js Event Loop & Express Services',
    slug: 'nodejs-express-services',
    category: 'Node.js',
    language: 'javascript',
    level: 3,
    levelLabel: 'Intermediate',
    description: 'Build production HTTP servers, middleware pipelines, streams, and worker-isolated tasks in Node.js.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 12,
    published: true,
  },
  {
    id: 'course-sql-analytics',
    title: 'SQL Relational Querying & Modeling',
    slug: 'sql-relational-querying',
    category: 'SQL',
    language: 'sql',
    level: 2,
    levelLabel: 'Elementary',
    description: 'Write complex joins, window functions, CTEs, and normalized schemas for analytical and transactional workloads.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 10,
    published: true,
  },
  {
    id: 'course-mysql-admin',
    title: 'MySQL Indexing & Query Optimization',
    slug: 'mysql-indexing-optimization',
    category: 'MySQL',
    language: 'sql',
    level: 3,
    levelLabel: 'Intermediate',
    description: 'Optimize B-Tree indexes, execution plans, transactions, and InnoDB locking strategies in MySQL.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 9,
    published: true,
  },
  {
    id: 'course-mongodb-nosql',
    title: 'MongoDB Document Modeling & Pipelines',
    slug: 'mongodb-document-modeling',
    category: 'MongoDB',
    language: 'javascript',
    level: 3,
    levelLabel: 'Intermediate',
    description: 'Model flexible document schemas, compound indexes, and multi-stage aggregation pipelines in MongoDB.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 9,
    published: true,
  },
  {
    id: 'course-git-github',
    title: 'Git Internals & GitHub Collaboration',
    slug: 'git-internals-github',
    category: 'Git & GitHub',
    language: 'plaintext',
    level: 1,
    levelLabel: 'Beginner',
    description: 'Master commits, branching, rebasing, pull requests, conflict resolution, and automated repository sync workflows.',
    thumbnailUrl: COURSE_IMAGES.web,
    lessonCount: 1,
    estimatedHours: 6,
    published: true,
  },
  {
    id: 'course-web-fullstack',
    title: 'Full-Stack Web Engineering',
    slug: 'full-stack-web-engineering',
    category: 'Web Development',
    language: 'typescript',
    level: 4,
    levelLabel: 'Advanced',
    description: 'Connect frontend state, RESTful APIs, authentication tokens, caching, and deployment pipelines end-to-end.',
    thumbnailUrl: COURSE_IMAGES.web,
    lessonCount: 1,
    estimatedHours: 22,
    published: true,
  },
  {
    id: 'course-api-design',
    title: 'REST & GraphQL API Design',
    slug: 'rest-graphql-api-design',
    category: 'API Development',
    language: 'typescript',
    level: 4,
    levelLabel: 'Advanced',
    description: 'Design versioned, rate-limited, idempotent APIs with OpenAPI contracts, Bearer auth, and structured error envelopes.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 14,
    published: true,
  },
  {
    id: 'course-software-engineering',
    title: 'Software Architecture & Design Patterns',
    slug: 'software-architecture-patterns',
    category: 'Software Engineering',
    language: 'typescript',
    level: 5,
    levelLabel: 'Professional',
    description: 'Apply domain-driven design, clean architecture boundaries, SOLID principles, observability, and automated testing.',
    thumbnailUrl: COURSE_IMAGES.security,
    lessonCount: 1,
    estimatedHours: 24,
    published: true,
  },
  {
    id: 'course-cybersecurity',
    title: 'Cybersecurity & AppSec Fundamentals',
    slug: 'cybersecurity-appsec-fundamentals',
    category: 'Cybersecurity Fundamentals',
    language: 'python',
    level: 5,
    levelLabel: 'Professional',
    description: 'Defend web and API systems against XSS, injection, SSRF, broken access control, and cryptographic misconfigurations.',
    thumbnailUrl: COURSE_IMAGES.security,
    lessonCount: 1,
    estimatedHours: 18,
    published: true,
    featured: true,
  },
];

export const SEED_LESSONS: Record<string, Lesson[]> = {
  'course-html5-foundations': [
    HTML_FOUNDATIONS_LESSON,
    makeLesson(
      'lesson-html5-1',
      'course-html5-foundations',
      1,
      'Semantic Landmarks & Document Tree',
      'Use header, main, nav, article, and footer elements to build meaningful, screen-reader-friendly HTML5 pages.',
      'html',
      `<!DOCTYPE html>
<html lang="en">
<body>
  <header><h1>Academy Docs</h1></header>
  <main>
    <article>
      <h2>Why Semantics Matter</h2>
      <p>Screen readers navigate landmarks directly.</p>
    </article>
  </main>
</body>
</html>`,
      'Academy Docs\nWhy Semantics Matter\nScreen readers navigate landmarks directly.',
      {
        question: 'Which HTML5 element identifies the dominant primary content of a document?',
        options: ['<section>', '<main>', '<div class="content">', '<aside>'],
        correctIndex: 1,
        explanation: 'The <main> element uniquely identifies the dominant content of the <body> for assistive technologies.',
      }
    ),
    makeLesson(
      'lesson-html5-2',
      'course-html5-foundations',
      2,
      'Accessible Forms & Native Validation',
      'Connect labels to inputs, enforce native HTML5 constraints, and group fields semantically.',
      'html',
      `<form>
  <label for="email">Developer Email</label>
  <input id="email" type="email" required placeholder="dev@academy.io" />
  <button type="submit">Register</button>
</form>`,
      'Developer Email input with built-in email format validation.',
      {
        question: 'Which attribute binds a <label> explicitly to an <input> element?',
        options: ['name', 'for matching input id', 'aria-role', 'placeholder'],
        correctIndex: 1,
        explanation: 'Matching the label "for" attribute to the input "id" ensures clicking the label focuses the input and announces it to screen readers.',
      }
    ),
  ],
  'course-css3-layouts': [
    makeLesson(
      'lesson-css3-1',
      'course-css3-layouts',
      1,
      'CSS Grid Architecture & Fluid Tracks',
      'Construct adaptive multi-column grids using repeat(auto-fit, minmax()) without brittle media query hacks.',
      'css',
      `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
}`,
      'Responsive cards that wrap automatically when columns fall below 240px.',
      {
        question: 'What does 1fr represent in CSS Grid?',
        options: ['1 pixel frame', 'One fraction of remaining available space', 'Fixed 1rem width', '1% of viewport width'],
        correctIndex: 1,
        explanation: 'The fr unit distributes remaining free space proportionally across grid tracks.',
      }
    ),
    makeLesson(
      'lesson-css3-2',
      'course-css3-layouts',
      2,
      'CSS Custom Properties & Theme Tokens',
      'Structure light and dark design tokens cleanly using :root variables.',
      'css',
      `:root {
  --surface: #0d1117;
  --text: #f0f6fc;
  --accent: #3b82f6;
}
.panel {
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--accent);
}`,
      'Consistent dark-mode surface styling driven by CSS custom properties.',
      {
        question: 'Why are CSS custom properties preferred over static hex values for theming?',
        options: ['They run faster than HTML', 'They cascade and update dynamically at runtime', 'They bypass browser caching', 'They compress images automatically'],
        correctIndex: 1,
        explanation: 'CSS variables inherit through the DOM and let themes switch instantly without rewriting component styles.',
      }
    ),
  ],
  'course-javascript-core': [
    makeLesson(
      'lesson-js-1',
      'course-javascript-core',
      1,
      'Closures, Lexical Scope & Pure Functions',
      'Understand how functions retain access to outer lexical environments and compose clean utilities.',
      'javascript',
      `function createCounter(initial = 0) {
  let count = initial;
  return {
    increment() {
      count += 1;
      return count;
    },
    value() {
      return count;
    },
  };
}

const counter = createCounter(10);
console.log(counter.increment());
console.log(counter.increment());`,
      '11\n12',
      {
        question: 'What enables an inner function to keep accessing variables from an outer function after it returns?',
        options: ['Hoisting', 'Lexical closure', 'Event bubbling', 'Strict mode'],
        correctIndex: 1,
        explanation: 'A closure bundles a function together with references to its surrounding lexical environment.',
      }
    ),
    makeLesson(
      'lesson-js-2',
      'course-javascript-core',
      2,
      'Async/Await & Concurrency Control',
      'Coordinate concurrent asynchronous tasks safely using Promise.all and structured try/catch.',
      'javascript',
      `async function fetchStep(name, ms) {
  return new Promise((resolve) => setTimeout(() => resolve(\`\${name} ready\`), ms));
}

async function main() {
  const results = await Promise.all([
    fetchStep('Auth', 20),
    fetchStep('Curriculum', 10),
  ]);
  console.log(results.join(' | '));
}

main();`,
      'Auth ready | Curriculum ready',
      {
        question: 'How does Promise.all behave when one of the input promises rejects?',
        options: ['It ignores the rejection', 'It immediately rejects with that error', 'It retries three times', 'It returns undefined for all items'],
        correctIndex: 1,
        explanation: 'Promise.all fails fast: if any promise rejects, the returned promise immediately rejects with that reason.',
      }
    ),
  ],
  'course-typescript-pro': [
    makeLesson(
      'lesson-ts-1',
      'course-typescript-pro',
      1,
      'Discriminated Unions & Exhaustive Checks',
      'Model state transitions cleanly so invalid states become unrepresentable at compile time.',
      'typescript',
      `type ExecutionState =
  | { status: 'idle' }
  | { status: 'running'; startedAt: number }
  | { status: 'success'; output: string }
  | { status: 'error'; message: string };

function formatState(state: ExecutionState): string {
  switch (state.status) {
    case 'idle': return 'Ready';
    case 'running': return \`Running since \${state.startedAt}\`;
    case 'success': return \`Output: \${state.output}\`;
    case 'error': return \`Error: \${state.message}\`;
  }
}

console.log(formatState({ status: 'success', output: 'All tests passed' }));`,
      'Output: All tests passed',
      {
        question: 'What makes a union type a "discriminated union" in TypeScript?',
        options: ['Every member shares a common literal discriminant property', 'It uses the any keyword', 'It extends Array', 'It disables strictNullChecks'],
        correctIndex: 0,
        explanation: 'A shared literal property (like status) lets TypeScript narrow the exact object shape inside switch/if branches.',
      }
    ),
  ],
  'course-python-mastery': [
    makeLesson(
      'lesson-py-1',
      'course-python-mastery',
      1,
      'Comprehensions, Dictionaries & Frequency Maps',
      'Analyze datasets concisely in Python 3 using dictionary comprehensions and idiomatic iteration.',
      'python',
      `languages = ["python", "typescript", "python", "rust", "typescript", "python"]
counts = {}
for lang in languages:
    counts[lang] = counts.get(lang, 0) + 1

top = sorted(counts.items(), key=lambda item: item[1], reverse=True)
for name, total in top:
    print(f"{name}: {total}")`,
      'python: 3\ntypescript: 2\nrust: 1',
      {
        question: 'Why is counts.get(key, 0) preferred over counts[key] when counting items?',
        options: ['It sorts keys automatically', 'It avoids KeyError by returning a default value when missing', 'It saves memory on integers', 'It converts strings to tuples'],
        correctIndex: 1,
        explanation: 'dict.get(key, default) safely returns the fallback when the key is absent instead of raising KeyError.',
      }
    ),
    makeLesson(
      'lesson-py-2',
      'course-python-mastery',
      2,
      'Algorithmic Binary Search & Complexity',
      'Implement O(log n) binary search on sorted sequences cleanly without off-by-one defects.',
      'python',
      `def binary_search(nums: list[int], target: int) -> int:
    low, high = 0, len(nums) - 1
    while low <= high:
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1

arr = [4, 11, 19, 25, 42, 68, 91]
print("Index of 42:", binary_search(arr, 42))`,
      'Index of 42: 4',
      {
        question: 'What is the worst-case time complexity of binary search on a sorted list of N elements?',
        options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
        correctIndex: 1,
        explanation: 'Binary search halves the remaining search interval on every comparison, yielding O(log N) complexity.',
      }
    ),
  ],
};

// Automatically generate a rich starter lesson for any remaining course in SEED_COURSES
for (const course of SEED_COURSES) {
  if (!SEED_LESSONS[course.id]) {
    const sampleByLang: Record<string, { code: string; out: string }> = {
      php: {
        code: `<?php\n$scores = [85, 92, 98];\n$avg = array_sum($scores) / count($scores);\necho "Average Score: " . round($avg, 2) . "\\n";`,
        out: 'Average Score: 91.67',
      },
      java: {
        code: `public class Main {\n  public static void main(String[] args) {\n    int[] levels = {1, 2, 3, 4, 5};\n    System.out.println("Academy Levels: " + levels.length);\n  }\n}`,
        out: 'Academy Levels: 5',
      },
      c: {
        code: `#include <stdio.h>\nint main() {\n  int total = 0;\n  for (int i = 1; i <= 5; i++) total += i;\n  printf("Sum 1..5 = %d\\n", total);\n  return 0;\n}`,
        out: 'Sum 1..5 = 15',
      },
      cpp: {
        code: `#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> v = {10, 20, 30};\n  std::cout << "Vector size: " << v.size() << "\\n";\n  return 0;\n}`,
        out: 'Vector size: 3',
      },
      csharp: {
        code: `using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine("C# Clean Architecture Ready");\n  }\n}`,
        out: 'C# Clean Architecture Ready',
      },
      sql: {
        code: `SELECT category, COUNT(*) AS total_courses\nFROM courses\nWHERE published = TRUE\nGROUP BY category\nORDER BY total_courses DESC;`,
        out: 'Aggregated course counts ordered by category.',
      },
      typescript: {
        code: `const moduleName: string = "${course.category}";\nconsole.log(\`Module initialized: \${moduleName}\`);`,
        out: `Module initialized: ${course.category}`,
      },
      javascript: {
        code: `const topic = "${course.category}";\nconsole.log("Mastering:", topic);`,
        out: `Mastering: ${course.category}`,
      },
      python: {
        code: `topic = "${course.category}"\nprint(f"Security & engineering check passed for {topic}")`,
        out: `Security & engineering check passed for ${course.category}`,
      },
      plaintext: {
        code: `git init\ngit add .\ngit commit -m "Initialize ${course.title}"\ngit push -u origin main`,
        out: `[main (root-commit)] Initialize ${course.title}`,
      },
    };
    const sample = sampleByLang[course.language] || sampleByLang.javascript;
    SEED_LESSONS[course.id] = [
      makeLesson(
        `lesson-${course.id}-1`,
        course.id,
        1,
        `${course.category} Core Principles`,
        course.description,
        course.language,
        sample.code,
        sample.out,
        {
          question: `What is a primary engineering goal when working with ${course.category}?`,
          options: [
            'Write predictable, testable, and secure code',
            'Skip input validation to save lines of code',
            'Keep all secrets hardcoded inside frontend components',
            'Ignore compiler and linter warnings',
          ],
          correctIndex: 0,
          explanation: 'Predictable, testable, and secure architecture prevents regressions and protects production systems.',
        }
      ),
    ];
  }
}

export const SEED_EXERCISES: Exercise[] = [
  {
    id: 'ex-py-palindrome',
    courseId: 'course-python-mastery',
    lessonId: 'lesson-py-1',
    title: 'Palindrome Normalizer',
    description: 'Write a Python function is_palindrome(text) that ignores case and spaces and prints True for "Never odd or even".',
    language: 'python',
    difficulty: 'Elementary',
    points: 50,
    timeLimitMs: 3000,
    starterCode: `def is_palindrome(text: str) -> bool:
    cleaned = "".join(ch.lower() for ch in text if ch.isalnum())
    return cleaned == cleaned[::-1]

print(is_palindrome("Never odd or even"))`,
    expectedOutput: 'True',
    published: true,
  },
  {
    id: 'ex-js-dedupe',
    courseId: 'course-javascript-core',
    lessonId: 'lesson-js-1',
    title: 'Unique Sorted Array',
    description: 'Return unique sorted numbers from [5, 2, 8, 2, 5, 1] and print them as JSON.',
    language: 'javascript',
    difficulty: 'Beginner',
    points: 40,
    timeLimitMs: 3000,
    starterCode: `const input = [5, 2, 8, 2, 5, 1];
const uniqueSorted = [...new Set(input)].sort((a, b) => a - b);
console.log(JSON.stringify(uniqueSorted));`,
    expectedOutput: '[1,2,5,8]',
    published: true,
  },
  {
    id: 'ex-cpp-factorial',
    courseId: 'course-cpp-performance',
    title: 'Iterative Factorial in C++17',
    description: 'Compute 6! using an iterative loop in C++17 and print the result.',
    language: 'cpp',
    difficulty: 'Intermediate',
    points: 75,
    timeLimitMs: 3000,
    starterCode: `#include <iostream>
int main() {
    long long fact = 1;
    for (int i = 2; i <= 6; ++i) fact *= i;
    std::cout << fact << std::endl;
    return 0;
}`,
    expectedOutput: '720',
    published: true,
  },
  {
    id: 'ex-c-sum-array',
    courseId: 'course-c-systems',
    title: 'Pointer Array Accumulator',
    description: 'Sum the integers {3, 6, 9, 12} in C and print the total.',
    language: 'c',
    difficulty: 'Intermediate',
    points: 60,
    timeLimitMs: 3000,
    starterCode: `#include <stdio.h>
int main() {
    int nums[] = {3, 6, 9, 12};
    int sum = 0;
    for (int i = 0; i < 4; i++) sum += *(nums + i);
    printf("%d\\n", sum);
    return 0;
}`,
    expectedOutput: '30',
    published: true,
  },
];
