import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  overview: 'lesson-html5-1-b01',
  ch1Guide: 'lesson-html5-1-b02',
  ch1Code: 'lesson-html5-1-b03',
  ch2Heading: 'lesson-html5-1-b04',
  ch2Guide: 'lesson-html5-1-b05',
  ch2HeaderNavCode: 'lesson-html5-1-b06',
  ch2MainAsideFooterGuide: 'lesson-html5-1-b07',
  ch2MainAsideFooterCode: 'lesson-html5-1-b08',
  ch3Heading: 'lesson-html5-1-b09',
  ch3Guide: 'lesson-html5-1-b10',
  ch3FullDocCode: 'lesson-html5-1-b11',
  ch4Heading: 'lesson-html5-1-b12',
  ch4Guide: 'lesson-html5-1-b13',
  ch4Code: 'lesson-html5-1-b14',
  ch5Heading: 'lesson-html5-1-b15',
  ch5Guide: 'lesson-html5-1-b16',
  ch5Code: 'lesson-html5-1-b17',
  ch6Heading: 'lesson-html5-1-b18',
  ch6Guide: 'lesson-html5-1-b19',
  ch6Code: 'lesson-html5-1-b20',
  ch7Heading: 'lesson-html5-1-b21',
  ch7Guide: 'lesson-html5-1-b22',
  ch7HtmlCode: 'lesson-html5-1-b23',
  ch7CssCode: 'lesson-html5-1-b24',
  ch8Heading: 'lesson-html5-1-b25',
  ch8HtmlCode: 'lesson-html5-1-b26',
  ch8CssCode: 'lesson-html5-1-b27',
  ch8FolderGuide: 'lesson-html5-1-b28',
  ch9Heading: 'lesson-html5-1-b29',
  ch9MistakesWarn: 'lesson-html5-1-b30',
  ch9FixesCode: 'lesson-html5-1-b31',
  ch10Heading: 'lesson-html5-1-b32',
  ch10Guide: 'lesson-html5-1-b33',
  ch10TemplateCode: 'lesson-html5-1-b34',
  practiceHeading: 'lesson-html5-1-b35',
  practiceExercise: 'lesson-html5-1-b36',
  practiceQuiz: 'lesson-html5-1-b37',
  ch11Conclusion: 'lesson-html5-1-b38',
} as const;

