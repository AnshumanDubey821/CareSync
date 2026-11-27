import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { doctorService } from '../services/doctorService';
import ClinicalImage from '../components/ClinicalImage';
import { CURATED_MEDICAL_FACILITIES, SPECIALIZATIONS_LIST } from '../constants/medicalFacilities';
import {
  Activity,
  Search,
  Calendar,
  ShieldCheck,
  Stethoscope,
  Clock,
  ArrowRight,
  UserCheck,
  MapPin,
  Star,
  CheckCircle2,
  Award,
  HeartPulse,
  Users,
  Building2,
  FileText,
  PhoneCall,
  Sparkles,
  ArrowUpRight,
  ChevronRight,
  Headphones,
  Check
} from 'lucide-react';

const formatIstTime = () =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());

// One partner facility per city, in curated order, for the network showcase.
const PARTNER_FACILITIES = (() => {
  const seen = new Set();
  return CURATED_MEDICAL_FACILITIES.filter((f) => {
    if (seen.has(f.city)) return false;
    seen.add(f.city);
    return true;
  }).slice(0, 8);
})();
const NETWORK_CITY_COUNT = new Set(CURATED_MEDICAL_FACILITIES.map((f) => f.city)).size;

const LandingPage = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [doctors, setDoctors] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [istTime, setIstTime] = useState(formatIstTime);

  const topCities = [
    'Bengaluru',
    'Mumbai',
    'Delhi NCR',
    'Hyderabad',
    'Chennai',
    'Pune'
  ];

  const popularSpecialties = [
    {
      name: 'Cardiologist',
      specParam: 'Cardiology',
      icon: HeartPulse,
      desc: 'Expert care for hypertension, arrhythmias, heart health, and preventive cardiovascular wellness.',
    },
    {
      name: 'Pulmonology',
      specParam: 'Pulmonology',
      icon: Activity,
      desc: 'Comprehensive diagnostic treatment for asthma, respiratory allergies, and lung wellness.',
    },
    {
      name: 'General Medicine',
      specParam: 'General Medicine',
      icon: Stethoscope,
      desc: 'Primary clinical care, routine seasonal illnesses, lifestyle disease management, and family health.',
    },
    {
      name: 'Pediatrics',
      specParam: 'Pediatrics',
      icon: Users,
      desc: 'Compassionate pediatric consultations, immunizations, and child developmental milestones.',
    },
    {
      name: 'Orthopedics',
      specParam: 'Orthopedics',
      icon: Award,
      desc: 'Specialized bone, joint replacement, sports injury evaluations, and arthritis rehabilitation.',
    },
    {
      name: 'Neurology',
      specParam: 'Neurology',
      icon: ShieldCheck,
      desc: 'Advanced treatment for migraine, nerve conditions, neurological assessments, and spine health.',
    },
    {
      name: 'Dermatology',
      specParam: 'Dermatology',
      icon: Sparkles,
      desc: 'Clinical skin therapy, acne treatments, hair health, and allergy patch diagnostics.',
    },
    {
      name: 'Urology',
      specParam: 'Urology',
      icon: FileText,
      desc: 'Advanced kidney, urinary tract health, and comprehensive urological wellness consultations.',
    },
  ];

  useEffect(() => {
    fetchFeaturedDoctors();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setIstTime(formatIstTime()), 15000);
    return () => clearInterval(timer);
  }, []);

  const fetchFeaturedDoctors = async () => {
    setIsLoading(true);
    try {
      const data = await doctorService.searchDoctors();
      setDoctors(data.slice(0, 4));
    } catch (err) {
      console.error('Failed to load featured doctors:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.append('name', searchTerm);
    if (specialization) params.append('specialization', specialization);
    if (selectedCity) params.append('location', selectedCity);
    navigate(`/patient/doctors?${params.toString()}`);
  };

  const handleSpecialtyClick = (specName) => {
    navigate(`/patient/doctors?specialization=${encodeURIComponent(specName)}`);
  };

  const handleCityClick = (cityName) => {
    setSelectedCity(cityName === selectedCity ? '' : cityName);
  };

  return (
    <div className="space-y-20 pb-20 overflow-hidden">
      {/* 1. HERO: architectural split, text left, photograph right */}
      <section className="relative border-b border-slate-200/90 bg-white/70 backdrop-blur-md overflow-hidden">
        {/* Background Medical Canvas & Atmospheric Light Rays */}
        <div className="absolute inset-0 bg-hospital-canvas opacity-60 pointer-events-none" />
        <div className="absolute -top-24 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 left-10 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 relative z-10">
          {/* Left: message + quick search */}
          <div className="lg:col-span-7 px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
            <h1 className="text-4xl sm:text-5xl font-semibold text-slate-900 tracking-tight leading-[1.1] text-balance">
              Book verified specialists across India's leading hospitals
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Real-time slots with Apollo, Fortis, Max and Manipal doctors, double-booking protection, and automated 24-hour reminders.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="/patient/doctors" className="btn-doctorate-primary">
                <Calendar className="w-4 h-4" />
                <span>Book an appointment</span>
              </Link>
              <Link to="/patient/doctors" className="btn-doctorate-secondary">
                <Search className="w-4 h-4 text-primary-600" />
                <span>Find a doctor</span>
              </Link>
            </div>

            <div className="pt-2 max-w-2xl">
              <form
                onSubmit={handleSearch}
                className="bg-white p-2.5 rounded-lg shadow-xs border border-slate-200/90 space-y-2 sm:space-y-0 sm:flex sm:items-center sm:gap-2"
              >
                <div className="flex-1 flex items-center gap-2.5 px-3 py-2 bg-slate-50 rounded-md border border-slate-200/80">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    aria-label="Doctor name, hospital or area"
                    placeholder="Doctor name, hospital or area"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-transparent border-none text-sm text-slate-900 focus:outline-none placeholder-slate-400"
                  />
                </div>

                <div className="sm:w-48 px-3 py-2 bg-slate-50 rounded-md border border-slate-200/80">
                  <select
                    aria-label="Specialization"
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full bg-transparent border-none text-sm text-slate-700 focus:outline-none"
                  >
                    <option value="">All specializations</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Dermatology">Dermatology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Neurology">Neurology</option>
                    <option value="ENT">ENT</option>
                    <option value="Gynecology">Gynecology</option>
                  </select>
                </div>

                <button type="submit" className="btn-doctorate-primary w-full sm:w-auto">
                  <span>Search</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 pt-3 text-xs">
                <span className="font-medium text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-primary-600" /> Cities
                </span>
                {topCities.map((city) => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => handleCityClick(city)}
                    aria-pressed={selectedCity === city}
                    className={`text-xs font-medium px-3 py-1 rounded-full border transition-colors ${
                      selectedCity === city
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-primary-300 hover:text-primary-700'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: full-bleed photograph with telemetry caption */}
          <div className="lg:col-span-5 relative min-h-[320px] lg:min-h-[560px] bg-slate-200 border-t lg:border-t-0 lg:border-l border-slate-200/90">
            <ClinicalImage
              src="/images/hero-doctor.jpg"
              alt="Specialist doctor in consultation"
              name="CareSync"
              className="absolute inset-0"
              objectPosition="object-top"
              loading="eager"
              tileTextClassName="text-5xl"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-slate-900/85 px-4 py-2.5 font-mono text-[11px] tabular-nums text-slate-200">
              <span className="truncate">{PARTNER_FACILITIES[0]?.facilityCode || 'FACILITY_ID'} // IST_SYNC</span>
              <span className="shrink-0 text-primary-300">{istTime} IST</span>
            </div>
          </div>
        </div>
      </section>

      {/* Service pillars: one ruled strip, not three cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/90 bg-white border border-slate-200/90 rounded-lg shadow-xs">
          <div className="p-6 space-y-2">
            <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <Stethoscope className="w-4 h-4 text-primary-600" /> Our doctors
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Specialists across Bengaluru, Mumbai, Delhi NCR and Hyderabad hospitals.
            </p>
            <Link to="/patient/doctors" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800">
              Find a doctor <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="p-6 space-y-2">
            <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <ShieldCheck className="w-4 h-4 text-primary-600" /> Safe booking
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Slot locking prevents double-booking, with instant digital prescription access.
            </p>
            <a
              href="#services-section"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
                window.history.pushState(null, '', '/#services-section');
              }}
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800"
            >
              View departments <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="p-6 space-y-2">
            <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900">
              <Headphones className="w-4 h-4 text-primary-600" /> Round-the-clock support
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Booking help and automated 24-hour appointment reminders by email and SMS.
            </p>
            <a href="tel:1800227379" className="inline-flex items-center gap-1 text-sm font-semibold font-mono tabular-nums text-primary-700 hover:text-primary-800">
              1800-CARE-SYNC
            </a>
          </div>
        </div>
      </section>

      {/* Partner hospital network */}
      <section id="network-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">Partner hospital network</h2>
            <p className="text-sm text-slate-600 mt-1">
              <span className="font-mono tabular-nums">{CURATED_MEDICAL_FACILITIES.length}</span> facilities across{' '}
              <span className="font-mono tabular-nums">{NETWORK_CITY_COUNT}</span> cities.
            </p>
          </div>
          <Link to="/patient/doctors" className="inline-flex items-center gap-1 text-sm font-semibold text-primary-700 hover:text-primary-800">
            Browse all facilities <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200/90 rounded-lg shadow-xs divide-y md:divide-y-0 divide-slate-200/90 overflow-hidden">
          {PARTNER_FACILITIES.map((facility, i) => (
            <li
              key={facility.id}
              className={`${i % 2 === 0 ? 'md:border-r' : ''} ${i >= 2 ? 'md:border-t' : ''} border-slate-200/90`}
            >
              <Link
                to={`/patient/doctors?location=${encodeURIComponent(facility.city)}`}
                className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors"
              >
                <ClinicalImage
                  src={facility.exteriorImageUrl}
                  alt=""
                  name={facility.displayName}
                  className="w-10 h-10 rounded-md shrink-0"
                  objectPosition="object-center"
                  tileTextClassName="text-sm"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-slate-900" title={facility.displayName}>
                    {facility.displayName}
                  </span>
                  <span className="block text-xs text-slate-500">{facility.city}</span>
                </span>
                <span className="shrink-0 font-mono tabular-nums text-xs text-slate-500">{facility.facilityCode}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 2. ABOUT CARESYNC / CENTRAL HOSPITAL SECTION (Mirroring Reference Image Middle Section) */}
      <section id="about-section" className="scroll-mt-28 sm:scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Full Standing Doctor holding Clipboard */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <div className="relative bg-white rounded-lg p-3 shadow-sm border border-slate-200 overflow-hidden">
                <img
                  src="/images/about-doctor.jpg"
                  alt="Senior Physician in Lab Coat"
                  className="w-full h-[460px] object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Right: Hospital Info + Dark Navy 4-point Box */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight leading-snug">
              A healthcare network built around your schedule
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Our network of verified medical professionals uses cutting-edge scheduling technology to provide painless, instant healthcare access across leading hospital clinics in India.
            </p>

            {/* Deep Navy Box (Exactly as in Reference) */}
            <div className="bg-hospital-dark text-white rounded-xl p-6 sm:p-8 space-y-6 border border-slate-800 shadow-sm relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-64 h-64 opacity-15 pointer-events-none">
                <img src="/images/hospital-dark-backdrop.svg" alt="" className="w-full h-full object-cover" />
              </div>
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-primary-600/30 text-primary-300 flex items-center justify-center shrink-0 border border-primary-500/30">
                    <Check className="w-4 h-4 text-primary-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-100">20+ Years Clinical Expertise</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-primary-600/30 text-primary-300 flex items-center justify-center shrink-0 border border-primary-500/30">
                    <Check className="w-4 h-4 text-primary-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-100">Multi-Specialty Network</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-primary-600/30 text-primary-300 flex items-center justify-center shrink-0 border border-primary-500/30">
                    <Check className="w-4 h-4 text-primary-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-100">24-Hour Automated Reminders</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-md bg-primary-600/30 text-primary-300 flex items-center justify-center shrink-0 border border-primary-500/30">
                    <Check className="w-4 h-4 text-primary-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-100">NMC Certified Medical Experts</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/patient/doctors"
                  className="btn-doctorate-primary w-full sm:w-auto"
                >
                  <span>Book an Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE OUR SERVICES (DEPARTMENTS GRID — Directly inspired by Reference) */}
      <section id="services-section" className="scroll-mt-28 sm:scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="absolute -inset-4 rounded-2xl bg-gradient-to-b from-primary-50/50 via-white/40 to-transparent -z-10 border border-primary-100/50 backdrop-blur-xs" />
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-xs font-semibold border border-primary-200/70 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Comprehensive Clinical Specialties</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Explore Our Services
            </h2>
            <p className="text-sm text-slate-500 mt-1 max-w-xl">
              Consult with leading super-specialists across 14 clinical departments.
            </p>
          </div>

          <Link
            to="/patient/doctors"
            className="btn-doctorate-primary shrink-0"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3-Column Service Cards in Pale Ice Blue */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularSpecialties.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                role="button"
                tabIndex={0}
                onClick={() => handleSpecialtyClick(item.specParam)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSpecialtyClick(item.specParam);
                  }
                }}
                className="service-card flex flex-col justify-between group cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500/40"
              >
                <div className="space-y-4">
                  <div className="w-9 h-9 rounded-md bg-primary-50 text-primary-700 border border-primary-100 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 group-hover:text-primary-600 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200/60 mt-4">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpecialtyClick(item.specParam);
                    }}
                    className="text-sm font-semibold text-primary-700 hover:text-primary-800 inline-flex items-center gap-1"
                  >
                    <span>Book a specialist</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. TRUST & STATISTICS SECTION (Inspired by Doctorate Reference Right Panel) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white/90 backdrop-blur-md p-6 sm:p-10 rounded-xl border border-slate-200/90 shadow-xs relative overflow-hidden">
          {/* Medical Team Photograph and Checklist */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src="/images/doctor-team.jpg"
                alt="CareSync Medical Team"
                className="w-36 h-36 sm:w-44 sm:h-44 object-cover rounded-lg border border-slate-200 contrast-[1.03] saturate-[0.92]"
              />
              <div className="space-y-2">
                <h3 className="text-xl sm:text-2xl font-semibold text-slate-900">
                  A connected network of partner hospitals
                </h3>
                <p className="text-sm text-slate-600 max-w-md">
                  Delivering seamless clinical consultations across partner hospitals with real-time slot synchronization.
                </p>
              </div>
            </div>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 pt-2">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 shrink-0" />
                <span>{CURATED_MEDICAL_FACILITIES.length} partner facilities in {NETWORK_CITY_COUNT} cities</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 shrink-0" />
                <span>NMC certified medical specialists</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 shrink-0" />
                <span>Zero double-booking guarantee</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 shrink-0" />
                <span>Encrypted digital medical prescriptions</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 shrink-0" />
                <span>Automated 24h SMS & email reminders</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-primary-600 shrink-0" />
                <span>Standardized INR consultation fees</span>
              </div>
            </div>
          </div>

          {/* Right: network figures, derived from data the app actually holds */}
          <div className="lg:col-span-5 bg-hospital-dark text-white rounded-xl p-6 space-y-5 border border-slate-800 relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 w-56 h-56 opacity-15 pointer-events-none">
              <img src="/images/hospital-dark-backdrop.svg" alt="" className="w-full h-full object-cover" />
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 relative z-10">
              <div>
                <dt className="text-xs text-slate-400">Partner facilities</dt>
                <dd className="mt-1 font-mono tabular-nums text-3xl font-medium">{CURATED_MEDICAL_FACILITIES.length}</dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">Cities</dt>
                <dd className="mt-1 font-mono tabular-nums text-3xl font-medium">{NETWORK_CITY_COUNT}</dd>
              </div>
              <div className="border-t border-slate-700 pt-5">
                <dt className="text-xs text-slate-400">Departments</dt>
                <dd className="mt-1 font-mono tabular-nums text-3xl font-medium">{SPECIALIZATIONS_LIST.length}</dd>
              </div>
              <div className="border-t border-slate-700 pt-5">
                <dt className="text-xs text-slate-400">Reminder lead time</dt>
                <dd className="mt-1 font-mono tabular-nums text-3xl font-medium">24h</dd>
              </div>
            </dl>
            <Link to="/patient/doctors" className="btn-doctorate-primary w-full">
              Schedule a consultation
            </Link>
          </div>
        </div>
      </section>

      {/* 5. HEALTHCARE SPECIALISTS (DOCTOR CARDS — Inspired by Reference) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Healthcare Specialists
            </h2>
            <p className="text-sm text-slate-500 mt-1 max-w-xl">
              Verified practitioners currently open for in-clinic and telehealth consultations.
            </p>
          </div>

          <Link
            to="/patient/doctors"
            className="btn-doctorate-primary shrink-0"
          >
            <span>View All Doctors</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-lg p-5 border border-slate-200 animate-pulse space-y-4">
                <div className="h-48 bg-slate-200 rounded-lg w-full"></div>
                <div className="h-5 bg-slate-200 rounded-md w-3/4"></div>
                <div className="h-4 bg-slate-100 rounded-md w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor, index) => {
              const doctorName = doctor.fullName || doctor.user?.fullName || 'Doctor';

              return (
                <div
                  key={doctor.id}
                  className="bg-white rounded-lg border border-slate-200 shadow-card hover:shadow-sm transition-all duration-300 overflow-hidden flex flex-col justify-between group"
                >
                  <div>
                    {/* Doctor Portrait Image Container */}
                    <div className="relative h-56 bg-ice-100 overflow-hidden">
                      <ClinicalImage
                        src={doctor.profileImageUrl}
                        fallbackSrc={doctor.id ? `/images/doc-${((doctor.id - 1) % 16) + 1}.jpg` : `/images/doc-${(index % 16) + 1}.jpg`}
                        alt={`Portrait of ${doctorName}`}
                        name={doctorName}
                        className="absolute inset-0"
                        tileTextClassName="text-4xl"
                      />

                      {/* Floating quick action buttons like in Doctorate reference */}
                      <div className="absolute bottom-3 right-3 flex items-center gap-1.5">
                        <Link
                          to={`/patient/doctors/${doctor.id}`}
                          className="w-8 h-8 rounded-full bg-white text-primary-600 flex items-center justify-center shadow-sm hover:bg-primary-600 hover:text-white transition-colors"
                          title="View Profile & Slots"
                        >
                          <Calendar className="w-4 h-4" />
                        </Link>
                        <a
                          href="tel:1800227379"
                          className="w-8 h-8 rounded-full bg-white text-primary-600 flex items-center justify-center shadow-sm hover:bg-primary-600 hover:text-white transition-colors"
                          title="Call Clinic"
                        >
                          <PhoneCall className="w-4 h-4" />
                        </a>
                      </div>

                      {/* Specialization Tag */}
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-navy-900/80 text-white backdrop-blur-xs">
                          {doctor.specialization}
                        </span>
                      </div>
                    </div>

                    {/* Doctor Details */}
                    <div className="p-5 space-y-2">
                      <h3 className="font-semibold text-slate-900 text-base group-hover:text-primary-600 transition-colors">
                        {doctorName}
                      </h3>
                      <p className="text-xs font-semibold text-primary-600">{doctor.qualifications}</p>

                      <p className="text-[11px] text-slate-500 flex items-start gap-1 pt-1 line-clamp-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
                        <span>{doctor.location || 'Hospital Clinic, Bengaluru'}</span>
                      </p>
                    </div>
                  </div>

                  {/* Card Footer: Fee & Booking Button */}
                  <div className="p-5 pt-0 border-t border-slate-100 flex items-center justify-between mt-3">
                    <div>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase">Consultation Fee</span>
                      <p className="text-base font-mono tabular-nums font-semibold text-slate-900">
                        ₹{doctor.consultationFee ? Number(doctor.consultationFee).toLocaleString('en-IN') : '600'}
                      </p>
                    </div>

                    <Link
                      to={`/patient/doctors/${doctor.id}`}
                      className="px-4 py-2 rounded-md bg-primary-50 text-primary-700 border border-primary-100 hover:bg-primary-600 hover:text-white font-semibold text-xs transition-colors"
                    >
                      Book Slot
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 6. CALLOUT BANNER (Inspired by Doctorate Reference Bottom Section) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-hospital-dark rounded-xl p-8 sm:p-10 text-white relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800 shadow-sm">
          <div className="absolute -right-10 -bottom-10 w-80 h-80 opacity-15 pointer-events-none">
            <img src="/images/hospital-dark-backdrop.svg" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="space-y-2 max-w-xl relative z-10">
            <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight">
              Need help choosing a specialist or rescheduling?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 font-normal">
              Our helpline can book, move or cancel an appointment for you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <a
              href="tel:1800227379"
              className="px-5 py-2.5 rounded-md bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/20 flex items-center gap-2 transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-primary-400" />
              <span className="font-mono tabular-nums">1800-CARE-SYNC</span>
            </a>
            <Link
              to="/patient/doctors"
              className="btn-doctorate-primary"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PROFESSIONAL FOOTER (Doctorate Visual Architecture) */}
      <footer className="border-t border-slate-200 pt-16 pb-12 bg-white text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Col 1: Brand */}
            <div className="space-y-4">
              <Link to="/" className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-primary-600 text-white flex items-center justify-center font-bold">
                  <Activity className="w-5 h-5" />
                </div>
                <span className="font-semibold text-xl text-slate-900 tracking-tight">
                  Care<span className="text-primary-600">Sync</span>
                </span>
              </Link>
              <p className="text-xs text-slate-500 leading-relaxed">
                India's modern healthcare appointment scheduler. Real-time slot locking, verified hospital networks, and automated reminders.
              </p>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 text-sm">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      window.history.pushState(null, '', '/');
                    }}
                    className="hover:text-primary-600 transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <a
                    href="#about-section"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('about-section')?.scrollIntoView({ behavior: 'smooth' });
                      window.history.pushState(null, '', '/#about-section');
                    }}
                    className="hover:text-primary-600 transition-colors"
                  >
                    About CareSync
                  </a>
                </li>
                <li>
                  <a
                    href="#services-section"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
                      window.history.pushState(null, '', '/#services-section');
                    }}
                    className="hover:text-primary-600 transition-colors"
                  >
                    Clinical Departments
                  </a>
                </li>
                <li><Link to="/patient/doctors" className="hover:text-primary-600 transition-colors">Find Doctors</Link></li>
                <li><Link to="/patient/appointments" className="hover:text-primary-600 transition-colors">My Consultations</Link></li>
              </ul>
            </div>

            {/* Col 3: Specializations */}
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 text-sm">Departments</h4>
              <ul className="space-y-2">
                <li><Link to="/patient/doctors?specialization=General+Medicine" className="hover:text-primary-600">General Medicine</Link></li>
                <li><Link to="/patient/doctors?specialization=Cardiology" className="hover:text-primary-600">Cardiology</Link></li>
                <li><Link to="/patient/doctors?specialization=Dermatology" className="hover:text-primary-600">Dermatology</Link></li>
                <li><Link to="/patient/doctors?specialization=Pediatrics" className="hover:text-primary-600">Pediatrics</Link></li>
              </ul>
            </div>

            {/* Col 4: Support & Legal */}
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-900 text-sm">24/7 Helpline</h4>
              <p className="text-xs text-slate-600">Toll-free emergency booking assistance across India:</p>
              <p className="font-mono tabular-nums text-sm font-medium text-primary-700">1800-CARE-SYNC</p>
              <p className="text-[11px] text-slate-400">Apollo / Fortis / Max / Manipal Partner Network</p>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
            <p>© {new Date().getFullYear()} CareSync Healthcare Technologies. All rights reserved.</p>
            <p className="flex items-center gap-4">
              <Link to="/privacy" className="hover:text-primary-600">Privacy Policy</Link>
              <Link to="/terms" className="hover:text-primary-600">Terms of Service</Link>
            </p>
            <p className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Slot locking prevents double-booking
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
