import type { Course, Exercise, Lesson } from '../types/academy';
import { HTML_FOUNDATIONS_LESSON } from './htmlFoundationsLesson';
import { SEMANTIC_LANDMARKS_LESSON } from './semanticLandmarksLesson';
import { ACCESSIBLE_FORMS_LESSON } from './accessibleFormsLesson';
import { CSS_GRID_LESSON } from './cssGridLesson';
import { CSS_CUSTOM_PROPERTIES_LESSON } from './cssCustomPropertiesLesson';
import { CLOSURES_LEXICAL_SCOPE_LESSON } from './closuresLexicalScopeLesson';
import { ASYNC_AWAIT_CONCURRENCY_LESSON } from './asyncAwaitConcurrencyLesson';
import { GIT_GITHUB_LESSON } from './gitGithubLesson';
import { PHP_BACKEND_LESSONS } from './phpCoreLesson';
import { PYTHON_COMPREHENSIONS_LESSON } from './pythonComprehensionsLesson';
import { PYTHON_BINARY_SEARCH_LESSON } from './pythonBinarySearchLesson';
import { SQL_CORE_LESSON } from './sqlCoreLesson';
import { C_SYSTEMS_LESSON } from './cSystemsLesson';
import { CSHARP_DOTNET_LESSON } from './csharpDotnetLesson';
import { DART_CORE_LESSON } from './dartCoreLesson';
import { FLUTTER_SIDEKICK_LESSON } from './flutterSidekickLesson';
import { UXUI_FIGMA_LESSON } from './uxuiFigmaLesson';

