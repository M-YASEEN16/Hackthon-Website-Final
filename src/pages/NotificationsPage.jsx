import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { useNotifications } from '../context/NotificationContext';

export default function NotificationsPage() {
  const { notifications, markAllAsRead } = useNotifications();

  return (
    <div className="space-y-12 animate-fade-in pb-20">
      {/* Hero Header */}
      <Card variant="dark" className="p-16">
        <span className="text-[10px] font-bold text-gray-500 tracking-[0.2em] uppercase mb-4 block">LIVE SIGNAL FEED</span>
        <h1 className="text-[52px] leading-[1.05] font-black tracking-tight mb-6">
          Stay connected to the<br />community pulse.
        </h1>
        <p className="text-gray-400 text-sm max-w-[600px] leading-relaxed">
          Notifications summarize activity on your requests, direct messages, and global community milestones.
        </p>
      </Card>

      <div className="max-w-[900px] mx-auto w-full">
        <Card className="p-12 space-y-10">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-[10px] font-bold text-teal-600 tracking-[0.2em] uppercase mb-4 block">ACTIVITY LOG</span>
              <h2 className="text-[40px] leading-tight font-black tracking-tight">Recent signals</h2>
            </div>
            <button 
              onClick={markAllAsRead}
              className="text-[10px] font-black text-teal-600 uppercase tracking-widest hover:underline"
            >
              Mark all as read
            </button>
          </div>

          <div className="space-y-4">
            {notifications.length > 0 ? (
              notifications.map((notif) => (
                <div 
                  key={notif.id} 
                  className={`p-6 rounded-[2rem] flex items-center justify-between border transition-all ${
                    notif.read 
                      ? 'bg-white/30 border-gray-50' 
                      : 'bg-white border-teal-500/10 shadow-lg shadow-teal-500/5'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <div className={`w-3 h-3 rounded-full ${notif.read ? 'bg-gray-100' : 'bg-teal-500 shadow-lg shadow-teal-500/20'}`}></div>
                    <div>
                       <h4 className={`text-sm font-bold ${notif.read ? 'text-gray-400' : 'text-gray-900'} mb-1`}>{notif.title}</h4>
                       <p className="text-xs text-gray-400 leading-relaxed max-w-[400px]">{notif.message}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                     <Badge className={`${notif.read ? 'bg-gray-50 text-gray-400' : 'bg-teal-50 text-teal-600'}`}>
                        {notif.type}
                     </Badge>
                     <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{notif.time}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-20 text-center bg-brand-cream/50 rounded-[3rem] border-2 border-dashed border-gray-200">
                <p className="text-gray-400 font-bold italic">No signals currently in your feed.</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
