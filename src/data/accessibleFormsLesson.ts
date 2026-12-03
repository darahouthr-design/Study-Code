import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  overview: 'lesson-html5-2-b01',
  ch1Guide: 'lesson-html5-2-b02',
  ch1Code: 'lesson-html5-2-b03',
  ch2Heading: 'lesson-html5-2-b04',
  ch2Guide: 'lesson-html5-2-b05',
  ch2Code: 'lesson-html5-2-b06',
  ch3Heading: 'lesson-html5-2-b07',
  ch3Guide: 'lesson-html5-2-b08',
  ch3InputsCode: 'lesson-html5-2-b09',
  ch3CheckRadioCode: 'lesson-html5-2-b10',
  ch4Heading: 'lesson-html5-2-b11',
  ch4Guide: 'lesson-html5-2-b12',
  ch4Code: 'lesson-html5-2-b13',
  ch5Heading: 'lesson-html5-2-b14',
  ch5Guide: 'lesson-html5-2-b15',
  ch5Code: 'lesson-html5-2-b16',
  ch6Heading: 'lesson-html5-2-b17',
  ch6Guide: 'lesson-html5-2-b18',
  ch7Heading: 'lesson-html5-2-b19',
  ch7Guide: 'lesson-html5-2-b20',
  ch7Code: 'lesson-html5-2-b21',
  ch8Heading: 'lesson-html5-2-b22',
  ch8Guide: 'lesson-html5-2-b23',
  ch8Code: 'lesson-html5-2-b24',
  ch9Heading: 'lesson-html5-2-b25',
  ch9Code: 'lesson-html5-2-b26',
  ch10Heading: 'lesson-html5-2-b27',
  ch10Guide: 'lesson-html5-2-b28',
  ch10Code: 'lesson-html5-2-b29',
  ch11Heading: 'lesson-html5-2-b30',
  ch11Guide: 'lesson-html5-2-b31',
  ch12Heading: 'lesson-html5-2-b32',
  ch12Guide: 'lesson-html5-2-b33',
  ch12Code: 'lesson-html5-2-b34',
  ch13Heading: 'lesson-html5-2-b35',
  ch13HtmlCode: 'lesson-html5-2-b36',
  ch13CssCode: 'lesson-html5-2-b37',
  ch13JsCode: 'lesson-html5-2-b38',
  ch14And15Heading: 'lesson-html5-2-b39',
  ch14And15Guide: 'lesson-html5-2-b40',
  ch16And17Heading: 'lesson-html5-2-b41',
  ch16MistakesWarn: 'lesson-html5-2-b42',
  ch17TestingGuide: 'lesson-html5-2-b43',
  practiceExercise: 'lesson-html5-2-b44',
  practiceQuiz: 'lesson-html5-2-b45',
  ch18Conclusion: 'lesson-html5-2-b46',
} as const;

