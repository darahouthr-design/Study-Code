import type { Lesson } from '../types/academy';

const B = {
  overview: 'lesson-course-uxui-figma-1-b01',
  ch1To2Heading: 'lesson-course-uxui-figma-1-b02',
  ch1To2Guide: 'lesson-course-uxui-figma-1-b03',
  ch1To2Code: 'lesson-course-uxui-figma-1-b04',
  ch3To4Heading: 'lesson-course-uxui-figma-1-b05',
  ch3To4Guide: 'lesson-course-uxui-figma-1-b06',
  ch3To4Code: 'lesson-course-uxui-figma-1-b07',
  ch5To6Heading: 'lesson-course-uxui-figma-1-b08',
  ch5To6Guide: 'lesson-course-uxui-figma-1-b09',
  ch7To8Heading: 'lesson-course-uxui-figma-1-b10',
  ch7To8Guide: 'lesson-course-uxui-figma-1-b11',
  ch7To8Code: 'lesson-course-uxui-figma-1-b12',
  ch9To10Heading: 'lesson-course-uxui-figma-1-b13',
  ch9To10Guide: 'lesson-course-uxui-figma-1-b14',
  ch9To10Code: 'lesson-course-uxui-figma-1-b15',
  ch11To12Heading: 'lesson-course-uxui-figma-1-b16',
  ch11To12Guide: 'lesson-course-uxui-figma-1-b17',
  ch11To12Code: 'lesson-course-uxui-figma-1-b18',
  ch13To15Heading: 'lesson-course-uxui-figma-1-b19',
  ch13To15Guide: 'lesson-course-uxui-figma-1-b20',
  ch16Heading: 'lesson-course-uxui-figma-1-b21',
  ch16Guide: 'lesson-course-uxui-figma-1-b22',
  ch16PrototypeCode: 'lesson-course-uxui-figma-1-b23',
  ch17To20Heading: 'lesson-course-uxui-figma-1-b24',
  ch17To20Guide: 'lesson-course-uxui-figma-1-b25',
  ch22ExercisesGuide: 'lesson-course-uxui-figma-1-b26',
  downloadTokens: 'lesson-course-uxui-figma-1-b27',
  exercise: 'lesson-course-uxui-figma-1-b28',
  quiz: 'lesson-course-uxui-figma-1-b29',
} as const;

