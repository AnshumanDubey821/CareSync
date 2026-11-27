import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  LayoutDashboard,
  Search,
  Calendar,
  FileText,
  Clock,
  User,
  Settings,
  Users,
  Stethoscope,
  ShieldAlert
} from 'lucide-react';

const Sidebar = () => {
  const { role } = useAuth();

  const patientLinks = [
    { to: '/patient/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/patient/doctors', label: 'Find Doctors', icon: Search },
    { to: '/patient/appointments', label: 'My Appointments', icon: Calendar },
    { to: '/patient/prescriptions', label: 'My Prescriptions', icon: FileText },
    { to: '/patient/profile', label: 'Profile & Settings', icon: User },
  ];

  const doctorLinks = [
    { to: '/doctor/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/doctor/availability', label: 'Availability Schedule', icon: Clock },
    { to: '/doctor/appointments', label: 'Appointment Calendar', icon: Calendar },
    { to: '/doctor/prescriptions', label: 'Issued Prescriptions', icon: FileText },
    { to: '/doctor/profile', label: 'Doctor Profile', icon: Stethoscope },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/doctors', label: 'Doctor Management', icon: Stethoscope },
    { to: '/admin/patients', label: 'Patient Records', icon: Users },
    { to: '/admin/appointments', label: 'All Appointments', icon: Calendar },
  ];

  const links = role === 'PATIENT' ? patientLinks : role === 'DOCTOR' ? doctorLinks : adminLinks;

  return (
    <aside className="w-64 bg-white/90 backdrop-blur-md border-r border-slate-200/80 min-h-[calc(100vh-4rem)] p-4 flex flex-col justify-between shrink-0 shadow-xs">
      <div className="space-y-6">
        {/* Role indicator */}
        <div className="px-3.5 py-2.5 bg-slate-50/90 border border-slate-200/80 rounded-lg flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-600 animate-pulse" aria-hidden="true"></span>
          <span className="text-xs font-semibold text-slate-700 capitalize">
            {String(role || '').toLowerCase()} portal
          </span>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1" aria-label="Dashboard navigation">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2 rounded-md text-sm transition-colors ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 font-semibold'
                      : 'text-slate-600 font-medium hover:text-slate-900 hover:bg-slate-50'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{link.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-3.5 bg-slate-50 border border-slate-200/90 rounded-lg text-xs text-slate-700 space-y-1">
        <p className="font-semibold">24/7 helpline</p>
        <p className="text-slate-500 leading-relaxed text-[11px]">
          Toll-free <span className="font-mono tabular-nums text-slate-700">1800-CARE-SYNC</span> for booking assistance.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
