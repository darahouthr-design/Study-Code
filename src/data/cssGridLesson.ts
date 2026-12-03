import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  ch1Intro: 'lesson-css3-1-b01',
  ch1CompareCode: 'lesson-css3-1-b02',
  ch2Heading: 'lesson-css3-1-b03',
  ch2ArchGuide: 'lesson-css3-1-b04',
  ch2ArchCode: 'lesson-css3-1-b05',
  ch3Heading: 'lesson-css3-1-b06',
  ch3CoreProps: 'lesson-css3-1-b07',
  ch3CoreCode: 'lesson-css3-1-b08',
  ch3SpanAreaProps: 'lesson-css3-1-b09',
  ch3SpanAreaCode: 'lesson-css3-1-b10',
  ch4Heading: 'lesson-css3-1-b11',
  ch4UnitsGuide: 'lesson-css3-1-b12',
  ch4UnitsCode: 'lesson-css3-1-b13',
  ch5Heading: 'lesson-css3-1-b14',
  ch5FluidGuide: 'lesson-css3-1-b15',
  ch5FluidCode: 'lesson-css3-1-b16',
  ch6Heading: 'lesson-css3-1-b17',
  ch6AdvancedGuide: 'lesson-css3-1-b18',
  ch6AdvancedCode: 'lesson-css3-1-b19',
  ch7Heading: 'lesson-css3-1-b20',
  ch7AlignGuide: 'lesson-css3-1-b21',
  ch7AlignCode: 'lesson-css3-1-b22',
  ch8Heading: 'lesson-css3-1-b23',
  ch8ImplicitGuide: 'lesson-css3-1-b24',
  ch8ImplicitCode: 'lesson-css3-1-b25',
  ch910Heading: 'lesson-css3-1-b26',
  ch9LayoutHtml: 'lesson-css3-1-b27',
  ch9LayoutCss: 'lesson-css3-1-b28',
  ch10CardHtml: 'lesson-css3-1-b29',
  ch10CardCss: 'lesson-css3-1-b30',
  ch11Heading: 'lesson-css3-1-b31',
  ch11SubgridGuide: 'lesson-css3-1-b32',
  ch11SubgridCode: 'lesson-css3-1-b33',
  ch12Heading: 'lesson-css3-1-b34',
  ch12MistakesWarn: 'lesson-css3-1-b35',
  ch12FixesCode: 'lesson-css3-1-b36',
  ch13Heading: 'lesson-css3-1-b37',
  ch13ChallengesGuide: 'lesson-css3-1-b38',
  ch13Exercise: 'lesson-css3-1-b39',
  ch14Heading: 'lesson-css3-1-b40',
  ch14Quiz: 'lesson-css3-1-b41',
  ch1516Heading: 'lesson-css3-1-b42',
  ch15SummaryTable: 'lesson-css3-1-b43',
  ch16References: 'lesson-css3-1-b44',
} as const;

