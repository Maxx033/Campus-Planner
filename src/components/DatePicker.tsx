"use client";

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn, getDaysInMonth, getMonthName, isPastDate, getDateString } from '@/lib/utils';

interface DatePickerProps {
  selectedDate: string;
  onDateSelect: (date: string) => void;
  minDate?: string;
}

export function DatePicker({ selectedDate, onDateSelect, minDate = getDateString(new Date()) }: DatePickerProps) {
  const initialDate = selectedDate ? new Date(selectedDate) : new Date();
  const [currentMonth, setCurrentMonth] = useState(initialDate.getMonth());
  const [currentYear, setCurrentYear] = useState(initialDate.getFullYear());

  useEffect(() => {
    if (selectedDate) {
      const d = new Date(selectedDate);
      setCurrentMonth(d.getMonth());
      setCurrentYear(d.getFullYear());
    }
  }, [selectedDate]);

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDateClick = (day: number) => {
    const d = new Date(currentYear, currentMonth, day);
    const dateStr = getDateString(d);
    
    // Only allow selection if not past date relative to minDate (assuming minDate is today or later)
    if (!isPastDate(dateStr) || dateStr === minDate) {
      onDateSelect(dateStr);
    }
  };

  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const todayStr = getDateString(new Date());

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevMonth}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <span className="font-medium text-gray-900">
          {getMonthName(currentMonth)} {currentYear}
        </span>
        <button
          onClick={handleNextMonth}
          className="p-1 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {days.map(day => (
          <div key={day} className="text-center text-xs font-medium text-gray-500 py-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayOfMonth }).map((_, i) => (
          <div key={`empty-${i}`} className="p-2" />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const dateObj = new Date(currentYear, currentMonth, day);
          const dateStr = getDateString(dateObj);
          const isSelected = selectedDate === dateStr;
          const isTodayDate = todayStr === dateStr;
          // allow today to be selected
          const past = isPastDate(dateStr) && dateStr !== minDate && dateStr !== todayStr; 

          return (
            <button
              key={day}
              onClick={() => handleDateClick(day)}
              disabled={past}
              className={cn(
                "w-full aspect-square flex items-center justify-center text-sm rounded-full transition-colors",
                isSelected && "bg-brand-600 text-white font-medium",
                !isSelected && !past && "hover:bg-brand-50 text-gray-700",
                !isSelected && past && "text-gray-300 cursor-not-allowed",
                isTodayDate && !isSelected && "ring-2 ring-brand-400"
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
