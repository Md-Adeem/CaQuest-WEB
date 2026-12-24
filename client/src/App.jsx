import React, { lazy, Suspense } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./features/auth/hooks/useAuth";

// Shared
import Navbar from "./shared/components/Navbar";
import { StudentSidebar } from "./shared/components/WorkspaceNavigation";
import Footer from "./shared/components/Footer";
import Loader from "./shared/components/Loader";
import ContentProtection from "./shared/components/ContentProtection";

// Auth
import ProtectedRoute from "./features/auth/components/ProtectedRoute";



const LoginPage = lazy(() => import("./features/auth/pages/LoginPage"));
const RegisterPage = lazy(() => import("./features/auth/pages/RegisterPage"));
const ForgotPasswordPage = lazy(() => import("./features/auth/pages/ForgotPasswordPage"));
const ResetPasswordPage = lazy(() => import("./features/auth/pages/ResetPasswordPage"));
const HomePage = lazy(() => import("./features/home/pages/HomePage"));
const AboutPage = lazy(() => import("./features/home/pages/AboutPage"));
const ContactPage = lazy(() => import("./features/home/pages/ContactPage"));
const FAQPage = lazy(() => import("./features/home/pages/FAQPage"));
const BlogPage = lazy(() => import("./features/home/pages/BlogPage"));
const BlogPostPage = lazy(() => import("./features/home/pages/BlogPostPage"));
const LeaderboardPage = lazy(() => import("./features/leaderboard/pages/LeaderboardPage"));
const DashboardPage = lazy(() => import("./features/dashboard/pages/DashboardPage"));
const SubjectsPage = lazy(() => import("./features/subjects/pages/SubjectsPage"));
const ChaptersPage = lazy(() => import("./features/subjects/pages/ChaptersPage"));
const QuestionsPage = lazy(() => import("./features/questions/pages/QuestionsPage"));
const SubscriptionPage = lazy(() => import("./features/subscription/pages/SubscriptionPage"));
const PaymentPage = lazy(() => import("./features/subscription/pages/PaymentPage"));
const ProfilePage = lazy(() => import("./features/profile/pages/ProfilePage"));

const QuizPage = lazy(() => import("./features/quiz/pages/QuizPage"));
const ProgressPage = lazy(() =>
  import("./features/progress/pages/ProgressPage")
);
const BookmarksPage = lazy(() =>
  import("./features/progress/pages/BookmarksPage")
);

const AdminDashboardPage = lazy(() =>
  import("./features/admin/pages/AdminDashboardPage")
);
const PaymentApprovalsPage = lazy(() =>
  import("./features/admin/pages/PaymentApprovalsPage")
);
const ContentManagementPage = lazy(() =>
  import("./features/admin/pages/ContentManagementPage")
);
const QuestionManagementPage = lazy(() =>
  import("./features/admin/pages/QuestionManagementPage")
);
const PlanManagementPage = lazy(() =>
  import("./features/admin/pages/PlanManagementPage")
);
const StudentManagementPage = lazy(() =>
  import("./features/admin/pages/StudentManagementPage")
);
const AdminChatDashboard = lazy(() =>
  import("./features/chat/pages/AdminChatDashboard")
);
const AdminAuditLogsPage = lazy(() =>
  import("./features/admin/pages/AdminAuditLogsPage")
);

import StudentChatWidget from "./features/chat/components/StudentChatWidget";

import NotFoundPage from "./shared/components/NotFoundPage";

const LazyRoute = ({ children }) => (
  <Suspense
    fallback={
      <div className="min-h-[50vh] flex items-center justify-center">
        <Loader size="lg" text="Loading..." />
      </div>
    }
  >
    {children}
  </Suspense>
);

const App = () => {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const workspace = Boolean(user) && /^\/(dashboard|profile|progress|bookmarks|subjects|chapters|questions|quiz|payment|subscriptions)(\/|$)/.test(pathname);

  return (
    <ContentProtection>
    <div className="cq-app min-h-screen flex flex-col">
      <a className="cq-skip-link" href="#cq-main-content">Skip to content</a>
      <Navbar key={pathname} workspace={workspace} />
      <main className="cq-main flex-1" id="cq-main-content">
        <div className={workspace ? "cq-workspace-layout" : undefined}>
          {workspace && <StudentSidebar level={user.selectedLevel} />}
          <div className="cq-workspace-content">
          <LazyRoute>
            <Routes>
          {/* ========= PUBLIC ========= */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:id" element={<BlogPostPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route
            path="/login"
            element={!user ? <LoginPage /> : <Navigate to="/dashboard" />}
          />
          <Route
            path="/register"
            element={!user ? <RegisterPage /> : <Navigate to="/dashboard" />}
          />
          <Route
            path="/forgot-password"
            element={!user ? <ForgotPasswordPage /> : <Navigate to="/dashboard" />}
          />
          <Route
            path="/reset-password/:token"
            element={!user ? <ResetPasswordPage /> : <Navigate to="/dashboard" />}
          />
          <Route path="/subscriptions" element={<SubscriptionPage />} />

          {/* ========= STUDENT ========= */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/progress"
            element={
              <ProtectedRoute>
                <ProgressPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookmarks"
            element={
              <ProtectedRoute>
                <BookmarksPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/subjects/:level"
            element={
              <ProtectedRoute>
                <SubjectsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chapters/:subjectId"
            element={
              <ProtectedRoute>
                <ChaptersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/questions/:chapterId"
            element={
              <ProtectedRoute>
                <QuestionsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/quiz/:chapterId"
            element={
              <ProtectedRoute>
                <QuizPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/payment/:planId"
            element={
              <ProtectedRoute>
                <PaymentPage />
              </ProtectedRoute>
            }
          />

          {/* ========= ADMIN ========= */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/students"
            element={
              <ProtectedRoute adminOnly>
                <StudentManagementPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/payments"
            element={
              <ProtectedRoute adminOnly>
                <PaymentApprovalsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/content"
            element={
              <ProtectedRoute adminOnly>
                <ContentManagementPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/questions"
            element={
              <ProtectedRoute adminOnly>
                <QuestionManagementPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/plans"
            element={
              <ProtectedRoute adminOnly>
                <PlanManagementPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/chat"
            element={
              <ProtectedRoute adminOnly>
                <AdminChatDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/audit-logs"
            element={
              <ProtectedRoute adminOnly>
                <AdminAuditLogsPage />
              </ProtectedRoute>
            }
          />

          {/* ========= FALLBACK ========= */}
          {/* <Route path="*" element={<Navigate to="/" />} /> */}
          <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </LazyRoute>
          </div>
        </div>
      </main>
      <StudentChatWidget />
      <Footer />
    </div>
    </ContentProtection>
  );
};

export default App;