export const CSS_GRID_LESSON: Lesson = {
  id: 'lesson-css3-1',
  courseId: 'course-css3-layouts',
  orderIndex: 1,
  title: 'CSS Grid Architecture & Fluid Tracks',
  description:
    'Master 2D CSS Grid layout architecture, core properties, sizing units, fluid tracks (fr, minmax, repeat, auto-fill/auto-fit), clamp(), alignment, implicit tracks, subgrid, and production responsive systems.',
  durationMinutes: 55,
  published: true,
  objectives: [
    'Explain CSS Grid 2D architecture (Container, Items, Lines, Tracks, Cell, Area) and contrast Grid vs Flexbox',
    'Apply core properties including grid-template-columns, grid-template-rows, gap, grid-column, grid-row, and grid-template-areas',
    'Combine sizing units (px, %, fr, auto, min-content, max-content, fit-content()) effectively',
    'Build Fluid Tracks using repeat(), minmax(), auto-fill, auto-fit, and clamp() without brittle media queries',
    'Control item/track alignment, implicit grid auto-flow, and nested subgrid alignment',
    'Prevent common overflow/sizing pitfalls with box-sizing: border-box and minmax(0, 1fr)',
  ],
  expectedOutput:
    'A responsive multi-column CSS Grid layout system with fluid tracks, semantic named areas, aligned card rows, and zero horizontal overflow.',
  commonMistakes: [
    'Using 50% + 50% with gap, causing horizontal overflow (use 1fr + 1fr instead)',
    'Omitting box-sizing: border-box, so padding and borders expand elements beyond their track',
    'Allowing long unbreakable text or images to stretch 1fr columns (fix with minmax(0, 1fr) or min-width: 0)',
    'Confusing auto-fill (keeps empty phantom tracks) with auto-fit (expands active items to fill space)',
    'Neglecting to test Grid layouts across mobile, tablet, and desktop viewports',
  ],
  summary:
    'CSS Grid Architecture and Fluid Tracks form the foundation of modern 2D web layout. Combining fr, repeat(), minmax(), auto-fit/auto-fill, clamp(), alignment rules, and subgrid lets you build clean, maintainable, and fully responsive interfaces.',
  blocks: [
    {
      id: BLOCK_IDS.ch1Intro,
      type: 'explanation',
      title: 'Chapter 1: Introduction to CSS Grid',
      content: `### 1.1 What is CSS Grid?
**CSS Grid Layout** is a two-dimensional (2D) CSS layout system that lets web developers arrange elements into **Columns** and **Rows** cleanly and predictably.

CSS Grid was created to solve complex page layout challenges without relying on fragile CSS \`float\` hacks or excessive \`position\` overrides. Common real-world uses include:
- Full website page layouts (Header, Sidebar, Main Content, Footer)
- Analytics Dashboards
- Admin Control Panels
- Responsive Photo & Product Galleries
- Card-based Content Systems
- Complex Web Application Interfaces

### 1.2 Key Advantages of CSS Grid
- Controls both **Rows** and **Columns** simultaneously (true 2D layout).
- Produces cleaner, shorter CSS with fewer wrapper elements.
- Adapts cleanly to **Responsive Design** across mobile, tablet, and desktop.
- Pairs seamlessly with **Flexbox**, **Media Queries**, and **` + '`clamp()`' + `**.

### 1.3 CSS Grid vs Flexbox

| Feature | CSS Grid | Flexbox |
|---|---|---|
| Layout Dimension | **2D** (Rows + Columns) | **1D** (Row **or** Column) |
| Primary Use Case | Overall page structure & complex grids | Navigation bars, button groups, small components |
| Control Model | Container controls grid tracks first | Content size drives item flow |
| Precision Alignment | High precision across both axes | Ideal for single-axis distribution |`,
    },
    {
      id: BLOCK_IDS.ch1CompareCode,
      type: 'code',
      title: '1.3 Flexbox (1D) vs CSS Grid (2D) Syntax',
      language: 'css',
      content: `/* Flexbox: 1D Navigation Row */
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* CSS Grid: 2D Multi-Column Layout */
.layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 20px;
}`,
    },
    {
      id: BLOCK_IDS.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: CSS Grid Architecture',
    },
    {
      id: BLOCK_IDS.ch2ArchGuide,
      type: 'explanation',
      title: 'Six Core Structural Parts of a CSS Grid',
      content: `Understanding **CSS Grid Architecture** starts with knowing how the browser models the grid tree:

1. **Grid Container**: The parent element with \`display: grid;\` or \`display: inline-grid;\`.
2. **Grid Items**: Direct children inside the Grid Container (nested grandchildren are not Grid Items unless \`subgrid\` is used).
3. **Grid Lines**: Vertical and horizontal dividing lines numbered starting at \`1\` (used by \`grid-column\` and \`grid-row\`).
4. **Grid Tracks**: The spaces between two adjacent Grid Lines—either a **Column Track** or a **Row Track**.
5. **Grid Cell**: The smallest single unit formed by the intersection of one Row Track and one Column Track.
6. **Grid Area**: A rectangular region spanning one or more Grid Cells (such as a Header, Sidebar, or Content panel).

**Visual Architecture Map (3 Columns x 2 Rows):**
- **Column Lines**: Line 1 | Column 1 | Line 2 | Column 2 | Line 3 | Column 3 | Line 4
- **Row Lines**: Line 1 / Row 1 / Line 2 / Row 2 / Line 3`,
    },
    {
      id: BLOCK_IDS.ch2ArchCode,
      type: 'code',
      title: 'Grid Container & Direct Grid Items',
      language: 'css',
      content: `.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: 120px 120px;
  gap: 16px;
}

.item {
  background: #1e293b;
  color: #f8fafc;
  padding: 16px;
  border-radius: 8px;
}`,
    },
    {
      id: BLOCK_IDS.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: Essential CSS Grid Properties',
    },
    {
      id: BLOCK_IDS.ch3CoreProps,
      type: 'explanation',
      title: '3.1 display · 3.2 grid-template-columns · 3.3 grid-template-rows · 3.4 gap',
      content: `- **\`display\`**: Turns an element into a Grid Container using \`grid\` (block-level) or \`inline-grid\` (inline-level).
- **\`grid-template-columns\`**: Defines the number and widths of columns (e.g. \`200px 200px 200px\`, \`25% 50% 25%\`, or \`1fr 2fr 1fr\`).
- **\`grid-template-rows\`**: Defines explicit row heights (e.g. \`100px 200px\` or \`80px auto 60px\`).
- **\`gap\`**: Sets gutters between tracks without outer margins:
  - \`gap: 20px;\` applies \`20px\` to both rows and columns.
  - \`gap: 10px 20px;\` applies \`10px\` \`row-gap\` and \`20px\` \`column-gap\`.
  - Or use explicit \`row-gap\` and \`column-gap\`.`,
    },
    {
      id: BLOCK_IDS.ch3CoreCode,
      type: 'code',
      title: 'Defining Columns, Rows, and Gaps',
      language: 'css',
      content: `.container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  grid-template-rows: 80px auto 60px;
  row-gap: 16px;
  column-gap: 24px;
}`,
    },
    {
      id: BLOCK_IDS.ch3SpanAreaProps,
      type: 'explanation',
      title: '3.5 grid-column / grid-row · 3.6 grid-template-areas',
      content: `- **\`grid-column\` & \`grid-row\`**: Position or span items between Grid Lines.
  - \`grid-column: 1 / 3;\` spans from Column Line 1 to Column Line 3 (2 columns wide).
  - \`grid-column: span 2;\` spans 2 columns from its current start line.
  - \`grid-row: 1 / 3;\` spans across 2 rows vertically.
- **\`grid-template-areas\`**: Assigns readable semantic names directly in CSS, matched to items via \`grid-area\`. This makes complex page structures immediately self-documenting.`,
    },
    {
      id: BLOCK_IDS.ch3SpanAreaCode,
      type: 'code',
      title: 'Line Spanning & Semantic Template Areas',
      language: 'css',
      content: `/* Method A: Spanning by Grid Lines */
.hero-banner {
  grid-column: 1 / 3;
  grid-row: 1 / 3;
}

/* Method B: Named Grid Template Areas */
.page-grid {
  display: grid;
  grid-template-columns: 220px 1fr;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  gap: 16px;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }`,
    },
    {
      id: BLOCK_IDS.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: CSS Grid Sizing Units',
    },
    {
      id: BLOCK_IDS.ch4UnitsGuide,
      type: 'explanation',
      title: 'Seven Essential Sizing Units & Functions',
      content: `| Unit / Function | Behavior | Best Use Case |
|---|---|---|
| **\`px\`** | Fixed pixel size; does not scale with viewport | Fixed sidebars or icon tracks |
| **\`%\`** | Percentage of Grid Container; can overflow when combined with \`gap\` | Legacy proportional splits |
| **\`fr\`** | Fraction of **remaining free space** after fixed tracks and \`gap\` | Flexible responsive columns |
| **\`auto\`** | Adapts automatically to item content | Headers, footers, labels |
| **\`min-content\`** | Shrinks to the smallest width/height without clipping (longest word) | Compact badge or button columns |
| **\`max-content\`** | Expands to fit all content on one line without wrapping | Single-line titles or nav items |
| **\`fit-content(max)\`** | Fits content up to a maximum cap (e.g. \`fit-content(300px)\`) | Constrained cards or side labels |`,
    },
    {
      id: BLOCK_IDS.ch4UnitsCode,
      type: 'code',
      title: 'Combining px, fr, auto, and fit-content()',
      language: 'css',
      content: `.docs-shell {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr) fit-content(280px);
  grid-template-rows: auto 1fr auto;
  gap: 20px;
}

.compact-table {
  display: grid;
  grid-template-columns: min-content max-content 1fr;
}`,
    },
    {
      id: BLOCK_IDS.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: Fluid Tracks',
    },
    {
      id: BLOCK_IDS.ch5FluidGuide,
      type: 'explanation',
      title: '5.1–5.5 fr, minmax(), repeat(), auto-fill & auto-fit',
      content: `### 5.1 What are Fluid Tracks?
**Fluid Tracks** are columns or rows that resize smoothly according to screen size and available space—eliminating brittle pixel guesswork.

### 5.2 Key Building Blocks
- **\`fr\` (Fraction Unit)**: Shares remaining available space safely *after* subtracting \`gap\` and fixed tracks. For example, \`200px 1fr 2fr\` in a \`1100px\` container allocates \`200px\` to column 1, \`300px\` to column 2, and \`600px\` to column 3.
- **\`minmax(min, max)\`**: Sets minimum and maximum track bounds, e.g. \`minmax(200px, 1fr)\` prevents shrinking narrower than \`200px\` while expanding smoothly.
- **\`repeat(count, size)\`**: Removes repetitive declarations—\`repeat(4, 1fr)\` equals \`1fr 1fr 1fr 1fr\`.

### 5.5 \`auto-fill\` vs \`auto-fit\`

| Property | Behavior When Extra Space Remains |
|---|---|
| **\`auto-fill\`** | Reserves empty ghost columns for tracks that could fit, keeping items compact |
| **\`auto-fit\`** | Collapses empty tracks to \`0\` and expands existing items to fill the full row |`,
    },
    {
      id: BLOCK_IDS.ch5FluidCode,
      type: 'code',
      title: 'Fluid Tracks: repeat(), minmax(), auto-fill, and auto-fit',
      language: 'css',
      content: `/* Fixed-count responsive tracks */
.grid-ratios {
  display: grid;
  grid-template-columns: 200px 1fr 2fr;
  gap: 16px;
}

/* auto-fill: keeps empty column slots */
.grid-autofill {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

/* auto-fit: collapses empty slots so cards fill the row */
.grid-autofit {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}`,
    },
    {
      id: BLOCK_IDS.ch6Heading,
      type: 'heading',
      title: 'Chapter 6: Advanced Fluid Grid Techniques',
    },
    {
      id: BLOCK_IDS.ch6AdvancedGuide,
      type: 'explanation',
      title: '6.1 clamp() · 6.2 Media-Query-Free Grids · 6.3 Grid + Media Queries',
      content: `- **\`clamp(min, preferred, max)\`**: Scales widths, gaps, or font sizes smoothly between a minimum and maximum bound:
  \`grid-template-columns: clamp(180px, 25%, 300px) 1fr;\` (Sidebar never drops below \`180px\`, targets \`25%\`, and caps at \`300px\`).
- **Responsive Grid without Media Queries**: \`repeat(auto-fit, minmax(250px, 1fr))\` automatically shifts between 4, 3, 2, and 1 columns as viewport width changes.
- **Grid + Media Queries**: Use \`@media\` breakpoints when semantic layout regions must rearrange (for example, collapsing a 3-column desktop dashboard into a single stacked column on screens \`<= 768px\`).`,
    },
    {
      id: BLOCK_IDS.ch6AdvancedCode,
      type: 'code',
      title: 'Fluid Sidebar with clamp() & Responsive Breakpoints',
      language: 'css',
      content: `.app-shell {
  display: grid;
  grid-template-columns: clamp(180px, 25%, 300px) minmax(0, 1fr);
  gap: clamp(12px, 2vw, 28px);
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 768px) {
  .app-shell,
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}`,
    },
    {
      id: BLOCK_IDS.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: Grid Alignment & Positioning',
    },
    {
      id: BLOCK_IDS.ch7AlignGuide,
      type: 'explanation',
      title: 'Item Alignment vs Track Alignment',
      content: `### 7.1 Aligning Items Inside Cells
- **\`justify-items\`**: Horizontal alignment inside each cell (\`start\`, \`center\`, \`end\`, \`stretch\`).
- **\`align-items\`**: Vertical alignment inside each cell (\`start\`, \`center\`, \`end\`, \`stretch\`).
- **\`place-items\`**: Shorthand for \`align-items\` + \`justify-items\` (\`place-items: center;\` centers both axes).

### 7.2 Aligning Tracks Inside the Container
When the Grid Tracks take less space than the Grid Container:
- **\`justify-content\`**: Distributes columns horizontally (\`start\`, \`center\`, \`end\`, \`space-between\`, \`space-around\`, \`space-evenly\`).
- **\`align-content\`**: Distributes rows vertically.
- **\`place-content\`**: Shorthand combining \`align-content\` and \`justify-content\`.`,
    },
    {
      id: BLOCK_IDS.ch7AlignCode,
      type: 'code',
      title: 'Centering Items and Distributing Tracks',
      language: 'css',
      content: `.centered-cards {
  display: grid;
  grid-template-columns: repeat(3, 200px);
  height: 420px;
  gap: 16px;
  place-items: center;          /* Aligns items inside cells */
  place-content: space-between; /* Distributes tracks inside container */
}`,
    },
    {
      id: BLOCK_IDS.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: Explicit Grid vs Implicit Grid',
    },
    {
      id: BLOCK_IDS.ch8ImplicitGuide,
      type: 'explanation',
      title: '8.1–8.4 Explicit Tracks, Auto Tracks & grid-auto-flow',
      content: `- **Explicit Grid**: Tracks explicitly declared via \`grid-template-columns\` and \`grid-template-rows\`.
- **Implicit Grid**: Tracks generated automatically when extra items overflow the defined Explicit Grid.
- **Sizing Implicit Tracks**:
  - \`grid-auto-rows: 150px;\` or \`minmax(120px, auto);\` sets height for auto-created rows.
  - \`grid-auto-columns: 200px;\` sets width for auto-created columns.
- **\`grid-auto-flow\`**:
  - \`row\` (default): Places items row by row.
  - \`column\`: Places items column by column.
  - \`dense\`: Backfills earlier empty gaps when varying item spans leave holes.`,
    },
    {
      id: BLOCK_IDS.ch8ImplicitCode,
      type: 'code',
      title: 'Implicit Rows and Dense Auto-Flow Packing',
      language: 'css',
      content: `.masonry-gallery {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  grid-auto-rows: 150px;
  grid-auto-flow: dense;
  gap: 14px;
}

.masonry-gallery .wide {
  grid-column: span 2;
}`,
    },
    {
      id: BLOCK_IDS.ch910Heading,
      type: 'heading',
      title: 'Chapters 9 & 10: Responsive Website Layout & Card System',
    },
    {
      id: BLOCK_IDS.ch9LayoutHtml,
      type: 'code',
      title: 'Chapter 9: Full Responsive Website Layout (HTML)',
      language: 'html',
      content: `<div class="page">
  <header class="header">Header</header>
  <nav class="nav">Navigation</nav>
  <aside class="sidebar">Sidebar</aside>
  <main class="main">Main Content</main>
  <footer class="footer">Footer</footer>
</div>`,
    },
    {
      id: BLOCK_IDS.ch9LayoutCss,
      type: 'code',
      title: 'Chapter 9: Responsive Website Layout (CSS + Mobile Media Query)',
      language: 'css',
      content: `.page {
  display: grid;
  grid-template-columns: 250px 1fr;
  grid-template-rows: 70px 50px 1fr 60px;
  grid-template-areas:
    "header header"
    "nav nav"
    "sidebar main"
    "footer footer";
  min-height: 100vh;
  gap: 10px;
}

.header  { grid-area: header;  background: #2563eb; color: #fff; }
.nav     { grid-area: nav;     background: #1e40af; color: #fff; }
.sidebar { grid-area: sidebar; background: #e2e8f0; color: #0f172a; }
.main    { grid-area: main;    background: #f8fafc; color: #0f172a; }
.footer  { grid-area: footer;  background: #0f172a; color: #fff; }

@media (max-width: 768px) {
  .page {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    grid-template-areas:
      "header"
      "nav"
      "main"
      "sidebar"
      "footer";
  }
}`,
    },
    {
      id: BLOCK_IDS.ch10CardHtml,
      type: 'code',
      title: 'Chapter 10: Responsive Card System (HTML)',
      language: 'html',
      content: `<section class="cards">
  <article class="card">Card 1</article>
  <article class="card">Card 2</article>
  <article class="card">Card 3</article>
  <article class="card">Card 4</article>
  <article class="card">Card 5</article>
  <article class="card">Card 6</article>
</section>`,
    },
    {
      id: BLOCK_IDS.ch10CardCss,
      type: 'code',
      title: 'Chapter 10: Responsive Card System (CSS)',
      language: 'css',
      content: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  padding: 20px;
}

.card {
  background: white;
  color: #0f172a;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}`,
    },
    {
      id: BLOCK_IDS.ch11Heading,
      type: 'heading',
      title: 'Chapter 11: CSS Grid Subgrid',
    },
    {
      id: BLOCK_IDS.ch11SubgridGuide,
      type: 'explanation',
      title: 'Synchronizing Nested Card Tracks with subgrid',
      content: `**\`subgrid\`** lets a nested Grid Container inherit the exact row or column track definitions of its parent Grid instead of creating isolated internal tracks.

Why use \`subgrid\`?
- Aligns card titles, descriptions, and footer CTA buttons across neighboring cards even when text lengths differ.
- Eliminates hardcoded heights on nested elements.`,
    },
    {
      id: BLOCK_IDS.ch11SubgridCode,
      type: 'code',
      title: 'Aligning Nested Rows Across Cards with subgrid',
      language: 'css',
      content: `.parent {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.child-card {
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span 3;
}`,
    },
    {
      id: BLOCK_IDS.ch12Heading,
      type: 'heading',
      title: 'Chapter 12: Common Beginner Mistakes & Fixes',
    },
    {
      id: BLOCK_IDS.ch12MistakesWarn,
      type: 'warning',
      title: 'Five Pitfalls to Avoid in Production Grids',
      content: `1. **Using \`50% 50%\` together with \`gap\`**: Total width exceeds \`100%\` (\`50% + 50% + 20px\`), causing horizontal scrollbars. **Fix:** Use \`1fr 1fr\`.
2. **Omitting \`box-sizing: border-box\`**: Padding and borders add extra width/height outside declared dimensions. **Fix:** Set \`*, *::before, *::after { box-sizing: border-box; }\`.
3. **Long Unbreakable Content Overflow**: A long URL, code block, or large image expands a \`1fr\` track beyond the viewport because \`1fr\` defaults to \`minmax(auto, 1fr)\`. **Fix:** Use \`minmax(0, 1fr)\` or set \`min-width: 0;\` on the Grid Item.
4. **Confusing \`auto-fill\` and \`auto-fit\`**: Choose \`auto-fit\` when cards should expand to fill the row, and \`auto-fill\` when preserving fixed column cadence.
5. **Skipping Mobile/Tablet Testing**: Always verify track collapse and touch spacing on narrow viewports.`,
    },
    {
      id: BLOCK_IDS.ch12FixesCode,
      type: 'code',
      title: 'Defensive CSS Grid Reset & Safe Overflow Rules',
      language: 'css',
      content: `*, *::before, *::after {
  box-sizing: border-box;
}

/* Prevent horizontal overflow with gap */
.safe-two-col {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 20px;
}

.safe-item {
  min-width: 0;
  overflow-wrap: anywhere;
}`,
    },
    {
      id: BLOCK_IDS.ch13Heading,
      type: 'heading',
      title: 'Chapter 13: Practical Exercises',
    },
    {
      id: BLOCK_IDS.ch13ChallengesGuide,
      type: 'explanation',
      title: 'Four Progressive Hands-On Grid Exercises',
      content: `- **Exercise 1 (Basic Grid)**: Create a Grid Container with **3 equal columns** and \`gap: 15px\`.
- **Exercise 2 (Fluid Grid)**: Build a Card Grid using \`repeat(auto-fit, minmax(200px, 1fr))\`.
- **Exercise 3 (Website Layout)**: Build a semantic page with **Header, Sidebar, Main Content, Footer** that stacks into **1 column** on mobile.
- **Exercise 4 (Advanced Responsive Dashboard)**: Design a Dashboard with Sidebar, Top Navigation, 4 Statistic Cards, Chart Section, and Recent Activity Table supporting Desktop, Tablet, and Mobile.`,
    },
    {
      id: BLOCK_IDS.ch13Exercise,
      type: 'exercise',
      title: 'Practice Sandbox: Responsive Fluid Grid & Dashboard Layout',
      language: 'css',
      starterCode: `/* Exercise 1 & 2: Fluid Card Grid */
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

/* Exercise 3 & 4: Responsive Dashboard Shell */
.dashboard {
  display: grid;
  grid-template-columns: clamp(180px, 22%, 260px) minmax(0, 1fr);
  grid-template-areas:
    "sidebar topnav"
    "sidebar stats"
    "sidebar main";
  gap: 20px;
}

@media (max-width: 768px) {
  .dashboard {
    grid-template-columns: 1fr;
    grid-template-areas:
      "topnav"
      "stats"
      "main"
      "sidebar";
  }
}`,
      expectedOutput: 'Fluid card grid and responsive dashboard tracks verified.',
      content: `Edit or extend the CSS Grid starter below for Exercises 1–4. Ensure \`minmax(0, 1fr)\` prevents overflow and test opening the layout in the Live Playground.`,
    },
    {
      id: BLOCK_IDS.ch14Heading,
      type: 'heading',
      title: 'Chapter 14: Knowledge Check Quiz',
    },
    {
      id: BLOCK_IDS.ch14Quiz,
      type: 'quiz',
      title: 'CSS Grid Architecture & Fluid Tracks (6 Questions)',
      questions: [
        {
          question: '1. What does display: grid do?',
          options: [
            'A. Changes text color',
            'B. Turns an element into a Grid Container',
            'C. Removes margins from children',
            'D. Hides overflowing elements',
          ],
          correctIndex: 1,
          explanation: 'Setting display: grid establishes a Grid Formatting Context and turns the element into a Grid Container.',
        },
        {
          question: '2. Which unit shares remaining available free space?',
          options: ['A. px', 'B. em', 'C. fr', 'D. cm'],
          correctIndex: 2,
          explanation: 'The fr (fraction) unit divides leftover container space proportionally after gaps and fixed tracks.',
        },
        {
          question: '3. Which function defines both a minimum and maximum track size?',
          options: ['A. repeat()', 'B. minmax()', 'C. calc()', 'D. var()'],
          correctIndex: 1,
          explanation: 'minmax(min, max) constrains how small and how large a track can grow.',
        },
        {
          question: '4. What is the key difference between auto-fill and auto-fit?',
          options: [
            'A. No difference at all',
            'B. auto-fit collapses empty tracks and expands existing items to fill space',
            'C. auto-fill deletes items',
            'D. auto-fit only works on mobile screens',
          ],
          correctIndex: 1,
          explanation: 'auto-fit collapses unoccupied tracks to 0 so existing items expand; auto-fill keeps empty tracks reserved.',
        },
        {
          question: '5. Which property creates spacing between Grid rows and columns?',
          options: ['A. padding', 'B. gap', 'C. float', 'D. z-index'],
          correctIndex: 1,
          explanation: 'gap (shorthand for row-gap and column-gap) inserts clean gutters between tracks.',
        },
        {
          question: '6. How do you make Grid items stay inside 1fr tracks when content is very long?',
          options: [
            'A. Use display: inline',
            'B. Use minmax(0, 1fr) or min-width: 0',
            'C. Remove grid-template-columns',
            'D. Use float: left',
          ],
          correctIndex: 1,
          explanation: '1fr defaults to minmax(auto, 1fr), which lets long content stretch the track; minmax(0, 1fr) or min-width: 0 caps it cleanly.',
        },
      ],
    },
    {
      id: BLOCK_IDS.ch1516Heading,
      type: 'heading',
      title: 'Chapters 15 & 16: Summary Reference Table, Resources & Conclusion',
    },
    {
      id: BLOCK_IDS.ch15SummaryTable,
      type: 'explanation',
      title: 'Chapter 15: Complete Reference Table (24 Properties & Functions)',
      content: `| # | Property / Function | Role |
|---|---|---|
| 1 | \`display: grid\` | Enable Grid Container |
| 2 | \`display: inline-grid\` | Inline-level Grid Container |
| 3 | \`grid-template-columns\` | Define column track sizes |
| 4 | \`grid-template-rows\` | Define row track sizes |
| 5 | \`grid-template-areas\` | Name Grid layout regions |
| 6 | \`grid-area\` | Assign an item to a named area |
| 7 | \`grid-column\` | Span or place item horizontally |
| 8 | \`grid-row\` | Span or place item vertically |
| 9 | \`gap\` | Shorthand row & column gutter |
| 10 | \`row-gap\` | Vertical gutter between rows |
| 11 | \`column-gap\` | Horizontal gutter between columns |
| 12 | \`fr\` | Fractional unit of remaining space |
| 13 | \`repeat()\` | Repeat track sizing patterns |
| 14 | \`minmax()\` | Minimum and maximum track range |
| 15 | \`auto-fill\` | Fill row and preserve empty tracks |
| 16 | \`auto-fit\` | Fit items and collapse empty tracks |
| 17 | \`clamp()\` | Fluid value clamped by min and max |
| 18 | \`justify-items\` | Align items horizontally in cells |
| 19 | \`align-items\` | Align items vertically in cells |
| 20 | \`place-items\` | Shorthand for item alignment |
| 21 | \`justify-content\` | Distribute tracks horizontally |
| 22 | \`align-content\` | Distribute tracks vertically |
| 23 | \`grid-auto-rows\` | Height for implicit auto rows |
| 24 | \`subgrid\` | Inherit parent Grid tracks |`,
    },
    {
      id: BLOCK_IDS.ch16References,
      type: 'info',
      title: 'Chapter 16: Official References & Study Roadmap',
      content: `### Authoritative Technical Documentation
- **MDN Web Docs — CSS Grid Layout**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
- **MDN Web Docs — grid-template-columns**: https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns
- **MDN Web Docs — minmax()**: https://developer.mozilla.org/en-US/docs/Web/CSS/minmax
- **MDN Web Docs — repeat()**: https://developer.mozilla.org/en-US/docs/Web/CSS/repeat
- **W3C CSS Grid Layout Module Level 2 Specification**: https://www.w3.org/TR/css-grid-2/
- **web.dev — Learn CSS Grid**: https://web.dev/learn/css/grid

### Study Advice
Practice every concept visually by modifying \`fr\`, \`minmax()\`, \`auto-fit\`, and \`auto-fill\`, inspecting Grid Lines with Browser DevTools (Chrome/Edge/Firefox Grid Inspector), and building real Responsive Website and Dashboard layouts.`,
    },
  ],
};

