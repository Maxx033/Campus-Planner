'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';
import { Header } from '@/components/Header';
import { Badge } from '@/components/Badge';
import { getBookingBadgeVariant } from '@/components/Badge';
import { ROLE_LABELS } from '@/lib/types';
import { formatDate } from '@/lib/utils';
import { TIME_SLOTS } from '@/lib/data';
import Link from 'next/link';

import ProtectedRoute from '@/components/ProtectedRoute';

export default function DashboardPage() {
  const { currentUser, bookings, resources, cancelBooking } = useApp();
  const [activeTab, setActiveTab] = useState<'active' | 'pending' | 'past'>('active');

  const today = new Date().toISOString().split('T')[0];

  const userBookings = currentUser ? bookings.filter(b => b.userId === currentUser.id) : [];

  const activeBookings = userBookings.filter(b => b.status === 'approved' && b.date >= today);
  const pendingBookings = userBookings.filter(b => b.status === 'pending');
  const pastBookings = userBookings.filter(b => (b.status === 'approved' && b.date < today) || b.status === 'cancelled' || b.status === 'rejected');

  const pendingApprovalsCount = bookings.filter(b => b.status === 'pending').length;

  const getResourceName = (id: string) => resources.find(r => r.id === id)?.name || 'Unknown Resource';
  const getTimeLabel = (id: string) => TIME_SLOTS.find(t => t.id === id)?.label || 'Unknown Time';

  const renderBookingCard = (booking: any, showCancel: boolean) => (
    <div key={booking.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-semibold text-lg">{getResourceName(booking.resourceId)}</h3>
          <p className="text-sm text-gray-500">{formatDate(booking.date)} • {getTimeLabel(booking.timeSlotId)}</p>
        </div>
        <Badge variant={getBookingBadgeVariant(booking.status)}>{booking.status.toUpperCase()}</Badge>
      </div>
      <p className="text-sm text-gray-700 mb-4">Purpose: {booking.purpose}</p>
      {showCancel && (
        <button
          onClick={() => cancelBooking(booking.id)}
          className="text-red-600 hover:text-red-800 text-sm font-medium border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
        >
          Cancel Booking
        </button>
      )}
    </div>
  );

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          <div className="flex items-center gap-4 mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, {currentUser?.name}</h1>
            {currentUser && (
              <span className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium">
                {ROLE_LABELS[currentUser.role]}
              </span>
            )}
          </div>

          {currentUser && (currentUser.role === 'facility_staff' || currentUser.role === 'administrator') && pendingApprovalsCount > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8 flex justify-between items-center">
              <div>
                <h3 className="text-amber-800 font-medium">Pending Approvals</h3>
                <p className="text-amber-700 text-sm">There are {pendingApprovalsCount} booking requests waiting for your review.</p>
              </div>
              <Link href="/admin" className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700">
                Review Requests
              </Link>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-500 text-sm font-medium">Active Bookings</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{activeBookings.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-500 text-sm font-medium">Pending Requests</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{pendingBookings.length}</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-gray-500 text-sm font-medium">Total Bookings</h3>
              <p className="text-3xl font-bold text-gray-900 mt-2">{userBookings.length}</p>
            </div>
          </div>

          <div className="mb-6 border-b border-gray-200">
            <nav className="flex space-x-8">
              {['active', 'pending', 'past'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`pb-4 px-1 border-b-2 font-medium text-sm capitalize ${
                    activeTab === tab
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab} {tab === 'past' ? 'History' : tab === 'pending' ? 'Requests' : 'Bookings'}
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-4">
            {activeTab === 'active' && (
              activeBookings.length > 0 
                ? activeBookings.map(b => renderBookingCard(b, true))
                : <p className="text-gray-500 text-center py-8">No active bookings found.</p>
            )}
            {activeTab === 'pending' && (
              pendingBookings.length > 0 
                ? pendingBookings.map(b => renderBookingCard(b, true))
                : <p className="text-gray-500 text-center py-8">No pending requests found.</p>
            )}
            {activeTab === 'past' && (
              pastBookings.length > 0 
                ? pastBookings.map(b => renderBookingCard(b, false))
                : <p className="text-gray-500 text-center py-8">No past booking history found.</p>
            )}
          </div>

        </main>
      </div>
    </ProtectedRoute>
  );
}
