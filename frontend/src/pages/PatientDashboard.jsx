import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { appointmentService } from '../services/appointmentService';
import { prescriptionService } from '../services/prescriptionService';
import {
  Calendar,
  FileText,
  Search,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  MapPin,
  Building2,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  PhoneCall
} from 'lucide-react';

const PatientDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [appData, prescData] = await Promise.all([
        appointmentService.getPatientAppointments(),
        prescriptionService.getPatientPrescriptions(),
      ]);
      setAppointments(appData);
      setPrescriptions(prescData);
    } catch (err) {
      console.error('Failed to load patient dashboard:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const upcomingAppointments = appointments.filter((a) => a.status === 'SCHEDULED' || a.status === 'CONFIRMED');
  const completedAppointments = appointments.filter((a) => a.status === 'COMPLETED');

  const getStatusBadge = (status) => {
    switch (status) {
      case 'CONFIRMED':
        return <span className="badge-confirmed">{status}</span>;
      case 'COMPLETED':
        return <span className="badge-completed">{status}</span>;
      case 'CANCELLED':
        return <span className="badge-cancelled">{status}</span>;
      default:
        return <span className="badge-scheduled">{status}</span>;
    }
  };

  return (
    <div className="space-y-8">
      {/* Color-Graded Healthcare Header Banner */}
      <div className="relative overflow-hidden rounded-xl bg-hospital-dark text-white p-6 md:p-8 shadow-sm border border-slate-800">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 opacity-15 pointer-events-none">
          <img src="/images/hospital-dark-backdrop.svg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-primary-500/20 text-primary-300 text-xs font-semibold border border-primary-500/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>NMC Verified Patient Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Namaste, {user?.fullName || 'Patient'}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Your upcoming clinical visits, verified prescriptions, and appointment reminders across India's leading hospitals.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/patient/doctors" className="btn-doctorate-primary shadow-sm">
              <Search className="w-4 h-4" />
              <span>Book a consultation</span>
            </Link>
            <Link to="/patient/appointments" className="px-5 py-2.5 rounded-md bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary-400" />
              <span>My appointments</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="stat-card flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Upcoming Visits</p>
            <h3 className="num text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">{upcomingAppointments.length}</h3>
            <span className="text-[11px] text-primary-600 font-medium">Scheduled & confirmed</span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-ice-100 text-primary-600 flex items-center justify-center border border-primary-200/60">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="stat-card flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Digital Prescriptions</p>
            <h3 className="num text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">{prescriptions.length}</h3>
            <span className="text-[11px] text-emerald-600 font-medium">Available to download</span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="stat-card flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Completed Visits</p>
            <h3 className="num text-2xl sm:text-3xl font-semibold text-slate-900 mt-1">
              {completedAppointments.length}
            </h3>
            <span className="text-[11px] text-slate-500 font-medium">Past consultations</span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center border border-primary-100">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="stat-card flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Emergency Support</p>
            <h3 className="font-mono tabular-nums text-base font-semibold text-slate-900 mt-1">1800-CARE-SYNC</h3>
            <span className="text-[11px] text-primary-600 font-medium">24x7 India Toll-Free</span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center border border-rose-100">
            <PhoneCall className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Grid: Upcoming Consultations & Recent Prescriptions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Upcoming Appointments (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200/90 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary-600" />
              <h2 className="text-base font-semibold text-slate-900">Upcoming Consultations</h2>
            </div>
            <Link
              to="/patient/appointments"
              className="text-xs font-bold text-primary-600 hover:text-slate-900 flex items-center gap-1"
            >
              <span>View All ({appointments.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="space-y-3" aria-busy="true" aria-label="Loading">
              <div className="skeleton h-16 w-full" />
              <div className="skeleton h-16 w-full" />
              <div className="skeleton h-16 w-full" />
            </div>
          ) : upcomingAppointments.length === 0 ? (
            <div className="px-6 py-10 text-center border border-dashed border-slate-300 rounded-lg bg-slate-50/50 space-y-3">
              <div className="w-12 h-12 rounded-full bg-ice-100 text-primary-600 flex items-center justify-center mx-auto">
                <Calendar className="w-6 h-6" />
              </div>
              <p className="text-sm text-slate-900 font-bold">No upcoming appointments scheduled</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Find verified specialist doctors in your city and book your appointment in seconds.
              </p>
              <Link
                to="/patient/doctors"
                className="inline-flex items-center gap-2 text-xs font-bold text-white bg-primary-600 px-5 py-2.5 rounded-md hover:bg-primary-700 shadow-xs"
              >
                <span>Find Doctors</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingAppointments.slice(0, 3).map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-lg bg-ice-100/50 hover:bg-ice-100 border border-slate-200/70 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-slate-900 text-sm">{app.doctorName}</h4>
                      {getStatusBadge(app.status)}
                    </div>
                    <p className="text-xs font-semibold text-primary-600">{app.specialization}</p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Building2 className="w-3 h-3 text-slate-400" />
                      <span>{app.doctorLocation || 'Apollo Hospitals, Indiranagar'}</span>
                    </p>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-200 text-xs text-slate-600 shrink-0">
                    <span className="font-mono tabular-nums font-semibold text-slate-900 text-xs">{app.appointmentDate}</span>
                    <span className="text-[11px] text-primary-600 font-semibold flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      <span className="font-mono tabular-nums">{app.startTime}–{app.endTime}</span> IST
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Recent Digital Prescriptions (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200/90 shadow-xs p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-semibold text-slate-900">Recent Prescriptions (Rx)</h2>
            </div>
            <Link
              to="/patient/prescriptions"
              className="text-xs font-bold text-primary-600 hover:text-slate-900 flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {isLoading ? (
            <div className="space-y-3" aria-busy="true" aria-label="Loading">
              <div className="skeleton h-16 w-full" />
              <div className="skeleton h-16 w-full" />
              <div className="skeleton h-16 w-full" />
            </div>
          ) : prescriptions.length === 0 ? (
            <div className="px-6 py-10 text-center border border-dashed border-slate-300 rounded-lg bg-slate-50/50 space-y-2">
              <FileText className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="text-sm text-slate-900 font-semibold">No prescriptions issued yet</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                After your doctor completes your consultation, digital prescriptions will appear here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {prescriptions.slice(0, 3).map((presc) => (
                <div
                  key={presc.id}
                  className="p-3.5 rounded-lg bg-slate-50 hover:bg-slate-100/70 border border-slate-200/70 transition-all space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900 text-xs">
                      {presc.doctorName || 'Consulting Physician'}
                    </span>
                    <span className="text-[10px] font-mono tabular-nums text-slate-500">{presc.createdAt?.split('T')[0]}</span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-1">
                    <span className="font-semibold text-slate-800">Dx: </span>
                    {presc.diagnosis || 'Routine review'}
                  </p>
                  <p className="text-[11px] text-slate-500 line-clamp-1 italic">
                    Rx: {presc.medications || 'Prescribed as per instructions'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
