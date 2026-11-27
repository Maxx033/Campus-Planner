'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/store';
import { Loader2 } from 'lucide-react';

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { currentUser, hydrated } = useApp();
  const router = useRouter();

  useEffect(() => {
    if (hydrated && !currentUser) {
      router.push('/login');
    }
  }, [hydrated, currentUser, router]);

  if (!hydrated || !currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="relative">
          <div className="absolute inset-0 rounded-full blur-xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-50 animate-pulse"></div>
          <Loader2 className="w-12 h-12 text-indigo-600 dark:text-indigo-400 animate-spin relative z-10" />
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
