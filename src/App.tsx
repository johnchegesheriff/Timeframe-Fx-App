import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { LoadingSpinner } from './components/ui/LoadingSpinner';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';

// Lazy load pages for better performance
const HomePage = lazy(() => import('./pages/HomePage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const BrokerPage = lazy(() => import('./pages/BrokerPage'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const LotSizeCalculatorPage = lazy(() => import('./pages/LotSizeCalculatorPage'));
const TradingJournalPage = lazy(() => import('./pages/TradingJournalPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const EconomicCalendarPage = lazy(() => import('./pages/EconomicCalendarPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<div className="flex h-screen items-center justify-center"><LoadingSpinner size="lg" /></div>}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="brokers" element={<BrokerPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="lot-size-calculator" element={<LotSizeCalculatorPage />} />
            <Route path="trading-journal" element={<TradingJournalPage />} />
            <Route path="blog" element={<BlogPage />} />
            <Route path="economic-calendar" element={<EconomicCalendarPage />} />
            <Route path="faq" element={<FaqPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route 
              path="admin" 
              element={
                <ProtectedRoute requireAdmin>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default App;