export const ACCESSIBLE_FORMS_LESSON: Lesson = {
  id: 'lesson-html5-2',
  courseId: 'course-html5-foundations',
  orderIndex: 2,
  title: 'Accessible Forms & Native Validation',
  description:
    'Master Accessible HTML5 Forms, <label> associations, HTML5 input types, <fieldset>/<legend>, ARIA guidance, Native Validation attributes, Constraint Validation API, accessible error messaging, autocomplete tokens, keyboard navigation, and server-side validation architecture.',
  durationMinutes: 75,
  published: true,
  objectives: [
    'Understand HTML Form anatomy and apply the 7 core principles of Accessible Forms (WCAG)',
    'Connect every control cleanly using explicit <label for="...">, implicit nesting, and <fieldset>/<legend>',
    'Choose proper HTML5 input types (text, email, password, number, date, tel, url, search, checkbox, radio) and autocomplete tokens',
    'Guide assistive technologies with Native HTML first, plus aria-label, aria-labelledby, aria-describedby, aria-invalid, and aria-live',
    'Enforce built-in Native Validation attributes (required, minlength, maxlength, min/max, step, pattern, accept)',
    'Build custom accessible validation flows with the Constraint Validation API (checkValidity, reportValidity, setCustomValidity, validity, novalidate)',
    'Style accessible forms (:focus-visible, :user-invalid, :valid, :disabled) and build a complete accessible registration capstone',
    'Combine Client-Side Native + JavaScript validation safely alongside mandatory Server-Side verification',
  ],
  expectedOutput:
    'A complete, keyboard-navigable, screen-reader-friendly registration form combining semantic HTML5 inputs, ARIA error regions, :focus-visible styling, and Constraint Validation API scripts.',
  commonMistakes: [
    'Using placeholder as a replacement for a visible <label> element',
    'Forgetting the name attribute on form controls (causing missing submitted data or broken radio groups)',
    'Omitting type="button" or type="submit" on <button> elements inside forms',
    'Rebuilding buttons with <div role="button"> instead of using a native <button>',
    'Showing generic error colors/icons without clear text linked via aria-describedby and aria-live',
    'Relying solely on client-side HTML/JS validation without enforcing server-side validation',
  ],
  summary:
    'Accessible forms pair clear semantic labels, logical grouping, keyboard-first focus management, standard autocomplete attributes, and native browser validation enhanced with accessible JavaScript error messaging and mandatory server-side verification.',
  blocks: [
    {
      id: BLOCK_IDS.overview,
      type: 'info',
      title: 'Accessible Forms & Native Validation Roadmap',
      content: `- **Scope:** Chapters 1–18 (Form Elements, Labels, Input Types, Fieldset/Legend, ARIA, Native Validation, Constraint Validation API, Accessible Errors, Autocomplete, Keyboard & CSS, Capstone Project, Server-Side Security, Common Mistakes & Testing)
- **Standards:** HTML Living Standard · WCAG 2.2 Accessibility Guidelines
- **Goal:** Build web forms that every user—mouse, keyboard-only, mobile, and screen reader—can understand, complete, and submit reliably.`,
    },
    {
      id: BLOCK_IDS.ch1Guide,
      type: 'explanation',
      title: 'Chapter 1: Intro to Accessible Forms & Native Validation',
      content: `### 1.1 What is an HTML Form?
An **HTML Form** collects user input (registration, login, contact, checkout, search, feedback, or profile updates) and submits it to a server or JavaScript handler.

| Form Element | Role |
|---|---|
| \`<form>\` | Root container wrapping all form controls |
| \`<label>\` | Human-readable caption bound to a control |
| \`<input>\` | Versatile single-line data input control |
| \`<textarea>\` | Multi-line text input box |
| \`<select>\` | Dropdown option list |
| \`<option>\` | Individual selectable choice inside \`<select>\` or \`<datalist>\` |
| \`<optgroup>\` | Logical group of options inside \`<select>\` |
| \`<button>\` | Clickable submit, reset, or action button |
| \`<fieldset>\` | Semantic grouping box for related form controls |
| \`<legend>\` | Caption/title describing a \`<fieldset>\` |
| \`<datalist>\` | Suggested autocomplete options paired with an \`<input>\` |

### 1.2 What makes a Form Accessible? (7 Core Principles)
An **Accessible Form** can be understood, navigated, filled out, and corrected by everyone—including keyboard-only users, people with low vision or blindness using screen readers, people with motor or cognitive disabilities, and mobile users:
1. **Explicit Labels:** Every control has a clear, persistent \`<label>\`.
2. **Logical Structure:** Related fields are grouped sequentially in visual and DOM order.
3. **Keyboard Accessible:** Complete navigation via \`Tab\`, \`Shift+Tab\`, \`Enter\`, \`Space\`, and Arrow keys.
4. **Screen-Reader Support:** Meaningful semantic roles, states, and descriptions.
5. **Clear Error Messages:** Specific instructions telling users what went wrong and how to fix it.
6. **Helpful Instructions:** Hints for format rules (e.g., password length) linked programmatically.
7. **Sufficient Contrast & Focus:** High-contrast borders, text, and unmistakable focus indicators.`,
    },
    {
      id: BLOCK_IDS.ch1Code,
      type: 'code',
      title: '1.1 Basic Semantic <form> Example',
      language: 'html',
      content: `<form action="/submit" method="POST">
  <label for="username">Username</label>
  <input type="text" id="username" name="username" required />

  <label for="email">Email</label>
  <input type="email" id="email" name="email" required />

  <button type="submit">Submit</button>
</form>`,
    },
    {
      id: BLOCK_IDS.ch2Heading,
      type: 'heading',
      title: 'Chapter 2: Proper <label> Usage',
    },
    {
      id: BLOCK_IDS.ch2Guide,
      type: 'explanation',
      title: '2.1–2.4 Explicit Labels, Implicit Nesting & Placeholder Anti-Pattern',
      content: `- **2.1 Why \`<label>\` Matters:** Tells users what data belongs in each field, enlarges the click/tap target (clicking the label focuses the input), and gives screen readers an accessible name.
- **2.2 Explicit Association (Recommended):** Match \`<label for="fieldId">\` directly with \`<input id="fieldId">\`. Keeps styling flexible with CSS Grid/Flexbox.
- **2.3 Implicit Association (Nesting):** Wrap the \`<input>\` inside \`<label>\`—often convenient for checkboxes and radio buttons, though explicit \`for\`/\`id\` remains clearer and more reliable across assistive tools.
- **2.4 Never Replace \`<label>\` with \`placeholder\`:** Placeholders vanish as soon as typing begins, suffer poor contrast, and are not a substitute for an accessible label. Use \`placeholder\` strictly for supplementary format hints alongside a visible \`<label>\`.`,
    },
    {
      id: BLOCK_IDS.ch2Code,
      type: 'code',
      title: '2.2–2.4 Explicit, Implicit & Accessible Placeholder Usage',
      language: 'html',
      content: `<!-- 2.2 Explicit Label (Best Practice) -->
<label for="fullname">Full Name</label>
<input type="text" id="fullname" name="fullname" />

<!-- 2.3 Implicit Label (Nested Control) -->
<label>
  <input type="checkbox" name="remember" />
  Keep me signed in
</label>

<!-- 2.4 WRONG: Placeholder used instead of a <label> -->
<!-- <input type="email" placeholder="Enter your email" /> -->

<!-- 2.4 CORRECT: Visible <label> + brief example placeholder -->
<label for="contact-email">Email Address</label>
<input type="email" id="contact-email" name="email" placeholder="example@gmail.com" />`,
    },
    {
      id: BLOCK_IDS.ch3Heading,
      type: 'heading',
      title: 'Chapter 3: HTML5 Input Types',
    },
    {
      id: BLOCK_IDS.ch3Guide,
      type: 'explanation',
      title: '3.1–3.10 Choosing the Right HTML5 Input Type',
      content: `Choosing semantic input types gives users specialized mobile keyboards, built-in controls, and automatic format validation:

| Input Type | Purpose & Key Notes |
|---|---|
| \`text\` | General single-line text (names, titles) |
| \`email\` | Triggers \`@\` keyboard & basic format check (note: \`a@b\` can pass native check, so enforce stricter domain/server checks too) |
| \`password\` | Masks characters visually on screen (masking is **not** encryption—always send over HTTPS and hash on the server) |
| \`number\` | Numeric spinner with \`min\`, \`max\`, and \`step\` |
| \`date\` | Native calendar date picker |
| \`tel\` | Telephone keypad on mobile; combine with \`pattern\` since phone formats vary globally |
| \`url\` | Full web address with scheme (e.g., \`https://...\`) |
| \`search\` | Search box with quick-clear UX |
| \`checkbox\` | Zero, one, or multiple independent selections |
| \`radio\` | Exactly one selection within a shared \`name\` group (group inside \`<fieldset>\` + \`<legend>\`) |`,
    },
    {
      id: BLOCK_IDS.ch3InputsCode,
      type: 'code',
      title: '3.1–3.8 Common HTML5 Text, Email, Password, Number, Date, Tel, URL & Search Inputs',
      language: 'html',
      content: `<label for="student-name">Student Name</label>
<input type="text" id="student-name" name="studentName" required />

<label for="user-email">Email</label>
<input type="email" id="user-email" name="email" placeholder="dev@studycode.kh" required />

<label for="user-pass">Password</label>
<input type="password" id="user-pass" name="password" minlength="8" required />

<label for="user-age">Age</label>
<input type="number" id="user-age" name="age" min="15" max="100" />

<label for="birth-date">Birth Date</label>
<input type="date" id="birth-date" name="birthDate" />

<label for="user-phone">Phone Number</label>
<input type="tel" id="user-phone" name="phone" pattern="0[0-9]{8,9}" placeholder="012345678" />

<label for="portfolio">Portfolio Website</label>
<input type="url" id="portfolio" name="website" placeholder="https://example.com" />

<label for="course-search">Search Courses</label>
<input type="search" id="course-search" name="q" placeholder="Search HTML, CSS, JS..." />`,
    },
    {
      id: BLOCK_IDS.ch3CheckRadioCode,
      type: 'code',
      title: '3.9–3.10 Checkboxes (Multi-Select) & Radio Buttons (Single-Select with Shared name)',
      language: 'html',
      content: `<!-- 3.9 Checkboxes: users can pick multiple skills -->
<fieldset>
  <legend>Skills You Want to Learn</legend>
  <div>
    <input type="checkbox" id="skill-html" name="skills" value="html" />
    <label for="skill-html">HTML5</label>
  </div>
  <div>
    <input type="checkbox" id="skill-css" name="skills" value="css" />
    <label for="skill-css">CSS3</label>
  </div>
</fieldset>

<!-- 3.10 Radio Buttons: identical name="gender" allows only one choice -->
<fieldset>
  <legend>Gender</legend>
  <div>
    <input type="radio" id="gender-male" name="gender" value="male" required />
    <label for="gender-male">Male</label>
  </div>
  <div>
    <input type="radio" id="gender-female" name="gender" value="female" />
    <label for="gender-female">Female</label>
  </div>
</fieldset>`,
    },
    {
      id: BLOCK_IDS.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: Grouping Controls with <fieldset> & <legend>',
    },
    {
      id: BLOCK_IDS.ch4Guide,
      type: 'explanation',
      title: '4.1–4.2 Four Key Benefits of <fieldset> and <legend>',
      content: `Use \`<fieldset>\` to group related controls (personal information, shipping address, payment method, radio/checkbox sets) and \`<legend>\` as the first child to announce the group's title:
1. **Screen-Reader Context:** Announces the \`<legend>\` title before each option inside the group (e.g., *"Gender, Male, radio button"*).
2. **Clear Visual Hierarchy:** Breaks long forms into digestible thematic sections.
3. **Easier Styling & Maintenance:** Lets CSS target whole sections cleanly and supports disabling an entire group via \`<fieldset disabled>\`.
4. **Logical Data Organization:** Mirrors backend data schemas (account info vs address info).`,
    },
    {
      id: BLOCK_IDS.ch4Code,
      type: 'code',
      title: '4.1–4.2 Grouping Personal Info & Preferences with <fieldset> / <legend>',
      language: 'html',
      content: `<form action="/enroll" method="POST">
  <fieldset>
    <legend>Personal Information</legend>
    <label for="first-name">First Name</label>
    <input type="text" id="first-name" name="firstName" required />

    <label for="last-name">Last Name</label>
    <input type="text" id="last-name" name="lastName" required />
  </fieldset>

  <fieldset>
    <legend>Contact Preferences</legend>
    <input type="radio" id="pref-email" name="contactMethod" value="email" checked />
    <label for="pref-email">Email</label>

    <input type="radio" id="pref-phone" name="contactMethod" value="phone" />
    <label for="pref-phone">Phone</label>
  </fieldset>
</form>`,
    },
    {
      id: BLOCK_IDS.ch5Heading,
      type: 'heading',
      title: 'Chapter 5: User Guidance with ARIA',
    },
    {
      id: BLOCK_IDS.ch5Guide,
      type: 'explanation',
      title: '5.1–5.6 Native HTML First + Essential Form ARIA Attributes',
      content: `### 5.1 Core Rule: Native HTML Before ARIA
Always use native HTML (\`<label>\`, \`<button>\`, \`<fieldset>\`, \`required\`) first. Reach for **ARIA** only to convey dynamic states or extra context that native HTML cannot express alone:

| Attribute | Purpose in Forms |
|---|---|
| \`aria-label\` | Supplies an invisible accessible name when no visible label is practical (e.g., icon-only search button) |
| \`aria-labelledby\` | Points to one or more visible element IDs that act as a control or group's title |
| \`aria-describedby\` | Links helpful format instructions or error messages (\`id\`) to an input so screen readers read them after the label |
| \`aria-invalid="true"\` | Signals to assistive tech that the input currently fails validation |
| \`aria-live="polite"\` | Announces dynamically injected error or success messages without interrupting the user's current sentence |`,
    },
    {
      id: BLOCK_IDS.ch5Code,
      type: 'code',
      title: '5.2–5.6 ARIA Guidance Attributes in Practice',
      language: 'html',
      content: `<!-- 5.2 aria-label for icon-only search button -->
<button type="submit" aria-label="Search courses">🔍</button>

<!-- 5.3 aria-labelledby connecting a custom section heading -->
<h2 id="billing-heading">Billing Details</h2>
<section aria-labelledby="billing-heading">
  <label for="card-zip">Postal Code</label>
  <input type="text" id="card-zip" name="zip" />
</section>

<!-- 5.4 & 5.5 aria-describedby + aria-invalid -->
<label for="pwd">Password</label>
<input
  type="password"
  id="pwd"
  name="password"
  aria-describedby="pwd-hint pwd-error"
  aria-invalid="false"
/>
<small id="pwd-hint">Use at least 8 characters with letters and numbers.</small>

<!-- 5.6 aria-live="polite" announces updates cleanly -->
<p id="pwd-error" role="alert" aria-live="polite"></p>`,
    },
    {
      id: BLOCK_IDS.ch6Heading,
      type: 'heading',
      title: 'Chapter 6: What is Native Validation?',
    },
    {
      id: BLOCK_IDS.ch6Guide,
      type: 'explanation',
      title: '6.1 Native Browser Validation & Its 5 Core Benefits',
      content: `**Native Validation** (HTML5 Constraint Validation) lets the browser verify form fields automatically before submission using declarative HTML attributes—no JavaScript required for baseline checks.

1. **Zero Boilerplate:** Works out of the box with standard attributes like \`required\` and \`type="email"\`.
2. **Instant User Feedback:** Catches empty or malformed inputs immediately before network requests.
3. **Fewer Server Round-Trips:** Stops obviously invalid submissions on the client, saving bandwidth.
4. **Built-In Accessibility Baseline:** Browsers expose validation state and messages directly to assistive technologies and move focus to the first invalid control.
5. **Reduced JS Maintenance:** Eliminates repetitive custom regex code for standard patterns.`,
    },
    {
      id: BLOCK_IDS.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: HTML Validation Attributes',
    },
    {
      id: BLOCK_IDS.ch7Guide,
      type: 'explanation',
      title: '7.1–7.9 Built-In Validation Attributes & Security Caveat',
      content: `| Attribute | Validation Rule | Key Notes |
|---|---|---|
| \`required\` | Field cannot be empty | Works on \`input\`, \`select\`, \`textarea\` |
| \`minlength\` / \`maxlength\` | Minimum / maximum character count | e.g., \`minlength="8"\` for passwords |
| \`min\` / \`max\` | Numeric or date range bounds | Works on \`number\`, \`date\`, \`range\` |
| \`step\` | Allowed numeric increment | e.g., \`step="0.5"\` or \`step="2"\` |
| \`pattern\` | Regular expression matched against full value | Combine with \`title\` to explain format (e.g., \`[A-Z]{3}[0-9]{3}\`: \`ABC123\` valid, \`ab12\` invalid) |
| \`type="email"\` | Email format check | Verify domain syntax + MX/verification on server too |
| \`type="url"\` | Full URL check including protocol | Requires \`http://\` or \`https://\` |
| \`accept\` | Hints allowed file types on \`type="file"\` | e.g., \`accept="image/*"\`—**UI hint only**; always validate MIME/magic bytes on the server! |`,
    },
    {
      id: BLOCK_IDS.ch7Code,
      type: 'code',
      title: '7.1–7.9 Native Validation Attributes & Pattern Example',
      language: 'html',
      content: `<form action="/verify" method="POST">
  <label for="code">Course Code (3 uppercase letters + 3 digits)</label>
  <input
    type="text"
    id="code"
    name="courseCode"
    pattern="[A-Z]{3}[0-9]{3}"
    title="Enter 3 uppercase letters followed by 3 numbers, e.g. WEB101"
    required
  />

  <label for="bio">Short Bio (10–200 chars)</label>
  <textarea id="bio" name="bio" minlength="10" maxlength="200" required></textarea>

  <label for="qty">Quantity (even numbers 2–10)</label>
  <input type="number" id="qty" name="qty" min="2" max="10" step="2" required />

  <label for="avatar">Profile Image</label>
  <input type="file" id="avatar" name="avatar" accept="image/png, image/jpeg" />

  <button type="submit">Save Profile</button>
</form>`,
    },
    {
      id: BLOCK_IDS.ch8Heading,
      type: 'heading',
      title: 'Chapter 8: The Constraint Validation API',
    },
    {
      id: BLOCK_IDS.ch8Guide,
      type: 'explanation',
      title: '8.1–8.5 Methods, ValidityState Properties & novalidate',
      content: `JavaScript interacts directly with HTML5 validation through the **Constraint Validation API**:

### 8.1–8.2 \`checkValidity()\` vs \`reportValidity()\`
| Method | Returns Boolean? | Displays Browser Tooltip UI? | Fires \`invalid\` Event? |
|---|---|---|---|
| \`checkValidity()\` | Yes | No (silent check) | Yes |
| \`reportValidity()\` | Yes | Yes (highlights & focuses invalid field) | Yes |

### 8.3 \`setCustomValidity(message)\`
Sets a custom validation error message. **Crucial:** Call \`input.setCustomValidity('')\` (empty string) as soon as the input becomes valid again—otherwise the field remains permanently invalid!

### 8.4 All 11 \`element.validity\` Properties
| Property | True When... |
|---|---|
| \`valueMissing\` | \`required\` field is empty |
| \`typeMismatch\` | Value breaks \`type="email"\` or \`type="url"\` syntax |
| \`patternMismatch\` | Value fails \`pattern\` regex |
| \`tooShort\` | Shorter than \`minlength\` |
| \`tooLong\` | Longer than \`maxlength\` |
| \`rangeUnderflow\` | Less than \`min\` |
| \`rangeOverflow\` | Greater than \`max\` |
| \`stepMismatch\` | Not divisible by \`step\` |
| \`badInput\` | Browser cannot parse raw input (e.g., letters in \`number\`) |
| \`customError\` | \`setCustomValidity()\` has a non-empty message |
| \`valid\` | **All** constraints pass (\`true\`) |

### 8.5 \`novalidate\`
Adding \`novalidate\` on \`<form novalidate>\` turns off default browser tooltips so you can render consistent, accessible custom error messages across every browser while still calling \`element.validity\` and \`checkValidity()\` in JS.`,
    },
    {
      id: BLOCK_IDS.ch8Code,
      type: 'code',
      title: '8.1–8.5 Constraint Validation API Example',
      language: 'javascript',
      content: `const form = document.querySelector('#signupForm');
const emailInput = document.querySelector('#email');
const confirmInput = document.querySelector('#confirmPassword');
const passwordInput = document.querySelector('#password');

confirmInput.addEventListener('input', () => {
  if (confirmInput.value !== passwordInput.value) {
    confirmInput.setCustomValidity('Passwords do not match.');
  } else {
    // Always reset to empty string when valid!
    confirmInput.setCustomValidity('');
  }
});

form.addEventListener('submit', (event) => {
  if (!emailInput.checkValidity()) {
    event.preventDefault();
    if (emailInput.validity.valueMissing) {
      console.log('Email is required.');
    } else if (emailInput.validity.typeMismatch) {
      console.log('Please enter a valid email address.');
    }
    form.reportValidity();
  }
});`,
    },
    {
      id: BLOCK_IDS.ch9Heading,
      type: 'heading',
      title: 'Chapter 9: Accessible Error Messages',
    },
    {
      id: BLOCK_IDS.ch9Code,
      type: 'code',
      title: '9.1–9.2 Custom Accessible Errors (novalidate + aria-describedby + aria-invalid + aria-live)',
      language: 'html',
      content: `<form id="contactForm" novalidate>
  <div class="field">
    <label for="contact-email">Email Address *</label>
    <input
      type="email"
      id="contact-email"
      name="email"
      required
      aria-describedby="email-error"
    />
    <p id="email-error" class="error-message" aria-live="polite"></p>
  </div>
  <button type="submit">Send Message</button>
</form>

<script>
  const contactForm = document.getElementById('contactForm');
  const emailField = document.getElementById('contact-email');
  const emailError = document.getElementById('email-error');

  contactForm.addEventListener('submit', (e) => {
    if (!emailField.checkValidity()) {
      e.preventDefault();
      emailField.setAttribute('aria-invalid', 'true');
      emailError.textContent = emailField.validity.valueMissing
        ? 'Please enter your email address.'
        : 'Please enter a valid email like student@studycode.kh.';
      emailField.focus();
    } else {
      emailField.setAttribute('aria-invalid', 'false');
      emailError.textContent = '';
    }
  });
</script>`,
    },
    {
      id: BLOCK_IDS.ch10Heading,
      type: 'heading',
      title: 'Chapter 10: autocomplete Tokens for UX & Accessibility',
    },
    {
      id: BLOCK_IDS.ch10Guide,
      type: 'explanation',
      title: '10.1–10.2 Standard HTML autocomplete Tokens (13 Common Values)',
      content: `Using standard \`autocomplete\` values satisfies **WCAG 1.3.5 (Identify Input Purpose)**, reduces typing fatigue, and powers password managers reliably:

| \`autocomplete\` Value | Purpose |
|---|---|
| \`name\` | Full name |
| \`given-name\` | First / given name |
| \`family-name\` | Last / family name |
| \`email\` | Email address |
| \`username\` | Account username |
| \`new-password\` | Password creation / confirmation |
| \`current-password\` | Existing login password |
| \`tel\` | Full telephone number |
| \`street-address\` | Full street address |
| \`address-level2\` | City / district |
| \`postal-code\` | ZIP / postal code |
| \`country-name\` | Country name |
| \`bday\` | Date of birth |`,
    },
    {
      id: BLOCK_IDS.ch10Code,
      type: 'code',
      title: '10.1 Applying autocomplete Attributes in Forms',
      language: 'html',
      content: `<label for="full-name">Full Name</label>
<input type="text" id="full-name" name="name" autocomplete="name" required />

<label for="reg-email">Email</label>
<input type="email" id="reg-email" name="email" autocomplete="email" required />

<label for="reg-tel">Phone</label>
<input type="tel" id="reg-tel" name="phone" autocomplete="tel" />

<label for="new-pass">Create Password</label>
<input type="password" id="new-pass" name="password" autocomplete="new-password" required />`,
    },
    {
      id: BLOCK_IDS.ch11Heading,
      type: 'heading',
      title: 'Chapter 11: Keyboard Accessibility',
    },
    {
      id: BLOCK_IDS.ch11Guide,
      type: 'explanation',
      title: '11.1–11.3 Keyboard Controls, Tab Order & Focus Indicators',
      content: `### 11.1 Essential Keyboard Navigation Keys
| Key | Action |
|---|---|
| \`Tab\` | Moves focus forward to the next interactive control |
| \`Shift + Tab\` | Moves focus backward to the previous interactive control |
| \`Enter\` | Submits a form or activates a focused button/link |
| \`Space\` | Toggles checkboxes and activates focused buttons |
| \`Arrow Keys\` | Switches between radio buttons in a group or options in \`<select>\` |

### 11.2 Natural DOM Tab Order
- Follow visual top-to-bottom / left-to-right order in the HTML DOM.
- **Avoid positive \`tabindex\` values** (\`tabindex="1"\`, \`tabindex="2"\`) because they hijack keyboard flow and disorient users.

### 11.3 Visible Focus Indicators
- Never write \`outline: none;\` without providing a stronger replacement such as \`:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }\`.`,
    },
    {
      id: BLOCK_IDS.ch12Heading,
      type: 'heading',
      title: 'Chapter 12: CSS Styling for Accessible Forms',
    },
    {
      id: BLOCK_IDS.ch12Guide,
      type: 'explanation',
      title: '12.1–12.5 Styling Required Markers, :user-invalid, :valid & :disabled',
      content: `- **12.1 Clean Spacing:** Generous padding, clear label-to-input proximity, and legible font sizes (\`>= 16px\` prevents mobile auto-zoom).
- **12.2 Required Markers (\`*\`):** Style \`.required\` clearly *and* state at the top of the form what \`*\` means (never convey required state by color alone).
- **12.3 \`:invalid\` vs \`:user-invalid\`:** Avoid raw \`:invalid\` alone because it paints empty fields red *before* the user interacts! Prefer modern \`:user-invalid\` (triggers after user interaction) or a JavaScript \`.touched\` / \`.is-invalid\` class.
- **12.4 \`:valid\` & 12.5 \`:disabled\`:** Show subtle positive confirmation for completed fields and lower contrast/cursor feedback on \`:disabled\` controls.`,
    },
    {
      id: BLOCK_IDS.ch12Code,
      type: 'code',
      title: '12.1–12.5 Accessible Form Stylesheet',
      language: 'css',
      content: `.form-note { font-size: 0.9rem; color: #475569; margin-bottom: 1rem; }
.required-star { color: #dc2626; font-weight: 700; }

input, select, textarea {
  width: 100%;
  padding: 0.65rem 0.85rem;
  border: 2px solid #94a3b8;
  border-radius: 0.5rem;
  font-size: 1rem;
}

input:focus-visible, select:focus-visible, textarea:focus-visible, button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
  border-color: #1d4ed8;
}

/* Prefer :user-invalid or .is-invalid over raw :invalid */
input:user-invalid,
input.is-invalid {
  border-color: #dc2626;
  background-color: #fef2f2;
}

input:user-valid,
input.is-valid {
  border-color: #16a34a;
}

input:disabled,
button:disabled {
  background-color: #e2e8f0;
  color: #64748b;
  cursor: not-allowed;
}`,
    },
    {
      id: BLOCK_IDS.ch13Heading,
      type: 'heading',
      title: 'Chapter 13: Capstone Project — Accessible Registration Form',
    },
    {
      id: BLOCK_IDS.ch13HtmlCode,
      type: 'code',
      title: '13.1 Capstone HTML (registerForm with Fieldset, ARIA & Live Status)',
      language: 'html',
      content: `<form id="registerForm" novalidate>
  <h1>Student Registration</h1>
  <p class="form-note">Fields marked with <span class="required-star">*</span> are required.</p>

  <fieldset>
    <legend>Account Details</legend>

    <div class="field">
      <label for="regName">Full Name <span class="required-star">*</span></label>
      <input type="text" id="regName" name="fullName" autocomplete="name" required minlength="2" aria-describedby="regNameError" />
      <p id="regNameError" class="error-text" aria-live="polite"></p>
    </div>

    <div class="field">
      <label for="regEmail">Email <span class="required-star">*</span></label>
      <input type="email" id="regEmail" name="email" autocomplete="email" required aria-describedby="regEmailHint regEmailError" />
      <small id="regEmailHint">Use an active email for course notifications.</small>
      <p id="regEmailError" class="error-text" aria-live="polite"></p>
    </div>

    <div class="field">
      <label for="regPass">Password <span class="required-star">*</span></label>
      <input type="password" id="regPass" name="password" autocomplete="new-password" required minlength="8" aria-describedby="regPassError" />
      <p id="regPassError" class="error-text" aria-live="polite"></p>
    </div>

    <div class="field">
      <label for="regConfirm">Confirm Password <span class="required-star">*</span></label>
      <input type="password" id="regConfirm" name="confirmPassword" autocomplete="new-password" required aria-describedby="regConfirmError" />
      <p id="regConfirmError" class="error-text" aria-live="polite"></p>
    </div>
  </fieldset>

  <button type="submit">Register Account</button>
  <p id="formStatus" class="status-text" role="status" aria-live="polite"></p>
</form>`,
    },
    {
      id: BLOCK_IDS.ch13CssCode,
      type: 'code',
      title: '13.2 Capstone CSS (Accessible Card, Focus Ring & Error States)',
      language: 'css',
      content: `#registerForm {
  max-width: 520px;
  margin: 2rem auto;
  padding: 2rem;
  border-radius: 1rem;
  background: #ffffff;
  color: #0f172a;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
}

fieldset { border: 1px solid #cbd5e1; border-radius: 0.75rem; padding: 1.25rem; margin-bottom: 1.25rem; }
legend { font-weight: 700; padding: 0 0.5rem; }
.field { margin-bottom: 1rem; }
label { display: block; font-weight: 600; margin-bottom: 0.35rem; }
small { display: block; color: #475569; margin-top: 0.25rem; }
.error-text { color: #b91c1c; font-size: 0.875rem; min-height: 1.2em; margin-top: 0.25rem; }
.status-text { margin-top: 1rem; font-weight: 600; color: #15803d; }

button[type="submit"] {
  width: 100%;
  padding: 0.8rem 1.25rem;
  background: #2563eb;
  color: #ffffff;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}`,
    },
    {
      id: BLOCK_IDS.ch13JsCode,
      type: 'code',
      title: '13.3 Capstone JavaScript (8-Step Accessible Validation & Live Password Match)',
      language: 'javascript',
      content: `// Note: Client-side validation improves UX, but production apps MUST re-validate on the server.
const registerForm = document.getElementById('registerForm');
const regName = document.getElementById('regName');
const regEmail = document.getElementById('regEmail');
const regPass = document.getElementById('regPass');
const regConfirm = document.getElementById('regConfirm');
const formStatus = document.getElementById('formStatus');

function setFieldState(input, errorId, message) {
  const errorEl = document.getElementById(errorId);
  if (message) {
    input.setAttribute('aria-invalid', 'true');
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    errorEl.textContent = message;
    return false;
  }
  input.setAttribute('aria-invalid', 'false');
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
  errorEl.textContent = '';
  return true;
}

function validateConfirmPassword() {
  if (regConfirm.value !== regPass.value) {
    regConfirm.setCustomValidity('Passwords do not match.');
  } else {
    regConfirm.setCustomValidity('');
  }
}

regPass.addEventListener('input', validateConfirmPassword);
regConfirm.addEventListener('input', validateConfirmPassword);

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  validateConfirmPassword();

  const checks = [
    setFieldState(regName, 'regNameError', regName.validity.valueMissing ? 'Full name is required.' : regName.validity.tooShort ? 'Name must be at least 2 characters.' : ''),
    setFieldState(regEmail, 'regEmailError', regEmail.validity.valueMissing ? 'Email is required.' : regEmail.validity.typeMismatch ? 'Enter a valid email address.' : ''),
    setFieldState(regPass, 'regPassError', regPass.validity.valueMissing ? 'Password is required.' : regPass.validity.tooShort ? 'Password must be at least 8 characters.' : ''),
    setFieldState(regConfirm, 'regConfirmError', regConfirm.validity.valueMissing ? 'Please confirm your password.' : regConfirm.validity.customError ? regConfirm.validationMessage : ''),
  ];

  const firstInvalid = registerForm.querySelector('[aria-invalid="true"]');
  if (firstInvalid) {
    formStatus.textContent = '';
    firstInvalid.focus();
    return;
  }

  if (checks.every(Boolean)) {
    formStatus.textContent = 'Registration validated successfully! Ready to send securely to the server.';
  }
});`,
    },
    {
      id: BLOCK_IDS.ch14And15Heading,
      type: 'heading',
      title: 'Chapters 14–15: Native vs JavaScript & Server-Side Validation',
    },
    {
      id: BLOCK_IDS.ch14And15Guide,
      type: 'explanation',
      title: '14.1 Native vs JS Validation & 15.1–15.2 Why Server-Side Validation is Mandatory',
      content: `### 14.1 Native Validation vs JavaScript Validation
| Comparison | Native HTML Validation | JavaScript Validation |
|---|---|---|
| Setup Speed | Instant declarative attributes | Requires custom event listeners |
| Custom Error UI | Browser-controlled tooltips | Fully customizable DOM & CSS |
| Cross-Field Checks | Limited (cannot compare two inputs natively) | Full support (e.g., Password === Confirm) |
| Async Checks | Not supported | Supported (e.g., username availability API) |
| Browser Consistency | UI differs across browsers | Uniform UI everywhere |
| Works Without JS? | Yes | No |

**Best Strategy:** Combine Native HTML attributes (baseline fallback + semantics) with \`novalidate\` + JavaScript Constraint Validation API for cohesive, accessible UI.

### 15.1–15.2 Client-Side vs Server-Side Validation
**Never trust front-end validation alone!** Anyone can open DevTools, disable \`required\`, strip \`pattern\`, or send raw HTTP requests via \`curl\`/Postman directly to your backend.

| Aspect | Client-Side (HTML + JS) | Server-Side (Node, PHP, Python, etc.) |
|---|---|---|
| Primary Purpose | Fast UX & immediate accessibility feedback | Security, data integrity, and authorization |
| Can Users Bypass It? | Yes (DevTools, custom HTTP clients) | No (runs on trusted backend) |
| Database / Uniqueness Checks | Only via API calls | Direct secure database queries |`,
    },
    {
      id: BLOCK_IDS.ch16And17Heading,
      type: 'heading',
      title: 'Chapter 16: Six Common Mistakes & Chapter 17: Accessibility Testing',
    },
    {
      id: BLOCK_IDS.ch16MistakesWarn,
      type: 'warning',
      title: '16.1–16.6 Six Common Mistakes to Avoid',
      content: `1. **Placeholder Instead of \`<label>\`:** Disappears on typing and breaks reliable screen-reader labeling.
2. **Missing \`name\` Attribute:** Controls without \`name\` are omitted when submitting \`FormData\`, and radio groups fail to behave as mutually exclusive.
3. **Omitting \`type\` on \`<button>\`:** Inside \`<form>\`, a \`<button>\` defaults to \`type="submit"\`—always specify \`type="submit"\`, \`type="button"\`, or \`type="reset"\` explicitly.
4. **Using \`<div role="button">\` Instead of \`<button>\`:** Loses native \`Tab\` focus, \`Enter\`/\`Space\` activation, and form submission behavior.
5. **Color-Only or Vague Errors:** Turning a border red without readable error text linked via \`aria-describedby\` fails color-blind and screen-reader users.
6. **Trusting Front-End Validation Only:** Skipping server-side validation exposes databases and APIs to malformed or malicious payloads.`,
    },
    {
      id: BLOCK_IDS.ch17TestingGuide,
      type: 'explanation',
      title: '17.1–17.3 Keyboard, Screen Reader & Cross-Browser Testing Checklist',
      content: `### 17.1 6-Step Keyboard-Only Test (No Mouse!)
1. Press \`Tab\` through every field in logical top-to-bottom order.
2. Press \`Shift + Tab\` to verify reverse navigation never gets trapped.
3. Confirm focus rings (\`:focus-visible\`) are unmistakable on every control.
4. Toggle checkboxes with \`Space\` and switch radios with \`Arrow Keys\`.
5. Submit an empty form using \`Enter\` and confirm focus moves to or announces the error clearly.
6. Fix errors and re-submit using only the keyboard.

### 17.2 Screen Reader Checklist (NVDA · JAWS · VoiceOver)
- Does each input announce its exact \`<label>\`, required state, and hint (\`aria-describedby\`)?
- Does every \`<fieldset>\` announce its \`<legend>\` context?
- Are error messages announced politely via \`aria-live="polite"\` and \`aria-invalid="true"\`?

### 17.3 Cross-Browser Verification
Test forms in **Chrome, Firefox, Edge, and Safari** (plus mobile touchscreens) to verify input keyboards, date pickers, \`:user-invalid\` styling, and custom JS feedback.`,
    },
    {
      id: BLOCK_IDS.practiceExercise,
      type: 'exercise',
      title: 'Hands-On Practice: Build an Accessible Student Enrollment Form',
      language: 'html',
      starterCode: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Accessible Enrollment Form</title>
</head>
<body>
  <form id="enrollForm" novalidate>
    <fieldset>
      <legend>Course Enrollment</legend>
      <label for="studentEmail">Email Address *</label>
      <input
        type="email"
        id="studentEmail"
        name="email"
        autocomplete="email"
        required
        aria-describedby="emailHelp emailErr"
      />
      <small id="emailHelp">We will send your course syllabus here.</small>
      <p id="emailErr" aria-live="polite"></p>
      <button type="submit">Enroll Now</button>
    </fieldset>
  </form>
</body>
</html>`,
      expectedOutput: 'Course Enrollment\nEmail Address *\nWe will send your course syllabus here.\nEnroll Now',
      content: `Extend this accessible form by adding a \`Full Name\` text field (\`autocomplete="name"\`, \`minlength="2"\`, \`required\`) and a \`Course Code\` field (\`pattern="[A-Z]{3}[0-9]{3}"\`) paired with explicit \`<label>\`, \`aria-describedby\`, and \`type="submit"\`.`,
    },
    {
      id: BLOCK_IDS.practiceQuiz,
      type: 'quiz',
      title: 'Accessible Forms & Native Validation Quiz (8 Questions)',
      questions: [
        {
          question: '1. Why should placeholder never replace a visible <label> element?',
          options: [
            'Placeholders make forms submit slower',
            'Placeholders disappear when typing begins and do not provide a persistent accessible label',
            'Browsers ignore placeholder text inside <form>',
            'Placeholders prevent autocomplete from working',
          ],
          correctIndex: 1,
          explanation: 'Placeholders vanish as soon as a user types and cannot reliably substitute for an explicit <label>.',
        },
        {
          question: '2. Which attribute links an instruction or error message paragraph directly to an <input> for screen readers?',
          options: ['aria-hidden', 'aria-describedby', 'autocomplete', 'tabindex'],
          correctIndex: 1,
          explanation: 'aria-describedby connects help text or error elements (by ID) so screen readers read them alongside the input.',
        },
        {
          question: '3. What makes a set of radio buttons behave as a mutually exclusive single-choice group?',
          options: [
            'Giving all radio inputs the exact same id',
            'Giving all radio inputs the exact same name attribute inside a <fieldset>/<legend>',
            'Wrapping each radio input inside a separate <form>',
            'Adding placeholder="radio"',
          ],
          correctIndex: 1,
          explanation: 'Sharing the same name attribute groups radio options together so only one value can be selected.',
        },
        {
          question: '4. What MUST you remember after calling input.setCustomValidity("Error message") once the user fixes the value?',
          options: [
            'Nothing, the browser clears it automatically',
            'Call input.setCustomValidity("") with an empty string so the field becomes valid again',
            'Remove the required attribute from HTML',
            'Add tabindex="-1" to the input',
          ],
          correctIndex: 1,
          explanation: 'A field remains invalid (validity.customError = true) until setCustomValidity("") resets it to an empty string.',
        },
        {
          question: '5. How does checkValidity() differ from reportValidity()?',
          options: [
            'checkValidity() validates on the server while reportValidity() runs in CSS',
            'checkValidity() silently returns true/false, whereas reportValidity() also shows the browser validation message and focuses the invalid field',
            'reportValidity() disables all form constraints',
            'There is no difference between them',
          ],
          correctIndex: 1,
          explanation: 'Both return a boolean and fire invalid events, but reportValidity() also triggers native browser UI error reporting.',
        },
        {
          question: '6. Why is :user-invalid (or a JS .is-invalid class) preferred over styling raw :invalid?',
          options: [
            'Raw :invalid only works on checkboxes',
            'Raw :invalid highlights required fields red immediately on page load before the user has typed anything',
            ':user-invalid automatically encrypts passwords',
            ':invalid disables keyboard Tab navigation',
          ],
          correctIndex: 1,
          explanation: ':user-invalid waits until the user interacts with a field before showing error borders, preventing premature red warnings.',
        },
        {
          question: '7. Which autocomplete token is recommended on a registration form field for creating a brand-new password?',
          options: ['current-password', 'new-password', 'username', 'off'],
          correctIndex: 1,
          explanation: 'autocomplete="new-password" signals browsers and password managers to suggest or save a new account password.',
        },
        {
          question: '8. Why is server-side validation mandatory even when HTML5 native validation and JavaScript checks pass?',
          options: [
            'HTML5 validation only works in Firefox',
            'Client-side checks can be bypassed via DevTools or direct HTTP requests, so the server must protect security and data integrity',
            'Server-side validation speeds up CSS rendering',
            'Browsers delete form inputs without server validation',
          ],
          correctIndex: 1,
          explanation: 'Client-side validation enhances UX and accessibility, while server-side validation is the true security boundary.',
        },
      ],
    },
    {
      id: BLOCK_IDS.ch18Conclusion,
      type: 'info',
      title: 'Chapter 18 (Conclusion): 10 Key Takeaways & 12-Skill Competency Map',
      content: `### 10 Key Principles to Remember
1. Pair every input with an explicit \`<label for="...">\`.
2. Group related controls and radio/checkbox sets using \`<fieldset>\` + \`<legend>\`.
3. Select accurate HTML5 \`type\` and \`autocomplete\` attributes.
4. Apply Native HTML before ARIA, then enhance guidance with \`aria-describedby\`, \`aria-invalid\`, and \`aria-live="polite"\`.
5. Use \`required\`, \`minlength\`, \`maxlength\`, \`min\`, \`max\`, \`step\`, and \`pattern\` thoughtfully.
6. Leverage the Constraint Validation API (\`checkValidity\`, \`reportValidity\`, \`setCustomValidity('')\`, \`validity\`, \`novalidate\`).
7. Keep natural DOM \`Tab\` order and crisp \`:focus-visible\` outlines.
8. Prefer \`:user-invalid\` or touched classes so empty forms don't flash red on load.
9. Validate accessibility using keyboard-only navigation, screen readers, and multiple browsers.
10. Always enforce strict validation on the **server side** as well.

### 12-Skill Competency Map
| # | Skill | Mastery Focus |
|---|---|---|
| 1 | Semantic Form Structure | \`<form>\`, \`<label>\`, \`<fieldset>\`, \`<legend>\` |
| 2 | Input Types | Selecting semantic HTML5 input controls |
| 3 | ARIA Guidance | \`aria-label\`, \`aria-labelledby\`, \`aria-describedby\`, \`aria-invalid\`, \`aria-live\` |
| 4 | Native Attributes | \`required\`, length, numeric bounds, \`pattern\`, \`accept\` |
| 5 | Constraint API | \`checkValidity()\`, \`reportValidity()\`, \`setCustomValidity()\`, \`validity\` |
| 6 | Accessible Error UX | Clear messages, focus management, live announcements |
| 7 | Autocomplete | Standard tokens for WCAG 1.3.5 |
| 8 | Keyboard Accessibility | Logical Tab flow & visible focus indicators |
| 9 | Accessible CSS | Required legend, \`:user-invalid\`, \`:valid\`, \`:disabled\` |
| 10 | JS Integration | Live cross-field validation (password confirmation) |
| 11 | Full-Stack Security | Combining client UX with mandatory server-side validation |
| 12 | QA Testing | Keyboard, NVDA/JAWS/VoiceOver, and cross-browser verification |

**Next Step:** Practice building real login, checkout, and survey forms with keyboard-only and screen-reader testing every time you ship UI.`,
    },
  ],
};

