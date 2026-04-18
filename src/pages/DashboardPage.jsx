export default function DashboardPage() {
  const { requests } = useRequests();
  const { user } = useAuth();
  
  // Real-time aggregations
  const myRequests = requests.filter(r => r.userId === user?.uid);
  const postedCount = myRequests.length;
  const trustScore = user?.trustScore || 0;
  const contributions = user?.contributions || 0;
  
  // AI Matching logic
  const aiInsights = suggestSkillsFromInput(user?.skills || []);

  const stats = [
    { label: 'POSTED SIGNALS', value: postedCount, color: 'text-gray-900', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { label: 'TRUST SCORE', value: trustScore, color: 'text-teal-600', icon: 'M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z' },
    { label: 'CONTRIBUTIONS', value: contributions, color: 'text-[#062424]', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z' },
  ];

  return (
    <div className="space-y-16 animate-fade-in pb-24 font-sans selection:bg-teal-100">
      
      {/* ── Dashboard Header ── */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 border-b border-gray-100 pb-16">
        <div className="space-y-4">
          <span className="text-[10px] font-black text-teal-600 uppercase tracking-[0.4em] mb-4 block">COMMAND CENTER</span>
          <h1 className="text-[64px] lg:text-[78px] leading-[1] font-black tracking-tighter text-gray-900">
            Welcome back,<br />
            <span className="text-teal-600">{user?.name?.split(' ')[0] || 'User'}</span>
          </h1>
          <p className="text-[15px] font-medium text-gray-400 max-w-[500px]">Monitoring community activity and your personalized matching protocols.</p>
        </div>
        
        <div className="flex flex-wrap gap-5">
          <Link to="/explore">
            <button className="h-16 px-12 rounded-3xl border-2 border-gray-100 text-[13px] font-black uppercase tracking-widest hover:border-teal-500 hover:text-teal-600 transition-all shadow-sm bg-white">
              Explore signals
            </button>
          </Link>
          <Link to="/create-request">
            <button className="h-16 px-12 rounded-3xl bg-teal-600 text-white text-[13px] font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-xl shadow-teal-600/20 active:scale-95">
              Create signal
            </button>
          </Link>
        </div>
      </div>

      {/* ── Protocol Stats ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-gray-100/50 flex flex-col items-center text-center transition-transform hover:translate-y-[-4px] group">
            <div className="w-16 h-16 bg-[#F8F6F1] rounded-3xl flex items-center justify-center mb-8 text-gray-400 group-hover:text-teal-600 transition-colors">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon} /></svg>
            </div>
            <div className={`text-[72px] font-black ${s.color} mb-3 leading-none tracking-tighter`}>{s.value}</div>
            <span className="text-[10px] font-black text-gray-400 tracking-[0.3em] uppercase">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.6fr,1.1fr] gap-12 items-start">
        
        {/* ── Your Active Protocols ── */}
        <div className="bg-[#F8F6F1] rounded-[3.5rem] p-16 space-y-12 shadow-2xl border border-gray-100/50">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] font-bold text-teal-600 tracking-[0.3em] uppercase mb-4 block">STREAMS</span>
              <h2 className="text-[48px] leading-tight font-black tracking-tighter text-gray-900">Active signals</h2>
            </div>
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-teal-600 shadow-sm border border-gray-100">
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3" /></svg>
            </div>
          </div>

          <div className="space-y-8">
            {myRequests.length > 0 ? (
              myRequests.map((req) => (
                <RequestCard key={req.id} request={req} />
              ))
            ) : (
              <div className="py-40 flex flex-col items-center justify-center text-center bg-white rounded-[3.5rem] border-2 border-dashed border-gray-200">
                <div className="w-24 h-24 bg-[#F8F6F1] rounded-3xl flex items-center justify-center mb-8 text-gray-200">
                   <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-2">No active signals</h3>
                <p className="text-[12px] text-gray-400 font-bold uppercase tracking-widest mb-10">You haven't posted any help requests yet.</p>
                <Link to="/create-request">
                  <button className="h-14 px-10 rounded-2xl bg-gray-900 text-white text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-gray-900/10">Launch Protocol</button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* ── AI Matching & Intelligence ── */}
        <div className="space-y-10 sticky top-10">
          
          {/* AI Matching Protocol */}
          <div className="bg-white rounded-[3.5rem] p-16 space-y-12 shadow-2xl border-2 border-teal-500/5">
            <div>
              <span className="text-[10px] font-black text-teal-600 tracking-[0.4em] uppercase mb-4 block">AI MATCHING</span>
              <h2 className="text-[36px] font-black tracking-tighter text-gray-900 leading-tight">Recommended matches</h2>
            </div>

            <div className="space-y-10">
              <div className="relative p-10 bg-[#F8F6F1] rounded-[2.5rem] border border-gray-100 overflow-hidden group">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-teal-500" />
                <p className="text-[14px] text-gray-500 leading-relaxed italic font-medium">
                  "Protocol Scan complete. Based on your <span className="text-teal-600 font-black">{user?.skills?.slice(0, 1).join(', ') || 'Community'}</span> expertise, we detected 4 high-priority signals where you can offer immediate support."
                </p>
              </div>

              <div className="space-y-6">
                {aiInsights.length > 0 ? aiInsights.map((insight, i) => (
                  <div key={i} className="flex gap-4 items-center group cursor-default">
                    <div className="w-2.5 h-2.5 bg-teal-500/20 rounded-full group-hover:bg-teal-500 transition-all border border-teal-500/10" />
                    <p className="text-[13px] text-gray-400 font-bold tracking-tight group-hover:text-gray-900 transition-colors uppercase tracking-[0.05em]">{insight}</p>
                  </div>
                )) : (
                  <div className="p-8 bg-gray-50 rounded-2xl text-center">
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">Update your expertise in profile<br />for better AI matching.</p>
                  </div>
                )}
              </div>

              <Link to="/explore" className="block pt-6">
                <button className="w-full h-16 rounded-[2rem] bg-[#062424] text-white text-[11px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-gray-900/20 active:scale-95">Open Scan Grid</button>
              </Link>
            </div>
          </div>

          {/* Social Proof / Trend */}
          <div className="bg-[#062424] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-[60px] opacity-50 group-hover:opacity-100 transition-opacity" />
            <span className="text-[10px] font-black text-teal-400 tracking-[0.3em] uppercase mb-6 block">SYSTEM INSIGHT</span>
            <p className="text-[16px] font-black leading-relaxed tracking-tight">
              Community signals in <span className="text-teal-400">Collaborative Learning</span> are trending <span className="text-green-400">+32%</span> this week.
            </p>
            <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Est. Trust Bonus</div>
               <div className="text-2xl font-black text-teal-400">+25 Pts</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
} </div>
  );
}
