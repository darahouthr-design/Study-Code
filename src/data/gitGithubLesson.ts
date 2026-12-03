import type { Lesson } from '../types/academy';

const BLOCK_IDS = {
  overview: 'lesson-course-git-github-1-b01',
  ch1Guide: 'lesson-course-git-github-1-b02',
  ch23Heading: 'lesson-course-git-github-1-b03',
  ch2Guide: 'lesson-course-git-github-1-b04',
  ch3Code: 'lesson-course-git-github-1-b05',
  ch4Heading: 'lesson-course-git-github-1-b06',
  ch4Guide: 'lesson-course-git-github-1-b07',
  ch56Heading: 'lesson-course-git-github-1-b08',
  ch56Code: 'lesson-course-git-github-1-b09',
  ch6CommitsGuide: 'lesson-course-git-github-1-b10',
  ch7Heading: 'lesson-course-git-github-1-b11',
  ch7Code: 'lesson-course-git-github-1-b12',
  ch89Heading: 'lesson-course-git-github-1-b13',
  ch89Guide: 'lesson-course-git-github-1-b14',
  ch89Code: 'lesson-course-git-github-1-b15',
  ch10Heading: 'lesson-course-git-github-1-b16',
  ch10ConflictWarn: 'lesson-course-git-github-1-b17',
  ch1113Heading: 'lesson-course-git-github-1-b18',
  ch1112Guide: 'lesson-course-git-github-1-b19',
  ch1113Code: 'lesson-course-git-github-1-b20',
  ch1415Heading: 'lesson-course-git-github-1-b21',
  ch14Guide: 'lesson-course-git-github-1-b22',
  ch15Code: 'lesson-course-git-github-1-b23',
  ch1617Heading: 'lesson-course-git-github-1-b24',
  ch1617Guide: 'lesson-course-git-github-1-b25',
  ch1617Code: 'lesson-course-git-github-1-b26',
  ch1819Heading: 'lesson-course-git-github-1-b27',
  ch1819Code: 'lesson-course-git-github-1-b28',
  ch1819Guide: 'lesson-course-git-github-1-b29',
  ch2021Heading: 'lesson-course-git-github-1-b30',
  ch20Code: 'lesson-course-git-github-1-b31',
  ch21Guide: 'lesson-course-git-github-1-b32',
  ch2223Heading: 'lesson-course-git-github-1-b33',
  ch2223Guide: 'lesson-course-git-github-1-b34',
  ch22WorkflowCode: 'lesson-course-git-github-1-b35',
  ch2425Heading: 'lesson-course-git-github-1-b36',
  ch2425Guide: 'lesson-course-git-github-1-b37',
  ch26Heading: 'lesson-course-git-github-1-b38',
  ch26HtmlCode: 'lesson-course-git-github-1-b39',
  ch26CssCode: 'lesson-course-git-github-1-b40',
  ch26JsCode: 'lesson-course-git-github-1-b41',
  ch26GitCode: 'lesson-course-git-github-1-b42',
  ch27Heading: 'lesson-course-git-github-1-b43',
  ch27Exercise: 'lesson-course-git-github-1-b44',
  ch28Heading: 'lesson-course-git-github-1-b45',
  ch28Questions: 'lesson-course-git-github-1-b46',
  ch28Quiz: 'lesson-course-git-github-1-b47',
  ch2930Conclusion: 'lesson-course-git-github-1-b48',
} as const;

