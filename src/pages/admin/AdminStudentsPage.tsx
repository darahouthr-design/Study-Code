import { useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { Search, Shield, UserCheck, UserX } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { AdminGuard } from '../../components/auth/AdminGuard';
import { useAcademy } from '../../contexts/AcademyContext';
import { ADMIN_EMAIL } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { COURSE_IMAGES } from '../../data/curriculumSeed';
import type { AccountStatus, UserProfile } from '../../types/academy';

interface StudentRow extends UserProfile {
  email?: string;
}

export function AdminStudentsPage() {
  const { pushToast } = useAcademy();
  const { t, lang } = useLanguage();
  const [students, setStudents] = useState<StudentRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [queryText, setQueryText] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | AccountStatus>('all');
  const [busyUid, setBusyUid] = useState<string | null>(null);

  const loadStudents = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'users'));
      const rows = await Promise.all(
        snap.docs.map(async (d) => {
          const data = d.data() as UserProfile;
          let email = '';
          try {
            const priv = await getDoc(doc(db, 'users', data.uid, 'private', 'info'));
            if (priv.exists()) {
              email = (priv.data()?.email as string) || '';
            }
          } catch {
            // optional private metadata
          }
          return { ...data, email };
        })
      );
      rows.sort((a, b) => (b.totalPoints || 0) - (a.totalPoints || 0));
      setStudents(rows);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const toggleStatus = async (student: StudentRow) => {
    const nextStatus: AccountStatus = student.status === 'active' ? 'suspended' : 'active';
    setBusyUid(student.uid);
    try {
      await updateDoc(doc(db, 'users', student.uid), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setStudents((prev) =>
        prev.map((s) => (s.uid === student.uid ? { ...s, status: nextStatus } : s))
      );
      pushToast({
        title:
          nextStatus === 'suspended'
            ? lang === 'kh'
              ? 'គណនីត្រូវបានផ្អាក'
              : 'Account suspended'
            : lang === 'kh'
              ? 'បានបើកដំណើរការគណនីវិញ'
              : 'Account reactivated',
        description: student.displayName,
        variant: 'info',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${student.uid}`);
    } finally {
      setBusyUid(null);
    }
  };

  const toggleAdminRole = async (student: StudentRow) => {
    if ((student.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      pushToast({
        title:
          lang === 'kh'
            ? 'មិនអាចដកសិទ្ធិអ្នកគ្រប់គ្រងគោលដើមបានទេ'
            : 'Primary bootstrap admin cannot be demoted',
        variant: 'error',
      });
      return;
    }
    const promoting = student.role !== 'admin';
    const nextRole = promoting ? 'admin' : 'student';
    setBusyUid(student.uid);
    try {
      if (promoting) {
        await setDoc(doc(db, 'admins', student.uid), {
          uid: student.uid,
          email: student.email || `${student.uid}@academy.local`,
          grantedAt: serverTimestamp(),
        });
      } else {
        await deleteDoc(doc(db, 'admins', student.uid));
      }
      await updateDoc(doc(db, 'users', student.uid), {
        role: nextRole,
        updatedAt: serverTimestamp(),
      });
      setStudents((prev) =>
        prev.map((s) => (s.uid === student.uid ? { ...s, role: nextRole } : s))
      );
      pushToast({
        title: promoting
          ? lang === 'kh'
            ? 'បានផ្តល់សិទ្ធិ Master Admin'
            : 'Granted Master Admin role'
          : lang === 'kh'
            ? 'បានប្តូរទៅជាគណនីសិស្សវិញ'
            : 'Reverted to Student role',
        description: student.displayName,
        variant: 'success',
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${student.uid}`);
    } finally {
      setBusyUid(null);
    }
  };

  const filtered = students.filter((s) => {
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    const q = queryText.trim().toLowerCase();
    const matchesSearch =
      !q ||
      s.displayName.toLowerCase().includes(q) ||
      (s.email || '').toLowerCase().includes(q) ||
      s.uid.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <AdminGuard>
      <AppShell
        title={t('admin.studentsTitle')}
        breadcrumbs={[{ label: t('nav.admin'), to: '/admin' }, { label: t('nav.students') }]}
      >
        <div className="space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder={t('admin.searchStudents')}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'all' | AccountStatus)}
                className="px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0D1117]"
              >
                <option value="all">{t('admin.allAccounts', { count: students.length })}</option>
                <option value="active">{t('admin.activeOnly')}</option>
                <option value="suspended">{t('admin.suspendedOnly')}</option>
              </select>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#161B22] overflow-x-auto">
            {loading ? (
              <div className="p-6 space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-12 rounded-lg bg-slate-100 dark:bg-[#1C2128] animate-pulse" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500 dark:text-[#8B949E]">
                {t('admin.noAccounts')}
              </div>
            ) : (
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-[#8B949E]">
                  <tr>
                    <th className="py-3 px-4">{lang === 'kh' ? 'អ្នកសិក្សា' : 'Learner'}</th>
                    <th className="py-3 px-4">{lang === 'kh' ? 'តួនាទី' : 'Role'}</th>
                    <th className="py-3 px-4">{t('common.lessons')}</th>
                    <th className="py-3 px-4">{lang === 'kh' ? 'ពិន្ទុ' : 'Points'}</th>
                    <th className="py-3 px-4">{lang === 'kh' ? 'ភាពជាប់លាប់' : 'Streak'}</th>
                    <th className="py-3 px-4">{lang === 'kh' ? 'ស្ថានភាព' : 'Status'}</th>
                    <th className="py-3 px-4 text-right">{lang === 'kh' ? 'សកម្មភាព' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {filtered.map((student) => (
                    <tr key={student.uid} className="hover:bg-slate-50 dark:hover:bg-[#1C2128]">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={student.avatarUrl || COURSE_IMAGES.avatar}
                            alt={student.displayName}
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded-full object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-slate-900 dark:text-[#F0F6FC] truncate">
                              {student.displayName}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-[#8B949E] truncate">
                              {student.email || student.uid}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium">
                        <span className={student.role === 'admin' ? 'text-violet-600 dark:text-violet-400' : ''}>
                          {student.role === 'admin' ? t('common.masterAdmin') : t('common.student')}
                        </span>
                      </td>
                      <td className="py-3 px-4 tabular-nums">{student.completedLessonsCount || 0}</td>
                      <td className="py-3 px-4 tabular-nums font-mono">{student.totalPoints || 0} XP</td>
                      <td className="py-3 px-4 tabular-nums">{student.streakDays || 0}d</td>
                      <td className="py-3 px-4">
                        <span
                          className={`font-medium ${
                            student.status === 'active'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {student.status === 'active' ? t('admin.active') : t('admin.suspended')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          disabled={busyUid === student.uid}
                          onClick={() => toggleAdminRole(student)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50"
                          title={student.role === 'admin' ? t('admin.demote') : t('admin.makeAdmin')}
                        >
                          <Shield className="w-3 h-3" />
                          {student.role === 'admin' ? t('admin.demote') : t('admin.makeAdmin')}
                        </button>
                        <button
                          type="button"
                          disabled={busyUid === student.uid}
                          onClick={() => toggleStatus(student)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded border disabled:opacity-50 ${
                            student.status === 'active'
                              ? 'border-rose-300 dark:border-rose-800 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30'
                              : 'border-emerald-300 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
                          }`}
                        >
                          {student.status === 'active' ? (
                            <>
                              <UserX className="w-3 h-3" />
                              {t('admin.suspend')}
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-3 h-3" />
                              {t('admin.reactivate')}
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </AppShell>
    </AdminGuard>
  );
}
