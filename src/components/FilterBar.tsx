"use client";

import React from 'react';
import { Search } from 'lucide-react';
import { ResourceType, RESOURCE_TYPE_LABELS } from '@/lib/types';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedType: ResourceType | 'all';
  onTypeChange: (type: ResourceType | 'all') => void;
  minCapacity: number;
  onCapacityChange: (cap: number) => void;
  showAvailableOnly: boolean;
  onAvailabilityChange: (val: boolean) => void;
}

export function FilterBar({
  searchQuery, onSearchChange,
  selectedType, onTypeChange,
  minCapacity, onCapacityChange,
  showAvailableOnly, onAvailabilityChange
}: FilterBarProps) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 space-y-4 mb-6">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search resources by name, building, or location..."
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
        />
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onTypeChange('all')}
            className={cn(
              "px-3 py-1.5 rounded-full text-sm font-medium transition-colors border",
              selectedType === 'all' 
                ? "bg-brand-600 text-white border-brand-600" 
                : "bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
            )}
          >
            All
          </button>
          {(Object.entries(RESOURCE_TYPE_LABELS) as [ResourceType, string][]).map(([type, label]) => (
            <button
              key={type}
              onClick={() => onTypeChange(type)}
              className={cn(
                "px-3 py-1.5 rounded-full text-sm font-medium transition-colors border",
                selectedType === type 
                  ? "bg-brand-600 text-white border-brand-600" 
                  : "bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <label htmlFor="capacity" className="text-sm font-medium text-gray-700">Min Capacity:</label>
            <input
              id="capacity"
              type="number"
              min="0"
              value={minCapacity}
              onChange={(e) => onCapacityChange(Number(e.target.value) || 0)}
              className="w-20 px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-500 focus:border-brand-500 sm:text-sm"
            />
          </div>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={showAvailableOnly}
              onChange={(e) => onAvailabilityChange(e.target.checked)}
              className="h-4 w-4 text-brand-600 focus:ring-brand-500 border-gray-300 rounded"
            />
            <span className="text-sm font-medium text-gray-700">Available Only</span>
          </label>
        </div>
      </div>
    </div>
  );
}
