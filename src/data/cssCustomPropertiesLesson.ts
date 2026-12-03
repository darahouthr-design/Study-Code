import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  overview: 'lesson-css3-2-b01',
  ch1Guide: 'lesson-css3-2-b02',
  ch1Code: 'lesson-css3-2-b03',
  ch2Heading: 'lesson-css3-2-b04',
  ch2Guide: 'lesson-css3-2-b05',
  ch2Code: 'lesson-css3-2-b06',
  ch3Heading: 'lesson-css3-2-b07',
  ch3Guide: 'lesson-css3-2-b08',
  ch3Code: 'lesson-css3-2-b09',
  ch4Heading: 'lesson-css3-2-b10',
  ch4Guide: 'lesson-css3-2-b11',
  ch4Code: 'lesson-css3-2-b12',
  ch5Heading: 'lesson-css3-2-b13',
  ch5Code: 'lesson-css3-2-b14',
  ch67Heading: 'lesson-css3-2-b15',
  ch67Guide: 'lesson-css3-2-b16',
  ch67Code: 'lesson-css3-2-b17',
  ch8Heading: 'lesson-css3-2-b18',
  ch8Guide: 'lesson-css3-2-b19',
  ch8Code: 'lesson-css3-2-b20',
  ch9Heading: 'lesson-css3-2-b21',
  ch9HtmlCode: 'lesson-css3-2-b22',
  ch9JsCode: 'lesson-css3-2-b23',
  ch10Heading: 'lesson-css3-2-b24',
  ch10Guide: 'lesson-css3-2-b25',
  ch10Code: 'lesson-css3-2-b26',
  ch11Heading: 'lesson-css3-2-b27',
  ch11Guide: 'lesson-css3-2-b28',
  ch11Code: 'lesson-css3-2-b29',
  ch12Heading: 'lesson-css3-2-b30',
  ch12Guide: 'lesson-css3-2-b31',
  ch12Code: 'lesson-css3-2-b32',
  ch13Heading: 'lesson-css3-2-b33',
  ch13Code: 'lesson-css3-2-b34',
  ch14Heading: 'lesson-css3-2-b35',
  ch14Code: 'lesson-css3-2-b36',
  ch1516Heading: 'lesson-css3-2-b37',
  ch15Guide: 'lesson-css3-2-b38',
  ch16Warning: 'lesson-css3-2-b39',
  ch17Heading: 'lesson-css3-2-b40',
  ch17HtmlCode: 'lesson-css3-2-b41',
  ch17CssCode: 'lesson-css3-2-b42',
  ch17JsCode: 'lesson-css3-2-b43',
  ch18Heading: 'lesson-css3-2-b44',
  ch18Exercise: 'lesson-css3-2-b45',
  ch19Heading: 'lesson-css3-2-b46',
  ch19Questions: 'lesson-css3-2-b47',
  ch19Quiz: 'lesson-css3-2-b48',
  ch20Conclusion: 'lesson-css3-2-b49',
} as const;

