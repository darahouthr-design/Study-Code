import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  introRoles: 'lesson-html5-0-b01',
  p1Heading: 'lesson-html5-0-b02',
  p1Code: 'lesson-html5-0-b03',
  p2Heading: 'lesson-html5-0-b04',
  p2DocHeadTitle: 'lesson-html5-0-b05',
  p2MetaGuide: 'lesson-html5-0-b06',
  p2MetaCode: 'lesson-html5-0-b07',
  p2MetaRefreshWarn: 'lesson-html5-0-b08',
  p2StyleGuide: 'lesson-html5-0-b09',
  p2StyleScriptCode: 'lesson-html5-0-b10',
  p2ScriptLinkBase: 'lesson-html5-0-b11',
  p3Heading: 'lesson-html5-0-b12',
  p3TextLinksGuide: 'lesson-html5-0-b13',
  p3TextLinksCode: 'lesson-html5-0-b14',
  p3MediaGuide: 'lesson-html5-0-b15',
  p3MediaCode: 'lesson-html5-0-b16',
  p3ListTableGuide: 'lesson-html5-0-b17',
  p3ListTableCode: 'lesson-html5-0-b18',
  p3FormGuide: 'lesson-html5-0-b19',
  p3FormCode: 'lesson-html5-0-b20',
  p3SemanticInteractiveGuide: 'lesson-html5-0-b21',
  p3SemanticInteractiveCode: 'lesson-html5-0-b22',
  p45Heading: 'lesson-html5-0-b23',
  p4AttributesGuide: 'lesson-html5-0-b24',
  p4EventInfo: 'lesson-html5-0-b25',
  p5CommentsWarn: 'lesson-html5-0-b26',
  p67Heading: 'lesson-html5-0-b27',
  p6NonHtmlGuide: 'lesson-html5-0-b28',
  p7ObsoleteGuide: 'lesson-html5-0-b29',
  p89Heading: 'lesson-html5-0-b30',
  p8Exercise: 'lesson-html5-0-b31',
  p9SummaryTable: 'lesson-html5-0-b32',
  quiz: 'lesson-html5-0-b33',
} as const;

