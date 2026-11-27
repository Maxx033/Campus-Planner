'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/store';
import { Building2, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const { login, hydrated, currentUser } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!hydrated) return null;
  if (currentUser) {
    router.push('/dashboard');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Email is required');
      return;
    }
    
    const success = login(email);
    if (success) {
      router.push('/dashboard');
    } else {
      setError('Invalid email address. Please use a demo account.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Left pane - Image/Branding */}
      <div className="hidden md:flex w-1/2 relative bg-indigo-900 overflow-hidden items-center justify-center">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-brand-900 to-slate-900 animate-gradient-x opacity-90 z-0"></div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob top-1/4 -left-1/4"></div>
          <div className="absolute w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000 top-1/3 right-1/4"></div>
          <div className="absolute w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000 bottom-1/4 left-1/3"></div>
        </div>

        <div className="relative z-10 p-12 text-white max-w-lg">
          <Link href="/" className="inline-flex items-center gap-3 mb-12 hover:opacity-80 transition-opacity">
            <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
              <Building2 className="text-white" size={32} />
            </div>
            <span className="text-2xl font-bold tracking-tight">Campus<span className="text-indigo-300">Planner</span></span>
          </Link>
          
          <h1 className="text-5xl font-extrabold mb-6 leading-tight">
            Manage campus resources with <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300">elegance.</span>
          </h1>
          <p className="text-lg text-indigo-100 mb-8 leading-relaxed">
            Join thousands of students and faculty members in the most seamless campus booking experience ever created.
          </p>
          
          <div className="flex items-center gap-4 text-sm text-indigo-200 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10">
            <Sparkles size={20} className="text-indigo-300" />
            <p>Experience the new glassmorphism interface with blazing fast interactions.</p>
          </div>
        </div>
      </div>

      {/* Right pane - Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 relative">
        <div className="max-w-md w-full relative z-10">
          
          <div className="md:hidden flex items-center gap-2 mb-10 justify-center">
            <Building2 className="text-indigo-600" size={28} />
            <span className="text-2xl font-bold text-gray-900">CampusPlanner</span>
          </div>

          <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome back</h2>
            <p className="text-gray-500 mb-8">Please enter your details to sign in.</p>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white/50 backdrop-blur-sm"
                  placeholder="e.g. arjun@campus.edu"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all bg-white/50 backdrop-blur-sm"
                  placeholder="••••••••"
                />
              </div>

              {error && (
                <div className="text-red-500 text-sm bg-red-50 p-3 rounded-lg border border-red-100">
                  {error}
                </div>
              )}

              <button 
                type="submit" 
                className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3.5 rounded-xl font-medium transition-all shadow-lg shadow-gray-900/20 flex items-center justify-center gap-2 group mt-2"
              >
                Sign in
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-100">
              <p className="text-sm font-medium text-gray-700 mb-3">Demo Accounts Available:</p>
              <div className="flex flex-wrap gap-2">
                {['arjun@campus.edu', 'priya@campus.edu', 'rajesh@campus.edu', 'anita@campus.edu'].map(demoEmail => (
                  <button
                    key={demoEmail}
                    type="button"
                    onClick={() => setEmail(demoEmail)}
                    className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-lg transition-colors font-medium border border-indigo-100"
                  >
                    {demoEmail}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
