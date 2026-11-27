import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Activity } from 'lucide-react';

const MainLayout = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-hospital-canvas text-slate-800 color-grade-pro relative selection:bg-primary-100 selection:text-primary-900">
      {/* Ambient Color Grading Illumination */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(13,148,136,0.12),transparent_70%)] z-0" aria-hidden="true" />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_bottom_right,rgba(6,182,212,0.06),transparent_50%)] z-0" aria-hidden="true" />

      <Navbar />
      <main className="flex-1 relative z-10">
        <Outlet />
      </main>
      {!isLandingPage && (
        <footer className="bg-hospital-dark text-slate-300 border-t border-slate-800/80 py-8 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center text-white">
                <Activity className="w-4 h-4" />
              </div>
              <span className="font-semibold text-white">CareSync Healthcare Platform</span>
            </div>
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} CareSync India. Professional Doctor & Medical Scheduling System.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default MainLayout;
