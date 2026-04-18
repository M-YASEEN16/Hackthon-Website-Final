import React, { useState, useEffect, useMemo } from 'react';
import { useRequests } from '../context/RequestContext';
import { doc, deleteDoc, collection, getDocs, query } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function AdminDashboardPage() {
  const { requests, loading: requestsLoading } = useRequests();
  const [deletingId, setDeletingId] = useState(null);
  const [totalUsers, setTotalUsers] = useState(0);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch real analytics
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const usersSnap = await getDocs(collection(db, 'users'));
        setTotalUsers(usersSnap.size);
      } catch (err) {
        console.error('Error fetching admin stats:', err);
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchStats();
  }, []);

  const handleDeleteRequest = async (id) => {
    if (!window.confirm('Are you sure you want to delete this help request? This action cannot be undone.')) return;
    setDeletingId(id);
    try {
      await deleteDoc(doc(db, 'requests', id));
    } catch (err) {
      console.error('Error deleting request:', err);
      alert('Failed to delete request.');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredRequests = useMemo(() => {
    return requests.filter(r => 
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.userName?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [requests, searchQuery]);

  const stats = [
    { label: 'PLATFORM USERS', value: loadingUsers ? '...' : totalUsers, trend: 'Registered members' },
    { label: 'ACTIVE SIGNALS', value: requests.filter(r => r.status === 'Open').length, trend: 'Currently unpicked' },
    { label: 'TOTAL SOLUTIONS', value: requests.filter(r => r.status === 'Solved').length, trend: 'Completed help items' },
    { label: 'URGENT ITEMS', value: requests.filter(r => r.urgency === 'High' && r.status === 'Open').length, trend: 'Needs attention' },
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-20 font-sans">
      
      {/* Admin Hero Box (Premium Figma Style) */}
      <div className="bg-brand-dark rounded-4xl p-16 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-teal/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl opacity-50" />
        <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase mb-6 block">INTERNAL / ADMIN PANEL</span>
        <h1 className="text-[72px] leading-[1] font-black tracking-tighter mb-6">
          Platform control center.
        </h1>
        <p className="text-gray-400 text-sm font-bold tracking-tight max-w-[600px] leading-relaxed">
          Monitor community activity, moderate requests, and track platform-wide contribution signals from a single high-performance dashboard.
        </p>
      </div>

      {/* Admin Real-Time Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-10 rounded-4xl shadow-premium border border-gray-50/50">
            <span className="text-[10px] font-bold text-brand-teal tracking-[0.2em] uppercase mb-4 block">{s.label}</span>
            <div className="text-4xl font-black text-gray-900 mb-2">{s.value}</div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{s.trend}</p>
          </div>
        ))}
      </div>

      {/* Moderation Queue */}
      <div className="bg-brand-cream/30 rounded-4xl p-16 space-y-12 shadow-premium border border-brand-teal/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-[10px] font-bold text-brand-teal tracking-[0.3em] uppercase mb-4 block">MODERATION QUEUE</span>
            <h2 className="text-[44px] leading-tight font-black tracking-tighter text-gray-900">Manage community signals</h2>
          </div>
          <div className="w-full md:w-80">
            <input 
              type="text"
              placeholder="Search by title or member..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 px-6 rounded-2xl bg-white border border-transparent shadow-sm text-sm font-medium focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100/50 pb-4">
                <th className="text-[11px] font-black text-gray-400 uppercase tracking-widest pb-8">Help Request details</th>
                <th className="text-[11px] font-black text-gray-400 uppercase tracking-widest pb-8">Posted by</th>
                <th className="text-[11px] font-black text-gray-400 uppercase tracking-widest pb-8">Signal status</th>
                <th className="text-[11px] font-black text-gray-400 uppercase tracking-widest pb-8 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50/50">
              {filteredRequests.map((req) => (
                <tr key={req.id} className="group hover:bg-white/40 transition-all duration-300">
                  <td className="py-8 pr-8 max-w-sm">
                    <p className="font-black text-[15px] text-gray-900 mb-2 leading-tight">{req.title}</p>
                    <div className="flex gap-2.5">
                       <span className="text-[10px] bg-brand-teal/5 text-brand-teal font-black px-3 py-1 rounded-full uppercase italic">{req.category}</span>
                       <span className={`text-[10px] font-black uppercase italic ${req.urgency === 'High' ? 'text-red-500' : 'text-gray-400'}`}>{req.urgency} URGENCY</span>
                    </div>
                  </td>
                  <td className="py-8">
                    <div className="flex flex-col">
                      <span className="text-sm font-black text-gray-800">{req.userName || 'Unknown Member'}</span>
                      <span className="text-[11px] text-gray-400 font-bold uppercase tracking-tight">{req.userLocation || 'Global'}</span>
                    </div>
                  </td>
                  <td className="py-8">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest italic ${req.status === 'Solved' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-brand-teal/5 text-brand-teal border border-brand-teal/10'}`}>
                      {req.status}
                    </span>
                  </td>
                  <td className="py-8 text-right">
                    <button 
                      onClick={() => handleDeleteRequest(req.id)}
                      disabled={deletingId === req.id}
                      className="h-10 px-6 rounded-full bg-red-50 text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all disabled:opacity-50"
                    >
                      {deletingId === req.id ? 'Deleting...' : 'Delete Signal'}
                    </button>
                  </td>
                </tr>
              ))}
              {!filteredRequests.length && !requestsLoading && (
                <tr>
                  <td colSpan="4" className="py-24 text-center">
                    <div className="bg-white/50 border-2 border-dashed border-gray-100 rounded-4xl py-20">
                      <p className="text-gray-400 font-black italic uppercase tracking-widest text-[11px]">No matching signals found in queue.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
