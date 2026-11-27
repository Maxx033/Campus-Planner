"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, LogOut, RotateCcw } from 'lucide-react';
import { useApp } from '@/lib/store';
import { cn } from '@/lib/utils';

export function Header() {
  const { currentUser, logout, resetData } = useApp();
  const pathname = usePathname();

  const getInitials = (name: string) => name.charAt(0).toUpperCase();

  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-40 transition-all shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Left: Brand */}
          <Link href="/" className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 transition-colors">
            <Building2 className="w-8 h-8" />
            <span className="font-bold text-xl tracking-tight text-gray-900">Campus<span className="text-indigo-600">Planner</span></span>
          </Link>

          {/* Center: Navigation */}
          {currentUser && (
            <nav className="hidden md:flex space-x-8">
              <Link
                href="/dashboard"
                className={cn(
                  "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors",
                  pathname === '/dashboard' ? "border-indigo-500 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                Dashboard
              </Link>
              <Link
                href="/resources"
                className={cn(
                  "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors",
                  pathname === '/resources' ? "border-indigo-500 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                )}
              >
                Resources
              </Link>
              
              {(currentUser.role === 'facility_staff' || currentUser.role === 'administrator') && (
                <Link
                  href="/admin"
                  className={cn(
                    "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors",
                    pathname === '/admin' ? "border-indigo-500 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  )}
                >
                  Admin
                </Link>
              )}

              {currentUser.role === 'administrator' && (
                <Link
                  href="/analytics"
                  className={cn(
                    "inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors",
                    pathname === '/analytics' ? "border-indigo-500 text-indigo-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  )}
                >
                  Analytics
                </Link>
              )}
            </nav>
          )}

          {/* Right: Actions */}
          <div className="flex items-center space-x-4">
            <button
              onClick={resetData}
              className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
              title="Reset Data"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            {currentUser ? (
              <div className="flex items-center gap-4 ml-2 pl-4 border-l border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-sm shadow-sm">
                    {getInitials(currentUser.name)}
                  </div>
                  <span className="text-sm font-medium text-gray-700 hidden sm:block">
                    {currentUser.name}
                  </span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-red-600 transition-colors bg-gray-50 hover:bg-red-50 px-3 py-1.5 rounded-lg border border-transparent hover:border-red-100"
                >
                  <LogOut size={16} />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <Link 
                href="/login" 
                className="ml-4 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-all shadow-md shadow-indigo-600/20"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
