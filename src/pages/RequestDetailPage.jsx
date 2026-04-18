import { generateSummary } from '../utils/aiEngine';
import { 
  doc, 
  updateDoc, 
  arrayUnion, 
  increment 
} from 'firebase/firestore';
import { db } from '../services/firebase';

export default function RequestDetailPage() {
  const { id } = useParams();
  const { requests, markSolved } = useRequests();
  const { user } = useAuth();
  
  // Find request from context (real-time docs)
  const request = requests.find(r => r.id === id);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!request) {
    return (
      <div className="py-60 text-center animate-fade-in">
        <div className="w-20 h-20 bg-[#F8F6F1] rounded-3xl flex items-center justify-center mx-auto mb-8">
           <svg className="w-8 h-8 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
        <h2 className="text-2xl font-black mb-4 text-gray-900 tracking-tighter">Signal lost or expired</h2>
        <Link to="/explore" className="text-teal-600 font-bold uppercase tracking-widest text-[11px] hover:underline">
          Return to community feed
        </Link>
      </div>
    );
  }

  const isOwner = user?.uid === request.userId;
  const isHelping = request.helperIds?.includes(user?.uid);
  const isSolved = request.status === 'Solved';

  const handleOfferHelp = async () => {
    if (!user) return alert('Please login to offer help');
    setLoading(true);
    try {
      const reqRef = doc(db, 'requests', request.id);
      await updateDoc(reqRef, {
        helperIds: arrayUnion(user.uid)
      });
      setSuccess(true);
    } catch (err) {
      console.error('Help offer failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkSolved = async () => {
    setLoading(true);
    try {
      await markSolved(request.id);
      
      // Award Trust Score to all helpers (simplified logic for now)
      if (request.helperIds?.length > 0) {
        for (const helperId of request.helperIds) {
          const helperRef = doc(db, 'users', helperId);
          await updateDoc(helperRef, {
            trustScore: increment(10),
            contributions: increment(1)
          });
        }
      }
      
      // Award to owner as well for successful coordination
      const ownerRef = doc(db, 'users', request.userId);
      await updateDoc(ownerRef, {
        trustScore: increment(5)
      });

    } catch (err) {
      console.error('Solve action failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const aiSummary = generateSummary(request.title, request.description, request.tags || []);

  return (
    <div className="space-y-12 animate-fade-in pb-24 font-sans selection:bg-teal-100">
      
      {/* ── Detail Hero ── */}
      <div className="bg-[#062424] rounded-[3.5rem] p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-10 right-10 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px]" />
        
        <Link to="/explore" className="inline-flex items-center gap-2 text-[10px] font-bold text-teal-500 uppercase tracking-[0.3em] mb-12 hover:translate-x-[-4px] transition-transform">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
          Back to feed
        </Link>

        <div className="flex flex-wrap gap-3 mb-10">
          <span className="px-5 py-2 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-gray-300">
            {request.category}
          </span>
          <span className={`px-5 py-2 rounded-xl border font-black text-[10px] uppercase tracking-widest ${
            request.urgency === 'High' ? "bg-red-500/10 border-red-500/20 text-red-400" : "bg-teal-500/10 border-teal-500/20 text-teal-400"
          }`}>
            {request.urgency} URGENCY
          </span>
          {isSolved && (
            <span className="px-5 py-2 rounded-xl bg-green-500 text-white font-black text-[10px] uppercase tracking-widest">
              SOLVED
            </span>
          )}
        </div>

        <h1 className="text-[54px] lg:text-[68px] leading-[1.05] font-black tracking-tighter mb-10 max-w-[900px]">
          {request.title}
        </h1>

        <div className="flex items-center gap-5">
           <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 overflow-hidden shadow-lg">
             {request.userAvatar ? (
               <img src={request.userAvatar} alt={request.userName} className="w-full h-full object-cover" />
             ) : (
               <div className="w-full h-full flex items-center justify-center text-teal-500 font-black text-lg">
                 {request.userName?.charAt(0)}
               </div>
             )}
           </div>
           <div>
             <div className="text-[17px] font-black text-white tracking-tight">{request.userName}</div>
             <div className="text-[11px] text-gray-500 font-bold uppercase tracking-[0.2em]">{request.userLocation} • Community Signal</div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr,1fr] gap-12 items-start">
        
        {/* ── Content Section ── */}
        <div className="space-y-10">
          <div className="bg-white rounded-[3rem] p-16 space-y-12 shadow-2xl border border-gray-100/50">
            <div className="space-y-6">
              <span className="text-[10px] font-bold text-teal-600 tracking-[0.3em] uppercase block">CONTEXT SIGNAL</span>
              <p className="text-[19px] text-gray-700 leading-relaxed font-medium">
                {request.description}
              </p>
            </div>

            <div className="space-y-6">
               <span className="text-[10px] font-bold text-teal-600 tracking-[0.3em] uppercase block">TECH STACK / TAGS</span>
               <div className="flex flex-wrap gap-3">
                 {request.tags?.map(tag => (
                   <span key={tag} className="px-6 py-3 bg-[#F8F6F1] text-gray-500 border border-gray-100/50 rounded-2xl text-[11px] font-black uppercase tracking-widest hover:border-teal-200 hover:text-teal-600 transition-all cursor-default">
                     #{tag}
                   </span>
                 ))}
               </div>
            </div>
          </div>

          {/* AI Automated Summary */}
          <div className="bg-[#F8F6F1] rounded-[3rem] p-12 border border-gray-100 shadow-sm relative overflow-hidden group">
             <div className="absolute top-0 left-0 w-1.5 h-full bg-teal-500" />
             <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 bg-teal-600 rounded-xl flex items-center justify-center text-white text-xs font-black">AI</div>
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Automated System Summary</span>
             </div>
             <p className="text-[13px] text-gray-500 leading-relaxed italic font-medium">
               "{aiSummary}"
             </p>
          </div>
        </div>

        {/* ── Interaction Sidebar ── */}
        <div className="space-y-8 sticky top-10">
           <div className="bg-white rounded-[3.5rem] p-12 border-2 border-teal-500/5 shadow-2xl space-y-10">
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-teal-600 tracking-[0.3em] uppercase block">RESPONSE HUB</span>
                <h2 className="text-[36px] font-black tracking-tighter text-gray-900 leading-tight">Protocol actions</h2>
              </div>

              {isSolved ? (
                <div className="p-10 bg-green-50 rounded-[2.5rem] border border-green-100 text-center space-y-4">
                   <div className="w-16 h-16 bg-green-500 rounded-3xl flex items-center justify-center text-white mx-auto shadow-lg shadow-green-200">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                   </div>
                   <h4 className="text-xl font-black text-green-900 tracking-tight">Signal Resolved</h4>
                   <p className="text-[12px] text-green-600 font-medium px-4">This request has been successfully closed by the community.</p>
                </div>
              ) : isOwner ? (
                <div className="space-y-6">
                   <p className="text-[13px] text-gray-500 leading-relaxed font-medium">As the owner, you can mark this signal as resolved once you receive the support needed. This will award trust points to your helpers.</p>
                   <button 
                     onClick={handleMarkSolved}
                     disabled={loading}
                     className="w-full h-16 rounded-[2rem] bg-teal-600 text-white font-black text-[15px] tracking-tight hover:brightness-110 active:scale-95 transition-all shadow-xl shadow-teal-600/20"
                   >
                     {loading ? 'Processing...' : 'Mark as Resolved'}
                   </button>
                </div>
              ) : (
                <div className="space-y-8">
                  <p className="text-[13px] text-gray-500 leading-relaxed font-medium">
                    By offering help, you'll be able to open a direct matching channel with <span className="font-black text-gray-900">{request.userName}</span> and track the resolution.
                  </p>
                  
                  {isHelping || success ? (
                    <div className="space-y-4">
                       <div className="p-8 bg-teal-50 rounded-[2.5rem] border border-teal-100 flex items-center gap-5">
                          <div className="w-10 h-10 bg-teal-500 rounded-2xl flex items-center justify-center text-white shadow-md">
                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                          </div>
                          <div>
                            <h4 className="font-black text-teal-800 text-sm">Interest recorded</h4>
                            <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest">Protocol matching active</p>
                          </div>
                       </div>
                       <Link to="/messages" className="block">
                         <button className="w-full h-16 rounded-[2rem] bg-gray-900 text-white font-black text-[14px] tracking-widest uppercase hover:bg-gray-800 transition-all flex items-center justify-center gap-3">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                            Open Messenger
                         </button>
                       </Link>
                    </div>
                  ) : (
                    <button 
                      onClick={handleOfferHelp}
                      disabled={loading}
                      className="w-full h-16 rounded-[2rem] bg-[#14B8A6] text-white font-black text-[15px] tracking-tight hover:brightness-95 active:scale-95 transition-all shadow-xl shadow-teal-600/20"
                    >
                      {loading ? 'Sending Protocol...' : 'Offer help to solve'}
                    </button>
                  )}
                </div>
              )}
           </div>

           <div className="bg-[#062424] rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 rounded-full blur-3xl" />
             <div className="relative z-10 flex items-center gap-5">
                <div className="text-4xl font-black text-teal-500 tracking-tighter">+10</div>
                <div className="space-y-1">
                   <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">COMMUNITY IMPACT</div>
                   <p className="text-[11px] text-gray-400 font-medium leading-tight">Trust points awarded to solver upon resolution.</p>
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
