import { 
  collection, 
  addDoc, 
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../services/firebase';

export default function CreateRequestPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [form, setForm] = useState({
    title: '',
    description: '',
    tags: [],
    category: 'General',
    urgency: 'Low'
  });

  const [aiSuggestions, setAiSuggestions] = useState({
    category: 'General',
    urgency: 'Low',
    tags: [],
    rewrite: ''
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const text = `${form.title} ${form.description}`;
    if (text.trim().length > 5) {
      setAiSuggestions({
        category: detectCategory(text),
        urgency: detectUrgency(text),
        tags: generateTags(text),
        rewrite: rewriteDescription(form.description)
      });
    }
  }, [form.title, form.description]);

  const applyCategory = () => setForm({ ...form, category: aiSuggestions.category });
  const applyUrgency = () => setForm({ ...form, urgency: aiSuggestions.urgency });
  const applyTags = () => setForm({ ...form, tags: [...new Set([...form.tags, ...aiSuggestions.tags])] });
  const applyRewrite = () => setForm({ ...form, description: aiSuggestions.rewrite });

  const handlePublish = async () => {
    if (!form.title || !form.description) {
      alert('Please fill in both title and description');
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'requests'), {
        ...form,
        userId: user?.uid,
        userName: user?.name || 'Anonymous',
        userAvatar: user?.avatar || '',
        userLocation: user?.location || 'Remote',
        status: 'Open',
        helperIds: [],
        createdAt: serverTimestamp(),
      });
      navigate('/explore');
    } catch (err) {
      console.error('Error publishing request:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 animate-fade-in pb-24 font-sans selection:bg-teal-100">
      
      {/* ── Hero Banner ── */}
      <div className="bg-[#062424] rounded-[3.5rem] p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-teal-500/10 rounded-full blur-[60px]" />
        <span className="text-[10px] font-bold text-teal-500 tracking-[0.4em] uppercase mb-6 block">CREATE REQUEST</span>
        <h1 className="text-[64px] lg:text-[78px] leading-[1] font-black tracking-tighter mb-8 max-w-[800px]">
          Turn your struggle into<br />a community signal.
        </h1>
        <p className="text-gray-400 text-[15px] font-medium tracking-tight max-w-[560px] leading-relaxed">
          Use built-in AI suggestions for categorization, urgency detection, and professional rewrites to get help faster.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr,1fr] gap-12 items-start">
        
        {/* ── Input Form ── */}
        <div className="bg-white rounded-[3rem] p-16 space-y-12 shadow-2xl border border-gray-100/50">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.3em]">INPUT DATA</span>
            <h2 className="text-[44px] leading-tight font-black tracking-tighter text-gray-900">Define your struggle</h2>
          </div>

          <div className="space-y-10">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Help Title</label>
              <input 
                className="w-full h-16 px-8 rounded-2xl bg-[#F8F6F1] text-[15px] font-bold border border-transparent shadow-sm focus:bg-white focus:ring-4 focus:ring-teal-500/5 transition-all text-gray-900 placeholder:text-gray-300"
                placeholder="Short, clear summary..."
                value={form.title}
                onChange={(e) => setForm({...form, title: e.target.value})}
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Problem Description</label>
              <textarea 
                className="w-full min-h-[260px] p-8 rounded-[2.5rem] bg-[#F8F6F1] text-[15px] font-medium border border-transparent shadow-sm focus:bg-white focus:ring-4 focus:ring-teal-500/5 transition-all resize-none text-gray-700 leading-relaxed"
                placeholder="What exactly are you stuck on?"
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-2 gap-8">
               <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Category</label>
                  <select 
                    className="w-full h-14 px-6 rounded-2xl bg-[#F8F6F1] text-sm font-bold border border-transparent transition-all focus:bg-white text-gray-700"
                    value={form.category}
                    onChange={(e) => setForm({...form, category: e.target.value})}
                  >
                    {['Debugging', 'Web Development', 'Design', 'Data Science', 'Career', 'Community', 'General'].map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
               </div>
               <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Urgency</label>
                  <select 
                    className="w-full h-14 px-6 rounded-2xl bg-[#F8F6F1] text-sm font-bold border border-transparent transition-all focus:bg-white text-gray-700"
                    value={form.urgency}
                    onChange={(e) => setForm({...form, urgency: e.target.value})}
                  >
                    {['High', 'Medium', 'Low'].map(u => (
                      <option key={u} value={u}>{u}</option>
                    ))}
                  </select>
               </div>
            </div>

            <div className="pt-8">
              <button 
                onClick={handlePublish} 
                disabled={loading}
                className="w-full h-16 rounded-[2.5rem] bg-[#14B8A6] text-white font-black text-[15px] tracking-tight hover:brightness-95 transition-all shadow-2xl shadow-teal-600/20 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? 'Publishing Context...' : 'Publish help request'}
              </button>
            </div>
          </div>
        </div>

        {/* ── AI Assistant Sidebar ── */}
        <div className="space-y-8 sticky top-10">
           <div className="bg-[#F8F6F1] rounded-[3.5rem] p-12 space-y-12 shadow-xl border border-gray-100/50">
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-teal-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-teal-600/20">
                  H
                </div>
                <div>
                   <span className="text-[10px] font-bold text-teal-600 tracking-[0.2em] uppercase mb-1 block">AI ASSISTANT</span>
                   <h3 className="text-2xl font-black text-gray-900 tracking-tighter">Smart Guidance</h3>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 relative group">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-2">SUGGESTED CATEGORY</span>
                  <div className="flex justify-between items-center">
                    <span className="text-[15px] font-black text-gray-900">{aiSuggestions.category}</span>
                    <button onClick={applyCategory} className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all shadow-sm">
                       <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </button>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 relative group">
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-2">DETECTED URGENCY</span>
                  <div className="flex justify-between items-center">
                    <span className={`text-[11px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest ${
                      aiSuggestions.urgency === 'High' ? 'bg-red-50 text-red-500' : 'bg-teal-50 text-teal-600'
                    }`}>{aiSuggestions.urgency}</span>
                    <button onClick={applyUrgency} className="w-8 h-8 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center hover:bg-teal-600 hover:text-white transition-all shadow-sm">
                       <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </button>
                  </div>
                </div>
                
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-50 pb-4">
                    <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">SUGGESTED TAGS</span>
                    <button onClick={applyTags} className="text-[10px] font-black text-teal-600 hover:text-teal-700 transition-colors uppercase tracking-[0.1em]">Apply all</button>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {aiSuggestions.tags.length > 0 ? aiSuggestions.tags.map(tag => (
                      <span key={tag} className="px-4 py-2 bg-gray-50 text-gray-400 rounded-xl text-[10px] font-bold border border-gray-100/50">#{tag}</span>
                    )) : (
                      <p className="text-[11px] text-gray-300 font-medium italic">Suggesting tags based on input...</p>
                    )}
                  </div>
                </div>

                <div className="p-10 bg-[#062424] rounded-[3rem] space-y-6 shadow-2xl relative overflow-hidden">
                   <div className="absolute top-10 right-10 text-teal-500/20">
                      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /></svg>
                   </div>
                   <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase block">AI REWRITE</span>
                   <p className="text-[12px] text-gray-400 leading-relaxed italic font-medium">
                      {aiSuggestions.rewrite || "Start describing your problem to see a professional rewrite suggestion."}
                   </p>
                   {aiSuggestions.rewrite && (
                     <button onClick={applyRewrite} className="w-full h-14 rounded-2xl bg-[#14B8A6] text-white text-[11px] font-black uppercase tracking-widest hover:brightness-110 shadow-lg shadow-teal-500/20 transition-all">
                        Apply AI Polish
                     </button>
                   )}
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
  );
}
