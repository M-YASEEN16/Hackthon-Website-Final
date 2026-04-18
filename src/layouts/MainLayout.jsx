import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  PlusCircle, 
  MessageSquare, 
  Trophy, 
  BrainCircuit, 
  Bell, 
  User, 
  LogOut 
} from 'lucide-react';
import { cn } from '../components/UI';
import { useAuth } from '../context/AuthContext';

export const MainLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Explore Feed', icon: Search, path: '/explore' },
    { name: 'Create Request', icon: PlusCircle, path: '/create' },
    { name: 'Messages', icon: MessageSquare, path: '/messages' },
    { name: 'Leaderboard', icon: Trophy, path: '/leaderboard' },
    { name: 'AI Center', icon: BrainCircuit, path: '/ai-center' },
  ];

  return (
    <div className="flex h-screen bg-[#F5F5F5] font-sans text-[#1A1A1A]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#E5E5E5] flex flex-col">
        <div className="p-6">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-[#1A1A1A] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">H</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Helplytics <span className="text-gray-400">AI</span></span>
          </Link>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={cn(
                "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                location.pathname === item.path 
                  ? "bg-[#1A1A1A] text-white shadow-md shadow-black/5" 
                  : "text-gray-500 hover:bg-[#F5F5F5] hover:text-[#1A1A1A]"
              )}
            >
              <item.icon className={cn("w-5 h-5", location.pathname === item.path ? "text-white" : "text-gray-400 group-hover:text-[#1A1A1A]")} />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-[#E5E5E5]">
          <div className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-gray-50 border border-[#E5E5E5]">
            <div className="w-8 h-8 rounded-full bg-[#1A1A1A]/10 flex items-center justify-center text-xs font-bold">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold truncate">{user?.email}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">{user?.role || 'User'}</p>
            </div>
            <button
              onClick={logout}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-[#E5E5E5] flex items-center justify-between px-8 z-10">
          <h2 className="text-lg font-bold">
            {navItems.find(item => item.path === location.pathname)?.name || 'Dashboard'}
          </h2>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-400 hover:text-[#1A1A1A] hover:bg-[#F5F5F5] rounded-xl transition-all relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <Link to="/profile">
              <div className="w-9 h-9 rounded-xl border-2 border-[#E5E5E5] p-0.5 hover:border-[#1A1A1A] transition-all">
                <div className="w-full h-full bg-[#F5F5F5] rounded-lg flex items-center justify-center overflow-hidden">
                  <User className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <section className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </section>
      </main>
    </div>
  );
};
