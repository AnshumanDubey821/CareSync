import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { appointmentService } from '../services/appointmentService';
import { prescriptionService } from '../services/prescriptionService';
import { Calendar, Users, FileText, Clock, ArrowRight, ShieldCheck, Stethoscope } from 'lucide-react';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDoctorData();
  }, []);

  const fetchDoctorData = async () => {
    setIsLoading(true);
    try {
      const [appData, prescData] = await Promise.all([
        appointmentService.getDoctorAppointments(),
        prescriptionService.getDoctorPrescriptions(),
      ]);
      setAppointments(appData);
      setPrescriptions(prescData);
    } catch (err) {
      console.error('Failed to load doctor dashboard:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const todayStr = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter((a) => a.appointmentDate === todayStr);

  return (
    <div className="space-y-8">
      {/* Color-Graded Clinical Console Header Banner */}
      <div className="relative overflow-hidden rounded-xl bg-hospital-dark text-white p-6 md:p-8 shadow-sm border border-slate-800">
        <div className="absolute -right-10 -bottom-10 w-80 h-80 opacity-15 pointer-events-none">
          <img src="/images/hospital-dark-backdrop.svg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-primary-500/20 text-primary-300 text-xs font-semibold border border-primary-500/30">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Practitioner Clinical Console</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Welcome, Dr. {user?.fullName?.replace('Dr. ', '')}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Your daily appointment queue, availability slots and digital prescriptions.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/doctor/availability" className="btn-doctorate-primary shadow-sm">
              <Clock className="w-4 h-4" />
              <span>Manage availability</span>
            </Link>
            <Link to="/doctor/appointments" className="px-5 py-2.5 rounded-md bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary-400" />
              <span>Patient appointments</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="stat-card flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Consultations</p>
            <h3 className="num text-3xl font-semibold text-slate-900 mt-1">{appointments.length}</h3>
            <span className="text-[11px] text-primary-600 font-medium">Recorded in CareSync</span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-ice-100 text-primary-600 flex items-center justify-center border border-primary-200/60">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        <div className="stat-card flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Today's Queue</p>
            <h3 className="num text-3xl font-semibold text-slate-900 mt-1">{todaysAppointments.length}</h3>
            <span className="text-[11px] text-emerald-600 font-medium">Patients booked today</span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="stat-card flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Prescriptions Issued</p>
            <h3 className="num text-3xl font-semibold text-slate-900 mt-1">{prescriptions.length}</h3>
            <span className="text-[11px] text-primary-600 font-medium">Digital Rx recorded</span>
          </div>
          <div className="w-12 h-12 rounded-lg bg-primary-50 text-primary-700 flex items-center justify-center border border-primary-100">
            <FileText className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Recent Appointments */}
      <div className="bg-white rounded-lg border border-slate-200/90 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900 mt-0.5">Recent Patient Consultations</h2>
          </div>
          <Link to="/doctor/appointments" className="text-xs font-bold text-primary-600 hover:text-slate-900 flex items-center gap-1">
            <span>View Calendar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="space-y-3" aria-busy="true" aria-label="Loading">
              <div className="skeleton h-16 w-full" />
              <div className="skeleton h-16 w-full" />
              <div className="skeleton h-16 w-full" />
            </div>
        ) : appointments.length === 0 ? (
          <div className="px-6 py-10 text-center border border-dashed border-slate-300 rounded-lg bg-slate-50/50 space-y-3">
            <Calendar className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm text-slate-900 font-medium">No patient appointments booked yet</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {appointments.slice(0, 5).map((app) => (
              <div key={app.id} className="py-3.5 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{app.patientName}</h4>
                  <p className="text-xs text-slate-500">{app.appointmentDate} • {app.reason || 'General Consult'}</p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary-50 text-primary-700 border border-primary-200">
                    <Clock className="w-3.5 h-3.5" />
                    <span><span className="font-mono tabular-nums">{app.startTime}–{app.endTime}</span> IST</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