const SHOPAPP_INTERACTIVE_PROTOTYPE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>ShopApp UX/UI Prototype</title>
<style>
  :root {
    --primary: #2563EB;
    --secondary: #7C3AED;
    --success: #16A34A;
    --error: #DC2626;
    --bg: #F8FAFC;
    --surface: #FFFFFF;
    --text: #0F172A;
    --muted: #64748B;
    --border: #E2E8F0;
    --radius-sm: 4px;
    --radius-md: 8px;
    --radius-lg: 16px;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: system-ui, -apple-system, sans-serif;
    background: #0F172A;
    color: var(--text);
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 16px;
    gap: 12px;
  }
  .flow-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    justify-content: center;
    max-width: 420px;
  }
  .flow-btn {
    border: 1px solid #334155;
    background: #1E293B;
    color: #CBD5E1;
    padding: 6px 10px;
    border-radius: 6px;
    font-size: 11px;
    font-weight: 600;
    cursor: pointer;
  }
  .flow-btn.active {
    background: var(--primary);
    border-color: var(--primary);
    color: #fff;
  }
  /* Mobile Frame: 390 x 844 aspect preview */
  .mobile-frame {
    width: 340px;
    min-height: 540px;
    background: var(--bg);
    border-radius: 28px;
    border: 6px solid #1E293B;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.45);
  }
  .app-bar {
    background: var(--surface);
    padding: 14px 16px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-weight: 700;
    font-size: 15px;
  }
  .screen {
    flex: 1;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .btn-primary {
    min-height: 44px;
    padding: 12px 16px;
    border-radius: var(--radius-md);
    background: var(--primary);
    color: #fff;
    border: none;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    width: 100%;
  }
  .btn-secondary {
    min-height: 44px;
    padding: 10px 16px;
    border-radius: var(--radius-md);
    background: var(--surface);
    color: var(--primary);
    border: 1px solid var(--primary);
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    width: 100%;
  }
  .input-field {
    width: 100%;
    min-height: 44px;
    padding: 10px 12px;
    border-radius: var(--radius-md);
    border: 1px solid var(--border);
    font-size: 14px;
  }
  .bottom-nav {
    background: var(--surface);
    border-top: 1px solid var(--border);
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    padding: 8px 4px;
  }
  .nav-item {
    border: none;
    background: transparent;
    color: var(--muted);
    font-size: 11px;
    font-weight: 600;
    padding: 6px 4px;
    cursor: pointer;
  }
  .nav-item.active { color: var(--primary); }
  .price { color: var(--primary); font-weight: 700; font-size: 16px; }
  .muted { color: var(--muted); font-size: 12px; }
  .error-text { color: var(--error); font-size: 12px; font-weight: 600; }
  .success-box {
    background: #DCFCE7;
    color: #166534;
    border-radius: var(--radius-md);
    padding: 12px;
    font-size: 13px;
    font-weight: 600;
  }
</style>
</head>
<body>
  <div class="flow-bar" id="flowBar"></div>
  <div class="mobile-frame">
    <header class="app-bar">
      <span id="screenTitle">ShopApp</span>
      <span class="muted" id="cartBadge">Cart: 0</span>
    </header>
    <main class="screen" id="screenBody"></main>
    <nav class="bottom-nav">
      <button class="nav-item" onclick="go('Home')">Home</button>
      <button class="nav-item" onclick="go('Details')">Details</button>
      <button class="nav-item" onclick="go('Cart')">Cart</button>
      <button class="nav-item" onclick="go('Success')">Orders</button>
    </nav>
  </div>
  <script>
    const screens = ['Splash', 'Onboarding', 'Login', 'Home', 'Details', 'Cart', 'Checkout', 'Success'];
    let current = 'Login';
    let cartQty = 1;
    let loginError = '';

    function go(name) {
      current = name;
      render();
      console.log('Prototype Navigate ->', name);
    }

    function submitLogin() {
      const email = document.getElementById('emailInput')?.value || '';
      if (!email.includes('@')) {
        loginError = 'Please enter a valid email address.';
        render();
        return;
      }
      loginError = '';
      go('Home');
    }

    function render() {
      document.getElementById('flowBar').innerHTML = screens
        .map(s => '<button class="flow-btn ' + (s === current ? 'active' : '') + '" onclick="go(\\'' + s + '\\')">' + s + '</button>')
        .join('');
      document.getElementById('screenTitle').textContent = 'ShopApp · ' + current;
      document.getElementById('cartBadge').textContent = 'Cart: ' + cartQty;

      const body = document.getElementById('screenBody');
      if (current === 'Splash') {
        body.innerHTML = '<div class="card" style="margin:auto;text-align:center;padding:32px 16px;"><h2>ShopApp</h2><p class="muted">Mobile Commerce Design System</p><button class="btn-primary" onclick="go(\\'Onboarding\\')">Continue</button></div>';
      } else if (current === 'Onboarding') {
        body.innerHTML = '<div class="card"><h3>Welcome to ShopApp</h3><p class="muted">Discover curated products with 8pt spacing and accessible tap targets (44px+).</p><button class="btn-primary" onclick="go(\\'Login\\')">Next -> Login</button><button class="btn-secondary" onclick="go(\\'Home\\')">Skip</button></div>';
      } else if (current === 'Login') {
        body.innerHTML = '<div class="card"><h3>Welcome Back!</h3><p class="muted">Sign in to continue shopping</p><label class="muted">Email Address *</label><input id="emailInput" class="input-field" value="sokha@shopapp.dev" /><label class="muted">Password *</label><input type="password" class="input-field" value="••••••••" />' + (loginError ? '<p class="error-text">' + loginError + '</p>' : '') + '<button class="btn-primary" onclick="submitLogin()">LOGIN</button></div>';
      } else if (current === 'Home') {
        body.innerHTML = '<div class="card"><strong>Featured Product</strong><p>Minimalist Wireless Headset</p><span class="price">$25.00</span><span class="muted">Rating: 4.9 / 5</span><button class="btn-primary" onclick="go(\\'Details\\')">View Product Details</button></div><div class="card"><strong>Design Tokens Active</strong><p class="muted">Primary #2563EB · Radius 8px · 8pt Grid</p></div>';
      } else if (current === 'Details') {
        body.innerHTML = '<div class="card"><h3>Minimalist Wireless Headset</h3><p class="muted">Studio acoustics with 30h battery. Ergonomic UI card layout.</p><span class="price">$25.00</span><button class="btn-primary" onclick="cartQty++; go(\\'Cart\\')">Add to Cart</button><button class="btn-secondary" onclick="go(\\'Home\\')">Back to Home</button></div>';
      } else if (current === 'Cart') {
        body.innerHTML = '<div class="card"><h3>Your Cart (' + cartQty + ')</h3><p>Minimalist Wireless Headset × ' + cartQty + '</p><span class="price">Total: $' + (cartQty * 25).toFixed(2) + '</span><button class="btn-primary" onclick="go(\\'Checkout\\')">Proceed to Checkout</button></div>';
      } else if (current === 'Checkout') {
        body.innerHTML = '<div class="card"><h3>Checkout</h3><p class="muted">Delivery: Phnom Penh · Payment: KHQR / Card</p><span class="price">Amount Due: $' + (cartQty * 25).toFixed(2) + '</span><button class="btn-primary" onclick="go(\\'Success\\')">Confirm Order</button></div>';
      } else {
        body.innerHTML = '<div class="success-box">Order Confirmed! Order #SA-2026 placed cleanly.</div><div class="card"><button class="btn-primary" onclick="go(\\'Home\\')">Back to Home</button></div>';
      }
    }

    render();
    console.log('ShopApp Prototype Ready');
  </script>
</body>
</html>`;

export const UXUI_FIGMA_LESSON: Lesson = {
  id: 'lesson-course-uxui-figma-1',
  courseId: 'course-uxui-figma',
  orderIndex: 1,
  title: 'UX/UI Design Structure with Figma (Chapters 1–22)',
  description:
    'Complete 22-chapter UX/UI Design curriculum with Figma: UX vs UI, UCD, User Research, Personas, Journey Maps, IA, User Flows, Visual Hierarchy, Color Palette, Typography, 8-pt Spacing, Figma Interface, Frame vs Group, Constraints, 12-Col Grids, Wireframes, Auto Layout, Components & Variants, Design Systems & Variables, Responsive Design, Prototyping & Smart Animate, WCAG 2.2 Accessibility, Mobile & Web UI Architecture, 10-Phase Workflow, E-Commerce ShopApp Project, File Organization, Developer Handoff, 12 Review Qs & 4 Practical Labs.',
  durationMinutes: 180,
  published: true,
  objectives: [
    'Distinguish UX Design (problem-solving, user flows, research) from UI Design (visual hierarchy, colors, typography, spacing, components)',
    'Master Figma architecture: Frames (390×844) vs Groups, Semantic Layer Naming, Constraints, and 12-column Layout Grids',
    'Build scalable Auto Layout systems (Horizontal/Vertical/Grid, Hug Contents, Fill Container, Fixed Size) and reusable Components with Variants & Properties',
    'Architect Design Systems with Design Tokens, Styles, and Light/Dark Mode Variables, plus Interactive Prototypes using Triggers, Smart Animate, and Overlays',
    'Enforce WCAG 2.2 Accessibility (4.5:1 / 3:1 contrast, 24px min / 44–48px touch targets), complete the 11-screen ShopApp E-Commerce capstone, and prepare Developer Handoff',
  ],
  expectedOutput: 'Primary: #2563EB | Frame: 390x844 | Auto Layout Button Ready',
  commonMistakes: [
    'Designing visuals before running User Research or defining Information Architecture and User Flows',
    'Using generic layer names (Rectangle 1, Frame 4) and hardcoded colors instead of semantic names and Design Tokens/Variables',
    'Overusing Groups instead of Frames with Auto Layout, breaking responsive resizing when copy changes',
    'Ignoring WCAG 2.2 contrast ratios (4.5:1 normal text, 3:1 UI elements) and undersized mobile tap targets (< 44px)',
    'Shipping prototypes without documenting hover, focus, disabled, loading, and error states for Developer Handoff',
  ],
  summary:
    'Across all 22 chapters you progressed from UX Research, Personas, and User Flows through Visual Hierarchy, 8-pt Spacing, Figma Frames, Auto Layout, Component Variants, Design Systems, Responsive Layouts, Prototyping, Accessibility, the ShopApp E-Commerce Mobile App capstone, and Production Developer Handoff.',
  blocks: [
    {
      id: B.overview,
      type: 'info',
      title: 'UX/UI Design (Figma) 22-Chapter Roadmap & Live Testing',
      content: `- **Complete 22-Chapter Coverage:** User Experience & UI foundations, Figma workspace & Auto Layout, Components & Variants, Design Systems & Variables, Responsive UI, Smart Animate Prototyping, WCAG 2.2 Accessibility, Mobile/Website patterns, 10-Phase workflow, the full **ShopApp E-Commerce Mobile App** capstone, Developer Handoff, 12 review checks, and 4 hands-on labs.
- **Test Visually in Three Places:** Click **Run Code** on any interactive HTML/CSS/JS UI block below to render a live sandbox preview directly inside the lesson, open code in the **Playground**, launch visual wireframes inside our built-in **Figma UX/UI Studio**, or build multi-file HTML/CSS/JSON design specs inside **VS Code Workspace**.`,
    },
    {
      id: B.ch1To2Heading,
      type: 'heading',
      title: 'Chapters 1–2: UX vs UI & Core User Experience Principles',
    },
    {
      id: B.ch1To2Guide,
      type: 'paragraph',
      title: '1.1–2.6 UX/UI Foundations, Research Methods, Personas, Journey Map, IA & User Flow',
      content: `### Chapter 1: Introduction to UX/UI Design
UX/UI Design shapes both the **experience** and the **visual interface** of digital products (Mobile Apps, Websites, Desktop software, Dashboards, E-commerce, Banking, Online Learning).
- **UX (User Experience):** Designs the end-to-end journey so users reach goals easily without friction (e.g., finding a product, adding to cart, entering address, paying, confirming order).
- **UI (User Interface):** Designs what users see and interact with—Colors, Typography, Buttons, Icons, Images, Cards, Navigation, Forms, Layout, and Spacing.

| UX Design | UI Design |
|---|---|
| Focuses on experience & usability | Focuses on visual appearance |
| Solves user problems | Arranges interactive screens |
| User Research & User Journey | Color System & Typography |
| Information Architecture & Wireframes | Layout & Visual Design |
| Usability Testing & Interaction Flow | UI Components & Visual Consistency |

### Chapter 2: Core UX Principles
1. **User-Centered Design (UCD):** Understand who users are, their goals, pain points, devices, and tech literacy before drawing pixels.
2. **User Research Methods:** Interviews, Surveys, Observation, and Usability Testing.
3. **User Persona:** Fictional archetype representing target users (e.g., *Sokha, age 25, office worker on Android who needs fast checkout without complex steps*).
4. **User Journey Map:** Maps step-by-step actions, emotions, and friction points from opening the app to completing checkout.
5. **Information Architecture (IA):** Organizes app navigation hierarchically (\`Home\`, \`Search\`, \`Cart\`, \`Orders\`, \`Profile\`).
6. **User Flow:** Maps decision paths including error/retry states (e.g., *Login -> Validate Input -> Invalid: Show Error & Retry / Valid: Dashboard*).`,
    },
    {
      id: B.ch1To2Code,
      type: 'code',
      title: 'Chapters 1–2 Live Example: Interactive UX Login User Flow & Error State Simulation',
      language: 'html',
      content: `<div style="font-family:system-ui,sans-serif;max-width:340px;margin:16px auto;padding:20px;border-radius:12px;border:1px solid #E2E8F0;background:#FFFFFF;color:#0F172A;">
  <h2 style="margin:0 0 4px;font-size:20px;">Welcome Back!</h2>
  <p style="margin:0 0 16px;font-size:13px;color:#64748B;">UX User Flow: Validate Input -> Error or Dashboard</p>
  <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Email Address *</label>
  <input id="uxEmail" value="sokha@example.com" style="width:100%;padding:10px;border:1px solid #CBD5E1;border-radius:8px;margin-bottom:10px;" />
  <label style="display:block;font-size:12px;font-weight:600;margin-bottom:4px;">Password *</label>
  <input id="uxPass" type="password" value="123456" style="width:100%;padding:10px;border:1px solid #CBD5E1;border-radius:8px;margin-bottom:12px;" />
  <button id="uxBtn" style="width:100%;min-height:44px;background:#2563EB;color:#fff;border:none;border-radius:8px;font-weight:600;cursor:pointer;">LOGIN</button>
  <p id="uxResult" style="margin:12px 0 0;font-size:12px;font-weight:600;color:#16A34A;"></p>
</div>
<script>
  document.getElementById('uxBtn').addEventListener('click', function () {
    const email = document.getElementById('uxEmail').value.trim();
    const pass = document.getElementById('uxPass').value.trim();
    const out = document.getElementById('uxResult');
    if (!email.includes('@') || pass.length < 6) {
      out.style.color = '#DC2626';
      out.textContent = 'Invalid Input -> Show Error & Try Again';
    } else {
      out.style.color = '#16A34A';
      out.textContent = 'Valid -> Navigated to Dashboard!';
    }
  });
</script>`,
    },
    {
      id: B.ch3To4Heading,
      type: 'heading',
      title: 'Chapters 3–4: Core UI Principles & Figma Workspace Anatomy',
    },
    {
      id: B.ch3To4Guide,
      type: 'paragraph',
      title: '3.1–4.2 Visual Hierarchy, Color Palette, Typography, 8-pt Spacing & Figma Interface',
      content: `### Chapter 3: Core UI Principles
- **Visual Hierarchy:** Guide the eye with font scale, color contrast, weight, spacing, and placement (*"Welcome Back!"* > *"Sign in"* > primary CTA button > secondary *"Forgot Password?"* link).
- **Color System:** Assign functional roles rather than random colors:
  - \`Primary: #2563EB\` (Trust/CTA) · \`Secondary: #7C3AED\` · \`Success: #16A34A\` · \`Warning: #F59E0B\` · \`Error: #DC2626\`
  - \`Background: #F8FAFC\` · \`Surface: #FFFFFF\` · \`Text Primary: #0F172A\` · \`Text Secondary: #64748B\` · \`Border: #E2E8F0\`
- **Typography Scale:** Display \`40px\`, H1 \`32px\`, H2 \`24px\`, H3 \`20px\`, Body Large \`18px\`, Body \`16px\`, Caption \`12px\`. For Khmer UI, pick fonts with clean glyph shapes, generous line height, and cross-device legibility.
- **8-Point Spacing System:** \`4px, 8px, 16px, 24px, 32px, 40px, 48px, 64px\` for predictable alignment and clean Developer Handoff.
- **Alignment, Contrast & Consistency:** Standardize button heights (\`48px\`), radii (\`8px\`), and form alignment across all screens.

### Chapter 4: Getting to Know Figma
Figma works in browsers and desktop apps with real-time team collaboration. Key interface areas:
1. **Toolbar:** Move, Frame, Shapes, Pen, Text, Hand, Comment tools.
2. **Layers Panel:** Hierarchical element tree (\`Login Screen -> Background, Logo, Heading, Email Field, Password Field, Login Button\`).
3. **Canvas:** Infinite design workspace.
4. **Properties Panel:** Controls Width, Height, Position, Fill, Stroke, Corner Radius, Effects, Typography, Auto Layout, and Constraints.
5. **Pages:** Organizes work cleanly (\`01 - Research\` through \`06 - Design Handoff\`).`,
    },
    {
      id: B.ch3To4Code,
      type: 'code',
      title: 'Chapters 3–4 Live Example: Color Tokens, Typography Scale & 8-pt Spacing Guide',
      language: 'html',
      content: `<section style="font-family:system-ui,sans-serif;background:#F8FAFC;color:#0F172A;padding:16px;border-radius:12px;border:1px solid #E2E8F0;">
  <h2 style="font-size:20px;margin:0 0 12px;">UI Design System Preview (8-pt Spacing)</h2>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:16px;">
    <div style="background:#2563EB;color:#fff;padding:10px;border-radius:8px;font-size:12px;font-weight:600;">Primary #2563EB</div>
    <div style="background:#7C3AED;color:#fff;padding:10px;border-radius:8px;font-size:12px;font-weight:600;">Secondary #7C3AED</div>
    <div style="background:#16A34A;color:#fff;padding:10px;border-radius:8px;font-size:12px;font-weight:600;">Success #16A34A</div>
    <div style="background:#DC2626;color:#fff;padding:10px;border-radius:8px;font-size:12px;font-weight:600;">Error #DC2626</div>
  </div>
  <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:8px;padding:16px;">
    <div style="font-size:32px;font-weight:700;line-height:1.2;">H1 Display 32px</div>
    <div style="font-size:20px;font-weight:600;margin-top:8px;">H3 Section Heading 20px</div>
    <p style="font-size:16px;color:#64748B;margin:8px 0 0;">Body text 16px paired with consistent 8px / 16px / 24px spacing tokens.</p>
  </div>
</section>`,
    },
    {
      id: B.ch5To6Heading,
      type: 'heading',
      title: 'Chapters 5–6: Figma Fundamentals & Wireframing',
    },
    {
      id: B.ch5To6Guide,
      type: 'paragraph',
      title: '5.1–6.4 Frames (390×844) vs Groups, Layer Naming, Constraints, Layout Grids & Wireframes',
      content: `### Chapter 5: Figma Fundamentals
- **Frame vs Group:** A **Frame** (e.g., Mobile Screen \`390 × 844\`, Buttons, Cards, Navigation Bars) supports Auto Layout, Constraints, Layout Grids, and Prototyping. A **Group** simply bundles objects (like \`Social Icon -> Circle + Icon\`) without layout capabilities.
- **Semantic Layer Naming:** Replace \`Rectangle 1 / Frame 4 / Text 12\` with \`Primary Button\`, \`Login Heading\`, \`Email Input\`, \`Profile Avatar\`, \`Product Image\`.
- **Constraints:** Pin elements relative to their parent Frame when resized (\`Left\`, \`Right\`, \`Left and Right\`, \`Center\`, \`Top\`, \`Bottom\`, \`Top and Bottom\`, \`Scale\`).
- **Layout Grid:** Desktop standard example: \`Desktop Width: 1440px | Columns: 12 | Margin: 80px | Gutter: 24px\`.

### Chapter 6: Wireframe Design
- **Low-Fidelity Wireframe:** Simple structural blueprint focusing on hierarchy, layout boxes, navigation, and User Flow before colors or photos.
- **High-Fidelity Wireframe:** Adds real typography, color tokens, spacing, icons, cards, and UI components close to final UI.
- **Why Wireframe First?** Clarifies ideas early, catches usability flaws cheaply, aligns teams, prevents costly visual rework, and validates User Flows.`,
    },
    {
      id: B.ch7To8Heading,
      type: 'heading',
      title: 'Chapters 7–8: Auto Layout, Components, Variants & Properties',
    },
    {
      id: B.ch7To8Guide,
      type: 'paragraph',
      title: '7.1–8.6 Shift+A Auto Layout, Resizing Rules, Main Components, Instances & Variant Matrices',
      content: `### Chapter 7: Auto Layout in Figma (\`Shift + A\`)
Auto Layout lets frames resize automatically as content grows or shrinks:
- **Directions:** \`Horizontal\` (Nav items), \`Vertical\` (Form stack), and \`Grid\` (Card grid).
- **Padding & Spacing:** Internal container spacing (e.g., Button Padding \`16px\` horizontal / \`12px\` vertical, Corner Radius \`8px\`) and gap between items (\`8px\` or \`16px\`).
- **Resizing Rules:**
  - **Hug Contents:** Frame expands/shrinks tightly around child text/icons.
  - **Fill Container:** Child expands to fill parent width (e.g., responsive Input inside a \`360px\` form).
  - **Fixed Size:** Locks exact pixel dimensions (e.g., Icon \`24px × 24px\`).

### Chapter 8: Components & Variants
- **Main Component (\`Ctrl+Alt+K\` / \`Option+Cmd+K\`):** Single source of truth for Buttons, Inputs, Checkboxes, Cards, Modals, and Navigation.
- **Instance:** Linked copy across screens—updating the Main Component propagates changes globally.
- **Variants:** Organize variations cleanly inside one Component Set:
  - *Visual Types:* \`Primary\`, \`Secondary\`, \`Outline\`, \`Danger\`
  - *Interactive States:* \`Default\`, \`Hover\`, \`Pressed\`, \`Disabled\`, \`Loading\`
- **Component Properties:** Expose \`Text\`, \`Boolean\` (e.g., \`Show Icon\`), \`Instance Swap\`, and \`Variant\` controls directly in the Properties panel.`,
    },
    {
      id: B.ch7To8Code,
      type: 'code',
      title: 'Chapters 7–8 Live Example: Auto Layout Button & Variant States in Action',
      language: 'html',
      content: `<div style="font-family:system-ui,sans-serif;background:#FFFFFF;padding:16px;border-radius:12px;border:1px solid #E2E8F0;color:#0F172A;">
  <p style="font-size:13px;font-weight:600;margin:0 0 10px;">Auto Layout Hug Contents + Component Variants</p>
  <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
    <button style="display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:8px;border:none;background:#2563EB;color:#fff;font-weight:600;cursor:pointer;">Primary</button>
    <button style="display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:8px;border:none;background:#7C3AED;color:#fff;font-weight:600;cursor:pointer;">Secondary</button>
    <button style="display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:8px;border:1px solid #2563EB;background:#fff;color:#2563EB;font-weight:600;cursor:pointer;">Outline</button>
    <button style="display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:8px;border:none;background:#DC2626;color:#fff;font-weight:600;cursor:pointer;">Danger</button>
    <button disabled style="display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:8px;border:none;background:#CBD5E1;color:#64748B;font-weight:600;">Disabled</button>
  </div>
</div>`,
    },
    {
      id: B.ch9To10Heading,
      type: 'heading',
      title: 'Chapters 9–10: Design Systems, Variables & Responsive UI Design',
    },
    {
      id: B.ch9To10Guide,
      type: 'paragraph',
      title: '9.1–10.4 Design Tokens, Styles, Light/Dark Variables, Breakpoints & Responsive Principles',
      content: `### Chapter 9: Design System
A Design System unifies product teams with shared Principles, Color/Typography/Spacing/Icon systems, Components, Layout rules, Interaction patterns, and Documentation.
- **Design Tokens:** Named reusable values (\`color.primary = #2563EB\`, \`spacing.2 = 8px\`, \`radius.medium = 8px\`).
- **Styles:** Saved Color Styles, Text Styles (\`Heading/H1\`, \`Body/Regular\`), and Effect Styles (\`Shadow/Medium\`).
- **Figma Variables & Modes:** Support instant theme switching between **Light Mode** (\`Primary #2563EB\`, \`Background #FFFFFF\`) and **Dark Mode** (\`Primary #60A5FA\`, \`Background #0F172A\`), plus spacing, radius, and dimension values.
- **Component Library:** Structured catalog covering Buttons, Inputs, Navigation, Cards, and Feedback (Alerts, Toasts, Modals).

### Chapter 10: Responsive UI Design
Design layouts to adapt smoothly across Mobile, Tablet, Laptop, and Desktop viewports:
- **Sample Breakpoints:** \`Mobile: 0–599px\` · \`Tablet: 600–1023px\` · \`Desktop: 1024px+\` (pick breakpoints according to product content).
- **Desktop vs Mobile Adaptation:** Multi-column sidebar + 2-column card grids collapse cleanly into a top Menu bar + stacked 1-column cards.
- **7 Responsive Rules:** Avoid fixed widths everywhere, use Auto Layout, balance Fill Container & Hug Contents, apply Constraints, check text wrapping, scale images cleanly, and test across multiple viewports before CSS handoff.`,
    },
    {
      id: B.ch9To10Code,
      type: 'code',
      title: 'Chapters 9–10 Live Example: Figma Variables Light/Dark Theme Switcher',
      language: 'html',
      content: `<div id="themeRoot" style="font-family:system-ui,sans-serif;padding:18px;border-radius:12px;border:1px solid #E2E8F0;background:#FFFFFF;color:#0F172A;transition:all .2s;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
    <strong style="font-size:15px;">Design Variables Mode</strong>
    <button id="modeBtn" style="padding:8px 14px;border-radius:8px;border:none;background:#2563EB;color:#fff;font-weight:600;cursor:pointer;">Toggle Dark Mode</button>
  </div>
  <p id="tokenReadout" style="margin:0;font-size:13px;color:#64748B;">Mode: Light | Primary: #2563EB | Background: #FFFFFF</p>
</div>
<script>
  let dark = false;
  document.getElementById('modeBtn').addEventListener('click', function () {
    dark = !dark;
    const root = document.getElementById('themeRoot');
    const readout = document.getElementById('tokenReadout');
    const btn = document.getElementById('modeBtn');
    root.style.background = dark ? '#0F172A' : '#FFFFFF';
    root.style.color = dark ? '#F8FAFC' : '#0F172A';
    root.style.borderColor = dark ? '#334155' : '#E2E8F0';
    btn.style.background = dark ? '#60A5FA' : '#2563EB';
    btn.style.color = dark ? '#0F172A' : '#FFFFFF';
    readout.style.color = dark ? '#94A3B8' : '#64748B';
    readout.textContent = dark
      ? 'Mode: Dark | Primary: #60A5FA | Background: #0F172A'
      : 'Mode: Light | Primary: #2563EB | Background: #FFFFFF';
  });
</script>`,
    },
    {
      id: B.ch11To12Heading,
      type: 'heading',
      title: 'Chapters 11–12: Prototyping & WCAG 2.2 Accessibility',
    },
    {
      id: B.ch11To12Guide,
      type: 'paragraph',
      title: '11.1–12.5 Prototype Triggers, Actions, Smart Animate, Overlays & WCAG 2.2 Standards',
      content: `### Chapter 11: Prototyping in Figma
Prototypes turn static frames into clickable flows (\`Login -> Dashboard -> Profile\`):
- **Triggers:** \`On Click\`, \`On Drag\`, \`While Hovering\`, \`While Pressing\`, \`On Key/Gamepad\`.
- **Actions:** \`Navigate To\`, \`Open Overlay\`, \`Close Overlay\`, \`Back\`, \`Scroll To\`, \`Change To\`.
- **Animations & Smart Animate:** Use \`Instant\`, \`Dissolve\`, \`Smart Animate\`, \`Move In/Out\`, \`Push\`, or \`Slide\`. Matching layer names/hierarchy lets Smart Animate smoothly morph position (e.g., \`X=50 -> X=200\`), size, and opacity.
- **Overlays:** Dialogs, Modals, Dropdowns, Popups, and Menus displayed above active frames.

### Chapter 12: Accessibility in UX/UI
Design inclusive products usable by people with low vision, color blindness, keyboard-only workflows, or screen readers:
- **WCAG 2.2 Color Contrast:** At least **4.5:1** for normal text, **3:1** for large text, and **3:1** for essential UI components/graphics. Never rely on color alone for Error state—pair with Icons and clear helper text.
- **Touch Target Size:** WCAG 2.2 Target Size Minimum is **24 × 24 CSS px** (with specific rules/exceptions), while practical mobile UX recommends **44–48px** or larger tap targets.
- **Typography & Form Accessibility:** Readable font sizes, generous line heights, crisp labels, required (\`*\`) indicators, clear inline error messages, focus rings, and full keyboard navigation.`,
    },
    {
      id: B.ch11To12Code,
      type: 'code',
      title: 'Chapters 11–12 Live Example: Accessible Form Validation & Smart Animate Toggle',
      language: 'html',
      content: `<div style="font-family:system-ui,sans-serif;max-width:360px;background:#FFFFFF;color:#0F172A;padding:18px;border-radius:12px;border:1px solid #E2E8F0;">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
    <span style="font-size:13px;font-weight:700;">WCAG 44px Touch Target Toggle</span>
    <button id="animSwitch" aria-pressed="false" style="width:68px;height:44px;border-radius:999px;border:2px solid #2563EB;background:#DBEAFE;position:relative;cursor:pointer;padding:4px;">
      <span id="animKnob" style="display:block;width:32px;height:32px;border-radius:50%;background:#2563EB;transform:translateX(0);transition:transform .25s ease;"></span>
    </button>
  </div>
  <label for="accEmail" style="display:block;font-size:13px;font-weight:600;margin-bottom:4px;">Email Address <span style="color:#DC2626;">*</span></label>
  <input id="accEmail" type="email" placeholder="user@domain.com" style="width:100%;min-height:44px;padding:10px 12px;border:1px solid #64748B;border-radius:8px;font-size:14px;" />
  <p style="margin:6px 0 0;font-size:12px;color:#475569;">High contrast (>= 4.5:1) label & clear helper message.</p>
</div>
<script>
  let active = false;
  document.getElementById('animSwitch').addEventListener('click', function () {
    active = !active;
    this.setAttribute('aria-pressed', String(active));
    document.getElementById('animKnob').style.transform = active ? 'translateX(24px)' : 'translateX(0)';
  });
</script>`,
    },
    {
      id: B.ch13To15Heading,
      type: 'heading',
      title: 'Chapters 13–15: Mobile App UI, Website UI & Complete 10-Phase Workflow',
    },
    {
      id: B.ch13To15Guide,
      type: 'paragraph',
      title: '13.1–15.10 Mobile/Web Architecture Blueprints & End-to-End 10-Phase Design Process',
      content: `### Chapter 13: Mobile App UI Structure
1. **Splash Screen:** Logo, App Name, Loading Indicator.
2. **Onboarding:** Key value pitch, illustration, \`Next\` & \`Skip\`.
3. **Authentication:** Login, Register, Forgot Password, Verify OTP, Reset Password.
4. **Home Screen:** App Bar, Search Bar, Banner, Categories, Featured Products.
5. **Bottom Navigation:** Essential top-level destinations only (\`Home | Search | Cart | Profile\`).

### Chapter 14: Website UI Structure
- **Header:** Logo, Navigation Links, Search, Login, CTA Button.
- **Hero Section:** Main Headline, Supporting Text, Call-to-Action, Hero Image.
- **Cards:** Grouped Product/Content Card (Image, Title, Description, Price, CTA).
- **Footer:** About, Contact, Privacy Policy, Terms of Service, Social Media, Copyright.

### Chapter 15: Complete 10-Phase UX/UI Design Workflow
1. **Phase 1 — Understand the Problem:** Target users, core pain points, goals, constraints.
2. **Phase 2 — Research:** User Interviews, Surveys, Competitor Analysis, Observation.
3. **Phase 3 — Define:** User Persona, User Needs, Problems, Success Criteria.
4. **Phase 4 — Information Architecture:** Sitemap, Navigation Structure, User Flows.
5. **Phase 5 — Wireframing:** Low-Fidelity skeletons of primary screens.
6. **Phase 6 — UI Design:** Color System, Typography, Layout, Components, Design Tokens.
7. **Phase 7 — Prototyping:** Frame wiring and interactive transitions.
8. **Phase 8 — Usability Testing:** Observe real users completing tasks and locate friction.
9. **Phase 9 — Iteration:** Refine UI/flows based on testing evidence.
10. **Phase 10 — Developer Handoff:** Deliver Final Screens, Tokens, States, Assets, and Responsive notes.`,
    },
    {
      id: B.ch16Heading,
      type: 'heading',
      title: 'Chapter 16: Real Capstone Project — E-Commerce Mobile App (ShopApp)',
    },
    {
      id: B.ch16Guide,
      type: 'paragraph',
      title: '16.1–16.9 ShopApp: 7 Figma Pages, Tokens, Components & 11 Connected Screens',
      content: `- **Project Goal:** Build **ShopApp**, an online store enabling product browsing, search, details, cart additions, checkout, and order history.
- **7 Figma Pages:** \`01 - Research\` -> \`02 - User Flow\` -> \`03 - Wireframes\` -> \`04 - Design System\` -> \`05 - Mobile UI\` -> \`06 - Prototype\` -> \`07 - Developer Handoff\`.
- **Tokens:** Primary \`#2563EB\`, Secondary \`#7C3AED\`, Success \`#16A34A\`, Error \`#DC2626\`, Background \`#F8FAFC\`, Surface \`#FFFFFF\`, Text \`#0F172A\`, Muted \`#64748B\`, Border \`#E2E8F0\`; Display \`32px\` to Caption \`12px\`; Spacing \`4, 8, 12, 16, 24, 32, 40, 48, 64px\`.
- **11 Core Screens:** Splash, Onboarding, Login, Register, Home, Search, Product Details, Cart, Checkout, Order Success, Profile.
- **Interactive User Flow:** Click **Run Code** on the ShopApp prototype right below to test every screen live!`,
    },
    {
      id: B.ch16PrototypeCode,
      type: 'code',
      title: 'Chapter 16 Live Prototype: ShopApp Interactive E-Commerce Flow (HTML/CSS/JS)',
      language: 'html',
      content: SHOPAPP_INTERACTIVE_PROTOTYPE_HTML,
    },
    {
      id: B.ch17To20Heading,
      type: 'heading',
      title: 'Chapters 17–20: File Organization, Developer Handoff, Pitfalls & Roadmap',
    },
    {
      id: B.ch17To20Guide,
      type: 'paragraph',
      title: '17.1–20.6 Naming Conventions, Handoff Specs, 7 Common Mistakes & 6-Level Learning Plan',
      content: `### Chapter 17: Organizing Figma Files Professionally
- **Screen Naming:** \`Mobile / Login\`, \`Mobile / Home\`, \`Mobile / Product Details\`, \`Desktop / Pricing\`.
- **Component Naming:** \`Button/Primary\`, \`Button/Secondary\`, \`Input/Default\`, \`Input/Error\`, \`Card/Product\`, \`Navigation/Bottom\`.
- **Version Log:** Document Version Name (\`Version 1.0\`, \`1.1\`, \`1.2\`), Date, Changes, Designer, and Review Status.

### Chapter 18: Developer Handoff
Deliver unambiguous specs so engineers never guess behavior: Layout (\`390×844\`, \`16px\` horizontal padding, \`24px\` vertical spacing), Colors, Typography, Component States (\`Default\`, \`Hover\`, \`Focus\`, \`Disabled\`, \`Loading\`, \`Error\`), Exported Assets (\`SVG\`, \`PNG\`, \`JPG\`), plus validation & responsive notes.

### Chapter 19: 7 Common Beginner Mistakes
1. Designing before Research -> Research User Needs first.
2. Too many random colors -> Enforce a Color System.
3. Too many fonts -> Lock a Typography Scale.
4. Skipping Auto Layout -> Apply Auto Layout to Buttons, Cards, Forms, Nav.
5. Skipping Components -> Build Main Components & Instances.
6. Ignoring Responsive layouts -> Verify Mobile + Desktop breakpoints.
7. Skipping Usability Testing -> Test prototypes with real users and iterate.

### Chapter 20: 6-Level Career Roadmap & Portfolio
- **Level 1 Foundation** -> **Level 2 Figma Basics** -> **Level 3 Intermediate Figma (Auto Layout/Variants/Variables)** -> **Level 4 UX Process** -> **Level 5 Advanced (Design Systems/Accessibility/Handoff)** -> **Level 6 Portfolio** (E-Commerce App, Banking App, LMS Website, Admin Dashboard, Food Delivery App).`,
    },
    {
      id: B.ch22ExercisesGuide,
      type: 'paragraph',
      title: 'Chapter 22: 4 Hands-On Practical Design Labs & Final Conclusion',
      content: `### Chapter 22 Practical Labs (Design in Figma UX/UI Studio or Test in Workspace)
1. **Exercise 1 — Login Screen:** Logo, Heading, Email Input, Password Input, Login Button, Forgot Password, Register Link using Auto Layout, Color System, Typography, and Button Component.
2. **Exercise 2 — Product Card:** Product Image, Name, Description, Price, Rating, Add to Cart Button as a reusable Auto Layout Component with Variants.
3. **Exercise 3 — ShopApp Mobile App:** Complete Login, Home, Search, Product Details, Cart, Checkout, and Profile with User Flow, Wireframes, Design System, Prototype, and Responsive checks.
4. **Exercise 4 — Design System:** Color Variables, Typography Styles, Spacing Rules, Button/Input/Card/Navigation Components reused across screens.

### Conclusion
Great UX/UI Design is problem-solving, not mere decoration. Combine User Research, Figma Systems (Frames, Auto Layout, Variants, Variables, Prototypes), Accessibility, Usability Testing, and clear Developer Handoff to craft products users love.`,
    },
    {
      id: B.downloadTokens,
      type: 'downloadable',
      title: 'ShopApp Design System Tokens (CSS Variables + Light/Dark Reference)',
      fileName: 'shopapp-design-tokens.css',
      content: `:root {
  --color-primary: #2563EB;
  --color-secondary: #7C3AED;
  --color-success: #16A34A;
  --color-warning: #F59E0B;
  --color-error: #DC2626;
  --color-background: #F8FAFC;
  --color-surface: #FFFFFF;
  --color-text-primary: #0F172A;
  --color-text-muted: #64748B;
  --color-border: #E2E8F0;

  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 16px;
  --spacing-4: 24px;
  --spacing-5: 32px;
  --spacing-6: 40px;
  --spacing-7: 48px;
  --spacing-8: 64px;

  --radius-small: 4px;
  --radius-medium: 8px;
  --radius-large: 16px;
}

[data-theme="dark"] {
  --color-primary: #60A5FA;
  --color-background: #0F172A;
  --color-surface: #1E293B;
  --color-text-primary: #F8FAFC;
  --color-text-muted: #94A3B8;
  --color-border: #334155;
}
`,
    },
    {
      id: B.exercise,
      type: 'exercise',
      title: 'Live UX/UI Coding Exercise: ShopApp Auto Layout Product Card & Login Token Test',
      language: 'html',
      content:
        'Run or customize the live HTML/CSS/JS ShopApp Design Token & Auto Layout card below. Click "Run Code" to inspect the rendered visual preview and console verification output.',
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
    },
    {
      id: B.quiz,
      type: 'quiz',
      title: 'Chapter 21: UX/UI & Figma Knowledge Assessment (12 Questions)',
      questions: [
        {
          question: '1. How do UX and UI differ?',
          options: [
            'UX focuses on the overall experience, flows, and problem-solving; UI focuses on visual presentation and interactive controls',
            'UX picks brand hex codes while UI writes SQL databases',
            'UX is only for websites and UI is only for mobile apps',
            'There is no difference; both mean drawing icons',
          ],
          correctIndex: 0,
          explanation: 'UX solves user workflows and usability; UI shapes colors, typography, spacing, and visual hierarchy.',
        },
        {
          question: '2. What is the main purpose of a User Persona?',
          options: [
            'To represent target users’ goals, pain points, devices, and behaviors so the team designs with empathy',
            'To store encrypted user passwords in Figma',
            'To replace usability testing with guesswork',
            'To export PNG icons automatically',
          ],
          correctIndex: 0,
          explanation: 'A Persona keeps every design decision anchored on real target users such as Sokha.',
        },
        {
          question: '3. What is Information Architecture (IA)?',
          options: [
            'Structuring and organizing an app’s screens, navigation hierarchy, and content clearly',
            'Choosing gradient drop shadows for buttons',
            'Writing server-side API endpoints',
            'Compressing JPEG images for faster download',
          ],
          correctIndex: 0,
          explanation: 'IA organizes sitemaps and navigation (Home, Search, Cart, Orders, Profile) so users always know where features live.',
        },
        {
          question: '4. Why are Wireframes created before high-fidelity visual UI?',
          options: [
            'To align layout, information order, and User Flows cheaply before spending time on final visuals',
            'Because Figma cannot render colors until a wireframe is saved',
            'To skip accessibility checks',
            'To compile TypeScript code automatically',
          ],
          correctIndex: 0,
          explanation: 'Wireframes isolate structure and User Flow early so structural issues are caught before visual polish.',
        },
        {
          question: '5. How does a Frame differ from a Group in Figma?',
          options: [
            'Frames support Auto Layout, Constraints, Layout Grids, and Prototyping, whereas Groups only bundle objects together',
            'Groups can run prototypes and Frames cannot',
            'Frames only hold text layers while Groups only hold images',
            'Groups automatically generate CSS variables',
          ],
          correctIndex: 0,
          explanation: 'Frames act as structural UI containers powering Auto Layout, Constraints, Grids, and Prototype flows.',
        },
        {
          question: '6. How does Auto Layout help UI designers?',
          options: [
            'It automatically adjusts padding, item gaps, and container size when text or child content changes',
            'It randomly selects color palettes on each click',
            'It disables responsive constraints on mobile screens',
            'It converts raster photos into vector Pen paths',
          ],
          correctIndex: 0,
          explanation: 'Auto Layout (Shift + A) lets buttons, cards, and forms hug content or fill containers without manual resizing.',
        },
        {
          question: '7. What is the relationship between a Main Component and an Instance?',
          options: [
            'Main Component is the master blueprint; editing it propagates shared updates to all linked Instances',
            'Instance edits always overwrite every other project in your account',
            'Main Components cannot hold Auto Layout',
            'Instances cannot override text labels',
          ],
          correctIndex: 0,
          explanation: 'Main Components act as reusable UI sources while Instances stay synchronized across screens.',
        },
        {
          question: '8. Why do designers use Variants in Figma Components?',
          options: [
            'To group related component styles and states (Primary/Secondary, Default/Hover/Disabled) in one organized Component Set',
            'To delete unused Figma Pages',
            'To disable keyboard navigation',
            'To bypass the 8-point spacing system',
          ],
          correctIndex: 0,
          explanation: 'Variants keep button types and interactive states selectable cleanly inside one Component Set.',
        },
        {
          question: '9. Which items belong inside a complete Design System?',
          options: [
            'Design Principles, Color/Typography/Spacing tokens, Iconography, Components, Layout Rules, and Documentation',
            'Only a folder of unorganized screenshots',
            'Only raw server logs',
            'Only one splash screen frame',
          ],
          correctIndex: 0,
          explanation: 'Design Systems unify tokens, styles, variables, reusable components, layout standards, and usage docs.',
        },
        {
          question: '10. What benefit does a clickable Figma Prototype provide?',
          options: [
            'It simulates interactive screen transitions, Smart Animate, and overlays for realistic Usability Testing before coding',
            'It replaces backend databases in production',
            'It removes the need for CSS or Flutter code',
            'It locks the canvas to read-only permanently',
          ],
          correctIndex: 0,
          explanation: 'Prototypes validate real user navigation and friction points before Developer Handoff.',
        },
        {
          question: '11. What is Responsive UI Design?',
          options: [
            'Designing layouts, grids, Auto Layout, and breakpoints so interfaces adapt cleanly across Mobile, Tablet, and Desktop screens',
            'Making every frame fixed at 1440px wide',
            'Hiding all navigation links on large screens',
            'Using tiny 8px touch targets on smartphones',
          ],
          correctIndex: 0,
          explanation: 'Responsive UI combines breakpoints, fluid resizing, and constraints so every device displays clearly.',
        },
        {
          question: '12. What key information must be included during Developer Design Handoff?',
          options: [
            'Layout dimensions/spacing, Color & Typography tokens, Component states (Hover/Focus/Disabled/Error), exported assets (SVG/PNG), and behavior notes',
            'Only unlabelled screenshots with no hex values',
            'Only low-fidelity pencil sketches without states',
            'Only Figma account passwords',
          ],
          correctIndex: 0,
          explanation: 'Complete handoff gives developers layout measurements, tokens, all interactive states, assets, and validation/responsive rules.',
        },
      ],
    },
  ],
};

