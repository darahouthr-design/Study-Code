import { collection, getDocs, orderBy, query, where, type Query } from 'firebase/firestore';
import { db } from './firebase';
import { SEED_LESSONS } from '../data/curriculumSeed';
import type { Lesson } from '../types/academy';

const UPGRADEABLE_STARTER_IDS = new Set([
  'lesson-css3-1',
  'lesson-css3-2',
  'lesson-course-git-github-1',
  'lesson-html5-1',
  'lesson-html5-2',
  'lesson-js-1',
  'lesson-js-2',
  'lesson-py-1',
  'lesson-py-2',
  'lesson-course-php-backend-1',
  'lesson-course-php-backend-2',
  'lesson-course-php-backend-3',
  'lesson-course-php-backend-4',
  'lesson-course-php-backend-5',
  'lesson-course-php-backend-6',
  'lesson-course-php-backend-7',
  'lesson-course-sql-analytics-1',
  'lesson-course-c-systems-1',
  'lesson-course-csharp-dotnet-1',
  'lesson-course-dart-mastery-1',
  'lesson-course-flutter-sidekick-1',
  'lesson-course-uxui-figma-1',
  'lesson-html5-0-complete-guide',
]);

export function isOutdatedStarterLesson(
  existingDoc: Partial<Lesson> | Record<string, unknown>,
  seeded: Lesson
): boolean {
  if (!UPGRADEABLE_STARTER_IDS.has(seeded.id)) return false;
  const blocks = Array.isArray(existingDoc.blocks) ? existingDoc.blocks : [];
  if (blocks.length <= 8 && seeded.blocks.length > 8) {
    return true;
  }
  if (seeded.id === 'lesson-course-php-backend-1') {
    const isLegacySingleLessonPhpSeed =
      existingDoc.title === 'Core PHP Fundamentals' ||
      blocks.some((b) => (b as { id?: string })?.id === 'lesson-course-php-backend-1-b48');
    if (isLegacySingleLessonPhpSeed) {
      return true;
    }
  }
  return false;
}

export function getSeedLessonsForCourse(
  courseId: string,
  deletedSeedLessonIds?: string[],
  includeUnpublished = false
): Lesson[] {
  const deletedSeeds = new Set(deletedSeedLessonIds || []);
  return (SEED_LESSONS[courseId] || [])
    .filter((s) => !deletedSeeds.has(s.id) && (s.published || includeUnpublished))
    .sort((a, b) => a.orderIndex - b.orderIndex);
}

export function mergeFirestoreAndSeedLessons(
  docs: Lesson[],
  seedList: Lesson[],
  includeUnpublished = false
): Lesson[] {
  const byId = new Map<string, Lesson>();
  for (const s of seedList) {
    if (s.published || includeUnpublished) {
      byId.set(s.id, s);
    }
  }
  for (const lesson of docs) {
    const seeded = byId.get(lesson.id);
    const isStaleStarter = Boolean(seeded && isOutdatedStarterLesson(lesson, seeded));
    if (!isStaleStarter) {
      byId.set(lesson.id, lesson);
    }
  }
  return Array.from(byId.values()).sort((a, b) => a.orderIndex - b.orderIndex);
}

async function getDocsWithTimeout(q: Query, timeoutMs = 5000) {
  let timer: number | undefined;
  try {
    return await Promise.race([
      getDocs(q),
      new Promise<never>((_, reject) => {
        timer = window.setTimeout(() => {
          reject(new Error('Firestore lesson query timed out'));
        }, timeoutMs);
      }),
    ]);
  } finally {
    if (timer !== undefined) {
      window.clearTimeout(timer);
    }
  }
}

export async function fetchCourseLessonsResilient(
  courseId: string,
  options: {
    isAdmin: boolean;
    deletedSeedLessonIds?: string[];
    ordered?: boolean;
    timeoutMs?: number;
  }
): Promise<Lesson[]> {
  const { isAdmin, deletedSeedLessonIds, ordered = false, timeoutMs = 5000 } = options;
  const seedList = getSeedLessonsForCourse(courseId, deletedSeedLessonIds, isAdmin);

  const q = ordered
    ? query(collection(db, 'courses', courseId, 'lessons'), orderBy('orderIndex', 'asc'))
    : isAdmin
    ? query(collection(db, 'courses', courseId, 'lessons'))
    : query(collection(db, 'courses', courseId, 'lessons'), where('published', '==', true));

  const snap = await getDocsWithTimeout(q, timeoutMs);
  if (snap.empty) {
    return seedList;
  }
  const remoteLessons = snap.docs.map((d) => d.data() as Lesson);
  return mergeFirestoreAndSeedLessons(remoteLessons, seedList, isAdmin);
}