export const SEMANTIC_LANDMARKS_LESSON: Lesson = {
  id: 'lesson-html5-1',
  courseId: 'course-html5-foundations',
  orderIndex: 1,
  title: 'Semantic Landmarks & Document Structure',
  description:
    'Master Semantic HTML5, Landmark Roles (<header>, <nav>, <main>, <aside>, <footer>), full Document Structure, Sectioning Elements (<section>, <article>, <div>), Heading Hierarchies, ARIA Landmarks, Skip Navigation, and Keyboard Accessibility.',
  durationMinutes: 60,
  published: true,
  objectives: [
    'Distinguish Semantic HTML elements from generic <div> containers and explain their benefits for readability, SEO, accessibility, and maintainability',
    'Structure pages using Semantic Landmarks (<header>, <nav>, <main>, <aside>, <footer>) and follow top-level vs nested role rules',
    'Construct a valid HTML5 document tree (<!DOCTYPE html>, <html lang>, <head>, UTF-8, viewport, <title>, <body>)',
    'Choose accurately between <section>, <article>, and <div> and maintain strict <h1>–<h6> heading hierarchies',
    'Apply native HTML before ARIA, label multiple landmarks with aria-label / aria-labelledby, and build keyboard-accessible Skip Links',
    'Avoid common pitfalls such as multiple <main> landmarks, overusing <nav>, missing lang, and redundant ARIA roles',
  ],
  expectedOutput:
    'A standards-compliant, accessible Study Code semantic HTML5 page with skip navigation, labeled landmarks, proper headings, and responsive CSS focus styles.',
  commonMistakes: [
    'Using generic <div> elements for headers, navigation bars, main content, and footers instead of semantic tags',
    'Placing multiple visible <main> landmarks on the same document or nesting repeated headers inside <main>',
    'Wrapping every single link (like "Read More") inside a <nav> element instead of reserving <nav> for major navigation blocks',
    'Skipping heading levels (e.g. jumping from <h1> directly to <h4>) just to alter font size',
    'Omitting the lang attribute on <html> or adding redundant role="navigation" onto <nav>',
  ],
  summary:
    'Semantic Landmarks and clean Document Structure form the backbone of accessible, maintainable, standards-compliant web architecture. Using native HTML5 elements, ordered headings, skip links, and concise ARIA labels ensures every browser and assistive technology understands your page.',
  blocks: [
    {
      id: BLOCK_IDS.overview,
      type: 'info',
      title: 'Semantic Landmarks & Document Structure Roadmap',
      content: `- **Scope:** Chapters 1–11 (Semantic HTML, Landmarks, Document Structure, Sectioning, Headings, ARIA, Keyboard & Skip Links, Capstone Website, Mistakes & Best Practices)
- **Standards:** HTML Living Standard & Web Accessibility (WCAG 2.2)
- **Goal:** Build web documents that browsers, search engines, screen readers, and engineering teams can navigate effortlessly.`,
    },
    {
      id: BLOCK_IDS.ch1Guide,
      type: 'explanation',
      title: 'Chapter 1: Introduction to Semantic HTML',
      content: `### 1.1 What is Semantic HTML?
**Semantic HTML** uses HTML elements that clearly describe the meaning, role, and purpose of web content—rather than relying on generic containers with arbitrary class names.

### 1.2 Five Key Reasons to Use Semantic HTML
1. **Readable Code:** Developers immediately recognize page structure without reading every class or ID.
2. **Better SEO Structure:** Search engines interpret page sections and content hierarchy more accurately (note: semantics alone do not guarantee top rankings, but they give search engines clear structure).
3. **Stronger Accessibility:** Screen readers rely on semantic landmarks to help blind or low-vision users jump directly to key areas.
4. **Easier Maintenance:** Large projects stay clean and predictable as teams scale.
5. **Web Standards Compliance:** Aligns directly with the HTML Living Standard.`,
    },
    {
      id: BLOCK_IDS.ch1Code,
      type: 'code',
      title: '1.1 Non-Semantic <div> Markup vs Semantic HTML5',
      language: 'html',
      content: `<!-- Non-semantic HTML: browser cannot infer meaning from class names -->
<div class="header">
  <div class="logo">Study Code</div>
  <div class="navigation">
    <div>Home</div>
    <div>About</div>
    <div>Contact</div>
  </div>
</div>
<div class="main-content">
  <div class="article">
    <div class="title">Learn HTML</div>
    <div class="content">HTML is the foundation of web development.</div>
  </div>
</div>
<div class="footer">Copyright 2026</div>

<!-- Semantic HTML: clear roles for browsers, SEO, and screen readers -->
<header>
  <h1>Study Code</h1>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
    <a href="/contact">Contact</a>
  </nav>
</header>
<main>
  <article>
    <h2>Learn HTML</h2>
    <p>HTML is the foundation of web development.</p>
  </article>
</main>
<footer>
  <p>Copyright 2026</p>
</footer>`,
    },
    {
      id: BLOCK_IDS.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: What are Semantic Landmarks?',
    },
    {
      id: BLOCK_IDS.ch2Guide,
      type: 'explanation',
      title: '2.1 Page Region Map & 2.2 Semantic Landmark Elements Table',
      content: `**Semantic Landmarks** divide a page into major functional regions so users and assistive technologies (such as screen readers) can orient themselves quickly:
\`\`\`text
Website
├── Header
├── Navigation
├── Main
│   ├── Article
│   ├── Section
│   └── Aside
└── Footer
\`\`\`

| HTML Element | Landmark Role | Purpose |
|---|---|---|
| \`<header>\` | \`banner\`* | Page or section header (logo, title, search, nav) |
| \`<nav>\` | \`navigation\` | Major navigation links |
| \`<main>\` | \`main\` | Dominant primary content of the document |
| \`<aside>\` | \`complementary\` | Related or supplemental content |
| \`<footer>\` | \`contentinfo\`* | Page or section footer metadata |
| \`<section>\` | Generic* | Thematic grouping of content |
| \`<article>\` | \`article\` | Self-contained independent content |

**Important Notes:**
- \`<header>\` gets the \`banner\` landmark role and \`<footer>\` gets \`contentinfo\` **only** when placed at the top document/\`body\` level—not when nested inside \`<article>\` or \`<section>\`.
- \`<section>\` and \`<article>\` do not automatically act as top-level landmarks (a \`<section>\` gains a region landmark only when given an accessible name like \`aria-labelledby\`).`,
    },
    {
      id: BLOCK_IDS.ch2HeaderNavCode,
      type: 'code',
      title: '2.3 <header> & 2.4 <nav> (Main & Breadcrumb Navigation)',
      language: 'html',
      content: `<header>
  <h1>Study Code</h1>
  <p>Learn Programming Step by Step</p>

  <!-- Distinguish multiple <nav> landmarks using aria-label -->
  <nav aria-label="Main Navigation">
    <ul>
      <li><a href="/">Home</a></li>
      <li><a href="/courses">Courses</a></li>
      <li><a href="/tutorials">Tutorials</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  </nav>
</header>

<nav aria-label="Breadcrumb">
  <a href="/">Home</a>
  <span aria-hidden="true"> / </span>
  <a href="/courses">Courses</a>
  <span aria-hidden="true"> / </span>
  <span>HTML</span>
</nav>`,
    },
    {
      id: BLOCK_IDS.ch2MainAsideFooterGuide,
      type: 'explanation',
      title: '2.5 <main> · 2.6 <aside> · 2.7 <footer> Guidelines',
      content: `- **\`<main>\` (2.5)**: Holds the unique primary content of the page. Include **one** visible \`<main>\` per document, and never place site-wide repeated headers, footers, or global navbars inside it.
- **\`<aside>\` (2.6)**: Holds tangentially related content such as Related Lessons, sidebars, author notes, or ads. Note: \`<aside>\` represents semantic meaning, not visual position—CSS decides whether it sits on the left, right, or bottom.
- **\`<footer>\` (2.7)**: Contains copyright notices, contact details, Privacy Policy, Terms, social links, or author info (and can also appear inside \`<article>\` as an article footer).`,
    },
    {
      id: BLOCK_IDS.ch2MainAsideFooterCode,
      type: 'code',
      title: '2.5–2.7 <main>, <aside>, and <footer> in Action',
      language: 'html',
      content: `<main>
  <article>
    <h1>Learn CSS</h1>
    <p>CSS is used to style HTML documents.</p>
  </article>

  <aside>
    <h2>Related Lessons</h2>
    <ul>
      <li><a href="#">CSS Selectors</a></li>
      <li><a href="#">CSS Flexbox</a></li>
      <li><a href="#">CSS Grid</a></li>
    </ul>
  </aside>
</main>

<footer>
  <p>&copy; 2026 Study Code. All Rights Reserved.</p>
  <nav aria-label="Footer Navigation">
    <a href="/privacy">Privacy Policy</a>
    <a href="/terms">Terms</a>
    <a href="/contact">Contact</a>
  </nav>
</footer>`,
    },
    {
      id: BLOCK_IDS.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: HTML Document Structure',
    },
    {
      id: BLOCK_IDS.ch3Guide,
      type: 'explanation',
      title: '3.1–3.3 Anatomy of a Complete HTML5 Document',
      content: `A proper HTML document defines: (1) Document type, (2) Document metadata, (3) Title, (4) Primary language, (5) Visible body content, (6) Section structure, and (7) Content relationships.

1. **\`<!DOCTYPE html>\`**: Triggers browser **Standards Mode**.
2. **\`<html lang="en">\` / \`<html lang="km">\`**: Root element declaring document language for screen readers, search engines, and pronunciation engines.
3. **\`<head>\`**: Non-rendered document metadata:

| Element | Role |
|---|---|
| \`<title>\` | Browser tab, bookmark, and search result title |
| \`<meta>\` | Character set, viewport, SEO description |
| \`<link>\` | External stylesheets and icons |
| \`<style>\` | Embedded CSS |
| \`<script>\` | Linked or inline JavaScript |
| \`<base>\` | Base URL for relative links |

4. **\`<meta charset="UTF-8">\`**: Supports Khmer, English, Chinese, and global Unicode characters cleanly.
5. **\`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`**: Essential for Responsive Web Design.
6. **\`<body>\`**: Holds all visible text, images, media, links, forms, tables, and landmarks.`,
    },
    {
      id: BLOCK_IDS.ch3FullDocCode,
      type: 'code',
      title: '3.2 Complete Semantic HTML5 Document',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Learn HTML and Web Development." />
  <title>Study Code - Learn HTML</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header>
    <h1>Study Code</h1>
    <nav aria-label="Main Navigation">
      <a href="/">Home</a>
      <a href="/courses">Courses</a>
      <a href="/about">About</a>
    </nav>
  </header>

  <main>
    <article>
      <header>
        <h2>Introduction to HTML</h2>
        <p>Published on December 3, 2026</p>
      </header>
      <section>
        <h3>What is HTML?</h3>
        <p>HTML stands for HyperText Markup Language.</p>
      </section>
      <section>
        <h3>Why Learn HTML?</h3>
        <p>HTML is the foundation of web development.</p>
      </section>
      <footer>
        <p>Written by Study Code Team.</p>
      </footer>
    </article>

    <aside>
      <h2>Related Lessons</h2>
      <ul>
        <li><a href="#">CSS Basics</a></li>
        <li><a href="#">JavaScript Basics</a></li>
      </ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 Study Code</p>
  </footer>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: Sectioning Elements (<section>, <article>, <div>)',
    },
    {
      id: BLOCK_IDS.ch4Guide,
      type: 'explanation',
      title: '4.1–4.4 Comparing <section>, <article>, and <div>',
      content: `- **\`<section>\` (4.1)**: Groups content around a clear thematic topic (usually with a heading). Never use \`<section>\` purely as a CSS styling wrapper—use \`<div>\` instead.
- **\`<article>\` (4.2)**: Self-contained, standalone content that makes sense independently (blog post, news item, forum post, product review, tutorial, user comment) and may contain its own \`<header>\` and \`<footer>\`.
- **\`<div>\` (4.4)**: Generic non-semantic container ideal for CSS layout, visual cards, or JavaScript hooks when no semantic element fits.

### 4.3 \`<section>\` vs \`<article>\` Comparison

| Feature | \`<section>\` | \`<article>\` |
|---|---|---|
| Purpose | Divides thematic content sections | Encapsulates standalone content |
| Has Topic | Yes | Yes |
| Can Have Heading | Yes | Yes |
| Portable Alone | Depends on context | Fully self-contained |
| Example | Chapter inside a lesson | Complete blog post or tutorial |`,
    },
    {
      id: BLOCK_IDS.ch4Code,
      type: 'code',
      title: '4.2–4.4 Combining <article>, <section>, and <div class="card">',
      language: 'html',
      content: `<main>
  <article>
    <h1>Complete HTML Course</h1>

    <section>
      <h2>Chapter 1: Introduction</h2>
      <p>Learn about HTML fundamentals.</p>
    </section>

    <section>
      <h2>Chapter 2: HTML Elements</h2>
      <p>Learn about HTML elements.</p>
    </section>
  </article>

  <!-- Use <div> when grouping strictly for layout/UI styling -->
  <div class="card">
    <h2>HTML Course</h2>
    <p>Learn HTML from beginner to advanced.</p>
    <button>Start Learning</button>
  </div>
</main>`,
    },
    {
      id: BLOCK_IDS.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: Heading Structure & Document Outline',
    },
    {
      id: BLOCK_IDS.ch5Guide,
      type: 'explanation',
      title: '5.1 Six Heading Levels · 5.2 Outline Tree · 5.3 Hierarchy Rules',
      content: `HTML provides 6 heading levels (\`<h1>\` through \`<h6>\`) to convey topical hierarchy:

| Element | Level | Role |
|---|---|---|
| \`<h1>\` | Level 1 | Primary page title |
| \`<h2>\` | Level 2 | Major section topic |
| \`<h3>\` | Level 3 | Subsection topic |
| \`<h4>\`–\`<h6>\` | Levels 4–6 | Deeper nested subtopics |

**Critical Rules (5.3):**
- Follow sequential hierarchy (\`h1 -> h2 -> h3\`); never skip from \`<h1>\` to \`<h4>\`.
- Never pick heading tags just for bold or larger text—style sizes with CSS instead.
- Note: HTML5 does **not** automatically reset heading levels inside nested \`<section>\` tags, so always manage \`<h1>\`–\`<h6>\` explicitly.`,
    },
    {
      id: BLOCK_IDS.ch5Code,
      type: 'code',
      title: '5.2 Proper Nested Heading Hierarchy',
      language: 'html',
      content: `<main>
  <h1>Web Development Course</h1>

  <section>
    <h2>HTML</h2>
    <h3>HTML Introduction</h3>
    <h3>HTML Elements</h3>
    <h3>HTML Attributes</h3>
  </section>

  <section>
    <h2>CSS</h2>
    <h3>CSS Introduction</h3>
    <h3>CSS Selectors</h3>
    <h3>CSS Properties</h3>
  </section>

  <section>
    <h2>JavaScript</h2>
    <h3>JavaScript Introduction</h3>
    <h3>JavaScript Variables</h3>
  </section>
</main>`,
    },
    {
      id: BLOCK_IDS.ch6Heading,
      type: 'heading',
      title: 'Chapter 6: Web Accessibility & ARIA Landmarks',
    },
    {
      id: BLOCK_IDS.ch6Guide,
      type: 'explanation',
      title: '6.1–6.5 "Use Native HTML Before ARIA" & Core ARIA Attributes',
      content: `**Web Accessibility** ensures everyone—including blind users relying on screen readers, keyboard-only users, and people with motor or cognitive impairments—can use your site. **ARIA** (Accessible Rich Internet Applications) enriches elements when native HTML falls short.

**Golden Rule: Use Native HTML Before ARIA.** For example, use \`<nav>\` instead of \`<div role="navigation">\`, because \`<nav>\` already has the built-in semantic role.

| Attribute | Role |
|---|---|
| \`role\` | Declares semantic role when no native tag exists |
| \`aria-label\` | Supplies an accessible name string (e.g. distinguishing two \`<nav>\` blocks) |
| \`aria-labelledby\` | Links an element's accessible name to another element's \`id\` (giving a \`<section>\` a landmark region) |
| \`aria-describedby\` | Connects extended descriptive text via \`id\` |
| \`aria-hidden\` | Hides decorative tokens (like breadcrumb \`/\`) from the Accessibility Tree |
| \`aria-expanded\` | Signals whether a menu/accordion is open (\`true\`) or closed (\`false\`) |
| \`aria-current\` | Marks the active page or step (\`aria-current="page"\`) |`,
    },
    {
      id: BLOCK_IDS.ch6Code,
      type: 'code',
      title: '6.4–6.5 Naming Landmarks with aria-label and aria-labelledby',
      language: 'html',
      content: `<nav aria-label="Main Navigation">
  <a href="/">Home</a>
  <a href="/courses" aria-current="page">Courses</a>
</nav>

<section aria-labelledby="course-title">
  <h2 id="course-title">HTML Course</h2>
  <p>Learn HTML from beginner to advanced.</p>
</section>

<nav aria-label="Footer Navigation">
  <a href="/privacy">Privacy</a>
  <a href="/contact">Contact</a>
</nav>`,
    },
    {
      id: BLOCK_IDS.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: Skip Navigation & Keyboard Accessibility',
    },
    {
      id: BLOCK_IDS.ch7Guide,
      type: 'explanation',
      title: '7.1 Skip Links & 7.2 Keyboard Navigation Reference',
      content: `A **Skip Navigation Link** lets keyboard and screen-reader users bypass repeated header links and jump straight into \`<main id="main-content" tabindex="-1">\`. (\`tabindex="-1"\` allows programmatic/anchor focus without inserting \`<main>\` into the regular Tab order.)

| Key | Purpose |
|---|---|
| \`Tab\` | Move focus to the next interactive element |
| \`Shift + Tab\` | Move focus backward |
| \`Enter\` | Activate links or buttons |
| \`Space\` | Trigger buttons or checkboxes |
| \`Arrow Keys\` | Navigate composite controls (tabs, radios, menus) |
| \`Esc\` | Dismiss dialogs or dropdown menus |

**Rule:** Never remove focus outlines unless replacing them with a clear \`:focus-visible\` ring.`,
    },
    {
      id: BLOCK_IDS.ch7HtmlCode,
      type: 'code',
      title: '7.1 Skip Navigation HTML Structure',
      language: 'html',
      content: `<body>
  <a href="#main-content" class="skip-link">
    Skip to Main Content
  </a>

  <header>
    <h1>Study Code</h1>
    <nav aria-label="Main Navigation">
      <a href="/">Home</a>
      <a href="/courses">Courses</a>
      <a href="/about">About</a>
    </nav>
  </header>

  <main id="main-content" tabindex="-1">
    <h2>Welcome to Study Code</h2>
    <p>Learn programming step by step.</p>
  </main>
</body>`,
    },
    {
      id: BLOCK_IDS.ch7CssCode,
      type: 'code',
      title: '7.1–7.2 Skip Link Reveal & Accessible :focus-visible Styling',
      language: 'css',
      content: `.skip-link {
  position: absolute;
  top: -50px;
  left: 10px;
  background: #000;
  color: #fff;
  padding: 12px 20px;
  z-index: 999;
}

.skip-link:focus {
  top: 10px;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid blue;
  outline-offset: 4px;
}`,
    },
    {
      id: BLOCK_IDS.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Real-World Semantic Website Project (Study Code)',
    },
    {
      id: BLOCK_IDS.ch8HtmlCode,
      type: 'code',
      title: '8.1 Complete Semantic Website HTML (index.html)',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Study Code - Learn Web Development." />
  <title>Study Code - Learn Programming</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to Main Content</a>

  <header class="site-header">
    <div class="logo"><h1>Study Code</h1></div>
    <nav aria-label="Main Navigation">
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#courses">Courses</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main id="main-content" tabindex="-1">
    <section id="home">
      <h2>Welcome to Study Code</h2>
      <p>Learn programming from beginner to advanced.</p>
    </section>

    <section id="courses">
      <h2>Courses</h2>
      <article>
        <h3>HTML Course</h3>
        <p>Learn HTML fundamentals and semantic document structure.</p>
        <a href="#">Learn More</a>
      </article>
      <article>
        <h3>CSS Course</h3>
        <p>Learn modern styling and responsive CSS layout.</p>
        <a href="#">Learn More</a>
      </article>
      <article>
        <h3>JavaScript Course</h3>
        <p>Build interactive web functionality with JavaScript.</p>
        <a href="#">Learn More</a>
      </article>
    </section>

    <section id="about">
      <h2>About Study Code</h2>
      <p>Study Code is an interactive learning platform for Programming and Web Development.</p>
    </section>

    <aside aria-labelledby="related-title">
      <h2 id="related-title">Related Lessons</h2>
      <ul>
        <li><a href="#">Git &amp; GitHub</a></li>
        <li><a href="#">CSS Grid</a></li>
        <li><a href="#">Responsive Design</a></li>
      </ul>
    </aside>
  </main>

  <footer class="site-footer" id="contact">
    <h2>Contact</h2>
    <p>Email: studycode@example.com</p>
    <p>&copy; 2026 Study Code. All Rights Reserved.</p>
    <nav aria-label="Footer Navigation">
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Service</a>
    </nav>
  </footer>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.ch8CssCode,
      type: 'code',
      title: '8.2 Responsive & Keyboard-Accessible Stylesheet (style.css)',
      language: 'css',
      content: `* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { font-family: Arial, sans-serif; line-height: 1.7; background: #f5f7fa; color: #222; }

.skip-link { position: absolute; top: -60px; left: 10px; background: #111; color: white; padding: 10px 20px; z-index: 1000; }
.skip-link:focus { top: 10px; }

.site-header { background: #172554; color: white; padding: 20px 40px; }
.logo h1 { font-size: 28px; }

nav ul { display: flex; gap: 20px; list-style: none; }
nav a { color: white; text-decoration: none; }
nav a:hover { text-decoration: underline; }

main { max-width: 1100px; margin: auto; padding: 30px 20px; }
section { background: white; margin-bottom: 25px; padding: 25px; border-radius: 10px; }
section h2 { margin-bottom: 15px; }
article { background: #eef2ff; padding: 20px; margin: 15px 0; border-radius: 8px; }
article h3 { margin-bottom: 10px; }
aside { background: #dbeafe; padding: 25px; border-radius: 10px; }

.site-footer { background: #172554; color: white; padding: 30px; text-align: center; }
.site-footer nav { justify-content: center; margin-top: 15px; }

a:focus-visible, button:focus-visible { outline: 3px solid #f59e0b; outline-offset: 4px; }

@media (max-width: 600px) {
  .site-header { padding: 20px; }
  nav ul { flex-direction: column; gap: 10px; }
  main { padding: 15px; }
}`,
    },
    {
      id: BLOCK_IDS.ch8FolderGuide,
      type: 'explanation',
      title: '8.3 Scalable Project Directory Structure',
      content: `Organize multi-page projects cleanly so assets and subpages remain easy to maintain:
\`\`\`text
Study-Code/
├── index.html
├── style.css
├── images/
│   ├── logo.png
│   └── banner.jpg
└── pages/
    ├── about.html
    ├── courses.html
    └── contact.html
\`\`\``,
    },
    {
      id: BLOCK_IDS.ch9Heading,
      type: 'heading',
      title: 'Chapter 9: Six Common Semantic HTML Mistakes',
    },
    {
      id: BLOCK_IDS.ch9MistakesWarn,
      type: 'warning',
      title: '9.1–9.6 Avoid These Six Frequent Pitfalls',
      content: `1. **Using \`<div>\` for everything ("divitis")**: Replace \`<div class="header">\` and \`<div class="footer">\` with \`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`.
2. **Multiple visible \`<main>\` tags**: Keep exactly one visible \`<main>\` and subdivide inside using \`<section>\`.
3. **Wrapping isolated links in \`<nav>\`**: A single "Read More" link is just \`<a>\`, not a \`<nav>\` landmark.
4. **Using \`<section>\` with no thematic heading**: Use \`<div>\` for plain layout wrappers, or pair \`<section>\` with \`aria-labelledby\`.
5. **Forgetting \`lang\` on \`<html>\`**: Always declare \`<html lang="km">\` or \`<html lang="en">\`.
6. **Redundant ARIA roles**: Never write \`<nav role="navigation">\`—native \`<nav>\` already implies that role.`,
    },
    {
      id: BLOCK_IDS.ch9FixesCode,
      type: 'code',
      title: '9.1–9.6 Clean Semantic Corrections',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="km">
<body>
  <header>
    <nav aria-label="Main Navigation">
      <a href="/">Home</a>
    </nav>
  </header>

  <main>
    <section aria-labelledby="intro-title">
      <h1 id="intro-title">HTML</h1>
      <p>Semantic section with a clear heading.</p>
      <a href="/more">Read More</a> <!-- Standalone link outside <nav> -->
    </section>

    <section aria-labelledby="css-title">
      <h2 id="css-title">CSS</h2>
      <div class="visual-box">Plain layout container uses div</div>
    </section>
  </main>

  <footer>Copyright 2026</footer>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.ch10Heading,
      type: 'heading',
      title: 'Chapter 10: Semantic HTML Best Practices & Starter Template',
    },
    {
      id: BLOCK_IDS.ch10Guide,
      type: 'explanation',
      title: 'Ten Production Best Practices for Semantic Landmarks',
      content: `| # | Principle | Explanation |
|---|---|---|
| 1 | Use Semantic HTML | Match elements to content meaning |
| 2 | One Main Landmark | One visible \`<main>\` per document |
| 3 | Meaningful Headings | Ordered \`<h1>\`–\`<h6>\` hierarchy |
| 4 | Proper Navigation | Reserve \`<nav>\` for major link groups |
| 5 | Accessible Labels | Name multiple landmarks with \`aria-label\` / \`aria-labelledby\` |
| 6 | Correct Language | Always declare \`<html lang="...">\` |
| 7 | Keyboard Accessibility | Preserve visible \`:focus-visible\` outlines |
| 8 | Skip Links | Provide a skip-to-main link at the top of \`<body>\` |
| 9 | Avoid Unnecessary ARIA | Prefer native HTML elements first |
| 10 | Validate HTML | Check markup regularly with an HTML Validator |`,
    },
    {
      id: BLOCK_IDS.ch10TemplateCode,
      type: 'code',
      title: '10.1 Production-Ready Semantic Website Template',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Website</title>
</head>
<body>
  <a href="#main" class="skip-link">Skip to Main Content</a>

  <header>
    <h1>My Website</h1>
    <nav aria-label="Main Navigation">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>

  <main id="main" tabindex="-1">
    <article>
      <header><h2>Article Title</h2></header>
      <section><h3>Introduction</h3><p>Article introduction...</p></section>
      <section><h3>Main Content</h3><p>Article content...</p></section>
      <footer><p>Author Information</p></footer>
    </article>

    <aside aria-label="Related Content">
      <h2>Related Articles</h2>
    </aside>
  </main>

  <footer>
    <p>&copy; 2026 My Website</p>
    <nav aria-label="Footer Navigation">
      <a href="/privacy">Privacy</a>
      <a href="/terms">Terms</a>
    </nav>
  </footer>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.practiceHeading,
      type: 'heading',
      title: 'Hands-On Practice & Knowledge Check',
    },
    {
      id: BLOCK_IDS.practiceExercise,
      type: 'exercise',
      title: 'Practical Coding Exercise: Build Accessible Semantic Landmarks',
      language: 'html',
      starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Academy Docs</title>
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to Main Content</a>
  <header>
    <h1>Academy Docs</h1>
    <nav aria-label="Main Navigation">
      <a href="/">Home</a>
      <a href="/courses">Courses</a>
    </nav>
  </header>
  <main id="main-content" tabindex="-1">
    <article>
      <h2>Why Semantics Matter</h2>
      <p>Screen readers navigate landmarks directly.</p>
    </article>
  </main>
  <footer>
    <p>&copy; 2026 Academy Docs</p>
  </footer>
</body>
</html>`,
      expectedOutput: 'Academy Docs\nWhy Semantics Matter\nScreen readers navigate landmarks directly.',
      content: `Extend this document by adding an \`<aside aria-labelledby="related-heading">\` with related links, a \`<section>\` inside \`<article>\` using ordered \`<h3>\` headings, and a \`Footer Navigation\` \`<nav>\` with \`aria-label\`.`,
    },
    {
      id: BLOCK_IDS.practiceQuiz,
      type: 'quiz',
      title: 'Semantic Landmarks & Document Structure Quiz (8 Questions)',
      questions: [
        {
          question: '1. Which HTML5 element identifies the dominant primary content of a document?',
          options: ['<section>', '<main>', '<div class="content">', '<aside>'],
          correctIndex: 1,
          explanation: 'The <main> element uniquely identifies the dominant content of the <body> for assistive technologies.',
        },
        {
          question: '2. When does <header> automatically map to the "banner" landmark role?',
          options: [
            'Whenever it is placed inside <article>',
            'When it is a top-level header of the document/body (not nested inside <article> or <section>)',
            'Only when role="banner" is added manually',
            'Never in HTML5',
          ],
          correctIndex: 1,
          explanation: 'Top-level <header> and <footer> elements map to banner and contentinfo landmarks, whereas nested ones inside <article>/<section> do not.',
        },
        {
          question: '3. Which element best represents a standalone blog post or tutorial that makes sense on its own?',
          options: ['<div>', '<article>', '<aside>', '<nav>'],
          correctIndex: 1,
          explanation: '<article> represents self-contained, distributable content, while <section> groups thematic parts within content.',
        },
        {
          question: '4. Why should you add aria-label when a page has both a Main Navigation and Footer Navigation?',
          options: [
            'To change the font color automatically',
            'So screen reader users can tell the two <nav> landmarks apart',
            'Because <nav> requires CSS to render links',
            'To hide links from mobile devices',
          ],
          correctIndex: 1,
          explanation: 'Distinct aria-label values help assistive technology announce each navigation landmark clearly.',
        },
        {
          question: '5. What is the purpose of tabindex="-1" on <main id="main-content" tabindex="-1">?',
          options: [
            'It removes <main> from the page completely',
            'It lets Skip Links or scripts move keyboard focus to <main> without adding it to the regular Tab order',
            'It disables keyboard navigation inside <main>',
            'It turns <main> into a form input',
          ],
          correctIndex: 1,
          explanation: 'tabindex="-1" allows programmatic/hash-link focus while keeping normal Tab navigation clean.',
        },
        {
          question: '6. Which rule reflects the core ARIA best practice ("Use Native HTML Before ARIA")?',
          options: [
            'Always add role="navigation" on <nav>',
            'Prefer native <nav> directly instead of <div role="navigation">',
            'Replace all HTML tags with <div> + role attributes',
            'Remove lang attributes when ARIA is present',
          ],
          correctIndex: 1,
          explanation: 'Native semantic elements already supply built-in roles and keyboard behavior without redundant ARIA attributes.',
        },
        {
          question: '7. Which <meta> tag ensures mobile viewports render at device width with 100% initial zoom?',
          options: [
            '<meta charset="UTF-8">',
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
            '<meta name="author" content="Study Code">',
            '<title>Viewport</title>',
          ],
          correctIndex: 1,
          explanation: 'The viewport meta tag configures mobile layout width and initial scale for responsive design.',
        },
        {
          question: '8. Which heading mistake should you avoid in semantic document outlines?',
          options: [
            'Using CSS to resize headings instead of picking tags for font size',
            'Nesting <h3> topics under an <h2> section',
            'Jumping directly from <h1> to <h4> solely to make text smaller',
            'Having a clear primary <h1> describing the page',
          ],
          correctIndex: 2,
          explanation: 'Skipping heading levels breaks document hierarchy for screen readers; always step sequentially and style sizes via CSS.',
        },
      ],
    },
    {
      id: BLOCK_IDS.ch11Conclusion,
      type: 'info',
      title: 'Chapter 11: Conclusion, Summary Table & Next Topics',
      content: `### Quick Reference Summary

| Topic | Key Takeaway | Topic | Key Takeaway |
|---|---|---|---|
| Semantic HTML | Elements with clear meaning | \`<footer>\` | Page or section footer |
| \`<header>\` | Top/section header | \`<div>\` | Generic layout container |
| \`<nav>\` | Major navigation links | \`<head>\` | Metadata, title, styles |
| \`<main>\` | Unique primary content | \`<body>\` | Rendered page content |
| \`<article>\` | Standalone self-contained content | Heading | Ordered \`<h1>\`–\`<h6>\` outline |
| \`<section>\` | Thematic content grouping | ARIA | Accessibility support after native HTML |
| \`<aside>\` | Complementary related content | Skip Link | Jump directly to \`<main>\` |

**8 Golden Rules:** Never use \`<div>\` for everything · Pick tags by meaning · Keep headings ordered · One visible \`<main>\` · Label multiple \`<nav>\` blocks · Prioritize Accessibility early · Native HTML before ARIA · Validate with an HTML Validator.

**Next Topics to Explore:** HTML Forms & Form Accessibility · Accessible Data Tables · ARIA Roles, States & Properties · Advanced Semantic Patterns · Technical SEO · WCAG 2.2.`,
    },
  ],
};

