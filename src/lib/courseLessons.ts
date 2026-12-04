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
  'lesson-course-php-backend-1',
  'lesson-html5-0-complete-guide',
]);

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
    const isStaleStarter =
      Boolean(seeded) &&
      UPGRADEABLE_STARTER_IDS.has(lesson.id) &&
      (lesson.blocks?.length || 0) <= 8 &&
      (seeded?.blocks.length || 0) > 8;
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
