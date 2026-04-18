export default function LeaderboardPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Real-time listener for the community pulse
    const q = query(collection(db, 'users'), orderBy('trustScore', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setUsers(docs);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return (
    <div className="space-y-16 animate-fade-in pb-24 font-sans selection:bg-teal-100">
      
      {/* ── Hero Header ── */}
      <div className="bg-[#062424] rounded-[3.5rem] p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-10 right-10 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px]" />
        <span className="text-[10px] font-bold text-teal-400 tracking-[0.4em] uppercase mb-6 block">COMMUNITY / LEADERBOARD</span>
        <h1 className="text-[64px] lg:text-[78px] leading-[1] font-black tracking-tighter mb-8 max-w-[800px]">
          Recognize the people who<br />keep community moving.
        </h1>
        <p className="text-gray-400 text-[15px] font-medium tracking-tight max-w-[580px] leading-relaxed">
          Reputation is earned through meaningful contributions, fast protocol responses, and verified solution coordination.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr,1.1fr] gap-12 items-start">
        
        {/* ── Rankings Table ── */}
        <div className="bg-[#F8F6F1] rounded-[3.5rem] p-16 space-y-12 shadow-2xl border border-gray-100/50">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black text-teal-600 tracking-[0.3em] uppercase mb-4 block">RANKINGS</span>
              <h2 className="text-[44px] leading-tight font-black tracking-tighter text-gray-900">Top contributors</h2>
            </div>
            <div className="px-6 py-3 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
               <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Global Pulse</span>
            </div>
          </div>

          <div className="space-y-6">
            {loading ? (
              <div className="py-24 text-center text-gray-300 font-black uppercase tracking-widest text-[11px] animate-pulse">Syncing with community pulse...</div>
            ) : users.length > 0 ? (
              users.map((u, i) => (
                <div key={u.id} className="p-8 bg-white rounded-[2.5rem] border border-gray-100 flex items-center justify-between hover:shadow-xl hover:translate-y-[-2px] transition-all group relative overflow-hidden">
                   {i === 0 && <div className="absolute top-0 left-0 w-2 h-full bg-teal-500" />}
                   
                   <div className="flex items-center gap-10">
                      <div className="w-12 text-center">
                         <span className={`text-4xl font-black ${i < 3 ? 'text-teal-600' : 'text-gray-100'} transition-colors group-hover:text-teal-400`}>
                           {i + 1}
                         </span>
                      </div>
                      
                      <div className="flex items-center gap-5">
                         <div className="w-14 h-14 rounded-2xl bg-[#F8F6F1] border border-gray-100 overflow-hidden shadow-sm flex items-center justify-center">
                            {u.userAvatar ? (
                               <img src={u.userAvatar} alt={u.name} className="w-full h-full object-cover" />
                            ) : (
                               <span className="font-black text-teal-600 text-lg">{u.name?.charAt(0)}</span>
                            )}
                         </div>
                         <div>
                            <h4 className="font-black text-[18px] text-gray-900 leading-tight flex items-center gap-2">
                              {u.name}
                              {i < 3 && (
                                <svg className="w-4 h-4 text-teal-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                              )}
                            </h4>
                            <p className="text-[10px] text-teal-600/60 font-black uppercase tracking-widest mt-1">
                              {u.skills?.slice(0, 2).join(' • ') || 'Core Contributor'}
                            </p>
                         </div>
                      </div>
                   </div>

                   <div className="flex items-center gap-12">
                      <div className="text-right">
                         <div className="text-2xl font-black text-teal-600 tracking-tighter">{u.trustScore || 0}</div>
                         <div className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Reputation</div>
                      </div>
                      <div className="text-right w-24">
                         <div className="text-2xl font-black text-gray-900 tracking-tighter">{u.contributions || 0}</div>
                         <div className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">Solves</div>
                      </div>
                   </div>
                </div>
              ))
            ) : (
              <div className="py-40 text-center bg-white rounded-[3.5rem] border-2 border-dashed border-gray-100">
                 <p className="text-gray-300 font-black uppercase tracking-widest text-[11px]">No contributing signals detected.</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Achievements & Rules ── */}
        <aside className="space-y-10 sticky top-10">
           <div className="bg-white rounded-[3.5rem] p-16 space-y-12 shadow-2xl border border-gray-100">
              <div>
                <span className="text-[10px] font-black text-teal-600 tracking-[0.4em] uppercase mb-4 block">HIGHLIGHTS</span>
                <h2 className="text-[36px] font-black tracking-tighter text-gray-900 leading-[1.1]">Achievement peaks</h2>
              </div>

              <div className="space-y-10">
                {users.slice(0, 3).map((u, i) => (
                  <div key={u.id} className="space-y-4">
                    <div className="flex justify-between items-end">
                       <span className="text-[13px] font-black text-gray-900 uppercase tracking-tighter">{u.name}</span>
                       <div className="flex gap-2">
                         <span className="px-3 py-1 bg-gray-900 text-white text-[8px] font-black rounded-lg uppercase tracking-widest">
                            #{i === 0 ? 'ELITE' : i === 1 ? 'PRO' : 'VET'}
                         </span>
                       </div>
                    </div>
                    <div className="h-2 w-full bg-[#F8F6F1] rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-teal-500 rounded-full transition-all duration-[2000ms] shadow-[0_0_10px_rgba(20,184,166,0.3)]" 
                         style={{ width: `${Math.min((u.trustScore || 0), 100)}%` }}
                       ></div>
                    </div>
                  </div>
                ))}
              </div>
           </div>

           <div className="bg-[#062424] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-[60px] opacity-10" />
              <h4 className="text-[10px] font-black text-teal-400 uppercase tracking-[0.4em] mb-8">RANKING PROTOCOLS</h4>
              <ul className="space-y-8">
                {[
                  { title: 'Response Velocity', desc: 'Initial support offers generate baseline trust signals.' },
                  { title: 'Resolution Sync', desc: 'Successful coordination awards highest reputation bonuses.' },
                  { title: 'Quality Echo', desc: 'Re-matching with the same members boosts long-term trust.' }
                ].map((tip, i) => (
                  <li key={i} className="flex gap-6 items-start group">
                    <div className="w-10 h-10 rounded-2xl bg-teal-500/10 text-teal-500 font-black text-sm flex items-center justify-center shrink-0 border border-teal-500/10 group-hover:bg-teal-500 group-hover:text-white transition-all">
                      {i+1}
                    </div>
                    <div className="space-y-1.5">
                      <h5 className="text-[13px] font-black text-white uppercase tracking-tight">{tip.title}</h5>
                      <p className="text-[12px] text-gray-500 leading-relaxed font-medium">{tip.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              
              <div className="mt-12 pt-10 border-t border-white/5">
                 <div className="p-6 bg-white/5 rounded-2xl border border-white/5 text-center">
                    <p className="text-[10px] font-black text-teal-400 uppercase tracking-widest leading-tight">Next board snapshot in 4h 12m</p>
                 </div>
              </div>
           </div>
        </aside>

      </div>
    </div>
  );
}
  );
}
