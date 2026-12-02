# Code Master Academy

A full-stack online coding learning platform and VS Code-inspired cloud development workspace. Students learn across 20 programming tracks from Beginner (Level 1) to Professional (Level 5), write and execute multi-language code in real time, organize multi-file projects, and synchronize repositories directly with GitHub.

## Key Capabilities

- **Authentication & Role-Based Access Control**: Email/Password registration, email verification, password reset, Google Sign-In, profile & avatar editing, and server-verified Master Admin access (`otpcambodia@gmail.com`).
- **20-Track Curriculum (Levels 1–5)**: HTML5, CSS3, JavaScript, TypeScript, Python, PHP, Java, C, C++, C#, React, Node.js, SQL, MySQL, MongoDB, Git & GitHub, Web Development, API Development, Software Engineering, and Cybersecurity Fundamentals.
- **VS Code-Inspired Workspace**: Powered by Monaco Editor (`@monaco-editor/react`) with multi-file explorer, folder management, file upload, ZIP export, version snapshots, cross-file search, customizable editor preferences, and bottom Terminal / Output / Problems / Debug Console panels.
- **Live Code Playground**:
  - Sandboxed `<iframe sandbox="allow-scripts">` live preview for HTML/CSS/JavaScript with console interception.
  - Isolated server-side execution (`POST /api/execute`) for Python 3, JavaScript (Node.js), TypeScript (`esbuild`), C (`gcc`), and C++17 (`g++`).
- **GitHub Synchronization**: OAuth popup flow or encrypted Personal Access Token connection, repository creation, branch selection, atomic multi-file push via the GitHub Git Data API, repository pull, commit history viewer, and sync audit history.
- **Master Admin Control Panel**: Course CRUD and publishing, rich block-based lesson editor with live preview, coding challenge management, student account management, Recharts analytics, and global platform settings.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure environment variables in AI Studio Secrets or `.env`:
   - `GEMINI_API_KEY` (optional)
   - `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET` (for GitHub OAuth popup flow; Personal Access Token connection also works out of the box)
   - `GITHUB_TOKEN_SECRET` (optional 32+ char key for AES-256-GCM token cookie encryption)
   - `APP_URL` (public base URL used for OAuth callbacks)
3. Start the full-stack dev server on port `3000`:
   ```bash
   npm run dev
   ```
4. Build and start in production:
   ```bash
   npm run build
   npm start
   ```

## Security & Rules Verification

- Validate Firestore rules with ESLint:
  ```bash
  npx eslint firestore.rules
  ```
- Typecheck and build the frontend bundle:
  ```bash
  npm run lint
  npm run build
  ```
