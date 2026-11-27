import React, { useState, useEffect } from 'react';
import { doctorService } from '../services/doctorService';
import Toast from '../components/Toast';
import ClinicalImage from '../components/ClinicalImage';
import { Stethoscope, Award, MapPin, Clock, CheckCircle, ImageOff } from 'lucide-react';

// Clinical preset portraits bundled with the app (frontend/public/images).
const PORTRAIT_PRESETS = Array.from({ length: 16 }, (_, i) => ({
  id: i + 1,
  url: `/images/doc-${i + 1}.jpg`,
  label: `Preset portrait ${i + 1}`,
}));

// Mirrors the backend rule on UpdateDoctorProfileRequest.profileImageUrl.
const isValidProfileImageUrl = (value) => value === '' || /^(https:\/\/|\/images\/)\S+$/.test(value);

const DoctorProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  // Form State
  const [specialization, setSpecialization] = useState('');
  const [qualifications, setQualifications] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [bio, setBio] = useState('');
  const [location, setLocation] = useState('');
  const [consultationFee, setConsultationFee] = useState('');
  const [profileImageUrl, setProfileImageUrl] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    setIsLoading(true);
    try {
      const data = await doctorService.getDoctorProfile();
      setProfile(data);
      setSpecialization(data.specialization || '');
      setQualifications(data.qualifications || '');
      setExperienceYears(data.experienceYears ?? '');
      setBio(data.bio || '');
      setLocation(data.location || '');
      setConsultationFee(data.consultationFee ?? '');
      setProfileImageUrl(data.profileImageUrl || '');
    } catch (err) {
      console.error('Failed to load doctor profile:', err);
      setToast({ message: 'Failed to fetch doctor profile.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setToast(null);

    if (!specialization.trim()) {
      setToast({ message: 'Specialization is required.', type: 'error' });
      return;
    }
    if (!qualifications.trim()) {
      setToast({ message: 'Qualifications are required.', type: 'error' });
      return;
    }
    if (consultationFee === '' || Number(consultationFee) < 0) {
      setToast({ message: 'Valid consultation fee is required.', type: 'error' });
      return;
    }

    const imageUrl = profileImageUrl.trim();
    if (!isValidProfileImageUrl(imageUrl) || imageUrl.length > 500) {
      setToast({ message: 'Profile photo must be an https:// URL or one of the presets.', type: 'error' });
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        specialization: specialization.trim(),
        qualifications: qualifications.trim(),
        experienceYears: experienceYears === '' ? 0 : Number(experienceYears),
        bio: bio.trim() || undefined,
        location: location.trim() || undefined,
        consultationFee: Number(consultationFee),
        // '' clears the photo; omitted/null would leave it unchanged on the server.
        profileImageUrl: imageUrl,
      };

      const updated = await doctorService.updateDoctorProfile(payload);
      setProfile(updated);
      setToast({ message: 'Profile updated successfully!', type: 'success' });
    } catch (err) {
      console.error('Update doctor profile error:', err);
      const msg = err.response?.data?.message || 'Failed to update profile.';
      setToast({ message: msg, type: 'error' });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl space-y-8" aria-busy="true" aria-label="Loading doctor profile">
        <div className="skeleton h-9 w-72" />
        <div className="skeleton h-28 w-full" />
        <div className="skeleton h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div>
        <h1 className="text-2xl md:text-3xl font-semibold text-slate-900 tracking-tight">
          Doctor Profile Settings
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Keep your professional specialization, credentials, and consultation details up to date.
        </p>
      </div>

      {/* Account Info Banner */}
      <div className="bg-white rounded-lg border border-slate-200/90 p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <ClinicalImage
            src={profile?.profileImageUrl}
            alt={`Portrait of ${profile?.fullName || 'doctor'}`}
            name={profile?.fullName}
            className="w-16 h-16 rounded-lg shrink-0"
            tileTextClassName="text-xl"
            loading="eager"
          />
          <div>
            <h2 className="text-xl font-bold text-slate-900">{profile?.fullName}</h2>
            <p className="text-xs text-slate-500 font-medium">{profile?.email} • {profile?.phoneNumber || 'No phone'}</p>
            <span className="inline-block mt-1 px-2.5 py-0.5 bg-primary-50 text-primary-800 border border-primary-200 text-xs font-semibold rounded-full">
              Doctor account · ID <span className="font-mono tabular-nums">#{profile?.id}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Profile Edit Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-slate-200/90 p-6 shadow-xs space-y-6">
        <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
          Professional Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Specialization */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Specialization *
            </label>
            <div className="relative">
              <Stethoscope className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="e.g. Cardiology, Neurology"
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600 font-medium"
              />
            </div>
          </div>

          {/* Qualifications */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Qualifications *
            </label>
            <div className="relative">
              <Award className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                placeholder="e.g. MBBS, MD (Cardiology)"
                value={qualifications}
                onChange={(e) => setQualifications(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600 font-medium"
              />
            </div>
          </div>

          {/* Experience Years */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Years of Experience
            </label>
            <div className="relative">
              <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="number"
                min="0"
                placeholder="e.g. 10"
                value={experienceYears}
                onChange={(e) => setExperienceYears(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600 font-medium"
              />
            </div>
          </div>

          {/* Consultation Fee */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Consultation Fee (₹ INR) *
            </label>
            <div className="relative">
              <span className="w-4 h-4 font-mono text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center justify-center">₹</span>
              <input
                type="number"
                step="1"
                min="0"
                required
                placeholder="e.g. 600"
                value={consultationFee}
                onChange={(e) => setConsultationFee(e.target.value)}
                className="font-mono tabular-nums w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600 font-medium"
              />
            </div>
          </div>
        </div>

        {/* Profile photo: paste a URL or pick a preset; the preview uses the same component as the public pages */}
        <div className="space-y-3">
          <label htmlFor="profile-image-url" className="block text-xs font-semibold text-slate-700">
            Profile photo
          </label>
          <div className="flex flex-col sm:flex-row gap-5">
            <ClinicalImage
              src={profileImageUrl.trim()}
              alt="Live preview of your profile photo"
              name={profile?.fullName}
              className="w-28 h-28 rounded-lg shrink-0"
              tileTextClassName="text-3xl"
              loading="eager"
            />
            <div className="flex-1 min-w-0 space-y-3">
              <input
                id="profile-image-url"
                type="text"
                inputMode="url"
                autoComplete="off"
                spellCheck={false}
                placeholder="https://… or choose a preset below"
                value={profileImageUrl}
                onChange={(e) => setProfileImageUrl(e.target.value)}
                aria-invalid={!isValidProfileImageUrl(profileImageUrl.trim())}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600"
              />
              {!isValidProfileImageUrl(profileImageUrl.trim()) ? (
                <p className="text-xs text-rose-600">Use an https:// link or one of the presets.</p>
              ) : (
                <p className="text-xs text-slate-500">
                  Images from Cloudinary, Wikimedia and Google-hosted URLs are allowed; other hosts may be blocked by the browser.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Preset portraits">
                {PORTRAIT_PRESETS.map((preset) => {
                  const active = profileImageUrl.trim() === preset.url;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setProfileImageUrl(preset.url)}
                      aria-label={preset.label}
                      aria-pressed={active}
                      className={`rounded-lg p-0.5 border transition-colors ${
                        active ? 'border-primary-600' : 'border-transparent hover:border-slate-300'
                      }`}
                    >
                      <ClinicalImage src={preset.url} alt="" name={`P${preset.id}`} className="w-12 h-12 rounded-md" />
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setProfileImageUrl('')}
                  disabled={!profileImageUrl}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-40"
                >
                  <ImageOff className="w-3.5 h-3.5" />
                  <span>Remove</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Location */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Practice / Clinic Location
          </label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="e.g. San Francisco General Hospital, Suite 400"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600 font-medium"
            />
          </div>
        </div>

        {/* Bio */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Doctor Bio & Overview
          </label>
          <textarea
            rows={4}
            placeholder="Share details about your medical background, treatment philosophy, or specialized research..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-600/30 focus:border-primary-600 font-medium"
          />
        </div>

        <div className="flex items-center justify-end pt-4 border-t border-slate-100">
          <button
            type="submit"
            disabled={isSaving}
            className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-sm rounded-md shadow-xs disabled:opacity-50 transition-colors flex items-center gap-2"
          >
            <CheckCircle className="w-4 h-4" />
            <span>{isSaving ? 'Saving Changes...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default DoctorProfilePage;
