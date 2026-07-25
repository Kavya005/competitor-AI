import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Activity, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { signIn, signUp, isConfigured } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isConfigured) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="glass-panel rounded-2xl border border-rose-500/30 p-8 max-w-lg w-full text-center space-y-4">
          <div className="p-4 bg-rose-500/10 rounded-2xl inline-block border border-rose-500/30">
            <Activity className="w-10 h-10 text-rose-400" />
          </div>
          <h2 className="text-xl font-extrabold text-white">Supabase Not Configured</h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            CompeteIQ requires Supabase for authentication and database operations.
          </p>
          <div className="bg-slate-900 rounded-xl p-4 text-left font-mono text-xs text-slate-300 space-y-1 border border-slate-800">
            <p className="text-slate-500"># Create a .env file in the project root:</p>
            <p className="text-blue-400">VITE_SUPABASE_URL=<span className="text-slate-400">https://your-project.supabase.co</span></p>
            <p className="text-blue-400">VITE_SUPABASE_ANON_KEY=<span className="text-slate-400">your_anon_key_here</span></p>
          </div>
          <p className="text-xs text-slate-500">
            Then restart the dev server with <code className="text-blue-400 bg-slate-900 px-1.5 py-0.5 rounded">npm run dev</code>
          </p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    if (isLogin) {
      const { error: err } = await signIn(email, password);
      if (err) setError(err);
    } else {
      if (!fullName.trim()) {
        setError('Please enter your full name.');
        setLoading(false);
        return;
      }
      const { error: err } = await signUp(email, password, fullName);
      if (err) {
        setError(err);
      } else {
        setSuccess('Account created! Check your email to confirm your address, then sign in.');
        setIsLogin(true);
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-950 via-slate-900 to-purple-950 items-center justify-center p-12 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 max-w-md space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-2xl shadow-xl shadow-blue-600/30">
              <Activity className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                Compete<span className="text-blue-400">IQ</span>
              </h1>
              <p className="text-xs font-semibold text-slate-400 tracking-widest uppercase">
                Marketing Intelligence System
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-extrabold text-white leading-tight">
            Track competitors.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Gain strategic insights.
            </span>
          </h2>

          <p className="text-slate-400 text-sm leading-relaxed">
            Monitor competitor websites, keywords, social media activity, pricing changes, and advertising trends from a single intelligence dashboard.
          </p>

          <div className="space-y-3">
            {[
              'Website & Content Monitoring',
              'SEO Keyword Rank Tracking',
              'Social Media Activity Surveillance',
              'Pricing Strategy Intelligence',
              'Advertising Campaign Analysis',
              'AI-Powered Actionable Insights'
            ].map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2.5 text-sm text-slate-300">
                <div className="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Sparkles className="w-3 h-3" />
                </div>
                {feature}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md space-y-6">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 justify-center mb-6">
            <div className="p-2.5 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-xl shadow-lg">
              <Activity className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight">
              Compete<span className="text-blue-400">IQ</span>
            </h1>
          </div>

          {/* Form Header */}
          <div className="text-center lg:text-left">
            <h2 className="text-2xl font-extrabold text-white">
              {isLogin ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {isLogin
                ? 'Sign in to access your competitor intelligence dashboard.'
                : 'Get started with CompeteIQ marketing intelligence.'}
            </p>
          </div>

          {/* Error/Success Messages */}
          {error && (
            <div className="bg-rose-500/15 border border-rose-500/30 text-rose-400 px-4 py-3 rounded-xl text-xs font-medium">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-4 py-3 rounded-xl text-xs font-medium">
              {success}
            </div>
          )}

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  minLength={6}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-bold uppercase tracking-wider rounded-xl shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition-all disabled:opacity-60"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Toggle Login / Signup */}
          <div className="text-center text-sm text-slate-400 pt-2">
            {isLogin ? (
              <p>
                Don't have an account?{' '}
                <button
                  onClick={() => { setIsLogin(false); setError(null); setSuccess(null); }}
                  className="text-blue-400 font-semibold hover:underline"
                >
                  Sign up free
                </button>
              </p>
            ) : (
              <p>
                Already have an account?{' '}
                <button
                  onClick={() => { setIsLogin(true); setError(null); setSuccess(null); }}
                  className="text-blue-400 font-semibold hover:underline"
                >
                  Sign in
                </button>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
