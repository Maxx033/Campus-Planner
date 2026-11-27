"use client";

import React, { useState } from 'react';
import { Modal } from './Modal';
import { Resource } from '@/lib/types';
import { useApp } from '@/lib/store';
import { TIME_SLOTS } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { AlertCircle } from 'lucide-react';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
  resource: Resource;
  selectedDate: string;
  selectedSlot: string;
}

export function BookingForm({ isOpen, onClose, resource, selectedDate, selectedSlot }: BookingFormProps) {
  const { createBooking, addToast } = useApp();
  const [purpose, setPurpose] = useState('');
  const [attendees, setAttendees] = useState(1);

  const slotInfo = TIME_SLOTS.find(s => s.id === selectedSlot);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!purpose.trim()) {
      addToast('error', 'Purpose is required');
      return;
    }
    
    if (attendees < 1 || attendees > resource.capacity) {
      addToast('error', `Attendees must be between 1 and ${resource.capacity}`);
      return;
    }

    createBooking({
      resourceId: resource.id,
      date: selectedDate,
      timeSlotId: selectedSlot,
      purpose,
      attendees
    });

    setPurpose('');
    setAttendees(1);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Complete Booking">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-gray-50 p-4 rounded-lg space-y-2 mb-6">
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Resource</span>
            <span className="font-medium text-gray-900">{resource.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Date</span>
            <span className="font-medium text-gray-900">{formatDate(selectedDate)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">Time</span>
            <span className="font-medium text-gray-900">{slotInfo?.label}</span>
          </div>
        </div>

        <div>
          <label htmlFor="purpose" className="block text-sm font-medium text-gray-700 mb-1">
            Event Name / Purpose *
          </label>
          <input
            id="purpose"
            type="text"
            required
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
            placeholder="e.g., Weekly Team Meeting"
          />
        </div>

        <div>
          <label htmlFor="attendees" className="block text-sm font-medium text-gray-700 mb-1">
            Expected Attendees * (Max: {resource.capacity})
          </label>
          <input
            id="attendees"
            type="number"
            required
            min={1}
            max={resource.capacity}
            value={attendees}
            onChange={(e) => setAttendees(Number(e.target.value))}
            className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
          />
        </div>

        <div className={`p-4 rounded-md flex items-start gap-3 ${resource.requiresApproval ? 'bg-amber-50 text-amber-800' : 'bg-blue-50 text-blue-800'}`}>
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm">
            {resource.requiresApproval 
              ? 'This booking requires admin approval. You will be notified once it is reviewed.'
              : 'This booking will be auto-approved and confirmed immediately.'}
          </p>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500"
          >
            Submit Booking
          </button>
        </div>
      </form>
    </Modal>
  );
}
