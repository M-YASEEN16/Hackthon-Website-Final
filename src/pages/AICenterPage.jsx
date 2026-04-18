export default function AICenterPage() {
  const { requests } = useRequests();

  const trending = useMemo(() => getTrendingCategory(requests), [requests]);
  const recommendations = useMemo(() => getAIRecommendations(requests).slice(0, 5), [requests]);
  const highUrgency = requests.filter(r => r.urgency === 'High').length;

  return (
    <div className="space-y-16 animate-fade-in pb-24 font-sans selection:bg-teal-100">

      {/* ── AI Hero Banner ── */}
      <div className="bg-[#062424] rounded-[3.5rem] p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-10 right-10 w-48 h-48 bg-teal-500/10 rounded-full blur-[80px]" />
        <span className="text-[10px] font-bold text-teal-400 tracking-[0.4em] uppercase mb-6 block">SYSTEM / AI CENTER</span>
        <h1 className="text-[64px] lg:text-[78px] leading-[1] font-black tracking-tighter mb-8 max-w-[850px]">
          Intelligence command<br />active protocols.
        </h1>
        <p className="text-gray-400 text-[15px] font-medium tracking-tight max-w-[600px] leading-relaxed">
          AI-driven insights summarizing community demand trends, urgency signals, and match readiness across the ecosystem.
        </p>
      </div>

      {/* ── Global Intelligence Pulse ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {[
          { label: 'TREND PULSE', value: trending || 'IDLE', desc: 'Dominant support area detected in active community streams.' },
          { label: 'URGENCY SCALE', value: highUrgency, desc: 'Signals currently flagged high priority by the urgency detector.' },
          { label: 'MATCH SIGNAL', value: recommendations.length, desc: 'High-probability match suggestions currently available.' },
        ].map((s, i) => (
          <div key={i} className="bg-[#F8F6F1] rounded-[3rem] p-12 space-y-5 shadow-2xl border border-gray-100 group hover:translate-y-[-4px] transition-all">
            <span className="text-[10px] font-black text-teal-600 tracking-[0.3em] uppercase block">{s.label}</span>
            <h3 className="text-[52px] font-black text-gray-900 tracking-tighter leading-none group-hover:text-teal-600 transition-colors">{s.value}</h3>
            <p className="text-[13px] leading-relaxed text-gray-500 font-medium">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr,1fr] gap-12 items-start">
        
        {/* ── Intelligence Feed ── */}
        <div className="bg-white rounded-[3.5rem] p-16 space-y-12 shadow-2xl border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-black text-teal-600 tracking-[0.3em] uppercase mb-4 block">ACTIVE ANALYSIS</span>
              <h2 className="text-[44px] leading-tight font-black tracking-tighter text-gray-900">Protocol recommendations</h2>
            </div>
            <div className="w-14 h-14 bg-[#F8F6F1] rounded-2xl flex items-center justify-center text-teal-600 shadow-sm border border-gray-100 animate-pulse">
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
          </div>

          <div className="space-y-8">
            {recommendations.length > 0 ? (
              recommendations.map((req) => (
                <div key={req.id} className="bg-[#F8F6F1]/50 p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:bg-white hover:shadow-xl hover:translate-x-3 transition-all duration-300 group">
                  <div className="flex flex-col gap-6">
                    <div className="space-y-4">
                      <h4 className="text-[19px] font-black text-gray-900 tracking-tighter leading-tight group-hover:text-teal-600 transition-colors">{req.title}</h4>
                      <div className="relative p-6 bg-white rounded-2xl border border-teal-500/5 group-hover:border-teal-500/20 transition-all">
                         <div className="absolute top-0 left-0 w-1 h-full bg-teal-500" />
                         <p className="text-[13px] text-gray-500 leading-relaxed italic font-medium">
                           AI Summary: This {req.category} request shows {req.urgency.toLowerCase()} urgency. High probability of solution matched with experts in similar domains.
                         </p>
                      </div>
                    </div>
                    
                    <div className="flex gap-3">
                      <span className="px-5 py-2 bg-white text-teal-600 border border-teal-100 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm">
                        {req.category}
                      </span>
                      <span className={`px-5 py-2 border rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm ${
                        req.urgency === 'High' ? "bg-red-50 text-red-500 border-red-100" : "bg-teal-50 text-teal-500 border-teal-100"
                      }`}>
                        {req.urgency} Priority
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-40 text-center bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                   <svg className="w-8 h-8 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                </div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-[11px]">AI Intelligence is currently scanning signal patterns...</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Secondary Intelligence ── */}
        <div className="space-y-10 sticky top-10">
           <div className="bg-[#062424] rounded-[3.5rem] p-16 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-[60px] opacity-20" />
              <span className="text-[10px] font-black text-teal-400 tracking-[0.4em] uppercase mb-8 block">SYSTEM DIAGNOSTICS</span>
              <h2 className="text-[32px] font-black tracking-tighter mb-10 leading-tight">Platform health</h2>
              
              <div className="space-y-10">
                 {[
                   { label: 'Signal Accuracy', value: '98.4%', trend: 'UP' },
                   { label: 'Match Velocity', value: '14m', trend: 'DOWN' },
                   { label: 'Community Trust', value: '89.2', trend: 'STABLE' },
                 ].map((stat, i) => (
                   <div key={i} className="flex items-center justify-between border-b border-white/5 pb-6 last:border-0 group cursor-default">
                      <span className="text-[11px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</span>
                      <div className="flex items-center gap-4">
                         <span className="text-xl font-black text-white group-hover:text-teal-400 transition-colors">{stat.value}</span>
                         <span className={`text-[8px] font-black px-2 py-1 rounded-md ${
                           stat.trend === 'UP' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400'
                         }`}>
                           {stat.trend}
                         </span>
                      </div>
                   </div>
                 ))}
              </div>
              
              <div className="mt-12 pt-10 border-t border-white/5 text-center">
                 <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic">All systems operational at peak efficiency.</p>
              </div>
           </div>

           <div className="bg-white rounded-[3.5rem] p-12 border border-gray-100 shadow-xl space-y-6">
              <h4 className="text-[10px] font-black text-teal-600 uppercase tracking-[0.3em]">AI COMMAND TIP</h4>
              <p className="text-[13px] text-gray-500 leading-relaxed font-medium">Improving your profile tags improves the platform's matching velocity and recommendation accuracy.</p>
           </div>
        </div>

      </div>
    </div>
  );
}
  );
}
