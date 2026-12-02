import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS, type AppLanguage } from '../i18n/translations';
import { localizeCourseData, localizeExerciseData, localizeLessonData } from '../i18n/curriculumKh';
import type { Course, DifficultyLevel, Exercise, Lesson } from '../types/academy';

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (lang: AppLanguage) => void;
  toggleLang: () => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  localizeCourse: (course: Course) => Course;
  localizeLesson: (lesson: Lesson) => Lesson;
  localizeExercise: (exercise: Exercise) => Exercise;
  localizeLevel: (level: DifficultyLevel | string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const STORAGE_KEY = 'cma_language';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === 'kh' ? 'kh' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === 'kh' ? 'km' : 'en';
  }, [lang]);

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'kh' : 'en'));
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
      let text = dict[key] ?? TRANSLATIONS.en[key] ?? key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) {
          text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
        }
      }
      return text;
    },
    [lang]
  );

  const localizeCourse = useCallback(
    (course: Course) => localizeCourseData(course, lang),
    [lang]
  );

  const localizeLesson = useCallback(
    (lesson: Lesson) => localizeLessonData(lesson, lang),
    [lang]
  );

  const localizeExercise = useCallback(
    (exercise: Exercise) => localizeExerciseData(exercise, lang),
    [lang]
  );

  const localizeLevel = useCallback(
    (level: DifficultyLevel | string) => {
      const key = `level.${level}`;
      return TRANSLATIONS[lang][key] || level;
    },
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t,
        localizeCourse,
        localizeLesson,
        localizeExercise,
        localizeLevel,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
