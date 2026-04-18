import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const heroRef = useRef(null);

  // Auto-redirect if logged in
  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true });
  }, [user, navigate]);

  useEffect(() => {
    if (!heroRef.current) return;
    gsap.from(heroRef.current.querySelectorAll('.animate-hero'), {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 1,
      ease: 'power4.out',
    });
  }, []);

  const featuredRequests = [
    { category: 'Web Development', urgency: 'High', status: 'Solved', title: 'Need help making my portfolio responsive before demo day', desc: 'My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.', tags: ['HTML/CSS', 'Responsive', 'Portfolio'], user: 'Sara Noor', location: 'Karachi' },
    { category: 'Design', urgency: 'Medium', status: 'Open', title: 'Looking for Figma feedback on a volunteer event poster', desc: 'I have a draft poster for a campus community event and want sharper hierarchy, spacing, and CTA copy.', tags: ['Figma', 'Poster', 'Design Review'], user: 'Ayesha Khan', location: 'Lahore' },
    { category: 'Career', urgency: 'Low', status: 'Open', title: 'Need mock interview support for internship applications', desc: 'Career coaching focused on confidence-building, behavioral answers, and entry-level frontend interviews.', tags: ['Interview', 'Career', 'Frontend'], user: 'Hassan Ali', location: 'Islamabad' },
  ];

  return (
    <div className="min-h-screen bg-brand-cream/30" ref={heroRef}>
      
      {/* ── Navbar (Figma style) ── */}
      <nav className="h-20 flex items-center justify-between px-10 max-w-[1240px] mx-auto w-full animate-hero">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-teal rounded-xl flex items-center justify-center text-white font-black text-xl">
            H
          </div>
          <span className="font-black text-gray-900 tracking-tighter text-lg">HelpHub AI</span>
        </div>
        
        <div className="hidden md:flex items-center gap-1">
          <span className="px-5 py-2 rounded-full text-sm font-bold bg-[#E6F5F2] text-brand-teal cursor-default">
            Home
          </span>
          {['Explore', 'Leaderboard', 'AI Center'].map(item => (
            <span key={item} className="px-5 py-2 rounded-full text-sm font-bold text-gray-400 cursor-default hover:text-gray-900 transition-colors">
              {item}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden lg:block text-[10px] font-black text-gray-400 uppercase tracking-widest">
            Live community signals
          </span>
          <Link to="/auth">
            <button className="h-10 px-6 rounded-full bg-brand-teal text-white text-[11px] font-black uppercase tracking-widest hover:brightness-105 transition-all active:scale-95 shadow-lg shadow-brand-teal/20">
              Join the platform
            </button>
          </Link>
        </div>
      </nav>

      <div className="page-content space-y-32 pb-40">
        
        {/* Hero Section (Figma Split) */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.3fr,1fr] gap-16 items-start mt-10">
          <div className="space-y-12">
            <div className="animate-hero">
              <span className="section-label">SMIT GRAND CODING NIGHT 2026</span>
              <h1 className="text-[72px] leading-[1] font-black tracking-tighter text-gray-900 mb-8">
                Find help faster.<br />Become help that<br />matters.
              </h1>
              <p className="text-gray-500 text-lg leading-relaxed max-w-[500px]">
                HelpHub AI is a community-powered support network for students, creators, and builders. 
                Ask for help, offer help, and let AI surface smarter matches across the platform.
              </p>
            </div>

            <div className="flex gap-4 animate-hero">
              <Link to="/auth">
                <button className="h-14 px-10 rounded-full bg-brand-teal text-white font-black text-sm tracking-tight hover:brightness-105 transition-all">
                  Open product demo
                </button>
              </Link>
              <Link to="/auth">
                <button className="h-14 px-10 rounded-full border-2 border-brand-teal/20 text-brand-teal font-black text-sm tracking-tight hover:bg-white transition-all">
                  Post a request
                </button>
              </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-3 gap-6 animate-hero">
              {[
                { label: 'MEMBERS', value: '384+', desc: 'Students, mentors, and helpers in the loop.' },
                { label: 'REQUESTS', value: '72+', desc: 'Support posts shared across learning journeys.' },
                { label: 'SOLVED', value: '69+', desc: 'Problems resolved through community action.' },
              ].map((s, i) => (
                <div key={i} className="bg-white p-8 rounded-4xl shadow-premium border border-gray-50/50">
                  <span className="text-[10px] font-bold text-gray-400 tracking-widest uppercase mb-3 block">{s.label}</span>
                  <div className="text-3xl font-black text-gray-900 mb-3">{s.value}</div>
                  <p className="text-[10px] leading-relaxed text-gray-400 font-medium">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Dark Card (Figma Clone) */}
          <div className="animate-hero">
            <div className="bg-brand-dark p-12 rounded-4xl h-full flex flex-col justify-between min-h-[600px] relative overflow-hidden shadow-2xl">
              <div className="absolute top-10 right-10 w-20 h-20 bg-yellow-400 rounded-full blur-[2px]" />
              
              <div>
                <span className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase mb-6 block">LIVE PRODUCT FEEL</span>
                <h2 className="text-[44px] leading-[1.05] font-black text-white mb-8">
                  More than a form.<br />More like an<br />ecosystem.
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed max-w-[360px] mb-12">
                  A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, 
                  contribution signals, notifications, and leaderboard momentum.
                </p>
                
                <div className="space-y-6">
                  {[
                    { title: 'AI request intelligence', desc: 'Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.' },
                    { title: 'Community trust graph', desc: 'Badges, helper rankings, trust score boosts, and visible contribution history.' },
                    { title: '100%', desc: 'Top trust score currently active across the sample mentor network.' }
                  ].map((item, i) => (
                    <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl">
                      <h4 className="text-sm font-bold text-white mb-2">{item.title}</h4>
                      <p className="text-[11px] text-gray-500 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Feed */}
        <section className="space-y-12">
          <div className="flex justify-between items-end animate-hero">
            <div>
              <span className="section-label">COMMUNITY FEED</span>
              <h2 className="text-5xl font-black tracking-tighter text-gray-900">Community signals currently in motion</h2>
            </div>
            <Link to="/auth">
              <button className="h-12 px-8 rounded-full bg-white border border-gray-100 shadow-sm text-xs font-black uppercase tracking-widest hover:bg-gray-50 transition-all">View full feed</button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-hero">
            {featuredRequests.map((req, i) => (
              <div key={i} className="bg-white p-8 rounded-4xl shadow-premium border border-gray-50/50 flex flex-col group hover:translate-y-[-4px] transition-all duration-300">
                <div className="flex gap-2 mb-6">
                  <span className="px-3 py-1 bg-brand-teal/10 text-brand-teal rounded-full text-[10px] font-black uppercase tracking-tight">{req.category}</span>
                  <span className="px-3 py-1 bg-red-50 text-red-500 rounded-full text-[10px] font-black uppercase tracking-tight">{req.urgency}</span>
                  {req.status === 'Solved' && <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-tight">SOLVED</span>}
                </div>
                
                <h3 className="text-[15px] font-black text-gray-900 leading-[1.3] mb-4 min-h-[40px]">{req.title}</h3>
                <p className="text-[11px] text-gray-400 leading-relaxed mb-6">{req.desc}</p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {req.tags.map(t => (
                    <span key={t} className="px-3 py-1 bg-gray-50 text-gray-400 rounded-full text-[10px] font-bold">#{t}</span>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-black text-gray-900 mb-0.5">{req.user}</p>
                    <p className="text-[10px] text-gray-400 font-semibold">{req.location} • 1 interested</p>
                  </div>
                  <Link to="/auth">
                    <button className="h-10 px-6 rounded-full bg-white border border-gray-100 text-[10px] font-black uppercase tracking-widest group-hover:bg-brand-teal group-hover:text-white transition-all shadow-sm">
                      Open details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
