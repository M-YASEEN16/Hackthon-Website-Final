import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Providers
import { AuthProvider } from './context/AuthContext';
import { RequestProvider } from './context/RequestContext';
import { NotificationProvider } from './context/NotificationContext';

// Layouts
import { AppLayout } from './layouts/AppLayout';

// Pages
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import ExplorePage from './pages/ExplorePage';
import CreateRequestPage from './pages/CreateRequestPage';
import RequestDetailPage from './pages/RequestDetailPage';
import MessagingPage from './pages/MessagingPage';
import LeaderboardPage from './pages/LeaderboardPage';
import AICenterPage from './pages/AICenterPage';
import NotificationsPage from './pages/NotificationsPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboardPage from './pages/AdminDashboardPage';

// Guards
import ProtectedRoute from './components/shared/ProtectedRoute';
import AdminRoute from './components/shared/AdminRoute';

function App() {
  return (
    <AuthProvider>
      <RequestProvider>
        <NotificationProvider>
          <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <Routes>

              {/* ─── PUBLIC ─── */}
              <Route path="/" element={<HomePage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/onboarding" element={<OnboardingPage />} />

              {/* ─── PROTECTED: App ─── */}
              <Route element={<ProtectedRoute />}>
                <Route element={<AppLayout />}>
                  <Route path="/home"           element={<DashboardPage />} />
                  <Route path="/dashboard"      element={<DashboardPage />} />
                  <Route path="/explore"        element={<ExplorePage />} />
                  <Route path="/create-request" element={<CreateRequestPage />} />
                  <Route path="/request/:id"    element={<RequestDetailPage />} />
                  <Route path="/messages"       element={<MessagingPage />} />
                  <Route path="/leaderboard"    element={<LeaderboardPage />} />
                  <Route path="/ai-center"      element={<AICenterPage />} />
                  <Route path="/notifications"  element={<NotificationsPage />} />
                  <Route path="/profile"        element={<ProfilePage />} />
                </Route>
              </Route>

              {/* ─── PROTECTED: Admin ─── */}
              <Route element={<AdminRoute />}>
                <Route element={<AppLayout />}>
                  <Route path="/admin" element={<AdminDashboardPage />} />
                </Route>
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
          </Router>
        </NotificationProvider>
      </RequestProvider>
    </AuthProvider>
  );
}

export default App;
