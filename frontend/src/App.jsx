import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MovieLibraryPage from './pages/MovieLibraryPage';
import MovieDetailPage from './pages/MovieDetailPage';
import WatchPage from './pages/WatchPage';
import { LoginPage, RegisterPage, ForgotPasswordPage } from './pages/AuthPages';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import ContactPage from './pages/ContactPage';
import RatingsPage from './pages/RatingsPage';

function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading } = useAuth();
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-[#FF3C4E] border-t-transparent rounded-full animate-spin" />
    </div>
  );
  if (!user) return <Navigate to="/login" replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

function AppLayout({ children, hideFooter = false }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {/* pt-16 = 64px navbar height */}
      <main className="flex-1 pt-16">{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<AppLayout><HomePage /></AppLayout>} />
      <Route path="/movies" element={<AppLayout><MovieLibraryPage /></AppLayout>} />
      <Route path="/movies/:id" element={<AppLayout><MovieDetailPage /></AppLayout>} />
      <Route path="/login" element={<AppLayout hideFooter><LoginPage /></AppLayout>} />
      <Route path="/register" element={<AppLayout hideFooter><RegisterPage /></AppLayout>} />
      <Route path="/forgot-password" element={<AppLayout hideFooter><ForgotPasswordPage /></AppLayout>} />
      <Route path="/contact" element={<AppLayout><ContactPage /></AppLayout>} />
      <Route path="/ratings" element={<AppLayout><RatingsPage /></AppLayout>} />

      {/* Watch page — fullscreen, no footer */}
      <Route path="/watch/:id" element={
        <ProtectedRoute>
          <WatchPage />
        </ProtectedRoute>
      } />

      {/* Protected */}
      <Route path="/profile" element={
        <ProtectedRoute>
          <AppLayout><ProfilePage /></AppLayout>
        </ProtectedRoute>
      } />

      <Route path="/admin" element={
        <ProtectedRoute adminOnly>
          <AppLayout><AdminDashboard /></AppLayout>
        </ProtectedRoute>
      } />

      {/* 404 */}
      <Route path="*" element={
        <AppLayout hideFooter>
          <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
            <div className="text-8xl font-black text-gradient mb-4">404</div>
            <h2 className="text-2xl font-bold text-white mb-2">Page Not Found</h2>
            <p className="text-[#8892b0] mb-6">The page you're looking for doesn't exist.</p>
            <a href="/" className="btn-primary">Back to Home</a>
          </div>
        </AppLayout>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1e2140',
              color: '#ccd6f6',
              border: '1px solid #2a2d4a',
              borderRadius: '12px',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#FF3C4E', secondary: '#fff' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
}