export const UXUI_FIGMA_LESSON_KH = {
  title: 'មេរៀន៖ រចនាសម្ព័ន្ធ UX/UI (Figma) — ជំពូកទី១ ដល់ ២២',
  description:
    'កម្មវិធីសិក្សា UX/UI (Figma) ពេញលេញ ២២ ជំពូក៖ UX vs UI, UCD, User Research, User Persona, User Journey Map, IA, User Flow, Visual Hierarchy, Color Palette, Typography, 8-pt Spacing, Figma Interface, Frame vs Group, Constraints, 12-Col Grid, Wireframes, Auto Layout, Components & Variants, Design System & Variables, Responsive UI, Prototyping & Smart Animate, WCAG 2.2 Accessibility, Mobile & Website Structure, Workflow ១០ ដំណាក់កាល, គម្រោង ShopApp E-Commerce, File Organization, Developer Handoff, សំណួរ ១២ និងលំហាត់អនុវត្ត ៤។',
  objectives: [
    'បែងចែកភាពខុសគ្នារវាង UX Design (ដំណើរការ/បទពិសោធន៍) និង UI Design (ពណ៌/អក្សរ/ប្លង់/Components)',
    'ស្ទាត់ជំនាញមូលដ្ឋានគ្រឹះ Figma៖ Frame (390×844) vs Group, ការដាក់ឈ្មោះ Layer, Constraints និង Layout Grid ១២ ជួរឈរ',
    'ប្រើប្រាស់ Auto Layout (Horizontal/Vertical/Grid, Hug Contents, Fill Container, Fixed Size) និង Components/Variants',
    'បង្កើត Design System (Tokens, Styles, Light/Dark Variables), Interactive Prototyping & Smart Animate និងគោរពស្តង់ដារ WCAG 2.2',
    'សាងសង់គម្រោង ShopApp E-Commerce Mobile App ១១ ផ្ទាំង រៀបចំ Figma File ប្រកបដោយវិជ្ជាជីវៈ និងប្រគល់ Design Handoff ទៅ Developer',
  ],
  commonMistakes: [
    'ចាប់ផ្តើមរចនាដោយមិនធ្វើ User Research ឬរៀបចំ User Flow ជាមុន',
    'ទុកឈ្មោះ Layer ដើម (Rectangle 1, Frame 4) និងប្រើពណ៌ច្រើនពេកដោយគ្មាន Design System / Variables',
    'មិនប្រើ Auto Layout និង Components ធ្វើអោយការកែប្រែ Content ចំណាយពេលច្រើន និងបាត់បង់ភាពស៊ីសង្វាក់គ្នា',
    'មិនគិតពី Responsive Design និងស្តង់ដារ Accessibility (WCAG Contrast 4.5:1 / Touch Target 44–48px)',
    'មិនធ្វើ Usability Testing និងភ្លេចបញ្ជាក់ Hover/Focus/Disabled/Loading/Error States ពេល Design Handoff',
  ],
  summary:
    'ឆ្លងកាត់ទាំង ២២ ជំពូកនេះ អ្នកបានសិក្សាពី UX/UI Design តាំងពី UCD, Research, Personas, IA និង User Flow រហូតដល់ Visual Hierarchy, 8-pt Spacing, Figma Frames, Auto Layout, Components/Variants, Design System, Responsive UI, Prototyping, Accessibility, គម្រោង ShopApp Mobile App និង Developer Handoff។',
  blocks: {
    [B.overview]: {
      title: 'ផែនទីមេរៀន UX/UI Design (Figma) ទាំង ២២ ជំពូក និងការតេស្ត Live Run',
      content: `- **វិសាលភាពពេញលេញ ២២ ជំពូក៖** គ្របដណ្តប់គ្រប់ជំពូក និងឧទាហរណ៍ពី UX/UI, User Research, Color/Typography/8-pt Spacing, Figma Interface, Frame vs Group, Wireframes, Auto Layout, Components & Variants, Design System & Variables, Responsive UI, Prototyping, Accessibility WCAG 2.2, Mobile/Web UI, Workflow ១០ ដំណាក់កាល, គម្រោង **ShopApp E-Commerce**, File Organization, Developer Handoff, សំណួរ ១២ និងលំហាត់ ៤។
- **ការតេស្ត UX/UI ជាក់ស្ដែង៖** ចុច **ដំណើរការកូដ (Run Code)** លើផ្ទាំង HTML/CSS/JS ខាងក្រោមដើម្បីមើលផ្ទាំង UI ពិតភ្លាមៗ ឬបើករចនាដោយផ្ទាល់ក្នុង **កម្មវិធីរចនា UX/UI (Figma)** និង **VS Code Workspace**។`,
    },
    [B.ch1To2Heading]: {
      title: 'ជំពូកទី១–២៖ សេចក្ដីផ្ដើមអំពី UX/UI Design និងគោលការណ៍ស្នូល UX',
    },
    [B.ch1To2Guide]: {
      title: '១.១–២.៦ UX vs UI, User-Centered Design, Research, Persona, Journey Map, IA & User Flow',
      content: `### ជំពូកទី១៖ តើ UX/UI Design ជាអ្វី?
UX/UI Design គឺជាដំណើរការរចនាបទពិសោធន៍ (UX) និងចំណុចប្រទាក់/រូបរាង (UI) នៃផលិតផលឌីជីថល (Mobile App, Website, Desktop, Dashboard, E-commerce, Banking, Online Learning)។
- **UX (User Experience)៖** ផ្ដោតលើបទពិសោធន៍ ដំណើរការស្វែងរក បន្ថែមទៅកន្ត្រក បញ្ចូលអាសយដ្ឋាន បង់ប្រាក់ និងភាពងាយស្រួលប្រើ។
- **UI (User Interface)៖** ផ្ដោតលើ Colors, Typography, Buttons, Icons, Images, Cards, Navigation, Forms, Layout និង Spacing (ឧ. Button ពណ៌ខៀវ, អក្សរស 16px, Radius 8px, Padding 12px)។

| UX Design | UI Design |
|---|---|
| ផ្ដោតលើបទពិសោធន៍ និងដោះស្រាយបញ្ហាអ្នកប្រើ | ផ្ដោតលើរូបរាង និងចំណុចប្រទាក់ |
| User Research & User Journey | Color System & Typography |
| Information Architecture & Wireframe | Layout & Visual Design |
| Usability Testing & Interaction Flow | UI Components & Visual Consistency |

### ជំពូកទី២៖ គោលការណ៍ស្នូលនៃ UX Design
1. **User-Centered Design (UCD)៖** ដាក់អ្នកប្រើប្រាស់ជាចំណុចកណ្ដាល (ឧ. App សម្រាប់មនុស្សចាស់៖ អក្សរធំ ប៊ូតុងធំ ពាក្យសាមញ្ញ សារបញ្ជាក់ច្បាស់)។
2. **User Research៖** Interview, Survey, Observation និង Usability Testing។
3. **User Persona៖** តួអង្គតំណាងអ្នកប្រើ (ឧ. *សុភា អាយុ ២៥ ឆ្នាំ បុគ្គលិកការិយាល័យ ប្រើ Android ចង់ទិញទំនិញលឿន*)។
4. **User Journey Map៖** ជំហាន ១–៥ (បើក App -> ស្វែងរក -> មើលផលិតផល -> បន្ថែមទៅកន្ត្រក -> បង់ប្រាក់) រួមទាំងអារម្មណ៍ និងបញ្ហា។
5. **Information Architecture (IA)៖** រៀបចំរចនាសម្ព័ន្ធ (\`Home\`, \`Search\`, \`Cart\`, \`Orders\`, \`Profile\`)។
6. **User Flow៖** ផ្លូវដំណើរការ រួមទាំង Error Retry (ឧ. *Login -> Validate Input -> Invalid: Show Error & Try Again / Valid: Dashboard*)។`,
    },
    [B.ch1To2Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១–២ Live UI៖ សាកល្បង Login User Flow និង Error Validation',
    },
    [B.ch3To4Heading]: {
      title: 'ជំពូកទី៣–៤៖ គោលការណ៍ស្នូល UI Design និងការស្គាល់ Figma Interface',
    },
    [B.ch3To4Guide]: {
      title: '៣.១–៤.២ Visual Hierarchy, Color Palette, Typography ខ្មែរ, 8-pt Spacing & Figma UI',
      content: `### ជំពូកទី៣៖ គោលការណ៍ស្នូលនៃ UI Design
- **Visual Hierarchy៖** ប្រើទំហំអក្សរ ពណ៌ ទម្ងន់អក្សរ ចន្លោះ និងទីតាំង (ឧ. *Welcome Back!* > *Sign in to continue* > ប៊ូតុង *LOGIN* > តំណ *Forgot Password?*)។
- **Color System៖** \`Primary #2563EB\` (ទំនុកចិត្ត), \`Secondary #7C3AED\`, \`Success #16A34A\`, \`Warning #F59E0B\`, \`Error #DC2626\`, \`Background #F8FAFC\`, \`Surface #FFFFFF\`, \`Text #0F172A\`, \`Secondary Text #64748B\`, \`Border #E2E8F0\`។
- **Typography៖** Display \`40px\`, H1 \`32px\`, H2 \`24px\`, H3 \`20px\`, Body Large \`18px\`, Body \`16px\`, Caption \`12px\`។ សម្រាប់ភាសាខ្មែរ ត្រូវពិនិត្យរូបរាងអក្សរ ចន្លោះបន្ទាត់ និងការអានងាយលើឧបករណ៍ផ្សេងៗ។
- **8-Point Spacing System៖** \`4px, 8px, 16px, 24px, 32px, 40px, 48px, 64px\` និងរក្សា Alignment, Contrast និង Consistency (Primary Button Height \`48px\`, Radius \`8px\`)។

### ជំពូកទី៤៖ ស្គាល់ Figma Interface
១. **Toolbar** (Move, Frame, Shapes, Pen, Text, Hand, Comment) · ២. **Layers Panel** (ស្រទាប់ធាតុ) · ៣. **Canvas** (ផ្ទៃធ្វើការ) · ៤. **Properties Panel** (Width/Height, Fill/Stroke, Radius, Auto Layout, Constraints) · ៥. **Pages** (\`01 - Research\` ដល់ \`06 - Design Handoff\`)។`,
    },
    [B.ch3To4Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៣–៤ Live UI៖ Color Palette, Typography Scale & 8-pt Spacing',
    },
    [B.ch5To6Heading]: {
      title: 'ជំពូកទី៥–៦៖ មូលដ្ឋានគ្រឹះនៃ Figma និង Wireframe Design',
    },
    [B.ch5To6Guide]: {
      title: '៥.១–៦.៤ Frame (390×844) vs Group, Layers, Constraints, Layout Grid & Wireframes',
      content: `### ជំពូកទី៥៖ មូលដ្ឋានគ្រឹះនៃ Figma
- **Frame vs Group៖** **Frame** (ឧ. Mobile \`390 × 844\`, Button, Card, Nav Bar) មាន Auto Layout, Constraints, Layout Grids និង Prototyping ដែល Group ធម្មតាមិនមានដូចគ្នាទាំងអស់ទេ។
- **Layers Naming៖** ដាក់ឈ្មោះមានន័យ (\`Primary Button\`, \`Login Heading\`, \`Email Input\`, \`Profile Avatar\`, \`Product Image\`) ជំនួស \`Rectangle 1 / Frame 4\`។
- **Constraints & Layout Grid៖** Constraints (\`Left\`, \`Right\`, \`Left & Right\`, \`Center\`, \`Top\`, \`Bottom\`, \`Scale\`) និង Website Grid (\`Desktop 1440px | Columns 12 | Margin 80px | Gutter 24px\`)។

### ជំពូកទី៦៖ Wireframe Design
- **Low-Fidelity Wireframe:** គំនូរព្រាងសាមញ្ញផ្ដោតលើទីតាំង លំដាប់ព័ត៌មាន Navigation និង User Flow មុនដាក់ពណ៌។
- **High-Fidelity Wireframe:** មានពណ៌ Font រូបភាព Icons Buttons Cards Spacing និង UI Components ជិតស្មើ UI ចុងក្រោយ។`,
    },
    [B.ch7To8Heading]: {
      title: 'ជំពូកទី៧–៨៖ Auto Layout, Components, Variants និង Component Properties',
    },
    [B.ch7To8Guide]: {
      title: '៧.១–៨.៦ របៀបប្រើ Shift+A Auto Layout, Resizing Rules និង Variants Matrix',
      content: `### ជំពូកទី៧៖ Auto Layout ក្នុង Figma (\`Shift + A\`)
- **Direction៖** \`Horizontal\` (Navigation), \`Vertical\` (Form Stack) និង \`Grid\` (Card Grid)។
- **Padding & Spacing៖** Button Padding (\`Left/Right 16px, Top/Bottom 12px\`) និង Spacing (\`8px / 16px\`)។
- **Resizing៖** **Hug Contents** (រួម/ពង្រីកតាម Content), **Fill Container** (ពង្រីកពេញ Parent Frame), **Fixed Size** (ទំហំថេរ ឧ. Icon \`24×24px\`)។

### ជំពូកទី៨៖ Components និង Variants
- **Main Component (\`Ctrl+Alt+K\` / \`Option+Cmd+K\`) & Instance៖** កែ Main Component ម្ដង ឆ្លុះបញ្ចាំងគ្រប់ Instance ទាំង ២០ ផ្ទាំង។
- **Variants៖** បែងចែក Type (\`Primary\`, \`Secondary\`, \`Outline\`, \`Danger\`) និង State (\`Default\`, \`Hover\`, \`Pressed\`, \`Disabled\`, \`Loading\`)។
- **Component Properties៖** \`Text\`, \`Boolean\` (\`Show Icon: True\`), \`Instance Swap\` និង \`Variant Property\`។`,
    },
    [B.ch7To8Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៧–៨ Live UI៖ Auto Layout Button & Variants គ្រប់ប្រភេទ',
    },
    [B.ch9To10Heading]: {
      title: 'ជំពូកទី៩–១០៖ Design System, Variables និង Responsive UI Design',
    },
    [B.ch9To10Guide]: {
      title: '៩.១–១០.៤ Design Tokens, Styles, Light/Dark Variables, Breakpoints & Responsive UI',
      content: `### ជំពូកទី៩៖ Design System
រួមមាន Design Principles, Color/Typography/Spacing/Icon Systems, Components, Layout Rules, Interaction Patterns និង Documentation៖
- **Design Tokens:** \`color.primary = #2563EB\`, \`spacing.2 = 8px\`, \`radius.medium = 8px\`។
- **Styles & Variables:** Color/Text/Effect Styles និង Variables ដែលប្ដូររវាង **Light Mode** (\`Primary #2563EB, Bg #FFFFFF\`) និង **Dark Mode** (\`Primary #60A5FA, Bg #0F172A\`)។
- **Component Library:** Buttons, Inputs, Navigation, Cards និង Feedback (Alert, Toast, Modal)។

### ជំពូកទី១០៖ Responsive UI Design
- **Breakpoints គំរូ៖** \`Mobile: 0–599px\` · \`Tablet: 600–1023px\` · \`Desktop: 1024px+\`។
- **គោលការណ៍ ៧ ចំណុច៖** កុំប្រើទំហំថេរគ្រប់ធាតុ ប្រើ Auto Layout, Fill Container/Hug Contents, Constraints, ពិនិត្យ Text Wrapping និងតេស្តលើអេក្រង់ច្រើនទំហំ មុនអនុវត្ត CSS/Code ពិតក្នុង Browser។`,
    },
    [B.ch9To10Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី៩–១០ Live UI៖ សាកល្បងប្ដូរ Light/Dark Variables Mode',
    },
    [B.ch11To12Heading]: {
      title: 'ជំពូកទី១១–១២៖ Prototyping, Smart Animate និង Accessibility (WCAG 2.2)',
    },
    [B.ch11To12Guide]: {
      title: '១១.១–១២.៥ Prototype Triggers, Actions, Overlays & WCAG 2.2 Contrast/Touch Target',
      content: `### ជំពូកទី១១៖ Prototyping ក្នុង Figma
- **Triggers:** \`On Click\`, \`On Drag\`, \`While Hovering\`, \`While Pressing\`, \`On Key/Gamepad\`។
- **Actions & Animations:** \`Navigate To\`, \`Open/Close Overlay\`, \`Back\`, \`Scroll To\`, \`Change To\` និង \`Instant / Dissolve / Smart Animate / Move / Push / Slide\`។
- **Overlays:** Dialog, Modal, Dropdown, Popup និង Menu។

### ជំពូកទី១២៖ Accessibility ក្នុង UX/UI (WCAG 2.2)
- **Color Contrast:** អក្សរធម្មតា **4.5:1**, អក្សរធំ **3:1**, UI Components សំខាន់ៗ **3:1** ហើយកុំប្រើពណ៌តែមួយបង្ហាញ Error (បន្ថែម Icon និងសារពន្យល់)។
- **Touch Target:** WCAG 2.2 Target Size (Minimum) **24 × 24 CSS px** និងណែនាំប្រើ **44–48px** លើ Mobile ដើម្បីងាយចុច។
- **Typography & Form Accessibility:** Label ច្បាស់ Required \`*\`, Error Message, Focus State និង Keyboard Navigation។`,
    },
    [B.ch11To12Code]: {
      title: 'ឧទាហរណ៍ជំពូកទី១១–១២ Live UI៖ Accessible 44px Toggle Switch & WCAG Form',
    },
    [B.ch13To15Heading]: {
      title: 'ជំពូកទី១៣–១៥៖ រចនាសម្ព័ន្ធ Mobile App, Website និង Workflow ១០ ដំណាក់កាល',
    },
    [B.ch13To15Guide]: {
      title: '១៣.១–១៥.១០ ផ្ទាំងសំខាន់ Mobile/Website និងដំណើរការរចនា UX/UI ពេញលេញ',
      content: `### ជំពូកទី១៣៖ រចនាសម្ព័ន្ធ UI សម្រាប់ Mobile App
Splash Screen -> Onboarding -> Authentication (Login, Register, Forgot/Reset Password, Verify OTP) -> Main App (Home, Search, Notifications, Profile) -> Bottom Navigation (\`Home | Search | Cart | Profile\`) -> Product/User Details & Settings។

### ជំពូកទី១៤៖ រចនាសម្ព័ន្ធ UI សម្រាប់ Website
Header (Logo, Navigation, Search, Login, CTA) -> Hero Section -> Features/Services/Testimonials/Pricing/FAQ -> Product Cards -> Footer។

### ជំពូកទី១៥៖ Workflow ពេញលេញ ១០ ដំណាក់កាល
១. Understand the Problem -> ២. Research -> ៣. Define -> ៤. Information Architecture -> ៥. Wireframing -> ៦. UI Design -> ៧. Prototyping -> ៨. Usability Testing -> ៩. Iteration -> ១០. Developer Handoff។`,
    },
    [B.ch16Heading]: {
      title: 'ជំពូកទី១៦៖ អនុវត្តគម្រោងពិត — កម្មវិធី E-Commerce Mobile App (ShopApp)',
    },
    [B.ch16Guide]: {
      title: '១៦.១–១៦.៩ ShopApp: Figma 7 Pages, Color/Typography/Spacing, Components & 11 ផ្ទាំង',
      content: `- **គោលដៅ ShopApp៖** មើលផលិតផល ស្វែងរក មើលព័ត៌មាន បន្ថែមទៅកន្ត្រក បញ្ជាទិញ និងមើលប្រវត្តិ។
- **7 Pages៖** \`01 - Research\` -> \`02 - User Flow\` -> \`03 - Wireframes\` -> \`04 - Design System\` -> \`05 - Mobile UI\` -> \`06 - Prototype\` -> \`07 - Developer Handoff\`។
- **11 Screens៖** Splash, Onboarding, Login, Register, Home, Search, Product Details, Cart, Checkout, Order Success, Profile។
- **សាកល្បង Prototype ផ្ទាល់៖** ចុច **Run Code** នៅផ្ទាំងខាងក្រោមដើម្បីតេស្តការចុចផ្លាស់ប្ដូរផ្ទាំង ShopApp ទាំងអស់ជាក់ស្ដែង!`,
    },
    [B.ch16PrototypeCode]: {
      title: 'គម្រោងជំពូកទី១៦ Live Prototype៖ ShopApp Mobile App អាចចុចសាកល្បងគ្រប់ផ្ទាំង',
    },
    [B.ch17To20Heading]: {
      title: 'ជំពូកទី១៧–២០៖ ការរៀបចំ Figma File, Developer Handoff, កំហុស និងផ្លូវរៀន',
    },
    [B.ch17To20Guide]: {
      title: '១៧.១–២០.៦ Naming Convention, Handoff Specs, កំហុសទាំង ៧ និងផ្លូវរៀន ៦ កម្រិត',
      content: `### ជំពូកទី១៧៖ រៀបចំ Figma File ឱ្យមានវិជ្ជាជីវៈ
- **Screen Naming:** \`Mobile / Login\`, \`Mobile / Home\`, \`Desktop / Home\`។
- **Component Naming:** \`Button/Primary\`, \`Input/Default\`, \`Input/Error\`, \`Card/Product\`, \`Navigation/Bottom\`។
- **Version Management:** កត់ត្រា Version 1.0, 1.1, 1.2, កាលបរិច្ឆេទ, ការកែប្រែ, Designer និង Review Status។

### ជំពូកទី១៨៖ Design Handoff ទៅ Developer
ប្រគល់ទិន្នន័យ Layout (\`390×844\`, Padding \`16px\`, Spacing \`24px\`), Color, Typography, Component States (\`Default, Hover, Focus, Disabled, Loading, Error\`), Exported Assets (\`SVG, PNG, JPG\`) និងការពន្យល់ Action / Validation។

### ជំពូកទី១៩៖ កំហុស ៧ ដែលជួបញឹកញាប់
១. រចនាដោយគ្មាន Research · ២. ពណ៌ច្រើនពេក · ៣. Font ច្រើនពេក · ៤. មិនប្រើ Auto Layout · ៥. មិនប្រើ Components · ៦. មិនគិតពី Responsive · ៧. មិនធ្វើ Usability Testing។

### ជំពូកទី២០៖ ផ្លូវរៀន ៦ កម្រិត និង Portfolio
Level 1 Foundation -> Level 2 Figma Basics -> Level 3 Intermediate Figma -> Level 4 UX Process -> Level 5 Advanced Design -> Level 6 Portfolio (E-Commerce App, Banking App, LMS Website, Admin Dashboard, Food Delivery App)។`,
    },
    [B.ch22ExercisesGuide]: {
      title: 'ជំពូកទី២២៖ លំហាត់អនុវត្ត ៤ និងសេចក្ដីសន្និដ្ឋាន',
      content: `### លំហាត់អនុវត្តទាំង ៤ (អាចរចនាក្នុង Figma UX/UI Studio ឬតេស្តកូដក្នុង Workspace)
1. **លំហាត់ទី១៖ បង្កើត Login Screen** (Logo, Heading, Email/Password Inputs, Login Button, Forgot Password, Register Link ដោយប្រើ Auto Layout, Color/Typography System និង Button Component)។
2. **លំហាត់ទី២៖ បង្កើត Product Card** (Image, Name, Description, Price, Rating, Add to Cart Button ជា Component + Variants)។
3. **លំហាត់ទី៣៖ បង្កើត Mobile App** (Login, Home, Search, Product Details, Cart, Checkout, Profile + User Flow, Wireframe, Design System, Prototype, Responsive)។
4. **លំហាត់ទី៤៖ បង្កើត Design System** (Color Variables, Typography Styles, Spacing Rules, Button/Input/Card/Navigation Components)។

### សេចក្ដីសន្និដ្ឋាន
UX/UI Design គឺជាការស្វែងយល់ និងដោះស្រាយបញ្ហាអ្នកប្រើប្រាស់ ដោយរួមបញ្ចូលគោលការណ៍រចនា Figma (Frames, Auto Layout, Components, Variants, Variables, Prototyping, Accessibility) ការធ្វើតេស្តពិត និង Developer Handoff ត្រឹមត្រូវ។`,
    },
    [B.downloadTokens]: {
      title: 'ទាញយកឯកសារ Design System Tokens (CSS Variables Light/Dark Mode)',
    },
    [B.exercise]: {
      title: 'លំហាត់តេស្ត UX/UI Live Preview៖ ShopApp Product Card & Auto Layout Button',
      content:
        'ចុច "ដំណើរការកូដ" ដើម្បីបង្ហាញផ្ទាំង ShopApp Product Card ជាក់ស្ដែងនៅលើ Live Preview ហើយកែប្រែ Design Tokens ឬអត្ថបទតាមចិត្ត។',
    },
    [B.quiz]: {
      title: 'ជំពូកទី២១៖ សំណួរត្រួតពិនិត្យចំណេះដឹងទាំង ១២ សំណួរ',
      questions: [
        {
          question: '១. តើ UX និង UI ខុសគ្នាយ៉ាងដូចម្ដេច?',
          options: [
            'UX ផ្ដោតលើបទពិសោធន៍ ដំណើរការ និងការដោះស្រាយបញ្ហាអ្នកប្រើ ចំណែក UI ផ្ដោតលើរូបរាង និងចំណុចប្រទាក់',
            'UX ប្រើសម្រាប់រើសពណ៌ ឯ UI ប្រើសម្រាប់សរសេរ Database',
            'UX សម្រាប់តែ Website ឯ UI សម្រាប់តែ Mobile App',
            'ទាំងពីរដូចគ្នាទាំងស្រុង គ្មានភាពខុសគ្នាទេ',
          ],
          correctIndex: 0,
          explanation: 'UX ដោះស្រាយបទពិសោធន៍ និងលំហូរប្រើប្រាស់ ចំណែក UI រៀបចំពណ៌ អក្សរ ប៊ូតុង និងប្លង់ស្អាត។',
        },
        {
          question: '២. តើ User Persona មានប្រយោជន៍អ្វី?',
          options: [
            'ជួយឱ្យ Designer យល់ច្បាស់ពីតម្រូវការ គោលដៅ និងបញ្ហារបស់ក្រុមអ្នកប្រើប្រាស់គោលដៅ',
            'ប្រើសម្រាប់រក្សាទុកពាក្យសម្ងាត់អ្នកប្រើក្នុង Figma',
            'ជំនួសការធ្វើ Usability Testing ទាំងស្រុង',
            'ប្រើសម្រាប់បំលែងរូបភាពទៅជា PDF',
          ],
          correctIndex: 0,
          explanation: 'Persona តំណាងឱ្យអ្នកប្រើគោលដៅពិតប្រាកដ (ឧ. សុភា) ដើម្បីរចនាឱ្យត្រូវតម្រូវការ។',
        },
        {
          question: '៣. តើ Information Architecture (IA) គឺជាអ្វី?',
          options: [
            'ការរៀបចំព័ត៌មាន និងមុខងាររបស់កម្មវិធីឱ្យមានរចនាសម្ព័ន្ធច្បាស់លាស់ (ឧ. Home, Search, Cart, Orders, Profile)',
            'ការដាក់ស្រមោល Shadow លើប៊ូតុង',
            'ការសរសេរ Server Backend API',
            'ការបង្រួមទំហំឯកសារ ZIP',
          ],
          correctIndex: 0,
          explanation: 'IA ជួយឱ្យអ្នកប្រើប្រាស់ដឹងច្បាស់ថាមុខងារនីមួយៗស្ថិតនៅទីណាក្នុងកម្មវិធី។',
        },
        {
          question: '៤. តើ Wireframe ប្រើសម្រាប់អ្វី?',
          options: [
            'ព្រាងរចនាសម្ព័ន្ធ ទីតាំងធាតុ Navigation និង User Flow មុនពេលដាក់ពណ៌ និងរចនាលម្អិត',
            'ព្រោះ Figma មិនអាចដាក់ពណ៌បានមុនពេលបង្កើត Wireframe',
            'ដើម្បីរំលងការពិនិត្យ Accessibility',
            'ដើម្បី Compile កូដ TypeScript',
          ],
          correctIndex: 0,
          explanation: 'Wireframe ជួយរកឃើញបញ្ហាប្លង់ និង User Flow បានលឿនមុនពេលចំណាយពេលលើ Visual Design។',
        },
        {
          question: '៥. តើ Frame និង Group ខុសគ្នាយ៉ាងដូចម្ដេច?',
          options: [
            'Frame មាន Auto Layout, Constraints, Layout Grids និង Prototyping ចំណែក Group គ្រាន់តែចង Object ច្រើនជាក្រុមប៉ុណ្ណោះ',
            'Group អាចធ្វើ Prototype បាន ឯ Frame មិនអាចទេ',
            'Frame ផ្ទុកបានតែ Text ចំណែក Group ផ្ទុកបានតែរូបភាព',
            'Group បង្កើត CSS Variables ដោយស្វ័យប្រវត្តិ',
          ],
          correctIndex: 0,
          explanation: 'Frame គឺជា Container ស្នូលក្នុង Figma ដែលគាំទ្រ Auto Layout, Constraints, Grids និង Prototype។',
        },
        {
          question: '៦. តើ Auto Layout ជួយអ្វីខ្លះ?',
          options: [
            'ជួយរៀបចំ Padding ចន្លោះ និងទំហំ Container ដោយស្វ័យប្រវត្តិតាម Content (Hug Contents / Fill Container)',
            'ជ្រើសរើសពណ៌ចៃដន្យរាល់ពេលចុច',
            'បិទមុខងារ Responsive លើទូរស័ព្ទ',
            'បំលែងរូបភាព JPG ទៅជា SVG Vector',
          ],
          correctIndex: 0,
          explanation: 'Auto Layout (Shift + A) ធ្វើឱ្យ Button, Card និង Form រៀបចំទំហំដោយស្វ័យប្រវត្តិពេលកែ Content។',
        },
        {
          question: '៧. តើ Main Component និង Instance ខុសគ្នាយ៉ាងដូចម្ដេច?',
          options: [
            'Main Component ជាប្រភពដើមដែលពេលកែប្រែ ការកែប្រែនឹងឆ្លុះបញ្ចាំងទៅគ្រប់ Instance ដែលភ្ជាប់ជាមួយវា',
            'ការកែ Instance នឹងលុប Main Component ចោល',
            'Main Component មិនអាចប្រើ Auto Layout បានទេ',
            'Instance មិនអាចកែប្រែអក្សរខាងក្នុងបានទេ',
          ],
          correctIndex: 0,
          explanation: 'Main Component ជាគំរូដើម ចំណែក Instance ជាច្បាប់ចម្លងប្រើឡើងវិញលើផ្ទាំងជាច្រើន។',
        },
        {
          question: '៨. តើ Variants ប្រើសម្រាប់អ្វី?',
          options: [
            'រៀបចំ Component ដែលមានរូបរាង ឬ State ខុសគ្នា (Primary/Secondary, Default/Hover/Disabled) ឱ្យនៅក្នុង Component Set តែមួយ',
            'សម្រាប់លុប Pages ដែលមិនប្រើ',
            'សម្រាប់បិទ Keyboard Navigation',
            'សម្រាប់រំលង Spacing System',
          ],
          correctIndex: 0,
          explanation: 'Variants ជួយគ្រប់គ្រងប្រភេទ និងស្ថានភាពទាំងអស់របស់ Component ក្នុងក្រុមតែមួយ។',
        },
        {
          question: '៩. តើ Design System មានធាតុផ្សំអ្វីខ្លះ?',
          options: [
            'Design Principles, Color/Typography/Spacing/Icon Systems, Components, Layout Rules, Interaction Patterns និង Documentation',
            'មានតែរូបភាព Screenshot មួយសន្លឹក',
            'មានតែ Server Log File ប៉ុណ្ណោះ',
            'មានតែ Splash Screen មួយផ្ទាំង',
          ],
          correctIndex: 0,
          explanation: 'Design System រួមបញ្ចូល Tokens, Styles, Variables, Reusable Components និងច្បាប់ស្តង់ដារផលិតផល។',
        },
        {
          question: '១០. តើ Prototype មានប្រយោជន៍អ្វី?',
          options: [
            'ធ្វើឱ្យ Design អាចចុចផ្លាស់ប្ដូរផ្ទាំង ធ្វើ Smart Animate និង Overlays ដើម្បីសាកល្បងដូចកម្មវិធីពិតមុនសរសេរកូដ',
            'ជំនួស Database Server ទាំងស្រុង',
            'មិនចាំបាច់សរសេរកូដ Flutter ឬ HTML/CSS ឡើយ',
            'ចាក់សោ Canvas មិនឱ្យកែប្រែបាន',
          ],
          correctIndex: 0,
          explanation: 'Prototype អនុញ្ញាតឱ្យសាកល្បងលំហូរអន្តរកម្ម និងធ្វើ Usability Testing មុន Developer Handoff។',
        },
        {
          question: '១១. តើ Responsive Design ជាអ្វី?',
          options: [
            'ការរចនា UI ដោយប្រើ Breakpoints, Auto Layout និង Constraints ឱ្យសម្របខ្លួនស្អាតលើ Mobile, Tablet និង Desktop',
            'ការកំណត់ទំហំអេក្រង់ថេរ 1440px គ្រប់ឧបករណ៍',
            'ការលាក់ម៉ឺនុយទាំងអស់លើ Desktop',
            'ការដាក់ប៊ូតុងទំហំតូចក្រោម 12px លើទូរស័ព្ទ',
          ],
          correctIndex: 0,
          explanation: 'Responsive UI ធានាថា Layout ដំណើរការល្អលើគ្រប់ទំហំអេក្រង់។',
        },
        {
          question: '១២. តើ Design Handoff មានព័ត៌មានអ្វីខ្លះ?',
          options: [
            'Layout & Spacing, Color/Typography Tokens, Component States (Hover/Focus/Disabled/Loading/Error), Exported Assets (SVG/PNG) និង Interaction Notes',
            'មានតែ Screenshot ដោយគ្មានលេខពណ៌ ឬទំហំ',
            'មានតែគំនូរព្រាងក្រដាសគ្មាន States',
            'មានតែពាក្យសម្ងាត់ Figma',
          ],
          correctIndex: 0,
          explanation: 'Design Handoff ពេញលេញផ្ដល់ specs ច្បាស់លាស់ដើម្បីឱ្យ Developer សរសេរកូដបានត្រឹមត្រូវដោយមិនបាច់ទាយ។',
        },
      ],
    },
  },
};