export const PROGRAMMING_CATEGORIES = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'TypeScript',
  'Python',
  'Dart',
  'UX/UI Design',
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
  dart: '/src/assets/images/course_dart_flutter_1796610298142.jpg',
  flutterSidekick: '/src/assets/images/course_flutter_sidekick_1796632499806.jpg',
  uxuiFigma: '/src/assets/images/course_uxui_figma_1796634888574.jpg',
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
  {
    id: 'dart-cli',
    name: 'Dart 3 OOP & Clean CLI Architecture',
    description: 'Multi-file Dart 3 workspace with lib models, unit tests, pubspec.yaml, and live Dart CLI terminal.',
    language: 'dart',
    files: [
      {
        path: 'bin/main.dart',
        name: 'main.dart',
        type: 'file',
        language: 'dart',
        content: `import '../lib/student_manager.dart';

void main() {
  var manager = StudentManager();
  manager.addStudent(Student(id: 1, name: 'Dara', scores: [90, 85, 95]));
  manager.addStudent(Student(id: 2, name: 'Sokha', scores: [75, 80, 78]));

  manager.showAll();
  print('Top student lookup: \${manager.findById(1)?.name ?? "None"}');
}`,
      },
      {
        path: 'lib/student_manager.dart',
        name: 'student_manager.dart',
        type: 'file',
        language: 'dart',
        content: `class Student {
  final int id;
  final String name;
  List<double> scores;

  Student({required this.id, required this.name, required this.scores});

  double get average {
    if (scores.isEmpty) return 0;
    return scores.reduce((a, b) => a + b) / scores.length;
  }

  String get grade => switch (average) {
        >= 90 => 'A',
        >= 80 => 'B',
        >= 70 => 'C',
        >= 60 => 'D',
        _ => 'F',
      };

  @override
  String toString() =>
      'ID: $id | $name | Avg: \${average.toStringAsFixed(2)} | Grade: $grade';
}

class StudentManager {
  final List<Student> _students = [];

  void addStudent(Student student) => _students.add(student);

  Student? findById(int id) {
    for (var s in _students) {
      if (s.id == id) return s;
    }
    return null;
  }

  bool deleteStudent(int id) {
    var before = _students.length;
    _students.removeWhere((s) => s.id == id);
    return _students.length < before;
  }

  void showAll() {
    for (var s in _students) {
      print(s);
    }
  }
}`,
      },
      {
        path: 'test/student_test.dart',
        name: 'student_test.dart',
        type: 'file',
        language: 'dart',
        content: `import 'package:test/test.dart';
import '../lib/student_manager.dart';

void main() {
  test('computes average and grade A correctly', () {
    var s = Student(id: 1, name: 'Dara', scores: [90, 85, 95]);
    expect(s.average, equals(90));
    expect(s.grade, equals('A'));
  });
}`,
      },
      {
        path: 'pubspec.yaml',
        name: 'pubspec.yaml',
        type: 'file',
        language: 'yaml',
        content: `name: dart_clean_app\ndescription: Modular Dart 3 Clean CLI workspace\nversion: 1.0.0\nenvironment:\n  sdk: ^3.5.0\ndev_dependencies:\n  test: ^1.25.0\n`,
      },
      {
        path: 'README.md',
        name: 'README.md',
        type: 'file',
        language: 'markdown',
        content: `# Dart 3 Clean CLI Workspace\n\nRun \`dart run bin/main.dart\`, \`dart analyze\`, \`dart format .\`, or \`dart pub get\` in the VS Code Terminal.\n`,
      },
    ],
  },
  {
    id: 'flutter-sidekick-workspace',
    name: 'Flutter Sidekick & FVM Multi-Project Workspace',
    description: 'Full Flutter Sidekick / FVM Dart 3 workspace with .fvmrc, .vscode/settings.json, pubspec.yaml, and interactive fvm/flutter CLI.',
    language: 'dart',
    files: [
      {
        path: '.fvmrc',
        name: '.fvmrc',
        type: 'file',
        language: 'json',
        content: `{
  "flutter": "3.24.5",
  "flavors": {
    "dev": "3.24.5",
    "prod": "3.27.4"
  }
}
`,
      },
      {
        path: '.vscode/settings.json',
        name: 'settings.json',
        type: 'file',
        language: 'json',
        content: `{
  "dart.flutterSdkPath": ".fvm/flutter_sdk",
  "files.watcherExclude": {
    "**/.fvm": true
  }
}
`,
      },
      {
        path: '.gitignore',
        name: '.gitignore',
        type: 'file',
        language: 'plaintext',
        content: `.fvm/flutter_sdk\n.fvm/versions/\nbuild/\n.dart_tool/\n`,
      },
      {
        path: 'bin/main.dart',
        name: 'main.dart',
        type: 'file',
        language: 'dart',
        content: `import '../lib/sidekick_manager.dart';

void main() {
  var manager = SidekickWorkspaceManager();
  manager.registerProject('project_one', '3.19.6', '3.3.4');
  manager.registerProject('project_two', '3.24.5', '3.5.4');
  manager.registerProject('project_three', '3.27.4', '3.6.2');

  manager.printStatus();
}`,
      },
      {
        path: 'lib/sidekick_manager.dart',
        name: 'sidekick_manager.dart',
        type: 'file',
        language: 'dart',
        content: `class ManagedFlutterProject {
  final String name;
  final String flutterVersion;
  final String dartSdk;

  ManagedFlutterProject(this.name, this.flutterVersion, this.dartSdk);

  @override
  String toString() => '$name -> Flutter $flutterVersion (Dart $dartSdk)';
}

class SidekickWorkspaceManager {
  final List<ManagedFlutterProject> _projects = [];

  void registerProject(String name, String flutterVersion, String dartSdk) {
    _projects.add(ManagedFlutterProject(name, flutterVersion, dartSdk));
  }

  void printStatus() {
    print('Flutter Sidekick & FVM Workspace Ready');
    for (var proj in _projects) {
      print('  $proj');
    }
  }
}`,
      },
      {
        path: 'test/sidekick_test.dart',
        name: 'sidekick_test.dart',
        type: 'file',
        language: 'dart',
        content: `import 'package:test/test.dart';
import '../lib/sidekick_manager.dart';

void main() {
  test('formats pinned Flutter and Dart SDK versions', () {
    var p = ManagedFlutterProject('project_two', '3.24.5', '3.5.4');
    expect(p.toString(), equals('project_two -> Flutter 3.24.5 (Dart 3.5.4)'));
  });
}`,
      },
      {
        path: 'pubspec.yaml',
        name: 'pubspec.yaml',
        type: 'file',
        language: 'yaml',
        content: `name: sidekick_fvm_workspace
description: Multi-version Flutter Sidekick & FVM Dart 3 workspace
version: 1.0.0
environment:
  sdk: ^3.5.0
dependencies:
  fvm: ^3.2.1
dev_dependencies:
  test: ^1.25.0
`,
      },
      {
        path: 'README.md',
        name: 'README.md',
        type: 'file',
        language: 'markdown',
        content: `# Flutter Sidekick & FVM Workspace

Try these live commands in the VS Code Integrated Terminal:
- \`fvm list\`
- \`fvm use 3.27.4\`
- \`fvm flutter --version\`
- \`fvm flutter doctor\`
- \`fvm flutter pub get\`
- \`fvm flutter run\`
- \`fvm flutter build apk\`
- \`dart run bin/main.dart\`
`,
      },
    ],
  },
  {
    id: 'shopapp-uxui-figma',
    name: 'ShopApp UX/UI Design System & Prototype (Figma)',
    description: '11-screen E-Commerce UX/UI design system with Design Tokens, Light/Dark variables, interactive prototype, and .fig.json spec.',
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
  <title>ShopApp UX/UI Prototype</title>
  <link rel="stylesheet" href="tokens.css" />
</head>
<body>
  <div class="studio-bar">
    <span>ShopApp UX/UI Prototype (390x844)</span>
    <button id="themeToggle" class="btn-outline">Toggle Dark Mode</button>
  </div>
  <div class="flow-tabs" id="flowTabs"></div>
  <div class="device-frame">
    <header class="app-bar">
      <strong id="headerTitle">ShopApp</strong>
      <span id="cartCount">Cart: 1</span>
    </header>
    <main id="screenRoot" class="screen-body"></main>
    <nav class="bottom-nav">
      <button onclick="navigate('Home')">Home</button>
      <button onclick="navigate('Details')">Details</button>
      <button onclick="navigate('Cart')">Cart</button>
      <button onclick="navigate('Success')">Orders</button>
    </nav>
  </div>
  <script src="app.js"></script>
</body>
</html>`,
      },
      {
        path: 'tokens.css',
        name: 'tokens.css',
        type: 'file',
        language: 'css',
        content: `:root {
  --primary: #2563EB;
  --secondary: #7C3AED;
  --success: #16A34A;
  --error: #DC2626;
  --bg: #F8FAFC;
  --surface: #FFFFFF;
  --text: #0F172A;
  --muted: #64748B;
  --border: #E2E8F0;
  --radius-md: 8px;
  --radius-lg: 16px;
}
[data-theme="dark"] {
  --primary: #60A5FA;
  --bg: #0F172A;
  --surface: #1E293B;
  --text: #F8FAFC;
  --muted: #94A3B8;
  --border: #334155;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #0B1120;
  color: var(--text);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 16px;
}
.studio-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #E2E8F0;
  font-size: 13px;
  font-weight: 600;
}
.flow-tabs { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
.flow-tabs button {
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #334155;
  background: #1E293B;
  color: #CBD5E1;
  font-size: 11px;
  cursor: pointer;
}
.flow-tabs button.active { background: #2563EB; color: #fff; border-color: #2563EB; }
.device-frame {
  width: 360px;
  min-height: 540px;
  background: var(--bg);
  border-radius: 28px;
  border: 6px solid #1E293B;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.app-bar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 14px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.screen-body { flex: 1; padding: 16px; display: flex; flex-direction: column; gap: 14px; }
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.btn-primary {
  min-height: 44px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  border: none;
  background: var(--primary);
  color: #fff;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
}
.btn-outline {
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid #475569;
  background: #1E293B;
  color: #F8FAFC;
  cursor: pointer;
}
.input {
  width: 100%;
  min-height: 44px;
  padding: 10px 12px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
}
.bottom-nav {
  background: var(--surface);
  border-top: 1px solid var(--border);
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 8px 4px;
}
.bottom-nav button {
  background: transparent;
  border: none;
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
  padding: 6px;
  cursor: pointer;
}`,
      },
      {
        path: 'app.js',
        name: 'app.js',
        type: 'file',
        language: 'javascript',
        content: `const screens = ['Splash', 'Onboarding', 'Login', 'Home', 'Details', 'Cart', 'Checkout', 'Success'];
let activeScreen = 'Login';
let cartQty = 1;

document.getElementById('themeToggle').addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  console.log('Variables Mode ->', isDark ? 'Light Mode' : 'Dark Mode');
});

function navigate(screen) {
  activeScreen = screen;
  render();
  console.log('ShopApp Navigate ->', screen);
}

function render() {
  document.getElementById('flowTabs').innerHTML = screens
    .map((s) => '<button class="' + (s === activeScreen ? 'active' : '') + '" onclick="navigate(\\'' + s + '\\')">' + s + '</button>')
    .join('');
  document.getElementById('headerTitle').textContent = 'ShopApp · ' + activeScreen;
  document.getElementById('cartCount').textContent = 'Cart: ' + cartQty;

  const root = document.getElementById('screenRoot');
  if (activeScreen === 'Login') {
    root.innerHTML = '<div class="card"><h3>Welcome Back!</h3><input class="input" value="sokha@shopapp.dev" /><input class="input" type="password" value="••••••" /><button class="btn-primary" onclick="navigate(\\'Home\\')">LOGIN</button></div>';
  } else if (activeScreen === 'Home') {
    root.innerHTML = '<div class="card"><strong>Wireless Studio Headset</strong><span>$25.00 · 4.9 Rating</span><button class="btn-primary" onclick="navigate(\\'Details\\')">Inspect Product</button></div>';
  } else if (activeScreen === 'Details') {
    root.innerHTML = '<div class="card"><h3>Wireless Studio Headset</h3><p>8-pt Spacing + 44px Accessible CTA</p><button class="btn-primary" onclick="cartQty++; navigate(\\'Cart\\')">Add to Cart</button></div>';
  } else if (activeScreen === 'Cart') {
    root.innerHTML = '<div class="card"><h3>Cart (' + cartQty + ' items)</h3><strong>Total: $' + (cartQty * 25).toFixed(2) + '</strong><button class="btn-primary" onclick="navigate(\\'Checkout\\')">Checkout</button></div>';
  } else if (activeScreen === 'Checkout') {
    root.innerHTML = '<div class="card"><h3>Checkout</h3><p>Total: $' + (cartQty * 25).toFixed(2) + '</p><button class="btn-primary" onclick="navigate(\\'Success\\')">Confirm Order</button></div>';
  } else if (activeScreen === 'Success') {
    root.innerHTML = '<div class="card"><h3>Order Confirmed!</h3><p>#SA-2026 Ready for Shipping</p><button class="btn-primary" onclick="navigate(\\'Home\\')">Back Home</button></div>';
  } else {
    root.innerHTML = '<div class="card"><h3>ShopApp ' + activeScreen + '</h3><button class="btn-primary" onclick="navigate(\\'Login\\')">Continue</button></div>';
  }
}

window.navigate = navigate;
render();
console.log('ShopApp Design System Ready');`,
      },
      {
        path: 'shopapp.fig.json',
        name: 'shopapp.fig.json',
        type: 'file',
        language: 'json',
        content: `{
  "name": "ShopApp UX/UI Design System",
  "pages": [
    "01 - Research",
    "02 - User Flow",
    "03 - Wireframes",
    "04 - Design System",
    "05 - Mobile UI",
    "06 - Prototype",
    "07 - Developer Handoff"
  ],
  "tokens": {
    "primary": "#2563EB",
    "secondary": "#7C3AED",
    "success": "#16A34A",
    "error": "#DC2626",
    "spacingUnit": 8,
    "mobileFrame": { "width": 390, "height": 844 }
  }
}`,
      },
      {
        path: 'README.md',
        name: 'README.md',
        type: 'file',
        language: 'markdown',
        content: `# ShopApp UX/UI Design System & Prototype\n\nOpen **Go Live** in the VS Code Workspace toolbar to interact with all screens, Light/Dark Variables, and 8-pt spacing tokens, or open **UX/UI Studio** from the navigation bar to design wireframes visually.\n`,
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
    highlightVideoUrl: '/assets/aistudio/_____________HTML5_Semantic_da197e24_6a18fd70.mp4',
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
    highlightVideoUrl: '/assets/aistudio/CSS3_Grid_Flexbox_Design_Systems_75abe9d3_455e1e97.mp4',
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
    highlightVideoUrl: '/assets/aistudio/__________JavaScript_ES2025_______fa940bf2_ecece4b7.mp4',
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
    description:
      'Complete 33-chapter PHP 8.x curriculum covering syntax, variables, strict types, operators, loops, arrays, functions, HTML forms, sessions/cookies, MySQL & PDO CRUD, OOP, JSON REST APIs, security, Composer PSR-4, and a Student Management System capstone.',
    introduction:
      'PHP executes on the web server to power dynamic websites, MySQL-backed systems, and JSON REST APIs. Master all 33 chapters across 7 structured modules—from local server setup and strict PHP 8 syntax to PDO CRUD, OOP, production security, and Composer.',
    objectives: [
      'Configure PHP 8.x, VS Code, XAMPP/Laragon, and master variables, strict types, operators, loops, arrays, functions & UTF-8 strings',
      'Handle GET/POST HTML forms, Superglobals, modular require_once templates, server Sessions & HttpOnly/Secure Cookies',
      'Build parameterized MySQL CRUD with PDO, design modular OOP classes/interfaces, and handle custom Exceptions safely',
      'Ship JSON REST APIs, prevent SQL Injection/XSS/CSRF, organize code with Composer PSR-4, and build a Student Management System',
    ],
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 7,
    estimatedHours: 12,
    published: true,
    featured: true,
    finalProjectTitle: 'Simple Student Management System (PHP 8 + PDO + MySQL)',
    finalProjectDescription:
      'Build a full CRUD Student Management System with config/database.php, validated POST creation, HTML-escaped listing, search, and production security.',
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
    description:
      'Complete 25-chapter C curriculum: Conceptual Foundation (Algorithm, Flowchart, IPO), Program Structure, Variables/Constants, Data Types, Operators, printf/scanf, Control Flow, Loops, Functions & Recursion, Arrays & Strings, Pointers, Stack vs Heap (malloc/calloc/realloc/free), Structs/Enums, File I/O, GCC Pipeline, Debugging, static Scope, 3 Projects & 11 Exercises.',
    introduction:
      'C unlocks direct control over hardware memory, pointers, stack frames, and heap allocations. Master all 25 chapters from Algorithms and IPO modeling through Pointers, Dynamic Memory Management, Structs, File Handling, GCC Compilation, and practical systems projects.',
    objectives: [
      'Apply Conceptual Foundations (Algorithms, Flowcharts, Procedural Paradigm, IPO) and standard C syntax',
      'Master Pointers (&, *), Arrays, Null-terminated Strings, and Stack vs Heap allocation (malloc, calloc, realloc, free)',
      'Build composite Structs, typedef aliases, Enums, and persistent File I/O pipelines',
      'Trace GCC Compilation, Memory Safety rules, static lifetimes, and complete 3 projects & 11 exercises',
    ],
    finalProjectTitle: 'Calculator, Student Grade Evaluator & Dynamic Memory Systems',
    finalProjectDescription:
      'Implement interactive C programs combining control flow, structs, dynamic malloc/free buffers, and clean warning-free GCC compilation.',
    thumbnailUrl: COURSE_IMAGES.security,
    lessonCount: 1,
    estimatedHours: 20,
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
    description:
      'Complete 32-chapter C# & .NET curriculum: Roslyn/IL/CLR/JIT execution, Top-Level Statements, Variables/const/readonly, Value vs Reference Types, var, Operators, Control Flow & Switch Expressions, Loops, Methods, OOP & Interfaces, Access Modifiers, Properties, Collections, Exceptions, GC/IDisposable, Strings, Generics, LINQ, Lambdas/Delegates, Async/Await, Records/Nullability, NuGet/CLI, SOLID, and Student Management System.',
    introduction:
      'C# and the .NET platform power enterprise web APIs, cloud backends, desktop tools, and games. Progress systematically through all 32 chapters from Roslyn compilation and OOP pillars to Generics, LINQ, Async/Await, Garbage Collection, SOLID design principles, and a complete Student Management System.',
    objectives: [
      'Trace C# execution through Roslyn, IL, CLR, and JIT/AOT and understand .NET BCL & NuGet',
      'Apply OOP pillars (Encapsulation, Inheritance, Polymorphism, Abstraction, Interfaces), Properties, and Access Modifiers',
      'Build expressive data pipelines with Generics, LINQ, Lambda Expressions, Delegates, Records, and Nullable Safety',
      'Manage memory & I/O via Garbage Collection, IDisposable/using, Async/Await, SOLID, and Student Management System',
    ],
    finalProjectTitle: 'Console Student Management System (OOP + LINQ + Clean Architecture)',
    finalProjectDescription:
      'Build a full CRUD Student Management System using encapsulated classes, List<Student>, LINQ queries, nullable safety, and clean SOLID principles.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 22,
    published: true,
  },
  {
    id: 'course-dart-mastery',
    title: 'Dart 3 Programming & Clean Architecture',
    slug: 'dart-3-programming-clean-architecture',
    category: 'Dart',
    language: 'dart',
    level: 2,
    levelLabel: 'Elementary',
    description:
      'Complete 30-chapter Dart 3 curriculum: SDK CLI, Variables (var/dynamic/final/const), Sound Null Safety, Operators, Functions, OOP (Encapsulation/Abstract/Mixins), Functional Collections, Future/Stream Async, Generics, Records & Pattern Matching, Sealed Classes, JSON/File I/O, Isolates, Testing/SOLID, and StudentManager CLI Project.',
    introduction:
      'Dart 3 powers Flutter mobile apps, desktop software, web apps, and high-speed backend CLI services. Progress through all 30 structured chapters from SDK fundamentals and Sound Null Safety up to OOP, async Streams, Records, Pattern Matching, Isolates, Clean Architecture, and a full live-runnable StudentManager system.',
    objectives: [
      'Master Dart 3 syntax, type inference (var/final/const), Sound Null Safety, and null-aware operators',
      'Architect modular code with OOP, library-private encapsulation (_), abstract interfaces, and mixins',
      'Build non-blocking async workflows using Future, async/await, Future.wait, Stream, async*, and Isolates',
      'Apply modern Dart 3 Generics, Records, Pattern Matching, Sealed Classes, JSON serialization, and SOLID Clean Architecture',
    ],
    finalProjectTitle: 'StudentManager CLI & Layered Dart 3 Architecture',
    finalProjectDescription:
      'Build and test a complete Student & StudentManager application using Dart 3 pattern matching, OOP encapsulation, JSON DTOs, and multi-file VS Code Workspace execution.',
    thumbnailUrl: COURSE_IMAGES.dart,
    highlightVideoUrl: '/assets/aistudio/_________________Dart_3___________8633283b_f8afa286.mp4',
    lessonCount: 1,
    estimatedHours: 20,
    published: true,
    featured: true,
  },
  {
    id: 'course-flutter-sidekick',
    title: 'Flutter Sidekick & FVM SDK Management',
    slug: 'flutter-sidekick-fvm-sdk-management',
    category: 'Dart',
    language: 'dart',
    level: 2,
    levelLabel: 'Elementary',
    description:
      'Complete 18-chapter Flutter Sidekick & FVM guide: Sidekick Desktop GUI vs FVM vs Dart vs Flutter SDK, Release Channels (Stable/Beta/Main), Installation, UI Views, Version Switching, Full FVM CLI, VS Code & Android Studio Integration, Team .fvmrc Workflows, Troubleshooting, and 3-Project Capstone.',
    introduction:
      'Flutter Sidekick gives teams a visual GUI over FVM to install, cache, and pin exact Flutter & Dart SDK versions per project. Master all 18 structured chapters with interactive Dart 3 live runs, Playground presets, and FVM CLI terminal support inside the VS Code Workspace.',
    objectives: [
      'Differentiate Dart, Flutter, Flutter SDK, FVM, Sidekick, and Stable/Beta/Main Release Channels',
      'Install and navigate Sidekick Dashboard, Release Explorer, Version Management, Project Manager, and Version Playground',
      'Operate essential FVM commands (fvm list, install, use, global, flutter doctor, pub get, run, build apk)',
      'Configure VS Code (dart.flutterSdkPath), Android Studio, and team .fvmrc Git workflows cleanly',
    ],
    finalProjectTitle: 'Multi-Project Sidekick & FVM Workspace Capstone',
    finalProjectDescription:
      'Pin project_one, project_two, and project_three to distinct Flutter SDK releases via .fvmrc, configure .vscode/settings.json, resolve packages, and verify live builds.',
    thumbnailUrl: COURSE_IMAGES.flutterSidekick,
    highlightVideoUrl: '/assets/aistudio/Flutter_SDK_management_with_tools_96318195_4f333a24.mp4',
    lessonCount: 1,
    estimatedHours: 14,
    published: true,
    featured: true,
  },
  {
    id: 'course-uxui-figma',
    title: 'UX/UI Design Structure with Figma',
    slug: 'ux-ui-design-structure-figma',
    category: 'UX/UI Design',
    language: 'html',
    level: 2,
    levelLabel: 'Elementary',
    description:
      'Complete 22-chapter UX/UI Design & Figma curriculum: UX vs UI, UCD, User Research, Personas, Journey Maps, IA, User Flows, Visual Hierarchy, Color Palette, Typography, 8-pt Spacing, Frame vs Group, Auto Layout, Components & Variants, Design Systems & Variables, Responsive UI, Smart Animate Prototyping, WCAG 2.2 Accessibility, Mobile/Web UI, 10-Phase Workflow, ShopApp E-Commerce Capstone, Developer Handoff & 12 Quiz Qs.',
    introduction:
      'Master product UX/UI design from user research and wireframes up to scalable Figma Auto Layout components, Light/Dark Variables, interactive Smart Animate prototypes, WCAG 2.2 accessibility, and production Developer Handoff.',
    objectives: [
      'Separate UX Architecture (User Research, Personas, IA, User Flows, Wireframes) from Visual UI Systems (Color, Typography, 8-pt Spacing)',
      'Build responsive Figma Frames (390×844), Auto Layout rules (Hug/Fill/Fixed), and reusable Components with Variants & Properties',
      'Establish Design Systems with Tokens/Variables (Light/Dark Modes), interactive Prototypes, and WCAG 2.2 compliance',
      'Deliver the 11-screen ShopApp E-Commerce Mobile App capstone and clean Developer Handoff specs with live HTML/CSS/JS testing',
    ],
    finalProjectTitle: 'ShopApp E-Commerce Mobile App & Design System',
    finalProjectDescription:
      'Design and test the 11-screen ShopApp prototype (Splash through Order Success) with 8-pt spacing tokens, Light/Dark variables, and live Workspace preview.',
    thumbnailUrl: COURSE_IMAGES.uxuiFigma,
    lessonCount: 1,
    estimatedHours: 16,
    published: true,
    featured: true,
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
    description:
      'Complete 24-chapter SQL curriculum: DBMS, PK/FK, Data Types, DDL/DML/DQL/DCL/TCL, Filtering, Sorting & Pagination, Aggregates, GROUP BY/HAVING, 6 JOINs, Constraints, Functions, Subqueries, Views, Indexes, ACID Transactions, 1NF–3NF Normalization, PDO Security, school_db Project, and 10 employees Exercises.',
    introduction:
      'SQL powers transactional applications, backend APIs, and analytics platforms. Progress step by step through 24 structured chapters from database keys and filtering up to multi-table JOINs, ACID transactions, 3NF schema design, SQL Injection defense, and the school_db relational project.',
    objectives: [
      'Design normalized 1NF–3NF relational schemas with Primary Keys, Foreign Keys, and Constraints',
      'Filter, sort, paginate, and aggregate data using WHERE, ORDER BY, LIMIT/OFFSET, GROUP BY, and HAVING',
      'Combine multi-table data via INNER, LEFT, RIGHT, FULL OUTER, CROSS, and SELF JOINs',
      'Apply Subqueries, Views, B-Tree Indexes, ACID Transactions, and Prepared Statement security',
    ],
    finalProjectTitle: 'school_db Relational Database & Analytics Suite',
    finalProjectDescription:
      'Build the multi-table school_db schema (departments, students, courses, enrollments) with JOIN reports and solve 10 employees SQL challenges.',
    thumbnailUrl: COURSE_IMAGES.python,
    lessonCount: 1,
    estimatedHours: 14,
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
    highlightVideoUrl: '/assets/aistudio/_________Git_______________GitHub_b26d409f_7cb0acea.mp4',
    lessonCount: 1,
    estimatedHours: 10,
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
    SEMANTIC_LANDMARKS_LESSON,
    ACCESSIBLE_FORMS_LESSON,
  ],
  'course-css3-layouts': [
    CSS_GRID_LESSON,
    CSS_CUSTOM_PROPERTIES_LESSON,
  ],
  'course-javascript-core': [
    CLOSURES_LEXICAL_SCOPE_LESSON,
    ASYNC_AWAIT_CONCURRENCY_LESSON,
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
    PYTHON_COMPREHENSIONS_LESSON,
    PYTHON_BINARY_SEARCH_LESSON,
  ],
  'course-git-github': [GIT_GITHUB_LESSON],
  'course-php-backend': PHP_BACKEND_LESSONS,
  'course-sql-analytics': [SQL_CORE_LESSON],
  'course-c-systems': [C_SYSTEMS_LESSON],
  'course-csharp-dotnet': [CSHARP_DOTNET_LESSON],
  'course-dart-mastery': [DART_CORE_LESSON],
  'course-flutter-sidekick': [FLUTTER_SIDEKICK_LESSON],
  'course-uxui-figma': [UXUI_FIGMA_LESSON],
};

