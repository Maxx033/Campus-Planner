"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { BookingStatus, ResourceStatus } from '@/lib/types';

export interface BadgeProps {
  variant: 'success' | 'warning' | 'danger' | 'info' | 'neutral';
  children: React.ReactNode;
  size?: 'sm' | 'md';
}

export function Badge({ variant, children, size = 'sm' }: BadgeProps) {
  const variantStyles = {
    success: 'bg-emerald-100 text-emerald-800',
    warning: 'bg-amber-100 text-amber-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-blue-100 text-blue-800',
    neutral: 'bg-gray-100 text-gray-800'
  };

  const sizeStyles = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm'
  };

  return (
    <span className={cn(
      "inline-flex items-center justify-center rounded-full font-semibold",
      variantStyles[variant],
      sizeStyles[size]
    )}>
      {children}
    </span>
  );
}

export function getBookingBadgeVariant(status: BookingStatus): BadgeProps['variant'] {
  switch (status) {
    case 'pending': return 'warning';
    case 'approved': return 'success';
    case 'rejected': return 'danger';
    case 'cancelled': return 'neutral';
    default: return 'neutral';
  }
}

export function getResourceStatusBadgeVariant(status: ResourceStatus): BadgeProps['variant'] {
  switch (status) {
    case 'available': return 'success';
    case 'in_use': return 'info';
    case 'under_maintenance': return 'warning';
    default: return 'neutral';
  }
}
