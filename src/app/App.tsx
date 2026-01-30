import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthProvider, useAuth } from '@/app/contexts/AuthContext';
import { Toaster } from '@/app/components/ui/sonner';

// Public pages
import { StarfieldBackground } from '@/app/components/public/StarfieldBackground';
import { PublicNav } from '@/app/components/public/PublicNav';
import { Home } from '@/app/pages/public/Home';
import { About } from '@/app/pages/public/About';
import { Journal } from '@/app/pages/public/Journal';
import { Events } from '@/app/pages/public/Events';
import { Connect } from '@/app/pages/public/Connect';

// Admin pages
import { AdminNav } from '@/app/components/admin/AdminNav';
import { Login } from '@/app/pages/admin/Login';
import { ApprovalsDashboard } from '@/app/pages/admin/ApprovalsDashboard';
import { CrewWorkspace } from '@/app/pages/admin/CrewWorkspace';

// Protected route wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  // For demo purposes, allow access without authentication
  // In production with MongoDB Atlas connected, uncomment this:
  // if (!isAuthenticated) {
  //   return <Navigate to="/admin/login" replace />;
  // }

  return <>{children}</>;
};

// Admin layout wrapper
const AdminLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-900">
      <AdminNav />
      {children}
    </div>
  );
};

// Public layout wrapper
const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen">
      <StarfieldBackground />
      <PublicNav />
      <main className="relative z-10">
        {children}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/journal" element={<PublicLayout><Journal /></PublicLayout>} />
          <Route path="/events" element={<PublicLayout><Events /></PublicLayout>} />
          <Route path="/connect" element={<PublicLayout><Connect /></PublicLayout>} />

          {/* Admin Authentication */}
          <Route path="/admin/login" element={<Login />} />

          {/* Admin Protected Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <div className="container mx-auto px-4 py-8">
                    <div className="text-center">
                      <h1 className="text-4xl font-bold text-white mb-4">Welcome to Mission Control</h1>
                      <p className="text-gray-400 text-lg">Select a section from the navigation menu</p>
                    </div>
                  </div>
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/workspace"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <CrewWorkspace />
                </AdminLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/approvals"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <ApprovalsDashboard />
                </AdminLayout>
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster theme="dark" />
      </AuthProvider>
    </BrowserRouter>
  );
}