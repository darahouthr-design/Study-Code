/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CartDrawer } from './components/layout/CartDrawer';
import { ToastContainer } from './components/ui/ToastContainer';
import { AcademyProvider } from './contexts/AcademyContext';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { LandingPage } from './pages/LandingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { AchievementsPage } from './pages/student/AchievementsPage';
import { CourseDetailsPage } from './pages/student/CourseDetailsPage';
import { CoursesLibraryPage } from './pages/student/CoursesLibraryPage';
import { DashboardPage } from './pages/student/DashboardPage';
import { GithubIntegrationPage } from './pages/student/GithubIntegrationPage';
import { LessonLearningPage } from './pages/student/LessonLearningPage';
import { NotificationsPage } from './pages/student/NotificationsPage';
import { ProfilePage } from './pages/student/ProfilePage';
import { ProjectsPage } from './pages/student/ProjectsPage';
import { PlaygroundPage } from './pages/playground/PlaygroundPage';
import { WorkspacePage } from './pages/playground/WorkspacePage';
import { DesignStudioPage } from './pages/playground/DesignStudioPage';
import { AdminAnalyticsPage } from './pages/admin/AdminAnalyticsPage';
import { AdminCoursesPage } from './pages/admin/AdminCoursesPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminExercisesPage } from './pages/admin/AdminExercisesPage';
import { AdminLessonsPage } from './pages/admin/AdminLessonsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';
import { AdminStudentsPage } from './pages/admin/AdminStudentsPage';

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <ThemeProvider>
          <AuthProvider>
            <AcademyProvider>
              <BrowserRouter>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/privacy" element={<PrivacyPolicyPage />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/courses" element={<CoursesLibraryPage />} />
                <Route path="/courses/:courseId" element={<CourseDetailsPage />} />
                <Route path="/courses/:courseId/lessons/:lessonId" element={<LessonLearningPage />} />
                <Route path="/playground" element={<PlaygroundPage />} />
                <Route path="/workspace" element={<WorkspacePage />} />
                <Route path="/workspace/:projectId" element={<WorkspacePage />} />
                <Route path="/design-studio" element={<DesignStudioPage />} />
                <Route path="/design-studio/:projectId" element={<DesignStudioPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/github" element={<GithubIntegrationPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/achievements" element={<AchievementsPage />} />
                <Route path="/notifications" element={<NotificationsPage />} />
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/admin/courses" element={<AdminCoursesPage />} />
                <Route path="/admin/lessons" element={<AdminLessonsPage />} />
                <Route path="/admin/exercises" element={<AdminExercisesPage />} />
                <Route path="/admin/students" element={<AdminStudentsPage />} />
                <Route path="/admin/analytics" element={<AdminAnalyticsPage />} />
                <Route path="/admin/settings" element={<AdminSettingsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
              <CartDrawer />
              <ToastContainer />
              </BrowserRouter>
            </AcademyProvider>
          </AuthProvider>
        </ThemeProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