export const CSS_CUSTOM_PROPERTIES_LESSON: Lesson = {
  id: 'lesson-css3-2',
  courseId: 'course-css3-layouts',
  orderIndex: 2,
  title: 'CSS Custom Properties & Theme Tokens',
  description:
    'Master CSS Variables, Design Tokens Architecture (Primitive, Semantic, Component), Light/Dark & System Themes, JavaScript Theme Persistence, calc(), and @property.',
  durationMinutes: 65,
  published: true,
  objectives: [
    'Declare and consume CSS Custom Properties (--variable-name and var()) with safe fallback values',
    'Control Global (:root) vs Local scope, DOM inheritance, and component-level overrides',
    'Combine CSS Custom Properties with calc() for modular typography, spacing, and layout math',
    'Architect 3-tier Theme Tokens (Primitive, Semantic, Component) across Color, Typography, Spacing, Radius, Shadow, and Animation',
    'Build dual Light/Dark and OS-aware prefers-color-scheme themes with JavaScript and localStorage persistence',
    'Register typed animatable properties with @property and avoid common CSS vs Sass variable mistakes',
  ],
  expectedOutput:
    'A responsive dual-theme dashboard powered by structured CSS Custom Properties, 3-tier Theme Tokens, prefers-color-scheme, and persistent JavaScript theme switching.',
  commonMistakes: [
    'Forgetting the leading double hyphen (--) when declaring a custom property',
    'Forgetting var(--name) when referencing a custom property value inside a rule',
    'Expecting var(--color, red) to fall back when --color holds an invalid type like 100px',
    'Defining a variable in a narrow local selector and referencing it outside that DOM scope',
    'Confusing runtime CSS Custom Properties (--var) with compile-time Sass variables ($var)',
  ],
  summary:
    'CSS Custom Properties and Theme Tokens enable maintainable, scalable styling across modern web applications. By combining :root tokens, semantic naming, calc(), @property, prefers-color-scheme, and JavaScript persistence, you can power consistent Design Systems and instant Light/Dark themes.',
  blocks: [
    {
      id: BLOCK_IDS.overview,
      type: 'info',
      title: 'CSS Variables, Design Tokens & Theme Management',
      content: `- **Level:** Beginner to Advanced
- **Category:** CSS Architecture & Modern Web Design
- **Technologies:** HTML5, CSS3, JavaScript
- **Goal:** Learn how to build a clean, maintainable, and scalable system for managing colors, sizes, typography, spacing, and website themes.`,
    },
    {
      id: BLOCK_IDS.ch1Guide,
      type: 'explanation',
      title: 'Chapter 1: Introduction to CSS Custom Properties',
      content: `### 1.1 What are CSS Custom Properties?
**CSS Custom Properties** let you create reusable CSS variables to store styling values across a stylesheet:
- **Colors**, **Font Sizes**, **Spacing**
- **Border Width**, **Border Radius**, **Box Shadows**
- **Width & Height**, **Animation Duration**, **Transition Duration**

**Key Benefit:** Instead of repeating \`#2563eb\` in dozens of selectors, updating \`--primary-color\` in one place updates the entire site instantly.

### 1.2 Why Use CSS Custom Properties?
1. Eliminates repetitive hardcoded values.
2. Simplifies updating site-wide visual styles.
3. Centralizes color palette management.
4. Enables **Light Theme** and **Dark Theme** switching.
5. Keeps large CSS codebases clearly structured.
6. Integrates dynamically with **JavaScript**.
7. Scales cleanly across enterprise web projects.
8. Forms the foundation of a unified **Design System** (e.g., updating 100 buttons from one variable).`,
    },
    {
      id: BLOCK_IDS.ch1Code,
      type: 'code',
      title: '1.1 Replacing Repeated Values with --primary-color',
      language: 'css',
      content: `/* Before: repeated hex values */
h1 { color: #2563eb; }
button { background-color: #2563eb; }
a { color: #2563eb; }

/* After: centralized Custom Property */
:root {
  --primary-color: #2563eb;
}

h1 { color: var(--primary-color); }
button { background-color: var(--primary-color); }
a { color: var(--primary-color); }`,
    },
    {
      id: BLOCK_IDS.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: Creating CSS Custom Properties & :root',
    },
    {
      id: BLOCK_IDS.ch2Guide,
      type: 'explanation',
      title: '2.1 Declaration Syntax · Case-Sensitivity · 2.2 What is :root?',
      content: `### 2.1 Variable Syntax
Declare a custom property with a leading double hyphen (\`--\`) inside any selector:
\`selector { --variable-name: value; }\`

| Variable | Example Value | Purpose |
|---|---|---|
| \`--main-color\` | \`blue\` | Primary brand color |
| \`--font-size\` | \`20px\` | Base typography size |
| \`--spacing\` | \`16px\` | Standard element padding |
| \`--border-radius\` | \`10px\` | Rounded corner radius |

**Important:** Custom Property names are **case-sensitive** — \`--primary-color\` and \`--Primary-color\` are two completely different variables.

### 2.2 What is \`:root\`?
\`:root\` is a CSS pseudo-class targeting the document root element (\`<html>\`). Placing variables inside \`:root\` makes them accessible throughout the entire DOM via inheritance. However, \`:root\` is not the only place—you can declare variables inside any selector to restrict their scope.`,
    },
    {
      id: BLOCK_IDS.ch2Code,
      type: 'code',
      title: '2.2 Defining Global Variables in :root',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
  <style>
    :root {
      --primary-color: #2563eb;
      --secondary-color: #64748b;
      --background-color: #ffffff;
      --text-color: #1e293b;
    }

    h1, p {
      color: var(--primary-color);
    }
  </style>
</head>
<body>
  <h1>Hello CSS</h1>
  <p>Learning CSS Custom Properties</p>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: Using var() and Fallback Values',
    },
    {
      id: BLOCK_IDS.ch3Guide,
      type: 'explanation',
      title: '3.1 var() Function · 3.2 Multiple Properties · 3.3 Fallback Rules',
      content: `### 3.1 What is \`var()\`?
\`var()\` reads the value of a CSS Custom Property inside any property declaration:
\`property: var(--variable-name);\`

### 3.3 Fallback Values
Provide a second argument as a fallback when the variable is undefined or unset:
\`property: var(--variable-name, fallback-value);\`

**Critical Rule:** Fallback values only trigger when the variable is **not defined**. If \`--color\` is set to \`100px\` and used inside \`color: var(--color, red);\`, the browser sees \`--color\` exists, rejects \`100px\` as invalid at computed-value time, and does **not** fall back to \`red\`.`,
    },
    {
      id: BLOCK_IDS.ch3Code,
      type: 'code',
      title: '3.2–3.3 Using var() Across Properties & With Fallbacks',
      language: 'css',
      content: `:root {
  --primary-color: #2563eb;
  --font-size: 18px;
  --spacing: 20px;
  --radius: 12px;
  --border-color: #e2e8f0;
  --shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card {
  color: var(--text-color, #333333); /* falls back to #333333 */
  font-size: var(--font-size);
  padding: var(--card-padding, var(--spacing));
  border-radius: var(--radius, 8px);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow);
}

button {
  background-color: var(--button-color, blue);
}`,
    },
    {
      id: BLOCK_IDS.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: Scope, Inheritance & Overrides',
    },
    {
      id: BLOCK_IDS.ch4Guide,
      type: 'explanation',
      title: '4.1–4.5 Global Scope, Local Scope, DOM Inheritance & Overrides',
      content: `- **4.1 Scope**: Variables live on the element where they are declared and flow downward through child DOM elements. Elements outside a local container cannot inherit its local variables.
- **4.2 Global Scope**: Variables declared on \`:root\` are globally available across every component on the page.
- **4.3 Local Scope**: Variables declared inside \`.card\` or \`.container\` stay isolated to that component subtree.
- **4.4 Inheritance**: Descendant elements (like \`.child p\` inside \`.parent\`) automatically inherit custom property values from ancestors.
- **4.5 Override**: Redefining a variable inside a narrower selector (e.g., redefining \`--primary-color: red;\` inside \`.card\`) overrides the global value only for that subtree.`,
    },
    {
      id: BLOCK_IDS.ch4Code,
      type: 'code',
      title: '4.2–4.5 Global vs Local Scope & Overrides',
      language: 'css',
      content: `/* Global Scope */
:root {
  --primary-color: blue;
  --secondary-color: #64748b;
  --success-color: #16a34a;
}

/* Local Scope + Override */
.card {
  --card-bg: #f1f5f9;
  --card-padding: 20px;
  --primary-color: red; /* overrides :root inside .card */

  background-color: var(--card-bg);
  padding: var(--card-padding);
}

/* Buttons inside .card are red; outside .card they remain blue */
button {
  background-color: var(--primary-color);
}`,
    },
    {
      id: BLOCK_IDS.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: CSS Custom Properties with calc()',
    },
    {
      id: BLOCK_IDS.ch5Code,
      type: 'code',
      title: '5.1–5.3 Dynamic Typography, Spacing & Layout Math with calc()',
      language: 'css',
      content: `:root {
  --base-size: 16px;
  --spacing-unit: 8px;
  --sidebar-width: 250px;
}

/* 5.1 Typography scale */
h1 { font-size: calc(var(--base-size) * 2); } /* 32px */
p  { font-size: var(--base-size); }           /* 16px */

/* 5.2 Consistent 8px spacing scale */
.box {
  padding: calc(var(--spacing-unit) * 2);       /* 16px */
  margin-bottom: calc(var(--spacing-unit) * 3); /* 24px */
}

/* 5.3 Sidebar + fluid main column */
.main-content {
  width: calc(100% - var(--sidebar-width));
}`,
    },
    {
      id: BLOCK_IDS.ch67Heading,
      type: 'heading',
      title: 'Chapters 6 & 7: Theme Tokens & Token Categories',
    },
    {
      id: BLOCK_IDS.ch67Guide,
      type: 'explanation',
      title: '6.1 What are Theme Tokens? · 7.1–7.6 Six Core Token Categories',
      content: `**Theme Tokens** are named, standardized design decisions stored as variables so an entire website or application shares one coherent visual language:
1. **Color Tokens (7.1)**: Brand, semantic status (\`success\`, \`warning\`, \`danger\`), and neutral surface colors.
2. **Typography Tokens (7.2)**: \`--font-family\`, size scale (\`xs\` to \`xl\`), font weights, and line heights.
3. **Spacing Tokens (7.3)**: Rhythmic spacing steps (\`4px\`, \`8px\`, \`12px\`, \`16px\`, \`24px\`, \`32px\`, \`48px\`, \`64px\`).
4. **Border Radius Tokens (7.4)**: From \`0\` and \`4px\` up to \`24px\` and pill/avatar \`9999px\`.
5. **Shadow Tokens (7.5)**: Elevation levels (\`--shadow-sm\`, \`--shadow-md\`, \`--shadow-lg\`).
6. **Animation Tokens (7.6)**: Standardized durations (\`150ms\`, \`300ms\`, \`500ms\`) and easing curves.`,
    },
    {
      id: BLOCK_IDS.ch67Code,
      type: 'code',
      title: '7.1–7.6 Complete Theme Token Set in :root',
      language: 'css',
      content: `:root {
  /* Color Tokens */
  --color-primary: #2563eb;
  --color-warning: #f59e0b;
  --color-white: #ffffff;

  /* Typography Tokens */
  --font-family: Arial, sans-serif;
  --font-size-md: 16px;
  --font-size-xl: 28px;
  --font-weight-bold: 700;
  --line-height-normal: 1.5;

  /* Spacing & Radius Tokens */
  --space-4: 16px;
  --space-5: 24px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* Shadow & Animation Tokens */
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.1);
  --transition-normal: 300ms;
  --ease-smooth: ease-in-out;
}

.card {
  padding: var(--space-4);
  margin-bottom: var(--space-5);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

button {
  background-color: var(--color-primary);
  color: var(--color-white);
  border-radius: var(--radius-md);
  transition: background-color var(--transition-normal) var(--ease-smooth);
}`,
    },
    {
      id: BLOCK_IDS.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Building Light Theme & Dark Theme',
    },
    {
      id: BLOCK_IDS.ch8Guide,
      type: 'explanation',
      title: '8.1–8.3 Light Theme, Dark Theme & Attribute-Based Switching',
      content: `- **Light Theme (8.1)**: Light backgrounds (\`#ffffff\`, \`#f8fafc\`) paired with high-contrast dark text (\`#1e293b\`).
- **Dark Theme (8.2)**: Deep slate/dark backgrounds (\`#0f172a\`, \`#1e293b\`) paired with crisp light text (\`#f8fafc\`).
- **Attribute Scoping (8.3)**: Define Light tokens in \`:root\` as the default, and override those same token names inside \`[data-theme="dark"]\`. Adding \`color-scheme: light;\` and \`color-scheme: dark;\` ensures native scrollbars and form controls adapt automatically.`,
    },
    {
      id: BLOCK_IDS.ch8Code,
      type: 'code',
      title: '8.3 Production Light & Dark Theme Token System',
      language: 'css',
      content: `:root {
  color-scheme: light;
  --background-color: #ffffff;
  --surface-color: #f8fafc;
  --text-color: #1e293b;
  --secondary-text: #64748b;
  --border-color: #e2e8f0;
  --primary-color: #2563eb;
  --primary-hover: #1d4ed8;
}

[data-theme="dark"] {
  color-scheme: dark;
  --background-color: #0f172a;
  --surface-color: #1e293b;
  --text-color: #f8fafc;
  --secondary-text: #94a3b8;
  --border-color: #334155;
  --primary-color: #60a5fa;
  --primary-hover: #93c5fd;
}

body {
  background-color: var(--background-color);
  color: var(--text-color);
  transition: background-color 0.3s, color 0.3s;
}

.card {
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
}

button { background-color: var(--primary-color); color: white; }
button:hover { background-color: var(--primary-hover); }`,
    },
    {
      id: BLOCK_IDS.ch9Heading,
      type: 'heading',
      title: 'Chapter 9: Switching Themes with JavaScript & localStorage',
    },
    {
      id: BLOCK_IDS.ch9HtmlCode,
      type: 'code',
      title: '9.1 HTML Toggle Control & Theme Card',
      language: 'html',
      content: `<button id="theme-toggle">Change Theme</button>

<div class="card">
  <h2>CSS Theme System</h2>
  <p>Learn how to switch themes cleanly with JavaScript.</p>
</div>`,
    },
    {
      id: BLOCK_IDS.ch9JsCode,
      type: 'code',
      title: '9.3–9.4 Toggle Theme & Persist Selection in localStorage',
      language: 'javascript',
      content: `const themeButton = document.getElementById("theme-toggle");
const root = document.documentElement;

// Load saved theme on startup (stored per site origin)
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  root.setAttribute("data-theme", savedTheme);
}

// Toggle between light and dark on click
themeButton.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  root.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);
});`,
    },
    {
      id: BLOCK_IDS.ch10Heading,
      type: 'heading',
      title: 'Chapter 10: Typed Custom Properties with @property',
    },
    {
      id: BLOCK_IDS.ch10Guide,
      type: 'explanation',
      title: '10.1 Registering syntax, inherits & initial-value · 10.2 Animating Variables',
      content: `Standard CSS Custom Properties hold untyped strings, so browsers cannot interpolate them inside CSS transitions or animations. Using **\`@property\`**, you register exact metadata:
- \`syntax\`: Type constraint (e.g., \`"<color>"\`, \`"<percentage>"\`, \`"<length>"\`).
- \`inherits\`: Whether child elements inherit the value (\`true\` or \`false\`).
- \`initial-value\`: Safe starting value if unset.

**Compatibility Note:** Verify browser support before relying on \`@property\` transitions in legacy environments.`,
    },
    {
      id: BLOCK_IDS.ch10Code,
      type: 'code',
      title: '10.2 Smoothly Transitioning a Gradient Progress Bar via @property',
      language: 'css',
      content: `@property --progress {
  syntax: "<percentage>";
  inherits: false;
  initial-value: 0%;
}

.loader {
  --progress: 0%;
  width: 200px;
  height: 20px;
  background: linear-gradient(
    to right,
    blue var(--progress),
    lightgray var(--progress)
  );
  transition: --progress 1s ease;
}

.loader:hover {
  --progress: 100%;
}`,
    },
    {
      id: BLOCK_IDS.ch11Heading,
      type: 'heading',
      title: 'Chapter 11: 3-Tier Design Tokens Architecture',
    },
    {
      id: BLOCK_IDS.ch11Guide,
      type: 'explanation',
      title: '11.1–11.2 Primitive Tokens -> Semantic Tokens -> Component Tokens',
      content: `Large Dashboards, Admin Panels, E-commerce sites, LMS platforms, and SaaS applications organize Design Tokens into **3 layered tiers**:
1. **Primitive Tokens**: Raw palette and scale values (\`--blue-600\`, \`--gray-300\`, \`--white\`).
2. **Semantic Tokens**: Role-based aliases explaining *purpose* rather than raw hue (\`--color-primary: var(--blue-600)\`, \`--color-background\`, \`--color-text\`).
3. **Component Tokens**: Scoped tokens wired directly to UI components (\`--button-background\`, \`--card-radius\`). Changing a single Semantic Token updates every dependent component safely.`,
    },
    {
      id: BLOCK_IDS.ch11Code,
      type: 'code',
      title: '11.2 3-Tier Token Architecture Example',
      language: 'css',
      content: `:root {
  /* Tier 1: Primitive Tokens */
  --blue-600: #2563eb;
  --gray-300: #cbd5e1;
  --gray-700: #334155;
  --white: #ffffff;

  /* Tier 2: Semantic Tokens */
  --color-primary: var(--blue-600);
  --color-background: var(--white);
  --color-text: var(--gray-700);
  --color-border: var(--gray-300);

  /* Tier 3: Component Tokens */
  --button-background: var(--color-primary);
  --button-text: var(--white);
  --button-radius: 8px;
  --card-background: var(--color-background);
  --card-border: var(--color-border);
  --card-radius: 12px;
}

button {
  background: var(--button-background);
  color: var(--button-text);
  border-radius: var(--button-radius);
}

.card {
  background: var(--card-background);
  border: 1px solid var(--card-border);
  border-radius: var(--card-radius);
}`,
    },
    {
      id: BLOCK_IDS.ch12Heading,
      type: 'heading',
      title: 'Chapter 12: Organizing CSS Files for Theme Systems',
    },
    {
      id: BLOCK_IDS.ch12Guide,
      type: 'explanation',
      title: 'Modular Folder Structure & Bundler Performance Note',
      content: `In production projects, split tokens, themes, and component rules instead of dumping everything into one stylesheet:
\`\`\`text
project/
├── index.html
├── css/
│   ├── main.css
│   ├── tokens/     (colors.css, typography.css, spacing.css, shadows.css)
│   ├── themes/     (light.css, dark.css)
│   └── components/ (buttons.css, cards.css, navbar.css)
└── js/theme.js
\`\`\`
**Performance Note:** Native CSS \`@import\` loads files sequentially and can slow initial rendering. In large projects, bundle these modular files with Vite/PostCSS into a single stylesheet.`,
    },
    {
      id: BLOCK_IDS.ch12Code,
      type: 'code',
      title: '12.1–12.5 Modular Theme Files',
      language: 'css',
      content: `/* main.css */
@import url("./tokens/colors.css");
@import url("./themes/light.css");
@import url("./themes/dark.css");
@import url("./components/buttons.css");

/* themes/light.css */
:root {
  color-scheme: light;
  --background: #ffffff;
  --surface: #f8fafc;
  --text: #1e293b;
  --primary: var(--blue-600);
}

/* themes/dark.css */
[data-theme="dark"] {
  color-scheme: dark;
  --background: #0f172a;
  --surface: #1e293b;
  --text: #f8fafc;
  --primary: #60a5fa;
}

/* components/buttons.css */
button {
  background: var(--primary);
  color: white;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}`,
    },
    {
      id: BLOCK_IDS.ch13Heading,
      type: 'heading',
      title: 'Chapter 13: OS Theme Detection with prefers-color-scheme',
    },
    {
      id: BLOCK_IDS.ch13Code,
      type: 'code',
      title: '13.1–13.2 Supporting Light, Dark & System Modes',
      language: 'css',
      content: `:root {
  color-scheme: light;
  --bg: white;
  --text: #1e293b;
}

/* Automatic OS dark mode ONLY when user hasn't forced data-theme */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme]) {
    color-scheme: dark;
    --bg: #0f172a;
    --text: #f8fafc;
  }
}

[data-theme="light"] {
  color-scheme: light;
  --bg: white;
  --text: #1e293b;
}

[data-theme="dark"] {
  color-scheme: dark;
  --bg: #0f172a;
  --text: #f8fafc;
}

body {
  background: var(--bg);
  color: var(--text);
}`,
    },
    {
      id: BLOCK_IDS.ch14Heading,
      type: 'heading',
      title: 'Chapter 14: Manipulating CSS Variables Directly in JavaScript',
    },
    {
      id: BLOCK_IDS.ch14Code,
      type: 'code',
      title: '14.1–14.3 setProperty(), getPropertyValue() & removeProperty()',
      language: 'javascript',
      content: `// 14.1 Update a custom property inline on <html>
document.documentElement.style.setProperty("--primary-color", "red");

// 14.2 Read the computed custom property value
const styles = getComputedStyle(document.documentElement);
const primaryColor = styles.getPropertyValue("--primary-color").trim();
console.log("Active primary color:", primaryColor);

// 14.3 Remove inline override so CSS cascade/inheritance takes over again
document.documentElement.style.removeProperty("--primary-color");`,
    },
    {
      id: BLOCK_IDS.ch1516Heading,
      type: 'heading',
      title: 'Chapters 15 & 16: Best Practices & Common Mistakes',
    },
    {
      id: BLOCK_IDS.ch15Guide,
      type: 'explanation',
      title: 'Chapter 15: Five Essential Best Practices',
      content: `1. **15.1 Meaningful Names**: Prefer \`--primary-color\`, \`--base-font-size\`, and \`--card-radius\` over cryptic names like \`--c1\`, \`--x2\`, \`--v3\`.
2. **15.2 Group Related Tokens**: Organize \`:root\` into clear commented sections (Colors, Typography, Spacing, Radius).
3. **15.3 Use Semantic Naming**: Expose \`--background-color\`, \`--text-color\`, and \`--button-background\` to components while reserving hue names like \`--blue-500\` for Primitive Tokens.
4. **15.4 Avoid Token Bloat**: Only create variables that represent reusable design decisions.
5. **15.5 Protect Accessibility Contrast**: Always verify text/background contrast ratios across both Light and Dark themes.`,
    },
    {
      id: BLOCK_IDS.ch16Warning,
      type: 'warning',
      title: 'Chapter 16: Five Common Mistakes & CSS Variables vs Sass Variables',
      content: `- **16.1 Missing \`--\`**: Writing \`primary-color: blue;\` fails silently — always use \`--primary-color: blue;\`.
- **16.2 Missing \`var()\`**: \`color: --primary-color;\` is invalid — wrap with \`var(--primary-color)\`.
- **16.3 Out-of-Scope Lookup**: Variables defined in \`.container\` cannot be read by siblings outside \`.container\`.
- **16.4 Invalid Type Value**: Assigning \`20px\` to a color variable breaks \`background-color\`.
- **16.5 Confusing CSS Custom Properties with Sass Variables**:

| CSS Custom Properties | Sass Variables |
|---|---|
| Uses \`--\` prefix | Uses \`$\` prefix |
| Read with \`var()\` | Referenced directly by name |
| Live in Browser Runtime | Compiled away at build time |
| Supports DOM Inheritance & Cascade | Lexical / build-time only |
| Updatable dynamically via JavaScript | Not modifiable at runtime |`,
    },
    {
      id: BLOCK_IDS.ch17Heading,
      type: 'heading',
      title: 'Chapter 17: Capstone Project — Modern Theme Dashboard',
    },
    {
      id: BLOCK_IDS.ch17HtmlCode,
      type: 'code',
      title: '17.1 Dashboard HTML (index.html)',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Theme Dashboard</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="header">
    <h1>My Dashboard</h1>
    <button id="theme-toggle">Toggle Theme</button>
  </header>

  <div class="layout">
    <aside class="sidebar">
      <h2>Menu</h2>
      <ul>
        <li>Dashboard</li>
        <li>Profile</li>
        <li>Settings</li>
      </ul>
    </aside>

    <main class="content">
      <h2>Dashboard Overview</h2>
      <div class="cards">
        <div class="card"><h3>Users</h3><p>1,250</p></div>
        <div class="card"><h3>Revenue</h3><p>$5,200</p></div>
        <div class="card"><h3>Orders</h3><p>350</p></div>
      </div>
    </main>
  </div>

  <script src="script.js"></script>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.ch17CssCode,
      type: 'code',
      title: '17.2 Complete Responsive Dual-Theme Dashboard CSS (style.css)',
      language: 'css',
      content: `:root {
  color-scheme: light;
  --primary: #2563eb;
  --background: #f8fafc;
  --surface: #ffffff;
  --text: #1e293b;
  --secondary-text: #64748b;
  --border: #e2e8f0;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --radius: 12px;
  --shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

[data-theme="dark"] {
  color-scheme: dark;
  --primary: #60a5fa;
  --background: #0f172a;
  --surface: #1e293b;
  --text: #f8fafc;
  --secondary-text: #94a3b8;
  --border: #334155;
  --shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}

* { box-sizing: border-box; }

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: var(--background);
  color: var(--text);
  transition: background-color 0.3s, color 0.3s;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) var(--space-lg);
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

button {
  padding: 10px 16px;
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
}

.layout { display: flex; min-height: calc(100vh - 70px); }

.sidebar {
  width: 230px;
  padding: var(--space-lg);
  background: var(--surface);
  border-right: 1px solid var(--border);
}

.sidebar ul { padding: 0; list-style: none; }
.sidebar li { padding: var(--space-md) 0; color: var(--secondary-text); }
.content { flex: 1; padding: var(--space-lg); }

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-lg);
}

.card {
  padding: var(--space-lg);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.card p { color: var(--primary); font-size: 24px; font-weight: bold; }

@media (max-width: 600px) {
  .layout { flex-direction: column; }
  .sidebar {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}`,
    },
    {
      id: BLOCK_IDS.ch17JsCode,
      type: 'code',
      title: '17.3–17.4 Persistent Dashboard Theme Switcher (script.js)',
      language: 'javascript',
      content: `const themeButton = document.getElementById("theme-toggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("dashboard-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  root.setAttribute("data-theme", savedTheme);
}

themeButton.addEventListener("click", () => {
  const currentTheme = root.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "light" ? "dark" : "light";

  root.setAttribute("data-theme", newTheme);
  localStorage.setItem("dashboard-theme", newTheme);
});`,
    },
    {
      id: BLOCK_IDS.ch18Heading,
      type: 'heading',
      title: 'Chapter 18: Practical Exercises (1–5)',
    },
    {
      id: BLOCK_IDS.ch18Exercise,
      type: 'exercise',
      title: 'Practice Sandbox: Theme Tokens & Dual-Mode Switcher',
      language: 'css',
      starterCode: `/* Exercise 1 & 4: Primitive -> Semantic -> Component Tokens */
:root {
  color-scheme: light;
  --blue-600: #2563eb;
  --slate-50: #f8fafc;
  --slate-900: #0f172a;

  --primary-color: var(--blue-600);
  --secondary-color: #64748b;
  --base-font-size: 16px;
  --card-radius: 12px;
  --bg-color: var(--slate-50);
  --text-color: var(--slate-900);
}

/* Exercise 2: Dark Theme Override */
[data-theme="dark"] {
  color-scheme: dark;
  --primary-color: #60a5fa;
  --bg-color: #0f172a;
  --text-color: #f8fafc;
}

body {
  background: var(--bg-color);
  color: var(--text-color);
  font-size: var(--base-font-size);
}

.card {
  border-radius: var(--card-radius);
  border: 1px solid var(--secondary-color);
}`,
      expectedOutput: '3-tier CSS Custom Properties and [data-theme="dark"] tokens configured cleanly.',
      content: `Complete Exercises 1–5: (1) Declare 5 core variables and apply them to \`body\`, \`h1\`, \`button\`, \`.card\`; (2) Add \`[data-theme="dark"]\`; (3) Persist theme with \`localStorage\`; (4) Structure Primitive, Semantic, and Component tokens; (5) Extend with System theme and live font-size/spacing customization.`,
    },
    {
      id: BLOCK_IDS.ch19Heading,
      type: 'heading',
      title: 'Chapter 19: Knowledge Check Review & Interactive Quiz',
    },
    {
      id: BLOCK_IDS.ch19Questions,
      type: 'explanation',
      title: '15 Review Questions for Mastery',
      content: `1. What are CSS Custom Properties?
2. Which symbol prefix is required to declare a CSS Custom Property?
3. What is the role of \`:root\`?
4. What is the \`var()\` function used for?
5. What is a Fallback Value, and when does it apply?
6. How do Global Scope and Local Scope differ?
7. How does Variable Inheritance work in the DOM?
8. What role do Theme Tokens play in a Design System?
9. How do Primitive Tokens differ from Semantic Tokens?
10. What does \`@property\` enable?
11. What does \`prefers-color-scheme\` detect?
12. How does JavaScript update or read CSS Custom Properties?
13. How does \`localStorage\` support a Theme System?
14. Why should you prefer Semantic Naming?
15. What are the architectural benefits of Design Tokens?`,
    },
    {
      id: BLOCK_IDS.ch19Quiz,
      type: 'quiz',
      title: 'CSS Custom Properties & Theme Tokens Quiz (8 Questions)',
      questions: [
        {
          question: '1. Which syntax correctly declares a CSS Custom Property?',
          options: [
            '$primary-color: #2563eb;',
            '--primary-color: #2563eb;',
            '@primary-color: #2563eb;',
            'var-primary-color: #2563eb;',
          ],
          correctIndex: 1,
          explanation: 'CSS Custom Properties must begin with a double hyphen (--), e.g., --primary-color: #2563eb;.',
        },
        {
          question: '2. Which element does the :root selector target in an HTML document?',
          options: ['<body>', '<head>', '<html>', '<main>'],
          correctIndex: 2,
          explanation: ':root matches the top-level document root element, which is <html> in HTML.',
        },
        {
          question: '3. What happens with color: var(--color, red); if --color is set to 100px?',
          options: [
            'The browser uses red as the fallback',
            'The browser ignores fallback red because --color is already defined',
            'It throws a JavaScript error',
            'It converts 100px into #100px',
          ],
          correctIndex: 1,
          explanation: 'Fallback values only apply when the custom property is undefined, not when its value is an invalid type for the property.',
        },
        {
          question: '4. Which Design Token tier maps raw colors like --blue-600 to a purpose like --color-primary?',
          options: [
            'Primitive Tokens',
            'Semantic Tokens',
            'Inline Tokens',
            'Compiler Tokens',
          ],
          correctIndex: 1,
          explanation: 'Semantic Tokens assign meaningful roles (like --color-primary or --color-background) on top of Primitive Tokens.',
        },
        {
          question: '5. Why do we register a custom property with CSS @property?',
          options: [
            'To store cookies in localStorage',
            'To define syntax type, inheritance, and initial value so browsers can animate/transition it',
            'To import Sass files directly',
            'To disable CSS specificity',
          ],
          correctIndex: 1,
          explanation: '@property registers a typed custom property (e.g., <percentage> or <color>), enabling smooth CSS transitions.',
        },
        {
          question: '6. Which selector applies OS dark mode only when the user has NOT manually set data-theme?',
          options: [
            ':root[data-theme="dark"]',
            ':root:not([data-theme]) inside @media (prefers-color-scheme: dark)',
            'body > *',
            '@import dark.css',
          ],
          correctIndex: 1,
          explanation: 'Combining @media (prefers-color-scheme: dark) with :root:not([data-theme]) respects OS defaults without overriding explicit user choices.',
        },
        {
          question: '7. Which JavaScript method updates a CSS Custom Property directly on the root element?',
          options: [
            'document.documentElement.setVariable("--primary", "red")',
            'document.documentElement.style.setProperty("--primary", "red")',
            'window.css.update("--primary", "red")',
            'localStorage.setProperty("--primary", "red")',
          ],
          correctIndex: 1,
          explanation: 'element.style.setProperty("--name", value) sets an inline custom property dynamically at runtime.',
        },
        {
          question: '8. What is a key difference between CSS Custom Properties and Sass variables?',
          options: [
            'Sass variables work dynamically in browser JavaScript',
            'CSS Custom Properties live at runtime, inherit through the DOM, and update dynamically',
            'CSS Custom Properties require compilation before browsers run them',
            'Sass variables use -- instead of $',
          ],
          correctIndex: 1,
          explanation: 'CSS Custom Properties exist at browser runtime, obey DOM cascade/inheritance, and can be modified by JavaScript.',
        },
      ],
    },
    {
      id: BLOCK_IDS.ch20Conclusion,
      type: 'info',
      title: 'Chapter 20: Conclusion & 12 Key Takeaways',
      content: `CSS Custom Properties store reusable styling values, while **Theme Tokens** organize those values into a cohesive, scalable **Design System**.

### 12 Essential Takeaways
1. \`--variable-name\` declares a Custom Property.
2. \`var()\` reads a variable (with optional fallback).
3. \`:root\` exposes global variables across the document.
4. **Scope** controls where variables are visible.
5. **Inheritance** passes values down to child elements.
6. \`calc()\` computes typography, spacing, and layout math dynamically.
7. **Theme Tokens** structure colors, typography, spacing, radius, shadows, and motion.
8. **Light & Dark Themes** switch cleanly via \`[data-theme]\`.
9. **JavaScript** toggles themes and updates variables dynamically.
10. \`localStorage\` persists the user's chosen theme across reloads.
11. \`@property\` types custom properties for smooth animations.
12. \`prefers-color-scheme\` respects OS appearance settings.

**Study Advice:** Don't only read—write the code directly, customize token variables, and build your own Light/Dark dashboard powered by Design Tokens.`,
    },
  ],
};