export const ACCESSIBLE_FORMS_LESSON_KH = {
  title: 'ទម្រង់ Form Accessible និងការផ្ទៀងផ្ទាត់ដើម (Native Validation)',
  description:
    'ស្វែងយល់ពេញលេញអំពី HTML5 Form Accessibility, ការប្រើ <label>, HTML5 Input Types, <fieldset>/<legend>, ARIA Guidance, Native Validation Attributes, Constraint Validation API, Error Messages ដែលងាយស្រួលប្រើ, autocomplete, Keyboard Accessibility និង Server-Side Validation។',
  objectives: [
    'យល់ច្បាស់ពីរចនាសម្ព័ន្ធ HTML Form និងគោលការណ៍ទាំង ៧ នៃ Accessible Forms',
    'ភ្ជាប់គ្រប់ Control ដោយប្រើ <label for="...">, ការដាក់ Nested និង <fieldset>/<legend> បានត្រឹមត្រូវ',
    'ជ្រើសរើស HTML5 Input Types (text, email, password, number, date, tel, url, search, checkbox, radio) និង autocomplete តាមស្តង់ដារ',
    'ប្រើ Native HTML មុន ARIA និងបន្ថែម aria-label, aria-labelledby, aria-describedby, aria-invalid, aria-live',
    'អនុវត្ត Attributes ផ្ទៀងផ្ទាត់ដើម (required, minlength, maxlength, min/max, step, pattern, accept)',
    'ប្រើប្រាស់ Constraint Validation API (checkValidity, reportValidity, setCustomValidity, validity, novalidate)',
    'រចនា CSS Accessible (:focus-visible, :user-invalid, :valid, :disabled) និងបង្កើតគម្រោង Form ចុះឈ្មោះពេញលេញ',
    'ផ្សំ Client-Side Native + JavaScript Validation ជាមួយ Server-Side Validation ដ៏រឹងមាំ',
  ],
  commonMistakes: [
    'ប្រើ placeholder ជំនួសឱ្យ <label> ដែលមើលឃើញជាប់លាប់',
    'ភ្លេចដាក់ attribute name លើ Form Controls (ធ្វើឱ្យបាត់ទិន្នន័យពេលបញ្ជូន ឬ Radio Button មិនដំណើរការជាក្រុម)',
    'ភ្លេចកំណត់ type="button" ឬ type="submit" លើ <button>',
    'យក <div role="button"> មកជំនួស <button> ពិតប្រាកដ',
    'បង្ហាញពណ៌ក្រហមតែម្នាក់ឯងដោយគ្មានអត្ថបទពន្យល់កំហុសភ្ជាប់នឹង aria-describedby និង aria-live',
    'ទុកចិត្តលើ Client-Side Validation តែម្នាក់ឯងដោយមិនពិនិត្យម្ដងទៀតនៅ Server Side',
  ],
  summary:
    'ទម្រង់ Form Accessible ផ្សំបញ្ចូលគ្នារវាង <label> ច្បាស់លាស់ ការបែងចែកក្រុមដោយ <fieldset>/<legend> លំដាប់ Keyboard ត្រឹមត្រូវ ការណែនាំតាម ARIA និង Native Validation រួមជាមួយការផ្ទៀងផ្ទាត់ខាង Server ជាចាំបាច់។',
  blocks: {
    [BLOCK_IDS.overview]: {
      title: 'ផែនទីសិក្សា៖ ទម្រង់ Form Accessible និង Native Validation',
      content: `- **វិសាលភាព៖** ជំពូកទី១–១៨ (ធាតុ Form, Label, Input Types, Fieldset/Legend, ARIA, Native Validation, Constraint Validation API, Error Messages, Autocomplete, Keyboard & CSS, គម្រោង Capstone, Server-Side Security, កំហុសញឹកញាប់ និងការធ្វើតេស្ត)
- **ស្តង់ដារ៖** HTML Living Standard · គោលការណ៍ WCAG 2.2
- **គោលដៅ៖** បង្កើត Form ដែលអ្នកប្រើគ្រប់រូប (Mouse, Keyboard, ទូរស័ព្ទ និង Screen Reader) អាចបំពេញ និងផ្ញើទិន្នន័យបានយ៉ាងត្រឹមត្រូវ។`,
    },
    [BLOCK_IDS.ch1Guide]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើមអំពី Form Accessible និង Native Validation',
      content: `### ១.១. តើ HTML Form ជាអ្វី?
**HTML Form** គឺជាធាតុសំខាន់សម្រាប់ប្រមូលព័ត៌មានពីអ្នកប្រើប្រាស់ (ចុះឈ្មោះ ចូលគណនី ទំនាក់ទំនង បញ្ជាទិញ ស្វែងរក បង់ប្រាក់ ឬផ្ដល់មតិ) ហើយបញ្ជូនទៅ Server ឬ JavaScript។

| ធាតុ Form | តួនាទី |
|---|---|
| \`<form>\` | ធុងផ្ទុក Form ទាំងមូល |
| \`<label>\` | ស្លាកពិពណ៌នាសម្រាប់ប្រអប់បញ្ចូលទិន្នន័យ |
| \`<input>\` | ធាតុបញ្ចូលទិន្នន័យច្រើនប្រភេទ |
| \`<textarea>\` | ប្រអប់អក្សរច្រើនបន្ទាត់ |
| \`<select>\` | បញ្ជីជម្រើស Dropdown |
| \`<option>\` | ជម្រើសនីមួយៗក្នុង \`<select>\` ឬ \`<datalist>\` |
| \`<optgroup>\` | ក្រុមជម្រើសក្នុង \`<select>\` |
| \`<button>\` | ប៊ូតុងចុចសម្រាប់ Submit, Reset ឬសកម្មភាពផ្សេងៗ |
| \`<fieldset>\` | ស៊ុមបែងចែកក្រុម Fields ដែលពាក់ព័ន្ធគ្នា |
| \`<legend>\` | ចំណងជើងពិពណ៌នាក្រុម \`<fieldset>\` |
| \`<datalist>\` | បញ្ជីណែនាំពាក្យ (Autocomplete Suggestions) សម្រាប់ \`<input>\` |

### ១.២. គោលការណ៍ទាំង ៧ នៃ Accessible Forms
**Accessible Form** អនុញ្ញាតឱ្យមនុស្សគ្រប់គ្នា (អ្នកប្រើ Keyboard, Screen Reader, អ្នកមានបញ្ហាភ្នែក ឬចលនា និងអ្នកប្រើទូរស័ព្ទ) ប្រើប្រាស់បានងាយ៖
1. **មាន Label ច្បាស់លាស់** — គ្រប់ Input ត្រូវមាន \`<label>\` បញ្ជាក់គោលបំណង។
2. **រចនាសម្ព័ន្ធមានលំដាប់** — ដាក់ Fields តាមលំដាប់ត្រឹមត្រូវទាំងភ្នែក និង DOM។
3. **គាំទ្រ Keyboard** — ប្រើ \`Tab\`, \`Shift+Tab\`, \`Enter\`, \`Space\` និង \`Arrow Keys\` បានពេញលេញ។
4. **គាំទ្រ Screen Reader** — មាន Semantic Roles, States និងការពិពណ៌នាច្បាស់។
5. **សារកំហុសច្បាស់លាស់** — ប្រាប់ពីមូលហេតុ និងវិធីកែតម្រូវ។
6. **ការណែនាំជាជំនួយ** — ពន្យល់ទម្រង់ទិន្នន័យដែលត្រូវការ (ឧ. ប្រវែងពាក្យសម្ងាត់)។
7. **កម្រិត Contrast និង Focus Ring ច្បាស់** — ងាយមើលឃើញជានិច្ច។`,
    },
    [BLOCK_IDS.ch1Code]: {
      title: '១.១ ឧទាហរណ៍រចនាសម្ព័ន្ធ <form> មូលដ្ឋាន',
    },
    [BLOCK_IDS.ch2Heading]: {
      title: 'ជំពូកទី២៖ ការប្រើប្រាស់ <label> ឱ្យបានត្រឹមត្រូវ',
    },
    [BLOCK_IDS.ch2Guide]: {
      title: '២.១–២.៤ Explicit Label, Implicit Nesting និងបញ្ហា Placeholder',
      content: `- **២.១ តួនាទី \`<label>\`:** ប្រាប់អ្នកប្រើពីទិន្នន័យត្រូវបញ្ចូល បង្កើនផ្ទៃចុច (ចុចលើ Label ក៏ Focus ចូល Input) និងផ្ដល់ឈ្មោះឱ្យ Screen Reader អាន។
- **២.២ Explicit Label (ណែនាំបំផុត):** ផ្គូផ្គង \`<label for="id">\` ជាមួយ \`<input id="id">\` ងាយស្រួលរចនា CSS Grid/Flexbox។
- **២.៣ Implicit Label (Nesting):** ដាក់ \`<input>\` នៅខាងក្នុង \`<label>\` (ងាយសម្រាប់ Checkbox/Radio តែ Explicit នៅតែច្បាស់ជាង)។
- **២.៤ កុំប្រើ \`placeholder\` ជំនួស \`<label>\`:** ព្រោះ \`placeholder\` រលាយបាត់ពេលចាប់ផ្ដើមវាយអក្សរ និងមានពណ៌ស្រាលពិបាកអាន។ ត្រូវប្រើ \`<label>\` ជានិច្ច ហើយទុក \`placeholder\` សម្រាប់ឧទាហរណ៍ខ្លីប៉ុណ្ណោះ។`,
    },
    [BLOCK_IDS.ch2Code]: {
      title: '២.២–២.៤ ឧទាហរណ៍ Explicit, Implicit និងការប្រើ Placeholder ត្រឹមត្រូវ',
    },
    [BLOCK_IDS.ch3Heading]: {
      title: 'ជំពូកទី៣៖ ប្រភេទ Input ក្នុង HTML5 (HTML5 Input Types)',
    },
    [BLOCK_IDS.ch3Guide]: {
      title: '៣.១–៣.១០ តារាងណែនាំ HTML5 Input Types',
      content: `ការជ្រើសរើស \`type\` ត្រឹមត្រូវជួយបើកក្ដារចុចសមស្របលើទូរស័ព្ទ និងជួយ Browser ផ្ទៀងផ្ទាត់ទម្រង់ទិន្នន័យដោយស្វ័យប្រវត្តិ៖

| Input Type | តួនាទី និងចំណាំសំខាន់ |
|---|---|
| \`text\` | អត្ថបទទូទៅ (ឈ្មោះ ចំណងជើង) |
| \`email\` | បង្ហាញក្ដារចុច \`@\` និងពិនិត្យទម្រង់អ៊ីមែល (ចំណាំ៖ ទម្រង់ខ្លីដូច \`a@b\` អាចឆ្លងកាត់ Native check ដូច្នេះត្រូវពិនិត្យបន្ថែមលើ Server) |
| \`password\` | លាក់តួអក្សរលើអេក្រង់ (**មិនមែនជា Encryption ទេ** — ត្រូវប្រើ HTTPS និង Hash នៅ Server) |
| \`number\` | បញ្ចូលលេខជាមួយ \`min\`, \`max\`, \`step\` |
| \`date\` | ជ្រើសរើសថ្ងៃខែឆ្នាំតាម Calendar Picker |
| \`tel\` | ក្ដារចុចលេខទូរស័ព្ទលើ Mobile (គួរផ្សំជាមួយ \`pattern\` ព្រោះទម្រង់លេខខុសគ្នាតាមប្រទេស) |
| \`url\` | អាសយដ្ឋានគេហទំព័រពេញលេញ (\`https://...\`) |
| \`search\` | ប្រអប់ស្វែងរក |
| \`checkbox\` | ជ្រើសរើសបានច្រើនជម្រើសក្នុងពេលតែមួយ |
| \`radio\` | ជ្រើសរើសបាន**តែមួយ**ក្នុងក្រុមដែលមាន \`name\` ដូចគ្នា (ដាក់ក្នុង \`<fieldset>\` + \`<legend>\`) |`,
    },
    [BLOCK_IDS.ch3InputsCode]: {
      title: '៣.១–៣.៨ ឧទាហរណ៍ Input Types (text, email, password, number, date, tel, url, search)',
    },
    [BLOCK_IDS.ch3CheckRadioCode]: {
      title: '៣.៩–៣.១០ Checkbox (ជ្រើសច្រើន) និង Radio Button (ជ្រើសតែមួយដោយ name ដូចគ្នា)',
    },
    [BLOCK_IDS.ch4Heading]: {
      title: 'ជំពូកទី៤៖ ការរៀបចំក្រុមដោយ <fieldset> និង <legend>',
    },
    [BLOCK_IDS.ch4Guide]: {
      title: '៤.១–៤.២ អត្ថប្រយោជន៍ទាំង ៤ នៃ <fieldset> និង <legend>',
      content: `ប្រើ \`<fieldset>\` សម្រាប់ផ្ដុំ Fields ដែលពាក់ព័ន្ធគ្នា (ព័ត៌មានផ្ទាល់ខ្លួន អាសយដ្ឋាន Radio/Checkbox Group) និង \`<legend>\` ជាកូនដំបូងដើម្បីប្រកាសចំណងជើងក្រុម៖
1. **Screen Reader យល់បរិបទ៖** អានចំណងជើង \`<legend>\` មុនពេលអានជម្រើសនីមួយៗ។
2. **រចនាសម្ព័ន្ធមើលឃើញច្បាស់៖** បំបែក Form វែងៗទៅជាផ្នែកងាយអាន។
3. **ងាយស្រួល CSS និងថែទាំ៖** គ្រប់គ្រងរចនាប័ទ្ម ឬ \`disabled\` ទាំងក្រុមបានភ្លាមៗ។
4. **រៀបចំទិន្នន័យមានរបៀប៖** ស្របតាមរចនាសម្ព័ន្ធទិន្នន័យខាង Backend។`,
    },
    [BLOCK_IDS.ch4Code]: {
      title: '៤.១–៤.២ ឧទាហរណ៍ប្រើ <fieldset> និង <legend>',
    },
    [BLOCK_IDS.ch5Heading]: {
      title: 'ជំពូកទី៥៖ ការណែនាំអ្នកប្រើប្រាស់ដោយ ARIA',
    },
    [BLOCK_IDS.ch5Guide]: {
      title: '៥.១–៥.៦ គោលការណ៍ Native HTML មុន ARIA និង ARIA Attributes សំខាន់ៗ',
      content: `### ៥.១ គោលការណ៍ស្នូល៖ Native HTML មុន ARIA
ត្រូវប្រើ HTML ធម្មតា (\`<label>\`, \`<button>\`, \`<fieldset>\`, \`required\`) ជាមុនសិន។ ប្រើ **ARIA** តែពេលត្រូវបន្ថែមស្ថានភាព ឬការណែនាំពិសេស៖

| Attribute | តួនាទីក្នុង Form |
|---|---|
| \`aria-label\` | កំណត់ឈ្មោះសម្រាប់ Screen Reader ពេលគ្មាន Label មើលឃើញ (ឧ. ប៊ូតុងរូបភាព) |
| \`aria-labelledby\` | ភ្ជាប់ឈ្មោះទៅ ID នៃ Element ចំណងជើងដែលមើលឃើញ |
| \`aria-describedby\` | ភ្ជាប់សេចក្ដីណែនាំ ឬសារកំហុស (\`id\`) ទៅ Input |
| \`aria-invalid="true"\` | ប្រាប់ Screen Reader ថា Input បច្ចុប្បន្នមិនត្រឹមត្រូវ |
| \`aria-live="polite"\` | អានសារកំហុស ឬសារជោគជ័យថ្មីៗដោយគួរសម មិនកាត់ផ្ដាច់ការអានបច្ចុប្បន្ន |`,
    },
    [BLOCK_IDS.ch5Code]: {
      title: '៥.២–៥.៦ ឧទាហរណ៍ប្រើប្រាស់ ARIA Attributes ក្នុង Form',
    },
    [BLOCK_IDS.ch6Heading]: {
      title: 'ជំពូកទី៦៖ តើ Native Validation ជាអ្វី?',
    },
    [BLOCK_IDS.ch6Guide]: {
      title: '៦.១ និយមន័យ និងអត្ថប្រយោជន៍ទាំង ៥ នៃ Native Validation',
      content: `**Native Validation** គឺជាប្រព័ន្ធផ្ទៀងផ្ទាត់ទិន្នន័យដើមរបស់ HTML5 ដែល Browser ធ្វើការត្រួតពិនិត្យដោយស្វ័យប្រវត្តិមុនពេលផ្ញើ Form ដោយមិនចាំបាច់សរសេរ JavaScript សម្រាប់ការពិនិត្យមូលដ្ឋាន។

1. **លឿន និងសាមញ្ញ៖** គ្រាន់តែបន្ថែម Attributes ដូចជា \`required\`, \`type="email"\`។
2. **ផ្ដល់មតិត្រឡប់ភ្លាមៗ៖** ការពារកំហុសមុនពេលបញ្ជូនទិន្នន័យ។
3. **កាត់បន្ថយបន្ទុក Server៖** ទប់ស្កាត់ទិន្នន័យមិនគ្រប់លក្ខណៈតាំងពី Client Side។
4. **គាំទ្រ Accessibility ស្រាប់៖** Browser រាយការណ៍ស្ថានភាពកំហុស និងផ្លាស់ទី Focus ទៅ Input ដែលខុសដោយស្វ័យប្រវត្តិ។
5. **កាត់បន្ថយកូដ JS ដដែលៗ៖** មិនបាច់សរសេរកូដ Regex មូលដ្ឋានឡើងវិញទេ។`,
    },
    [BLOCK_IDS.ch7Heading]: {
      title: 'ជំពូកទី៧៖ HTML Validation Attributes',
    },
    [BLOCK_IDS.ch7Guide]: {
      title: '៧.១–៧.៩ តារាង Attributes ផ្ទៀងផ្ទាត់ និងចំណាំសុវត្ថិភាព',
      content: `| Attribute | លក្ខខណ្ឌផ្ទៀងផ្ទាត់ | ចំណាំសំខាន់ |
|---|---|---|
| \`required\` | ហាមទុកទទេ | ប្រើលើ \`input\`, \`select\`, \`textarea\` |
| \`minlength\` / \`maxlength\` | ចំនួនតួអក្សរអប្បបរមា / អតិបរមា | ឧ. \`minlength="8"\` សម្រាប់ពាក្យសម្ងាត់ |
| \`min\` / \`max\` | តម្លៃលេខ ឬកាលបរិច្ឆេទអប្បបរមា / អតិបរមា | ប្រើលើ \`number\`, \`date\`, \`range\` |
| \`step\` | ជំហានលេខដែលអនុញ្ញាត | ឧ. \`step="0.5"\` ឬ \`step="2"\` |
| \`pattern\` | Regular Expression ផ្ទៀងផ្ទាត់ទម្រង់ | ដាក់ \`title\` ពន្យល់ (ឧ. \`[A-Z]{3}[0-9]{3}\`៖ \`ABC123\` ត្រូវ, \`ab12\` ខុស) |
| \`type="email"\` | ពិនិត្យទម្រង់អ៊ីមែល | ត្រូវផ្ទៀងផ្ទាត់បន្ថែមនៅ Server ផង |
| \`type="url"\` | ពិនិត្យអាសយដ្ឋាន URL ពេញលេញ | ត្រូវមាន \`http://\` ឬ \`https://\` |
| \`accept\` | ណែនាំប្រភេទ File លើ \`type="file"\` | ឧ. \`accept="image/*"\` (**គ្រាន់តែជា UI Hint** — Server ត្រូវពិនិត្យ File ពិតប្រាកដ!) |`,
    },
    [BLOCK_IDS.ch7Code]: {
      title: '៧.១–៧.៩ ឧទាហរណ៍ Validation Attributes និង Pattern [A-Z]{3}[0-9]{3}',
    },
    [BLOCK_IDS.ch8Heading]: {
      title: 'ជំពូកទី៨៖ Constraint Validation API ក្នុង JavaScript',
    },
    [BLOCK_IDS.ch8Guide]: {
      title: '៨.១–៨.៥ checkValidity(), reportValidity(), setCustomValidity(), validity និង novalidate',
      content: `### ៨.១–៨.២ ប្រៀបធៀប \`checkValidity()\` និង \`reportValidity()\`
| Method | ត្រឡប់ Boolean? | បង្ហាញ Tooltip របស់ Browser? | បង្កើត \`invalid\` Event? |
|---|---|---|---|
| \`checkValidity()\` | បាទ/ចាស | ទេ (ពិនិត្យស្ងាត់ៗ) | បាទ/ចាស |
| \`reportValidity()\` | បាទ/ចាស | បាទ/ចាស (បង្ហាញសារ និង Focus Input ខុស) | បាទ/ចាស |

### ៨.៣ \`setCustomValidity(message)\`
កំណត់សារកំហុសផ្ទាល់ខ្លួន។ **ចំណាំសំខាន់បំផុត៖** ត្រូវហៅ \`input.setCustomValidity('')\` (ខ្សែអក្សរទទេ) ភ្លាមនៅពេលទិន្នន័យត្រឹមត្រូវវិញ បើមិនដូច្នេះទេ Form នឹងនៅតែជាប់ Invalid រហូត!

### ៨.៤ លក្ខណៈសម្បត្តិទាំង ១១ នៃ \`element.validity\`
| Property | ពិត (True) នៅពេល... |
|---|---|
| \`valueMissing\` | ប្រអប់ \`required\` នៅទទេ |
| \`typeMismatch\` | ខុសទម្រង់ \`type="email"\` ឬ \`type="url"\` |
| \`patternMismatch\` | ខុសទម្រង់ \`pattern\` |
| \`tooShort\` | ខ្លីជាង \`minlength\` |
| \`tooLong\` | វែងជាង \`maxlength\` |
| \`rangeUnderflow\` | តូចជាង \`min\` |
| \`rangeOverflow\` | ធំជាង \`max\` |
| \`stepMismatch\` | មិនត្រូវតាមជំហាន \`step\` |
| \`badInput\` | Browser មិនអាចបំលែងទិន្នន័យបាន (ឧ. អក្សរក្នុង \`number\`) |
| \`customError\` | មានសារពី \`setCustomValidity()\` |
| \`valid\` | ឆ្លងកាត់លក្ខខណ្ឌ**ទាំងអស់** (\`true\`) |

### ៨.៥ \`novalidate\`
ដាក់ \`<form novalidate>\` ដើម្បីបិទ Tooltip ដើមរបស់ Browser ហើយបង្ហាញសារកំហុស Accessible ផ្ទាល់ខ្លួនស្អាតដូចគ្នាលើគ្រប់ Browser។`,
    },
    [BLOCK_IDS.ch8Code]: {
      title: '៨.១–៨.៥ ឧទាហរណ៍កូដ JS Constraint Validation API',
    },
    [BLOCK_IDS.ch9Heading]: {
      title: 'ជំពូកទី៩៖ ការបង្ហាញសារកំហុស Accessible Error Messages',
    },
    [BLOCK_IDS.ch9Code]: {
      title: '៩.១–៩.២ សារកំហុសជាមួយ novalidate, aria-describedby, aria-invalid និង aria-live',
    },
    [BLOCK_IDS.ch10Heading]: {
      title: 'ជំពូកទី១០៖ ការប្រើប្រាស់ autocomplete តាមស្តង់ដារ',
    },
    [BLOCK_IDS.ch10Guide]: {
      title: '១០.១–១០.២ តារាងតម្លៃ autocomplete ស្តង់ដារទាំង ១៣',
      content: `ការប្រើ \`autocomplete\` ត្រឹមត្រូវជួយគាំទ្រ **WCAG 1.3.5** កាត់បន្ថយការវាយអក្សរដដែលៗ និងជួយ Password Manager ដំណើរការល្អ៖

| តម្លៃ \`autocomplete\` | តួនាទី |
|---|---|
| \`name\` | ឈ្មោះពេញ |
| \`given-name\` | នាមខ្លួន (First Name) |
| \`family-name\` | នាមត្រកូល (Last Name) |
| \`email\` | អ៊ីមែល |
| \`username\` | ឈ្មោះគណនី (Username) |
| \`new-password\` | បង្កើតពាក្យសម្ងាត់ថ្មី |
| \`current-password\` | ពាក្យសម្ងាត់បច្ចុប្បន្នសម្រាប់ Login |
| \`tel\` | លេខទូរស័ព្ទពេញ |
| \`street-address\` | អាសយដ្ឋានផ្លូវ/ផ្ទះ |
| \`address-level2\` | ទីក្រុង / ខណ្ឌ / ស្រុក |
| \`postal-code\` | លេខកូដប្រៃសណីយ៍ |
| \`country-name\` | ឈ្មោះប្រទេស |
| \`bday\` | ថ្ងៃខែឆ្នាំកំណើត |`,
    },
    [BLOCK_IDS.ch10Code]: {
      title: '១០.១ ឧទាហរណ៍ដាក់ autocomplete ក្នុង Form',
    },
    [BLOCK_IDS.ch11Heading]: {
      title: 'ជំពូកទី១១៖ ភាពងាយស្រួលប្រើប្រាស់ដោយ Keyboard (Keyboard Accessibility)',
    },
    [BLOCK_IDS.ch11Guide]: {
      title: '១១.១–១១.៣ ប៊ូតុង Keyboard លំដាប់ Tab និង Focus Indicator',
      content: `### ១១.១ គ្រាប់ចុចសំខាន់ៗសម្រាប់ Form
| គ្រាប់ចុច | តួនាទី |
|---|---|
| \`Tab\` | ផ្លាស់ទី Focus ទៅ Field បន្ទាប់ |
| \`Shift + Tab\` | ត្រឡប់ Focus ទៅ Field មុន |
| \`Enter\` | បញ្ជូន Form ឬចុច Button / Link |
| \`Space\` | គូស Checkbox ឬចុច Button |
| \`Arrow Keys\` | ផ្លាស់ទីក្នុង Radio Group ឬ \`<select>\` |

### ១១.២ លំដាប់ Tab ធម្មជាតិ
- រៀបចំ DOM HTML ពីលើចុះក្រោមស្របតាមភ្នែកមើលឃើញ។
- **ជៀសវាង \`tabindex\` វិជ្ជមាន** (\`tabindex="1"\`, \`tabindex="2"\`) ព្រោះវាធ្វើឱ្យខូចលំដាប់រំកិល Keyboard។

### ១១.៣ សញ្ញា Focus មើលឃើញច្បាស់
- កុំលុប \`outline: none;\` ដោយគ្មានការរចនាជំនួស! ប្រើ \`:focus-visible { outline: 3px solid #2563eb; outline-offset: 2px; }\`។`,
    },
    [BLOCK_IDS.ch12Heading]: {
      title: 'ជំពូកទី១២៖ ការរចនា CSS សម្រាប់ Accessible Forms',
    },
    [BLOCK_IDS.ch12Guide]: {
      title: '១២.១–១២.៥ សញ្ញា *, :user-invalid, :valid និង :disabled',
      content: `- **១២.១ គម្លាត និងទំហំអក្សរ៖** រក្សាគម្លាតស្អាត និងទំហំអក្សរ \`>= 16px\` ដើម្បីកុំឱ្យទូរស័ព្ទ Zoom ដោយស្វ័យប្រវត្តិ។
- **១២.២ សញ្ញា \`*\` (.required):** ដាក់សញ្ញាផ្កាយពណ៌ច្បាស់ **រួមជាមួយសេចក្ដីពន្យល់** នៅផ្នែកខាងលើ Form (កុំប្រើតែពណ៌ម៉្យាង)។
- **១២.៣ \`:invalid\` និង \`:user-invalid\`:** កុំប្រើ \`:invalid\` សុទ្ធព្រោះវាធ្វើឱ្យប្រអប់ទទេក្រហមតាំងពីពេលបើកទំព័រដំបូង! គួរប្រើ \`:user-invalid\` ឬ Class \`.is-invalid\` តាម JavaScript។
- **១២.៤ \`:valid\` និង ១២.៥ \`:disabled\`:** បង្ហាញស្ថានភាពត្រឹមត្រូវ និងស្ថានភាពបិទដំណើរការឱ្យអ្នកប្រើងាយយល់។`,
    },
    [BLOCK_IDS.ch12Code]: {
      title: '១២.១–១២.៥ កូដ CSS សម្រាប់ Accessible Form',
    },
    [BLOCK_IDS.ch13Heading]: {
      title: 'ជំពូកទី១៣៖ គម្រោងអនុវត្តពេញលេញ (Capstone Accessible Registration Form)',
    },
    [BLOCK_IDS.ch13HtmlCode]: {
      title: '១៣.១ កូដ HTML គម្រោង Capstone (registerForm)',
    },
    [BLOCK_IDS.ch13CssCode]: {
      title: '១៣.២ កូដ CSS គម្រោង Capstone',
    },
    [BLOCK_IDS.ch13JsCode]: {
      title: '១៣.៣ កូដ JavaScript គម្រោង Capstone (៨ ជំហាន + ផ្ទៀងផ្ទាត់ Confirm Password)',
    },
    [BLOCK_IDS.ch14And15Heading]: {
      title: 'ជំពូកទី១៤–១៥៖ Native vs JavaScript និង Server-Side Validation',
    },
    [BLOCK_IDS.ch14And15Guide]: {
      title: '១៤.១ ប្រៀបធៀប Native vs JS និង ១៥.១–១៥.២ សារៈសំខាន់នៃ Server-Side Validation',
      content: `### ១៤.១ ប្រៀបធៀប Native Validation និង JavaScript Validation
| ចំណុចប្រៀបធៀប | Native HTML Validation | JavaScript Validation |
|---|---|---|
| ភាពងាយស្រួល | សរសេរ Attribute ភ្លាមប្រើបានភ្លាម | ត្រូវសរសេរ Event Listeners បន្ថែម |
| ការរចនា Error UI | អាស្រ័យលើ Browser | រចនា DOM & CSS បានតាមចិត្ត |
| ពិនិត្យផ្គូផ្គង ២ Fields | កំណត់ (ឧ. ប្រៀបធៀប Confirm Password មិនបានផ្ទាល់) | ធ្វើបានពេញលេញ |
| Async API Check | មិនអាចធ្វើបាន | ធ្វើបាន (ឧ. ពិនិត្យ Username ជាន់គ្នា) |
| ភាពដូចគ្នាលើ Browser | រូបរាងខុសគ្នាតាម Browser | ដូចគ្នាលើគ្រប់ Browser |
| ដំណើរការពេលបិទ JS | ដំណើរការ | មិនដំណើរការ |

**យុទ្ធសាស្ត្រល្អបំផុត៖** ប្រើ Native Attributes ជាគ្រឹះ + \`novalidate\` + JavaScript Constraint Validation API។

### ១៥.១–១៥.២ ហេតុអ្វី Server-Side Validation ជាចាំបាច់?
**កុំទុកចិត្ត Front-End តែម្នាក់ឯង!** អ្នកប្រើអាចបើក DevTools លុប \`required\`, កែ \`pattern\` ឬផ្ញើ Request ផ្ទាល់តាម \`curl\`/Postman មក Server។

| ទិដ្ឋភាព | Client-Side (HTML + JS) | Server-Side (Node, PHP, Python...) |
|---|---|---|
| គោលបំណងចម្បង | បទពិសោធន៍ប្រើល្អ (UX) និង Accessibility | សុវត្ថិភាព និងភាពត្រឹមត្រូវនៃទិន្នន័យ |
| អាចត្រូវគេរំលងបានទេ? | បាន (DevTools / HTTP Clients) | មិនបាន (ដំណើរការលើ Server) |
| ពិនិត្យទិន្នន័យក្នុង Database | តាម API ប៉ុណ្ណោះ | ពិនិត្យផ្ទាល់ដោយសុវត្ថិភាព |`,
    },
    [BLOCK_IDS.ch16And17Heading]: {
      title: 'ជំពូកទី១៦៖ កំហុសទាំង ៦ និង ជំពូកទី១៧៖ ការធ្វើតេស្ត Accessibility',
    },
    [BLOCK_IDS.ch16MistakesWarn]: {
      title: '១៦.១–១៦.៦ កំហុសទាំង ៦ ដែលអ្នកចាប់ផ្ដើមតែងតែធ្វើ',
      content: `1. **ប្រើ \`placeholder\` ជំនួស \`<label>\`:** រលាយបាត់ពេលវាយអក្សរ និងប៉ះពាល់ Screen Reader។
2. **ភ្លេច Attribute \`name\`:** ទិន្នន័យមិនត្រូវបានបញ្ជូន ហើយ Radio Group មិនដំណើរការរួមគ្នា។
3. **ភ្លេច \`type\` លើ \`<button>\`:** នៅក្នុង \`<form>\` វានឹងក្លាយជា \`submit\` ដោយស្វ័យប្រវត្តិ បើមិនបញ្ជាក់ \`type="button"\`។
4. **ប្រើ \`<div role="button">\` ជំនួស \`<button>\`:** បាត់បង់មុខងារ Keyboard \`Tab\`, \`Enter\`, \`Space\` ធម្មជាតិ។
5. **បង្ហាញកំហុសដោយគ្មានបរិបទ៖** គ្រាន់តែប្ដូរពណ៌ក្រហមដោយគ្មានអត្ថបទពន្យល់ភ្ជាប់នឹង \`aria-describedby\` និង \`aria-live\`។
6. **ជឿជាក់តែ Front-End Validation:** បើកចំហចន្លោះប្រហោងសុវត្ថិភាពនៅខាង Backend។`,
    },
    [BLOCK_IDS.ch17TestingGuide]: {
      title: '១៧.១–១៧.៣ បញ្ជីធ្វើតេស្ត Keyboard, Screen Reader និង Cross-Browser',
      content: `### ១៧.១ ការធ្វើតេស្ត Keyboard ទាំង ៦ ជំហាន (ហាមប្រើ Mouse!)
1. ចុច \`Tab\` រំកិលឆ្លងកាត់គ្រប់ប្រអប់តាមលំដាប់ពីលើចុះក្រោម។
2. ចុច \`Shift + Tab\` ពិនិត្យការថយក្រោយកុំឱ្យជាប់គាំង។
3. ផ្ទៀងផ្ទាត់ស៊ុម Focus (\`:focus-visible\`) មើលឃើញច្បាស់គ្រប់កន្លែង។
4. ចុច \`Space\` លើ Checkbox និង \`Arrow Keys\` លើ Radio/Select។
5. ចុច \`Enter\` បញ្ជូន Form ទទេ ហើយពិនិត្យថា Focus និងសារកំហុសបង្ហាញច្បាស់។
6. កែតម្រូវកំហុស និងបញ្ជូនម្ដងទៀតដោយប្រើតែ Keyboard។

### ១៧.២ ការធ្វើតេស្ត Screen Reader (NVDA · JAWS · VoiceOver)
- តើអានឈ្មោះ \`<label>\`, ស្ថានភាព \`required\` និងជំនួយ \`aria-describedby\` ត្រឹមត្រូវទេ?
- តើ \`<fieldset>\` អានចំណងជើង \`<legend>\` មុនជម្រើសនីមួយៗទេ?
- តើ \`aria-live="polite"\` និង \`aria-invalid="true"\` ប្រកាសសារកំហុសភ្លាមៗទេ?

### ១៧.៣ ការធ្វើតេស្តឆ្លង Browser
ពិនិត្យលើ **Chrome, Firefox, Edge និង Safari** ព្រមទាំងទូរស័ព្ទដើម្បីផ្ទៀងផ្ទាត់ក្ដារចុច, Date Picker, \`:user-invalid\` និងសារកំហុស JS។`,
    },
    [BLOCK_IDS.practiceExercise]: {
      title: 'លំហាត់អនុវត្ត៖ បង្កើត Form ចុះឈ្មោះសិក្សា Accessible',
      content: `កែលម្អកូដ Form ខាងក្រោមដោយបន្ថែមប្រអប់ \`Full Name\` (\`autocomplete="name"\`, \`minlength="2"\`, \`required\`) និងប្រអប់ \`Course Code\` (\`pattern="[A-Z]{3}[0-9]{3}"\`) ព្រមទាំងភ្ជាប់ \`<label>\`, \`aria-describedby\` និង \`type="submit"\` ឱ្យបានត្រឹមត្រូវ។`,
    },
    [BLOCK_IDS.practiceQuiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង Accessible Forms & Native Validation (៨ សំណួរ)',
      questions: [
        {
          question: '១. ហេតុអ្វីមិនគួរប្រើ placeholder ជំនួសឱ្យ <label> ដែលមើលឃើញ?',
          options: [
            'placeholder ធ្វើឱ្យ Form បញ្ជូនយឺត',
            'placeholder រលាយបាត់ពេលចាប់ផ្ដើមវាយអក្សរ ហើយមិនមែនជា Accessible Label ជាប់លាប់ទេ',
            'Browser មិនស្គាល់ placeholder ក្នុង <form> ទេ',
            'placeholder បិទមុខងារ autocomplete',
          ],
          explanation: 'placeholder ត្រូវបានលាក់ភ្លាមពេលមានអក្សរ ដូច្នេះត្រូវមាន <label> ជាប់លាប់ជានិច្ច។',
        },
        {
          question: '២. តើ Attribute ណាមួយភ្ជាប់ការណែនាំ ឬសារកំហុសទៅ <input> សម្រាប់ Screen Reader អានបន្ថែម?',
          options: ['aria-hidden', 'aria-describedby', 'autocomplete', 'tabindex'],
          explanation: 'aria-describedby ភ្ជាប់ ID នៃជំនួយ ឬសារកំហុសទៅ Control ដើម្បីឱ្យ Screen Reader អានពន្យល់បន្ថែម។',
        },
        {
          question: '៣. តើអ្វីធ្វើឱ្យ Radio Buttons ជ្រើសរើសបានតែមួយក្នុងចំណោមជម្រើសច្រើន?',
          options: [
            'ដាក់ id ដូចគ្នាទាំងអស់',
            'ដាក់ attribute name ដូចគ្នាទាំងអស់នៅក្នុង <fieldset>/<legend>',
            'ដាក់ Radio នីមួយៗក្នុង <form> ផ្សេងគ្នា',
            'បន្ថែម placeholder="radio"',
          ],
          explanation: 'Radio Buttons ដែលមាន name ដូចគ្នាត្រូវបានចងជាក្រុមតែមួយ ជ្រើសរើសបានតែមួយប៉ុណ្ណោះ។',
        },
        {
          question: '៤. តើអ្នកត្រូវធ្វើអ្វីបន្ទាប់ពីប្រើ input.setCustomValidity("...") នៅពេលអ្នកប្រើកែទិន្នន័យត្រឹមត្រូវវិញ?',
          options: [
            'មិនបាច់ធ្វើអ្វីទេ Browser សម្អាតដោយស្វ័យប្រវត្តិ',
            'ហៅ input.setCustomValidity("") ដោយដាក់ខ្សែអក្សរទទេដើម្បីសម្អាតស្ថានភាពកំហុស',
            'លុប attribute required ចោលពី HTML',
            'ដាក់ tabindex="-1" លើ input',
          ],
          explanation: 'Field នឹងនៅតែមាន validity.customError = true រហូតទាល់តែហៅ setCustomValidity("")។',
        },
        {
          question: '៥. តើ checkValidity() និង reportValidity() ខុសគ្នាដូចម្ដេច?',
          options: [
            'checkValidity() រត់លើ Server ឯ reportValidity() រត់ក្នុង CSS',
            'checkValidity() ត្រឡប់ true/false ស្ងាត់ៗ រីឯ reportValidity() បង្ហាញសារផ្ទៀងផ្ទាត់ និង Focus លើ Input ខុសផង',
            'reportValidity() បិទលក្ខខណ្ឌផ្ទៀងផ្ទាត់ទាំងអស់',
            'គ្មានភាពខុសគ្នាទេ',
          ],
          explanation: 'Method ទាំងពីរត្រឡប់ Boolean ដូចគ្នា តែ reportValidity() បង្ហាញ UI Tooltip របស់ Browser ផងដែរ។',
        },
        {
          question: '៦. ហេតុអ្វីគួរប្រើ :user-invalid ឬ Class .is-invalid ជំនួសឱ្យ :invalid ធម្មតា?',
          options: [
            ':invalid ធម្មតាប្រើបានតែលើ Checkbox',
            ':invalid ធម្មតាលាបពណ៌ក្រហមលើប្រអប់ required ភ្លាមៗតាំងពីបើកទំព័រមុនអ្នកប្រើវាយអក្សរ',
            ':user-invalid ជួយ Encrypt ពាក្យសម្ងាត់ស្វ័យប្រវត្តិ',
            ':invalid បិទការប្រើ Tab',
          ],
          explanation: ':user-invalid រង់ចាំទាល់តែអ្នកប្រើប៉ះពាល់ ឬបញ្ចូលទិន្នន័យសិន ទើបបង្ហាញពណ៌កំហុស។',
        },
        {
          question: '៧. តើតម្លៃ autocomplete ណាមួយសមស្របសម្រាប់ប្រអប់បង្កើតពាក្យសម្ងាត់ថ្មីក្នុង Form ចុះឈ្មោះ?',
          options: ['current-password', 'new-password', 'username', 'off'],
          explanation: 'autocomplete="new-password" ជួយ Browser និង Password Manager ស្នើ ឬរក្សាទុកពាក្យសម្ងាត់ថ្មី។',
        },
        {
          question: '៨. ហេតុអ្វី Server-Side Validation នៅតែជាកាតព្វកិច្ចបើទោះបី HTML5 និង JS ផ្ទៀងផ្ទាត់រួចហើយក្ដី?',
          options: [
            'HTML5 Validation ដំណើរការតែលើ Firefox',
            'អ្នកប្រើអាចរំលង Client-Side តាម DevTools ឬ HTTP Request ផ្ទាល់ ដូច្នេះ Server ត្រូវការពារទិន្នន័យ និងសុវត្ថិភាព',
            'Server-Side Validation ជួយឱ្យ CSS Render លឿន',
            'Browser លុបទិន្នន័យ Form បើគ្មាន Server Validation',
          ],
          explanation: 'Client-Side ជួយ UX និង Accessibility ចំណែក Server-Side គឺជាខែលសុវត្ថិភាពពិតប្រាកដ។',
        },
      ],
    },
    [BLOCK_IDS.ch18Conclusion]: {
      title: 'ជំពូកទី១៨ (សេចក្ដីសន្និដ្ឋាន)៖ ចំណុចសំខាន់ទាំង ១០ និងតារាងជំនាញទាំង ១២',
      content: `### គោលការណ៍សំខាន់ទាំង ១០ ដែលត្រូវចងចាំ
1. ភ្ជាប់គ្រប់ Input ជាមួយ \`<label for="...">\` ឱ្យច្បាស់លាស់។
2. ផ្ដុំក្រុម Fields និង Radio/Checkbox ដោយប្រើ \`<fieldset>\` + \`<legend>\`。
3. ជ្រើសរើស HTML5 \`type\` និង \`autocomplete\` ឱ្យត្រូវតាមប្រភេទទិន្នន័យ។
4. ប្រើ Native HTML មុន ARIA ហើយប្រើ \`aria-describedby\`, \`aria-invalid\`, \`aria-live="polite"\` ពេលចាំបាច់។
5. ប្រើ \`required\`, \`minlength\`, \`maxlength\`, \`min\`, \`max\`, \`step\`, និង \`pattern\` ឱ្យសមស្រប។
6. ស្ទាត់ជំនាញ Constraint Validation API (\`checkValidity\`, \`reportValidity\`, \`setCustomValidity('')\`, \`validity\`, \`novalidate\`)។
7. រក្សាលំដាប់ \`Tab\` ធម្មជាតិ និង \`:focus-visible\` ច្បាស់លាស់។
8. ប្រើ \`:user-invalid\` ឬ \`.is-invalid\` ដើម្បីកុំឱ្យ Form ក្រហមមុនពេលអ្នកប្រើបំពេញ។
9. ធ្វើតេស្តជាមួយ Keyboard សុទ្ធ, Screen Readers និង Browser ច្រើនប្រភេទ។
10. **ត្រូវតែផ្ទៀងផ្ទាត់នៅ Server-Side ជានិច្ច** ដើម្បីសុវត្ថិភាព។

### តារាងផែនទីជំនាញទាំង ១២ (Competency Map)
| ល.រ | ជំនាញ | ចំណុចផ្ដោត |
|---|---|---|
| 1 | Semantic Form Structure | \`<form>\`, \`<label>\`, \`<fieldset>\`, \`<legend>\` |
| 2 | HTML5 Input Types | ជ្រើស Input Types ត្រឹមត្រូវតាមទិន្នន័យ |
| 3 | ARIA Guidance | \`aria-label\`, \`aria-labelledby\`, \`aria-describedby\`, \`aria-invalid\`, \`aria-live\` |
| 4 | Native Attributes | \`required\`, length, bounds, \`pattern\`, \`accept\` |
| 5 | Constraint Validation API | \`checkValidity()\`, \`reportValidity()\`, \`setCustomValidity()\`, \`validity\` |
| 6 | Accessible Errors | សារកំហុសច្បាស់ Focus Management និង Live Region |
| 7 | Autocomplete | ប្រើ Tokens ស្តង់ដារ WCAG 1.3.5 |
| 8 | Keyboard Accessibility | លំដាប់ Tab និង Focus Ring |
| 9 | Accessible CSS | សញ្ញា Required, \`:user-invalid\`, \`:valid\`, \`:disabled\` |
| 10 | JS Integration | ផ្ទៀងផ្ទាត់ Cross-Field (Confirm Password) |
| 11 | Full-Stack Security | រួមបញ្ចូល Client UX ជាមួយ Server-Side Validation |
| 12 | QA Testing | តេស្ត Keyboard, NVDA/JAWS/VoiceOver និង Cross-Browser |

**ការណែនាំអនុវត្ត៖** រាល់ពេលបង្កើត Form ថ្មី សូមសាកល្បងបំពេញដោយមិនប៉ះ Mouse និងផ្ទៀងផ្ទាត់សារកំហុសលើទាំង Client និង Server ជានិច្ច។`,
    },
  },
};
