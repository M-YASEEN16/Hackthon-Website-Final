export default function ExplorePage() {
  const { requests } = useRequests();
  const [filters, setFilters] = useState({
    category: 'All',
    urgency: 'All',
    skills: '',
    location: ''
  });

  const filteredRequests = useMemo(() => {
    return requests.filter(req => {
      const categoryMatch = filters.category === 'All' || req.category === filters.category;
      const urgencyMatch = filters.urgency === 'All' || req.urgency === filters.urgency;
      const skillsMatch = !filters.skills || (req.tags && req.tags.some(tag => tag.toLowerCase().includes(filters.skills.toLowerCase())));
      const locationMatch = !filters.location || (req.userLocation && req.userLocation.toLowerCase().includes(filters.location.toLowerCase()));
      
      return categoryMatch && urgencyMatch && skillsMatch && locationMatch;
    });
  }, [requests, filters]);

  return (
    <div className="space-y-12 animate-fade-in pb-24 font-sans selection:bg-teal-100">
      
      {/* ── Hero Banner ── */}
      <div className="bg-[#062424] rounded-[3.5rem] p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-teal-500/10 rounded-full blur-[60px]" />
        <span className="text-[10px] font-bold text-teal-500 tracking-[0.4em] uppercase mb-6 block">EXPLORE / SIGNALS</span>
        <h1 className="text-[64px] lg:text-[78px] leading-[1] font-black tracking-tighter mb-8 max-w-[800px]">
          Community knowledge<br />signals.
        </h1>
        <p className="text-gray-400 text-[15px] font-medium tracking-tight max-w-[560px] leading-relaxed">
          Browse active help requests with filterable community context. Discover opportunities to contribute and build your trust score.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr,2.8fr] gap-12 items-start">
        
        {/* ── Filters Sidebar ── */}
        <aside className="space-y-8 sticky top-10">
          <div className="bg-[#F8F6F1] rounded-[3rem] p-12 shadow-xl border border-gray-100/50">
            <span className="text-[10px] font-bold text-teal-600 tracking-[0.3em] uppercase mb-6 block">FILTERS</span>
            <h2 className="text-[36px] font-black tracking-tighter text-gray-900 mb-10 leading-tight">Refine the feed</h2>
            
            <div className="space-y-10">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Core Category</label>
                <div className="relative group">
                  <select 
                    className="w-full h-14 appearance-none px-6 rounded-2xl bg-white border border-transparent shadow-sm text-[13px] font-bold text-gray-700 focus:ring-4 focus:ring-teal-500/5 transition-all cursor-pointer"
                    value={filters.category}
                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                  >
                    {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-teal-600 transition-colors">
                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Urgency Level</label>
                <div className="relative group">
                  <select 
                    className="w-full h-14 appearance-none px-6 rounded-2xl bg-white border border-transparent shadow-sm text-[13px] font-bold text-gray-700 focus:ring-4 focus:ring-teal-500/5 transition-all cursor-pointer"
                    value={filters.urgency}
                    onChange={(e) => setFilters({...filters, urgency: e.target.value})}
                  >
                    {URGENCY_LEVELS.map(lvl => <option key={lvl} value={lvl}>{lvl === 'All' ? 'Any' : lvl} Urgency</option>)}
                  </select>
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-teal-600 transition-colors">
                     <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Skills & Tags</label>
                <input 
                  className="w-full h-14 px-6 rounded-2xl bg-white border border-transparent shadow-sm text-[13px] font-bold text-gray-700 focus:ring-4 focus:ring-teal-500/5 transition-all placeholder:text-gray-200"
                  placeholder="React, Figma..."
                  value={filters.skills}
                  onChange={(e) => setFilters({...filters, skills: e.target.value})}
                />
              </div>

              <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
                <button 
                  onClick={() => setFilters({category: 'All', urgency: 'All', skills: '', location: ''})}
                  className="text-[10px] font-black text-teal-600 hover:text-teal-700 uppercase tracking-widest transition-all"
                >
                  Reset filters
                </button>
                <div className="w-2 h-10 border-r border-gray-100" />
              </div>
            </div>
          </div>
          
          <div className="p-8 bg-[#062424] rounded-[2.5rem] shadow-xl text-white">
             <div className="flex items-center gap-4 mb-4">
                <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-black text-teal-500 uppercase tracking-widest">AI SCANNER</span>
             </div>
             <p className="text-[12px] text-gray-400 leading-relaxed font-medium">Looking for something specific? Our AI can also match requests based on your profile skills in the dashboard.</p>
          </div>
        </aside>

        {/* ── Results Grid ── */}
        <div className="space-y-10">
          <div className="flex items-center justify-between px-8 bg-white h-20 rounded-[2rem] border border-gray-100 shadow-sm">
            <div className="flex items-center gap-4">
               <div className="w-2 h-2 bg-teal-600 rounded-full" />
               <p className="text-[12px] text-gray-400 font-bold uppercase tracking-[0.2em]">
                Monitoring <span className="text-teal-600">{filteredRequests.length}</span> active signals
               </p>
            </div>
            <div className="flex -space-x-3 overflow-hidden">
               {[1,2,3,4].map(i => (
                 <div key={i} className="inline-block h-8 w-8 rounded-full ring-4 ring-white bg-[#F8F6F1] border border-gray-100" />
               ))}
               <div className="flex items-center justify-center h-8 w-8 rounded-full ring-4 ring-white bg-teal-600 text-white text-[8px] font-black">+12</div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
            {filteredRequests.length > 0 ? (
              filteredRequests.map((req) => (
                <RequestCard key={req.id} request={req} />
              ))
            ) : (
              <div className="col-span-full py-48 text-center bg-[#F8F6F1]/50 rounded-[3.5rem] border-2 border-dashed border-gray-200">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                   <svg className="w-8 h-8 text-gray-200" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-2">No signals detected</h3>
                <p className="text-gray-400 font-bold italic uppercase tracking-widest text-[10px]">Adjust your scan parameters to see more signals.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
  );
}
