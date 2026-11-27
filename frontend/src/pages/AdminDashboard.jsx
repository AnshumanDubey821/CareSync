import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../services/adminService';
import Toast from '../components/Toast';
import {
  ShieldCheck,
  Users,
  Stethoscope,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  Activity,
  ArrowRight,
  TrendingUp,
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [statsData, appData] = await Promise.all([
        adminService.getSystemStats(),
        adminService.getAllAppointments(),
      ]);
      setStats(statsData);
      setRecentAppointments(appData.slice(0, 5));
    } catch (err) {
      console.error('Failed to fetch admin statistics:', err);
      setToast({ message: 'Failed to load system statistics.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      {/* Color-Graded Operations Header Banner */}
      <div className="relative overflow-hidden rounded-xl bg-hospital-dark text-white p-6 md:p-8 shadow-sm border border-slate-800">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 opacity-15 pointer-events-none">
          <img src="/images/hospital-dark-backdrop.svg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-primary-500/20 text-primary-300 text-xs font-semibold border border-primary-500/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Platform Operations &amp; Governance</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Admin governance &amp; analytics
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Platform metrics, provider directory, patient management and appointment monitoring across CareSync network.
            </p>
          </div>
        </div>
      </div>

      {/* Primary System Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {/* Total Doctors */}
        <div className="bg-white p-5 rounded-lg border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold  text-slate-500">Doctors</span>
            <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="num text-2xl font-semibold text-slate-900">
              {isLoading ? <span className="skeleton inline-block h-7 w-12 align-middle" aria-label="Loading" /> : stats?.totalDoctors ?? 0}
            </h3>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">Verified Practitioners</p>
          </div>
        </div>

        {/* Total Patients */}
        <div className="bg-white p-5 rounded-lg border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold  text-slate-500">Patients</span>
            <div className="w-10 h-10 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="num text-2xl font-semibold text-slate-900">
              {isLoading ? <span className="skeleton inline-block h-7 w-12 align-middle" aria-label="Loading" /> : stats?.totalPatients ?? 0}
            </h3>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">Registered Users</p>
          </div>
        </div>

        {/* Total Appointments */}
        <div className="bg-white p-5 rounded-lg border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold  text-slate-500">Total Visits</span>
            <div className="w-10 h-10 rounded-lg bg-slate-50 text-slate-700 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="num text-2xl font-semibold text-slate-900">
              {isLoading ? <span className="skeleton inline-block h-7 w-12 align-middle" aria-label="Loading" /> : stats?.totalAppointments ?? 0}
            </h3>
            <p className="text-xs text-slate-500 font-semibold mt-0.5">All Time Bookings</p>
          </div>
        </div>

        {/* Completed Appointments */}
        <div className="bg-white p-5 rounded-lg border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold  text-slate-500">Completed</span>
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-emerald-700">
              {isLoading ? <span className="skeleton inline-block h-7 w-12 align-middle" aria-label="Loading" /> : stats?.completedAppointments ?? 0}
            </h3>
            <p className="text-xs text-emerald-600 font-semibold mt-0.5">Fulfilled Consults</p>
          </div>
        </div>

        {/* Cancelled Appointments */}
        <div className="bg-white p-5 rounded-lg border border-slate-200/90 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold  text-slate-500">Cancelled</span>
            <div className="w-10 h-10 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center">
              <XCircle className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-rose-700">
              {isLoading ? <span className="skeleton inline-block h-7 w-12 align-middle" aria-label="Loading" /> : stats?.cancelledAppointments ?? 0}
            </h3>
            <p className="text-xs text-rose-600 font-semibold mt-0.5">Cancelled / Voided</p>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Appointments Queue */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Recent Platform Appointments</h2>
              <p className="text-xs text-slate-500">Real-time system booking stream</p>
            </div>
            <Link
              to="/admin/appointments"
              className="text-xs font-bold text-primary-700 hover:text-primary-800 flex items-center gap-1"
            >
              <span>Manage All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="py-8 text-center text-slate-500 text-sm">Loading activity...</div>
          ) : recentAppointments.length === 0 ? (
            <div className="px-6 py-10 text-center border border-dashed border-slate-300 rounded-lg bg-slate-50/50">
              <p className="text-sm text-slate-500">No appointments recorded yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentAppointments.map((app) => (
                <div key={app.id} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-sm">{app.patientName}</h4>
                      <span className="text-xs text-slate-400">with</span>
                      <span className="font-semibold text-slate-700 text-xs">{app.doctorName}</span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {app.appointmentDate} • {app.startTime} - {app.endTime} ({app.specialization})
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold shrink-0 ${
                      app.status === 'COMPLETED'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : app.status === 'CANCELLED'
                        ? 'bg-rose-50 text-rose-700 border border-rose-200'
                        : 'bg-primary-50 text-primary-700 border border-primary-200'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* System Administration Shortcuts */}
        <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
            Governance Tools
          </h2>

          <div className="space-y-3">
            <Link
              to="/admin/doctors"
              className="p-4 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-800 flex items-center justify-center font-bold">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-teal-700">Doctor Directory</h4>
                  <p className="text-xs text-slate-500">View and inspect registered doctors</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-teal-700 transition-colors" />
            </Link>

            <Link
              to="/admin/patients"
              className="p-4 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary-100 text-primary-800 flex items-center justify-center font-bold">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-primary-700">Patient Management</h4>
                  <p className="text-xs text-slate-500">Inspect registered patient profiles</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-primary-700 transition-colors" />
            </Link>

            <Link
              to="/admin/appointments"
              className="p-4 bg-slate-50 hover:bg-slate-100 rounded-lg border border-slate-200 transition-all flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center font-bold">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 group-hover:text-slate-700">System Appointments</h4>
                  <p className="text-xs text-slate-500">Global audit & status modification</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
