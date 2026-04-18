export function RequestCard({ request }) {
  const { id, title, description, category, urgency, status, tags, userName, userAvatar, userLocation, helperIds } = request;

  return (
    <Card className="p-10 bg-white rounded-[3rem] shadow-sm hover:shadow-2xl hover:translate-y-[-4px] transition-all duration-500 group border border-gray-100/50 flex flex-col justify-between min-h-[420px] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-teal-500/10 transition-colors" />
      
      <div>
        <div className="flex flex-wrap gap-2.5 mb-8">
          <Badge className="bg-teal-50 text-teal-600 border-none font-bold text-[10px] tracking-widest uppercase py-1.5 px-4 rounded-xl">
            {category}
          </Badge>
          <Badge className={`border-none font-bold text-[10px] tracking-widest uppercase py-1.5 px-4 rounded-xl ${
            urgency === 'High' ? "bg-red-50 text-red-500" : 
            urgency === 'Medium' ? "bg-amber-50 text-amber-500" : 
            "bg-blue-50 text-blue-500"
          }`}>
            {urgency} URGENCY
          </Badge>
        </div>

        <h3 className="text-2xl font-black text-gray-900 mb-5 tracking-tight leading-[1.2] group-hover:text-teal-600 transition-colors">
          {title}
        </h3>
        
        <p className="text-[14px] text-gray-400 leading-relaxed mb-8 line-clamp-3 font-medium">
          {description}
        </p>

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-10">
            {tags.map((tag) => (
              <span key={tag} className="text-[9px] font-black bg-[#F8F6F1] text-gray-400 px-3.5 py-1.5 rounded-xl uppercase tracking-[0.15em] border border-gray-100 hover:border-teal-200 hover:text-teal-600 transition-all cursor-default">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="pt-8 border-t border-gray-50 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-2xl bg-teal-50 border border-teal-100 overflow-hidden shadow-sm">
            {userAvatar ? (
              <img src={userAvatar} alt={userName} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-teal-600 font-black text-xs">
                {userName?.charAt(0)}
              </div>
            )}
          </div>
          <div className="space-y-0.5">
            <div className="text-[13px] font-black text-gray-900 tracking-tight">{userName}</div>
            <div className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
              {userLocation}
            </div>
          </div>
        </div>

        <Link 
          to={`/request/${id}`}
          className="w-12 h-12 rounded-2xl bg-[#F8F6F1] flex items-center justify-center text-gray-900 hover:bg-teal-600 hover:text-white transition-all shadow-sm active:scale-95"
          title="View Signals"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
        </Link>
      </div>
    </Card>
  );
}
