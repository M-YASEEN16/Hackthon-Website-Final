import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const appLinks = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Explore', path: '/explore' },
    { name: 'Leaderboard', path: '/leaderboard' },
    { name: 'AI Center', path: '/ai-center' },
    { name: 'Messages', path: '/messages' },
  ];

  if (user?.role === 'Admin') {
    appLinks.unshift({ name: 'Admin Panel', path: '/admin' });
  }

  return (
    <nav className="h-24 flex items-center justify-between px-10 max-w-[1240px] mx-auto w-full relative z-50 font-sans">

      {/* Left: Logo (Exact Figma Style) */}
      <Link to="/dashboard" className="flex items-center gap-3 flex-shrink-0 group">
        <div className="w-10 h-10 bg-brand-teal rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-brand-teal/20 group-hover:scale-105 transition-all">
          H
        </div>
        <span className="font-black text-gray-900 tracking-tighter text-[17px]">HelpHub AI</span>
      </Link>

      {/* Center: Nav Links (Pill Style with Glassmorphism) */}
      <div className="hidden md:flex items-center gap-1 bg-white/40 backdrop-blur-md p-1.5 rounded-full border border-white/40 shadow-glass">
        {appLinks.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                isActive
                  ? 'bg-brand-cream text-brand-teal shadow-sm'
                  : 'text-gray-400 hover:text-gray-900'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* Right: Profile Actions */}
      <div className="flex items-center gap-4 flex-shrink-0">
        <Link
          to="/notifications"
          className="w-11 h-11 flex items-center justify-center rounded-full bg-white/40 backdrop-blur-md border border-white/40 shadow-glass text-gray-400 hover:text-brand-teal transition-all relative"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-3 right-3 w-1.5 h-1.5 bg-brand-teal rounded-full" />
        </Link>
        
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest shadow-glass transition-all ${
              isActive
                ? 'bg-brand-teal text-white'
                : 'bg-brand-cream text-brand-teal border border-brand-teal/10 hover:bg-white'
            }`
          }
        >
          Profile
        </NavLink>

        <button 
          onClick={logout}
          className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-red-500 transition-colors ml-2"
        >
          Sign out
        </button>
      </div>
    </nav>
  );
}
