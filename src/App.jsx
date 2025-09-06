import React, { useEffect, Suspense, lazy } from 'react'; // 1. Import Suspense and lazy
import { Routes, Route, Outlet } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { fetchUser } from './store/slices/authSlice';

// Import Layouts
import MainLayout from './layouts/MainLayout';
import AdminLayout from './layouts/AdminLayout';

// 2. Import all pages using React.lazy
const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const SignupPage = lazy(() => import('./pages/auth/SignupPage'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const FindTutorPage = lazy(() => import('./pages/FindTutorPage'));
const TutorProfilePage = lazy(() => import('./pages/TutorProfilePage'));
const MyClassesPage = lazy(() => import('./pages/student/MyClassesPage'));
const TutorProfileEditPage = lazy(() => import('./pages/tutor/TutorProfileEditPage'));
const ManageBatchesPage = lazy(() => import('./pages/tutor/ManageBatchesPage'));
const TuitionJobBoard = lazy(() => import('./pages/tutor/TuitionJobBoard'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const TutorManagementPage = lazy(() => import('./pages/admin/TutorManagementPage'));
const TuitionRequestQueuePage = lazy(() => import('./pages/admin/TuitionRequestQueuePage'));
const ContentManagementPage = lazy(() => import('./pages/admin/ContentManagementPage'));
const FinancialsPage = lazy(() => import('./pages/admin/FinancialsPage'));

// Import Route Components
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from './components/PublicRoute';

// 3. Create a loading component for Suspense fallback
const LoadingFallback = () => (
    <div className="min-h-screen flex items-center justify-center bg-black/93 text-white">
        Loading page...
    </div>
);

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUser());
  }, [dispatch]);

  return (
    // 4. Wrap the Routes component in a Suspense component
    <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* All routes will now use the lazily loaded components */}
        <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
        <Route path="/find-tutors" element={<MainLayout><FindTutorPage /></MainLayout>} />
        <Route path="/tutor/:tutorId" element={<MainLayout><TutorProfilePage /></MainLayout>} />
        <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="/signup" element={<PublicRoute><SignupPage /></PublicRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/my-classes" element={<ProtectedRoute><MyClassesPage /></ProtectedRoute>} />
        <Route path="/tutor/profile/edit" element={<ProtectedRoute><TutorProfileEditPage /></ProtectedRoute>} />
        <Route path="/tutor/batches" element={<ProtectedRoute><ManageBatchesPage /></ProtectedRoute>} />
        <Route path="/tutor/job-board" element={<ProtectedRoute><TuitionJobBoard /></ProtectedRoute>} />

        <Route element={<ProtectedRoute allowedRoles={['counsellor']}><AdminLayout /></ProtectedRoute>}>
          <Route path="/admin" element={<AdminDashboardPage />} />
          <Route path="/admin/tutors" element={<TutorManagementPage />} />
          <Route path="/admin/requests" element={<TuitionRequestQueuePage />} />
          <Route path="/admin/content" element={<ContentManagementPage />} />
          <Route path="/admin/financials" element={<FinancialsPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;