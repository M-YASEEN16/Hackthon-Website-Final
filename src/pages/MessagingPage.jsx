import { 
  collection, 
  addDoc, 
  query, 
  onSnapshot, 
  where, 
  orderBy, 
  serverTimestamp,
  getDocs
} from 'firebase/firestore';
import { db } from '../services/firebase';

export default function MessagingPage() {
  const { user } = useAuth();

  const [messages, setMessages] = useState([]);
  const [activeUsers, setActiveUsers] = useState([]);
  const [toId, setToId] = useState('');
  const [toName, setToName] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [sent, setSent] = useState(false);

  // 1. Fetch real users for the recipient list
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const snap = await getDocs(collection(db, 'users'));
        const list = snap.docs
          .map(d => ({ id: d.id, ...d.data() }))
          .filter(u => u.id !== user?.uid);
        setActiveUsers(list);
        if (list.length > 0) {
          setToId(list[0].id);
          setToName(list[0].name);
        }
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };
    fetchUsers();
  }, [user]);

  // 2. Real-time message listener
  useEffect(() => {
    if (!user) return;

    // Queries: messages where I am sender OR receiver
    const q = query(
      collection(db, 'messages'),
      where('participants', 'array-contains', user.uid),
      orderBy('timestamp', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const list = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        time: doc.data().timestamp?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) || 'Just now'
      }));
      setMessages(list.reverse()); // Show latest first
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !toId) return;

    try {
      await addDoc(collection(db, 'messages'), {
        senderId: user.uid,
        senderName: user.name || user.email,
        receiverId: toId,
        receiverName: toName,
        participants: [user.uid, toId],
        text: text.trim(),
        timestamp: serverTimestamp(),
        unread: true
      });
      setText('');
      setSent(true);
      setTimeout(() => setSent(false), 3000);
    } catch (err) {
      console.error('Message send error:', err);
    }
  };

  return (
    <div className="space-y-12 animate-fade-in pb-24 font-sans selection:bg-teal-100">

      {/* ── Hero Banner ── */}
      <div className="bg-[#062424] rounded-[3.5rem] p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-10 right-10 w-32 h-32 bg-teal-500/10 rounded-full blur-[60px]" />
        <span className="text-[10px] font-bold text-teal-500 tracking-[0.4em] uppercase mb-6 block">INTERACTION / MESSENGER</span>
        <h1 className="text-[64px] lg:text-[78px] leading-[1] font-black tracking-tighter mb-8 max-w-[800px]">
          Direct community<br />communication.
        </h1>
        <p className="text-gray-400 text-[15px] font-medium tracking-tight max-w-[560px] leading-relaxed">
          Keep support moving through real-time communication. Coordinate solutions and track progress directly with your community matches.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr,1fr] gap-12 items-start">

        {/* ── Left: Conversation Feed ── */}
        <div className="bg-[#F8F6F1] rounded-[3rem] p-16 space-y-12 shadow-2xl border border-gray-100/50">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-bold text-teal-600 tracking-[0.3em] uppercase mb-4 block">STREAM</span>
              <h2 className="text-[44px] leading-tight font-black tracking-tighter text-gray-900">Recent messages</h2>
            </div>
            <div className="flex items-center gap-2 px-6 py-3 bg-white rounded-2xl shadow-sm border border-gray-100">
               <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Live Sync</span>
            </div>
          </div>

          <div className="space-y-6 max-h-[600px] overflow-y-auto pr-4 custom-scrollbar">
            {loading ? (
              <div className="py-20 text-center text-gray-400 font-bold uppercase tracking-widest text-[11px]">Syncing protocol...</div>
            ) : messages.length > 0 ? (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-8 bg-white rounded-[2rem] border border-gray-100/50 flex items-start justify-between gap-8 hover:shadow-xl hover:translate-y-[-2px] transition-all duration-300 group"
                >
                  <div className="space-y-3 min-w-0 flex-1">
                    <div className="flex items-center gap-3">
                       <span className={`text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest ${
                         msg.senderId === user.uid ? 'bg-gray-100 text-gray-400' : 'bg-teal-50 text-teal-600'
                       }`}>
                         {msg.senderId === user.uid ? 'Outgoing' : 'Incoming'}
                       </span>
                    </div>
                    <h4 className="font-black text-[16px] text-gray-900 truncate">
                      {msg.senderId === user.uid ? `To: ${msg.receiverName}` : From: `${msg.senderName}`}
                    </h4>
                    <p className="text-[14px] text-gray-500 leading-relaxed font-medium">
                      {msg.text}
                    </p>
                  </div>
                  <div className="shrink-0 flex flex-col items-end gap-4">
                    <span className="text-gray-300 text-[11px] font-black uppercase tracking-widest whitespace-nowrap">
                      {msg.time}
                    </span>
                    {msg.unread && msg.receiverId === user.uid && <div className="w-3 h-3 bg-teal-500 rounded-full animate-pulse shadow-lg shadow-teal-500/50" />}
                  </div>
                </div>
              ))
            ) : (
              <div className="py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
                 <p className="text-gray-300 font-black uppercase tracking-widest text-[11px]">No active signals in your stream.</p>
              </div>
            )}
          </div>
        </div>

        {/* ── Right: Message Interface ── */}
        <div className="bg-white rounded-[3.5rem] p-16 space-y-12 shadow-2xl border border-gray-100 sticky top-10">
          <div>
            <span className="text-[10px] font-bold text-teal-600 tracking-[0.3em] uppercase mb-4 block">SEND SIGNAL</span>
            <h2 className="text-[44px] leading-[1.1] font-black tracking-tighter text-gray-900">Start new<br />conversation</h2>
          </div>

          <form onSubmit={handleSend} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">To Member</label>
              <div className="relative group">
                <select
                  value={toId}
                  onChange={(e) => {
                    const selected = activeUsers.find(u => u.id === e.target.value);
                    setToId(e.target.value);
                    if (selected) setToName(selected.name);
                  }}
                  className="w-full h-16 appearance-none px-8 rounded-2xl bg-[#F8F6F1] border border-transparent focus:bg-white focus:ring-4 focus:ring-teal-500/5 text-[15px] font-bold text-gray-900 transition-all cursor-pointer"
                >
                  {activeUsers.map((u) => (
                    <option key={u.id} value={u.id}>{u.name}</option>
                  ))}
                </select>
                <div className="absolute right-8 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-teal-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Message Signal</label>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Share support details, ask for files, or suggest next steps."
                className="w-full p-8 rounded-[2.5rem] bg-[#F8F6F1] border border-transparent focus:bg-white focus:ring-4 focus:ring-teal-500/5 text-[15px] font-medium text-gray-700 transition-all resize-none min-h-[220px] leading-relaxed"
              />
            </div>

            <button
              type="submit"
              disabled={!text.trim()}
              className="w-full h-16 rounded-[2.5rem] bg-[#14B8A6] text-white font-black text-[15px] tracking-tight hover:brightness-95 transition-all active:scale-[0.98] mt-4 shadow-2xl shadow-teal-600/20 disabled:opacity-50"
            >
              {sent ? '✓ SIGNAL DISPATCHED' : 'DISPATCH SIGNAL'}
            </button>
          </form>

          <div className="pt-10 border-t border-gray-50">
             <div className="flex items-center gap-4 text-gray-400 p-5 bg-[#F8F6F1] rounded-2xl">
                <div className="w-1.5 h-1.5 bg-teal-500 rounded-full" />
                <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">Messages are monitored for community safety and trust protocol.</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
  );
}
