import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { deleteDoc, doc, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { BookOpen, Edit3, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { useAcademy } from '../../contexts/AcademyContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { COURSE_IMAGES, LEARNING_LEVELS, PROGRAMMING_CATEGORIES } from '../../data/curriculumSeed';
import type { Course, DifficultyLevel } from '../../types/academy';

export function AdminCoursesPage() {
  const { courses, pushToast } = useAcademy();
  const { t, localizeCourse, localizeLevel } = useLanguage();
  const [editing, setEditing] = useState<Course | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(PROGRAMMING_CATEGORIES[0]);
  const [language, setLanguage] = useState('javascript');
  const [level, setLevel] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [description, setDescription] = useState('');
  const [introduction, setIntroduction] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState(COURSE_IMAGES.web);
  const [published, setPublished] = useState(true);

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setCategory(PROGRAMMING_CATEGORIES[0]);
    setLanguage('javascript');
    setLevel(1);
    setDescription('');
    setIntroduction('');
    setThumbnailUrl(COURSE_IMAGES.web);
    setPublished(true);
    setShowForm(true);
  };

  const openEdit = (course: Course) => {
    setEditing(course);
    setTitle(course.title);
    setCategory(course.category);
    setLanguage(course.language);
    setLevel(course.level);
    setDescription(course.description);
    setIntroduction(course.introduction || '');
    setThumbnailUrl(course.thumbnailUrl || COURSE_IMAGES.web);
    setPublished(course.published);
    setShowForm(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const id = editing?.id || `course-${Date.now()}`;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || id;
    const levelLabel = (LEARNING_LEVELS.find((l) => l.level === level)?.label || 'Beginner') as DifficultyLevel;

    try {
      if (editing) {
        await updateDoc(doc(db, 'courses', id), {
          title: title.trim(),
          slug,
          category,
          language,
          level,
          levelLabel,
          description: description.trim(),
          introduction: introduction.trim(),
          thumbnailUrl: thumbnailUrl.trim(),
          published,
          updatedAt: serverTimestamp(),
        });
        pushToast({ title: 'Course updated', variant: 'success' });
      } else {
        await setDoc(doc(db, 'courses', id), {
          id,
          title: title.trim(),
          slug,
          category,
          language,
          level,
          levelLabel,
          description: description.trim(),
          introduction: introduction.trim(),
          objectives: ['Master core principles', 'Complete practical exercises'],
          thumbnailUrl: thumbnailUrl.trim(),
          lessonCount: 0,
          estimatedHours: 8,
          published,
          featured: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        pushToast({ title: 'Course created', variant: 'success' });
      }
      setShowForm(false);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `courses/${id}`);
    }
  };

  const togglePublish = async (course: Course) => {
    try {
      await updateDoc(doc(db, 'courses', course.id), {
        published: !course.published,
        updatedAt: serverTimestamp(),
      });
      pushToast({ title: course.published ? 'Course unpublished' : 'Course published', variant: 'info' });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `courses/${course.id}`);
    }
  };

  const handleDelete = async (courseId: string) => {
    try {
      await deleteDoc(doc(db, 'courses', courseId));
      pushToast({ title: 'Course deleted', variant: 'info' });
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `courses/${courseId}`);
    }
  };

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.coursesTitle')}
        breadcrumbs={[{ label: t('nav.admin'), to: '/admin' }, { label: t('nav.courses') }]}
        actions={
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            <Plus className="w-3.5 h-3.5" />
            {t('admin.newCourse')}
          </button>
        }
      >
        <div className="space-y-6">
          {showForm && (
            <form
              onSubmit={handleSave}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold">{editing ? t('admin.editCourse') : t('admin.createCourse')}</h2>
                <button type="button" onClick={() => setShowForm(false)} className="text-xs text-slate-500">
                  {t('common.cancel')}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium">{t('projects.nameLabel')}</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium">{t('courses.allCategories')}</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    {PROGRAMMING_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium">{t('common.language')}</label>
                  <input
                    type="text"
                    required
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium">{t('courses.allLevels')}</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                  >
                    {LEARNING_LEVELS.map((l) => (
                      <option key={l.level} value={l.level}>
                        L{l.level}: {localizeLevel(l.label)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium">Thumbnail Artwork</label>
                <select
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                >
                  <option value={COURSE_IMAGES.web}>Web Architecture Artwork</option>
                  <option value={COURSE_IMAGES.python}>Python & Data Systems Artwork</option>
                  <option value={COURSE_IMAGES.dart}>Dart 3 & Multi-Platform Artwork</option>
                  <option value={COURSE_IMAGES.flutterSidekick}>Flutter Sidekick & FVM Artwork</option>
                  <option value={COURSE_IMAGES.security}>Systems & Security Enclave Artwork</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium">{t('projects.descLabel')}</label>
                <textarea
                  rows={2}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium">Introduction</label>
                <textarea
                  rows={3}
                  value={introduction}
                  onChange={(e) => setIntroduction(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium">
                <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
                {t('admin.publishNow')}
              </label>

              <div>
                <button type="submit" className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700">
                  {editing ? t('admin.updateCourse') : t('admin.createCourse')}
                </button>
              </div>
            </form>
          )}

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-[#8B949E]">
                <tr>
                  <th className="py-3 px-4">{t('admin.cardCourses')}</th>
                  <th className="py-3 px-4">{t('courses.allCategories')}</th>
                  <th className="py-3 px-4">{t('courses.allLevels')}</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">{t('common.edit')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {courses.map((rawCourse) => {
                  const course = localizeCourse(rawCourse);
                  return (
                    <tr key={course.id} className="hover:bg-slate-50 dark:hover:bg-[#1C2128]">
                      <td className="py-3 px-4 font-semibold">{course.title}</td>
                      <td className="py-3 px-4 text-slate-600 dark:text-[#8B949E]">{course.category}</td>
                      <td className="py-3 px-4 tabular-nums">
                        L{course.level} · {localizeLevel(course.levelLabel)}
                      </td>
                      <td className="py-3 px-4">
                        {course.published ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">{t('admin.published')}</span>
                        ) : (
                          <span className="text-amber-600 dark:text-amber-400 font-medium">{t('admin.draft')}</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                        <Link
                          to={`/admin/lessons?courseId=${encodeURIComponent(rawCourse.id)}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-blue-500/30 bg-blue-600/10 text-blue-600 dark:text-blue-400 hover:bg-blue-600/20 text-[11px] font-semibold align-middle"
                          title={t('admin.manageLessons')}
                        >
                          <BookOpen className="w-3 h-3" />
                          {t('admin.manageLessons')}
                        </Link>
                        <button
                          type="button"
                          onClick={() => togglePublish(rawCourse)}
                          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800"
                          title={course.published ? 'Unpublish' : 'Publish'}
                        >
                          {course.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(rawCourse)}
                          className="p-1.5 rounded hover:bg-slate-200 dark:hover:bg-slate-800"
                          title={t('common.edit')}
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(course.id)}
                          className="p-1.5 rounded hover:bg-rose-100 dark:hover:bg-rose-950/40 text-rose-500"
                          title={t('common.delete')}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </AppShell>
    </AdminGuard>
  );
}