export const HTML_FOUNDATIONS_LESSON: Lesson = {
  id: 'lesson-html5-0-complete-guide',
  courseId: 'course-html5-foundations',
  orderIndex: 0,
  title: 'Complete HTML Guide: Meta, Script, Style & All HTML Tags',
  description:
    'Master HTML from absolute zero to production standards: full document anatomy, meta/link/style/script/base head elements, all 12 body tag groups, attributes, comments, obsolete tags, and a complete interactive project.',
  durationMinutes: 45,
  published: true,
  objectives: [
    'Understand the exact role of <!DOCTYPE html>, <html>, <head>, <meta>, <link>, <style>, <script>, and <body>',
    'Configure SEO, UTF-8 encoding, responsive viewport, and Open Graph metadata properly',
    'Apply all 12 HTML <body> tag categories cleanly including media, tables, forms, semantic landmarks, and interactive tags',
    'Distinguish HTML from CSS, JavaScript, JSON, frameworks, and obsolete legacy tags',
    'Build and test a complete HTML5 page combining structure, styling, and safe DOM events',
  ],
  expectedOutput:
    'A standards-compliant HTML5 page featuring semantic landmarks, responsive viewport metadata, styled components, and interactive JavaScript event handling.',
  commonMistakes: [
    'Omitting <!DOCTYPE html> or <meta charset="UTF-8">, triggering quirks mode or broken Khmer/Unicode text rendering',
    'Using deprecated presentation tags (<font>, <center>, <marquee>, <strike>) instead of modern CSS',
    'Confusing CSS/JavaScript libraries (React, Tailwind CSS, Node.js, SQL) with native HTML tags',
    'Writing sensitive API keys, passwords, or internal notes inside HTML <!-- comments --> that anyone can inspect in View Source',
    'Using inline onclick="..." attributes instead of addEventListener() with proper separation of HTML and JS',
  ],
  summary:
    'You now have a complete architectural reference of HTML5—from <head> metadata and resource loading (<link>, <style>, <script>, <base>) to all 12 <body> element groups, global/event attributes, modern replacements for deprecated tags, and a working HTML+CSS+JS page.',
  blocks: [
    {
      id: BLOCK_IDS.introRoles,
      type: 'explanation',
      title: 'Core Roles Before You Start',
      content: `Before writing HTML, understand that each core element has a distinct responsibility:
- \`meta\` — Defines document metadata (charset, responsive viewport, SEO description, Open Graph).
- \`script\` — Connects external JavaScript files or embeds client-side JavaScript logic.
- \`style\` — Embeds internal CSS rules for visual presentation and layout.
- \`link\` — Connects external resources such as CSS stylesheets, icons, and manifests.
- \`title\` — Sets the page title shown in browser tabs, bookmarks, and search results.
- \`body\` — Holds all visible content rendered on screen (headings, text, media, forms, navigation).`,
    },
    {
      id: BLOCK_IDS.p1Heading,
      type: 'heading',
      title: 'Part 1: Complete Standard HTML5 Document Structure',
    },
    {
      id: BLOCK_IDS.p1Code,
      type: 'code',
      title: 'Standard HTML5 Boilerplate (index.html)',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="My First Website">
  <meta name="keywords" content="HTML, CSS, JavaScript">
  <meta name="author" content="Admin">
  <title>My Website</title>
  <link rel="stylesheet" href="style.css">
  <style>
    body {
      background-color: white;
    }
  </style>
  <script src="script.js" defer></script>
</head>
<body>
  <header>
    <h1>Welcome</h1>
  </header>
  <main>
    <p>This is my website</p>
    <button id="hello-btn" type="button">Click Me</button>
  </main>
  <footer>
    <p>&copy; 2026 My Website</p>
  </footer>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.p2Heading,
      type: 'heading',
      title: 'Part 2: Core HTML Document & <head> Elements (1 to 9)',
    },
    {
      id: BLOCK_IDS.p2DocHeadTitle,
      type: 'explanation',
      title: '1. <!DOCTYPE html> · 2. <html> · 3. <head> · 4. <title>',
      content: `### 1. \`<!DOCTYPE html>\`
Declares that the document uses modern HTML5 standards. It is **not** an HTML tag—it is a browser instruction that must appear on line 1.

### 2. \`<html>\` (Root Element)
Wraps the entire document. Common attributes:

| Attribute | Purpose | Example |
|---|---|---|
| \`lang\` | Document language for screen readers & SEO | \`lang="km"\` |
| \`dir\` | Text direction (\`ltr\` left-to-right, \`rtl\` right-to-left) | \`dir="ltr"\` |
| \`class\` | CSS hook on root element | \`class="dark"\` |
| \`id\` | Unique root identifier | \`id="root-doc"\` |

Common \`lang\` codes: \`en\` (English), \`km\` (Khmer / ភាសាខ្មែរ), \`th\` (Thai), \`zh\` (Chinese).

### 3. \`<head>\` (Metadata Container)
Stores configuration and external resources not drawn directly inside the page canvas. Valid children: \`<title>\`, \`<meta>\`, \`<link>\`, \`<style>\`, \`<script>\`, \`<base>\`, and \`<noscript>\`.

### 4. \`<title>\` (Page Title)
Sets the browser tab title, bookmark default name, and Google search headline:
\`<title>Code Master Academy - Learn Programming</title>\``,
    },
    {
      id: BLOCK_IDS.p2MetaGuide,
      type: 'explanation',
      title: '5. <meta> Tags Reference (5.1 to 5.9)',
      content: `\`<meta>\` is a void (self-closing) element placed inside \`<head>\`:
- **5.1 Charset**: \`<meta charset="UTF-8">\` supports Khmer Unicode, English, accents, and emoji cleanly.
- **5.2 Viewport**: \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\` enables mobile responsive scaling.
- **5.3 Description**: Summarizes the page in search engine results (~150–160 chars).
- **5.4 Keywords**: Comma-separated topic keywords (legacy metadata).
- **5.5 Author**: Identifies the page author or organization.
- **5.6 Theme Color**: Colors mobile browser UI toolbars (\`content="#0D1117"\`).
- **5.8 Open Graph**: Controls preview cards when shared on Facebook, Telegram, LinkedIn (\`og:title\`, \`og:description\`, \`og:image\`, \`og:type\`, \`og:url\`).

### 5.7 Robots Directives

| Value | Meaning |
|---|---|
| \`index\` | Allow search engines to index this page |
| \`noindex\` | Exclude this page from search results |
| \`follow\` | Follow links discovered on this page |
| \`nofollow\` | Do not pass ranking credit through links |`,
    },
    {
      id: BLOCK_IDS.p2MetaCode,
      type: 'code',
      title: 'Production <meta> Configuration Example',
      language: 'html',
      content: `<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Learn HTML, CSS, JavaScript, and full-stack engineering.">
<meta name="keywords" content="HTML, CSS, JavaScript, Python">
<meta name="author" content="Code Master Academy">
<meta name="theme-color" content="#0D1117">
<meta name="robots" content="index, follow">

<!-- Open Graph Social Card -->
<meta property="og:title" content="Code Master Academy">
<meta property="og:description" content="Interactive coding curriculum and workspace.">
<meta property="og:image" content="https://example.com/preview.jpg">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com">`,
    },
    {
      id: BLOCK_IDS.p2MetaRefreshWarn,
      type: 'warning',
      title: '5.9 <meta http-equiv="refresh"> Warning',
      content: `Avoid \`<meta http-equiv="refresh" content="5; url=https://example.com">\` in modern production apps. Automatic timed redirects disorient screen-reader users and break the browser Back button—use HTTP 301/302 server redirects instead.`,
    },
    {
      id: BLOCK_IDS.p2StyleGuide,
      type: 'explanation',
      title: '6. <style> Tag & Essential CSS Properties',
      content: `Inside \`<style>\` (or an external \`.css\` file), CSS properties control color, spacing, typography, and layout:

| CSS Property | Purpose | Example |
|---|---|---|
| \`color\` | Text foreground color | \`color: #1e293b;\` |
| \`background-color\` | Element background fill | \`background-color: #ffffff;\` |
| \`font-size\` | Text size | \`font-size: 16px;\` |
| \`font-family\` | Font typeface stack | \`font-family: system-ui, sans-serif;\` |
| \`margin\` | Outer spacing outside border | \`margin: 16px;\` |
| \`padding\` | Inner spacing inside border | \`padding: 12px 20px;\` |
| \`border\` | Element outline | \`border: 1px solid #cbd5e1;\` |
| \`border-radius\` | Rounded corner radius | \`border-radius: 8px;\` |
| \`width\` / \`height\` | Box dimensions | \`width: 100%; height: auto;\` |
| \`display\` | Layout mode (\`block\`, \`flex\`, \`grid\`, \`none\`) | \`display: flex;\` |
| \`flex\` / \`grid\` | 1D & 2D layout systems | \`display: grid; gap: 1rem;\` |
| \`position\` | Positioning scheme (\`relative\`, \`absolute\`, \`sticky\`) | \`position: relative;\` |
| \`box-shadow\` | Drop shadow elevation | \`box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);\` |
| \`transition\` | Smooth property animation | \`transition: all 0.2s ease;\` |`,
    },
    {
      id: BLOCK_IDS.p2StyleScriptCode,
      type: 'code',
      title: 'Internal <style> and <script> Modes (defer, async, module, noscript)',
      language: 'html',
      content: `<!-- Internal CSS inside <head> -->
<style>
  body {
    font-family: system-ui, sans-serif;
    background: #f8fafc;
    color: #0f172a;
  }
  .btn {
    background: #2563eb;
    color: #ffffff;
    padding: 10px 18px;
    border-radius: 8px;
    border: none;
  }
</style>

<!-- 7.1 Inline JavaScript -->
<script>
  console.log("Page script initialized");
</script>

<!-- 7.3 Recommended: Non-blocking download, runs in order after HTML parses -->
<script src="app.js" defer></script>

<!-- 7.4 Independent scripts (analytics): downloads & runs whenever ready -->
<script src="analytics.js" async></script>

<!-- 7.5 ES Module support (import / export) -->
<script type="module" src="main.js"></script>

<!-- 7.6 Fallback if JavaScript is disabled -->
<noscript>
  <p>Please enable JavaScript to use interactive coding features.</p>
</noscript>`,
    },
    {
      id: BLOCK_IDS.p2ScriptLinkBase,
      type: 'explanation',
      title: '7. <script> · 8. <link> (`rel` Types) · 9. <base>',
      content: `### 7. \`<script>\` Execution Order
- Default \`<script src="app.js">\` pauses HTML parsing until downloaded & executed.
- \`defer\` downloads in parallel and executes **in order** right after the HTML DOM is parsed (**recommended default**).
- \`async\` downloads in parallel and executes immediately when ready (order not guaranteed).
- \`type="module"\` enables ES \`import\` / \`export\` syntax and implies \`defer\`.

### 8. \`<link>\` Relationship (\`rel\`) Values

| \`rel\` Value | Purpose | Example |
|---|---|---|
| \`stylesheet\` | Load an external CSS file | \`<link rel="stylesheet" href="style.css">\` |
| \`icon\` | Set the browser tab favicon | \`<link rel="icon" href="favicon.ico">\` |
| \`preload\` | Prioritize fetching critical assets | \`<link rel="preload" href="font.woff2" as="font">\` |
| \`preconnect\` | Pre-open network connection to origin | \`<link rel="preconnect" href="https://fonts.googleapis.com">\` |
| \`canonical\` | Declare preferred URL for SEO | \`<link rel="canonical" href="https://example.com/page">\` |
| \`manifest\` | Link PWA Web App Manifest | \`<link rel="manifest" href="manifest.json">\` |
| \`alternate\` | Alternate RSS feed or language URL | \`<link rel="alternate" hreflang="km" href="/km/">\` |

### 9. \`<base>\`
Sets the base URL for all relative links inside the page (max one \`<base>\` per \`<head>\`):
\`<base href="https://example.com/" target="_blank">\``,
    },
    {
      id: BLOCK_IDS.p3Heading,
      type: 'heading',
      title: 'Part 3: All 12 HTML <body> Element Groups',
    },
    {
      id: BLOCK_IDS.p3TextLinksGuide,
      type: 'explanation',
      title: 'Groups 1 & 2: Headings, Text Formatting & Navigation Links',
      content: `### Group 1: Headings & Text Tags

| Tag | Purpose |
|---|---|
| \`<h1>\` – \`<h6>\` | Section headings from highest (\`<h1>\`) to lowest (\`<h6>\`) |
| \`<p>\` | Paragraph text block |
| \`<br>\` · \`<hr>\` | Line break (\`<br>\`) and thematic horizontal divider (\`<hr>\`) |
| \`<pre>\` | Preformatted text preserving spaces & line breaks |
| \`<blockquote>\` · \`<q>\` | Long block quotation and short inline quotation |
| \`<abbr>\` · \`<address>\` | Abbreviation with \`title\` tooltip and author/owner contact info |
| \`<strong>\` / \`<b>\` | Strong semantic importance (\`<strong>\`) vs. stylistic bold (\`<b>\`) |
| \`<em>\` / \`<i>\` | Semantic stress emphasis (\`<em>\`) vs. idiomatic italic (\`<i>\`) |
| \`<u>\` · \`<s>\` · \`<mark>\` · \`<small>\` | Underline, inaccurate strikethrough, highlighted text, fine print |
| \`<sub>\` · \`<sup>\` | Subscript (\`H2O\`) and superscript (\`x2\`) |
| \`<del>\` · \`<ins>\` | Deleted and inserted document revisions |
| \`<code>\` · \`<kbd>\` · \`<samp>\` · \`<var>\` | Inline code, keyboard input (\`Ctrl+S\`), program output, math/code variable |

### Group 2: Links & Navigation

| Tag / Link Type | Purpose |
|---|---|
| \`<nav>\` | Semantic navigation landmark wrapping primary menus |
| \`<a href="/about">\` | Standard relative or external hyperlink |
| \`target="_blank" rel="noopener noreferrer"\` | Opens external link safely in a new tab |
| \`href="mailto:..."\` / \`href="tel:..."\` | Triggers email client or phone dialer |
| \`href="#section1"\` | Smooth anchor jump to an element \`id\` on the same page |`,
    },
    {
      id: BLOCK_IDS.p3TextLinksCode,
      type: 'code',
      title: 'Text Semantics & Safe Navigation Links Example',
      language: 'html',
      content: `<nav aria-label="Primary">
  <a href="https://example.com" target="_blank" rel="noopener noreferrer">Official Docs</a>
  <a href="#features">Features</a>
  <a href="mailto:support@academy.dev">Email Support</a>
  <a href="tel:+85512345678">Call</a>
</nav>

<article id="features">
  <h1>HTML5 Text Semantics</h1>
  <p>Water is H<sub>2</sub>O and area is x<sup>2</sup>.</p>
  <p>Press <kbd>Ctrl</kbd> + <kbd>S</kbd> to save <mark>every file</mark>.</p>
  <p>Old price: <del>$50</del> · New price: <ins>$29</ins></p>
  <blockquote cite="https://www.w3.org">
    Semantic HTML improves accessibility for everyone.
  </blockquote>
</article>`,
    },
    {
      id: BLOCK_IDS.p3MediaGuide,
      type: 'explanation',
      title: 'Groups 3 & 4: Images, Graphics, Audio & Video',
      content: `### Group 3: Images & Vector Graphics

| Tag | Purpose |
|---|---|
| \`<img>\` | Embeds raster image; always include \`src\` and descriptive \`alt\` |
| \`<picture>\` + \`<source>\` | Serves responsive art-directed or WebP/AVIF image variants |
| \`<figure>\` + \`<figcaption>\` | Self-contained figure illustration paired with a semantic caption |
| \`<svg>\` | Crisp scalable vector graphics defined in XML markup |
| \`<canvas>\` | Scriptable 2D/WebGL bitmap drawing surface |

### Group 4: Audio & Video Media

| Tag / Attribute | Purpose |
|---|---|
| \`<audio>\` · \`<video>\` | Native browser audio/video players |
| \`<source>\` | Multiple media codecs (MP4, WebM, MP3, OGG) for browser fallback |
| \`<track>\` | Closed captions / subtitles (\`.vtt\`) for accessibility |
| \`controls\` | Shows native play/pause/volume/seek bar |
| \`autoplay\` + \`muted\` | Auto-starts muted background loops (browsers require \`muted\`) |
| \`loop\` · \`poster\` · \`preload\` | Loops playback, sets thumbnail image, controls buffer strategy |`,
    },
    {
      id: BLOCK_IDS.p3MediaCode,
      type: 'code',
      title: 'Responsive <picture>, <figure>, <audio> & <video> Example',
      language: 'html',
      content: `<figure>
  <picture>
    <source srcset="hero-wide.webp" media="(min-width: 800px)" type="image/webp">
    <img src="hero-mobile.jpg" alt="Student workstation preview" width="600" height="400">
  </picture>
  <figcaption>Figure 1: Responsive developer setup</figcaption>
</figure>

<video controls width="560" poster="thumbnail.jpg" preload="metadata">
  <source src="lesson-intro.mp4" type="video/mp4">
  <track src="subtitles-km.vtt" kind="subtitles" srclang="km" label="Khmer">
  Your browser does not support HTML5 video.
</video>

<audio controls>
  <source src="pronunciation.mp3" type="audio/mpeg">
</audio>`,
    },
    {
      id: BLOCK_IDS.p3ListTableGuide,
      type: 'explanation',
      title: 'Groups 5 & 6: Lists & Data Tables',
      content: `### Group 5: Lists (\`<ul>\`, \`<ol>\`, \`<li>\`, \`<dl>\`, \`<dt>\`, \`<dd>\`)
- \`<ul>\` / \`<li>\` — Unordered bulleted list.
- \`<ol>\` / \`<li>\` — Ordered numbered list.
- \`<dl>\` / \`<dt>\` / \`<dd>\` — Description list pairing terms (\`<dt>\`) with definitions (\`<dd>\`).

### Group 6: Structured Data Tables

| Tag | Role |
|---|---|
| \`<table>\` | Root container for tabular data |
| \`<caption>\` | Accessible table title |
| \`<thead>\` · \`<tbody>\` · \`<tfoot>\` | Header, body, and summary footer row groups |
| \`<tr>\` | Table row |
| \`<th>\` | Header cell (use \`scope="col"\` or \`scope="row"\` for accessibility) |
| \`<td>\` | Data cell |
| \`<colgroup>\` · \`<col>\` | Column styling group definitions |`,
    },
    {
      id: BLOCK_IDS.p3ListTableCode,
      type: 'code',
      title: 'Lists & Semantic Data Table Example',
      language: 'html',
      content: `<dl>
  <dt>HTML</dt>
  <dd>Document structure and semantic meaning.</dd>
  <dt>CSS</dt>
  <dd>Visual layout, colors, and responsive typography.</dd>
</dl>

<table>
  <caption>Frontend Curriculum Hours</caption>
  <thead>
    <tr>
      <th scope="col">Module</th>
      <th scope="col">Hours</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML5 Foundations</td>
      <td>6</td>
    </tr>
    <tr>
      <td>CSS3 Layout Systems</td>
      <td>8</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Total</th>
      <td>14</td>
    </tr>
  </tfoot>
</table>`,
    },
    {
      id: BLOCK_IDS.p3FormGuide,
      type: 'explanation',
      title: 'Group 7: Forms, Controls & All 22 <input> Types',
      content: `### Form Container & Controls

| Tag | Role |
|---|---|
| \`<form>\` | Collects user input (\`action\`, \`method="POST"\`) |
| \`<label>\` | Accessible field label bound via \`for="input-id"\` |
| \`<input>\` | Single-line interactive input control |
| \`<textarea>\` | Multi-line text input |
| \`<button>\` | Clickable button (\`submit\`, \`reset\`, \`button\`) |
| \`<select>\` · \`<option>\` · \`<optgroup>\` | Dropdown menu with grouped choices |
| \`<fieldset>\` · \`<legend>\` | Groups related inputs with a bordered caption |
| \`<datalist>\` · \`<output>\` | Autocomplete suggestions and calculation result output |

### All 22 HTML \`<input type="...">\` Types

| Type | Behavior | Type | Behavior |
|---|---|---|---|
| \`text\` | Single-line plain text | \`password\` | Masked secret characters |
| \`email\` | Email format validation | \`number\` | Numeric stepper (\`min\`, \`max\`) |
| \`tel\` | Telephone keypad/input | \`url\` | Web URL validation |
| \`search\` | Search query with clear button | \`date\` | Calendar date picker |
| \`time\` | Time picker (HH:MM) | \`datetime-local\` | Local date + time picker |
| \`month\` | Month & year picker | \`week\` | ISO week picker |
| \`color\` | Native hex color swatch picker | \`range\` | Numeric slider bar |
| \`file\` | File upload selector | \`checkbox\` | Multi-choice toggle box |
| \`radio\` | Single-choice option group | \`submit\` | Submits enclosing form |
| \`reset\` | Resets form inputs | \`button\` | Neutral JS-triggered button |
| \`image\` | Graphical submit button | \`hidden\` | Non-visible metadata value |`,
    },
    {
      id: BLOCK_IDS.p3FormCode,
      type: 'code',
      title: 'Accessible HTML5 Form Example',
      language: 'html',
      content: `<form action="/register" method="POST">
  <fieldset>
    <legend>Student Registration</legend>

    <label for="full-name">Full Name</label>
    <input id="full-name" name="fullName" type="text" required placeholder="Sokha Chan">

    <label for="student-email">Email</label>
    <input id="student-email" name="email" type="email" required>

    <label for="track">Learning Track</label>
    <select id="track" name="track">
      <optgroup label="Web Core">
        <option value="html">HTML5 Foundations</option>
        <option value="css">CSS3 Layouts</option>
      </optgroup>
    </select>

    <label for="bio">Goals</label>
    <textarea id="bio" name="bio" rows="3"></textarea>

    <button type="submit">Create Account</button>
  </fieldset>
</form>`,
    },
    {
      id: BLOCK_IDS.p3SemanticInteractiveGuide,
      type: 'explanation',
      title: 'Groups 8–12: Semantic Landmarks, Interactive, Embedded, Template & Web Components',
      content: `### Group 8: Semantic HTML5 Landmarks
- \`<header>\` — Top banner or section header
- \`<nav>\` — Primary site/section navigation links
- \`<main>\` — Unique dominant content of the page (one visible \`<main>\` per page)
- \`<section>\` — Thematic grouping of related content with a heading
- \`<article>\` — Self-contained syndicatable content (blog post, card, lesson)
- \`<aside>\` — Complementary sidebar, callout, or related links
- \`<footer>\` — Copyright, legal links, or section footer
- \`<address>\` — Author or organization contact block

### Group 9: Native Interactive Elements (Zero JS Required!)
- \`<details>\` + \`<summary>\` — Expandable accordion disclosure widget
- \`<dialog>\` — Native accessible modal dialog (\`showModal()\`)
- \`<progress value="70" max="100">\` — Task completion progress bar
- \`<meter value="0.75" min="0" max="1">\` — Scalar gauge measurement (disk usage, score)

### Group 10: Embedded External Content
- \`<iframe>\` — Sandboxed nested web page or video embed (use \`title\` & \`sandbox\`)
- \`<embed>\` · \`<object>\` · \`<param>\` — Legacy/plugin external media containers (prefer \`<iframe>\`, \`<video>\`, \`<audio>\`)

### Group 11 & Group 12: Programming, Templates & Web Components
- \`<script>\` — JavaScript execution
- \`<noscript>\` — Fallback UI when JavaScript is off
- \`<template>\` — Inert DOM blueprint cloned by JavaScript via \`content.cloneNode(true)\`
- \`<slot>\` — Placeholder outlet inside Shadow DOM Web Components`,
    },
    {
      id: BLOCK_IDS.p3SemanticInteractiveCode,
      type: 'code',
      title: 'Semantic Layout, <details>, <progress>, <meter> & <template>',
      language: 'html',
      content: `<section>
  <h2>Course Completion</h2>
  <p>Module Progress: <progress value="75" max="100">75%</progress></p>
  <p>Quiz Mastery: <meter value="88" min="0" max="100" high="80">88%</meter></p>

  <details>
    <summary>Why use &lt;details&gt; instead of custom JavaScript?</summary>
    <p>It includes keyboard navigation and ARIA open/closed states natively.</p>
  </details>
</section>

<template id="card-template">
  <article class="card"><h3></h3><p></p></article>
</template>`,
    },
    {
      id: BLOCK_IDS.p45Heading,
      type: 'heading',
      title: 'Part 4 & Part 5: HTML Attributes & Comments',
    },
    {
      id: BLOCK_IDS.p4AttributesGuide,
      type: 'explanation',
      title: 'Part 4: Attribute Anatomy, Global Attributes & Event Attributes',
      content: `Attributes configure tag behavior inside the opening tag:
\`<img src="photo.jpg" alt="My Photo" width="300" height="200">\`

### Global Attributes (Usable on Any HTML Element)

| Attribute | Purpose | Attribute | Purpose |
|---|---|---|---|
| \`id\` | Unique element ID in document | \`class\` | Space-separated CSS/JS hooks |
| \`style\` | Inline CSS declarations | \`title\` | Hover tooltip label |
| \`lang\` | Element language override | \`dir\` | Text direction (\`ltr\`/\`rtl\`/\`auto\`) |
| \`hidden\` | Hides element from rendering | \`tabindex\` | Keyboard focus order (\`0\`, \`-1\`) |
| \`contenteditable\` | Makes element user-editable | \`draggable\` | Enables native drag-and-drop |
| \`spellcheck\` | Enables/disables spellchecker | \`translate\` | Hints whether translators translate |
| \`accesskey\` | Keyboard shortcut hint | \`data-*\` | Custom data payload (e.g. \`data-id="42"\`) |
| \`role\` / \`aria-*\` | Accessibility landmark & state | | |

### Inline Event Attributes (How Events Map to DOM)

| Attribute | Trigger | Attribute | Trigger |
|---|---|---|---|
| \`onclick\` | Mouse/pointer click | \`ondblclick\` | Double click |
| \`onchange\` | Input value committed | \`oninput\` | Every keystroke / value edit |
| \`onsubmit\` | Form submission | \`onreset\` | Form reset |
| \`onfocus\` | Element receives focus | \`onblur\` | Element loses focus |
| \`onkeydown\` | Key pressed down | \`onkeyup\` | Key released |
| \`onmouseover\` | Pointer enters element | \`onmouseout\` | Pointer leaves element |
| \`onload\` | Resource finished loading | \`onerror\` | Resource failed to load |`,
    },
    {
      id: BLOCK_IDS.p4EventInfo,
      type: 'info',
      title: 'Production Best Practice: Use addEventListener()',
      content: `Avoid inline \`onclick="..."\` attributes in real projects. Keeping JavaScript in an external module with \`document.getElementById('btn').addEventListener('click', handler)\` supports strict Content Security Policy (CSP) and clean separation of structure and behavior.`,
    },
    {
      id: BLOCK_IDS.p5CommentsWarn,
      type: 'warning',
      title: 'Part 5: HTML Comments (<!-- ... -->) Security Rule',
      content: `HTML comments (\`<!-- Explain section intent here -->\`) are hidden from the rendered page, **but remain 100% visible in browser DevTools and View Page Source**. Never leave passwords, API keys, database tokens, or internal admin URLs inside HTML comments!`,
    },
    {
      id: BLOCK_IDS.p67Heading,
      type: 'heading',
      title: 'Part 6 & Part 7: Non-HTML Technologies & Obsolete Tags',
    },
    {
      id: BLOCK_IDS.p6NonHtmlGuide,
      type: 'explanation',
      title: 'Part 6: Technologies That Are NOT HTML Tags',
      content: `A common beginner misconception is treating every web technology as an HTML tag. Here is the exact separation:

| Technology | Real Category | Role |
|---|---|---|
| HTML | Markup Language | Page structure & semantics |
| CSS | Styling Language | Colors, spacing, Grid/Flexbox layout |
| JavaScript | Programming Language | Client/server logic & DOM interactivity |
| JSON | Data Interchange Format | Lightweight API key-value payloads |
| XML | Extensible Markup | Strict structured data transport |
| SQL | Query Language | Relational database queries |
| PHP | Server-side Language | Dynamic backend rendering & APIs |
| TypeScript | Typed Superset of JS | Compile-time static type safety |
| React | JavaScript UI Library | Component-based frontend rendering |
| Node.js | JavaScript Runtime | Running JS outside the browser on servers |
| Bootstrap / Tailwind | CSS Frameworks | Prebuilt UI / utility styling systems |
| jQuery | Legacy JS Library | Older DOM manipulation helper |

Note: \`<style>\` is an HTML tag whose *contents* are CSS, and \`<script>\` is an HTML tag whose *contents* are JavaScript.`,
    },
    {
      id: BLOCK_IDS.p7ObsoleteGuide,
      type: 'explanation',
      title: 'Part 7: Deprecated / Obsolete HTML Tags to Avoid',
      content: `These HTML4 tags are removed from modern HTML5. Replace them with CSS or semantic HTML5:

| Obsolete Tag | Legacy Use | Modern HTML5 / CSS Replacement |
|---|---|---|
| \`<font>\` | Inline font face/color | CSS \`color\`, \`font-family\`, \`font-size\` |
| \`<center>\` | Horizontal centering | CSS \`text-align: center;\` or \`margin: 0 auto;\` |
| \`<marquee>\` | Scrolling text ticker | CSS \`@keyframes\` animation (respecting \`prefers-reduced-motion\`) |
| \`<big>\` | Larger text | CSS \`font-size: 1.25rem;\` |
| \`<strike>\` | Strikethrough text | \`<del>\` or \`<s>\` or CSS \`text-decoration: line-through;\` |
| \`<frame>\` / \`<frameset>\` / \`<noframes>\` | Split browser windows | Modern layouts with CSS Grid/Flexbox or \`<iframe>\` |
| \`<acronym>\` | Acronyms | \`<abbr title="...">\` |
| \`<applet>\` | Java browser applets | Native HTML5 APIs, Canvas, WebAssembly |
| \`<dir>\` | Directory list | \`<ul>\` + CSS styling |`,
    },
    {
      id: BLOCK_IDS.p89Heading,
      type: 'heading',
      title: 'Part 8 & Part 9: Combined Practice Project & 40-Tag Cheat Sheet',
    },
    {
      id: BLOCK_IDS.p8Exercise,
      type: 'exercise',
      title: 'Part 8: Interactive HTML + CSS + JavaScript Practice Page',
      language: 'html',
      starterCode: `<!DOCTYPE html>
<html lang="km">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Complete HTML5 Practice Page">
  <title>មេរៀន HTML ពេញលេញ</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f6f9;
      margin: 0;
      padding: 20px;
      color: #1e293b;
    }
    header {
      background-color: #2563eb;
      color: white;
      padding: 20px;
      border-radius: 10px;
    }
    .card {
      background: white;
      padding: 20px;
      margin-top: 20px;
      border-radius: 10px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
    }
    button {
      background: #2563eb;
      color: white;
      border: none;
      padding: 10px 18px;
      border-radius: 6px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <header>
    <h1>Welcome to HTML Complete Guide</h1>
    <p>Learn HTML, CSS and JavaScript</p>
  </header>

  <main class="card">
    <h2>Interactive Contact Form</h2>
    <form id="demo-form">
      <label for="username">Name:</label><br>
      <input id="username" type="text" placeholder="Enter your name" required><br><br>
      <button type="submit">Send</button>
    </form>
    <p id="form-status"></p>
  </main>

  <script>
    const form = document.getElementById('demo-form');
    const nameInput = document.getElementById('username');
    const status = document.getElementById('form-status');

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      status.textContent = 'សួស្តី ' + nameInput.value.trim() + '! Form submitted cleanly.';
    });
  </script>
</body>
</html>`,
      expectedOutput: 'Interactive HTML5 page with header, styled card, validated form, and DOM event listener.',
      content: `Follow these 5 steps to practice:
1. Inspect the \`<head>\` tags (\`charset\`, \`viewport\`, \`title\`, \`<style>\`).
2. Change the \`header\` \`background-color\` inside \`<style>\` (for example to \`#0f766e\`).
3. Update the \`<h1>\` heading text and add a \`<footer>\` note inside \`<body>\`.
4. Click **Open in Playground** to render the live HTML + CSS + JavaScript preview.
5. Submit a name in the form to see \`addEventListener\` update \`#form-status\` live.`,
    },
    {
      id: BLOCK_IDS.p9SummaryTable,
      type: 'explanation',
      title: 'Part 9: Essential 40-Element HTML5 Reference Table',
      content: `| # | Element | Primary Role | # | Element | Primary Role |
|---|---|---|---|---|---|
| 1 | \`<html>\` | Root document element | 21 | \`<img>\` | Embed image (\`src\`, \`alt\`) |
| 2 | \`<head>\` | Metadata & resource config | 22 | \`<video>\` | HTML5 video player |
| 3 | \`<title>\` | Browser tab page title | 23 | \`<audio>\` | HTML5 audio player |
| 4 | \`<meta>\` | Charset, viewport & SEO meta | 24 | \`<ul>\` | Unordered bullet list |
| 5 | \`<link>\` | External CSS / icon / manifest | 25 | \`<ol>\` | Ordered numbered list |
| 6 | \`<style>\` | Internal CSS declarations | 26 | \`<li>\` | Individual list item |
| 7 | \`<script>\` | Embed/load JavaScript | 27 | \`<table>\` | Data table container |
| 8 | \`<base>\` | Base URL for relative links | 28 | \`<tr>\` | Table row |
| 9 | \`<body>\` | Visible viewport content | 29 | \`<th>\` | Table header cell |
| 10 | \`<header>\` | Top page/section header | 30 | \`<td>\` | Table data cell |
| 11 | \`<nav>\` | Primary navigation links | 31 | \`<form>\` | User input submission container |
| 12 | \`<main>\` | Dominant unique page content | 32 | \`<input>\` | Interactive form field |
| 13 | \`<section>\` | Thematic content section | 33 | \`<label>\` | Accessible input caption |
| 14 | \`<article>\` | Independent reusable article | 34 | \`<textarea>\` | Multi-line text box |
| 15 | \`<aside>\` | Sidebar / related callout | 35 | \`<button>\` | Interactive clickable button |
| 16 | \`<footer>\` | Page/section footer | 36 | \`<select>\` | Dropdown selection list |
| 17 | \`<h1>\`–\`<h6>\` | Semantic content headings | 37 | \`<iframe>\` | Embedded nested document |
| 18 | \`<p>\` | Paragraph text | 38 | \`<canvas>\` | Programmable 2D/3D bitmap |
| 19 | \`<a>\` | Hyperlink anchor | 39 | \`<svg>\` | Scalable vector graphics |
| 20 | \`<div>\` | Generic block layout wrapper | 40 | \`<template>\` | Inert JS-clonable DOM template |`,
    },
    {
      id: BLOCK_IDS.quiz,
      type: 'quiz',
      title: 'Knowledge Check Quiz',
      questions: [
        {
          question: 'Which <meta> tag ensures Khmer Unicode and emoji render properly without garbled characters?',
          options: [
            '<meta name="viewport" content="width=device-width">',
            '<meta charset="UTF-8">',
            '<meta name="robots" content="index">',
            '<meta http-equiv="refresh" content="5">',
          ],
          correctIndex: 1,
          explanation: 'UTF-8 covers virtually every world writing system including Khmer script and modern symbols.',
        },
        {
          question: 'Which attribute downloads an external <script> in parallel and executes it in order after HTML finishes parsing?',
          options: ['async', 'defer', 'hidden', 'rel="stylesheet"'],
          correctIndex: 1,
          explanation: 'defer avoids blocking HTML parsing and guarantees execution order right before DOMContentLoaded.',
        },
        {
          question: 'Why must you NEVER put API keys or passwords inside HTML comments (<!-- ... -->)?',
          options: [
            'Comments break CSS styling',
            'Anyone can read HTML comments using View Page Source or DevTools',
            'Browsers refuse to load <script> tags after comments',
            'HTML5 removed comment syntax completely',
          ],
          correctIndex: 1,
          explanation: 'Everything in the HTML file is sent to the browser, so View Source exposes all comments publicly.',
        },
      ],
    },
  ],
};

