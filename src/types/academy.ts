export type UserRole = 'guest' | 'student' | 'admin';
export type AccountStatus = 'active' | 'suspended';
export type DifficultyLevel = 'Beginner' | 'Elementary' | 'Intermediate' | 'Advanced' | 'Professional';

export interface EditorSettings {
  fontSize: number;
  fontFamily: string;
  tabSize: number;
  lineHeight: number;
  wordWrap: 'on' | 'off';
  theme: 'vs-dark' | 'light';
  minimap: boolean;
  installedExtensions?: string[];
  disabledExtensions?: string[];
  colorThemeId?: string;
  iconThemeId?: string;
  formatOnSave?: boolean;
  autoCloseTags?: boolean;
  autoRenameTags?: boolean;
  indentGuides?: boolean;
  autoSave?: boolean;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  role: 'student' | 'admin';
  status: AccountStatus;
  streakDays: number;
  totalPoints: number;
  completedLessonsCount: number;
  editorSettings?: EditorSettings;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type StudentGender = 'male' | 'female' | 'other';

export interface StudentRegistrationInput {
  studentName: string;
  gender: StudentGender;
  dateOfBirth: string;
  birthplace: string;
  currentAddress: string;
  nationalId: string;
  phoneNumber: string;
}

export interface UserPrivateInfo {
  uid: string;
  email: string;
  emailVerified: boolean;
  githubUsername?: string;
  githubAvatarUrl?: string;
  githubConnectedAt?: string;
  studentName?: string;
  gender?: StudentGender;
  dateOfBirth?: string;
  birthplace?: string;
  currentAddress?: string;
  nationalId?: string;
  phoneNumber?: string;
  registrationCompleted?: boolean;
  registeredAt?: string;
  updatedAt?: unknown;
}

export type LessonBlockType =
  | 'heading'
  | 'paragraph'
  | 'image'
  | 'video'
  | 'code'
  | 'explanation'
  | 'warning'
  | 'info'
  | 'exercise'
  | 'quiz'
  | 'downloadable';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
}

export interface LessonBlock {
  id: string;
  type: LessonBlockType;
  title?: string;
  content?: string;
  language?: string;
  imageUrl?: string;
  videoUrl?: string;
  fileName?: string;
  starterCode?: string;
  expectedOutput?: string;
  questions?: QuizQuestion[];
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  category: string;
  language: string;
  level: 1 | 2 | 3 | 4 | 5;
  levelLabel: DifficultyLevel;
  description: string;
  introduction?: string;
  objectives?: string[];
  thumbnailUrl?: string;
  highlightVideoUrl?: string;
  lessonCount?: number;
  estimatedHours?: number;
  published: boolean;
  featured?: boolean;
  finalProjectTitle?: string;
  finalProjectDescription?: string;
  deletedSeedLessonIds?: string[];
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface Lesson {
  id: string;
  courseId: string;
  orderIndex: number;
  title: string;
  description: string;
  objectives?: string[];
  blocks: LessonBlock[];
  expectedOutput?: string;
  commonMistakes?: string[];
  summary?: string;
  durationMinutes?: number;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ExerciseTestCase {
  input: string;
  expectedOutput: string;
  label: string;
}

export interface Exercise {
  id: string;
  courseId: string;
  lessonId?: string;
  title: string;
  description: string;
  language: string;
  difficulty: DifficultyLevel;
  points: number;
  timeLimitMs?: number;
  starterCode: string;
  expectedOutput: string;
  testCases?: ExerciseTestCase[];
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface StudentProgress {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  quizScore?: number;
  exercisePassed?: boolean;
  lastCodeSnapshot?: string;
  updatedAt?: unknown;
}

export interface Project {
  id: string;
  ownerId: string;
  name: string;
  description?: string;
  template: string;
  language: string;
  githubRepo?: string;
  githubBranch?: string;
  lastSyncedAt?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectFile {
  id: string;
  projectId: string;
  ownerId: string;
  path: string;
  name: string;
  type: 'file' | 'folder';
  language: string;
  content: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProjectVersion {
  id: string;
  projectId: string;
  ownerId: string;
  label: string;
  fileCount: number;
  createdAt?: unknown;
}

export interface NotificationItem {
  id: string;
  userId: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt?: unknown;
}

export interface StudentAchievement {
  id: string;
  userId: string;
  badgeKey: string;
  title: string;
  description: string;
  unlockedAt?: unknown;
}

export interface CartItem {
  courseId: string;
  userId: string;
  title: string;
  language: string;
  levelLabel: string;
  addedAt?: unknown;
}

export interface GithubSyncRecord {
  id: string;
  userId: string;
  projectId: string;
  projectName?: string;
  repoFullName: string;
  branch: string;
  action: 'push' | 'pull' | 'create_repo';
  commitMessage?: string;
  status: 'success' | 'failed';
  syncedAt?: unknown;
}

export interface PlatformSettings {
  appName: string;
  description: string;
  defaultTheme: 'dark' | 'light';
  allowRegistration: boolean;
  enableGithubSync: boolean;
  enableNotifications: boolean;
  updatedAt?: unknown;
}
