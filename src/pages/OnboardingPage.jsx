import { uploadImage } from '../services/cloudinary';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  
  const [form, setForm] = useState({
    name: user?.name || '',
    location: user?.location || '',
    role: user?.role || 'Both',
    skills: '',
    interests: '',
    avatar: user?.avatar || ''
  });

  const [aiSuggestions, setAiSuggestions] = useState({
    canHelp: [],
    mightNeed: []
  });

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const skillsList = form.skills.split(',').map(s => s.trim()).filter(s => s);
    if (skillsList.length > 0) {
      setAiSuggestions({
        canHelp: suggestSkillsFromInput(skillsList),
        mightNeed: suggestHelpNeeded(skillsList)
      });
    }
  }, [form.skills]);

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm({ ...form, avatar: url });
    } catch (err) {
      console.error('Avatar upload failed:', err);
    } finally {
      setUploading(false);
    }
  };

  const handleFinish = async () => {
    if (!form.name || !form.location) {
      alert('Please provide your name and location');
      return;
    }

    setLoading(true);
    try {
      const skillsArray = form.skills.split(',').map(s => s.trim()).filter(s => s);
      const interestsArray = form.interests.split(',').map(s => s.trim()).filter(s => s);

      await updateProfile({
        name: form.name,
        location: form.location,
        role: form.role,
        avatar: form.avatar,
        skills: skillsArray,
        interests: interestsArray,
        onboardingCompleted: true,
        trustScore: 50,
        contributions: 0,
        badges: ['Community Voice']
      });

      if (user?.uid) {
        await updateDoc(doc(db, 'users', user.uid), {
          onboardingCompleted: true
        });
      }

      navigate('/dashboard');
    } catch (err) {
      console.error('Onboarding error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-10 animate-fade-in font-sans selection:bg-teal-100">
      <div className="max-w-[1200px] w-full grid grid-cols-1 lg:grid-cols-[1.4fr,1fr] gap-12 items-stretch">
        
        {/* Left: Setup Form */}
        <div className="bg-white rounded-[3rem] p-16 space-y-12 shadow-2xl border border-gray-100/50">
          <div className="flex items-start justify-between">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.3em]">GETTING STARTED</span>
              <h1 className="text-[52px] leading-[1.05] font-black tracking-tighter text-gray-900">Setup your<br />community identity</h1>
              <p className="text-gray-400 text-[15px] max-w-[400px] leading-relaxed font-medium">Professional profiles help our AI match you with the best opportunities and mentors.</p>
            </div>
            
            {/* Avatar Upload */}
            <div className="relative group">
              <div className="w-24 h-24 rounded-[2rem] bg-teal-50 border-2 border-dashed border-teal-200 flex items-center justify-center overflow-hidden transition-all group-hover:border-teal-400">
                {form.avatar ? (
                  <img src={form.avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-8 h-8 text-teal-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                )}
                {uploading && (
                  <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-teal-500 border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>
              <input 
                type="file" 
                onChange={handleAvatarUpload} 
                className="absolute inset-0 opacity-0 cursor-pointer" 
                accept="image/*"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-white rounded-xl shadow-lg border border-gray-100 flex items-center justify-center text-teal-600 transition-transform group-hover:scale-110 pointer-events-none">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Display Name</label>
                <input 
                  className="w-full h-14 px-6 rounded-2xl bg-[#F8F6F1] text-sm font-medium border border-transparent shadow-sm focus:bg-white focus:ring-4 focus:ring-teal-500/5 transition-all"
                  placeholder="Sara Noor"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Base Location</label>
                <input 
                  className="w-full h-14 px-6 rounded-2xl bg-[#F8F6F1] text-sm font-medium border border-transparent shadow-sm focus:bg-white focus:ring-4 focus:ring-teal-500/5 transition-all"
                  placeholder="Karachi, PK"
                  value={form.location}
                  onChange={e => setForm({...form, location: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Role Preferences</label>
              <div className="flex gap-4">
                {['Need Help', 'Can Help', 'Both'].map(r => (
                  <button
                    key={r}
                    onClick={() => setForm({...form, role: r})}
                    className={`flex-1 py-4 rounded-[2rem] text-[13px] font-black tracking-tight border-2 transition-all ${
                      form.role === r 
                        ? 'bg-teal-600 text-white border-teal-600 shadow-xl shadow-teal-600/20 scale-[1.02]' 
                        : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Technical Skills</label>
                <textarea 
                  className="w-full p-6 rounded-[2rem] bg-[#F8F6F1] text-sm font-medium border border-transparent shadow-sm focus:bg-white focus:ring-4 focus:ring-teal-500/5 transition-all min-h-[120px] resize-none"
                  placeholder="React, Figma, Python..."
                  value={form.skills}
                  onChange={e => setForm({...form, skills: e.target.value})}
                />
              </div>
              <div className="space-y-4">
                <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Personal Interests</label>
                <textarea 
                  className="w-full p-6 rounded-[2rem] bg-[#F8F6F1] text-sm font-medium border border-transparent shadow-sm focus:bg-white focus:ring-4 focus:ring-teal-500/5 transition-all min-h-[120px] resize-none"
                  placeholder="SaaS, Web3, UX..."
                  value={form.interests}
                  onChange={e => setForm({...form, interests: e.target.value})}
                />
              </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={handleFinish} 
                disabled={loading || uploading}
                className="w-full h-16 rounded-[2.5rem] bg-[#14B8A6] text-white font-black text-[15px] tracking-tight hover:brightness-95 transition-all active:scale-[0.98] shadow-2xl shadow-teal-600/20 disabled:opacity-50"
              >
                {loading ? 'Finalizing Profile…' : 'Complete and enter platform'}
              </button>
            </div>
          </div>
        </div>
        
        {/* Right: AI Suggestions Panel */}
        <div className="bg-[#062424] rounded-[3rem] p-16 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="absolute top-10 right-10 w-32 h-32 bg-teal-500/10 rounded-full blur-[60px]" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-5 mb-16">
              <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-teal-600/20">
                H
              </div>
              <div>
                 <span className="text-[10px] font-bold text-teal-500 tracking-[0.2em] uppercase mb-1 block">ONBOARDING AI</span>
                 <h3 className="text-2xl font-black text-white tracking-tighter">Community Intelligence</h3>
              </div>
            </div>

            <div className="space-y-16">
              <div className="space-y-8">
                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] border-b border-white/5 pb-4">You can provide help with:</h4>
                <div className="flex flex-wrap gap-3">
                  {aiSuggestions.canHelp.length > 0 ? (
                    aiSuggestions.canHelp.map(s => (
                      <span key={s} className="bg-white/5 text-gray-200 border border-white/10 font-bold text-[11px] tracking-tight py-3 px-6 rounded-2xl hover:bg-white/10 transition-colors">
                        {s}
                      </span>
                    ))
                  ) : (
                    <p className="text-[11px] text-gray-600 font-medium italic">Enter some skills to see suggestions...</p>
                  )}
                </div>
              </div>

              <div className="space-y-8">
                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] border-b border-white/5 pb-4">Community recommendations:</h4>
                <div className="flex flex-wrap gap-3">
                  {aiSuggestions.mightNeed.length > 0 ? (
                    aiSuggestions.mightNeed.map(s => (
                      <span key={s} className="bg-teal-500/10 text-teal-400 border border-teal-500/10 font-bold text-[11px] tracking-tight py-3 px-6 rounded-2xl">
                        {s}
                      </span>
                    ))
                  ) : (
                    <p className="text-[11px] text-gray-600 font-medium italic">We'll identify needs as you refine your profile.</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 relative z-10 pt-10 border-t border-white/5">
             <div className="flex items-center gap-4 text-gray-500">
               <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
               <p className="text-[11px] font-bold tracking-widest uppercase">AI Engine is analyzing your profile</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
  );
}
