import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Activity, ShieldCheck, HeartPulse, Award } from 'lucide-react';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-hospital-canvas text-slate-800 color-grade-pro flex flex-col justify-between relative selection:bg-primary-100 selection:text-primary-900">
      {/* Ambient Color Grading Overlays */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.09),transparent_50%)] z-0" aria-hidden="true" />
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_bottom_left,rgba(6,182,212,0.06),transparent_40%)] z-0" aria-hidden="true" />

      {/* Top micro-bar */}
      <header className="w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80 py-4 px-6 sm:px-12 flex items-center justify-between relative z-10">
        <Link to="/" className="inline-flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-lg bg-primary-600 flex items-center justify-center text-white shadow-sm group-hover:bg-primary-700 transition-colors">
            <Activity className="w-5 h-5" />
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-xl text-slate-900 tracking-tight leading-none">
                Care<span className="text-primary-600">Sync</span>
              </span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-primary-50 text-primary-700 border border-primary-200">
                INDIA
              </span>
            </div>
            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
              Doctor Appointment Network
            </span>
          </div>
        </Link>

        <Link
          to="/"
          className="text-xs font-bold text-slate-600 hover:text-primary-600 transition-colors hidden sm:block"
        >
          &larr; Back to CareSync Home
        </Link>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8 relative z-10">
        <div className="w-full max-w-4xl bg-white/95 backdrop-blur-md rounded-xl border border-slate-200/80 shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 my-6">
          {/* Left Decorative Healthcare Side (Color-Graded Hospital Atmosphere) */}
          <div className="hidden lg:flex lg:col-span-5 bg-hospital-dark text-white p-8 flex-col justify-between relative overflow-hidden border-r border-slate-800">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <img src="/images/hospital-dark-backdrop.svg" alt="" className="w-full h-full object-cover" />
            </div>

            <div className="relative z-10 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-600/30 text-primary-200 text-xs font-semibold border border-primary-500/30">
                <HeartPulse className="w-3.5 h-3.5 text-primary-400" />
                <span>Modern Healthcare</span>
              </div>
              <h3 className="text-2xl font-semibold tracking-tight leading-snug">
                On a Pursuit of Better Medicine &amp; Patient Care.
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Seamlessly connect with top NMC-certified specialists, schedule hospital visits, and manage digital prescriptions with ease.
              </p>
            </div>

            <div className="relative z-10 my-6">
              <div className="rounded-lg overflow-hidden border border-white/10 shadow-sm relative group">
                <img
                  src="/images/doctor-team.jpg"
                  alt="CareSync Healthcare Team"
                  className="w-full h-44 object-cover contrast-[1.04] saturate-[0.95]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            <div className="relative z-10 space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>NMC Certified Doctors &amp; Hospitals</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary-400 shrink-0" />
                <span>DISHA Aligned &amp; 256-Bit Encrypted</span>
              </div>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white/80">
            <Outlet />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-500 border-t border-slate-200/60 bg-white/80 backdrop-blur-md relative z-10">
        &copy; {new Date().getFullYear()} CareSync India. Inspired by Doctorate healthcare design standards.
      </footer>
    </div>
  );
};

export default AuthLayout;
