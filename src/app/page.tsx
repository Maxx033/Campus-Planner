'use client';

import { useApp } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { CalendarCheck, ShieldCheck, Zap, ArrowRight, Building2 } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  const { hydrated } = useApp();
  const router = useRouter();

  if (!hydrated) return null;

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* Navigation (simplified for landing page) */}
      <nav className="absolute top-0 w-full z-50 px-6 py-6 flex justify-between items-center max-w-7xl mx-auto left-0 right-0">
        <div className="flex items-center gap-2 text-white">
          <div className="bg-white/20 p-2 rounded-xl backdrop-blur-md">
            <Building2 className="text-white" size={24} />
          </div>
          <span className="font-bold text-2xl tracking-tight">Campus<span className="text-indigo-300">Planner</span></span>
        </div>
        <div>
          <Link href="/login" className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full backdrop-blur-md border border-white/20 transition-all">
            Sign In
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center min-h-[90vh]">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-brand-900 to-slate-900 animate-gradient-x z-0 overflow-hidden">
          <div className="absolute w-[600px] h-[600px] bg-purple-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob top-1/4 -left-20"></div>
          <div className="absolute w-[500px] h-[500px] bg-indigo-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-40 animate-blob animation-delay-2000 top-1/3 right-1/4"></div>
          <div className="absolute w-[700px] h-[700px] bg-blue-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 animate-blob animation-delay-4000 bottom-1/4 left-1/3"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-indigo-100 text-sm font-medium mb-4">
            <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
            Campus Booking 2.0 is now live
          </div>
          
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-white mb-6 drop-shadow-sm">
            Manage your campus <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300">
              with elegance.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-indigo-100/90 max-w-3xl mx-auto font-light leading-relaxed">
            A unified platform to seamlessly discover, book, and manage campus facilities. Ensuring maximum utilization and an enriched learning environment.
          </p>

          <div className="pt-8 flex flex-col sm:flex-row gap-4 items-center justify-center w-full max-w-md">
            <Link 
              href="/login"
              className="group relative w-full flex justify-center items-center gap-2 px-8 py-4 bg-white text-indigo-900 text-lg font-bold rounded-2xl shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] hover:-translate-y-1 transition-all duration-300"
            >
              Get Started
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-20 -mt-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 tracking-tight">Everything you need to manage resources</h2>
          <p className="mt-4 text-xl text-gray-600">Powerful features built for students, faculty, and administrators.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <CalendarCheck size={32} />,
              title: "Smart Scheduling",
              desc: "Easily find available time slots and book resources with instant confirmation and real-time updates.",
              color: "text-blue-600",
              bg: "bg-blue-100"
            },
            {
              icon: <ShieldCheck size={32} />,
              title: "Conflict Resolution",
              desc: "Automated checks prevent double-booking and ensure fair resource distribution across the campus.",
              color: "text-indigo-600",
              bg: "bg-indigo-100"
            },
            {
              icon: <Zap size={32} />,
              title: "Real-time Analytics",
              desc: "Comprehensive dashboards to monitor utilization rates and optimize campus facility operations.",
              color: "text-purple-600",
              bg: "bg-purple-100"
            }
          ].map((feature, i) => (
            <div 
              key={i} 
              className="group bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
            >
              <div className={`w-16 h-16 ${feature.bg} ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h4>
              <p className="text-gray-600 leading-relaxed text-lg">{feature.desc}</p>
              
              {/* Decorative gradient blur inside card */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