export const CSS_CUSTOM_PROPERTIES_LESSON_KH = {
  title: 'CSS Custom Properties និង Theme Tokens',
  description:
    'រៀនបង្កើតប្រព័ន្ធគ្រប់គ្រងពណ៌ ទំហំ អក្សរ ចន្លោះ និង Theme (Light/Dark/System) ដោយប្រើ CSS Variables, Design Tokens Architecture 3 កម្រិត, calc(), @property និង JavaScript localStorage។',
  objectives: [
    'បង្កើត និងប្រើប្រាស់ CSS Custom Properties (--variable-name និង var()) ព្រមទាំង Fallback Value',
    'គ្រប់គ្រង Global Scope (:root), Local Scope, Variable Inheritance និង Variable Override',
    'គណនាទំហំអក្សរ Spacing និង Layout ដោយប្រើ calc() រួមជាមួយ Custom Properties',
    'រចនា Theme Tokens 3 កម្រិត (Primitive, Semantic, Component) សម្រាប់ Color, Typography, Spacing, Radius, Shadow និង Animation',
    'បង្កើតប្រព័ន្ធ Light Theme, Dark Theme និង System Theme (prefers-color-scheme) ព្រមទាំងរក្សាទុកក្នុង localStorage',
    'ប្រើប្រាស់ @property សម្រាប់ Animation និងជៀសវាងកំហុសញឹកញាប់ជាមួយ Sass Variables',
  ],
  commonMistakes: [
    'ភ្លេចសរសេរសញ្ញា Double Hyphen (--) នៅពីមុខឈ្មោះ Variable',
    'ភ្លេចប្រើ var() ពេលហៅយកតម្លៃ Custom Property មកប្រើក្នុង CSS',
    'យល់ច្រឡំថា Fallback Value ដំណើរការពេល Variable មានតម្លៃខុសប្រភេទ (ឧ. 100px សម្រាប់ color)',
    'បង្កើត Variable ក្នុង Local Scope ហើយព្យាយាមហៅប្រើនៅខាងក្រៅ Scope នោះ',
    'ច្រឡំ CSS Custom Properties (--var) ជាមួយ Sass Variables ($var)',
  ],
  summary:
    'CSS Custom Properties និង Theme Tokens គឺជាបច្ចេកទេសដ៏សំខាន់សម្រាប់ការអភិវឌ្ឍ Website និង Web Application សម័យទំនើប។ ការប្រើ :root, Scope, Inheritance, calc(), Theme Tokens 3 កម្រិត, @property, prefers-color-scheme និង JavaScript localStorage ជួយឱ្យអ្នកបង្កើត Design System ស្អាត និងងាយពង្រីក។',
  blocks: {
    [BLOCK_IDS.overview]: {
      title: 'CSS Variables, Design Tokens និងការគ្រប់គ្រង Theme',
      content: `- **កម្រិតសិក្សា៖** Beginner to Advanced
- **ប្រភេទមេរៀន៖** CSS Architecture & Modern Web Design
- **បច្ចេកវិទ្យា៖** HTML5, CSS3, JavaScript
- **គោលបំណង៖** រៀនបង្កើតប្រព័ន្ធគ្រប់គ្រងពណ៌ ទំហំ អក្សរ ចន្លោះ និង Theme របស់ Website ឱ្យមានរចនាសម្ព័ន្ធល្អ ងាយស្រួលគ្រប់គ្រង និងអាចពង្រីកបាន។`,
    },
    [BLOCK_IDS.ch1Guide]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើមអំពី CSS Custom Properties',
      content: `### ១.១. តើ CSS Custom Properties ជាអ្វី?
**CSS Custom Properties** គឺជាមុខងាររបស់ CSS ដែលអនុញ្ញាតឱ្យអ្នកបង្កើតអថេរ (**Variables**) សម្រាប់រក្សាទុកតម្លៃ CSS ផ្សេងៗ ដូចជា៖
- **ពណ៌ (Colors)**, **ទំហំអក្សរ (Font Sizes)**, **ចន្លោះ (Spacing)**
- **កម្រាស់ស៊ុម (Border Width)**, **រាងមូលជ្រុង (Border Radius)**, **ស្រមោល (Box Shadows)**
- **ទទឹង និងកម្ពស់ (Width & Height)**, **ចលនា (Animation Duration)**, **Transition Duration**

**អត្ថប្រយោជន៍៖** ប្រសិនបើអ្នកចង់ផ្លាស់ប្ដូរពណ៌ចម្បងរបស់ Website ពីពណ៌ខៀវទៅពណ៌បៃតង អ្នកគ្រាន់តែកែប្រែតម្លៃនៅកន្លែងតែមួយប៉ុណ្ណោះ។

### ១.២. ហេតុអ្វីបានជាត្រូវប្រើ CSS Custom Properties?
1. កាត់បន្ថយការសរសេរកូដដដែលៗ។
2. ងាយស្រួលកែប្រែរចនាប័ទ្ម Website។
3. ងាយស្រួលគ្រប់គ្រងពណ៌ទាំងមូល។
4. អាចបង្កើត Light Theme និង Dark Theme។
5. ធ្វើឱ្យ CSS មានរចនាសម្ព័ន្ធច្បាស់លាស់។
6. អាចប្រើជាមួយ JavaScript។
7. ជួយឱ្យការអភិវឌ្ឍ Website ធំៗមានភាពងាយស្រួល។
8. អាចបង្កើត Design System សម្រាប់ប្រើប្រាស់ទូទាំង Project (ឧ. ប៊ូតុង 100 ប្រើពណ៌តែមួយ)។`,
    },
    [BLOCK_IDS.ch1Code]: {
      title: 'ឧទាហរណ៍ ១.១៖ កាត់បន្ថយកូដដដែលៗដោយប្រើ --primary-color',
    },
    [BLOCK_IDS.ch2Heading]: {
      title: 'ជំពូកទី២៖ របៀបបង្កើត CSS Custom Properties និង :root',
    },
    [BLOCK_IDS.ch2Guide]: {
      title: '២.១ វិធីសាស្ត្របង្កើត Variables · ភាពប្រកាន់អក្សរតូចធំ · ២.២ តើ :root ជាអ្វី?',
      content: `### ២.១. វិធីសាស្ត្របង្កើត Variables
CSS Custom Properties មានទម្រង់សរសេរដោយប្រើសញ្ញា Double Hyphen (\`--\`) នៅពីមុខឈ្មោះអថេរ៖
\`selector { --variable-name: value; }\`

| Variable | Value | អត្ថន័យ |
|---|---|---|
| \`--main-color\` | \`blue\` | ពណ៌ចម្បង |
| \`--font-size\` | \`20px\` | ទំហំអក្សរ |
| \`--spacing\` | \`16px\` | ចន្លោះ |
| \`--border-radius\` | \`10px\` | រាងមូលជ្រុង |

**ចំណាំ៖** ឈ្មោះ Custom Properties ប្រកាន់អក្សរតូច និងធំខុសគ្នា (Case-sensitive) — \`--primary-color\` និង \`--Primary-color\` គឺជាអថេរផ្សេងគ្នា។

### ២.២. តើ \`:root\` ជាអ្វី?
\`:root\` គឺជា CSS Pseudo-class ដែលសំដៅទៅលើ Element ឫសគល់ (\`<html>\`) របស់ឯកសារ HTML។ ការដាក់អថេរក្នុង \`:root\` ធ្វើឱ្យវាអាចប្រើប្រាស់បានទូទាំង Document តាមរយៈ Inheritance ប៉ុន្តែអ្នកក៏អាចបង្កើតអថេរនៅក្នុង Selector ផ្សេងៗដើម្បីកំណត់ Scope ផងដែរ។`,
    },
    [BLOCK_IDS.ch2Code]: {
      title: 'ឧទាហរណ៍ ២.២៖ ការកំណត់ Variables ក្នុង :root នៃឯកសារ HTML',
    },
    [BLOCK_IDS.ch3Heading]: {
      title: 'ជំពូកទី៣៖ របៀបប្រើ var() និង Fallback Value',
    },
    [BLOCK_IDS.ch3Guide]: {
      title: '៣.១ អត្ថន័យ var() · ៣.២ CSS Properties · ៣.៣ Fallback Value',
      content: `### ៣.១. តើ \`var()\` ជាអ្វី?
\`var()\` គឺជា CSS Function ដែលប្រើសម្រាប់ហៅយកតម្លៃពី CSS Custom Properties (\`property: var(--variable-name);\`)។

### ៣.៣. ការប្រើ \`var()\` ជាមួយ Fallback Value
Fallback Value គឺជាតម្លៃជំនួស នៅពេលអថេរមិនទាន់ត្រូវបានកំណត់៖
\`property: var(--variable-name, fallback-value);\`

**ចំណាំសំខាន់៖** Fallback Value មិនមែនជាការត្រួតពិនិត្យភាពត្រឹមត្រូវនៃប្រភេទតម្លៃទេ។ ប្រសិនបើ \`--color: 100px;\` ហើយសរសេរ \`color: var(--color, red);\`, Browser នឹងមិនប្រើ \`red\` ជា Fallback ទេ ព្រោះអថេរមានតម្លៃរួចហើយ។`,
    },
    [BLOCK_IDS.ch3Code]: {
      title: 'ឧទាហរណ៍ ៣.២–៣.៣៖ ប្រើ var() ជាមួយ Card និង Fallback Value',
    },
    [BLOCK_IDS.ch4Heading]: {
      title: 'ជំពូកទី៤៖ CSS Custom Properties Scope និង Inheritance',
    },
    [BLOCK_IDS.ch4Guide]: {
      title: '៤.១–៤.៥ Scope, Global Scope, Local Scope, Inheritance និង Override',
      content: `- **៤.១ Scope**: វិសាលភាពដែលអថេរអាចប្រើប្រាស់បានតាមរចនាសម្ព័ន្ធ HTML DOM។ Element ខាងក្រៅ \`.container\` មិនអាចទទួលតម្លៃពី \`.container\` តាម Inheritance បានទេ។
- **៤.២ Global Scope**: អថេរកំណត់ក្នុង \`:root\` អាចប្រើបានទូទាំង Document។
- **៤.៣ Local Scope**: អថេរកំណត់ក្នុង Selector ជាក់លាក់ (ឧ. \`.card\`) ប្រើបានតែក្នុង \`.card\` និងកូនរបស់វា។
- **៤.៤ Variable Inheritance**: Element កូន (ដូចជា \`.child p\`) ទទួលតម្លៃពី Element មេ (\`.parent\`)។
- **៤.៥ Variable Override**: ការកំណត់តម្លៃឡើងវិញក្នុង \`.card\` (\`--primary-color: red;\`) ជំនួសតម្លៃ \`:root\` តែនៅក្នុង \`.card\` ប៉ុណ្ណោះ។`,
    },
    [BLOCK_IDS.ch4Code]: {
      title: 'ឧទាហរណ៍ ៤.២–៤.៥៖ Global Scope, Local Scope និង Variable Override',
    },
    [BLOCK_IDS.ch5Heading]: {
      title: 'ជំពូកទី៥៖ CSS Custom Properties ជាមួយ calc()',
    },
    [BLOCK_IDS.ch5Code]: {
      title: 'ឧទាហរណ៍ ៥.១–៥.៣៖ គណនាទំហំអក្សរ Spacing និង Sidebar Layout ដោយប្រើ calc()',
    },
    [BLOCK_IDS.ch67Heading]: {
      title: 'ជំពូកទី៦ និងទី៧៖ Theme Tokens និងប្រភេទនៃ Theme Tokens',
    },
    [BLOCK_IDS.ch67Guide]: {
      title: '៦.១ និយមន័យ Theme Tokens · ៧.១–៧.៦ ប្រភេទ Tokens ទាំង ៦',
      content: `**Theme Tokens** គឺជាការកំណត់តម្លៃរចនាប័ទ្មដែលមានឈ្មោះច្បាស់លាស់ សម្រាប់ប្រើប្រាស់ក្នុង Design System របស់ Website ឬ Application៖
1. **Color Tokens (៧.១)**: ពណ៌ចម្បង, Success, Warning, Danger, ស, ខ្មៅ និងប្រផេះ។
2. **Typography Tokens (៧.២)**: Font Family, Font Size, Font Weight និង Line Height។
3. **Spacing Tokens (៧.៣)**: ជំហានចន្លោះ (\`4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px\`)។
4. **Border Radius Tokens (៧.៤)**: ភាពមូលជ្រុងចាប់ពី \`0\` ដល់ \`9999px\` (\`--radius-full\`)។
5. **Shadow Tokens (៧.៥)**: កម្រិតស្រមោល \`--shadow-sm\`, \`--shadow-md\`, \`--shadow-lg\`។
6. **Animation Tokens (៧.៦)**: រយៈពេល \`150ms, 300ms, 500ms\` និង Easing curves។`,
    },
    [BLOCK_IDS.ch67Code]: {
      title: 'ឧទាហរណ៍ ៧.១–៧.៦៖ កម្រង Theme Tokens ពេញលេញក្នុង :root',
    },
    [BLOCK_IDS.ch8Heading]: {
      title: 'ជំពូកទី៨៖ ការបង្កើត Light Theme និង Dark Theme',
    },
    [BLOCK_IDS.ch8Guide]: {
      title: '៨.១ Light Theme · ៨.២ Dark Theme · ៨.៣ ប្រព័ន្ធ Theme ពេញលេញ',
      content: `- **Light Theme (៨.១)**: ផ្ទៃខាងក្រោយភ្លឺ (\`#ffffff\`, \`#f8fafc\`) និងពណ៌អក្សរងងឹត (\`#1e293b\`)។
- **Dark Theme (៨.២)**: ផ្ទៃខាងក្រោយងងឹត (\`#0f172a\`, \`#1e293b\`) និងពណ៌អក្សរស្រាល (\`#f8fafc\`)។
- **ប្រព័ន្ធប្ដូរ Theme (៨.៣)**: កំណត់ Light Theme ក្នុង \`:root\` និង Dark Theme ក្នុង \`[data-theme="dark"]\` ព្រមជាមួយ \`color-scheme: light / dark\`។`,
    },
    [BLOCK_IDS.ch8Code]: {
      title: 'ឧទាហរណ៍ ៨.៣៖ ប្រព័ន្ធ Light Theme និង Dark Theme ពេញលេញ',
    },
    [BLOCK_IDS.ch9Heading]: {
      title: 'ជំពូកទី៩៖ ការប្រើ JavaScript ដើម្បីប្ដូរ Theme និង localStorage',
    },
    [BLOCK_IDS.ch9HtmlCode]: {
      title: '៩.១ កូដ HTML សម្រាប់ប៊ូតុងប្ដូរ Theme និង Card',
    },
    [BLOCK_IDS.ch9JsCode]: {
      title: '៩.៣–៩.៤ កូដ JavaScript ប្ដូរ Theme និងរក្សាទុកក្នុង localStorage',
    },
    [BLOCK_IDS.ch10Heading]: {
      title: 'ជំពូកទី១០៖ ការប្រើ @property សម្រាប់ Typed Variables និង Animation',
    },
    [BLOCK_IDS.ch10Guide]: {
      title: '១០.១ @property (syntax, inherits, initial-value) និង ១០.២ Animation',
      content: `\`@property\` គឺជា CSS At-rule ដែលអនុញ្ញាតឱ្យអ្នកកំណត់លក្ខណៈរបស់ CSS Custom Properties ជាក់លាក់៖
- \`syntax\`: ប្រភេទតម្លៃ (ឧ. \`"<color>"\`, \`"<percentage>"\`)។
- \`inherits\`: ការស្នងតម្លៃទៅ Element កូន (\`true\` ឬ \`false\`)។
- \`initial-value\`: តម្លៃដំបូង។

**ចំណាំ៖** Browser ចាស់ៗមួយចំនួនអាចមិនគាំទ្រ \`@property\` គួរពិនិត្យ Browser Compatibility មុនប្រើក្នុង Project ពិត។`,
    },
    [BLOCK_IDS.ch10Code]: {
      title: 'ឧទាហរណ៍ ១០.២៖ ប្រើ @property ដើម្បីធ្វើ Transition លើ --progress',
    },
    [BLOCK_IDS.ch11Heading]: {
      title: 'ជំពូកទី១១៖ Design Tokens Architecture (3 កម្រិត)',
    },
    [BLOCK_IDS.ch11Guide]: {
      title: '១១.១–១១.២ Primitive Tokens · Semantic Tokens · Component Tokens',
      content: `សម្រាប់ Project ធំៗ (Dashboard, Admin Panel, E-commerce, LMS, SaaS, Enterprise Web App) គួររៀបចំ Tokens ជា **៣ កម្រិត**៖
1. **កម្រិតទី១ — Primitive Tokens**: តម្លៃដើមពិតប្រាកដ (\`--blue-600\`, \`--gray-300\`, \`--white\`)។
2. **កម្រិតទី២ — Semantic Tokens**: ឈ្មោះបញ្ជាក់ពីតួនាទី (\`--color-primary: var(--blue-600)\`, \`--color-background\`, \`--color-text\`)។
3. **កម្រិតទី៣ — Component Tokens**: អថេរប្រើផ្ទាល់លើ Component (\`--button-background\`, \`--card-radius\`)។`,
    },
    [BLOCK_IDS.ch11Code]: {
      title: 'ឧទាហរណ៍ ១១.២៖ Design Tokens Architecture ទាំង ៣ កម្រិត',
    },
    [BLOCK_IDS.ch12Heading]: {
      title: 'ជំពូកទី១២៖ ការរៀបចំ CSS Files សម្រាប់ Theme System',
    },
    [BLOCK_IDS.ch12Guide]: {
      title: 'រចនាសម្ព័ន្ធ Folder និងកំណត់ចំណាំ Performance',
      content: `នៅក្នុង Project ធំៗ គួរចែកឯកសារ CSS ជាក្រុម (\`tokens/\`, \`themes/\`, \`components/\`)៖
\`\`\`text
project/
├── index.html
├── css/
│   ├── main.css
│   ├── tokens/     (colors.css, typography.css, spacing.css, shadows.css)
│   ├── themes/     (light.css, dark.css)
│   └── components/ (buttons.css, cards.css, navbar.css)
└── js/theme.js
\`\`\`
**ចំណាំ៖** \`@import\` អាចបង្កើតការផ្ទុក CSS ជាលំដាប់ និងប៉ះពាល់ Performance។ សម្រាប់ Project ធំៗ គួរប្រើ CSS Bundler ដើម្បីបញ្ចូលឯកសារទាំងនេះជាឯកសារតែមួយ។`,
    },
    [BLOCK_IDS.ch12Code]: {
      title: 'ឧទាហរណ៍ ១២.១–១២.៥៖ ការចែក CSS Modules (main, light, dark, buttons)',
    },
    [BLOCK_IDS.ch13Heading]: {
      title: 'ជំពូកទី១៣៖ ការប្រើ prefers-color-scheme (System Theme)',
    },
    [BLOCK_IDS.ch13Code]: {
      title: 'ឧទាហរណ៍ ១៣.១–១៣.២៖ គាំទ្រជម្រើស Light, Dark និង System Theme',
    },
    [BLOCK_IDS.ch14Heading]: {
      title: 'ជំពូកទី១៤៖ ការប្រើ CSS Custom Properties ជាមួយ JavaScript ដោយផ្ទាល់',
    },
    [BLOCK_IDS.ch14Code]: {
      title: 'ឧទាហរណ៍ ១៤.១–១៤.៣៖ setProperty(), getPropertyValue() និង removeProperty()',
    },
    [BLOCK_IDS.ch1516Heading]: {
      title: 'ជំពូកទី១៥ និងទី១៦៖ Best Practices និងកំហុសដែលជួបប្រទះញឹកញាប់',
    },
    [BLOCK_IDS.ch15Guide]: {
      title: 'ជំពូកទី១៥៖ Best Practices ទាំង ៥ សម្រាប់ CSS Custom Properties',
      content: `1. **១៥.១ ប្រើឈ្មោះឱ្យមានន័យ**: ប្រើ \`--primary-color\`, \`--base-font-size\`, \`--card-radius\` ជំនួស \`--c1, --x2, --v3\`។
2. **១៥.២ រៀបចំ Variables ជាក្រុម**: បែងចែកជា Colors, Typography, Spacing, Radius។
3. **១៥.៣ ប្រើ Semantic Naming**: ប្រើ \`--background-color\`, \`--text-color\`, \`--button-background\` (រក្សា \`--blue-500\` សម្រាប់ Primitive Tokens)។
4. **១៥.៤ កុំបង្កើត Variables ច្រើនដោយមិនចាំបាច់**: បង្កើតតែ Variables ដែលអាចប្រើឡើងវិញបានពិតប្រាកដ។
5. **១៥.៥ គិតគូរអំពី Accessibility**: ពិនិត្យ Color Contrast រវាងពណ៌អក្សរ និងផ្ទៃខាងក្រោយជានិច្ច។`,
    },
    [BLOCK_IDS.ch16Warning]: {
      title: 'ជំពូកទី១៦៖ កំហុសញឹកញាប់ទាំង ៥ និងការប្រៀបធៀបជាមួយ Sass Variables',
      content: `- **១៦.១ ភ្លេចសរសេរ Double Hyphen (\`--\`)**: \`primary-color: blue;\` មិនដំណើរការទេ ត្រូវសរសេរ \`--primary-color: blue;\`។
- **១៦.២ ភ្លេចប្រើ \`var()\`**: \`color: --primary-color;\` ខុស ត្រូវសរសេរ \`color: var(--primary-color);\`។
- **១៦.៣ Variable មិនស្ថិតក្នុង Scope**: Element ខាងក្រៅ \`.container\` មិនអាចអាន Variable ដែលដាក់តែក្នុង \`.container\` បានទេ។
- **១៦.៤ ប្រើតម្លៃមិនត្រឹមត្រូវ**: កុំដាក់ \`20px\` ឱ្យ \`background-color\`។
- **១៦.៥ ច្រឡំ Custom Properties ជាមួយ Sass Variables**:

| CSS Custom Properties | Sass Variables |
|---|---|
| ប្រើសញ្ញា \`--\` | ប្រើសញ្ញា \`$\` |
| ប្រើ \`var()\` ដើម្បីហៅ | ប្រើឈ្មោះអថេរដោយផ្ទាល់ |
| មាននៅក្នុង Browser Runtime | ត្រូវ Compile ជា CSS |
| គាំទ្រ Inheritance | មិនដំណើរការតាម CSS Inheritance |
| អាចកែប្រែដោយ JavaScript | មិនមានជា Sass Variable នៅ Runtime |`,
    },
    [BLOCK_IDS.ch17Heading]: {
      title: 'ជំពូកទី១៧៖ គម្រោងអនុវត្តជាក់ស្តែង — Modern Theme Dashboard',
    },
    [BLOCK_IDS.ch17HtmlCode]: {
      title: '១៧.១ កូដ HTML នៃ Modern Theme Dashboard',
    },
    [BLOCK_IDS.ch17CssCode]: {
      title: '១៧.២ កូដ CSS ពេញលេញ (Light/Dark + Responsive Layout)',
    },
    [BLOCK_IDS.ch17JsCode]: {
      title: '១៧.៣–១៧.៤ កូដ JavaScript ប្ដូរ Theme និងរក្សាទុកក្នុង localStorage',
    },
    [BLOCK_IDS.ch18Heading]: {
      title: 'ជំពូកទី១៨៖ លំហាត់អនុវត្ត (លំហាត់ទី១ ដល់ ទី៥)',
    },
    [BLOCK_IDS.ch18Exercise]: {
      title: 'ប្រអប់អនុវត្ត៖ ប្រព័ន្ធ Theme Tokens និង Light/Dark Theme',
      content: `អនុវត្តលំហាត់ទាំង ៥៖ (១) បង្កើត Variables ចំនួន 5 ប្រើលើ \`body, h1, button, .card\`; (២) បន្ថែម \`[data-theme="dark"]\`; (៣) បង្កើត JavaScript Theme Switcher + \`localStorage\`; (៤) បែងចែក Design Tokens ជា Primitive, Semantic និង Component; (៥) បន្ថែម System Theme និងការប្ដូរទំហំអក្សរ/ចន្លោះ។`,
    },
    [BLOCK_IDS.ch19Heading]: {
      title: 'ជំពូកទី១៩៖ សំណួរត្រួតពិនិត្យចំណេះដឹង និង Quiz អនុវត្ត',
    },
    [BLOCK_IDS.ch19Questions]: {
      title: 'សំណួរត្រួតពិនិត្យចំណេះដឹងទាំង ១៥',
      content: `១. តើ CSS Custom Properties គឺជាអ្វី?
២. តើសញ្ញាអ្វីដែលត្រូវប្រើសម្រាប់បង្កើត CSS Custom Properties?
៣. តើ \`:root\` មានតួនាទីអ្វី?
៤. តើ \`var()\` ប្រើសម្រាប់អ្វី?
៥. តើ Fallback Value មានន័យដូចម្ដេច?
៦. តើ Global Scope និង Local Scope ខុសគ្នាដូចម្ដេច?
៧. តើ Variable Inheritance ជាអ្វី?
៨. តើ Theme Tokens មានតួនាទីអ្វី?
៩. តើ Primitive Tokens និង Semantic Tokens ខុសគ្នាដូចម្ដេច?
១០. តើ \`@property\` ប្រើសម្រាប់អ្វី?
១១. តើ \`prefers-color-scheme\` មានតួនាទីអ្វី?
១២. តើ JavaScript អាចកែប្រែ CSS Custom Properties ដោយរបៀបណា?
១៣. តើ \`localStorage\` អាចជួយដល់ Theme System ដូចម្ដេច?
១៤. ហេតុអ្វីបានជាគួរប្រើ Semantic Naming?
១៥. តើ Design Tokens Architecture មានអត្ថប្រយោជន៍អ្វីខ្លះ?`,
    },
    [BLOCK_IDS.ch19Quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង CSS Custom Properties & Theme Tokens (៨ សំណួរ)',
      questions: [
        {
          question: '១. តើទម្រង់ណាមួយត្រឹមត្រូវសម្រាប់បង្កើត CSS Custom Property?',
          options: [
            '$primary-color: #2563eb;',
            '--primary-color: #2563eb;',
            '@primary-color: #2563eb;',
            'var-primary-color: #2563eb;',
          ],
          explanation: 'CSS Custom Properties ត្រូវចាប់ផ្ដើមដោយសញ្ញា Double Hyphen (--) ឧទាហរណ៍ --primary-color: #2563eb;។',
        },
        {
          question: '២. តើ :root សំដៅទៅលើ Element ណាមួយក្នុងឯកសារ HTML?',
          options: ['<body>', '<head>', '<html>', '<main>'],
          explanation: ':root សំដៅលើ Element ឫសគល់របស់ឯកសារ HTML ដែលជា Element <html>។',
        },
        {
          question: '៣. តើនឹងមានអ្វីកើតឡើងសម្រាប់ color: var(--color, red); ប្រសិនបើ --color: 100px;?',
          options: [
            'Browser នឹងប្រើពណ៌ red ជា Fallback',
            'Browser នឹងមិនប្រើ red ជា Fallback ទេ ព្រោះអថេរមានតម្លៃរួចហើយ',
            'វាបង្កើត JavaScript Error',
            'វាបម្លែង 100px ទៅជា #100px',
          ],
          explanation: 'Fallback Value ប្រើបានតែពេលអថេរមិនមានតម្លៃប៉ុណ្ណោះ មិនមែនពេលអថេរមានតម្លៃខុសប្រភេទសម្រាប់ CSS Property នោះទេ។',
        },
        {
          question: '៤. តើ Token កម្រិតណាមួយដែលបញ្ជាក់ពីតួនាទី (ដូចជា --color-primary: var(--blue-600))?',
          options: [
            'Primitive Tokens',
            'Semantic Tokens',
            'Inline Tokens',
            'Compiler Tokens',
          ],
          explanation: 'Semantic Tokens បញ្ជាក់ពីតួនាទីរបស់តម្លៃនីមួយៗ ដោយភ្ជាប់ទៅ Primitive Tokens។',
        },
        {
          question: '៥. ហេតុអ្វីបានជាយើងចុះបញ្ជីអថេរជាមួយ @property?',
          options: [
            'ដើម្បីរក្សាទុក Cookie ក្នុង localStorage',
            'ដើម្បីកំណត់ syntax, inherits និង initial-value ដែលអនុញ្ញាតឱ្យធ្វើ Animation/Transition បាន',
            'ដើម្បីនាំចូល Sass ដោយផ្ទាល់',
            'ដើម្បីបិទ CSS specificity',
          ],
          explanation: '@property កំណត់ប្រភេទទិន្នន័យឱ្យ Custom Property (ដូចជា <percentage> ឬ <color>) ដើម្បីឱ្យ Browser អាចធ្វើ Transition បានរលូន។',
        },
        {
          question: '៦. តើ Selector ណាមួយប្រើ System Dark Mode តែនៅពេលអ្នកប្រើមិនទាន់កំណត់ data-theme?',
          options: [
            ':root[data-theme="dark"]',
            ':root:not([data-theme]) នៅក្នុង @media (prefers-color-scheme: dark)',
            'body > *',
            '@import dark.css',
          ],
          explanation: 'ការប្រើ @media (prefers-color-scheme: dark) រួមជាមួយ :root:not([data-theme]) អនុវត្ត System Theme ដោយមិនប៉ះពាល់ជម្រើស Light/Dark ដែលអ្នកប្រើបានរើសផ្ទាល់។',
        },
        {
          question: '៧. តើ Method JavaScript ណាមួយកែប្រែ CSS Custom Property លើ Root Element?',
          options: [
            'document.documentElement.setVariable("--primary", "red")',
            'document.documentElement.style.setProperty("--primary", "red")',
            'window.css.update("--primary", "red")',
            'localStorage.setProperty("--primary", "red")',
          ],
          explanation: 'style.setProperty("--name", value) កែប្រែតម្លៃ Custom Property ដោយផ្ទាល់នៅ Browser Runtime។',
        },
        {
          question: '៨. តើអ្វីជាភាពខុសគ្នាសំខាន់រវាង CSS Custom Properties និង Sass Variables?',
          options: [
            'Sass Variables ដំណើរការជាមួយ JavaScript ក្នុង Browser',
            'CSS Custom Properties មាននៅ Browser Runtime គាំទ្រ Inheritance និងកែប្រែដោយ JavaScript បាន',
            'CSS Custom Properties ត្រូវ Compile មុន Browser អាចប្រើបាន',
            'Sass Variables ប្រើសញ្ញា -- ជំនួស $',
          ],
          explanation: 'CSS Custom Properties ដំណើរការនៅ Browser Runtime, គាំទ្រ DOM Inheritance និងអាចកែប្រែដោយ JavaScript ផ្ទាល់។',
        },
      ],
    },
    [BLOCK_IDS.ch20Conclusion]: {
      title: 'ជំពូកទី២០៖ សេចក្ដីសន្និដ្ឋាន និងចំណុចសំខាន់ទាំង ១២',
      content: `CSS Custom Properties ជួយឱ្យយើងរក្សាទុក និងប្រើប្រាស់តម្លៃ CSS ឡើងវិញបាន ចំណែក **Theme Tokens** ជួយរៀបចំតម្លៃទាំងនោះឱ្យមានប្រព័ន្ធ និងមានស្តង់ដារ។

### ចំណេះដឹងសំខាន់ៗទាំង ១២ ដែលត្រូវចងចាំ
1. \`--variable-name\` ប្រើសម្រាប់បង្កើត Custom Property។
2. \`var()\` ប្រើសម្រាប់ហៅយកតម្លៃ Variable (និង Fallback)។
3. \`:root\` ប្រើសម្រាប់កំណត់ Variables នៅកម្រិត Root។
4. **Scope** កំណត់វិសាលភាពប្រើប្រាស់របស់ Variables។
5. **Inheritance** អនុញ្ញាតឱ្យ Element កូនទទួលតម្លៃពី Element មេ។
6. \`calc()\` អនុញ្ញាតឱ្យគណនាតម្លៃ CSS។
7. **Theme Tokens** ជួយរៀបចំ Design System។
8. **Light Theme និង Dark Theme** អាចគ្រប់គ្រងដោយ Custom Properties។
9. **JavaScript** អាចកែប្រែ Variables និងប្ដូរ Theme។
10. \`localStorage\` អាចរក្សាទុក Theme ដែលអ្នកប្រើប្រាស់បានជ្រើសរើស។
11. \`@property\` អនុញ្ញាតឱ្យកំណត់លក្ខណៈរបស់ Custom Properties។
12. \`prefers-color-scheme\` អាចរកឃើញចំណង់ចំណូលចិត្ត Theme របស់ប្រព័ន្ធអ្នកប្រើប្រាស់។

**ដំបូន្មានសម្រាប់អ្នកសិក្សា៖** កុំត្រឹមតែអានមេរៀននេះប៉ុណ្ណោះ — សូមសាកល្បងសរសេរកូដផ្ទាល់ កែប្រែ Variables និងបង្កើត Dashboard ដោយប្រើ Design Tokens។`,
    },
  },
};
