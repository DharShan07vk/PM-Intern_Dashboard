import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from '@/components/ui/sonner';
import { useAuthStore } from '@/store/auth-store';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { animationVariants } from '@/hooks/useAnimations';

// Pages
import HomePage from '@/pages/HomePage';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { ProfileSetupPage } from '@/pages/ProfileSetupPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { InternshipDetailPage } from '@/pages/InternshipDetailPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { ApplicationsPage } from '@/pages/ApplicationsPage';
import NotFoundPage from '@/pages/NotFoundPage';

function App() {
  const { checkAuthStatus } = useAuthStore();

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <AnimatePresence mode="wait">
          <Routes>
            {/* Public Routes */}
            <Route 
              path="/" 
              element={
                <motion.div
                  key="home"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <HomePage />
                </motion.div>
              } 
            />
            
            <Route 
              path="/login" 
              element={
                <motion.div
                  key="login"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <LoginPage />
                </motion.div>
              } 
            />
            
            <Route 
              path="/register" 
              element={
                <motion.div
                  key="register"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <RegisterPage />
                </motion.div>
              } 
            />
          
            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={
                <motion.div
                  key="dashboard"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <ProtectedRoute>
                    <DashboardPage />
                  </ProtectedRoute>
                </motion.div>
              } 
            />
            
            <Route 
              path="/profile" 
              element={
                <motion.div
                  key="profile"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                </motion.div>
              } 
            />
            
            <Route 
              path="/profile/setup" 
              element={
                <motion.div
                  key="profile-setup"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <ProtectedRoute>
                    <ProfileSetupPage />
                  </ProtectedRoute>
                </motion.div>
              } 
            />

            <Route 
              path="/applications" 
              element={
                <motion.div
                  key="applications"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <ProtectedRoute>
                    <ApplicationsPage />
                  </ProtectedRoute>
                </motion.div>
              } 
            />
            
            <Route 
              path="/internship/:id" 
              element={
                <motion.div
                  key="internship-detail"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <ProtectedRoute>
                    <InternshipDetailPage />
                  </ProtectedRoute>
                </motion.div>
              } 
            />

            {/* Legacy placeholder routes for navigation */}
            <Route 
              path="/about" 
              element={
                <motion.div
                  key="about"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                  className="pt-20 pb-16"
                >
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center py-20">
                      <h1 className="text-4xl font-bold text-gray-900 mb-4">About PM Internships</h1>
                      <p className="text-xl text-gray-600">Coming Soon - Learn about our mission and vision</p>
                    </div>
                  </div>
                </motion.div>
              } 
            />
            
            <Route 
              path="/internships" 
              element={
                <motion.div
                  key="internships"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                  className="pt-20 pb-16"
                >
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center py-20">
                      <h1 className="text-4xl font-bold text-gray-900 mb-4">All Internships</h1>
                      <p className="text-xl text-gray-600">
                        <a href="/dashboard" className="text-blue-600 hover:text-blue-700 underline">
                          Go to Dashboard to view internships
                        </a>
                      </p>
                    </div>
                  </div>
                </motion.div>
              } 
            />
            
            <Route 
              path="/contact" 
              element={
                <motion.div
                  key="contact"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                  className="pt-20 pb-16"
                >
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center py-20">
                      <h1 className="text-4xl font-bold text-gray-900 mb-4">Contact Us</h1>
                      <p className="text-xl text-gray-600">Coming Soon - Get in touch with our team</p>
                    </div>
                  </div>
                </motion.div>
              } 
            />
            
            {/* 404 */}
            <Route 
              path="*" 
              element={
                <motion.div
                  key="404"
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  variants={animationVariants.pageTransition}
                >
                  <NotFoundPage />
                </motion.div>
              } 
            />
          </Routes>
        </AnimatePresence>
        
        <Toaster />
      </div>
    </Router>
  );
}

export default App;