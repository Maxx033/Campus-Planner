"use client";

import React from 'react';
import { TIME_SLOTS } from '@/lib/data';
import { useApp } from '@/lib/store';
import { Clock, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimeSlotGridProps {
  resourceId: string;
  selectedDate: string;
  selectedSlot: string | null;
  onSlotSelect: (slotId: string) => void;
}

export function TimeSlotGrid({ resourceId, selectedDate, selectedSlot, onSlotSelect }: TimeSlotGridProps) {
  const { isSlotBooked } = useApp();

  if (!selectedDate) {
    return (
      <div className="text-center p-8 bg-gray-50 rounded-xl border border-gray-200 border-dashed">
        <p className="text-gray-500">Please select a date to view available time slots.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {TIME_SLOTS.map((slot) => {
        const booked = isSlotBooked(resourceId, selectedDate, slot.id);
        const selected = selectedSlot === slot.id;

        return (
          <button
            key={slot.id}
            disabled={booked}
            onClick={() => onSlotSelect(slot.id)}
            className={cn(
              "flex items-center justify-between p-4 rounded-xl border text-left transition-all",
              booked && "bg-gray-50 border-gray-200 opacity-75 cursor-not-allowed",
              selected && "bg-brand-600 border-brand-600 text-white shadow-md",
              !booked && !selected && "bg-white border-gray-200 hover:border-brand-400 hover:shadow-sm cursor-pointer"
            )}
          >
            <div className="flex items-center space-x-3">
              <Clock className={cn("w-5 h-5", selected ? "text-brand-100" : (booked ? "text-gray-400" : "text-gray-500"))} />
              <span className={cn("font-medium", selected ? "text-white" : (booked ? "text-gray-500" : "text-gray-900"))}>
                {slot.label}
              </span>
            </div>
            {booked && (
              <span className="text-xs font-semibold bg-gray-200 text-gray-700 px-2 py-1 rounded-full">
                Booked
              </span>
            )}
            {selected && (
              <Check className="w-5 h-5 text-white" />
            )}
          </button>
        );
      })}
    </div>
  );
}