// Automatically generate a rich starter lesson for any remaining course in SEED_COURSES
for (const course of SEED_COURSES) {
  if (!SEED_LESSONS[course.id]) {
    const sampleByLang: Record<string, { code: string; out: string }> = {
      php: {
        code: `<?php\n$scores = [85, 92, 98];\n$avg = array_sum($scores) / count($scores);\necho "Average Score: " . round($avg, 2) . "\\n";`,
        out: 'Average Score: 91.67',
      },
      dart: {
        code: `void main() {\n  var topic = '${course.category}';\n  print('Dart 3 Sandbox Ready for $topic');\n}`,
        out: `Dart 3 Sandbox Ready for ${course.category}`,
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
  {
    id: 'ex-dart-student-grade',
    courseId: 'course-dart-mastery',
    lessonId: 'lesson-course-dart-mastery-1',
    title: 'Dart 3 Grade Pattern Matcher',
    description:
      'Use a Student class and Dart 3 switch pattern expression to compute average and grade for Dara ([90, 85, 95]).',
    language: 'dart',
    difficulty: 'Elementary',
    points: 65,
    timeLimitMs: 3000,
    starterCode: `class Student {
  final int id;
  final String name;
  final List<double> scores;

  Student(this.id, this.name, this.scores);

  double get average => scores.reduce((a, b) => a + b) / scores.length;

  String get grade => switch (average) {
        >= 90 => 'A',
        >= 80 => 'B',
        >= 70 => 'C',
        _ => 'F',
      };
}

void main() {
  var s = Student(1, 'Dara', [90, 85, 95]);
  print('ID: \${s.id} | \${s.name} | Avg: \${s.average.toStringAsFixed(2)} | Grade: \${s.grade}');
}`,
    expectedOutput: 'ID: 1 | Dara | Avg: 90.00 | Grade: A',
    published: true,
  },
  {
    id: 'ex-flutter-sidekick-fvm',
    courseId: 'course-flutter-sidekick',
    lessonId: 'lesson-course-flutter-sidekick-1',
    title: 'Flutter Sidekick & FVM Pinning Simulator',
    description:
      'Pin project_one (3.19.6), project_two (3.24.5), and project_three (3.27.4) in SidekickWorkspace and print the formatted summary.',
    language: 'dart',
    difficulty: 'Elementary',
    points: 60,
    timeLimitMs: 3000,
    starterCode: `class SidekickWorkspace {
  final Map<String, String> pins = {};

  void pinProject(String projectName, String sdkVersion) {
    pins[projectName] = sdkVersion;
  }

  String report() {
    var pairs = pins.entries.map((e) => '\${e.key}=\${e.value}').join(' | ');
    return 'Sidekick Ready | $pairs';
  }
}

void main() {
  var ws = SidekickWorkspace();
  ws.pinProject('project_one', '3.19.6');
  ws.pinProject('project_two', '3.24.5');
  ws.pinProject('project_three', '3.27.4');
  print(ws.report());
}`,
    expectedOutput: 'Sidekick Ready | project_one=3.19.6 | project_two=3.24.5 | project_three=3.27.4',
    published: true,
  },
  {
    id: 'ex-uxui-figma-shopapp',
    courseId: 'course-uxui-figma',
    lessonId: 'lesson-course-uxui-figma-1',
    title: 'ShopApp UX/UI Design Token & Auto Layout Card Live Test',
    description:
      'Verify the ShopApp Product Card (390x844 mobile frame, #2563EB Primary token, 44px Auto Layout button) in live preview.',
    language: 'html',
    difficulty: 'Elementary',
    points: 70,
    timeLimitMs: 3000,
    starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
<style>
  :root { --primary: #2563EB; --bg: #F8FAFC; --surface: #FFFFFF; --text: #0F172A; --border: #E2E8F0; }
  body { font-family: system-ui, sans-serif; background: var(--bg); color: var(--text); display: grid; place-items: center; padding: 16px; margin: 0; }
  .frame-mobile { width: 340px; background: var(--surface); border: 1px solid var(--border); border-radius: 16px; padding: 16px; display: flex; flex-direction: column; gap: 12px; }
  .btn-primary { min-height: 44px; padding: 12px 24px; border-radius: 8px; border: none; background: var(--primary); color: #fff; font-size: 16px; font-weight: 600; cursor: pointer; }
</style>
</head>
<body>
  <div class="frame-mobile">
    <strong style="font-size:20px;">ShopApp Product Card</strong>
    <span style="color:#64748B;font-size:14px;">8pt Spacing · 390x844 Mobile Frame</span>
    <span style="font-size:18px;font-weight:700;color:#2563EB;">$25.00 · 4.9 Rating</span>
    <button id="cartBtn" class="btn-primary">Add to Cart</button>
    <p id="status" style="margin:0;font-size:12px;color:#16A34A;font-weight:600;"></p>
  </div>
  <script>
    const status = document.getElementById('status');
    document.getElementById('cartBtn').addEventListener('click', () => {
      status.textContent = 'Added to ShopApp Cart!';
      console.log('Added to ShopApp Cart!');
    });
    console.log('Primary: #2563EB | Frame: 390x844 | Auto Layout Button Ready');
  </script>
</body>
</html>`,
    expectedOutput: 'Primary: #2563EB | Frame: 390x844 | Auto Layout Button Ready',
    published: true,
  },
];