export const CSS_GRID_LESSON_KH = {
  title: 'ស្ថាបត្យកម្ម CSS Grid និង Fluid Tracks',
  description:
    'ស្វែងយល់ពេញលេញអំពីស្ថាបត្យកម្ម CSS Grid 2D លក្ខណៈសម្បត្តិស្នូល ឯកតាទំហំ Fluid Tracks (fr, minmax, repeat, auto-fill, auto-fit) បច្ចេកទេស clamp() Alignment Implicit Grid Subgrid និងការអនុវត្តប្លង់ Responsive។',
  objectives: [
    'យល់ច្បាស់ពីស្ថាបត្យកម្ម CSS Grid (Container, Items, Lines, Tracks, Cell, Area) និងភាពខុសគ្នាពី Flexbox',
    'ប្រើប្រាស់ Properties សំខាន់ៗដូចជា grid-template-columns, grid-template-rows, gap, grid-column, grid-row និង grid-template-areas',
    'ជ្រើសរើសឯកតាទំហំ CSS Grid (px, %, fr, auto, min-content, max-content, fit-content()) បានត្រឹមត្រូវ',
    'បង្កើត Fluid Tracks ដោយប្រើ repeat(), minmax(), auto-fill, auto-fit និង clamp() ដោយមិនបាច់សរសេរ Media Query ច្រើន',
    'គ្រប់គ្រង Alignment របស់ Items/Tracks, Implicit Grid Auto-Flow និង Subgrid សម្រាប់ Card Systems',
    'ជៀសវាងកំហុស Overflow ដោយប្រើ box-sizing: border-box និង minmax(0, 1fr)',
  ],
  commonMistakes: [
    'ប្រើ 50% + 50% ជាមួយ gap ធ្វើឱ្យលើសទំហំ 100% និងលេច Horizontal Scroll (ត្រូវប្រើ 1fr + 1fr ជំនួស)',
    'ភ្លេចដាក់ box-sizing: border-box ធ្វើឱ្យ Padding និង Border បន្ថែមទំហំលើស Track',
    'អត្ថបទវែងឬរូបភាពធំរុញ Column 1fr ឱ្យខូចប្លង់ (ដោះស្រាយដោយ minmax(0, 1fr) ឬ min-width: 0)',
    'ច្រឡំការប្រើ auto-fill (ទុកចន្លោះទំនេរ) ជាមួយ auto-fit (ពង្រីក Item ឱ្យពេញទទឹង)',
    'មិនបានធ្វើតេស្តប្លង់ Responsive លើអេក្រង់ Mobile, Tablet និង Desktop',
  ],
  summary:
    'CSS Grid Architecture និង Fluid Tracks គឺជាជំនាញគ្រឹះដ៏សំខាន់ក្នុងការរចនាគេហទំព័រទំនើប។ ការប្រើ fr, repeat(), minmax(), auto-fill / auto-fit, clamp(), Alignment និង Subgrid ជួយឱ្យអ្នកបង្កើតគេហទំព័រស្អាត មានរបៀប ងាយថែទាំ និង Responsive លើគ្រប់ឧបករណ៍។',
  blocks: {
    [BLOCK_IDS.ch1Intro]: {
      title: 'ជំពូកទី១៖ សេចក្តីផ្តើមអំពី CSS Grid',
      content: `### ១.១. តើ CSS Grid ជាអ្វី?
**CSS Grid Layout** គឺជាប្រព័ន្ធរៀបចំប្លង់ (Layout System) របស់ CSS ដែលអនុញ្ញាតឱ្យអ្នកអភិវឌ្ឍន៍គេហទំព័ររៀបចំ Element ជាជួរឈរ (**Columns**) និងជួរដេក (**Rows**) បានយ៉ាងមានប្រសិទ្ធភាព។

CSS Grid ត្រូវបានបង្កើតឡើងដើម្បីដោះស្រាយបញ្ហានៃការរៀបចំប្លង់គេហទំព័រដែលមានភាពស្មុគស្មាញ ដោយមិនចាំបាច់ប្រើប្រាស់ CSS \`float\` ឬ \`position\` ច្រើនដូចពីមុន។ CSS Grid អាចប្រើសម្រាប់៖
- បង្កើត Layout គេហទំព័រ (Header, Sidebar, Main Content, Footer)
- បង្កើត Dashboard
- បង្កើត Admin Panel
- បង្កើត Gallery រូបភាព
- បង្កើតប្រព័ន្ធ Card Layout
- បង្កើត Web Application UI ស្មុគស្មាញ

### ១.២. លក្ខណៈពិសេសរបស់ CSS Grid
- គ្រប់គ្រងបានទាំងជួរឈរ (**Columns**) និងជួរដេក (**Rows**) ក្នុងពេលតែមួយ (2D Layout)។
- កាត់បន្ថយកូដ CSS និង HTML ដែលមិនចាំបាច់។
- ងាយស្រួលធ្វើ **Responsive Design** គ្រប់ទំហំអេក្រង់។
- ដំណើរការល្អជាមួយ Flexbox, Media Queries និង \`clamp()\`។

### ១.៣. ភាពខុសគ្នារវាង CSS Grid និង Flexbox

| ចំណុចប្រៀបធៀប | CSS Grid | Flexbox |
|---|---|---|
| វិមាត្រ (Dimension) | **2D** (ជួរដេក + ជួរឈរ) | **1D** (ជួរដេក **ឬ** ជួរឈរ) |
| ការប្រើប្រាស់ | Layout ទាំងមូលរបស់គេហទំព័រ | Navbar, Button Group, Component តូចៗ |
| ការគ្រប់គ្រង | កំណត់ Grid Tracks ជាមុន | ផ្អែកលើទំហំមាតិកា (Content) |
| ភាពត្រឹមត្រូវ | កម្រិតខ្ពស់លើអ័ក្សទាំងពីរ | សមស្របសម្រាប់ការតម្រៀបជួរតែមួយ |`,
    },
    [BLOCK_IDS.ch1CompareCode]: {
      title: 'ឧទាហរណ៍ ១.៣៖ Flexbox (1D) និង CSS Grid (2D)',
    },
    [BLOCK_IDS.ch2Heading]: {
      title: 'ជំពូកទី២៖ ស្ថាបត្យកម្ម CSS Grid (CSS Grid Architecture)',
    },
    [BLOCK_IDS.ch2ArchGuide]: {
      title: 'ធាតុផ្សំសំខាន់ៗទាំង ៦ នៃស្ថាបត្យកម្ម CSS Grid',
      content: `**CSS Grid Architecture** សំដៅលើរចនាសម្ព័ន្ធខាងក្នុងនៃ Grid System ដែលមានធាតុផ្សំសំខាន់ៗដូចខាងក្រោម៖

1. **Grid Container**: ជា Element មេ (Parent Element) ដែលដាក់ \`display: grid;\` ឬ \`display: inline-grid;\`។
2. **Grid Items**: ជា Element កូនផ្ទាល់ (Direct Children) ដែលស្ថិតនៅក្នុង Grid Container។
3. **Grid Lines**: បន្ទាត់បញ្ឈរ និងផ្ដេកសម្រាប់បែងចែក Grid (រាប់លេខ 1, 2, 3, 4...)។
4. **Grid Tracks**: ចន្លោះរវាង Grid Lines ពីរជិតគ្នា — មាន **Column Track** (ជួរឈរ) និង **Row Track** (ជួរដេក)។
5. **Grid Cell**: ប្រអប់តូចបំផុតមួយដែលកើតពីចំណុចប្រសព្វរវាង Row ១ និង Column ១។
6. **Grid Area**: តំបន់ធំដែលអាចបញ្ចូល Grid Cells ច្រើនចូលគ្នា (ឧទាហរណ៍ Header, Sidebar, Content)។

**រចនាសម្ព័ន្ធ 3 Columns x 2 Rows៖**
- **Column Lines**: Line 1 | Column 1 | Line 2 | Column 2 | Line 3 | Column 3 | Line 4
- **Row Lines**: Line 1 / Row 1 / Line 2 / Row 2 / Line 3`,
    },
    [BLOCK_IDS.ch2ArchCode]: {
      title: 'ឧទាហរណ៍ Grid Container និង Grid Items',
    },
    [BLOCK_IDS.ch3Heading]: {
      title: 'ជំពូកទី៣៖ លក្ខណៈសម្បត្តិស្នូលរបស់ CSS Grid',
    },
    [BLOCK_IDS.ch3CoreProps]: {
      title: '៣.១ display · ៣.២ grid-template-columns · ៣.៣ grid-template-rows · ៣.៤ gap',
      content: `- **\`display\`**: បើកដំណើរការ CSS Grid ដោយប្រើ \`grid\` (Block Container) ឬ \`inline-grid\` (Inline Container)។
- **\`grid-template-columns\`**: កំណត់ចំនួន និងទទឹងជួរឈរ (ឧ. \`200px 200px 200px\`, \`25% 50% 25%\`, ឬ \`1fr 2fr 1fr\`)។
- **\`grid-template-rows\`**: កំណត់កម្ពស់ជួរដេក (ឧ. \`100px 200px\` ឬ \`80px auto 60px\`)។
- **\`gap\`**: កំណត់ចន្លោះរវាង Columns និង Rows៖
  - \`gap: 20px;\` កំណត់ចន្លោះ \`20px\` ទាំង Row និង Column។
  - \`gap: 10px 20px;\` កំណត់ \`10px\` (row-gap) និង \`20px\` (column-gap)។
  - ឬប្រើ \`row-gap\` និង \`column-gap\` ដាច់ដោយឡែក។`,
    },
    [BLOCK_IDS.ch3CoreCode]: {
      title: 'ឧទាហរណ៍កំណត់ Columns, Rows និង Gap',
    },
    [BLOCK_IDS.ch3SpanAreaProps]: {
      title: '៣.៥ grid-column / grid-row · ៣.៦ grid-template-areas',
      content: `- **\`grid-column\` និង \`grid-row\`**: កំណត់ទីតាំងឬពង្រីក Item កាត់តាម Grid Lines៖
  - \`grid-column: 1 / 3;\` លាតសន្ធឹងពី Line 1 ដល់ Line 3 (២ Columns)។
  - \`grid-column: span 2;\` លាតសន្ធឹង ២ Columns។
  - \`grid-row: 1 / 3;\` លាតសន្ធឹង ២ Rows។
- **\`grid-template-areas\`**: ដាក់ឈ្មោះតំបន់ជាអក្សរងាយអាន រួចភ្ជាប់ទៅ Element កូនដោយប្រើ \`grid-area\`។`,
    },
    [BLOCK_IDS.ch3SpanAreaCode]: {
      title: 'ឧទាហរណ៍ Grid Spanning និង grid-template-areas',
    },
    [BLOCK_IDS.ch4Heading]: {
      title: 'ជំពូកទី៤៖ ឯកតាទំហំក្នុង CSS Grid (Sizing Units)',
    },
    [BLOCK_IDS.ch4UnitsGuide]: {
      title: 'ឯកតា និងអនុគមន៍កំណត់ទំហំទាំង ៧ ប្រភេទ',
      content: `| ឯកតា / អនុគមន៍ | មុខងារ និងឥរិយាបថ | ករណីប្រើប្រាស់សមស្រប |
|---|---|---|
| **\`px\`** | ទំហំថេរ មិនប្រែប្រួលតាមអេក្រង់ | Sidebar ទំហំថេរ ឬ Icon Column |
| **\`%\`** | ភាគរយធៀបនឹង Grid Container (ងាយលើសទំហំពេលបូក \`gap\`) | ចែកសមាមាត្រមូលដ្ឋាន |
| **\`fr\`** | មួយចំណែកនៃ**ទំហំទំនេរដែលនៅសល់**បន្ទាប់ពីដក \`gap\` និងទំហំថេរ | Column បត់បែនតាមអេក្រង់ |
| **\`auto\`** | បត់បែនទំហំស្វ័យប្រវត្តិតាមមាតិកាខាងក្នុង | Header, Footer, ឬស្លាកពាក្យ |
| **\`min-content\`** | រួមតូចបំផុតតាមពាក្យវែងបំផុតមិនឱ្យដាច់អក្សរ | Column ប៊ូតុង ឬ Label |
| **\`max-content\`** | ពង្រីកឱ្យធំបំផុតតាមមាតិកាមិនចុះបន្ទាត់ | ចំណងជើង ឬ Menu មួយជួរ |
| **\`fit-content(max)\`** | បត់បែនតាមមាតិកា តែមិនលើសព្រំដែន (ឧ. \`fit-content(300px)\`) | Card ឬ Sidebar មានដែនកំណត់ |`,
    },
    [BLOCK_IDS.ch4UnitsCode]: {
      title: 'ឧទាហរណ៍ប្រើប្រាស់ px, fr, auto និង fit-content()',
    },
    [BLOCK_IDS.ch5Heading]: {
      title: 'ជំពូកទី៥៖ Fluid Tracks (ប្រព័ន្ធ Track បត់បែន)',
    },
    [BLOCK_IDS.ch5FluidGuide]: {
      title: '៥.១–៥.៥ អត្ថន័យ Fluid Tracks, fr, minmax(), repeat(), auto-fill & auto-fit',
      content: `### ៥.១. តើ Fluid Tracks ជាអ្វី?
**Fluid Tracks** គឺជា Columns ឬ Rows ដែលអាចពង្រីក និងបង្រួមដោយស្វ័យប្រវត្តិតាមទំហំអេក្រង់ និងទំហំទំនេរ។

### ៥.២–៥.៤. ឧបករណ៍ស្នូលសម្រាប់ Fluid Tracks
- **\`fr\` (Fraction Unit)**: ឧបមា Container ទទឹង \`1100px\` ហើយប្រើ \`200px 1fr 2fr\`៖ Column 1 = \`200px\`, Column 2 = \`300px\`, Column 3 = \`600px\`។
- **\`minmax(min, max)\`**: កំណត់ទំហំអប្បបរមា និងអតិបរមា ឧ. \`minmax(200px, 1fr)\` (មិនតូចជាង \`200px\` ហើយពង្រីកដល់ \`1fr\`)។
- **\`repeat(count, size)\`**: កាត់បន្ថយការសរសេរដដែលៗ (ឧ. \`repeat(4, 1fr)\` ស្មើ \`1fr 1fr 1fr 1fr\`)។

### ៥.៥. \`auto-fill\` vs \`auto-fit\`

| លក្ខណៈ | ឥរិយាបថពេលនៅសល់ទំហំទំនេរ |
|---|---|
| **\`auto-fill\`** | រក្សាទុកចន្លោះ Column ទំនេរទុកជាមុន (រក្សាទទឹង Column ស្មើដើម) |
| **\`auto-fit\`** | បិទ Column ទំនេរ ហើយពង្រីក Items ដែលមានស្រាប់ឱ្យពេញទទឹងជួរ |`,
    },
    [BLOCK_IDS.ch5FluidCode]: {
      title: 'ឧទាហរណ៍ Fluid Tracks៖ repeat(), minmax(), auto-fill និង auto-fit',
    },
    [BLOCK_IDS.ch6Heading]: {
      title: 'ជំពូកទី៦៖ បច្ចេកទេស Fluid Grid កម្រិតខ្ពស់',
    },
    [BLOCK_IDS.ch6AdvancedGuide]: {
      title: '៦.១ clamp() · ៦.២ Grid គ្មាន Media Query · ៦.៣ Grid + Media Queries',
      content: `- **\`clamp(min, preferred, max)\`**: កំណត់តម្លៃបត់បែននៅចន្លោះអប្បបរមា និងអតិបរមា ឧ. \`grid-template-columns: clamp(180px, 25%, 300px) 1fr;\` (Sidebar មិនតូចជាង \`180px\` គោលដៅ \`25%\` និងមិនធំជាង \`300px\`)។
- **Responsive Grid ដោយមិនប្រើ Media Query**: \`repeat(auto-fit, minmax(250px, 1fr))\` ប្តូរចំនួនជួរឈរស្វ័យប្រវត្តិពី ៤ ទៅ ៣, ២ និង ១ តាមអេក្រង់។
- **ការប្រើ Grid រួមជាមួយ Media Queries**: សម្រាប់ Dashboard ឬ Layout ស្មុគស្មាញដែលត្រូវរៀបចំទីតាំងឡើងវិញលើទូរស័ព្ទ (ឧ. \`@media (max-width: 768px)\`)។`,
    },
    [BLOCK_IDS.ch6AdvancedCode]: {
      title: 'ឧទាហរណ៍ clamp() និង Responsive Media Queries',
    },
    [BLOCK_IDS.ch7Heading]: {
      title: 'ជំពូកទី៧៖ ការតម្រឹមក្នុង Grid (Alignment & Positioning)',
    },
    [BLOCK_IDS.ch7AlignGuide]: {
      title: '៧.១ ការតម្រឹម Grid Items និង ៧.២ ការតម្រឹម Grid Tracks',
      content: `### ៧.១. ការតម្រឹម Grid Items (ក្នុង Cell នីមួយៗ)
- **\`justify-items\`**: តម្រឹមផ្ដេក (\`start\`, \`center\`, \`end\`, \`stretch\`)។
- **\`align-items\`**: តម្រឹមបញ្ឈរ (\`start\`, \`center\`, \`end\`, \`stretch\`)។
- **\`place-items\`**: កូដកាត់សម្រាប់ទាំងផ្ដេក និងបញ្ឈរ (ឧ. \`place-items: center;\`)។

### ៧.២. ការតម្រឹម Grid Tracks (ក្នុង Grid Container)
នៅពេលទំហំ Grid Tracks តូចជាង Grid Container៖
- **\`justify-content\`**: តម្រឹមជួរឈរផ្ដេក (\`start\`, \`center\`, \`end\`, \`space-between\`, \`space-around\`, \`space-evenly\`)។
- **\`align-content\`**: តម្រឹមជួរដេកបញ្ឈរ។
- **\`place-content\`**: កូដកាត់រួមបញ្ចូល \`align-content\` និង \`justify-content\`។`,
    },
    [BLOCK_IDS.ch7AlignCode]: {
      title: 'ឧទាហរណ៍ place-items និង place-content',
    },
    [BLOCK_IDS.ch8Heading]: {
      title: 'ជំពូកទី៨៖ Explicit Grid និង Implicit Grid',
    },
    [BLOCK_IDS.ch8ImplicitGuide]: {
      title: '៨.១–៨.៤ Explicit Grid, Implicit Grid និង grid-auto-flow',
      content: `- **Explicit Grid**: Grid ដែលអ្នកប្រកាសច្បាស់តាម \`grid-template-columns\` និង \`grid-template-rows\`។
- **Implicit Grid**: Grid ដែល Browser បង្កើតដោយស្វ័យប្រវត្តិពេលមាន Items លើសពីចំនួនដែលបានកំណត់។
- **កំណត់ទំហំ Implicit Tracks**:
  - \`grid-auto-rows: 150px;\` ឬ \`minmax(120px, auto);\` កំណត់កម្ពស់ Row ស្វ័យប្រវត្តិ។
  - \`grid-auto-columns: 200px;\` កំណត់ទទឹង Column ស្វ័យប្រវត្តិ។
- **\`grid-auto-flow\`**:
  - \`row\` (លំនាំដើម)៖ រៀបតាមជួរដេក។
  - \`column\`៖ រៀបតាមជួរឈរ។
  - \`dense\`៖ បំពេញប្រឡោះទំនេរដែលនៅសល់ដោយស្វ័យប្រវត្តិ។`,
    },
    [BLOCK_IDS.ch8ImplicitCode]: {
      title: 'ឧទាហរណ៍ grid-auto-rows និង grid-auto-flow: dense',
    },
    [BLOCK_IDS.ch910Heading]: {
      title: 'ជំពូកទី៩ និងទី១០៖ ការអនុវត្តប្លង់គេហទំព័រ និងប្រព័ន្ធ Card Responsive',
    },
    [BLOCK_IDS.ch9LayoutHtml]: {
      title: 'ជំពូកទី៩៖ ប្លង់គេហទំព័រ Responsive ពេញលេញ (HTML)',
    },
    [BLOCK_IDS.ch9LayoutCss]: {
      title: 'ជំពូកទី៩៖ ប្លង់គេហទំព័រ Responsive (CSS + Mobile Media Query)',
    },
    [BLOCK_IDS.ch10CardHtml]: {
      title: 'ជំពូកទី១០៖ ប្រព័ន្ធ Card Layout កម្រិតខ្ពស់ (HTML)',
    },
    [BLOCK_IDS.ch10CardCss]: {
      title: 'ជំពូកទី១០៖ ប្រព័ន្ធ Card Layout កម្រិតខ្ពស់ (CSS)',
    },
    [BLOCK_IDS.ch11Heading]: {
      title: 'ជំពូកទី១១៖ CSS Grid Subgrid',
    },
    [BLOCK_IDS.ch11SubgridGuide]: {
      title: 'ការតភ្ជាប់ Track ពី Parent មក Child Grid ដោយ subgrid',
      content: `**\`subgrid\`** អនុញ្ញាតឱ្យ Child Grid ទាញយកទំហំជួរដេកឬជួរឈរពី Parent Grid មកប្រើផ្ទាល់។

អត្ថប្រយោជន៍សំខាន់ៗ៖
- ជួយឱ្យចំណងជើង ខ្លឹមសារ និងប៊ូតុងរបស់ Card ជាច្រើននៅស្មើជួរគ្នាយ៉ាងស្អាត។
- មិនចាំបាច់កំណត់កម្ពស់ថេរ (Fixed Height) លើធាតុខាងក្នុងនោះទេ។`,
    },
    [BLOCK_IDS.ch11SubgridCode]: {
      title: 'ឧទាហរណ៍ subgrid សម្រាប់តម្រឹម Card ស្មើជួរ',
    },
    [BLOCK_IDS.ch12Heading]: {
      title: 'ជំពូកទី១២៖ កំហុសដែលអ្នកចាប់ផ្តើមឧស្សាហ៍ធ្វើ និងវិធីដោះស្រាយ',
    },
    [BLOCK_IDS.ch12MistakesWarn]: {
      title: 'កំហុសទាំង ៥ និងដំណោះស្រាយត្រឹមត្រូវ',
      content: `1. **ប្រើ \`50% 50%\` ជាមួយ \`gap\`**: ទទឹងសរុបលើស \`100%\` (\`50% + 50% + 20px\`) ធ្វើឱ្យបែកប្លង់ និងមាន Scrollbar ផ្ដេក។ **ដំណោះស្រាយ៖** ប្រើ \`1fr 1fr\`។
2. **មិនដាក់ \`box-sizing: border-box\`**: Padding និង Border ធ្វើឱ្យទំហំ Element ធំជាងអ្វីដែលបានកំណត់។ **ដំណោះស្រាយ៖** ដាក់ \`box-sizing: border-box;\` លើ \`*\`។
3. **មាតិកាវែងធ្វើឱ្យ Grid លាតហួសទទឹង**: អក្សរជាប់គ្នាវែងឬរូបភាពធំធ្វើឱ្យ \`1fr\` ពង្រីកហួសព្រំដែន។ **ដំណោះស្រាយ៖** ប្រើ \`minmax(0, 1fr)\` ឬ \`min-width: 0;\`។
4. **ច្រឡំ \`auto-fill\` និង \`auto-fit\`**: ជ្រើស \`auto-fit\` ពេលចង់ឱ្យ Card រីកពេញជួរ និង \`auto-fill\` ពេលចង់រក្សាទំហំជួរឈរស្មើគ្នា។
5. **ភ្លេចពិនិត្យ Responsive Design**: ត្រូវសាកល្បងប្លង់លើ Mobile, Tablet និង Desktop ជានិច្ច។`,
    },
    [BLOCK_IDS.ch12FixesCode]: {
      title: 'កូដកែតម្រូវស្តង់ដារ៖ box-sizing និង minmax(0, 1fr)',
    },
    [BLOCK_IDS.ch13Heading]: {
      title: 'ជំពូកទី១៣៖ លំហាត់អនុវត្ត (Practical Exercises)',
    },
    [BLOCK_IDS.ch13ChallengesGuide]: {
      title: 'លំហាត់អនុវត្តទាំង ៤ កម្រិត',
      content: `- **លំហាត់ទី១ (Basic Grid)**៖ បង្កើត Grid Container ដែលមាន **3 Columns** ស្មើគ្នា និង \`gap: 15px\`។
- **លំហាត់ទី២ (Fluid Grid)**៖ បង្កើត Card Grid ដែលប្រើ \`repeat(auto-fit, minmax(200px, 1fr))\`។
- **លំហាត់ទី៣ (Website Layout)**៖ បង្កើតគេហទំព័រមាន **Header, Sidebar, Main Content, Footer** និងបត់បែនជា **1 Column** លើ Mobile។
- **លំហាត់ទី៤ (Advanced Responsive Dashboard)**៖ បង្កើត Dashboard ដែលមាន Sidebar, Top Navigation, 4 Stat Cards, Chart Section និង Recent Activity Table ដែលដំណើរការល្អលើ Desktop, Tablet និង Mobile។`,
    },
    [BLOCK_IDS.ch13Exercise]: {
      title: 'ប្រអប់អនុវត្តផ្ទាល់៖ Fluid Card Grid និង Responsive Dashboard',
      content: `កែសម្រួលកូដ CSS ខាងក្រោមដើម្បីអនុវត្តលំហាត់ទី១ ដល់ទី៤ ហើយចុច **Open in Playground** ដើម្បីមើលលទ្ធផល Responsive ផ្ទាល់លើអេក្រង់។`,
    },
    [BLOCK_IDS.ch14Heading]: {
      title: 'ជំពូកទី១៤៖ សំណួរវាស់ស្ទង់ចំណេះដឹង (Quiz)',
    },
    [BLOCK_IDS.ch14Quiz]: {
      title: 'សំណួរវាស់ស្ទង់ CSS Grid (៦ សំណួរ)',
      questions: [
        {
          question: '១. តើ display: grid មានតួនាទីអ្វី?',
          options: [
            'A. ប្តូរពណ៌អក្សរ',
            'B. បម្លែង Element ទៅជា Grid Container',
            'C. លុប Margin របស់កូន',
            'D. លាក់មាតិកាលើសទំហំ',
          ],
          explanation: 'ចម្លើយត្រឹមត្រូវគឺ B៖ display: grid បើកដំណើរការប្រព័ន្ធ Grid Layout និងបម្លែង Element ទៅជា Grid Container។',
        },
        {
          question: '២. តើឯកតាណាដែលចែកទំហំទំនេរដែលនៅសល់?',
          options: ['A. px', 'B. em', 'C. fr', 'D. cm'],
          explanation: 'ចម្លើយត្រឹមត្រូវគឺ C៖ ឯកតា fr (Fraction) ចែករំលែកទំហំទំនេរដែលនៅសល់បន្ទាប់ពីដក gap និងទំហំថេរ។',
        },
        {
          question: '៣. តើ Function ណាដែលកំណត់ទំហំអប្បបរមា និងអតិបរមា?',
          options: ['A. repeat()', 'B. minmax()', 'C. calc()', 'D. var()'],
          explanation: 'ចម្លើយត្រឹមត្រូវគឺ B៖ minmax(min, max) កំណត់ដែនទំហំតូចបំផុត និងធំបំផុតនៃ Track។',
        },
        {
          question: '៤. តើ auto-fill និង auto-fit ខុសគ្នាដូចម្តេច?',
          options: [
            'A. មិនខុសគ្នាទេ',
            'B. auto-fit ពង្រីក Item ឱ្យពេញទំហំដែលនៅសល់',
            'C. auto-fill លុប Element',
            'D. auto-fit ប្រើបានតែលើ Mobile',
          ],
          explanation: 'ចម្លើយត្រឹមត្រូវគឺ B៖ auto-fit បិទ Track ទំនេរហើយពង្រីក Items ដែលមានស្រាប់ឱ្យពេញទទឹងជួរ។',
        },
        {
          question: '៥. តើ Property ណាប្រើសម្រាប់ដាក់ចន្លោះរវាង Grid Columns និង Rows?',
          options: ['A. padding', 'B. gap', 'C. float', 'D. z-index'],
          explanation: 'ចម្លើយត្រឹមត្រូវគឺ B៖ gap កំណត់ចន្លោះរវាងជួរឈរ និងជួរដេកក្នុង Grid។',
        },
        {
          question: '៦. តើត្រូវធ្វើដូចម្តេចកុំឱ្យ Grid លាតហួសទទឹងពេលមានអក្សរវែង?',
          options: [
            'A. ប្រើ display: inline',
            'B. ប្រើ minmax(0, 1fr) ឬ min-width: 0',
            'C. លុប grid-template-columns',
            'D. ប្រើ float: left',
          ],
          explanation: 'ចម្លើយត្រឹមត្រូវគឺ B៖ minmax(0, 1fr) ឬ min-width: 0 ការពារកុំឱ្យអក្សរវែងឬរូបភាពធំរុញ Track ហួសព្រំដែន។',
        },
      ],
    },
    [BLOCK_IDS.ch1516Heading]: {
      title: 'ជំពូកទី១៥ និងទី១៦៖ តារាងសង្ខេប ឯកសារយោង និងសេចក្តីសន្និដ្ឋាន',
    },
    [BLOCK_IDS.ch15SummaryTable]: {
      title: 'ជំពូកទី១៥៖ តារាងសង្ខេបលម្អិត (២៤ Properties និង Functions)',
      content: `| # | Property / Function | តួនាទីសំខាន់ |
|---|---|---|
| 1 | \`display: grid\` | បើកប្រើ CSS Grid |
| 2 | \`display: inline-grid\` | បើកប្រើ Inline Grid |
| 3 | \`grid-template-columns\` | កំណត់ទំហំជួរឈរ |
| 4 | \`grid-template-rows\` | កំណត់ទំហំជួរដេក |
| 5 | \`grid-template-areas\` | កំណត់ឈ្មោះតំបន់ |
| 6 | \`grid-area\` | កំណត់តំបន់របស់ Item |
| 7 | \`grid-column\` | ពង្រីកជួរឈរ |
| 8 | \`grid-row\` | ពង្រីកជួរដេក |
| 9 | \`gap\` | កំណត់ចន្លោះទាំងពីរ |
| 10 | \`row-gap\` | ចន្លោះជួរដេក |
| 11 | \`column-gap\` | ចន្លោះជួរឈរ |
| 12 | \`fr\` | ឯកតាចែកទំហំទំនេរ |
| 13 | \`repeat()\` | បង្កើត Track ដដែលៗ |
| 14 | \`minmax()\` | កំណត់ទំហំតូច-ធំ |
| 15 | \`auto-fill\` | បំពេញជួររក្សាចន្លោះទំនេរ |
| 16 | \`auto-fit\` | ពង្រីក Item ឱ្យពេញទំហំ |
| 17 | \`clamp()\` | កំណត់ទំហំបត់បែន |
| 18 | \`justify-items\` | តម្រឹម Item ផ្ដេក |
| 19 | \`align-items\` | តម្រឹម Item បញ្ឈរ |
| 20 | \`place-items\` | តម្រឹមទាំងពីរអ័ក្ស |
| 21 | \`justify-content\` | តម្រឹម Grid ផ្ដេក |
| 22 | \`align-content\` | តម្រឹម Grid បញ្ឈរ |
| 23 | \`grid-auto-rows\` | កម្ពស់ Row ស្វ័យប្រវត្តិ |
| 24 | \`subgrid\` | ទាញ Grid ពី Parent |`,
    },
    [BLOCK_IDS.ch16References]: {
      title: 'ជំពូកទី១៦៖ ឯកសារយោងផ្លូវការ និងដំបូន្មានសម្រាប់ការសិក្សា',
      content: `### ឯកសារយោងផ្លូវការ (Technical Documentation)
- **MDN Web Docs — CSS Grid Layout**: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout
- **MDN Web Docs — grid-template-columns**: https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns
- **MDN Web Docs — minmax()**: https://developer.mozilla.org/en-US/docs/Web/CSS/minmax
- **MDN Web Docs — repeat()**: https://developer.mozilla.org/en-US/docs/Web/CSS/repeat
- **W3C CSS Grid Layout Specification (Level 2)**: https://www.w3.org/TR/css-grid-2/
- **web.dev — Learn CSS Grid**: https://web.dev/learn/css/grid

### ដំបូន្មានសម្រាប់ការសិក្សាបន្ថែម
អ្នកគួរអនុវត្តសរសេរកូដជាក់ស្តែង រៀនសាកល្បងផ្លាស់ប្តូរតម្លៃ \`fr\`, \`minmax()\`, \`auto-fit\`, \`auto-fill\` និងប្រើ Browser DevTools (Grid Inspector) ដើម្បីមើល Grid Lines និង Grid Tracks ផ្ទាល់ភ្នែក ហើយអនុវត្តបង្កើត Website Layout និង Dashboard Layout ជាប្រចាំ។`,
    },
  },
};
