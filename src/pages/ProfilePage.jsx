import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();

  const [form, setForm] = useState({
    name: user?.name || 'Ayesha Khan',
    location: user?.location || 'Karachi',
    skills: Array.isArray(user?.skills) ? user.skills.join(', ') : (user?.skills || 'Figma, UI/UX, HTML/CSS, Career Guidance'),
    interests: Array.isArray(user?.interests) ? user.interests.join(', ') : (user?.interests || 'Hackathons, UI/UX, Community Building'),
  });
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    try {
      await updateProfile({
        name: form.name,
        location: form.location,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
        interests: form.interests.split(',').map((s) => s.trim()).filter(Boolean),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      console.error('Profile update error:', err);
    }
  };

  const skills = Array.isArray(user?.skills)
    ? user.skills
    : ['Figma', 'UI/UX', 'HTML/CSS', 'Career Guidance'];

  const badges = Array.isArray(user?.badges)
    ? user.badges
    : ['Design Ally', 'Fast Responder', 'Top Mentor'];

  return (
    <div className="space-y-8 animate-fade-in pb-20">

      {/* Hero Banner (Explicit Figma Clone) */}
      <div className="bg-brand-dark rounded-4xl p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-10 right-10 w-24 h-24 bg-white/5 rounded-full blur-3xl" />
        <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase mb-6 block">PROFILE</span>
        <h1 className="text-[72px] leading-[1] font-black tracking-tighter mb-4">
          {user?.name || 'Ayesha Khan'}
        </h1>
        <p className="text-gray-400 text-sm font-bold tracking-tight">
          {user?.role || 'Both'} • {user?.location || 'Karachi'}
        </p>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr,1fr] gap-8">

        {/* Left: Public Profile Information */}
        <div className="bg-brand-cream rounded-4xl p-16 space-y-12 shadow-premium">
          <div>
            <span className="text-[10px] font-bold text-brand-teal tracking-[0.3em] uppercase mb-4 block">PUBLIC PROFILE</span>
            <h2 className="text-[44px] leading-tight font-black tracking-tighter text-gray-900">Skills and reputation</h2>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center py-6 border-b border-gray-100/50">
              <span className="text-[13px] text-gray-400 font-bold uppercase tracking-widest">Trust score</span>
              <span className="text-lg font-black text-gray-900">{user?.trustScore ?? 100}%</span>
            </div>
            <div className="flex justify-between items-center py-6 border-b border-gray-100/50">
              <span className="text-[13px] text-gray-400 font-bold uppercase tracking-widest">Contributions</span>
              <span className="text-lg font-black text-gray-900">{user?.contributions ?? 35}</span>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Skills</h4>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span key={skill} className="px-6 py-2.5 bg-white border border-gray-100 text-brand-teal rounded-full text-xs font-bold shadow-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-[11px] font-black text-gray-900 uppercase tracking-widest">Badges</h4>
            <div className="flex flex-wrap gap-3">
              {badges.map((badge) => (
                <span key={badge} className="px-6 py-2.5 bg-brand-teal/5 text-brand-teal rounded-full text-xs font-bold border border-brand-teal/10">
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Edit Profile Form */}
        <div className="bg-white rounded-4xl p-16 space-y-12 shadow-premium">
          <div>
            <span className="text-[10px] font-bold text-brand-teal tracking-[0.3em] uppercase mb-4 block">EDIT PROFILE</span>
            <h2 className="text-[44px] leading-[1.1] font-black tracking-tighter text-gray-900">Update your<br />identity</h2>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Name</label>
                <input
                  className="w-full h-14 px-5 rounded-2xl bg-brand-cream/30 text-sm font-medium border border-transparent shadow-sm"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Location</label>
                <input
                  className="w-full h-14 px-5 rounded-2xl bg-brand-cream/30 text-sm font-medium border border-transparent shadow-sm"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Skills</label>
              <textarea
                className="w-full min-h-[100px] p-5 rounded-2xl bg-brand-cream/30 text-sm font-medium border border-transparent shadow-sm resize-none"
                placeholder="Figma, UI/UX, HTML/CSS..."
                value={form.skills}
                onChange={(e) => setForm({ ...form, skills: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Interests</label>
              <textarea
                className="w-full min-h-[100px] p-5 rounded-2xl bg-brand-cream/30 text-sm font-medium border border-transparent shadow-sm resize-none"
                placeholder="Hackathons, UI/UX..."
                value={form.interests}
                onChange={(e) => setForm({ ...form, interests: e.target.value })}
              />
            </div>

            <button
              onClick={handleSave}
              className="w-full h-16 rounded-[2rem] bg-brand-teal text-white font-black text-[15px] tracking-tight hover:brightness-95 transition-all active:scale-[0.98] mt-4 shadow-lg shadow-brand-teal/20"
            >
              {saved ? '✓ Profile updated' : 'Save profile'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