export const GIT_GITHUB_LESSON: Lesson = {
  id: 'lesson-course-git-github-1',
  courseId: 'course-git-github',
  orderIndex: 1,
  title: 'Git & GitHub Core Fundamentals',
  description:
    'Master version control, Git workflow (Working Directory, Staging, Local & Remote Repos), branching, merging, conflict resolution, Pull Requests, Stash, Reset/Revert/Restore, Rebase, Tags, .gitignore, SSH, GitHub Actions CI/CD, and team collaboration.',
  durationMinutes: 90,
  published: true,
  objectives: [
    'Distinguish Git (Distributed VCS) from GitHub and explain Working Directory, Staging Area, Local Repo, and Remote Repo',
    'Initialize repositories, configure user identity, stage changes, author Conventional Commits, and inspect git log/diff',
    'Create and switch feature branches, perform Fast-forward and Three-way merges, and resolve merge conflicts safely',
    'Connect remotes, authenticate with HTTPS PAT or Ed25519 SSH keys, push/fetch/pull/clone, and open Pull Requests for Code Review',
    'Recover safely using git stash, restore, reset (--soft/--mixed/--hard), revert, rebase, tags, and .gitignore',
    'Automate quality checks with GitHub Actions CI/CD, publish static sites on GitHub Pages, and follow 10 production best practices',
  ],
  expectedOutput:
    'A version-controlled Study Code website pushed to GitHub with clean Conventional Commits, Feature Branch + Pull Request workflow, and automated CI checks.',
  commonMistakes: [
    'Developing all features directly on main instead of creating dedicated feature branches',
    'Using vague commit messages like "update" or forgetting to stage changes before committing',
    'Committing .env secrets, API keys, or node_modules without .gitignore (or forgetting git rm --cached)',
    'Running git reset --hard or git push --force without checking uncommitted work or team coordination',
    'Sharing your private SSH key (~/.ssh/id_ed25519) instead of your public key (.pub)',
  ],
  summary:
    'Git and GitHub are indispensable foundations for software and web developers. Mastering commits, branching, merging, conflict resolution, Pull Requests, recovery tools, and CI/CD lets you collaborate confidently on real-world projects.',
  blocks: [
    {
      id: BLOCK_IDS.overview,
      type: 'info',
      title: 'Git & GitHub Core Fundamentals',
      content: `- **Level:** Beginner to Advanced
- **Category:** Software Development / Version Control
- **Technologies:** Git, GitHub, Git Bash, Terminal, VS Code
- **Recommended Study Time:** 8–12 Hours
- **Goal:** Understand code version management, history tracking, team collaboration, and end-to-end project management with Git & GitHub.`,
    },
    {
      id: BLOCK_IDS.ch1Guide,
      type: 'explanation',
      title: 'Chapter 1: Introduction to Git & GitHub',
      content: `### 1.1 What is Git?
**Git** is a **Version Control System (VCS)** used to track and manage changes to files and source code inside a project. Git enables you to:
1. Save the complete history of code edits.
2. Inspect exactly what changed over time.
3. Roll back to earlier working versions (e.g., if Day 3 JavaScript breaks your Day 1 HTML + Day 2 CSS site).
4. Create isolated **Branches** for new features.
5. **Merge** completed work from multiple branches.
6. Collaborate smoothly with other developers.
7. Eliminate the risk of losing source code.

### 1.2 What is GitHub?
**GitHub** is an online platform for hosting Git repositories and collaborating on software development—providing **Repository Hosting, Pull Requests, Issues, Code Review, Project Management, GitHub Actions, GitHub Pages, Release Management, and Team Permissions**.

### 1.3 Git vs GitHub Comparison

| Comparison | Git | GitHub |
|---|---|---|
| Type | Version Control System | Online Development Platform |
| Execution | Local & Distributed | Cloud / Via Internet |
| Purpose | Track & manage code history | Hosting & Team Collaboration |
| Repository | Create & manage locally | Store & share remote repositories |
| Branching | Create & switch branches | Manage PRs & branch rules on Web |
| Teamwork | Merge & share diffs | Pull Requests & Code Reviews |
| Internet | Not required for most local work | Required for online services |

**Key Takeaway:** Git and GitHub are not the same tool—**Git** manages version history locally, while **GitHub** hosts and shares Git repositories online.`,
    },
    {
      id: BLOCK_IDS.ch23Heading,
      type: 'heading',
      title: 'Chapters 2 & 3: Version Control Systems (VCS) & Installing Git',
    },
    {
      id: BLOCK_IDS.ch2Guide,
      type: 'explanation',
      title: '2.1 What is VCS? · 2.2 Three Types of Version Control Systems',
      content: `### 2.1 What is a Version Control System?
A VCS tracks file changes over time so you always know **when** code changed, **who** edited it, **what** changed, which version is latest, and how to roll back.

### 2.2 Three Types of VCS
1. **Local VCS**: Saves manual copies on one computer (e.g. \`project-v1.zip\`, \`project-v3-final-new.zip\`)—error-prone as projects grow.
2. **Centralized VCS (CVCS)**: Uses one central server holding project versions (e.g., Apache Subversion / SVN).
3. **Distributed VCS (DVCS)**: Every developer has a complete repository and full history locally. **Git is a DVCS**, meaning you can work offline, branch freely, keep full local history, and sync with remote repositories anytime.`,
    },
    {
      id: BLOCK_IDS.ch3Code,
      type: 'code',
      title: '3.1–3.3 Verify Installation & Configure Git Identity',
      language: 'bash',
      content: `# 3.2 Verify Git is installed (Windows / macOS / Linux)
git --version
# Output: git version 2.x.x

# 3.3 Configure global author identity (match your GitHub email for linked commits)
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"

# Inspect active global settings
git config --global --list
# --global applies across all repositories for the current OS user`,
    },
    {
      id: BLOCK_IDS.ch4Heading,
      type: 'heading',
      title: 'Chapter 4: Four Core Concepts & the Git Workflow',
    },
    {
      id: BLOCK_IDS.ch4Guide,
      type: 'explanation',
      title: '4.1 Working Directory · 4.2 Staging Area · 4.3 Local Repo · 4.4 Remote Repo · 4.5 Workflow',
      content: `Before running Git commands, master the **4 areas** of Git:
1. **Working Directory (4.1)**: Your active project folder (e.g., \`my-project/\` with \`index.html\`, \`style.css\`, \`script.js\`).
2. **Staging Area (4.2)**: The selective holding area where you choose which edits go into the next commit (\`git add index.html style.css\`).
3. **Local Repository (4.3)**: The hidden \`.git\` database inside your project storing Commit History, Branches, Tags, Metadata, and Git Objects.
4. **Remote Repository (4.4)**: A shared copy hosted on a server like GitHub for team synchronization.

### 4.5 Standard Git Workflow
\`\`\`text
        Working Directory
                |
                | git add
                v
          Staging Area
                |
                | git commit
                v
         Local Repository
                |
                | git push
                v
         Remote Repository (GitHub)
\`\`\`
To retrieve changes back from Remote to Local, use \`git fetch\` or \`git pull\`.`,
    },
    {
      id: BLOCK_IDS.ch56Heading,
      type: 'heading',
      title: 'Chapters 5 & 6: Git Repositories, Staging & Conventional Commits',
    },
    {
      id: BLOCK_IDS.ch56Code,
      type: 'code',
      title: '5.1–5.4 Init & Status · 6.1–6.2 Stage & Commit Snapshots',
      language: 'bash',
      content: `# Chapter 5: Initialize and inspect a repository
mkdir my-project
cd my-project
git init
# -> Initialized empty Git repository

git status                     # Modified, untracked, staged files & active branch
git rev-parse --show-toplevel  # Print repository root path

# Chapter 6: Stage & create a commit snapshot
git add index.html             # Stage a single file
git add .                      # Stage all non-ignored changes in current tree
git commit -m "Create homepage"`,
    },
    {
      id: BLOCK_IDS.ch6CommitsGuide,
      type: 'explanation',
      title: '6.3 Clear Commit Messages · 6.4 Conventional Commits Standard',
      content: `Write descriptive commit messages (avoid vague messages like \`"update"\`; prefer \`"Add responsive navigation bar"\`, \`"Fix login validation"\`).

### 6.4 Conventional Commits (\`type(scope): description\`)

| Type | Meaning | Example |
|---|---|---|
| \`feat\` | Add a new feature | \`feat(auth): add login system\` |
| \`fix\` | Fix a bug | \`fix(header): resolve mobile menu issue\` |
| \`docs\` | Documentation edits | \`docs(readme): update installation guide\` |
| \`style\` | Formatting without logic changes | \`style(ui): format stylesheet indentation\` |
| \`refactor\` | Code restructuring without behavior change | \`refactor(api): extract token helper\` |
| \`test\` | Add or update tests | \`test(cart): add checkout unit tests\` |
| \`chore\` | Maintenance tasks | \`chore(deps): update build tools\` |
| \`perf\` | Performance improvements | \`perf(grid): reduce layout shifts\` |`,
    },
    {
      id: BLOCK_IDS.ch7Heading,
      type: 'heading',
      title: 'Chapter 7: Inspecting History & Changes (git log & git diff)',
    },
    {
      id: BLOCK_IDS.ch7Code,
      type: 'code',
      title: '7.1 git log History Views & 7.2 git diff Comparisons',
      language: 'bash',
      content: `# 7.1 View commit history
git log
git log --oneline                  # Compact single-line commits (a1b2c3d Add homepage)
git log --oneline --graph --all    # Visual branch & merge graph

# 7.2 Inspect exact line-by-line diffs (+ added lines, - removed lines)
git diff                           # Unstaged changes vs Staging Area
git diff --staged                  # Staged changes vs last Commit
git diff commit1 commit2           # Compare two specific commits`,
    },
    {
      id: BLOCK_IDS.ch89Heading,
      type: 'heading',
      title: 'Chapters 8 & 9: Branching & Merging',
    },
    {
      id: BLOCK_IDS.ch89Guide,
      type: 'explanation',
      title: '8.1 Isolated Feature Branches · 9.2 Fast-forward vs 9.3 Three-way Merge',
      content: `### 8.1 What is a Branch?
A **Branch** is an independent line of development so you can build features without destabilizing \`main\`:
\`\`\`text
main
 ├── feature-login
 ├── feature-register
 └── fix-navbar
\`\`\`

### 9.2 Fast-forward vs 9.3 Three-way Merge
- **Fast-forward Merge**: Happens when the target branch (\`main\`) received no new commits since you branched off—Git simply moves the branch pointer forward.
- **Three-way Merge**: Uses the common ancestor commit plus both branch tips to combine diverged histories, creating a new **Merge Commit**.`,
    },
    {
      id: BLOCK_IDS.ch89Code,
      type: 'code',
      title: '8.2–8.6 Manage Branches & 9.1 Merge into main',
      language: 'bash',
      content: `# 8.2 List branches (-a shows local + remote branches)
git branch
git branch -a

# 8.3–8.5 Create and switch branches
git branch feature-login
git switch feature-login        # Modern equivalent of: git checkout feature-login
git switch -c feature-register  # Create and switch in one command

# 9.1 Merge feature-login into main
git switch main
git merge feature-login

# 8.6 Delete branches (-D force-deletes unmerged branches — use carefully!)
git branch -d feature-login
git branch -D feature-login`,
    },
    {
      id: BLOCK_IDS.ch10Heading,
      type: 'heading',
      title: 'Chapter 10: Resolving Git Merge Conflicts',
    },
    {
      id: BLOCK_IDS.ch10ConflictWarn,
      type: 'warning',
      title: '10.1–10.3 Conflict Markers & 6-Step Resolution Process',
      content: `A **Merge Conflict** occurs when two developers modify the same line differently (e.g., \`const title = "Home Page";\` vs \`"Dashboard"\`), and Git cannot auto-select one version:
\`\`\`javascript
<<<<<<< HEAD
const title = "Home Page";
=======
const title = "Dashboard";
>>>>>>> feature-dashboard
\`\`\`
- \`<<<<<<< HEAD\`: Changes from your current branch.
- \`=======\`: Divider between competing edits.
- \`>>>>>>> feature-dashboard\`: Incoming changes from the merged branch.

**6-Step Resolution:** (1) Open the conflicted file -> (2) Review both changes carefully -> (3) Keep the desired code (\`const title = "Dashboard";\`) -> (4) Delete all \`<<<<<<<\`, \`=======\`, \`>>>>>>>\` markers -> (5) \`git add .\` -> (6) \`git commit\` to finalize the merge.`,
    },
    {
      id: BLOCK_IDS.ch1113Heading,
      type: 'heading',
      title: 'Chapters 11, 12 & 13: GitHub Remotes, Push/Pull/Fetch & Clone',
    },
    {
      id: BLOCK_IDS.ch1112Guide,
      type: 'explanation',
      title: '11.1–11.2 GitHub Setup · 12.4 Push vs Fetch vs Pull Summary',
      content: `Create a GitHub account (11.1), click **New Repository** (11.2), and choose Name, Description, Public/Private visibility, optional README, \`.gitignore\`, and License.

### 12.4 Push vs Fetch vs Pull

| Command | Action | Quick Mnemonic |
|---|---|---|
| \`git push\` | Uploads local commits to remote | **Send out** |
| \`git fetch\` | Downloads remote metadata/commits **without** modifying your working branch | **Fetch to inspect** |
| \`git pull\` | Fetches remote updates and merges (or rebases) them into your branch | **Fetch + Integrate** |`,
    },
    {
      id: BLOCK_IDS.ch1113Code,
      type: 'code',
      title: '11.3 Remotes · 12.1–12.3 Push/Fetch/Pull · 13.1–13.3 Clone',
      language: 'bash',
      content: `# 11.3 Connect & inspect remotes ("origin" is the default convention)
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git remote -v
git remote set-url origin NEW_URL
git remote remove origin

# 12.1–12.3 Sync commits (-u sets upstream tracking once)
git push -u origin main
git fetch origin
git pull origin main

# 13.1–13.3 Clone a remote repository locally
git clone https://github.com/USERNAME/REPOSITORY.git
git clone https://github.com/USERNAME/REPOSITORY.git my-project
git clone git@github.com:USERNAME/REPOSITORY.git   # Requires SSH key setup`,
    },
    {
      id: BLOCK_IDS.ch1415Heading,
      type: 'heading',
      title: 'Chapters 14 & 15: Pull Requests, Code Review & Git Stash',
    },
    {
      id: BLOCK_IDS.ch14Guide,
      type: 'explanation',
      title: '14.1–14.3 Pull Request Lifecycle & Code Review Benefits',
      content: `A **Pull Request (PR)** proposes merging changes from a feature branch (e.g. \`feature-login\`) into \`main\` on GitHub.

**9-Step PR Lifecycle:** (1) Create branch -> (2) Write code -> (3) Add & Commit -> (4) Push branch to GitHub -> (5) Open Pull Request -> (6) Add clear Title & Description -> (7) Request **Code Review** -> (8) Address feedback -> (9) Merge PR.

**Why Code Review Matters:** Catches bugs early, elevates code quality, enforces team standards, prevents security flaws, and shares knowledge across developers.`,
    },
    {
      id: BLOCK_IDS.ch15Code,
      type: 'code',
      title: '15.1–15.4 Saving Temporary Work cleanly with git stash',
      language: 'bash',
      content: `# Temporarily shelve uncommitted work to switch branches for an urgent fix
git stash
git switch main

# Inspect saved stashes
git stash list

# Restore stashed changes
git stash apply   # Restores changes AND keeps the stash entry
git stash pop     # Restores changes AND deletes the stash entry if successful

# Clean up stashes (use drop/clear carefully!)
git stash drop
git stash clear`,
    },
    {
      id: BLOCK_IDS.ch1617Heading,
      type: 'heading',
      title: 'Chapters 16 & 17: Undoing Mistakes (Restore, Reset, Revert) & Rebase',
    },
    {
      id: BLOCK_IDS.ch1617Guide,
      type: 'explanation',
      title: '16.4 Restore vs Reset vs Revert · 17.2 Merge vs Rebase',
      content: `### 16.4 Choosing the Right Undo Tool

| Command | Role | Safe for Shared Branches? |
|---|---|---|
| \`git restore\` | Discards working tree edits or unstages files | Local edits only (warns on unsaved changes) |
| \`git reset\` | Moves \`HEAD\` back (\`--soft\`, \`--mixed\`, \`--hard\`) | Local unpushed commits only |
| \`git revert\` | Creates a **new** commit that cleanly reverses a past commit | **Yes** — preserves public history |

### 17.2 Merge vs Rebase
- **Merge**: Preserves branching history and may add a merge commit.
- **Rebase**: Replays branch commits cleanly on top of the latest \`main\` tip for linear history.
**Important Warning:** Never \`rebase\` commits already pushed and shared with teammates without team coordination.`,
    },
    {
      id: BLOCK_IDS.ch1617Code,
      type: 'code',
      title: '16.1–16.3 Restore, Reset & Revert · 17.1 Rebase onto main',
      language: 'bash',
      content: `# 16.1 Restore working file or unstage file
git restore index.html
git restore --staged index.html

# 16.2 Reset HEAD to previous commit (3 modes)
git reset --soft HEAD~1    # Keeps staged + working edits
git reset --mixed HEAD~1   # Default: unstages edits, keeps working directory
git reset --hard HEAD~1    # DANGER: wipes uncommitted edits back to commit state

# 16.3 Safe reversal on shared branches
git revert a1b2c3d

# 17.1 Linearize feature branch onto latest main
git switch feature-login
git rebase main`,
    },
    {
      id: BLOCK_IDS.ch1819Heading,
      type: 'heading',
      title: 'Chapters 18 & 19: Tags, Releases & .gitignore',
    },
    {
      id: BLOCK_IDS.ch1819Code,
      type: 'code',
      title: '18.2–18.4 Semantic Tags · 19.2 Untracking Ignored Files',
      language: 'bash',
      content: `# 18.2–18.4 Tagging software versions (v1.0.0, v1.1.0, v2.0.0)
git tag v1.0.0
git tag -a v1.0.0 -m "First stable release"  # Annotated tag with author & date
git tag
git push origin v1.0.0
git push origin --tags

# 19.2 If a file in .gitignore was ALREADY tracked, untrack it safely:
git rm --cached .env`,
    },
    {
      id: BLOCK_IDS.ch1819Guide,
      type: 'explanation',
      title: '18.5 GitHub Releases & 19.1 .gitignore Pattern Reference',
      content: `**GitHub Releases (18.5)** attach release notes and downloadable binaries to Git Tags (e.g., \`v1.0.0 — First Release\`, \`v1.1.0 — Add User Login\`).

### 19.1 Essential \`.gitignore\` Patterns

| Pattern | Ignored Target |
|---|---|
| \`node_modules/\` | Installed npm dependency folder |
| \`.env\` | Environment secrets & API keys |
| \`dist/\` & \`build/\` | Generated production build artifacts |
| \`*.log\` | Runtime log files |
| \`.DS_Store\` | macOS Finder metadata files |

Note: \`.gitignore\` does not automatically untrack files already committed earlier—run \`git rm --cached filename\` first.`,
    },
    {
      id: BLOCK_IDS.ch2021Heading,
      type: 'heading',
      title: 'Chapters 20 & 21: GitHub Authentication, Issues & Projects',
    },
    {
      id: BLOCK_IDS.ch20Code,
      type: 'code',
      title: '20.1–20.3 Generate & Connect an Ed25519 SSH Key for GitHub',
      language: 'bash',
      content: `# Note: GitHub HTTPS no longer accepts account passwords — use PAT/Credential Manager or SSH.
# Generate a modern Ed25519 SSH key:
ssh-keygen -t ed25519 -C "your-email@example.com"

# Start ssh-agent and register your private key:
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Display PUBLIC key and paste it into GitHub Settings -> SSH and GPG keys:
cat ~/.ssh/id_ed25519.pub

# Test SSH authentication:
ssh -T git@github.com
# WARNING: NEVER share your private key (~/.ssh/id_ed25519)! Share only .pub.`,
    },
    {
      id: BLOCK_IDS.ch21Guide,
      type: 'explanation',
      title: '21.1 GitHub Issues & 21.2 GitHub Projects Kanban Boards',
      content: `- **GitHub Issues (21.1)**: Track **Bug Reports**, **Feature Requests**, **Tasks**, and **Questions** with checklists (e.g., \`Fix Login Button\`: check JS event, fix mobile layout, test on mobile).
- **GitHub Projects (21.2)**: Coordinate engineering progress using **Board**, **Table**, and **Roadmap** views:
\`\`\`text
TODO          IN PROGRESS       DONE
Login         Navbar            Homepage
Register      Dashboard         Footer
Profile       API Integration   README
\`\`\``,
    },
    {
      id: BLOCK_IDS.ch2223Heading,
      type: 'heading',
      title: 'Chapters 22 & 23: GitHub Actions (CI/CD) & GitHub Pages',
    },
    {
      id: BLOCK_IDS.ch2223Guide,
      type: 'explanation',
      title: '22.1–22.2 CI/CD Automation & 23.1–23.2 Hosting Static Sites on GitHub Pages',
      content: `- **GitHub Actions & CI/CD (22.1–22.2)**:
  - **CI (Continuous Integration)**: Automatically integrates and tests incoming code changes.
  - **CD (Continuous Delivery / Deployment)**: Automatically packages and deploys verified builds.
- **GitHub Pages (23.1–23.2)**: Free static hosting for HTML/CSS/JS websites, portfolios, docs, and landing pages. Workflow: Create repo -> push \`index.html\`, \`style.css\`, \`script.js\` -> open **Settings -> Pages** -> select Source & Branch -> Save.`,
    },
    {
      id: BLOCK_IDS.ch22WorkflowCode,
      type: 'code',
      title: '22.3 Basic GitHub Actions CI Workflow (.github/workflows/ci.yml)',
      language: 'yaml',
      content: `name: Basic CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Show Project Files
        run: ls -la
# In real projects, add environment setup, dependency install, and test steps.`,
    },
    {
      id: BLOCK_IDS.ch2425Heading,
      type: 'heading',
      title: 'Chapters 24 & 25: Team Feature Branch Workflow & 24 Essential Commands',
    },
    {
      id: BLOCK_IDS.ch2425Guide,
      type: 'explanation',
      title: '24.1–24.2 10-Step Team Workflow & Chapter 25 Command Cheat Sheet',
      content: `### 24.2 10-Step Developer Team Workflow
1. \`git clone <url>\` -> 2. \`cd PROJECT\` -> 3. \`git pull origin main\` -> 4. \`git switch -c feature-login\` -> 5. Write code -> 6. \`git add . && git commit -m "feat(auth): add login page"\` -> 7. \`git push -u origin feature-login\` -> 8. Open Pull Request -> 9. Complete Code Review -> 10. Merge into \`main\` after passing tests.

### Chapter 25: 24 Must-Know Git Commands

| Command | Role | Command | Role |
|---|---|---|---|
| \`git --version\` | Check Git version | \`git remote\` | Manage remote URLs |
| \`git config\` | Configure user/options | \`git clone\` | Copy remote repository |
| \`git init\` | Initialize new repo | \`git push\` | Upload commits to remote |
| \`git status\` | Inspect working/stage state | \`git pull\` | Fetch & merge updates |
| \`git add\` | Stage modifications | \`git fetch\` | Download remote info |
| \`git commit\` | Save snapshot | \`git stash\` | Shelve temporary changes |
| \`git log\` | View commit history | \`git restore\` | Restore files / unstage |
| \`git diff\` | Compare line diffs | \`git reset\` | Move HEAD & reset state |
| \`git branch\` | List/create/delete branches | \`git revert\` | Safely reverse a commit |
| \`git switch\` | Switch active branch | \`git tag\` | Mark version releases |
| \`git merge\` | Combine branch history | \`git rm\` | Untrack/remove files |
| \`git rebase\` | Replay commits cleanly | \`git show\` | Inspect commit/object |`,
    },
    {
      id: BLOCK_IDS.ch26Heading,
      type: 'heading',
      title: 'Chapter 26: Hands-On Capstone Project — Study Code Website with Git & GitHub',
    },
    {
      id: BLOCK_IDS.ch26HtmlCode,
      type: 'code',
      title: '26.4 Project HTML (index.html)',
      language: 'html',
      content: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Study Code</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header>
    <h1>Study Code</h1>
  </header>
  <main>
    <h2>Welcome to Study Code</h2>
    <p>Learn programming step by step.</p>
    <button id="learnBtn">Start Learning</button>
  </main>
  <script src="script.js"></script>
</body>
</html>`,
    },
    {
      id: BLOCK_IDS.ch26CssCode,
      type: 'code',
      title: '26.5 Project CSS (style.css)',
      language: 'css',
      content: `body {
  font-family: Arial, sans-serif;
  text-align: center;
  background: #f1f5f9;
  margin: 0;
  padding: 40px;
}

header {
  color: #2563eb;
}

button {
  padding: 12px 24px;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}`,
    },
    {
      id: BLOCK_IDS.ch26JsCode,
      type: 'code',
      title: '26.6 Project JavaScript (script.js)',
      language: 'javascript',
      content: `const button = document.getElementById("learnBtn");

button.addEventListener("click", () => {
  alert("Welcome to Study Code!");
});`,
    },
    {
      id: BLOCK_IDS.ch26GitCode,
      type: 'code',
      title: '26.1–26.12 End-to-End Git & GitHub Deployment Workflow',
      language: 'bash',
      content: `# 26.1–26.3 Initialize project folder & Git repository
mkdir study-code && cd study-code
git init

# 26.7 Stage & commit initial website files (index.html, style.css, script.js, README.md)
git add .
git commit -m "feat: create initial website"

# 26.8–26.10 Create "study-code" repo on GitHub, link remote & push main
git remote add origin https://github.com/USERNAME/study-code.git
git branch -M main
git push -u origin main

# 26.11 Develop an About section on a new feature branch
git switch -c feature-about
# ... edit index.html ...
git add .
git commit -m "feat: add about section"
git push -u origin feature-about

# 26.12 Open a Pull Request on GitHub to merge feature-about -> main`,
    },
    {
      id: BLOCK_IDS.ch27Heading,
      type: 'heading',
      title: 'Chapter 27: Practical Exercises (1–5)',
    },
    {
      id: BLOCK_IDS.ch27Exercise,
      type: 'exercise',
      title: 'Practice Sandbox: Core Git, Branching, Remotes & Recovery',
      language: 'bash',
      starterCode: `# Exercise 1: Git Fundamentals
git config --global user.name "Student Developer"
git config --global user.email "student@example.com"
mkdir practice-site && cd practice-site
git init
git add index.html
git commit -m "feat: initialize html page"

# Exercise 2: Branch & Merge
git switch -c feature-home
git switch -c feature-about
git switch feature-home
git add . && git commit -m "feat: add homepage section"
git switch main
git merge feature-home

# Exercise 5: Inspect & Recover
git log --oneline --graph --all
git diff
git tag v1.0.0`,
      expectedOutput: 'Initialized repo, created feature branches, merged cleanly into main, and tagged v1.0.0.',
      content: `Work through all 5 exercises: (1) Install & configure Git + init/add/commit; (2) Branch \`feature-home\` & \`feature-about\` and merge into \`main\`; (3) Connect GitHub repo, push, and clone to a second folder; (4) Simulate 3-developer team PR + Code Review; (5) Practice \`git stash\`, \`tag v1.0.0\`, \`revert HEAD\`, \`log --graph\`, and \`diff\`.`,
    },
    {
      id: BLOCK_IDS.ch28Heading,
      type: 'heading',
      title: 'Chapter 28: Exam Review Questions & Interactive Knowledge Quiz',
    },
    {
      id: BLOCK_IDS.ch28Questions,
      type: 'explanation',
      title: '20 Theory Questions & 10 Practical Command Prompts',
      content: `### Part 1: 20 Theory Review Questions
1. What is Git? 2. What is GitHub? 3. How do Git and GitHub differ? 4. What does a VCS do? 5. What is a Distributed VCS? 6. What is a Repository? 7. What is the Working Directory? 8. What is the Staging Area? 9. How do Local and Remote Repos differ? 10. What is a Commit? 11. What is a Branch? 12. What is a Merge? 13. What is a Merge Conflict? 14. What role does a Pull Request play? 15. What is Code Review? 16. What is \`git stash\` used for? 17. How do \`git reset\` and \`git revert\` differ? 18. What is \`git rebase\`? 19. What is \`.gitignore\` for? 20. What is GitHub Actions used for?

### Part 2: 10 Practical Command Prompts
1. Initialize a new Git repo · 2. Stage all files · 3. Commit with a message · 4. Create \`feature-login\` branch · 5. Merge \`feature-login\` into \`main\` · 6. Push to GitHub · 7. Clone a repository · 8. View commit history · 9. Restore an unstaged file · 10. Create tag \`v1.0.0\`.`,
    },
    {
      id: BLOCK_IDS.ch28Quiz,
      type: 'quiz',
      title: 'Git & GitHub Core Fundamentals Quiz (10 Questions)',
      questions: [
        {
          question: '1. Which statement accurately describes the difference between Git and GitHub?',
          options: [
            'Git and GitHub are identical software tools',
            'Git is a local Distributed Version Control System; GitHub is an online hosting & collaboration platform',
            'Git requires an active internet connection for every commit',
            'GitHub is only a text editor',
          ],
          correctIndex: 1,
          explanation: 'Git manages repository history locally and distributedly, while GitHub hosts remote repositories online with PRs, Issues, and Actions.',
        },
        {
          question: '2. Which command creates a brand-new empty Git repository in the current folder?',
          options: ['git start', 'git init', 'git clone new', 'git create'],
          correctIndex: 1,
          explanation: 'git init initializes the hidden .git directory and turns the folder into a Git repository.',
        },
        {
          question: '3. Which area holds files selected by `git add` before running `git commit`?',
          options: ['Remote Repository', 'Staging Area', 'GitHub Pages', 'SSH Agent'],
          correctIndex: 1,
          explanation: 'git add places modified files into the Staging Area to prepare the next commit snapshot.',
        },
        {
          question: '4. Which command creates AND immediately switches to a new branch named `feature-login`?',
          options: [
            'git branch feature-login',
            'git switch -c feature-login',
            'git merge feature-login',
            'git init feature-login',
          ],
          correctIndex: 1,
          explanation: 'git switch -c <branch> creates the branch and switches HEAD to it in a single step.',
        },
        {
          question: '5. What is the difference between `git fetch` and `git pull`?',
          options: [
            'git fetch downloads remote info without merging; git pull downloads and integrates changes into your branch',
            'git fetch deletes remote commits',
            'git pull sends local commits up to GitHub',
            'There is no difference',
          ],
          correctIndex: 0,
          explanation: 'git fetch lets you inspect remote updates safely, whereas git pull runs fetch followed by merge (or rebase).',
        },
        {
          question: '6. Which command safely undoes an already-pushed commit on a shared branch by adding a new inverse commit?',
          options: ['git reset --hard HEAD~1', 'git revert COMMIT_ID', 'git stash clear', 'git push --force'],
          correctIndex: 1,
          explanation: 'git revert creates a new commit that reverses the changes without rewriting shared commit history.',
        },
        {
          question: '7. What is the difference between `git stash apply` and `git stash pop`?',
          options: [
            'pop applies changes and removes the stash; apply restores changes while keeping the stash',
            'apply deletes all branches',
            'pop pushes code to GitHub',
            'Both permanently discard local edits',
          ],
          correctIndex: 0,
          explanation: 'git stash pop restores the top stash and drops it from the stack if applied cleanly; apply leaves it saved.',
        },
        {
          question: '8. Which command stops Git from tracking an already-committed `.env` file added to `.gitignore`?',
          options: ['git ignore .env', 'git rm --cached .env', 'git reset .env', 'git clean .env'],
          correctIndex: 1,
          explanation: 'git rm --cached removes the file from Git tracking/index while leaving the file intact on your disk.',
        },
        {
          question: '9. When connecting SSH keys to GitHub, which file should you paste into GitHub Settings?',
          options: [
            'Private key (~/.ssh/id_ed25519)',
            'Public key (~/.ssh/id_ed25519.pub)',
            'Your .env file',
            'Your account password',
          ],
          correctIndex: 1,
          explanation: 'Only share the public key (.pub). Never share your private key with anyone.',
        },
        {
          question: '10. In Conventional Commits, what type prefix denotes adding a brand-new user capability?',
          options: ['fix:', 'feat:', 'chore:', 'docs:'],
          correctIndex: 1,
          explanation: 'feat(scope): description indicates a new feature, while fix: indicates a bug fix.',
        },
      ],
    },
    {
      id: BLOCK_IDS.ch2930Conclusion,
      type: 'info',
      title: 'Chapters 29 & 30: 10 Best Practices, 15-Skill Matrix & Final Advice',
      content: `### Chapter 29: 10 Production Best Practices
1. Commit small, meaningful increments frequently.
2. Write clear, descriptive commit messages.
3. Develop new features on dedicated branches—never directly on \`main\`.
4. Pull latest changes before starting new work to minimize conflicts.
5. Maintain a clean \`.gitignore\`.
6. Never commit passwords, \`.env\` files, or API keys.
7. Require Code Review before merging into \`main\`.
8. Collaborate consistently through Pull Requests.
9. Avoid \`git push --force\` on shared branches (prefer \`--force-with-lease\` and coordinate with the team).
10. Keep your \`README.md\` accurate with setup and usage docs.

### Chapter 30: 15 Core Git & GitHub Competencies
1. Git Installation · 2. Repository Init · 3. \`git add\` · 4. \`git commit\` · 5. \`git log\` · 6. \`git branch\` · 7. \`git merge\` · 8. GitHub Remote · 9. Push/Pull · 10. Pull Request · 11. Merge Conflict Resolution · 12. Git Rebase · 13. Git Stash · 14. Reset/Revert · 15. GitHub Actions CI/CD.

**Final Advice:** Build real projects (Portfolio, Blog, Dashboard) and practice Branch -> Commit -> Push -> Pull Request -> Code Review until it becomes second nature.`,
    },
  ],
};