export const SEMANTIC_LANDMARKS_LESSON_KH = {
  title: 'Semantic Landmarks និងរចនាសម្ព័ន្ធឯកសារ',
  description:
    'ស្វែងយល់ពេញលេញអំពី Semantic HTML5, Semantic Landmarks (<header>, <nav>, <main>, <aside>, <footer>), រចនាសម្ព័ន្ធ HTML Document ពេញលេញ, <section> vs <article>, ឋានានុក្រម Heading, ARIA Landmarks, Skip Navigation និង Keyboard Accessibility។',
  objectives: [
    'បែងចែក Semantic HTML Elements ពី <div> ធម្មតា និងពន្យល់ពីអត្ថប្រយោជន៍សម្រាប់ការអាន SEO Accessibility និងការថែទាំកូដ',
    'រៀបចំទំព័រដោយប្រើ Semantic Landmarks (<header>, <nav>, <main>, <aside>, <footer>) និងយល់ពីលក្ខខណ្ឌ Role ផ្ទាល់ និង Nested',
    'បង្កើតរចនាសម្ព័ន្ធ HTML Document ពេញលេញ (<!DOCTYPE html>, <html lang>, <head>, UTF-8, viewport, <title>, <body>)',
    'ជ្រើសរើសប្រើ <section>, <article> និង <div> បានត្រឹមត្រូវ ព្រមទាំងរៀបចំ <h1>–<h6> តាមឋានានុក្រម',
    'ប្រើ Native HTML មុន ARIA, ដាក់ឈ្មោះ Landmark ដោយ aria-label / aria-labelledby និងបង្កើត Skip Navigation + Keyboard Focus',
    'ជៀសវាងកំហុសញឹកញាប់ដូចជា ប្រើ <main> ច្រើនពេក ប្រើ <nav> សម្រាប់ Link តែមួយ ភ្លេច lang និងដាក់ ARIA លើសចាំបាច់',
  ],
  commonMistakes: [
    'ប្រើ <div> សម្រាប់អ្វីៗទាំងអស់ជំនួស Semantic Elements ដូចជា <header>, <nav>, <main>, <footer>',
    'ប្រើ <main> ច្រើនជាងមួយដែលមិនត្រូវបានលាក់នៅក្នុង Document តែមួយ',
    'ដាក់ <nav> សម្រាប់គ្រប់តំណភ្ជាប់ធម្មតា (ឧ. Link "Read More" តែមួយ)',
    'រំលងលំដាប់ Heading (ឧ. លោតពី <h1> ទៅ <h4>) គ្រាន់តែចង់បានអក្សរតូចឬធំ',
    'ភ្លេចកំណត់ Attribute lang លើ <html> ឬបន្ថែម role="navigation" លើ <nav> ដោយមិនចាំបាច់',
  ],
  summary:
    'Semantic Landmarks និង Document Structure គឺជាមូលដ្ឋានសំខាន់សម្រាប់ការអភិវឌ្ឍគេហទំព័រប្រកបដោយគុណភាព Accessibility ល្អ និងងាយស្រួលថែទាំតាមស្តង់ដារ HTML Living Standard។',
  blocks: {
    [BLOCK_IDS.overview]: {
      title: 'ផែនទីសិក្សា៖ Semantic Landmarks និងរចនាសម្ព័ន្ធឯកសារ',
      content: `- **វិសាលភាព៖** ជំពូកទី១–១១ (Semantic HTML, Landmarks, Document Structure, Sectioning Elements, Heading Outline, ARIA, Skip Links & Keyboard Accessibility, គម្រោង Study Code, កំហុសញឹកញាប់ និង Best Practices)
- **ស្តង់ដារ៖** HTML Living Standard និង Web Accessibility (WCAG 2.2)
- **គោលដៅ៖** បង្កើត HTML Architecture ដែលមានស្តង់ដារ ងាយស្រួលអាន ងាយស្រួលថែទាំ និងគាំទ្រ Screen Reader ពេញលេញ។`,
    },
    [BLOCK_IDS.ch1Guide]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើមអំពី Semantic HTML',
      content: `### ១.១. តើ Semantic HTML ជាអ្វី?
**Semantic HTML** គឺជាការប្រើប្រាស់ HTML Elements ដែលមានអត្ថន័យច្បាស់លាស់ ដើម្បីបង្ហាញពីតួនាទី និងគោលបំណងរបស់មាតិកានៅក្នុងគេហទំព័រ (ពាក្យ Semantic មានន័យថា «អត្ថន័យ»)។

### ១.២. ហេតុអ្វីត្រូវប្រើ Semantic HTML?
1. **ធ្វើឱ្យកូដងាយស្រួលអាន** — យល់ពីរចនាសម្ព័ន្ធគេហទំព័របានលឿនដោយមិនចាំបាច់ពិនិត្យ Class ឬ ID ទាំងអស់។
2. **ជួយដល់ SEO** — Search Engines យល់កាន់តែច្បាស់ពីរចនាសម្ព័ន្ធ និងប្រភេទមាតិកា (ចំណាំ៖ វាមិនធានាចំណាត់ថ្នាក់ខ្ពស់ដោយស្វ័យប្រវត្តិទេ តែជួយឱ្យរចនាសម្ព័ន្ធច្បាស់)។
3. **ជួយដល់ Accessibility** — Screen Readers ជួយអ្នកមានបញ្ហាភ្នែកក្នុងការស្វែងរក និងអានមាតិកា។
4. **ងាយស្រួលថែទាំកូដ** — កាត់បន្ថយភាពស្មុគស្មាញនៅពេលគម្រោងធំឡើង។
5. **ជួយឱ្យកូដមានស្តង់ដារ** — សមស្របតាម HTML Living Standard។`,
    },
    [BLOCK_IDS.ch1Code]: {
      title: '១.១ ប្រៀបធៀប Non-semantic HTML (<div>) និង Semantic HTML5',
    },
    [BLOCK_IDS.ch2Heading]: {
      title: 'ជំពូកទី២៖ តើ Semantic Landmarks ជាអ្វី?',
    },
    [BLOCK_IDS.ch2Guide]: {
      title: '២.១ រចនាសម្ព័ន្ធតំបន់គេហទំព័រ និង ២.២ តារាង Landmark Elements',
      content: `**Semantic Landmarks** គឺជាតំបន់សំខាន់ៗនៅក្នុងគេហទំព័រដែលកំណត់ដោយ Semantic HTML Elements ដើម្បីជួយអ្នកប្រើប្រាស់ និង Assistive Technologies ស្វែងរកផ្នែកនីមួយៗបានងាយ៖
\`\`\`text
Website
├── Header
├── Navigation
├── Main
│   ├── Article
│   ├── Section
│   └── Aside
└── Footer
\`\`\`

| HTML Element | Landmark Role | តួនាទី |
|---|---|---|
| \`<header>\` | \`banner\`* | ផ្នែកក្បាលគេហទំព័រ |
| \`<nav>\` | \`navigation\` | ផ្នែកតំណភ្ជាប់ |
| \`<main>\` | \`main\` | មាតិកាសំខាន់ |
| \`<aside>\` | \`complementary\` | មាតិកាបន្ថែម |
| \`<footer>\` | \`contentinfo\`* | ផ្នែកព័ត៌មានបាតគេហទំព័រ |
| \`<section>\` | Generic* | ផ្នែកមាតិកាដែលមានប្រធានបទ |
| \`<article>\` | \`article\` | មាតិកាឯករាជ្យ |

**ចំណាំ៖**
- \`<header>\` ទទួល \`banner\` និង \`<footer>\` ទទួល \`contentinfo\` តែនៅពេលជាកម្រិតខ្ពស់របស់ Document/\`body\` ប៉ុណ្ណោះ (មិនមែននៅក្នុង \`<article>\` ឬ \`<section>\` ទេ)។
- \`<section>\` និង \`<article>\` មិនមែនជា Landmark Roles ដោយស្វ័យប្រវត្តិទាំងអស់នោះទេ។`,
    },
    [BLOCK_IDS.ch2HeaderNavCode]: {
      title: '២.៣ <header> និង ២.៤ <nav> (Main Navigation & Breadcrumb)',
    },
    [BLOCK_IDS.ch2MainAsideFooterGuide]: {
      title: '២.៥ <main> · ២.៦ <aside> · ២.៧ <footer> — គោលការណ៍ប្រើប្រាស់',
      content: `- **\`<main>\` (២.៥)**: កំណត់មាតិកាសំខាន់របស់ទំព័រ។ គួរមាន \`<main>\` មួយដែលមិនលាក់ក្នុង Document ហើយមិនគួរដាក់ Header, Footer ឬ Navigation ដែលកើតដដែលៗចូលក្នុងវាទេ។
- **\`<aside>\` (២.៦)**: មាតិកាបន្ថែម (Related Articles/Lessons, Sidebar, Ad, Author Info)។ ទីតាំងឆ្វេង/ស្ដាំត្រូវបានកំណត់ដោយ CSS មិនមែនដោយ Tag ទេ។
- **\`<footer>\` (២.៧)**: ព័ត៌មានបាត (Copyright, Contact, Privacy, Terms, Social Links) ហើយក៏អាចប្រើក្នុង \`<article>\` សម្រាប់ព័ត៌មានអ្នកនិពន្ធផងដែរ។`,
    },
    [BLOCK_IDS.ch2MainAsideFooterCode]: {
      title: '២.៥–២.៧ ឧទាហរណ៍កូដ <main>, <aside> និង <footer>',
    },
    [BLOCK_IDS.ch3Heading]: {
      title: 'ជំពូកទី៣៖ Document Structure (រចនាសម្ព័ន្ធឯកសារ)',
    },
    [BLOCK_IDS.ch3Guide]: {
      title: '៣.១–៣.៣ ការពន្យល់ HTML Document តាមលំដាប់ (DOCTYPE ដល់ body)',
      content: `Document Structure ជួយបង្ហាញពីប្រភេទឯកសារ ព័ត៌មាន Metadata ចំណងជើង ភាសា មាតិកា និងទំនាក់ទំនងផ្នែកនីមួយៗ៖
1. **\`<!DOCTYPE html>\`**: ប្រាប់ Browser ឱ្យបង្ហាញទំព័រក្នុង Standards Mode។
2. **\`<html lang="en">\` / \`<html lang="km">\`**: Root Element កំណត់ភាសាសម្រាប់ Screen Readers, Search Engines និង Text Pronunciation។
3. **\`<head>\`**: ផ្ទុកព័ត៌មាន Metadata នៃឯកសារ៖

| Element | តួនាទី |
|---|---|
| \`<title>\` | កំណត់ចំណងជើង Tab របស់ Browser |
| \`<meta>\` | កំណត់ Metadata (UTF-8, viewport, description) |
| \`<link>\` | ភ្ជាប់ឯកសារខាងក្រៅ (CSS) |
| \`<style>\` | សរសេរ CSS |
| \`<script>\` | ភ្ជាប់ ឬសរសេរ JavaScript |
| \`<base>\` | កំណត់ URL មូលដ្ឋាន |

4. **\`<meta charset="UTF-8">\`**: គាំទ្រតួអក្សរភាសាខ្មែរ អង់គ្លេស ចិន និងភាសាជាច្រើនទៀត។
5. **\`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`**: សំខាន់សម្រាប់ Responsive Web Design។
6. **\`<body>\`**: ផ្ទុកមាតិកាដែលបង្ហាញលើគេហទំព័រ (Text, Images, Videos, Links, Forms, Tables, Semantic Elements)។`,
    },
    [BLOCK_IDS.ch3FullDocCode]: {
      title: '៣.២ រចនាសម្ព័ន្ធ HTML Document ពេញលេញ',
    },
    [BLOCK_IDS.ch4Heading]: {
      title: 'ជំពូកទី៤៖ HTML Sectioning Elements (<section>, <article>, <div>)',
    },
    [BLOCK_IDS.ch4Guide]: {
      title: '៤.១–៤.៤ ការប្រើប្រាស់ និងភាពខុសគ្នារវាង <section>, <article> និង <div>',
      content: `- **\`<section>\` (៤.១)**: ផ្នែកមាតិកាដែលមានប្រធានបទច្បាស់លាស់ និង Heading។ កុំប្រើវាគ្រាន់តែជា Container សម្រាប់ CSS (ប្រើ \`<div>\` ជំនួស)។
- **\`<article>\` (៤.២)**: មាតិកាឯករាជ្យអាចយល់ដោយខ្លួនឯង (Blog Post, News Article, Forum Post, Product Review, Tutorial, Comment) និងអាចមាន \`<header>\` + \`<footer>\` ផ្ទាល់ខ្លួន។
- **\`<div>\` (៤.៤)**: Generic Container សម្រាប់ Layout, CSS Styling, JavaScript ឬ Grouping ពេលគ្មាន Semantic Element សមស្រប។

### ៤.៣. ភាពខុសគ្នារវាង \`<section>\` និង \`<article>\`

| លក្ខណៈ | \`<section>\` | \`<article>\` |
|---|---|---|
| គោលបំណង | បែងចែកផ្នែកមាតិកា | បង្កើតមាតិកាឯករាជ្យ |
| មានប្រធានបទ | មាន | មាន |
| អាចមាន Heading | អាចមាន | អាចមាន |
| អាចប្រើដោយឡែក | អាស្រ័យលើបរិបទ | អាចយល់ដោយខ្លួនឯង |
| ឧទាហរណ៍ | Chapter ក្នុងមេរៀន | Blog Post |`,
    },
    [BLOCK_IDS.ch4Code]: {
      title: '៤.២–៤.៤ ឧទាហរណ៍ប្រើប្រាស់ <article>, <section> និង <div> រួមគ្នា',
    },
    [BLOCK_IDS.ch5Heading]: {
      title: 'ជំពូកទី៥៖ Heading Structure និង Document Outline',
    },
    [BLOCK_IDS.ch5Guide]: {
      title: '៥.១ Heading ទាំង ៦ កម្រិត · ៥.២ ឋានានុក្រម · ៥.៣ កំហុសដែលគួរជៀសវាង',
      content: `HTML មាន Heading Elements ចំនួន ៦ (\`<h1>\` ដល់ \`<h6>\`)៖

| Element | កម្រិត | តួនាទី |
|---|---|---|
| \`<h1>\` | Level 1 | ចំណងជើងសំខាន់បំផុត |
| \`<h2>\` | Level 2 | ប្រធានបទធំ |
| \`<h3>\` | Level 3 | ប្រធានបទរង |
| \`<h4>\`–\`<h6>\` | Levels 4–6 | ប្រធានបទលម្អិតបន្ថែម |

**ចំណាំសំខាន់ (៥.៣)៖**
- ប្រើ Heading តាមឋានានុក្រម (\`h1 -> h2 -> h3\`) កុំរំលងកម្រិត។
- កុំប្រើ Heading គ្រាន់តែចង់បានអក្សរធំ ឬដិត (ត្រូវប្រើ CSS ជំនួស)។
- HTML5 មិនបានបង្កើត Automatic Document Outline Algorithm ដែលចាប់ផ្ដើម Heading Level ថ្មីក្នុង \`<section>\` ដោយស្វ័យប្រវត្តិទេ ដូច្នេះត្រូវប្រើ \`<h1>\`–\`<h6>\` ឱ្យត្រឹមត្រូវ។`,
    },
    [BLOCK_IDS.ch5Code]: {
      title: '៥.២ ឧទាហរណ៍រៀបចំ Heading Structure តាមឋានានុក្រមត្រឹមត្រូវ',
    },
    [BLOCK_IDS.ch6Heading]: {
      title: 'ជំពូកទី៦៖ Accessibility និង ARIA Landmarks',
    },
    [BLOCK_IDS.ch6Guide]: {
      title: '៦.១–៦.៥ Use Native HTML Before ARIA និង ARIA Attributes សំខាន់ៗ',
      content: `**Web Accessibility** ជួយឱ្យមនុស្សគ្រប់រូប (អ្នកមានបញ្ហាភ្នែក អ្នកប្រើ Screen Reader អ្នកប្រើ Keyboard តែម្នាក់ឯង) អាចប្រើគេហទំព័របាន។ **ARIA** (Accessible Rich Internet Applications) បន្ថែមព័ត៌មាន Role និង State ដល់ Assistive Technologies។

**គោលការណ៍សំខាន់៖ Use Native HTML Before ARIA** (ប្រើ \`<nav>\` ជាមុន ជំនួស \`<div role="navigation">\`)។

| Attribute | តួនាទី |
|---|---|
| \`role\` | កំណត់តួនាទីរបស់ Element |
| \`aria-label\` | កំណត់ឈ្មោះសម្រាប់ Accessibility (ឧ. បែងចែក \`<nav>\` ច្រើន) |
| \`aria-labelledby\` | ភ្ជាប់ឈ្មោះទៅនឹង Element ផ្សេង (បង្កើត Region ឱ្យ \`<section>\`) |
| \`aria-describedby\` | ភ្ជាប់ការពិពណ៌នាទៅនឹង Element |
| \`aria-hidden\` | លាក់ Element ពី Accessibility Tree |
| \`aria-expanded\` | បង្ហាញថាផ្នែកមួយកំពុងបើក ឬបិទ |
| \`aria-current\` | កំណត់ថា Element ណាមួយជាទីតាំងបច្ចុប្បន្ន |`,
    },
    [BLOCK_IDS.ch6Code]: {
      title: '៦.៤–៦.៥ ការប្រើ aria-label និង aria-labelledby',
    },
    [BLOCK_IDS.ch7Heading]: {
      title: 'ជំពូកទី៧៖ Skip Navigation និង Keyboard Accessibility',
    },
    [BLOCK_IDS.ch7Guide]: {
      title: '៧.១ Skip Navigation (tabindex="-1") និង ៧.២ Keyboard Navigation Keys',
      content: `**Skip Navigation** អនុញ្ញាតឱ្យអ្នកប្រើ Keyboard និង Screen Reader រំលង Navigation ដដែលៗចូលទៅ \`<main id="main-content" tabindex="-1">\` ដោយផ្ទាល់ (\`tabindex="-1"\` អនុញ្ញាតឱ្យទទួល Focus ពី Link/Script ដោយមិនបន្ថែមចូលលំដាប់ Tab ធម្មតា)។

| Keyboard | តួនាទី |
|---|---|
| \`Tab\` | ទៅ Element បន្ទាប់ |
| \`Shift + Tab\` | ត្រឡប់ទៅ Element មុន |
| \`Enter\` | បើក Link ឬដំណើរការ Button |
| \`Space\` | ចុច Button ឬធ្វើសកម្មភាពតាមប្រភេទ Element |
| \`Arrow Keys\` | ផ្លាស់ទីក្នុង Controls មួយចំនួន |
| \`Esc\` | បិទ Dialog ឬ Menu មួយចំនួន |

**ចំណុចសំខាន់៖** កុំដក Focus Outline ចេញដោយគ្មានការជំនួសដែលអាចមើលឃើញ (\`:focus-visible\`)។`,
    },
    [BLOCK_IDS.ch7HtmlCode]: {
      title: '៧.១ កូដ HTML សម្រាប់ Skip Navigation',
    },
    [BLOCK_IDS.ch7CssCode]: {
      title: '៧.១–៧.២ កូដ CSS បង្ហាញ Skip Link និង Keyboard Focus Ring',
    },
    [BLOCK_IDS.ch8Heading]: {
      title: 'ជំពូកទី៨៖ រចនាសម្ព័ន្ធគេហទំព័រជាក់ស្ដែង (Study Code Project)',
    },
    [BLOCK_IDS.ch8HtmlCode]: {
      title: '៨.១ កូដ HTML ពេញលេញ (index.html)',
    },
    [BLOCK_IDS.ch8CssCode]: {
      title: '៨.២ កូដ CSS ពេញលេញ (style.css + Responsive + Focus)',
    },
    [BLOCK_IDS.ch8FolderGuide]: {
      title: '៨.៣ រចនាសម្ព័ន្ធ Folder គម្រោង Study-Code',
      content: `\`\`\`text
Study-Code/
├── index.html          (ទំព័រដើម)
├── style.css           (រចនារូបរាង)
├── images/
│   ├── logo.png
│   └── banner.jpg
└── pages/
    ├── about.html
    ├── courses.html
    └── contact.html
\`\`\`
រចនាសម្ព័ន្ធនេះងាយស្រួលពង្រីកនៅពេលបង្កើតគម្រោងធំៗ។`,
    },
    [BLOCK_IDS.ch9Heading]: {
      title: 'ជំពូកទី៩៖ កំហុសទាំង ៦ ដែលអ្នកចាប់ផ្ដើមតែងតែជួបប្រទះ',
    },
    [BLOCK_IDS.ch9MistakesWarn]: {
      title: '៩.១–៩.៦ កំហុសញឹកញាប់ក្នុង Semantic Landmarks & Structure',
      content: `1. **ប្រើ \`<div>\` សម្រាប់អ្វីៗទាំងអស់**: ត្រូវប្ដូរទៅ \`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`។
2. **ប្រើ \`<main>\` ច្រើនពេក**: គួរមាន \`<main>\` តែមួយ ហើយបែងចែកខាងក្នុងដោយ \`<section>\`។
3. **ប្រើ \`<nav>\` សម្រាប់គ្រប់តំណភ្ជាប់**: Link ធម្មតា (ឧ. \`Read More\`) មិនចាំបាច់ដាក់ក្នុង \`<nav>\` ទេ។
4. **ប្រើ \`<section>\` ដោយគ្មានប្រធានបទ**: ប្រើ \`<div>\` សម្រាប់ Container ធម្មតា ឬភ្ជាប់ Heading ដោយ \`aria-labelledby\`។
5. **ភ្លេចកំណត់ \`lang\`**: ត្រូវប្រើ \`<html lang="km">\` សម្រាប់គេហទំព័រភាសាខ្មែរ។
6. **ប្រើ ARIA ដោយមិនចាំបាច់**: កុំសរសេរ \`<nav role="navigation">\` ព្រោះ \`<nav>\` មាន Role រួចស្រាប់។`,
    },
    [BLOCK_IDS.ch9FixesCode]: {
      title: '៩.១–៩.៦ ឧទាហរណ៍កូដកែតម្រូវតាមស្តង់ដារត្រឹមត្រូវ',
    },
    [BLOCK_IDS.ch10Heading]: {
      title: 'ជំពូកទី១០៖ គោលការណ៍ Best Practices ទាំង ១០ និង Template ស្តង់ដារ',
    },
    [BLOCK_IDS.ch10Guide]: {
      title: 'តារាងគោលការណ៍ Best Practices ទាំង ១០',
      content: `| ល.រ | គោលការណ៍ | ការពន្យល់ |
|---|---|---|
| 1 | Use Semantic HTML | ប្រើ Elements តាមអត្ថន័យ |
| 2 | One Main Landmark | ប្រើ Main មួយដែលមិនលាក់ក្នុង Document |
| 3 | Meaningful Headings | ប្រើ Heading តាមឋានានុក្រម |
| 4 | Proper Navigation | ប្រើ Nav សម្រាប់ Navigation សំខាន់ |
| 5 | Accessible Labels | ដាក់ឈ្មោះ Landmark ឱ្យច្បាស់នៅពេលចាំបាច់ |
| 6 | Correct Language | កំណត់ \`lang\` ត្រឹមត្រូវ |
| 7 | Keyboard Accessibility | គាំទ្រការប្រើប្រាស់ Keyboard |
| 8 | Skip Links | ផ្ដល់តំណរំលងទៅមាតិកាសំខាន់ |
| 9 | Avoid Unnecessary ARIA | ប្រើ Native HTML ជាមុន |
| 10 | Validate HTML | ពិនិត្យកូដឱ្យត្រឹមត្រូវ |`,
    },
    [BLOCK_IDS.ch10TemplateCode]: {
      title: '១០.១ ឧទាហរណ៍រចនាសម្ព័ន្ធស្តង់ដារសម្រាប់គេហទំព័រ',
    },
    [BLOCK_IDS.practiceHeading]: {
      title: 'លំហាត់អនុវត្តផ្ទាល់ និងសំណួរវាស់ស្ទង់ចំណេះដឹង',
    },
    [BLOCK_IDS.practiceExercise]: {
      title: 'លំហាត់អនុវត្ត៖ បង្កើត Semantic Landmarks និង Skip Navigation',
      content: `កែលម្អកូដខាងក្រោមដោយបន្ថែម \`<aside aria-labelledby="related-heading">\` សម្រាប់មេរៀនពាក់ព័ន្ធ, បន្ថែម \`<section>\` ក្នុង \`<article>\` ដែលមាន \`<h3>\` តាមលំដាប់ត្រឹមត្រូវ និងដាក់ \`aria-label="Footer Navigation"\` លើ \`<nav>\` នៅផ្នែកបាត។`,
    },
    [BLOCK_IDS.practiceQuiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង Semantic Landmarks & Structure (៨ សំណួរ)',
      questions: [
        {
          question: '១. តើធាតុ HTML5 ណាមួយដែលកំណត់ខ្លឹមសារចម្បង (Primary Content) នៃឯកសារ?',
          options: ['<section>', '<main>', '<div class="content">', '<aside>'],
          explanation: 'ធាតុ <main> កំណត់ខ្លឹមសារស្នូលតែមួយគត់នៅក្នុង <body> សម្រាប់ឧបករណ៍ជំនួយ និង Browser។',
        },
        {
          question: '២. តើពេលណា <header> ទទួល Landmark Role ជា "banner" ដោយស្វ័យប្រវត្តិ?',
          options: [
            'រាល់ពេលដាក់ក្នុង <article>',
            'នៅពេលវាជា Header កម្រិតខ្ពស់របស់ Document/body (មិននៅក្នុង <article> ឬ <section>)',
            'លុះត្រាតែដាក់ role="banner" ដោយដៃ',
            'គ្មានក្នុង HTML5 ទេ',
          ],
          explanation: '<header> និង <footer> ក្លាយជា banner និង contentinfo តែនៅពេលជាកម្រិតខ្ពស់របស់ Document ប៉ុណ្ណោះ។',
        },
        {
          question: '៣. តើ Element ណាមួយសមស្របសម្រាប់ Blog Post ឬ Tutorial ដែលឯករាជ្យអាចយល់ដោយខ្លួនឯង?',
          options: ['<div>', '<article>', '<aside>', '<nav>'],
          explanation: '<article> ប្រើសម្រាប់មាតិកាឯករាជ្យ ចំណែក <section> ប្រើសម្រាប់បែងចែកផ្នែកតាមប្រធានបទ។',
        },
        {
          question: '៤. ហេតុអ្វីគួរប្រើ aria-label ពេលគេហទំព័រមាន Main Navigation និង Footer Navigation?',
          options: [
            'ដើម្បីប្ដូរពណ៌អក្សរស្វ័យប្រវត្តិ',
            'ដើម្បីឱ្យ Screen Reader បែងចែក <nav> Landmark នីមួយៗបានច្បាស់',
            'ព្រោះ <nav> ត្រូវការ CSS ទើបបង្ហាញ Link',
            'ដើម្បីលាក់ Link លើទូរស័ព្ទ',
          ],
          explanation: 'ការដាក់ aria-label ខុសៗគ្នាជួយឱ្យអ្នកប្រើ Screen Reader ស្គាល់គោលបំណងនៃ Navigation នីមួយៗ។',
        },
        {
          question: '៥. តើ tabindex="-1" លើ <main id="main-content" tabindex="-1"> មានតួនាទីអ្វី?',
          options: [
            'លុប <main> ចេញពីទំព័រ',
            'អនុញ្ញាតឱ្យ Skip Link ឬ Script ផ្លាស់ទី Focus មក <main> ដោយមិនបន្ថែមវាទៅលំដាប់ Tab ធម្មតា',
            'បិទ Keyboard Navigation ក្នុង <main>',
            'បំលែង <main> ទៅជា Input Form',
          ],
          explanation: 'tabindex="-1" អនុញ្ញាតឱ្យ Element ទទួល Focus ពី Anchor Link ឬ Script ដោយរក្សាលំដាប់ Tab ស្អាត។',
        },
        {
          question: '៦. តើគោលការណ៍ "Use Native HTML Before ARIA" មានន័យដូចម្ដេច?',
          options: [
            'តែងតែដាក់ role="navigation" លើ <nav>',
            'ប្រើ <nav> ដោយផ្ទាល់ជំនួស <div role="navigation">',
            'ជំនួស HTML Tags ទាំងអស់ដោយ <div> + role',
            'លុប lang attribute ចោលពេលប្រើ ARIA',
          ],
          explanation: 'Semantic HTML Elements មាន Built-in Role រួចស្រាប់ ដូច្នេះមិនចាំបាច់បន្ថែម ARIA ដែលស្ទួននោះទេ។',
        },
        {
          question: '៧. តើ <meta> ណាមួយជួយឱ្យទំព័រResponsive ស្មើទទឹងឧបករណ៍ និង Zoom 100% ដំបូង?',
          options: [
            '<meta charset="UTF-8">',
            '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
            '<meta name="author" content="Study Code">',
            '<title>Viewport</title>',
          ],
          explanation: 'viewport meta tag កំណត់ width=device-width និង initial-scale=1.0 សម្រាប់ Responsive Web Design។',
        },
        {
          question: '៨. តើកំហុសណាមួយដែលត្រូវជៀសវាងក្នុងការរៀបចំ Heading Structure?',
          options: [
            'ប្រើ CSS ដើម្បីកែទំហំអក្សរជំនួសការជ្រើស Tag តាមទំហំ',
            'ដាក់ <h3> នៅក្រោមផ្នែក <h2>',
            'លោតពី <h1> ទៅ <h4> ដោយផ្ទាល់គ្រាន់តែចង់បានអក្សរតូច',
            'មាន <h1> ច្បាស់លាស់ពិពណ៌នាគោលបំណងទំព័រ',
          ],
          explanation: 'ការរំលងកម្រិត Heading ធ្វើឱ្យខូចឋានានុក្រមសម្រាប់ Screen Reader ត្រូវរៀបតាមលំដាប់ជានិច្ច។',
        },
      ],
    },
    [BLOCK_IDS.ch11Conclusion]: {
      title: 'ជំពូកទី១១៖ សេចក្ដីសន្និដ្ឋាន តារាងសង្ខេប និងចំណេះដឹងបន្ទាប់',
      content: `### ចំណុចសំខាន់ៗទាំង ១៤ ដែលត្រូវចងចាំ

| ប្រធានបទ | ចំណុចត្រូវចងចាំ | ប្រធានបទ | ចំណុចត្រូវចងចាំ |
|---|---|---|---|
| Semantic HTML | Elements ដែលមានអត្ថន័យ | \`<footer>\` | ផ្នែកបាត |
| \`<header>\` | ផ្នែកក្បាល | \`<div>\` | Generic Container |
| \`<nav>\` | ផ្នែក Navigation | \`<head>\` | Metadata និងព័ត៌មាន Document |
| \`<main>\` | មាតិកាសំខាន់ | \`<body>\` | មាតិកាគេហទំព័រ |
| \`<article>\` | មាតិកាឯករាជ្យ | Heading | ឋានានុក្រមមាតិកា |
| \`<section>\` | ផ្នែកមានប្រធានបទ | ARIA | ជំនួយ Accessibility |
| \`<aside>\` | មាតិកាបន្ថែម | Skip Link | រំលងទៅ Main Content |

**គោលការណ៍ទាំង ៨៖** កុំប្រើ \`<div>\` សម្រាប់អ្វីៗទាំងអស់ · ជ្រើស Elements តាមអត្ថន័យ · រៀបចំ Heading តាមឋានានុក្រម · ប្រើ \`<main>\` មួយសម្រាប់មាតិកាសំខាន់ · ដាក់ឈ្មោះ \`<nav>\` ឱ្យច្បាស់ · គិតពី Accessibility តាំងពីដំបូង · ប្រើ Native HTML មុន ARIA · ពិនិត្យកូដជាមួយ HTML Validator។

**ចំណេះដឹងបន្ទាប់៖** HTML Forms & Form Accessibility · Accessible Data Tables · ARIA Roles, States & Properties · Semantic HTML Advanced Patterns · SEO Technical Structure · Web Accessibility (WCAG 2.2)។`,
    },
  },
};
