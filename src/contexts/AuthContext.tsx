import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
  updateProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, onSnapshot, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { readApiJson } from '../lib/api';
import { auth, db, googleAuthProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import type { EditorSettings, StudentRegistrationInput, UserPrivateInfo, UserProfile } from '../types/academy';
import { COURSE_IMAGES } from '../data/curriculumSeed';

export const ADMIN_EMAIL = 'otpcambodia@gmail.com';

export const DEFAULT_EDITOR_SETTINGS: EditorSettings = {
  fontSize: 14,
  fontFamily: "'JetBrains Mono', monospace",
  tabSize: 2,
  lineHeight: 22,
  wordWrap: 'off',
  theme: 'vs-dark',
  minimap: true,
  installedExtensions: [
    'esbenp.prettier-vscode',
    'dbaeumer.vscode-eslint',
    'pkief.material-icon-theme',
    'dart-code.dart-code',
  ],
  disabledExtensions: [],
  colorThemeId: 'default-dark',
  iconThemeId: 'pkief.material-icon-theme',
  formatOnSave: false,
  autoCloseTags: true,
  autoRenameTags: true,
  indentGuides: true,
  autoSave: true,
};

interface AuthContextValue {
  firebaseUser: User | null;
  profile: UserProfile | null;
  privateInfo: UserPrivateInfo | null;
  idToken: string | null;
  loading: boolean;
  isAdmin: boolean;
  isVerified: boolean;
  adminUnlockToken: string | null;
  verifyAdminKey: (key: string) => Promise<string>;
  clearAdminKey: () => void;
  enterStudentSession: () => Promise<void>;
  enterAdminSession: (tokenOverride?: string) => Promise<{ ok: boolean; error?: string }>;
  signInWithGoogle: () => Promise<User>;
  loginWithEmail: (email: string, password: string) => Promise<User>;
  registerWithEmail: (name: string, email: string, password: string) => Promise<void>;
  resendVerificationEmail: () => Promise<void>;
  refreshUserVerification: () => Promise<boolean>;
  sendResetEmail: (email: string) => Promise<void>;
  changeUserPassword: (newPassword: string) => Promise<void>;
  updateUserProfile: (patch: Partial<Pick<UserProfile, 'displayName' | 'avatarUrl' | 'bio' | 'editorSettings'>>) => Promise<void>;
  getStudentRegistrationStatus: (uid?: string) => Promise<boolean>;
  submitStudentRegistration: (input: StudentRegistrationInput) => Promise<void>;
  logout: () => Promise<void>;
  getAuthHeaders: () => Promise<Record<string, string>>;
  getAdminHeaders: () => Promise<Record<string, string>>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [privateInfo, setPrivateInfo] = useState<UserPrivateInfo | null>(null);
  const [idToken, setIdToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [adminUnlockToken, setAdminUnlockToken] = useState<string | null>(null);
  const [adminSessionActive, setAdminSessionActive] = useState(false);

  // Ref keeps latest unlock/session tokens accessible in async callbacks without stale closures
  const unlockTokenRef = useRef<string | null>(null);
  const adminSessionTokenRef = useRef<string | null>(null);
  const explicitLoginFlowRef = useRef(false);

  const ensureUserDocuments = useCallback(async (user: User) => {
    if (!user.emailVerified) return;

    const userRef = doc(db, 'users', user.uid);
    const privateRef = doc(db, 'users', user.uid, 'private', 'info');

    try {
      const snap = await getDoc(userRef);
      const isBootstrapAdmin = (user.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase();

      if (!snap.exists()) {
        await setDoc(userRef, {
          uid: user.uid,
          displayName: user.displayName || user.email?.split('@')[0] || 'Developer',
          avatarUrl: user.photoURL || COURSE_IMAGES.avatar,
          bio: 'Learning full-stack engineering at Code Master Academy.',
          role: isBootstrapAdmin ? 'admin' : 'student',
          status: 'active',
          streakDays: 1,
          totalPoints: 0,
          completedLessonsCount: 0,
          editorSettings: DEFAULT_EDITOR_SETTINGS,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      const privSnap = await getDoc(privateRef);
      if (!privSnap.exists()) {
        await setDoc(privateRef, {
          uid: user.uid,
          email: user.email || '',
          emailVerified: user.emailVerified,
          updatedAt: serverTimestamp(),
        });
      } else if (privSnap.data()?.emailVerified !== user.emailVerified) {
        await updateDoc(privateRef, {
          emailVerified: user.emailVerified,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
    }
  }, []);

  useEffect(() => {
    let unsubProfile: (() => void) | null = null;
    let unsubPrivate: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      if (unsubProfile) unsubProfile();
      if (unsubPrivate) unsubPrivate();

      setFirebaseUser(user);
      if (!user) {
        setProfile(null);
        setPrivateInfo(null);
        setIdToken(null);
        setAdminSessionActive(false);
        setLoading(false);
        return;
      }

      let freshToken: string | null = null;
      try {
        freshToken = await user.getIdToken();
        setIdToken(freshToken);
      } catch {
        setIdToken(null);
      }

      if (user.emailVerified) {
        await ensureUserDocuments(user);

        // Restore admin session state from server cookie or memory tokens (unless a fresh login flow overrides it)
        if (!explicitLoginFlowRef.current && freshToken) {
          try {
            const headers: Record<string, string> = {
              Authorization: `Bearer ${freshToken}`,
              ...(unlockTokenRef.current ? { 'X-Admin-Unlock': unlockTokenRef.current } : {}),
              ...(adminSessionTokenRef.current ? { 'X-Admin-Session': adminSessionTokenRef.current } : {}),
            };
            const res = await fetch('/api/admin/verify', { headers });
            setAdminSessionActive(res.ok);
          } catch {
            setAdminSessionActive(false);
          }
        }

        unsubProfile = onSnapshot(
          doc(db, 'users', user.uid),
          (snap) => {
            if (snap.exists()) {
              setProfile(snap.data() as UserProfile);
            }
            setLoading(false);
          },
          (error) => {
            handleFirestoreError(error, OperationType.GET, `users/${user.uid}`);
          }
        );

        unsubPrivate = onSnapshot(
          doc(db, 'users', user.uid, 'private', 'info'),
          (snap) => {
            if (snap.exists()) {
              setPrivateInfo(snap.data() as UserPrivateInfo);
            }
          },
          (error) => {
            handleFirestoreError(error, OperationType.GET, `users/${user.uid}/private/info`);
          }
        );
      } else {
        setAdminSessionActive(false);
        setLoading(false);
      }
    });

    return () => {
      unsubAuth();
      if (unsubProfile) unsubProfile();
      if (unsubPrivate) unsubPrivate();
    };
  }, [ensureUserDocuments]);

  const getAuthHeaders = useCallback(async (): Promise<Record<string, string>> => {
    if (!auth.currentUser) return {};
    const freshToken = await auth.currentUser.getIdToken();
    setIdToken(freshToken);
    return { Authorization: `Bearer ${freshToken}` };
  }, []);

  const getAdminHeaders = useCallback(async (): Promise<Record<string, string>> => {
    const base = await getAuthHeaders();
    return {
      ...base,
      ...(unlockTokenRef.current ? { 'X-Admin-Unlock': unlockTokenRef.current } : {}),
      ...(adminSessionTokenRef.current ? { 'X-Admin-Session': adminSessionTokenRef.current } : {}),
    };
  }, [getAuthHeaders]);

  const verifyAdminKey = useCallback(async (key: string): Promise<string> => {
    const res = await fetch('/api/auth/verify-admin-key', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
      },
      body: JSON.stringify({ key }),
    });
    const data = await readApiJson<{ unlocked?: boolean; adminKeyToken?: string; error?: string }>(res);
    if (!res.ok || !data.adminKeyToken) {
      throw new Error(data.error || 'Invalid Master Admin access key.');
    }
    unlockTokenRef.current = data.adminKeyToken;
    setAdminUnlockToken(data.adminKeyToken);
    return data.adminKeyToken;
  }, []);

  const clearAdminKey = useCallback(() => {
    unlockTokenRef.current = null;
    adminSessionTokenRef.current = null;
    setAdminUnlockToken(null);
  }, []);

  const enterStudentSession = useCallback(async () => {
    unlockTokenRef.current = null;
    adminSessionTokenRef.current = null;
    setAdminUnlockToken(null);
    setAdminSessionActive(false);
    if (!auth.currentUser) return;
    try {
      const token = await auth.currentUser.getIdToken();
      await fetch('/api/auth/student-session', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'X-Requested-With': 'XMLHttpRequest',
        },
      });
    } catch {
      // client state remains student
    }
  }, []);

  const enterAdminSession = useCallback(
    async (tokenOverride?: string): Promise<{ ok: boolean; error?: string }> => {
      const activeKeyToken = tokenOverride || unlockTokenRef.current;
      if (!auth.currentUser || !activeKeyToken) {
        return {
          ok: false,
          error: 'Unable to activate Master Admin workspace session. Please verify your access key.',
        };
      }
      try {
        const idTok = await auth.currentUser.getIdToken(true);
        setIdToken(idTok);
        const res = await fetch('/api/auth/activate-admin-session', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idTok}`,
            'X-Requested-With': 'XMLHttpRequest',
          },
          body: JSON.stringify({ adminKeyToken: activeKeyToken }),
        });
        const data = await readApiJson<{
          authorized?: boolean;
          adminSessionToken?: string;
          error?: string;
        }>(res);
        if (!res.ok || !data.authorized) {
          adminSessionTokenRef.current = null;
          setAdminSessionActive(false);
          return {
            ok: false,
            error:
              typeof data.error === 'string'
                ? data.error
                : 'Unable to activate Master Admin workspace session. Please verify your access key.',
          };
        }
        if (typeof data.adminSessionToken === 'string') {
          adminSessionTokenRef.current = data.adminSessionToken;
        }
        // Best-effort sync of admin grant doc for bootstrapped admin via client SDK
        if ((auth.currentUser.email || '').toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
          setDoc(
            doc(db, 'admins', auth.currentUser.uid),
            {
              uid: auth.currentUser.uid,
              email: auth.currentUser.email || ADMIN_EMAIL,
              grantedAt: serverTimestamp(),
            },
            { merge: true }
          ).catch(() => {});
        }
        setAdminSessionActive(true);
        return { ok: true };
      } catch (err) {
        adminSessionTokenRef.current = null;
        setAdminSessionActive(false);
        return {
          ok: false,
          error:
            err instanceof Error
              ? err.message
              : 'Unable to activate Master Admin workspace session.',
        };
      }
    },
    []
  );

  const signInWithGoogle = async (): Promise<User> => {
    explicitLoginFlowRef.current = true;
    try {
      const cred = await signInWithPopup(auth, googleAuthProvider);
      return cred.user;
    } finally {
      window.setTimeout(() => {
        explicitLoginFlowRef.current = false;
      }, 1000);
    }
  };

  const loginWithEmail = async (email: string, password: string): Promise<User> => {
    explicitLoginFlowRef.current = true;
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      return cred.user;
    } finally {
      window.setTimeout(() => {
        explicitLoginFlowRef.current = false;
      }, 1000);
    }
  };

  const registerWithEmail = async (name: string, email: string, password: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, {
      displayName: name,
      photoURL: COURSE_IMAGES.avatar,
    });
    await sendEmailVerification(cred.user);
  };

  const resendVerificationEmail = async () => {
    if (!auth.currentUser) throw new Error('Not signed in');
    await sendEmailVerification(auth.currentUser);
  };

  const refreshUserVerification = async () => {
    if (!auth.currentUser) return false;
    await auth.currentUser.reload();
    const updated = auth.currentUser;
    setFirebaseUser(updated);
    if (updated.emailVerified) {
      const token = await updated.getIdToken(true);
      setIdToken(token);
      await ensureUserDocuments(updated);
      return true;
    }
    return false;
  };

  const sendResetEmail = async (email: string) => {
    await sendPasswordResetEmail(auth, email);
  };

  const changeUserPassword = async (newPassword: string) => {
    if (!auth.currentUser) throw new Error('Must be signed in');
    await updatePassword(auth.currentUser, newPassword);
  };

  const updateUserProfile = async (
    patch: Partial<Pick<UserProfile, 'displayName' | 'avatarUrl' | 'bio' | 'editorSettings'>>
  ) => {
    if (!auth.currentUser) throw new Error('Must be signed in');
    const userRef = doc(db, 'users', auth.currentUser.uid);
    try {
      await updateDoc(userRef, {
        ...patch,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${auth.currentUser.uid}`);
    }
  };

  const getStudentRegistrationStatus = useCallback(async (uid?: string): Promise<boolean> => {
    const targetUid = uid || auth.currentUser?.uid;
    if (!targetUid) return false;
    try {
      const snap = await getDoc(doc(db, 'users', targetUid, 'private', 'info'));
      return Boolean(snap.exists() && snap.data()?.registrationCompleted === true);
    } catch {
      return false;
    }
  }, []);

  const submitStudentRegistration = useCallback(
    async (input: StudentRegistrationInput) => {
      const currentUser = auth.currentUser;
      if (!currentUser || !currentUser.emailVerified) {
        throw new Error('Please sign in and verify your email first.');
      }

      const studentName = input.studentName.trim().slice(0, 120);
      const gender = input.gender;
      const dateOfBirth = input.dateOfBirth.trim().slice(0, 40);
      const birthplace = input.birthplace.trim().slice(0, 250);
      const currentAddress = input.currentAddress.trim().slice(0, 250);
      const nationalId = input.nationalId.trim().slice(0, 60);
      const phoneNumber = input.phoneNumber.trim().slice(0, 30);

      if (
        studentName.length < 1 ||
        dateOfBirth.length < 4 ||
        birthplace.length < 1 ||
        currentAddress.length < 1 ||
        nationalId.length < 3 ||
        phoneNumber.length < 6
      ) {
        throw new Error('Please fill in all required student information fields accurately.');
      }

      await ensureUserDocuments(currentUser);

      const privateRef = doc(db, 'users', currentUser.uid, 'private', 'info');
      const userRef = doc(db, 'users', currentUser.uid);
      const registeredAt = new Date().toISOString();

      try {
        const privSnap = await getDoc(privateRef);
        const privatePayload = {
          studentName,
          gender,
          dateOfBirth,
          birthplace,
          currentAddress,
          nationalId,
          phoneNumber,
          registrationCompleted: true,
          registeredAt,
          updatedAt: serverTimestamp(),
        };

        if (privSnap.exists()) {
          await updateDoc(privateRef, privatePayload);
        } else {
          await setDoc(privateRef, {
            uid: currentUser.uid,
            email: currentUser.email || '',
            emailVerified: currentUser.emailVerified,
            ...privatePayload,
          });
        }

        const safeDisplayName = studentName.slice(0, 80);
        await updateDoc(userRef, {
          displayName: safeDisplayName,
          updatedAt: serverTimestamp(),
        });

        try {
          await updateProfile(currentUser, { displayName: safeDisplayName });
        } catch {
          // Best-effort Firebase Auth profile name sync
        }

        setPrivateInfo((prev) => ({
          uid: currentUser.uid,
          email: prev?.email || currentUser.email || '',
          emailVerified: currentUser.emailVerified,
          ...prev,
          studentName,
          gender,
          dateOfBirth,
          birthplace,
          currentAddress,
          nationalId,
          phoneNumber,
          registrationCompleted: true,
          registeredAt,
        }));
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `users/${currentUser.uid}/private/info`);
      }
    },
    [ensureUserDocuments]
  );

  const logout = async () => {
    unlockTokenRef.current = null;
    adminSessionTokenRef.current = null;
    setAdminUnlockToken(null);
    setAdminSessionActive(false);
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
      });
    } catch {
      // ignore
    }
    await signOut(auth);
  };

  const isVerified = Boolean(firebaseUser?.emailVerified);
  const isAdmin = Boolean(isVerified && adminSessionActive);

  return (
    <AuthContext.Provider
      value={{
        firebaseUser,
        profile,
        privateInfo,
        idToken,
        loading,
        isAdmin,
        isVerified,
        adminUnlockToken,
        verifyAdminKey,
        clearAdminKey,
        enterStudentSession,
        enterAdminSession,
        signInWithGoogle,
        loginWithEmail,
        registerWithEmail,
        resendVerificationEmail,
        refreshUserVerification,
        sendResetEmail,
        changeUserPassword,
        updateUserProfile,
        getStudentRegistrationStatus,
        submitStudentRegistration,
        logout,
        getAuthHeaders,
        getAdminHeaders,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
