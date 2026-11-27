'use client';

import React from 'react';
import { useApp } from '@/lib/store';
import { CheckCircle, XCircle, Info, AlertTriangle, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Toast() {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => {
        let Icon = Info;
        let colorClass = 'bg-blue-50 text-blue-800 border-blue-200';
        let iconColor = 'text-blue-500';

        switch (toast.type) {
          case 'success':
            Icon = CheckCircle;
            colorClass = 'bg-green-50 text-green-800 border-green-200';
            iconColor = 'text-green-500';
            break;
          case 'error':
            Icon = XCircle;
            colorClass = 'bg-red-50 text-red-800 border-red-200';
            iconColor = 'text-red-500';
            break;
          case 'warning':
            Icon = AlertTriangle;
            colorClass = 'bg-amber-50 text-amber-800 border-amber-200';
            iconColor = 'text-amber-500';
            break;
        }

        return (
          <div
            key={toast.id}
            className={cn(
              'flex items-center gap-3 px-4 py-3 rounded-lg border shadow-lg animate-in slide-in-from-right-8 duration-300 min-w-[300px]',
              colorClass
            )}
          >
            <Icon className={cn('h-5 w-5', iconColor)} />
            <span className="flex-1 text-sm font-medium">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 hover:bg-black/5 rounded-full transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
