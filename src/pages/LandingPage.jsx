import React, { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useAuth } from '../context/AuthContext';

export default function LandingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const heroRef = useRef(null);

  useEffect(() => {
    if (user) navigate('/dashboard', { replace: true });
  }, [user, navigate]);

  useEffect(() => {
    if (!heroRef.current) return;
    gsap.from(heroRef.current.querySelectorAll('.animate-item'), {
      y: 30,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power3.out',
    });
  }, []);

  return (
    <div className="min-h-screen text-[#1A1A1A] font-sans selection:bg-teal-100">

      {/* ── Navbar ── */}
      <nav className="flex items-center justify-between px-10 py-6 max-w-[1400px] mx-auto">
        <div className="flex items-center gap-10">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-600/20 group-hover:scale-105 transition-transform">
              <span className="text-white font-black text-lg">H</span>
            </div>
            <span className="font-bold text-lg tracking-tight">Helplytics AI</span>
          </Link>

          <div className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-gray-500/80">
            <Link to="/" className="text-gray-900 bg-gray-100/60 px-4 py-1.5 rounded-full font-bold">Home</Link>
            <Link to="/explore" className="hover:text-gray-900 transition-colors">Explore</Link>
            <Link to="/leaderboard" className="hover:text-gray-900 transition-colors">Leaderboard</Link>
            <Link to="/ai-center" className="hover:text-gray-900 transition-colors">AI Center</Link>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-2 text-[12px] font-bold text-gray-400 uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            Live Community signals
          </div>
          <Link
            to="/auth"
            className="bg-[#14B8A6] text-white text-[13px] font-bold px-6 py-3 rounded-full hover:bg-teal-600 shadow-lg shadow-teal-600/20 transition-all hover:scale-[1.03] active:scale-95"
          >
            Join the platform
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section ref={heroRef} className="max-w-[1400px] mx-auto px-10 pt-12 pb-24 grid grid-cols-1 lg:grid-cols-[1.2fr,1fr] gap-12 items-start">
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="animate-item inline-block text-[10px] font-bold text-teal-600 uppercase tracking-[0.3em]">
              SMIT GRAND CODING NIGHT 2026
            </span>
            <h1 className="animate-item text-[64px] lg:text-[82px] leading-[0.95] tracking-[-0.05em] font-black text-gray-900">
              Find help faster.<br />
              Become help that<br />
              matters.
            </h1>
            <p className="animate-item text-gray-500/80 text-lg leading-relaxed max-w-[540px] font-medium">
              Helplytics AI is a community-powered support network for students, mentors, creators, and builders. Ask for help, offer help, track impact, and earn your place in our inclusive ecosystem.
            </p>
          </div>

          <div className="animate-item flex flex-wrap gap-4">
            <Link
              to="/auth"
              className="bg-[#14B8A6] text-white font-bold text-[14px] px-8 py-4 rounded-full shadow-xl shadow-teal-600/20 hover:scale-[1.03] active:scale-95 transition-all"
            >
              Open product demo
            </Link>
            <Link
              to="/auth"
              className="bg-white border border-gray-200 text-gray-900 font-bold text-[14px] px-8 py-4 rounded-full shadow-sm hover:bg-gray-50 transition-all"
            >
              Post a request
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-4 max-w-[600px]">
            {[
              { label: 'MEMBERS', value: '384+', sub: 'Students, mentors, and helpers in the hub.' },
              { label: 'REQUESTS', value: '72+', sub: 'Support tickets shared across building journeys.' },
              { label: 'SOLVED', value: '69+', sub: 'Problems resolved through fast community action.' }
            ].map((stat, i) => (
              <div key={i} className="animate-item glass-card p-6 rounded-[2.5rem] space-y-3">
                <span className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">{stat.label}</span>
                <div className="text-3xl font-black text-gray-900">{stat.value}</div>
                <p className="text-[11px] leading-relaxed text-gray-400 font-medium">{stat.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Ecosystem Card */}
        <div className="animate-item lg:sticky lg:top-10">
          <div className="bg-[#062424] text-white rounded-[3rem] p-12 shadow-2xl relative overflow-hidden min-h-[600px] flex flex-col justify-between">
            {/* Decoration */}
            <div className="absolute top-10 right-10 w-16 h-16 bg-[#EAB308] rounded-full blur-[2px] opacity-80" />
            
            <div className="space-y-8 relative z-10">
              <span className="text-[10px] font-bold text-gray-400 tracking-[0.3em] uppercase">SMIT PRODUCT FEEL</span>
              <h2 className="text-[44px] font-black leading-[1.05] tracking-tight">
                More than a form.<br />
                More like an<br />
                ecosystem.
              </h2>
              <p className="text-gray-400/80 text-sm leading-relaxed max-w-[400px]">
                A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, contribution signals, notifications, and leaderboard momentum. Built directly in HTML, CSS, JavaScript and local storage.
              </p>
            </div>

            <div className="space-y-4 relative z-10 pt-10">
              {[
                { title: 'AI request intelligence', desc: 'Auto-categorization, urgency detection, tags, rewrite suggestions, and search resonance.' },
                { title: 'Community trust graph', desc: 'Manage levels, ratings, trust scores, rewards, and visible contribution history.' },
                { title: '100%', desc: 'Trust score currently active across the core administrative hub.' }
              ].map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] space-y-1 group hover:bg-teal-50 transition-colors cursor-default">
                  <h3 className="text-gray-900 font-bold text-sm tracking-tight">{item.title}</h3>
                  <p className="text-gray-400 text-[11px] leading-relaxed font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Done Flow Section ── */}
      <section className="max-w-[1400px] mx-auto px-10 py-24 space-y-16">
        <div className="flex items-end justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.3em]">DONE FLOW</span>
            <h2 className="text-[42px] font-black tracking-tight leading-none text-gray-900">
              From struggling alone<br />to solving together
            </h2>
          </div>
          <button className="bg-white border border-gray-200 text-gray-900 font-bold text-[12px] px-6 py-3 rounded-full shadow-sm hover:bg-gray-50 transition-all">
            Try onboarding AI
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Ask for help clearly', desc: 'Category-informed prompts ensure you describe urgency, context, and steps that attract the right people.' },
            { title: 'Discover the right people', desc: 'Use the live feed, active filters, notifications, and messaging to move quickly to solve what happens.' },
            { title: 'Track real contribution', desc: 'Trust scores, badges, solving counts, and rankings help the community recognize meaningful support.' }
          ].map((feature, i) => (
            <div key={i} className="glass-card p-10 rounded-[2.5rem] space-y-4 group hover:bg-white transition-all cursor-default shadow-sm hover:shadow-xl hover:shadow-teal-900/5">
              <h3 className="text-xl font-black text-gray-900">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed font-medium">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Community Problems Section ── */}
      <section className="max-w-[1400px] mx-auto px-10 py-24 space-y-16">
        <div className="flex items-end justify-between">
          <div className="space-y-4">
            <span className="text-[10px] font-bold text-teal-600 uppercase tracking-[0.3em]">FEATURE REQUESTS</span>
            <h2 className="text-[42px] font-black tracking-tight leading-none text-gray-900">
              Community problems<br />currently in motion
            </h2>
          </div>
          <button className="bg-white border border-gray-200 text-gray-900 font-bold text-[12px] px-6 py-3 rounded-full shadow-sm hover:bg-gray-50 transition-all">
            View all feed
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              category: 'Web Development',
              urgency: 'High',
              status: 'Solved',
              title: 'Need help',
              details: 'No text provided',
              author: 'Ayesha Khan',
              role: 'Genuine Helper'
            },
            {
              category: 'Web Development',
              urgency: 'High',
              status: 'Solved',
              title: 'Need help making my portfolio responsive before demo day',
              details: 'My HTML/CSS portfolio looks messy on mobile, and I need layout guidance before tomorrow evening.',
              author: 'Sara Noor',
              role: 'Forceful Helper',
              tags: ['HTML/CSS', 'Responsive', 'Portfolio']
            },
            {
              category: 'Design',
              urgency: 'Medium',
              status: 'Open',
              title: 'Looking for Figma feedback on a volunteer event poster',
              details: 'I have a draft poster for a company community event and want sharp eye for hierarchy, spacing and color theory.',
              author: 'Ayesha Khan',
              role: 'Luxury Helper',
              tags: ['Figma', 'Poster', 'Design Review']
            }
          ].map((problem, i) => (
            <div key={i} className="glass-card p-8 rounded-[3rem] flex flex-col justify-between min-h-[460px] group hover:bg-white transition-all shadow-sm hover:shadow-2xl hover:shadow-teal-900/5">
              <div className="space-y-6">
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold rounded-full">{problem.category}</span>
                  <span className={`px-3 py-1 ${problem.urgency === 'High' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'} text-[10px] font-bold rounded-full`}>{problem.urgency}</span>
                  <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-full">{problem.status}</span>
                </div>
                
                <h3 className="text-lg font-black text-gray-900 leading-snug">{problem.title}</h3>
                <p className="text-gray-400 text-[13px] leading-relaxed font-semibold">
                  {problem.details}
                </p>

                {problem.tags && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {problem.tags.map((tag, j) => (
                      <span key={j} className="px-3 py-1 bg-teal-50 text-teal-600 text-[10px] font-bold rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-end justify-between pt-10 border-t border-gray-100/50 mt-10">
                <div className="space-y-1">
                  <div className="text-[13px] font-black text-gray-900">{problem.author}</div>
                  <div className="text-[11px] font-bold text-gray-400">{problem.role}</div>
                </div>
                <button className="bg-white border border-gray-100 text-gray-900 font-bold text-[11px] px-5 py-2.5 rounded-full hover:bg-gray-50 transition-all shadow-sm">
                  Open details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="max-w-[1400px] mx-auto px-10 py-16 border-t border-gray-100 mt-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] font-bold text-gray-400/80 uppercase tracking-widest text-center md:text-left">
          <p>
            *Helplytics AI is a premium platform currently support product using HTML, CSS, JavaScript, and LocalStorage.
          </p>
          <div className="flex items-center gap-8">
            <span className="text-gray-900">Developed for SMIT 2026</span>
            <span>All rights reserved</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
