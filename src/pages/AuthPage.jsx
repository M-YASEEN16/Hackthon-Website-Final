import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, signup } = useAuth();

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('Both');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      let firebaseUser;
      if (isLogin) {
        const res = await login(email, password);
        firebaseUser = res.user;
      } else {
        firebaseUser = await signup(email, password, { name, role });
      }

      const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
      if (userDoc.exists()) {
        const data = userDoc.data();
        if (data.role === 'Admin') {
          navigate('/admin');
          return;
        }
        if (!data.onboardingCompleted) {
          navigate('/onboarding');
          return;
        }
        navigate('/dashboard');
      } else {
        navigate('/onboarding');
      }
    } catch (err) {
      setError(err.message.replace('Firebase: ', '').replace(/\(auth\/.*\)\.?/, '').trim());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-teal-100">
      {/* ── Navbar ── */}
      <nav className="h-20 flex items-center justify-between px-10 max-w-[1400px] mx-auto w-full">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 bg-teal-600 rounded-xl flex items-center justify-center shadow-lg shadow-teal-600/20 group-hover:scale-105 transition-transform">
            <span className="text-white font-black text-lg">H</span>
          </div>
          <span className="font-bold text-lg text-gray-900 tracking-tight">Helplytics AI</span>
        </Link>
        <div className="flex items-center gap-2">
           <Link to="/" className="text-[13px] font-bold text-gray-400 hover:text-gray-900 px-4 py-2 rounded-full transition-colors">Home</Link>
           <Link to="/explore" className="text-[13px] font-bold text-gray-400 hover:text-gray-900 px-4 py-2 rounded-full transition-colors">Explore</Link>
        </div>
      </nav>

      {/* ── Auth Container ── */}
      <div className="flex-1 flex items-center justify-center px-10 pb-20">
        <div className="w-full max-w-[1100px] grid grid-cols-1 lg:grid-cols-[1fr,1.2fr] rounded-[3rem] overflow-hidden shadow-2xl bg-white border border-gray-100/50">
          
          {/* Left Panel — Dark Forest */}
          <div className="bg-[#062424] p-16 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <span className="text-[10px] font-bold text-teal-500 tracking-[0.3em] uppercase mb-8 block">COMMUNITY AUTH</span>
              <h1 className="text-[58px] leading-[1] font-black tracking-tighter mb-8">
                Entry into the<br />support hub.
              </h1>
              <p className="text-gray-400 text-[15px] leading-relaxed mb-12 max-w-[400px]">
                Authentication is the gateway to real-time matching, trust-based reputation, and community-wide collaboration.
              </p>
              
              <ul className="space-y-6">
                {[
                  { title: 'Identity Verified', desc: 'Secure profile creation linked to your role.' },
                  { title: 'Trust Initialization', desc: 'Start with 50 base trust score points.' },
                  { title: 'Global Reach', desc: 'Connect with SMIT mentors and students.' }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 group">
                    <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-teal-500 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{item.title}</h4>
                      <p className="text-[12px] text-gray-500 font-medium">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 pt-10">
               <div className="p-6 bg-white/5 rounded-3xl border border-white/5 backdrop-blur-sm">
                  <p className="text-[11px] text-gray-400 italic">"Building a product is what truly matters."</p>
               </div>
            </div>
          </div>

          {/* Right Panel — Form */}
          <div className="bg-[#F8F6F1] p-16 flex flex-col justify-center">
            <div className="mb-12">
              <span className="text-[10px] font-bold text-teal-600 tracking-[0.3em] uppercase mb-4 block">
                {isLogin ? 'WELCOME BACK' : 'CREATE ACCOUNT'}
              </span>
              <h2 className="text-[44px] leading-[1.05] font-black tracking-tight text-gray-900">
                {isLogin ? 'Login to your\nhub profile' : 'Start your building\njourney here'}
              </h2>
            </div>

            <form onSubmit={handleAuth} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-50 text-red-500 text-[11px] font-bold rounded-2xl border border-red-100 animate-fade-in flex items-center gap-3">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 gap-6">
                {/* Name field — Signup ONLY */}
                {!isLogin && (
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Full Name</label>
                    <input
                      className="w-full h-14 px-6 rounded-2xl bg-white text-sm font-medium border border-transparent shadow-sm focus:ring-4 focus:ring-teal-500/5 transition-all transition-colors"
                      placeholder="E.g. Sara Noor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                )}

                {/* Role — Signup ONLY */}
                {!isLogin && (
                   <div className="space-y-2">
                    <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">I want to...</label>
                    <div className="flex gap-3">
                      {['Need Help', 'Can Help', 'Both'].map(r => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setRole(r)}
                          className={`flex-1 py-3 rounded-2xl text-[11px] font-bold transition-all border-2 ${
                            role === r 
                              ? 'bg-teal-600 text-white border-teal-600 shadow-lg shadow-teal-600/20' 
                              : 'bg-white text-gray-400 border-gray-100 hover:border-gray-200'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    className="w-full h-14 px-6 rounded-2xl bg-white text-sm font-medium border border-transparent shadow-sm focus:ring-4 focus:ring-teal-500/5 transition-all"
                    placeholder="email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Secure Password</label>
                  <input
                    type="password"
                    className="w-full h-14 px-6 rounded-2xl bg-white text-sm font-medium border border-transparent shadow-sm focus:ring-4 focus:ring-teal-500/5 transition-all"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full h-16 rounded-[2rem] bg-[#14B8A6] text-white font-black text-[15px] tracking-tight hover:brightness-95 transition-all active:scale-[0.98] disabled:opacity-50 shadow-xl shadow-teal-600/20"
                >
                  {loading ? 'Authenticating...' : isLogin ? 'Enter Dashboard' : 'Create Profile'}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="w-full text-center text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] hover:text-teal-600 transition-colors py-2"
              >
                {isLogin ? "Not registered? Join now" : "Already a member? Login here"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}>
        </div>
      </div>
    </div>
  );
}
