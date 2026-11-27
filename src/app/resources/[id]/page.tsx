'use client';

import { useState } from 'react';
import { useApp } from '@/lib/store';
import { useParams, useRouter } from 'next/navigation';
import { Header } from '@/components/Header';
import { Badge, getResourceStatusBadgeVariant } from '@/components/Badge';
import { DatePicker } from '@/components/DatePicker';
import { TimeSlotGrid } from '@/components/TimeSlotGrid';
import { BookingForm } from '@/components/BookingForm';
import { RESOURCE_TYPE_LABELS } from '@/lib/types';
import { ArrowLeft, MapPin, Users } from 'lucide-react';
import Link from 'next/link';

import ProtectedRoute from '@/components/ProtectedRoute';

export default function ResourceDetailPage() {
  const { id } = useParams();
  const { resources } = useApp();
  const resource = resources.find(r => r.id === id);
  
  const today = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState<string>(today);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  if (!resource) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <div className="max-w-3xl mx-auto py-16 px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Resource not found</h2>
            <Link href="/resources" className="text-indigo-600 hover:underline">← Back to Resources</Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 pb-12">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          
          <Link href="/resources" className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft size={16} className="mr-2" /> Back to Catalog
          </Link>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-8">
            <div className="p-8">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{resource.name}</h1>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="info">{RESOURCE_TYPE_LABELS[resource.type]}</Badge>
                    <Badge variant={getResourceStatusBadgeVariant(resource.status)}>
                      {resource.status.replace('_', ' ').toUpperCase()}
                    </Badge>
                    {resource.requiresApproval && <Badge variant="warning">Requires Approval</Badge>}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div className="space-y-4 text-gray-600">
                  <div className="flex items-center gap-3">
                    <MapPin size={20} className="text-gray-400" />
                    <span>{resource.building} — {resource.location}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users size={20} className="text-gray-400" />
                    <span>Capacity: {resource.capacity} people</span>
                  </div>
                  <p className="mt-4 text-gray-700 leading-relaxed">{resource.description}</p>
                </div>

                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Available Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {resource.features.map(f => (
                      <span key={f} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {resource.status === 'under_maintenance' ? (
            <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
              <h3 className="text-red-800 font-medium text-lg">Unavailable</h3>
              <p className="text-red-700 mt-1">This resource is currently under maintenance and cannot be booked.</p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Check Availability & Book</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                  <h3 className="font-medium text-gray-900 mb-4">Select Date</h3>
                  <DatePicker 
                    selectedDate={selectedDate} 
                    onDateSelect={setSelectedDate}
                    minDate={today}
                  />
                </div>
                <div className="lg:col-span-2">
                  <h3 className="font-medium text-gray-900 mb-4">Select Time Slot</h3>
                  <TimeSlotGrid
                    resourceId={resource.id}
                    selectedDate={selectedDate}
                    selectedSlot={selectedSlot}
                    onSlotSelect={setSelectedSlot}
                  />
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  disabled={!selectedSlot}
                  onClick={() => setIsBookingModalOpen(true)}
                  className={`px-8 py-3 rounded-lg font-semibold shadow-sm transition-all ${
                    selectedSlot 
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Book This Resource
                </button>
              </div>
            </div>
          )}

          <BookingForm
            isOpen={isBookingModalOpen}
            onClose={() => setIsBookingModalOpen(false)}
            resource={resource}
            selectedDate={selectedDate}
            selectedSlot={selectedSlot!}
          />

        </main>
      </div>
    </ProtectedRoute>
  );
}
