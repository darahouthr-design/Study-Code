import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { isOutdatedStarterLesson } from '../lib/courseLessons';
import { ADMIN_EMAIL, useAuth } from './AuthContext';
import {
  PROJECT_TEMPLATES,
  SEED_COURSES,
  SEED_EXERCISES,
  SEED_LESSONS,
} from '../data/curriculumSeed';
import type {
  CartItem,
  Course,
  Exercise,
  GithubSyncRecord,
  Lesson,
  NotificationItem,
  PlatformSettings,
  Project,
  StudentAchievement,
  StudentProgress,
} from '../types/academy';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  variant: 'success' | 'error' | 'info';
}

interface AcademyContextValue {
  courses: Course[];
  exercises: Exercise[];
  projects: Project[];
  progress: StudentProgress[];
  notifications: NotificationItem[];
  achievements: StudentAchievement[];
  cart: CartItem[];
  syncHistory: GithubSyncRecord[];
  platformSettings: PlatformSettings;
  cartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
  addToCart: (course: Course) => Promise<void>;
  removeFromCart: (courseId: string) => Promise<void>;
  markLessonCompleted: (courseId: string, lessonId: string, quizScore?: number, exercisePassed?: boolean) => Promise<void>;
  createProject: (name: string, templateId: string, description?: string) => Promise<string>;
  renameProject: (projectId: string, newName: string) => Promise<void>;
  duplicateProject: (project: Project) => Promise<string>;
  deleteProject: (projectId: string) => Promise<void>;
  markNotificationRead: (notificationId: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  createNotification: (payload: Omit<NotificationItem, 'id' | 'userId' | 'read' | 'createdAt'>) => Promise<void>;
  unlockAchievement: (badgeKey: string, title: string, description: string) => Promise<void>;
  seedInitialCurriculum: () => Promise<void>;
  loadingData: boolean;
}

const DEFAULT_SETTINGS: PlatformSettings = {
  appName: 'Code Master Academy',
  description: 'Online coding education and VS Code-inspired development platform.',
  defaultTheme: 'dark',
  allowRegistration: true,
  enableGithubSync: true,
  enableNotifications: true,
};

const AcademyContext = createContext<AcademyContextValue | undefined>(undefined);

export function AcademyProvider({ children }: { children: React.ReactNode }) {
  const { firebaseUser, isAdmin, isVerified, profile } = useAuth();
  const [courses, setCourses] = useState<Course[]>(SEED_COURSES);
  const [exercises, setExercises] = useState<Exercise[]>(SEED_EXERCISES);
  const [projects, setProjects] = useState<Project[]>([]);
  const [progress, setProgress] = useState<StudentProgress[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [achievements, setAchievements] = useState<StudentAchievement[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [syncHistory, setSyncHistory] = useState<GithubSyncRecord[]>([]);
  const [platformSettings, setPlatformSettings] = useState<PlatformSettings>(DEFAULT_SETTINGS);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [loadingData, setLoadingData] = useState(true);

  const pushToast = useCallback((toast: Omit<ToastMessage, 'id'>) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { ...toast, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Load platform settings & courses
  useEffect(() => {
    const unsubSettings = onSnapshot(
      doc(db, 'platformSettings', 'global'),
      (snap) => {
        if (snap.exists()) {
          setPlatformSettings(snap.data() as PlatformSettings);
        }
      },
      () => {}
    );

    let settled = false;
    const fallbackTimer = window.setTimeout(() => {
      if (!settled) {
        setLoadingData(false);
      }
    }, 3000);

    const coursesQuery = isAdmin
      ? query(collection(db, 'courses'))
      : query(collection(db, 'courses'), where('published', '==', true));

    const unsubCourses = onSnapshot(
      coursesQuery,
      (snap) => {
        settled = true;
        window.clearTimeout(fallbackTimer);
        if (!snap.empty) {
          const seedCourseMap = new Map(SEED_COURSES.map((sc) => [sc.id, sc]));
          const list = snap.docs.map((d) => {
            const data = d.data() as Course;
            const seeded = seedCourseMap.get(data.id);
            if (!seeded) return data;
            return {
              ...data,
              thumbnailUrl: data.thumbnailUrl || seeded.thumbnailUrl,
              highlightVideoUrl: data.highlightVideoUrl || seeded.highlightVideoUrl,
              introduction: data.introduction || seeded.introduction,
              objectives: data.objectives?.length ? data.objectives : seeded.objectives,
              finalProjectTitle: data.finalProjectTitle || seeded.finalProjectTitle,
              finalProjectDescription: data.finalProjectDescription || seeded.finalProjectDescription,
            };
          });
          const remoteIds = new Set(list.map((c) => c.id));
          for (const seeded of SEED_COURSES) {
            if (!remoteIds.has(seeded.id) && (seeded.published || isAdmin)) {
              list.push(seeded);
            }
          }
          list.sort((a, b) => {
            if (a.id === 'course-html5-foundations') return -1;
            if (b.id === 'course-html5-foundations') return 1;
            return a.level - b.level || a.title.localeCompare(b.title);
          });
          setCourses(list);
        } else {
          setCourses(SEED_COURSES);
        }
        setLoadingData(false);
      },
      () => {
        settled = true;
        window.clearTimeout(fallbackTimer);
        setCourses(SEED_COURSES);
        setLoadingData(false);
      }
    );

    const exercisesQuery = isAdmin
      ? query(collection(db, 'exercises'))
      : query(collection(db, 'exercises'), where('published', '==', true));

    const unsubExercises = onSnapshot(
      exercisesQuery,
      (snap) => {
        if (!snap.empty) {
          const list = snap.docs.map((d) => d.data() as Exercise);
          const remoteIds = new Set(list.map((ex) => ex.id));
          for (const seeded of SEED_EXERCISES) {
            if (!remoteIds.has(seeded.id) && (seeded.published || isAdmin)) {
              list.push(seeded);
            }
          }
          setExercises(list);
        } else {
          setExercises(SEED_EXERCISES);
        }
      },
      () => {
        setExercises(SEED_EXERCISES);
      }
    );

    return () => {
      window.clearTimeout(fallbackTimer);
      unsubSettings();
      unsubCourses();
      unsubExercises();
    };
  }, [isAdmin]);

  // Seed Firestore automatically when Master Admin signs in and /courses is empty
  const seedInitialCurriculum = useCallback(async () => {
    if (!isAdmin || !firebaseUser || !isVerified) return;

    const isBootstrapAdmin =
      (firebaseUser.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase();
    if (!isBootstrapAdmin) {
      try {
        const grantSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
        if (!grantSnap.exists()) return;
      } catch {
        return;
      }
    }

    try {
      const [existingCoursesSnap, existingExercisesSnap, settingsSnap] = await Promise.all([
        getDocs(collection(db, 'courses')),
        getDocs(collection(db, 'exercises')),
        getDoc(doc(db, 'platformSettings', 'global')),
      ]);

      const existingCourseIds = new Set(existingCoursesSnap.docs.map((d) => d.id));
      const existingExerciseIds = new Set(existingExercisesSnap.docs.map((d) => d.id));

      // Step 1: Write missing courses, exercises, and platformSettings first so parent course docs exist
      const coursesBatch = writeBatch(db);
      let coursesBatchCount = 0;

      for (const course of SEED_COURSES) {
        if (!existingCourseIds.has(course.id)) {
          coursesBatch.set(doc(db, 'courses', course.id), {
            ...course,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          coursesBatchCount += 1;
        }
      }
      for (const ex of SEED_EXERCISES) {
        if (!existingExerciseIds.has(ex.id)) {
          coursesBatch.set(doc(db, 'exercises', ex.id), {
            ...ex,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          coursesBatchCount += 1;
        }
      }
      if (!settingsSnap.exists()) {
        coursesBatch.set(doc(db, 'platformSettings', 'global'), {
          ...DEFAULT_SETTINGS,
          updatedAt: serverTimestamp(),
        });
        coursesBatchCount += 1;
      }

      if (coursesBatchCount > 0) {
        await coursesBatch.commit();
      }

      // Step 2: Write missing starter lessons now that all parent /courses/{courseId} docs exist
      const lessonsBatch = writeBatch(db);
      let lessonsBatchCount = 0;

      const existingCoursesMap = new Map(existingCoursesSnap.docs.map((d) => [d.id, d.data() as Course]));

      for (const course of SEED_COURSES) {
        const lessons = SEED_LESSONS[course.id] || [];
        if (lessons.length === 0) continue;
        const existingCourse = existingCoursesMap.get(course.id);
        const deletedSeeds = new Set(existingCourse?.deletedSeedLessonIds || []);
        const existingLessonsSnap = await getDocs(collection(db, 'courses', course.id, 'lessons'));
        const existingLessonsMap = new Map(existingLessonsSnap.docs.map((d) => [d.id, d.data()]));
        let addedForCourse = 0;
        for (const lesson of lessons) {
          if (deletedSeeds.has(lesson.id)) continue;
          const existingDoc = existingLessonsMap.get(lesson.id);
          if (!existingDoc) {
            lessonsBatch.set(doc(db, 'courses', course.id, 'lessons', lesson.id), {
              ...lesson,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            lessonsBatchCount += 1;
            addedForCourse += 1;
          } else if (isOutdatedStarterLesson(existingDoc, lesson) && existingDoc.createdAt) {
            lessonsBatch.set(doc(db, 'courses', course.id, 'lessons', lesson.id), {
              ...lesson,
              createdAt: existingDoc.createdAt,
              updatedAt: serverTimestamp(),
            });
            lessonsBatchCount += 1;
          }
        }
        const needsCourseMetaUpgrade =
          (course.id === 'course-php-backend' ||
            course.id === 'course-sql-analytics' ||
            course.id === 'course-c-systems' ||
            course.id === 'course-csharp-dotnet' ||
            course.id === 'course-dart-mastery' ||
            course.id === 'course-flutter-sidekick') &&
          existingCourse &&
          existingCourse.createdAt &&
          (!existingCourse.introduction ||
            !existingCourse.objectives?.length ||
            !existingCourse.finalProjectTitle ||
            existingCourse.lessonCount !== existingLessonsMap.size + addedForCourse);

        if (needsCourseMetaUpgrade && existingCourse) {
          lessonsBatch.set(doc(db, 'courses', course.id), {
            ...existingCourse,
            description: course.description,
            introduction: existingCourse.introduction || course.introduction,
            objectives: existingCourse.objectives?.length ? existingCourse.objectives : course.objectives,
            finalProjectTitle: existingCourse.finalProjectTitle || course.finalProjectTitle,
            finalProjectDescription:
              existingCourse.finalProjectDescription || course.finalProjectDescription,
            estimatedHours: course.estimatedHours ?? existingCourse.estimatedHours,
            lessonCount: existingLessonsMap.size + addedForCourse,
            createdAt: existingCourse.createdAt,
            updatedAt: serverTimestamp(),
          });
          lessonsBatchCount += 1;
        } else if (addedForCourse > 0 && existingCourseIds.has(course.id)) {
          lessonsBatch.update(doc(db, 'courses', course.id), {
            lessonCount: existingLessonsMap.size + addedForCourse,
            updatedAt: serverTimestamp(),
          });
          lessonsBatchCount += 1;
        }
      }

      if (lessonsBatchCount > 0) {
        await lessonsBatch.commit();
      }

      if (coursesBatchCount > 0 || lessonsBatchCount > 0) {
        pushToast({ title: 'Curriculum initialized in database', variant: 'success' });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'courses');
    }
  }, [isAdmin, firebaseUser, isVerified, pushToast]);

  useEffect(() => {
    if (isAdmin && firebaseUser && isVerified) {
      seedInitialCurriculum().catch(() => {});
    }
  }, [isAdmin, firebaseUser, isVerified, seedInitialCurriculum]);

  // User-scoped real-time subscriptions
  useEffect(() => {
    if (!firebaseUser || !isVerified) {
      setProjects([]);
      setProgress([]);
      setNotifications([]);
      setAchievements([]);
      setCart([]);
      setSyncHistory([]);
      return;
    }

    const uid = firebaseUser.uid;

    const unsubProjects = onSnapshot(
      query(collection(db, 'projects'), where('ownerId', '==', uid)),
      (snap) => {
        const list = snap.docs.map((d) => d.data() as Project);
        setProjects(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'projects')
    );

    const unsubProgress = onSnapshot(
      collection(db, 'users', uid, 'progress'),
      (snap) => setProgress(snap.docs.map((d) => d.data() as StudentProgress)),
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/progress`)
    );

    const unsubNotifs = onSnapshot(
      query(collection(db, 'users', uid, 'notifications'), orderBy('createdAt', 'desc')),
      (snap) => setNotifications(snap.docs.map((d) => d.data() as NotificationItem)),
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/notifications`)
    );

    const unsubAchievements = onSnapshot(
      collection(db, 'users', uid, 'achievements'),
      (snap) => setAchievements(snap.docs.map((d) => d.data() as StudentAchievement)),
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/achievements`)
    );

    const unsubCart = onSnapshot(
      collection(db, 'users', uid, 'cart'),
      (snap) => setCart(snap.docs.map((d) => d.data() as CartItem)),
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/cart`)
    );

    const unsubSync = onSnapshot(
      query(collection(db, 'users', uid, 'githubSyncHistory'), orderBy('syncedAt', 'desc')),
      (snap) => setSyncHistory(snap.docs.map((d) => d.data() as GithubSyncRecord)),
      (err) => handleFirestoreError(err, OperationType.LIST, `users/${uid}/githubSyncHistory`)
    );

    return () => {
      unsubProjects();
      unsubProgress();
      unsubNotifs();
      unsubAchievements();
      unsubCart();
      unsubSync();
    };
  }, [firebaseUser, isVerified]);

  const createNotification = useCallback(
    async (payload: Omit<NotificationItem, 'id' | 'userId' | 'read' | 'createdAt'>) => {
      if (!firebaseUser || !isVerified) return;
      const id = `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      try {
        await setDoc(doc(db, 'users', firebaseUser.uid, 'notifications', id), {
          id,
          userId: firebaseUser.uid,
          type: payload.type,
          title: payload.title,
          message: payload.message,
          read: false,
          ...(payload.link ? { link: payload.link } : {}),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${firebaseUser.uid}/notifications/${id}`);
      }
    },
    [firebaseUser, isVerified]
  );

  const unlockAchievement = useCallback(
    async (badgeKey: string, title: string, description: string) => {
      if (!firebaseUser || !isVerified) return;
      if (achievements.some((a) => a.badgeKey === badgeKey)) return;
      const id = `ach-${badgeKey}`;
      try {
        await setDoc(doc(db, 'users', firebaseUser.uid, 'achievements', id), {
          id,
          userId: firebaseUser.uid,
          badgeKey,
          title,
          description,
          unlockedAt: serverTimestamp(),
        });
        await createNotification({
          type: 'achievement',
          title: `Achievement Unlocked: ${title}`,
          message: description,
          link: '/achievements',
        });
        pushToast({ title: `Badge Unlocked: ${title}`, description, variant: 'success' });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${firebaseUser.uid}/achievements/${id}`);
      }
    },
    [firebaseUser, isVerified, achievements, createNotification, pushToast]
  );

  const addToCart = async (course: Course) => {
    if (!firebaseUser || !isVerified) {
      pushToast({ title: 'Sign in required', description: 'Please sign in to save courses.', variant: 'info' });
      return;
    }
    try {
      await setDoc(doc(db, 'users', firebaseUser.uid, 'cart', course.id), {
        courseId: course.id,
        userId: firebaseUser.uid,
        title: course.title,
        language: course.language,
        levelLabel: course.levelLabel,
        addedAt: serverTimestamp(),
      });
      pushToast({ title: 'Saved to Learning Cart', description: course.title, variant: 'success' });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `users/${firebaseUser.uid}/cart/${course.id}`);
    }
  };

  const removeFromCart = async (courseId: string) => {
    if (!firebaseUser || !isVerified) return;
    try {
      await deleteDoc(doc(db, 'users', firebaseUser.uid, 'cart', courseId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${firebaseUser.uid}/cart/${courseId}`);
    }
  };

  const markLessonCompleted = async (
    courseId: string,
    lessonId: string,
    quizScore?: number,
    exercisePassed?: boolean
  ) => {
    if (!firebaseUser || !isVerified) return;
    const uid = firebaseUser.uid;
    const progressId = `${courseId}__${lessonId}`;
    const ref = doc(db, 'users', uid, 'progress', progressId);

    try {
      const snap = await getDoc(ref);
      const wasCompleted = snap.exists() && snap.data()?.completed === true;

      if (!snap.exists()) {
        await setDoc(ref, {
          id: progressId,
          userId: uid,
          courseId,
          lessonId,
          completed: true,
          ...(typeof quizScore === 'number' ? { quizScore } : {}),
          ...(typeof exercisePassed === 'boolean' ? { exercisePassed } : {}),
          updatedAt: serverTimestamp(),
        });
      } else {
        await updateDoc(ref, {
          completed: true,
          ...(typeof quizScore === 'number' ? { quizScore } : {}),
          ...(typeof exercisePassed === 'boolean' ? { exercisePassed } : {}),
          updatedAt: serverTimestamp(),
        });
      }

      if (!wasCompleted && profile) {
        const nextCount = (profile.completedLessonsCount || 0) + 1;
        const nextPoints = (profile.totalPoints || 0) + 25;
        await updateDoc(doc(db, 'users', uid), {
          completedLessonsCount: nextCount,
          totalPoints: nextPoints,
          updatedAt: serverTimestamp(),
        });
        await createNotification({
          type: 'lesson_completed',
          title: 'Lesson Completed',
          message: 'You earned +25 XP toward your engineering streak.',
          link: `/courses/${courseId}`,
        });
        if (nextCount === 1) {
          await unlockAchievement('first-lesson', 'First Commit', 'Completed your very first coding lesson.');
        } else if (nextCount >= 5) {
          await unlockAchievement('five-lessons', 'Momentum Builder', 'Completed 5 academy lessons.');
        }
      }
      pushToast({ title: 'Lesson marked as completed', variant: 'success' });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${uid}/progress/${progressId}`);
    }
  };

  const createProject = async (name: string, templateId: string, description = '') => {
    if (!firebaseUser || !isVerified) throw new Error('Sign in required');
    const uid = firebaseUser.uid;
    const template = PROJECT_TEMPLATES.find((t) => t.id === templateId) || PROJECT_TEMPLATES[0];
    const projectId = `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

    try {
      await setDoc(doc(db, 'projects', projectId), {
        id: projectId,
        ownerId: uid,
        name: name.trim() || template.name,
        description: description.trim() || template.description,
        template: template.id,
        language: template.language,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      for (const file of template.files) {
        const fileId = `file-${Math.random().toString(36).slice(2, 9)}`;
        await setDoc(doc(db, 'projects', projectId, 'files', fileId), {
          id: fileId,
          projectId,
          ownerId: uid,
          path: file.path,
          name: file.name,
          type: file.type,
          language: file.language,
          content: file.content,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      await unlockAchievement('first-project', 'Workspace Architect', 'Created your first coding project.');
      pushToast({ title: 'Project Created', description: name || template.name, variant: 'success' });
      return projectId;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${projectId}`);
    }
  };

  const renameProject = async (projectId: string, newName: string) => {
    if (!firebaseUser || !isVerified) return;
    try {
      await updateDoc(doc(db, 'projects', projectId), {
        name: newName.trim(),
        updatedAt: serverTimestamp(),
      });
      pushToast({ title: 'Project renamed', variant: 'success' });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `projects/${projectId}`);
    }
  };

  const duplicateProject = async (project: Project) => {
    if (!firebaseUser || !isVerified) throw new Error('Sign in required');
    const uid = firebaseUser.uid;
    const newId = `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    try {
      await setDoc(doc(db, 'projects', newId), {
        id: newId,
        ownerId: uid,
        name: `${project.name} (Copy)`,
        description: project.description || '',
        template: project.template,
        language: project.language,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      const filesSnap = await getDocs(
        query(collection(db, 'projects', project.id, 'files'), where('ownerId', '==', uid))
      );
      for (const f of filesSnap.docs) {
        const data = f.data();
        const fileId = `file-${Math.random().toString(36).slice(2, 9)}`;
        await setDoc(doc(db, 'projects', newId, 'files', fileId), {
          id: fileId,
          projectId: newId,
          ownerId: uid,
          path: data.path,
          name: data.name,
          type: data.type,
          language: data.language,
          content: data.content,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      pushToast({ title: 'Project duplicated', variant: 'success' });
      return newId;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `projects/${newId}`);
    }
  };

  const deleteProject = async (projectId: string) => {
    if (!firebaseUser || !isVerified) {
      throw new Error('Sign in required to delete a project.');
    }
    const uid = firebaseUser.uid;
    try {
      const [filesSnap, versionsSnap] = await Promise.all([
        getDocs(query(collection(db, 'projects', projectId, 'files'), where('ownerId', '==', uid))),
        getDocs(query(collection(db, 'projects', projectId, 'versions'), where('ownerId', '==', uid))),
      ]);

      const subDocRefs = [
        ...filesSnap.docs.map((d) => d.ref),
        ...versionsSnap.docs.map((d) => d.ref),
      ];
      for (let i = 0; i < subDocRefs.length; i += 400) {
        const batch = writeBatch(db);
        for (const ref of subDocRefs.slice(i, i + 400)) {
          batch.delete(ref);
        }
        await batch.commit();
      }

      await deleteDoc(doc(db, 'projects', projectId));
      setProjects((prev) => prev.filter((p) => p.id !== projectId));
      pushToast({ title: 'Project deleted', variant: 'info' });
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${projectId}`);
    }
  };

  const markNotificationRead = async (notificationId: string) => {
    if (!firebaseUser || !isVerified) return;
    try {
      await updateDoc(doc(db, 'users', firebaseUser.uid, 'notifications', notificationId), {
        read: true,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${firebaseUser.uid}/notifications/${notificationId}`);
    }
  };

  const markAllNotificationsRead = async () => {
    if (!firebaseUser || !isVerified) return;
    const unread = notifications.filter((n) => !n.read);
    for (const item of unread) {
      await updateDoc(doc(db, 'users', firebaseUser.uid, 'notifications', item.id), {
        read: true,
      });
    }
  };

  return (
    <AcademyContext.Provider
      value={{
        courses,
        exercises,
        projects,
        progress,
        notifications,
        achievements,
        cart,
        syncHistory,
        platformSettings,
        cartDrawerOpen,
        setCartDrawerOpen,
        toasts,
        pushToast,
        dismissToast,
        addToCart,
        removeFromCart,
        markLessonCompleted,
        createProject,
        renameProject,
        duplicateProject,
        deleteProject,
        markNotificationRead,
        markAllNotificationsRead,
        createNotification,
        unlockAchievement,
        seedInitialCurriculum,
        loadingData,
      }}
    >
      {children}
    </AcademyContext.Provider>
  );
}

export function useAcademy() {
  const ctx = useContext(AcademyContext);
  if (!ctx) throw new Error('useAcademy must be used within AcademyProvider');
  return ctx;
}