export const GIT_GITHUB_LESSON_KH = {
  title: 'គោលការណ៍ស្នូលនៃ Git & GitHub',
  description:
    'យល់ដឹងពេញលេញអំពី Version Control, Working Directory, Staging, Local/Remote Repository, Branch, Merge, ដោះស្រាយ Conflict, Pull Request, Stash, Reset/Revert/Restore, Rebase, Tag, .gitignore, SSH, GitHub Actions CI/CD និងការងារជាក្រុម។',
  objectives: [
    'បែងចែក Git (DVCS) និង GitHub ព្រមទាំងយល់ច្បាស់ពី Working Directory, Staging Area, Local Repo និង Remote Repo',
    'បង្កើត Repository កំណត់អត្តសញ្ញាណ Commit សរសេរ Conventional Commits និងពិនិត្យប្រវត្តិតាម git log/diff',
    'បង្កើត និងប្ដូរ Branch ធ្វើ Fast-forward / Three-way Merge និងដោះស្រាយ Merge Conflict ដោយសុវត្ថិភាព',
    'ភ្ជាប់ Remote ផ្ទៀងផ្ទាត់ដោយ HTTPS PAT ឬ Ed25519 SSH Key ធ្វើ Push/Fetch/Pull/Clone និងបង្កើត Pull Request + Code Review',
    'គ្រប់គ្រងកំហុស និងកំណែកូដដោយប្រើ git stash, restore, reset (--soft/--mixed/--hard), revert, rebase, tag និង .gitignore',
    'ប្រើប្រាស់ GitHub Actions (CI/CD), GitHub Pages, Issues/Projects និង Best Practices ទាំង ១០ ក្នុងគម្រោងពិតប្រាកដ',
  ],
  commonMistakes: [
    'អភិវឌ្ឍមុខងារថ្មីទាំងអស់នៅលើ Branch main ដោយមិនបង្កើត Feature Branch ដាច់ដោយឡែក',
    'សរសេរ Commit Message ខ្លីគ្មានន័យ (ដូចជា "update") ឬភ្លេច git add មុន Commit',
    'បង្ហោះឯកសារ .env, Password ឬ node_modules ទៅ GitHub ដោយគ្មាន .gitignore (ឬភ្លេច git rm --cached)',
    'ប្រើ git reset --hard ឬ git push --force ដោយមិនបានពិនិត្យកូដ និងមិនបានសម្របសម្រួលជាមួយក្រុម',
    'ចែករំលែក Private SSH Key (~/.ssh/id_ed25519) ជំនួសឱ្យ Public Key (.pub)',
  ],
  summary:
    'Git និង GitHub គឺជាជំនាញមូលដ្ឋានដ៏សំខាន់សម្រាប់អ្នកអភិវឌ្ឍន៍ Software និង Web Developer។ ការយល់ច្បាស់ពី Repository, Branch, Merge, Pull Request, Conflict, Stash, Reset/Revert, Rebase និង GitHub Actions ជួយឱ្យអ្នកសហការជាក្រុមប្រកបដោយវិជ្ជាជីវៈ។',
  blocks: {
    [BLOCK_IDS.overview]: {
      title: 'គោលការណ៍ស្នូលនៃ Git & GitHub (Git & GitHub Core Fundamentals)',
      content: `- **កម្រិតសិក្សា៖** Beginner to Advanced
- **ប្រភេទមេរៀន៖** Software Development / Version Control
- **បច្ចេកវិទ្យា៖** Git, GitHub, Git Bash, Terminal, VS Code
- **រយៈពេលសិក្សាណែនាំ៖** 8–12 ម៉ោង
- **គោលបំណង៖** យល់ដឹងអំពីការគ្រប់គ្រងកំណែកូដ ការរក្សាទុកប្រវត្តិកូដ ការសហការជាក្រុម និងការគ្រប់គ្រង Project តាមប្រព័ន្ធ Git និង GitHub។`,
    },
    [BLOCK_IDS.ch1Guide]: {
      title: 'ជំពូកទី១៖ សេចក្ដីផ្ដើមអំពី Git និង GitHub',
      content: `### ១.១. តើ Git ជាអ្វី?
**Git** គឺជា Version Control System (VCS) ដែលប្រើសម្រាប់គ្រប់គ្រងការផ្លាស់ប្ដូររបស់ឯកសារ និងកូដនៅក្នុង Project។ Git អនុញ្ញាតឱ្យអ្នក៖
1. រក្សាទុកប្រវត្តិនៃការកែប្រែកូដ។
2. តាមដានថាតើមានការផ្លាស់ប្ដូរអ្វីខ្លះ។
3. ត្រឡប់ទៅកំណែកូដចាស់បាន (ឧ. បើថ្ងៃទី៣ JavaScript មានបញ្ហា អាចត្រឡប់ទៅកំណែ HTML/CSS ដែលដំណើរការល្អ)។
4. បង្កើត Branch ដើម្បីអភិវឌ្ឍមុខងារថ្មី។
5. បញ្ចូលការងារពី Branch ផ្សេងៗចូលគ្នា។
6. សហការជាមួយអ្នកអភិវឌ្ឍន៍ផ្សេងទៀត។
7. កាត់បន្ថយហានិភ័យនៃការបាត់បង់កូដ។

### ១.២. តើ GitHub ជាអ្វី?
**GitHub** គឺជាវេទិកាអនឡាញសម្រាប់រក្សាទុក Git Repositories និងសហការគ្នា — ផ្តល់មុខងារ Hosting Git Repositories, Collaboration, Pull Requests, Issues, Code Review, Project Management, GitHub Actions, GitHub Pages, Release Management និង Team Permissions។

### ១.៣. ភាពខុសគ្នារវាង Git និង GitHub

| ចំណុចប្រៀបធៀប | Git | GitHub |
|---|---|---|
| ប្រភេទ | Version Control System | Online Development Platform |
| ការដំណើរការ | Local និង Distributed | តាមរយៈ Internet |
| គោលបំណង | គ្រប់គ្រងប្រវត្តិកូដ | Hosting និង Collaboration |
| Repository | បង្កើត និងគ្រប់គ្រង | រក្សាទុក Repository ពីចម្ងាយ |
| Branch | បង្កើត និងប្ដូរ | គ្រប់គ្រងការងារតាមរយៈ Web |
| Teamwork | Merge និង Share Changes | Pull Requests និង Code Reviews |
| តម្រូវការ Internet | មិនចាំបាច់សម្រាប់ការងារ Local ភាគច្រើន | ត្រូវការ Internet សម្រាប់សេវាកម្មអនឡាញ |

**ចំណុចសំខាន់៖** Git និង GitHub មិនមែនជារបស់តែមួយទេ — **Git** គ្រប់គ្រងប្រវត្តិកូដនៅ Local ចំណែក **GitHub** ជាកន្លែងអនឡាញសម្រាប់រក្សាទុក និងចែករំលែក Project។`,
    },
    [BLOCK_IDS.ch23Heading]: {
      title: 'ជំពូកទី២ និងទី៣៖ Version Control System (VCS) និងការដំឡើង Git',
    },
    [BLOCK_IDS.ch2Guide]: {
      title: '២.១ តើ VCS ជាអ្វី? · ២.២ ប្រភេទនៃ Version Control System ទាំង ៣',
      content: `### ២.១. តើ Version Control System ជាអ្វី?
VCS គឺជាប្រព័ន្ធតាមដាន និងគ្រប់គ្រងការផ្លាស់ប្ដូរឯកសារតាមពេលវេលា ដើម្បីដឹងថា កែប្រែពេលណា អ្នកណាជាអ្នកកែប្រែ កែប្រែអ្វីខ្លះ និងអាចត្រឡប់ទៅកំណែចាស់បានឬទេ។

### ២.២. ប្រភេទទាំង ៣ នៃ VCS
1. **Local VCS**: រក្សាទុកប្រវត្តិនៅលើកុំព្យូទ័រតែមួយ (ឧ. \`project-v1.zip\`, \`project-v3-final-new.zip\`) — ងាយច្របូកច្របល់ពេល Project ធំឡើង។
2. **Centralized VCS (CVCS)**: មាន Server កណ្ដាលមួយរក្សាទុក Version ទាំងអស់ (ឧ. Apache Subversion / SVN)។
3. **Distributed VCS (DVCS)**: អ្នកអភិវឌ្ឍន៍ម្នាក់ៗមាន Repository និងប្រវត្តិពេញលេញនៅលើកុំព្យូទ័រខ្លួន។ **Git គឺជា DVCS** ដែលអាចធ្វើការដោយគ្មាន Internet, បំបែក Branch, រក្សាប្រវត្តិ Local និង Sync ជាមួយ Remote បាន។`,
    },
    [BLOCK_IDS.ch3Code]: {
      title: '៣.១–៣.៣ ពិនិត្យការដំឡើង Git និងកំណត់ Git Configuration',
    },
    [BLOCK_IDS.ch4Heading]: {
      title: 'ជំពូកទី៤៖ គោលគំនិតសំខាន់ៗទាំង ៤ និងលំហូរការងារ Git',
    },
    [BLOCK_IDS.ch4Guide]: {
      title: '៤.១ Working Directory · ៤.២ Staging Area · ៤.៣ Local Repo · ៤.៤ Remote Repo · ៤.៥ Workflow',
      content: `មុនប្រើ Git Commands ត្រូវយល់គោលគំនិតស្នូលទាំង ៤៖
1. **Working Directory (៤.១)**: Folder របស់ Project ដែលអ្នកកំពុងធ្វើការ (ឧ. \`my-project/\` មាន \`index.html\`, \`style.css\`, \`script.js\`)។
2. **Staging Area (៤.២)**: តំបន់ជ្រើសរើសការផ្លាស់ប្ដូរដែលអ្នកចង់បញ្ចូលទៅក្នុង Commit បន្ទាប់ (\`git add index.html style.css\`)។
3. **Local Repository (៤.៣)**: Git Database នៅក្នុង Folder លាក់ \`.git\` ដែលផ្ទុក Commit History, Branches, Tags, Metadata និង Git Objects។
4. **Remote Repository (៤.៤)**: Repository នៅលើ Server ឬ Platform (ឧ. GitHub) សម្រាប់ Sync និងសហការគ្នា។

### ៤.៥. លំហូរការងារមូលដ្ឋានរបស់ Git
\`\`\`text
        Working Directory
                |
                | git add
                v
          Staging Area
                |
                | git commit
                v
         Local Repository
                |
                | git push
                v
         Remote Repository (GitHub)
\`\`\`
ដើម្បីទាញយកការផ្លាស់ប្ដូរពី Remote មកកុំព្យូទ័រ អាចប្រើ \`git fetch\` ឬ \`git pull\`។`,
    },
    [BLOCK_IDS.ch56Heading]: {
      title: 'ជំពូកទី៥ និងទី៦៖ Git Repository, git add, git commit និង Conventional Commits',
    },
    [BLOCK_IDS.ch56Code]: {
      title: '៥.១–៥.៤ បង្កើត និងពិនិត្យ Repository · ៦.១–៦.២ Add និង Commit',
    },
    [BLOCK_IDS.ch6CommitsGuide]: {
      title: '៦.៣ សរសេរ Commit Message ឱ្យបានល្អ និង ៦.៤ Conventional Commits',
      content: `ជៀសវាងការសរសេរ \`git commit -m "update"\`។ គួរសរសេរឱ្យច្បាស់ដូចជា \`"Add responsive navigation bar"\`, \`"Fix login validation"\`។

### ៦.៤. Conventional Commits (\`type(scope): description\`)

| Type | អត្ថន័យ | ឧទាហរណ៍ |
|---|---|---|
| \`feat\` | បន្ថែមមុខងារថ្មី | \`feat(auth): add login system\` |
| \`fix\` | ជួសជុល Bug | \`fix(header): resolve mobile menu issue\` |
| \`docs\` | កែប្រែឯកសារ | \`docs(readme): update installation guide\` |
| \`style\` | កែទម្រង់កូដមិនប៉ះពាល់ Logic | \`style(ui): format stylesheet indentation\` |
| \`refactor\` | រៀបចំកូដឡើងវិញ | \`refactor(api): extract token helper\` |
| \`test\` | បន្ថែម ឬកែ Test | \`test(cart): add checkout unit tests\` |
| \`chore\` | ការងារថែទាំទូទៅ | \`chore(deps): update build tools\` |
| \`perf\` | កែលម្អ Performance | \`perf(grid): reduce layout shifts\` |`,
    },
    [BLOCK_IDS.ch7Heading]: {
      title: 'ជំពូកទី៧៖ Git Log និង Git Diff',
    },
    [BLOCK_IDS.ch7Code]: {
      title: '៧.១ មើលប្រវត្តិដោយ git log និង ៧.២ ប្រៀបធៀបការផ្លាស់ប្ដូរដោយ git diff',
    },
    [BLOCK_IDS.ch89Heading]: {
      title: 'ជំពូកទី៨ និងទី៩៖ Git Branch និង Git Merge',
    },
    [BLOCK_IDS.ch89Guide]: {
      title: '៨.១ តើ Branch ជាអ្វី? · ៩.២ Fast-forward Merge vs ៩.៣ Three-way Merge',
      content: `### ៨.១. តើ Branch ជាអ្វី?
**Branch** គឺជាខ្សែការងារដាច់ដោយឡែកដើម្បីអភិវឌ្ឍមុខងារថ្មី ដោយមិនប៉ះពាល់ផ្ទាល់លើ \`main\`៖
\`\`\`text
main
 ├── feature-login
 ├── feature-register
 └── fix-navbar
\`\`\`

### ៩.២. Fast-forward Merge vs ៩.៣ Three-way Merge
- **Fast-forward Merge**: កើតឡើងពេល Branch គោលដៅមិនមាន Commit ថ្មីបែកចេញ — Git រំកិល Pointer ទៅ Commit ថ្មីដោយផ្ទាល់។
- **Three-way Merge**: ប្រើ Commit មូលដ្ឋានរួម និង Commit ថ្មីរបស់ Branch ទាំងពីរ ហើយអាចបង្កើត Merge Commit ថ្មីមួយ។`,
    },
    [BLOCK_IDS.ch89Code]: {
      title: '៨.២–៨.៦ គ្រប់គ្រង Branch និង ៩.១ Merge ចូល main',
    },
    [BLOCK_IDS.ch10Heading]: {
      title: 'ជំពូកទី១០៖ ការដោះស្រាយ Git Merge Conflict',
    },
    [BLOCK_IDS.ch10ConflictWarn]: {
      title: '១០.១–១០.៣ រូបរាង Merge Conflict និងជំហានដោះស្រាយទាំង ៦',
      content: `**Merge Conflict** កើតឡើងពេលអ្នកអភិវឌ្ឍន៍ពីរនាក់កែប្រែបន្ទាត់ដូចគ្នាខុសគ្នា (ឧ. \`"Home Page"\` និង \`"Dashboard"\`) ហើយ Git មិនអាចសម្រេចស្វ័យប្រវត្តិ៖
\`\`\`javascript
<<<<<<< HEAD
const title = "Home Page";
=======
const title = "Dashboard";
>>>>>>> feature-dashboard
\`\`\`
- \`<<<<<<< HEAD\`: ការផ្លាស់ប្ដូរពី Branch បច្ចុប្បន្ន។
- \`=======\`: សញ្ញាបំបែក។
- \`>>>>>>> feature-dashboard\`: ការផ្លាស់ប្ដូរពី Branch ដែលកំពុងបញ្ចូល។

**វិធីដោះស្រាយ ៦ ជំហាន៖** (១) បើកឯកសារមាន Conflict -> (២) ពិនិត្យការផ្លាស់ប្ដូរទាំងពីរ -> (៣) ជ្រើសរើសកូដត្រឹមត្រូវ -> (៤) លុប Conflict Markers ទាំងអស់ -> (៥) \`git add .\` -> (៦) \`git commit\`។ (កុំលុបកូដអ្នកដទៃដោយមិនបានពិនិត្យ!)`,
    },
    [BLOCK_IDS.ch1113Heading]: {
      title: 'ជំពូកទី១១, ១២ និង ១៣៖ GitHub Remote, Push/Pull/Fetch និង Clone',
    },
    [BLOCK_IDS.ch1112Guide]: {
      title: '១១.១–១១.២ បង្កើត GitHub Repo និង ១២.៤ ភាពខុសគ្នារវាង Push, Fetch និង Pull',
      content: `បង្កើតគណនី GitHub (១១.១) ហើយចុច **New Repository** (១១.២) បំពេញ Name, Description, Public/Private, README, \`.gitignore\` និង License។

### ១២.៤. ភាពខុសគ្នារវាង Push, Fetch និង Pull

| Command | មុខងារ | ចំណុចងាយចងចាំ |
|---|---|---|
| \`git push\` | ផ្ញើ Commit ពី Local ទៅ Remote | **ផ្ញើចេញ** |
| \`git fetch\` | ទាញយកព័ត៌មានពី Remote ដោយមិនបញ្ចូលភ្លាម | **ទាញយកមកពិនិត្យ** |
| \`git pull\` | Fetch ហើយបញ្ចូលការផ្លាស់ប្ដូរមក Local Branch | **ទាញយក និងបញ្ចូល** |`,
    },
    [BLOCK_IDS.ch1113Code]: {
      title: '១១.៣ Remote · ១២.១–១២.៣ Push/Fetch/Pull · ១៣.១–១៣.៣ Clone',
    },
    [BLOCK_IDS.ch1415Heading]: {
      title: 'ជំពូកទី១៤ និងទី១៥៖ GitHub Pull Request, Code Review និង Git Stash',
    },
    [BLOCK_IDS.ch14Guide]: {
      title: '១៤.១–១៤.៣ ដំណើរការ Pull Request ទាំង ៩ ជំហាន និងសារៈសំខាន់នៃ Code Review',
      content: `**Pull Request (PR)** គឺជាមុខងារ GitHub សម្រាប់ស្នើសុំបញ្ចូលការផ្លាស់ប្ដូរពី Feature Branch (ឧ. \`feature-login\`) ទៅ \`main\`។

**ដំណើរការ PR ទាំង ៩ ជំហាន៖** (១) បង្កើត Branch ថ្មី -> (២) សរសេរកូដ -> (៣) Add និង Commit -> (៤) Push Branch ទៅ GitHub -> (៥) បង្កើត PR -> (៦) បន្ថែម Title/Description -> (៧) ស្នើឱ្យពិនិត្យកូដ -> (៨) ដោះស្រាយ Feedback -> (៩) Merge PR។

**គោលបំណង Code Review៖** រក Bug, កែលម្អគុណភាពកូដ, រក្សាស្តង់ដារ, កាត់បន្ថយបញ្ហាសុវត្ថិភាព និងចែករំលែកចំណេះដឹងក្នុងក្រុម។`,
    },
    [BLOCK_IDS.ch15Code]: {
      title: '១៥.១–១៥.៤ ការប្រើ Git Stash រក្សាទុកការងារបណ្ដោះអាសន្ន',
    },
    [BLOCK_IDS.ch1617Heading]: {
      title: 'ជំពូកទី១៦ និងទី១៧៖ Git Restore, Reset, Revert និង Rebase',
    },
    [BLOCK_IDS.ch1617Guide]: {
      title: '១៦.៤ Restore vs Reset vs Revert និង ១៧.២ Merge vs Rebase',
      content: `### ១៦.៤. ភាពខុសគ្នារវាង Restore, Reset និង Revert

| Command | មុខងារ | សុវត្ថិភាពលើ Shared Branch |
|---|---|---|
| \`git restore\` | ស្ដារឯកសារ ឬយកចេញពី Staging | ប្រយ័ត្នបាត់ការកែប្រែមិនទាន់ Commit |
| \`git reset\` | ផ្លាស់ប្ដូរ \`HEAD\` (\`--soft\`, \`--mixed\`, \`--hard\`) | ប្រើសម្រាប់ Commit នៅ Local ប៉ុណ្ណោះ |
| \`git revert\` | បង្កើត Commit ថ្មីដើម្បីបញ្ច្រាស Commit ចាស់ | **សុវត្ថិភាព** — រក្សាប្រវត្តិដដែល |

### ១៧.២. Merge vs Rebase
- **Merge**: បញ្ចូលប្រវត្តិ Branch និងរក្សាប្រវត្តិការបែក Branch។
- **Rebase**: រៀបចំ Commit ឡើងវិញបន្តពីចុង \`main\` ឱ្យមានលំដាប់ស្អាត។
**ចំណាំសំខាន់៖** កុំ Rebase Commit ដែលបាន Push និងអ្នកដទៃកំពុងប្រើប្រាស់ ដោយមិនបានសម្របសម្រួលជាមួយក្រុម។`,
    },
    [BLOCK_IDS.ch1617Code]: {
      title: '១៦.១–១៦.៣ Restore, Reset & Revert · ១៧.១ Rebase លើ main',
    },
    [BLOCK_IDS.ch1819Heading]: {
      title: 'ជំពូកទី១៨ និងទី១៩៖ Git Tag, Release និង .gitignore',
    },
    [BLOCK_IDS.ch1819Code]: {
      title: '១៨.២–១៨.៤ បង្កើត និង Push Tag · ១៩.២ ឈប់ Track ឯកសារដោយ git rm --cached',
    },
    [BLOCK_IDS.ch1819Guide]: {
      title: '១៨.៥ GitHub Release និង ១៩.១ តារាង Patterns របស់ .gitignore',
      content: `**GitHub Release (១៨.៥)** បោះពុម្ពផ្សាយកំណែ Software ភ្ជាប់ជាមួយ Git Tag (ឧ. \`v1.0.0 – First Release\`, \`v1.1.0 – Add User Login\`)។

### ១៩.១. តារាង \`.gitignore\` សំខាន់ៗ

| Pattern | មុខងារ |
|---|---|
| \`node_modules/\` | មិនតាមដាន Folder \`node_modules\` |
| \`.env\` | មិនតាមដានឯកសារ Environment & Secrets |
| \`dist/\` & \`build/\` | មិនតាមដាន Folder Build Output |
| \`*.log\` | មិនតាមដានឯកសារ Log |
| \`.DS_Store\` | មិនតាមដានឯកសារ macOS |

ចំណាំ៖ ប្រសិនបើឯកសារត្រូវបាន Track រួចហើយ សូមប្រើ \`git rm --cached filename\`។`,
    },
    [BLOCK_IDS.ch2021Heading]: {
      title: 'ជំពូកទី២០ និងទី២១៖ GitHub Authentication (SSH/HTTPS) និង Issues/Projects',
    },
    [BLOCK_IDS.ch20Code]: {
      title: '២០.១–២០.៣ បង្កើត និងភ្ជាប់ Ed25519 SSH Key ទៅ GitHub',
    },
    [BLOCK_IDS.ch21Guide]: {
      title: '២១.១ GitHub Issues និង ២១.២ GitHub Projects Kanban Board',
      content: `- **GitHub Issues (២១.១)**: គ្រប់គ្រង Bug Reports, Feature Requests, Tasks, Improvements និង Questions ជាមួយ Task List ច្បាស់លាស់។
- **GitHub Projects (២១.២)**: រៀបចំការងារក្រុមជា Board, Table និង Roadmap ដើម្បីតាមដានវឌ្ឍនភាព៖
\`\`\`text
TODO          IN PROGRESS       DONE
Login         Navbar            Homepage
Register      Dashboard         Footer
Profile       API Integration   README
\`\`\``,
    },
    [BLOCK_IDS.ch2223Heading]: {
      title: 'ជំពូកទី២២ និងទី២៣៖ GitHub Actions (CI/CD) និង GitHub Pages',
    },
    [BLOCK_IDS.ch2223Guide]: {
      title: '២២.១–២២.២ CI/CD Automation និង ២៣.១–២៣.២ បង្ហោះ Static Website លើ GitHub Pages',
      content: `- **GitHub Actions និង CI/CD (២២.១–២២.២)**:
  - **CI (Continuous Integration)**: បញ្ចូលកូដជាបន្តបន្ទាប់ និងធ្វើការត្រួតពិនិត្យ/តេស្តដោយស្វ័យប្រវត្តិ។
  - **CD (Continuous Delivery / Deployment)**: រៀបចំ និង Deploy Software ដោយស្វ័យប្រវត្តិ។
- **GitHub Pages (២៣.១–២៣.២)**: បង្ហោះ Static Website (Portfolio, Documentation, Landing Page) ដោយ Push ឯកសារ \`index.html\`, \`style.css\`, \`script.js\` រួចកំណត់ Source & Branch ក្នុង **Repository Settings -> Pages**។`,
    },
    [BLOCK_IDS.ch22WorkflowCode]: {
      title: '២២.៣ ឧទាហរណ៍ GitHub Actions Workflow (.github/workflows/ci.yml)',
    },
    [BLOCK_IDS.ch2425Heading]: {
      title: 'ជំពូកទី២៤ និងទី២៥៖ Feature Branch Workflow ជាក្រុម និង Git Commands ទាំង ២៤',
    },
    [BLOCK_IDS.ch2425Guide]: {
      title: '២៤.១–២៤.២ ដំណើរការការងារជាក្រុម ១០ ជំហាន និងតារាងសង្ខេប Commands ទាំង ២៤',
      content: `### ២៤.២. ដំណើរការរបស់ Developer ទាំង ១០ ជំហាន
1. \`git clone\` -> 2. \`cd PROJECT\` -> 3. \`git pull origin main\` -> 4. \`git switch -c feature-login\` -> 5. សរសេរកូដ -> 6. \`git add . && git commit -m "feat(auth): add login page"\` -> 7. \`git push -u origin feature-login\` -> 8. បង្កើត PR -> 9. Code Review -> 10. Merge ទៅ \`main\`។

### ជំពូកទី២៥៖ តារាងសង្ខេប Git Commands ទាំង ២៤

| Command | មុខងារ | Command | មុខងារ |
|---|---|---|---|
| \`git --version\` | ពិនិត្យ Version | \`git remote\` | គ្រប់គ្រង Remote |
| \`git config\` | កំណត់ Git Configuration | \`git clone\` | ចម្លង Repository |
| \`git init\` | បង្កើត Repository | \`git push\` | ផ្ញើ Commit ទៅ Remote |
| \`git status\` | ពិនិត្យស្ថានភាព | \`git pull\` | ទាញយក និងបញ្ចូល |
| \`git add\` | បញ្ចូលទៅ Staging | \`git fetch\` | ទាញយកព័ត៌មាន Remote |
| \`git commit\` | បង្កើត Commit | \`git stash\` | រក្សាទុកបណ្ដោះអាសន្ន |
| \`git log\` | មើល Commit History | \`git restore\` | ស្ដារឯកសារ |
| \`git diff\` | ប្រៀបធៀបការផ្លាស់ប្ដូរ | \`git reset\` | កំណត់ HEAD & State |
| \`git branch\` | មើល/បង្កើត/លុប Branch | \`git revert\` | បញ្ច្រាស Commit |
| \`git switch\` | ប្ដូរ Branch | \`git tag\` | បង្កើត Version Tag |
| \`git merge\` | បញ្ចូល Branch | \`git rm\` | លុបឯកសារពី Tracking |
| \`git rebase\` | រៀបចំ Commit History | \`git show\` | បង្ហាញព័ត៌មាន Commit |`,
    },
    [BLOCK_IDS.ch26Heading]: {
      title: 'ជំពូកទី២៦៖ គម្រោងអនុវត្តជាក់ស្ដែង — Study Code Website ជាមួយ Git & GitHub',
    },
    [BLOCK_IDS.ch26HtmlCode]: {
      title: '២៦.៤ បង្កើតកូដ HTML (index.html)',
    },
    [BLOCK_IDS.ch26CssCode]: {
      title: '២៦.៥ បង្កើតកូដ CSS (style.css)',
    },
    [BLOCK_IDS.ch26JsCode]: {
      title: '២៦.៦ បង្កើតកូដ JavaScript (script.js)',
    },
    [BLOCK_IDS.ch26GitCode]: {
      title: '២៦.១–២៦.១២ ដំណើរការ Git Init, Commit, Remote Push និង Pull Request',
    },
    [BLOCK_IDS.ch27Heading]: {
      title: 'ជំពូកទី២៧៖ លំហាត់អនុវត្តទាំង ៥',
    },
    [BLOCK_IDS.ch27Exercise]: {
      title: 'ប្រអប់អនុវត្ត៖ Git Fundamentals, Branching, Remotes & Advanced Git',
      content: `អនុវត្តលំហាត់ទាំង ៥៖ (១) កំណត់ Git + init/add/commit; (២) បង្កើត \`feature-home\` & \`feature-about\` រួច Merge ចូល \`main\`; (៣) បង្កើត GitHub Repo, Push និង Clone ទៅ Folder ថ្មី; (៤) អនុវត្តជាក្រុម ៣ នាក់ប្រើ Branch + PR + Code Review; (៥) អនុវត្ត \`git stash\`, \`tag v1.0.0\`, \`revert HEAD\`, \`log --graph\` និង \`diff\`។`,
    },
    [BLOCK_IDS.ch28Heading]: {
      title: 'ជំពូកទី២៨៖ សំណួរប្រឡង ត្រួតពិនិត្យចំណេះដឹង និង Quiz អនុវត្ត',
    },
    [BLOCK_IDS.ch28Questions]: {
      title: 'សំណួរទ្រឹស្ដីទាំង ២០ និងសំណួរអនុវត្ត Commands ទាំង ១០',
      content: `### ផ្នែកទី១៖ សំណួរទ្រឹស្ដីទាំង ២០
1. តើ Git ជាអ្វី? 2. តើ GitHub ជាអ្វី? 3. តើ Git និង GitHub ខុសគ្នាដូចម្ដេច? 4. តើ VCS មានតួនាទីអ្វី? 5. តើ DVCS ជាអ្វី? 6. តើ Repository ជាអ្វី? 7. តើ Working Directory ជាអ្វី? 8. តើ Staging Area ជាអ្វី? 9. តើ Local និង Remote Repo ខុសគ្នាដូចម្ដេច? 10. តើ Commit ជាអ្វី? 11. តើ Branch ជាអ្វី? 12. តើ Merge ជាអ្វី? 13. តើ Merge Conflict ជាអ្វី? 14. តើ Pull Request មានតួនាទីអ្វី? 15. តើ Code Review ជាអ្វី? 16. តើ Git Stash ប្រើសម្រាប់អ្វី? 17. តើ Git Reset និង Git Revert ខុសគ្នាដូចម្ដេច? 18. តើ Git Rebase ជាអ្វី? 19. តើ \`.gitignore\` មានតួនាទីអ្វី? 20. តើ GitHub Actions ប្រើសម្រាប់អ្វី?

### ផ្នែកទី២៖ សំណួរអនុវត្តទាំង ១០
1. បង្កើត Git Repo ថ្មី · 2. Add ឯកសារទាំងអស់ទៅ Staging · 3. Commit ជាមួយ Message · 4. បង្កើត Branch \`feature-login\` · 5. Merge \`feature-login\` ចូល \`main\` · 6. Push ទៅ GitHub · 7. Clone Repo · 8. មើល Commit History · 9. ស្ដារឯកសារមិនទាន់ Stage · 10. បង្កើត Tag \`v1.0.0\`។`,
    },
    [BLOCK_IDS.ch28Quiz]: {
      title: 'សំណួរវាស់ស្ទង់ចំណេះដឹង Git & GitHub (១០ សំណួរ)',
      questions: [
        {
          question: '១. តើប្រយោគណាមួយពន្យល់ត្រឹមត្រូវពីភាពខុសគ្នារវាង Git និង GitHub?',
          options: [
            'Git និង GitHub ជាកម្មវិធីតែមួយដូចគ្នា',
            'Git ជា Distributed VCS នៅ Local; ចំណែក GitHub ជាវេទិកាអនឡាញសម្រាប់រក្សាទុក និងសហការគ្នា',
            'Git ត្រូវការ Internet រាល់ពេល Commit',
            'GitHub គ្រាន់តែជាកម្មវិធីសរសេរអត្ថបទ',
          ],
          explanation: 'Git គ្រប់គ្រងប្រវត្តិកូដនៅ Local/Distributed ចំណែក GitHub រក្សាទុក Remote Repository និងមានមុខងារ PR, Issues និង Actions។',
        },
        {
          question: '២. តើ Command ណាមួយប្រើសម្រាប់បង្កើត Git Repository ថ្មីក្នុង Folder បច្ចុប្បន្ន?',
          options: ['git start', 'git init', 'git clone new', 'git create'],
          explanation: 'git init បង្កើត Folder លាក់ .git ដើម្បីចាប់ផ្ដើមតាមដានកូដក្នុង Project ថ្មី។',
        },
        {
          question: '៣. តើតំបន់ណាមួយផ្ទុកឯកសារដែលបានជ្រើសរើសដោយ `git add` មុនពេល `git commit`?',
          options: ['Remote Repository', 'Staging Area', 'GitHub Pages', 'SSH Agent'],
          explanation: 'git add បញ្ចូលការផ្លាស់ប្ដូរទៅក្នុង Staging Area ដើម្បីត្រៀមបង្កើត Commit Snapshot។',
        },
        {
          question: '៤. តើ Command ណាមួយបង្កើត និងប្ដូរទៅ Branch ថ្មីឈ្មោះ `feature-login` ក្នុងពេលតែមួយ?',
          options: [
            'git branch feature-login',
            'git switch -c feature-login',
            'git merge feature-login',
            'git init feature-login',
          ],
          explanation: 'git switch -c <branch> បង្កើត Branch ថ្មីហើយផ្លាស់ទីទៅ Branch នោះក្នុង Command តែមួយ។',
        },
        {
          question: '៥. តើ `git fetch` និង `git pull` ខុសគ្នាដូចម្ដេច?',
          options: [
            'git fetch ទាញយកព័ត៌មានមកពិនិត្យដោយមិនទាន់ Merge; ចំណែក git pull ទាញយកហើយបញ្ចូលក្នុង Branch ភ្លាម',
            'git fetch លុប Commit លើ Remote',
            'git pull ផ្ញើ Commit ឡើងទៅ GitHub',
            'គ្មានភាពខុសគ្នាទេ',
          ],
          explanation: 'git fetch ទាញយកការផ្លាស់ប្ដូរពី Remote ដោយមិនប៉ះពាល់ Branch បច្ចុប្បន្ន ខណៈ git pull ធ្វើ Fetch រួច Merge/Rebase។',
        },
        {
          question: '៦. តើ Command ណាមួយបញ្ច្រាស Commit ចាស់នៅលើ Branch ដែលចែករំលែករួចដោយសុវត្ថិភាព?',
          options: ['git reset --hard HEAD~1', 'git revert COMMIT_ID', 'git stash clear', 'git push --force'],
          explanation: 'git revert បង្កើត Commit ថ្មីដើម្បីបញ្ច្រាសការផ្លាស់ប្ដូរដោយរក្សាប្រវត្តិ Commit ដដែល។',
        },
        {
          question: '៧. តើ `git stash apply` និង `git stash pop` ខុសគ្នាដូចម្ដេច?',
          options: [
            'pop យកការផ្លាស់ប្ដូរមកវិញហើយលុប Stash ចេញ; apply យកមកវិញតែរក្សា Stash ទុកដដែល',
            'apply លុប Branch ទាំងអស់',
            'pop ផ្ញើកូដទៅ GitHub',
            'ទាំងពីរលុបកូដចោលជារៀងរហូត',
          ],
          explanation: 'git stash pop អនុវត្ត Stash ហើយលុបវាចោលបើជោគជ័យ ចំណែក apply រក្សាទុកក្នុង Stash List។',
        },
        {
          question: '៨. តើ Command ណាមួយឈប់ Track ឯកសារ `.env` ដែលធ្លាប់ Commit រួចហើយ?',
          options: ['git ignore .env', 'git rm --cached .env', 'git reset .env', 'git clean .env'],
          explanation: 'git rm --cached ឈប់ Track ឯកសារពី Git Index ដោយមិនលុបឯកសារចេញពីកុំព្យូទ័រឡើយ។',
        },
        {
          question: '៩. ពេលភ្ជាប់ SSH Key ទៅ GitHub តើឯកសារណាមួយដែលត្រូវចម្លងដាក់ក្នុង GitHub Settings?',
          options: [
            'Private key (~/.ssh/id_ed25519)',
            'Public key (~/.ssh/id_ed25519.pub)',
            'ឯកសារ .env',
            'លេខសម្ងាត់គណនី GitHub',
          ],
          explanation: 'ត្រូវចែករំលែកតែ Public Key (.pub) ប៉ុណ្ណោះ — ហាមចែករំលែក Private Key ដាច់ខាត។',
        },
        {
          question: '១០. ក្នុង Conventional Commits តើ Prefix ណាបញ្ជាក់ពីការបន្ថែមមុខងារថ្មី?',
          options: ['fix:', 'feat:', 'chore:', 'docs:'],
          explanation: 'feat(scope): description សម្រាប់បន្ថែមមុខងារថ្មី ចំណែក fix: សម្រាប់ជួសជុល Bug។',
        },
      ],
    },
    [BLOCK_IDS.ch2930Conclusion]: {
      title: 'ជំពូកទី២៩ និងទី៣០៖ Best Practices ទាំង ១០, តារាងសមត្ថភាព ១៥ និងដំបូន្មានចុងក្រោយ',
      content: `### ជំពូកទី២៩៖ Best Practices ទាំង ១០
1. **Commit ឱ្យបានញឹកញាប់** នៅពេលបញ្ចប់ការងារតូចដែលមានន័យ។
2. **សរសេរ Commit Message ឱ្យមានន័យ** បញ្ជាក់ថាបន្ថែម ជួសជុល ឬកែប្រែអ្វី។
3. **ប្រើ Branch សម្រាប់មុខងារថ្មី** មិនអភិវឌ្ឍផ្ទាល់លើ \`main\`។
4. **Pull មុនពេលចាប់ផ្ដើមការងារ** ដើម្បីកាត់បន្ថយ Conflict។
5. **ប្រើ \`.gitignore\`** មិនបញ្ចូលឯកសារមិនចាំបាច់។
6. **កុំបង្ហោះ Password និង API Keys** (\`.env\`, Secret Keys) ទៅ GitHub។
7. **ធ្វើ Code Review មុន Merge** ទៅ Main Branch។
8. **ប្រើ Pull Request** ដើម្បីសហការជាក្រុមឱ្យមានរបៀប។
9. **កុំប្រើ Force Push ដោយមិនចាំបាច់** (គួរពិចារណា \`--force-with-lease\` និងសម្របសម្រួលជាមួយក្រុម)។
10. **រក្សា README ឱ្យបានល្អ** (គោលបំណង វិធីដំឡើង និងរបៀបប្រើ)។

### ជំពូកទី៣០៖ ចំណេះដឹងសំខាន់ៗទាំង ១៥
1. Git Installation · 2. Repository · 3. Git Add · 4. Git Commit · 5. Git Log · 6. Git Branch · 7. Git Merge · 8. GitHub Remote · 9. Git Push/Pull · 10. Pull Request · 11. Git Conflict · 12. Git Rebase · 13. Git Stash · 14. Git Reset/Revert · 15. GitHub Actions CI/CD។

**ដំបូន្មានចុងក្រោយ៖** អនុវត្តជាមួយ Project ពិតៗ (Portfolio, Blog, Dashboard) ដោយប្រើ Branch, Commit, Push, Pull Request និង Code Review រហូតស្ទាត់ជំនាញ។`,
    },
  },
};