export const HTML_FOUNDATIONS_LESSON_KH = {
  title: 'មេរៀន HTML ពេញលេញ៖ ស្វែងយល់អំពី Meta, Script, Style និង HTML Tags ទាំងអស់',
  description:
    'សិក្សា HTML ពីកម្រិតដំបូងរហូតដល់ស្តង់ដារវិជ្ជាជីវៈ៖ រចនាសម្ព័ន្ធឯកសារទាំងមូល, ធាតុ Meta/Script/Style/Link/Base, ក្រុម Tags ទាំង ១២ ក្នុង <body>, Attributes, Comments, Tags ចាស់ៗដែលឈប់ប្រើ និងលំហាត់គម្រោងពេញលេញ។',
  objectives: [
    'យល់ច្បាស់ពីតួនាទីពិតនៃ <!DOCTYPE html>, <html>, <head>, <meta>, <link>, <style>, <script> និង <body>',
    'កំណត់ UTF-8, Responsive Viewport, SEO Meta និង Open Graph សម្រាប់គេហទំព័រស្តង់ដារ',
    'ប្រើប្រាស់ក្រុម HTML Tags ទាំង ១២ ក្នុង <body> រួមមាន អត្ថបទ តំណ រូបភាព វីដេអូ តារាង Form និង Semantic HTML',
    'បែងចែក HTML អោយដាច់ពី CSS, JavaScript, JSON, React, Node.js និង Tags ចាស់ៗដែលលែងប្រើ',
    'អនុវត្តបង្កើតទំព័រ HTML5 រួមបញ្ចូល CSS និង JavaScript ដោយសុវត្ថិភាព',
  ],
  commonMistakes: [
    'ភ្លេចដាក់ <!DOCTYPE html> ឬ <meta charset="UTF-8"> ដែលធ្វើអោយអក្សរខ្មែរខូច ឬបង្ហាញខុសទម្រង់',
    'ប្រើ Tag ចាស់ៗដូចជា <font>, <center>, <marquee>, <strike> ជំនួសអោយការប្រើ CSS ទំនើប',
    'យល់ច្រឡំថា React, Tailwind CSS, SQL, PHP ឬ Node.js គឺជា HTML Tags',
    'សរសេរ Password ឬ API Keys ចូលក្នុង HTML Comments (<!-- ... -->) ដែលអ្នកណាក៏អាចមើលឃើញតាម View Source',
    'ប្រើ inline onclick="..." ច្រើនពេកជំនួសការប្រើ addEventListener() ក្នុង JavaScript',
  ],
  summary:
    'អ្នកបានស្វែងយល់គ្រប់ជ្រុងជ្រោយអំពី HTML5 តាំងពីរចនាសម្ព័ន្ធ <head> (<meta>, <link>, <style>, <script>, <base>) រហូតដល់ក្រុម Tags ទាំង ១២ ក្នុង <body>, Global/Event Attributes, សុវត្ថិភាព Comments និងតារាងសង្ខេប ៤០ Tags ស្នូល។',
  blocks: {
    [BLOCK_IDS.introRoles]: {
      title: 'សេចក្តីផ្តើម៖ តួនាទីសំខាន់ៗនៃធាតុ HTML មុននឹងចាប់ផ្តើម',
      content: `មុននឹងចាប់ផ្តើម សូមយល់ថា HTML មានធាតុជាច្រើន ហើយធាតុនីមួយៗមានតួនាទីខុសៗគ្នា៖
- \`meta\` — កំណត់ព័ត៌មានបន្ថែមរបស់គេហទំព័រ (Charset, Viewport, SEO, Open Graph)។
- \`script\` — ភ្ជាប់ ឬសរសេរកូដ JavaScript សម្រាប់បន្ថែមមុខងារអន្តរកម្ម។
- \`style\` — សរសេរកូដ CSS សម្រាប់រចនាពណ៌ និងប្លង់គេហទំព័រ។
- \`link\` — ភ្ជាប់ឯកសារខាងក្រៅ ដូចជា CSS Stylesheet ឬ Favicon។
- \`title\` — កំណត់ចំណងជើង Website លើ Browser Tab និង Google Search។
- \`body\` — ផ្ទុកមាតិកាទាំងអស់ដែលបង្ហាញលើអេក្រង់អ្នកប្រើប្រាស់។`,
    },
    [BLOCK_IDS.p1Heading]: {
      title: 'ផ្នែកទី១៖ រចនាសម្ព័ន្ធ HTML ទាំងមូល',
    },
    [BLOCK_IDS.p1Code]: {
      title: 'កូដ HTML5 ស្តង់ដារពេញលេញ (index.html)',
    },
    [BLOCK_IDS.p2Heading]: {
      title: 'ផ្នែកទី២៖ ពន្យល់លម្អិតធាតុសំខាន់ៗក្នុង Document និង <head> (១ ដល់ ៩)',
    },
    [BLOCK_IDS.p2DocHeadTitle]: {
      title: '១. <!DOCTYPE html> · ២. <html> · ៣. <head> · ៤. <title>',
      content: `### ១. \`<!DOCTYPE html>\`
ប្រាប់ Browser ថាឯកសារនេះប្រើ **HTML5 ជំនាន់ថ្មី**។ វា**មិនមែនជា HTML Tag** ទេ តែជាការប្រកាសស្តង់ដារនៅបន្ទាត់ដំបូង។

### ២. \`<html>\` (Root Element)
ជា Tag មេដែលគ្របដណ្ដប់កូដ HTML ទាំងអស់៖

| Attribute | អត្ថន័យ | ឧទាហរណ៍ |
|---|---|---|
| \`lang\` | កំណត់ភាសាគេហទំព័រ | \`lang="km"\` |
| \`dir\` | ទិសដៅអក្សរ (\`ltr\` ឆ្វេងទៅស្តាំ, \`rtl\` ស្តាំទៅឆ្វេង) | \`dir="ltr"\` |
| \`class\` | កំណត់ CSS Class | \`class="dark"\` |
| \`id\` | កំណត់ឈ្មោះ ID តែមួយគត់ | \`id="main-html"\` |

ឧទាហរណ៍កូដភាសា៖ \`en\` (English), \`km\` (ខ្មែរ), \`th\` (ថៃ), \`zh\` (ចិន)។

### ៣. \`<head>\` (Metadata Container)
ផ្ទុកព័ត៌មានកំណត់រចនាសម្ព័ន្ធដែលមិនបង្ហាញផ្ទាល់លើអេក្រង់។ Tags ដែលអាចដាក់ក្នុង \`<head>\` រួមមាន៖ \`<title>\`, \`<meta>\`, \`<link>\`, \`<style>\`, \`<script>\`, \`<base>\`, និង \`<noscript>\`។

### ៤. \`<title>\` (ចំណងជើង Website)
បង្ហាញនៅលើ Browser Tab, Bookmark និងលទ្ធផលស្វែងរក Google៖
\`<title>Code Master Academy - រៀនសរសេរកូដ</title>\``,
    },
    [BLOCK_IDS.p2MetaGuide]: {
      title: '៥. <meta> Tags ស្តង់ដារ (៥.១ ដល់ ៥.៩)',
      content: `\`<meta>\` ប្រើសម្រាប់កំណត់ Metadata នៅក្នុង \`<head>\` (មិនចាំបាច់មាន Tag បិទ)៖
- **៥.១ \`charset\`**: \`<meta charset="UTF-8">\` គាំទ្រអក្សរខ្មែរ អង់គ្លេស និងនិមិត្តសញ្ញាបានត្រឹមត្រូវ។
- **៥.២ \`viewport\`**: \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\` ជួយអោយគេហទំព័រស្អាតលើ Mobile, Tablet និង Desktop។
- **៥.៣ \`description\`**: សង្ខេបខ្លឹមសារទំព័រសម្រាប់ Google Search (~១៥០-១៦០ តួអក្សរ)។
- **៥.៤ \`keywords\`**: ពាក្យគន្លឹះសម្រាប់ប្រធានបទគេហទំព័រ។
- **៥.៥ \`author\`**: បញ្ជាក់ឈ្មោះអ្នកបង្កើត ឬក្រុមហ៊ុន។
- **៥.៦ \`theme-color\`**: ប្តូរពណ៌របារ Browser លើទូរស័ព្ទ។
- **៥.៨ Open Graph**: កំណត់រូបភាព និងចំណងជើងពេល Share លើ Facebook, Telegram (\`og:title\`, \`og:description\`, \`og:image\`, \`og:type\`, \`og:url\`)។

### ៥.៧ Robots Meta Directives

| តម្លៃ (Value) | អត្ថន័យ |
|---|---|
| \`index\` | អនុញ្ញាតអោយ Google ចុះបញ្ជីទំព័រនេះ |
| \`noindex\` | មិនអោយបង្ហាញក្នុងលទ្ធផល Google |
| \`follow\` | អនុញ្ញាតអោយស្វែងរកតាម Link ក្នុងទំព័រ |
| \`nofollow\` | មិនបញ្ជូនពិន្ទុ SEO តាម Link |`,
    },
    [BLOCK_IDS.p2MetaCode]: {
      title: 'ឧទាហរណ៍ការប្រើប្រាស់ <meta> ពេញលេញ',
    },
    [BLOCK_IDS.p2MetaRefreshWarn]: {
      title: '៥.៩ ការព្រមានអំពី <meta http-equiv="refresh">',
      content: `ជៀសវាងការប្រើ \`<meta http-equiv="refresh" content="5; url=...">\` សម្រាប់ Redirect ទំព័រ ព្រោះវាធ្វើអោយប៉ះពាល់ដល់អ្នកប្រើ Screen Reader និងប៊ូតុង Back របស់ Browser។ គួរប្រើ Server Redirect (HTTP 301/302) ជំនួសវិញ។`,
    },
    [BLOCK_IDS.p2StyleGuide]: {
      title: '៦. <style> Tag និងលក្ខណៈសម្បត្តិ CSS សំខាន់ៗ',
      content: `ប្រើ \`<style>\` សម្រាប់សរសេរ CSS នៅក្នុងឯកសារ HTML ឬភ្ជាប់តាម \`.css\` ខាងក្រៅ៖

| CSS Property | តួនាទី | ឧទាហរណ៍ |
|---|---|---|
| \`color\` | ពណ៌អក្សរ | \`color: #1e293b;\` |
| \`background-color\` | ពណ៌ផ្ទៃខាងក្រោយ | \`background-color: #ffffff;\` |
| \`font-size\` | ទំហំអក្សរ | \`font-size: 16px;\` |
| \`font-family\` | ប្រភេទពុម្ពអក្សរ | \`font-family: system-ui, sans-serif;\` |
| \`margin\` | គម្លាតខាងក្រៅ Border | \`margin: 16px;\` |
| \`padding\` | គម្លាតខាងក្នុង Border | \`padding: 12px 20px;\` |
| \`border\` | ស៊ុមជុំវិញធាតុ | \`border: 1px solid #cbd5e1;\` |
| \`border-radius\` | ជ្រុងមូល | \`border-radius: 8px;\` |
| \`width\` / \`height\` | ទទឹង និងកម្ពស់ | \`width: 100%; height: auto;\` |
| \`display\` | របៀបបង្ហាញ (\`block\`, \`flex\`, \`grid\`, \`none\`) | \`display: flex;\` |
| \`flex\` / \`grid\` | រៀបចំប្លង់ ១ វិមាត្រ និង ២ វិមាត្រ | \`display: grid; gap: 1rem;\` |
| \`position\` | កំណត់ទីតាំង (\`relative\`, \`absolute\`, \`sticky\`) | \`position: relative;\` |
| \`box-shadow\` | ស្រមោលប្រអប់ | \`box-shadow: 0 4px 12px rgb(0 0 0 / 0.1);\` |
| \`transition\` | ចលនាផ្លាស់ប្តូររលូន | \`transition: all 0.2s ease;\` |`,
    },
    [BLOCK_IDS.p2StyleScriptCode]: {
      title: 'ឧទាហរណ៍ <style> និងរបៀបប្រើ <script> (defer, async, module, noscript)',
    },
    [BLOCK_IDS.p2ScriptLinkBase]: {
      title: '៧. <script> · ៨. <link> (`rel` Types) · ៩. <base>',
      content: `### ៧. របៀបដំណើរការ \`<script>\`
- ធម្មតា (\`<script src="app.js">\`)៖ បង្អាក់ការអាន HTML រហូតដល់ទាញយក និងដំណើរការ JS ចប់។
- \`defer\`៖ ទាញយកស្របគ្នា ហើយដំណើរការ**តាមលំដាប់**បន្ទាប់ពី HTML អានចប់ (**ណែនាំអោយប្រើជាប្រចាំ**)។
- \`async\`៖ ទាញយកស្របគ្នា ហើយដំណើរការភ្លាមពេលទាញរួច (មិនធានាលំដាប់)។
- \`type="module"\`៖ អនុញ្ញាតអោយប្រើ \`import\` / \`export\` ក្នុង JavaScript។

### ៨. តម្លៃ \`rel\` សំខាន់ៗនៃ \`<link>\`

| តម្លៃ \`rel\` | តួនាទី | ឧទាហរណ៍ |
|---|---|---|
| \`stylesheet\` | ភ្ជាប់ឯកសារ CSS | \`<link rel="stylesheet" href="style.css">\` |
| \`icon\` | ដាក់រូបតំណាង Favicon លើ Tab | \`<link rel="icon" href="favicon.ico">\` |
| \`preload\` | ទាញយក Font/File សំខាន់ជាមុន | \`<link rel="preload" href="font.woff2" as="font">\` |
| \`preconnect\` | ភ្ជាប់ទៅ Server ខាងក្រៅជាមុន | \`<link rel="preconnect" href="https://fonts.googleapis.com">\` |
| \`canonical\` | កំណត់ URL ផ្លូវការសម្រាប់ SEO | \`<link rel="canonical" href="https://example.com/page">\` |
| \`manifest\` | ភ្ជាប់ឯកសារ PWA Manifest | \`<link rel="manifest" href="manifest.json">\` |
| \`alternate\` | តំណភាសាផ្សេង ឬ RSS Feed | \`<link rel="alternate" hreflang="km" href="/km/">\` |

### ៩. \`<base>\`
កំណត់ URL គោលសម្រាប់តំណ Link ទាំងអស់នៅក្នុងទំព័រ (ដាក់បានតែមួយគត់ក្នុង \`<head>\`)៖
\`<base href="https://example.com/" target="_blank">\``,
    },
    [BLOCK_IDS.p3Heading]: {
      title: 'ផ្នែកទី៣៖ ក្រុម HTML Tags ទាំង ១២ នៅក្នុង <body>',
    },
    [BLOCK_IDS.p3TextLinksGuide]: {
      title: 'ក្រុមទី១ និងទី២៖ ចំណងជើង អត្ថបទ និងតំណភ្ជាប់ (Headings, Text & Links)',
      content: `### ក្រុមទី១៖ ចំណងជើង និងអត្ថបទ

| Tag | តួនាទី |
|---|---|
| \`<h1>\` – \`<h6>\` | ចំណងជើងធំបំផុត (\`<h1>\`) ដល់តូចបំផុត (\`<h6>\`) |
| \`<p>\` | កថាខណ្ឌអត្ថបទ |
| \`<br>\` · \`<hr>\` | ចុះបន្ទាត់ថ្មី (\`<br>\`) និងបន្ទាត់ខណ្ឌផ្តេក (\`<hr>\`) |
| \`<pre>\` | រក្សាទុកដកឃ្លា និងការចុះបន្ទាត់ដើម |
| \`<blockquote>\` · \`<q>\` | សម្រង់សម្តីវែង និងសម្រង់សម្តីក្នុងជួរ |
| \`<abbr>\` · \`<address>\` | ពាក្យកាត់ (\`title\`) និងព័ត៌មានទំនាក់ទំនង |
| \`<strong>\` / \`<b>\` | អត្ថបទសំខាន់ខ្លាំង (\`<strong>\`) និងអក្សរដិត (\`<b>\`) |
| \`<em>\` / \`<i>\` | សង្កត់ន័យ (\`<em>\`) និងអក្សរទ្រេត (\`<i>\`) |
| \`<u>\` · \`<s>\` · \`<mark>\` · \`<small>\` | គូសបន្ទាត់ក្រោម, ឆូតកណ្តាល, បន្លិចពណ៌លឿង, អក្សរតូច |
| \`<sub>\` · \`<sup>\` | អក្សរចុះក្រោម (\`H2O\`) និងស្វ័យគុណលើ (\`x2\`) |
| \`<del>\` · \`<ins>\` | អត្ថបទលុបចេញ និងអត្ថបទបន្ថែមថ្មី |
| \`<code>\` · \`<kbd>\` · \`<samp>\` · \`<var>\` | កូដ, ប៊ូតុងក្តារចុច (\`Ctrl+S\`), លទ្ធផលកម្មវិធី, អថេរ |

### ក្រុមទី២៖ តំណភ្ជាប់ និងម៉ឺនុយ (Links & Navigation)

| Tag / Link Type | តួនាទី |
|---|---|
| \`<nav>\` | ផ្នែកម៉ឺនុយនាំផ្លូវចម្បង |
| \`<a href="/about">\` | តំណភ្ជាប់ទៅទំព័រផ្សេង |
| \`target="_blank" rel="noopener noreferrer"\` | បើកតំណខាងក្រៅក្នុង Tab ថ្មីដោយសុវត្ថិភាព |
| \`href="mailto:..."\` / \`href="tel:..."\` | បើកកម្មវិធីអ៊ីមែល ឬហៅទូរស័ព្ទ |
| \`href="#section1"\` | រំកិលទៅកាន់ ID ក្នុងទំព័រតែមួយ |`,
    },
    [BLOCK_IDS.p3TextLinksCode]: {
      title: 'ឧទាហរណ៍អត្ថបទ និងតំណភ្ជាប់សុវត្ថិភាព',
    },
    [BLOCK_IDS.p3MediaGuide]: {
      title: 'ក្រុមទី៣ និងទី៤៖ រូបភាព ក្រាហ្វិក សំឡេង និងវីដេអូ',
      content: `### ក្រុមទី៣៖ រូបភាព និងក្រាហ្វិក (Images & Graphics)

| Tag | តួនាទី |
|---|---|
| \`<img>\` | បង្ហាញរូបភាព (ត្រូវមាន \`src\` និង \`alt\`) |
| \`<picture>\` + \`<source>\` | ជ្រើសរូបភាពសមស្របតាមទំហំអេក្រង់ |
| \`<figure>\` + \`<figcaption>\` | ស៊ុមរូបភាព និងចំណងជើងពន្យល់រូបភាព |
| \`<svg>\` | ក្រាហ្វិក Vector ដែលពង្រីកមិនបែកព្រាល |
| \`<canvas>\` | ផ្ទាំងគូរក្រាហ្វិក 2D/3D ដោយ JavaScript |

### ក្រុមទី៤៖ សំឡេង និងវីដេអូ (Audio & Video)

| Tag / Attribute | តួនាទី |
|---|---|
| \`<audio>\` · \`<video>\` | កម្មវិធីចាក់សំឡេង និងវីដេអូ HTML5 |
| \`<source>\` | កំណត់ប្រភេទឯកសារបម្រុង (MP4, WebM, MP3) |
| \`<track>\` | បន្ថែមអក្សររត់ (\`.vtt\`) សម្រាប់វីដេអូ |
| \`controls\` | បង្ហាញប៊ូតុង Play/Pause/Volume |
| \`autoplay\` + \`muted\` | លេងស្វ័យប្រវត្តិដោយបិទសំឡេង |
| \`loop\` · \`poster\` · \`preload\` | លេងសារឡើងវិញ, រូបគម្របវីដេអូ, ការទាញទុកមុន |`,
    },
    [BLOCK_IDS.p3MediaCode]: {
      title: 'ឧទាហរណ៍ <picture>, <figure>, <audio> និង <video>',
    },
    [BLOCK_IDS.p3ListTableGuide]: {
      title: 'ក្រុមទី៥ និងទី៦៖ បញ្ជី (Lists) និងតារាងទិន្នន័យ (Tables)',
      content: `### ក្រុមទី៥៖ បញ្ជី (\`<ul>\`, \`<ol>\`, \`<li>\`, \`<dl>\`, \`<dt>\`, \`<dd>\`)
- \`<ul>\` / \`<li>\` — បញ្ជីចំណុចគ្មានលេខរៀង (Bullets)។
- \`<ol>\` / \`<li>\` — បញ្ជីមានលេខរៀង (1, 2, 3...)។
- \`<dl>\` / \`<dt>\` / \`<dd>\` — បញ្ជីពាក្យ និងនិយមន័យ។

### ក្រុមទី៦៖ តារាងទិន្នន័យ (\`<table>\`)

| Tag | តួនាទី |
|---|---|
| \`<table>\` | ប្រអប់តារាងទាំងមូល |
| \`<caption>\` | ចំណងជើងតារាង |
| \`<thead>\` · \`<tbody>\` · \`<tfoot>\` | ផ្នែកក្បាល តួ និងបាតតារាង |
| \`<tr>\` | ជួរដេក (Table Row) |
| \`<th>\` | ប្រអប់ក្បាលជួរ (\`scope="col"\` ឬ \`scope="row"\`) |
| \`<td>\` | ប្រអប់ទិន្នន័យ |
| \`<colgroup>\` · \`<col>\` | កំណត់ទម្រង់ Column ជាក្រុម |`,
    },
    [BLOCK_IDS.p3ListTableCode]: {
      title: 'ឧទាហរណ៍បញ្ជី និងតារាង Semantic',
    },
    [BLOCK_IDS.p3FormGuide]: {
      title: 'ក្រុមទី៧៖ ទម្រង់ Form និងប្រភេទ <input> ទាំង ២២',
      content: `### Tags សម្រាប់ Form

| Tag | តួនាទី |
|---|---|
| \`<form>\` | ប្រអប់ប្រមូល និងផ្ញើទិន្នន័យ (\`action\`, \`method\`) |
| \`<label>\` | ស្លាកឈ្មោះ Input ភ្ជាប់តាម \`for="id"\` |
| \`<input>\` | ប្រអប់បញ្ចូលទិន្នន័យមួយជួរ |
| \`<textarea>\` | ប្រអប់បញ្ចូលអត្ថបទច្រើនជួរ |
| \`<button>\` | ប៊ូតុងចុច (\`submit\`, \`reset\`, \`button\`) |
| \`<select>\` · \`<option>\` · \`<optgroup>\` | បញ្ជីជ្រើសរើស Dropdown |
| \`<fieldset>\` · \`<legend>\` | ក្រុមប្រអប់ Form និងចំណងជើងក្រុម |
| \`<datalist>\` · \`<output>\` | បញ្ជីណែនាំស្វ័យប្រវត្តិ និងលទ្ធផលគណនា |

### ប្រភេទ \`<input type="...">\` ទាំង ២២

| ប្រភេទ | មុខងារ | ប្រភេទ | មុខងារ |
|---|---|---|---|
| \`text\` | បញ្ចូលអក្សរធម្មតា | \`password\` | បញ្ចូលលេខសម្ងាត់ (លាក់តួអក្សរ) |
| \`email\` | ផ្ទៀងផ្ទាត់ទម្រង់អ៊ីមែល | \`number\` | បញ្ចូលលេខ (\`min\`, \`max\`) |
| \`tel\` | លេខទូរស័ព្ទ | \`url\` | អាសយដ្ឋានគេហទំព័រ |
| \`search\` | ប្រអប់ស្វែងរក | \`date\` | ជ្រើសរើសថ្ងៃខែឆ្នាំ |
| \`time\` | ជ្រើសរើសម៉ោង | \`datetime-local\` | ថ្ងៃខែឆ្នាំ និងម៉ោង |
| \`month\` | ជ្រើសរើសខែ | \`week\` | ជ្រើសរើសសប្តាហ៍ |
| \`color\` | ជ្រើសរើសពណ៌ | \`range\` | របារទាញកម្រិតតម្លៃ |
| \`file\` | ជ្រើសរើសឯកសារ Upload | \`checkbox\` | ប្រអប់ធីកច្រើនជម្រើស |
| \`radio\` | រង្វង់ជ្រើសរើសតែមួយ | \`submit\` | បញ្ជូនទិន្នន័យ Form |
| \`reset\` | សម្អាតទិន្នន័យ Form | \`button\` | ប៊ូតុងសម្រាប់ JavaScript |
| \`image\` | ប៊ូតុង Submit ជារូបភាព | \`hidden\` | ផ្ទុកទិន្នន័យសម្ងាត់មិនបង្ហាញលើ UI |`,
    },
    [BLOCK_IDS.p3FormCode]: {
      title: 'ឧទាហរណ៍ទម្រង់ Form HTML5 ត្រឹមត្រូវតាមស្តង់ដារ',
    },
    [BLOCK_IDS.p3SemanticInteractiveGuide]: {
      title: 'ក្រុមទី៨ ដល់ ១២៖ Semantic HTML, Interactive, Embedded, Template & Slot',
      content: `### ក្រុមទី៨៖ Semantic HTML5 Landmarks
- \`<header>\` — ផ្នែកក្បាលទំព័រ ឬផ្នែក
- \`<nav>\` — ម៉ឺនុយនាំផ្លូវ
- \`<main>\` — ខ្លឹមសារចម្បងតែមួយគត់ក្នុងទំព័រ
- \`<section>\` — ផ្នែកខ្លឹមសារតាមប្រធានបទ
- \`<article>\` — អត្ថបទ ឬកាតព័ត៌មានឯករាជ្យ
- \`<aside>\` — របារចំហៀង ឬព័ត៌មានបន្ថែម
- \`<footer>\` — ផ្នែកបាតទំព័រ និងកម្មសិទ្ធិបញ្ញា
- \`<address>\` — ព័ត៌មានទំនាក់ទំនងម្ចាស់ឯកសារ

### ក្រុមទី៩៖ ធាតុ Interactive ដើម (មិនបាច់សរសេរ JS ច្រើន)
- \`<details>\` + \`<summary>\` — ប្រអប់បើក/បិទខ្លឹមសារ (Accordion)
- \`<dialog>\` — ប្រអប់ផ្ទាំង Popup/Modal ស្តង់ដារ (\`showModal()\`)
- \`<progress value="70" max="100">\` — របារវឌ្ឍនភាពការងារ
- \`<meter value="0.75" min="0" max="1">\` — រង្វាស់កម្រិតភាគរយ ឬពិន្ទុ

### ក្រុមទី១០៖ បង្កប់មាតិកាខាងក្រៅ (Embedded)
- \`<iframe>\` — បង្កប់ទំព័រផ្សេង ផែនទី ឬវីដេអូ (គួរដាក់ \`title\` និង \`sandbox\`)
- \`<embed>\` · \`<object>\` · \`<param>\` — កុងតឺន័រមេឌៀជំនាន់មុន

### ក្រុមទី១១ & ១២៖ កម្មវិធី, Template និង Web Components
- \`<script>\` និង \`<noscript>\` — កូដ JavaScript និងសារពេលបិទ JS
- \`<template>\` — គំរូ HTML ដែលមិនទាន់បង្ហាញលើ DOM រហូតដល់ JS ចម្លងប្រើ
- \`<slot>\` — ចំណុចទទួលខ្លឹមសារក្នុង Web Components`,
    },
    [BLOCK_IDS.p3SemanticInteractiveCode]: {
      title: 'ឧទាហរណ៍ Semantic, <details>, <progress>, <meter> និង <template>',
    },
    [BLOCK_IDS.p45Heading]: {
      title: 'ផ្នែកទី៤ និងទី៥៖ Attributes និង HTML Comments',
    },
    [BLOCK_IDS.p4AttributesGuide]: {
      title: 'ផ្នែកទី៤៖ រចនាសម្ព័ន្ធ Attribute, Global Attributes និង Event Attributes',
      content: `Attributes បន្ថែមលក្ខណៈសម្បត្តិដល់ Tag នៅក្នុង Tag បើក៖
\`<img src="photo.jpg" alt="My Photo" width="300" height="200">\`

### Global Attributes (ប្រើបានលើគ្រប់ HTML Tags)

| Attribute | តួនាទី | Attribute | តួនាទី |
|---|---|---|---|
| \`id\` | ឈ្មោះតែមួយគត់ | \`class\` | ក្រុម CSS Class |
| \`style\` | កូដ CSS ផ្ទាល់លើធាតុ | \`title\` | អក្សរបង្ហាញពេលដាក់ Mouse លើ |
| \`lang\` | កំណត់ភាសាធាតុ | \`dir\` | ទិសដៅអក្សរ (\`ltr\`/\`rtl\`) |
| \`hidden\` | លាក់ធាតុមិនអោយបង្ហាញ | \`tabindex\` | លំដាប់ Tab Focus |
| \`contenteditable\` | អោយអ្នកប្រើកែអក្សរផ្ទាល់ | \`draggable\` | អនុញ្ញាតអោយអូស (Drag) |
| \`spellcheck\` | ពិនិត្យអក្ខរាវិរុទ្ធ | \`translate\` | ណែនាំប្រព័ន្ធបកប្រែ |
| \`accesskey\` | ផ្លូវកាត់ Keyboard | \`data-*\` | ផ្ទុកទិន្នន័យផ្ទាល់ខ្លួន |
| \`role\` / \`aria-*\` | ជំនួយ Accessibility | | |

### Event Attributes (ព្រឹត្តិការណ៍អន្តរកម្ម)

| Attribute | ពេលដំណើរការ | Attribute | ពេលដំណើរការ |
|---|---|---|---|
| \`onclick\` | ពេលចុច Mouse | \`ondblclick\` | ពេលចុចពីរដង |
| \`onchange\` | ពេលតម្លៃ Input ផ្លាស់ប្តូរ | \`oninput\` | រាល់ពេលវាយអក្សរ |
| \`onsubmit\` | ពេលផ្ញើ Form | \`onreset\` | ពេលសម្អាត Form |
| \`onfocus\` | ពេលចូលក្នុង Input | \`onblur\` | ពេលចាកចេញពី Input |
| \`onkeydown\` | ពេលចុច Keyboard ចុះ | \`onkeyup\` | ពេលលែងដៃពី Keyboard |
| \`onmouseover\` | ពេលដាក់ Mouse ពីលើ | \`onmouseout\` | ពេលដក Mouse ចេញ |
| \`onload\` | ពេលទំព័រផ្ទុករួចរាល់ | \`onerror\` | ពេលមានកំហុសផ្ទុកទិន្នន័យ |`,
    },
    [BLOCK_IDS.p4EventInfo]: {
      title: 'គន្លឹះអនុវត្តល្អបំផុត៖ ប្រើ addEventListener()',
      content: `ក្នុងគម្រោងពិត គួរប្រើ \`document.getElementById('btn').addEventListener('click', fn)\` ក្នុងឯកសារ JavaScript ជំនួសអោយការសរសេរ \`onclick="..."\` ក្នុង HTML ដើម្បីងាយស្រួលថែទាំ និងមានសុវត្ថិភាពខ្ពស់។`,
    },
    [BLOCK_IDS.p5CommentsWarn]: {
      title: 'ផ្នែកទី៥៖ សុវត្ថិភាពនៃ HTML Comments (<!-- ... -->)',
      content: `HTML Comments (\`<!-- សរសេរការពន្យល់នៅទីនេះ -->\`) មិនបង្ហាញលើអេក្រង់ទេ **ប៉ុន្តែអ្នកប្រើប្រាស់គ្រប់គ្នាអាចមើលឃើញតាម View Page Source ឬ DevTools**។ កុំដាក់ Password, API Keys ឬទិន្នន័យសម្ងាត់ក្នុង HTML Comment ជាដាច់ខាត!`,
    },
    [BLOCK_IDS.p67Heading]: {
      title: 'ផ្នែកទី៦ និងទី៧៖ បច្ចេកវិទ្យាមិនមែន HTML និង Tags ចាស់ៗដែលឈប់ប្រើ',
    },
    [BLOCK_IDS.p6NonHtmlGuide]: {
      title: 'ផ្នែកទី៦៖ អ្វីខ្លះដែល **មិនមែន** ជា HTML Tags?',
      content: `កុំច្រឡំបច្ចេកវិទ្យាផ្សេងៗថាជា HTML Tag ឡើយ៖

| បច្ចេកវិទ្យា | ប្រភេទពិតប្រាកដ | តួនាទី |
|---|---|---|
| HTML | Markup Language | បង្កើតរចនាសម្ព័ន្ធទំព័រ |
| CSS | Styling Language | រចនាពណ៌ និងប្លង់ស្អាត |
| JavaScript | Programming Language | បន្ថែមតក្កវិជ្ជា និងអន្តរកម្ម |
| JSON | ទម្រង់ទិន្នន័យ (Data Format) | ផ្ទេរទិន្នន័យ API |
| XML | Extensible Markup | ផ្ទុកទិន្នន័យតាមរចនាសម្ព័ន្ធ |
| SQL | ភាសា Query ទិន្នន័យ | គ្រប់គ្រង Database |
| PHP | ភាសា Server-side | ដំណើរការ Backend |
| TypeScript | ភាសា JS មាន Type | ត្រួតពិនិត្យ Type មុនពេល Run |
| React | JavaScript Library | បង្កើត UI Component |
| Node.js | JavaScript Runtime | រត់ JS នៅលើ Server |
| Bootstrap / Tailwind | CSS Frameworks | ជំនួយរចនា UI រហ័ស |
| jQuery | JS Library ជំនាន់មុន | គ្រប់គ្រង DOM ងាយស្រួល |

កំណត់សម្គាល់៖ \`<style>\` ជា HTML Tag តែកូដខាងក្នុងជា CSS; \`<script>\` ជា HTML Tag តែកូដខាងក្នុងជា JavaScript។`,
    },
    [BLOCK_IDS.p7ObsoleteGuide]: {
      title: 'ផ្នែកទី៧៖ HTML Tags ចាស់ៗដែលលែងប្រើ (Deprecated)',
      content: `Tags ជំនាន់ HTML4 ខាងក្រោមត្រូវបានដកចេញពីស្តង់ដារទំនើបហើយ៖

| Tag ចាស់ | មុខងារពីមុន | ជំនួសដោយ HTML5 / CSS ទំនើប |
|---|---|---|
| \`<font>\` | ប្តូរពណ៌ និងទំហំអក្សរ | CSS \`color\`, \`font-family\`, \`font-size\` |
| \`<center>\` | ដាក់ធាតុនៅកណ្តាល | CSS \`text-align: center;\` ឬ \`margin: 0 auto;\` |
| \`<marquee>\` | អក្សររត់លើអេក្រង់ | CSS \`@keyframes\` Animation |
| \`<big>\` | អក្សរធំ | CSS \`font-size: 1.25rem;\` |
| \`<strike>\` | អក្សរឆូតកណ្តាល | \`<del>\`, \`<s>\` ឬ CSS \`text-decoration\` |
| \`<frame>\` / \`<frameset>\` / \`<noframes>\` | ចែកផ្ទាំង Frame | CSS Grid/Flexbox ឬ \`<iframe>\` |
| \`<acronym>\` | ពាក្យកាត់ | \`<abbr title="...">\` |
| \`<applet>\` | កម្មវិធី Java ក្នុង Browser | HTML5 Canvas, WebAssembly |
| \`<dir>\` | បញ្ជី Directory | \`<ul>\` + CSS |`,
    },
    [BLOCK_IDS.p89Heading]: {
      title: 'ផ្នែកទី៨ និងទី៩៖ លំហាត់គម្រោងពេញលេញ និងតារាងសង្ខេប ៤០ Tags',
    },
    [BLOCK_IDS.p8Exercise]: {
      title: 'ផ្នែកទី៨៖ លំហាត់អនុវត្តបញ្ចូលគ្នា (HTML + CSS + JavaScript)',
      content: `សាកល្បងអនុវត្តតាម ៥ ជំហានខាងក្រោម៖
1. ពិនិត្យមើល Tags ក្នុង \`<head>\` (\`charset\`, \`viewport\`, \`title\`, \`<style>\`)។
2. សាកប្តូរ \`background-color\` របស់ \`header\` នៅក្នុង \`<style>\` (ឧទាហរណ៍ \`#0f766e\`)។
3. កែអក្សរ \`<h1>\` និងបន្ថែម \`<footer>\` ក្នុង \`<body>\`។
4. ចុច **Open in Playground** ដើម្បីមើលលទ្ធផល HTML + CSS + JavaScript ផ្ទាល់។
5. វាយឈ្មោះក្នុង Form ហើយចុច Send ដើម្បីមើល \`addEventListener\` បង្ហាញលទ្ធផលលើ \`#form-status\`។`,
    },
    [BLOCK_IDS.p9SummaryTable]: {
      title: 'ផ្នែកទី៩៖ តារាងសង្ខេប HTML Tags សំខាន់ៗទាំង ៤០',
      content: `| # | Tag | តួនាទីសង្ខេប | # | Tag | តួនាទីសង្ខេប |
|---|---|---|---|---|---|
| 1 | \`<html>\` | Tag មេទាំងមូល | 21 | \`<img>\` | បង្ហាញរូបភាព |
| 2 | \`<head>\` | ផ្នែកកំណត់រចនាសម្ព័ន្ធ | 22 | \`<video>\` | ចាក់វីដេអូ |
| 3 | \`<title>\` | ចំណងជើង Website | 23 | \`<audio>\` | ចាក់សំឡេង |
| 4 | \`<meta>\` | ព័ត៌មានបន្ថែម / SEO | 24 | \`<ul>\` | បញ្ជីចំណុច |
| 5 | \`<link>\` | ភ្ជាប់ CSS / Icon | 25 | \`<ol>\` | បញ្ជីលេខរៀង |
| 6 | \`<style>\` | សរសេរ CSS ផ្ទាល់ | 26 | \`<li>\` | ធាតុក្នុងបញ្ជី |
| 7 | \`<script>\` | ភ្ជាប់ / សរសេរ JS | 27 | \`<table>\` | តារាងទិន្នន័យ |
| 8 | \`<base>\` | URL គោល | 28 | \`<tr>\` | ជួរដេកតារាង |
| 9 | \`<body>\` | មាតិកាបង្ហាញលើអេក្រង់ | 29 | \`<th>\` | ក្បាលជួរតារាង |
| 10 | \`<header>\` | ក្បាលទំព័រ | 30 | \`<td>\` | ទិន្នន័យក្នុងតារាង |
| 11 | \`<nav>\` | ម៉ឺនុយនាំផ្លូវ | 31 | \`<form>\` | ទម្រង់បញ្ចូលទិន្នន័យ |
| 12 | \`<main>\` | មាតិកាចម្បង | 32 | \`<input>\` | ប្រអប់បញ្ចូលទិន្នន័យ |
| 13 | \`<section>\` | ផ្នែកខ្លឹមសារ | 33 | \`<label>\` | ស្លាកឈ្មោះ Input |
| 14 | \`<article>\` | អត្ថបទឯករាជ្យ | 34 | \`<textarea>\` | ប្រអប់អត្ថបទធំ |
| 15 | \`<aside>\` | ផ្នែកចំហៀង | 35 | \`<button>\` | ប៊ូតុងចុច |
| 16 | \`<footer>\` | បាតទំព័រ | 36 | \`<select>\` | បញ្ជីជ្រើសរើស |
| 17 | \`<h1>\`–\`<h6>\` | ចំណងជើង | 37 | \`<iframe>\` | បង្កប់គេហទំព័រផ្សេង |
| 18 | \`<p>\` | កថាខណ្ឌអត្ថបទ | 38 | \`<canvas>\` | ផ្ទាំងគូរក្រាហ្វិក |
| 19 | \`<a>\` | តំណភ្ជាប់ Link | 39 | \`<svg>\` | ក្រាហ្វិក Vector |
| 20 | \`<div>\` | ប្រអប់រៀបចំប្លង់ | 40 | \`<template>\` | គំរូ DOM សម្រាប់ JS |`,
    },
    [BLOCK_IDS.quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង',
      questions: [
        {
          question: 'តើ <meta> Tag ណាមួយជួយអោយអក្សរខ្មែរ Unicode និង Emoji បង្ហាញបានត្រឹមត្រូវមិនខូចអក្សរ?',
          options: [
            '<meta name="viewport" content="width=device-width">',
            '<meta charset="UTF-8">',
            '<meta name="robots" content="index">',
            '<meta http-equiv="refresh" content="5">',
          ],
          explanation: 'UTF-8 គាំទ្រតួអក្សរស្ទើរគ្រប់ភាសាទូទាំងពិភពលោក រួមទាំងអក្សរខ្មែរផងដែរ។',
        },
        {
          question: 'តើ Attribute ណាមួយទាញយកឯកសារ <script> ស្របគ្នា ហើយដំណើរការតាមលំដាប់បន្ទាប់ពីអាន HTML ចប់?',
          options: ['async', 'defer', 'hidden', 'rel="stylesheet"'],
          explanation: 'defer មិនបង្អាក់ការអាន HTML ទេ ហើយធានាការដំណើរការតាមលំដាប់ត្រឹមត្រូវ។',
        },
        {
          question: 'ហេតុអ្វីបានជាមិនត្រូវដាក់ Password ឬ API Keys ក្នុង HTML Comments (<!-- ... -->)?',
          options: [
            'Comments ធ្វើអោយខូច CSS',
            'អ្នកណាក៏អាចអាន HTML Comments តាម View Page Source ឬ DevTools បាន',
            'Browser បិទការដំណើរការ <script>',
            'HTML5 ឈប់ស្គាល់ Comment ហើយ',
          ],
          explanation: 'កូដ HTML ទាំងអស់ត្រូវបានផ្ញើទៅ Browser ដូច្នេះអ្នកប្រើអាចបើកមើល Comments បានជាសាធារណៈ។',
        },
      ],
    },
  },
};
