"use client";

import React from 'react';
import { Resource } from '@/lib/types';
import { RESOURCE_TYPE_LABELS } from '@/lib/types';
import { Badge, getResourceStatusBadgeVariant } from './Badge';
import { BookOpen, Monitor, Presentation, Trophy, Camera, MapPin, Users, Mic } from 'lucide-react';

interface ResourceCardProps {
  resource: Resource;
  onClick?: () => void;
}

export function ResourceCard({ resource, onClick }: ResourceCardProps) {
  const getIconAndColor = (type: Resource['type']) => {
    switch (type) {
      case 'classroom': return { icon: BookOpen, bgColor: 'bg-indigo-100', color: 'text-indigo-600' };
      case 'computer_lab': return { icon: Monitor, bgColor: 'bg-emerald-100', color: 'text-emerald-600' };
      case 'seminar_hall': return { icon: Presentation, bgColor: 'bg-purple-100', color: 'text-purple-600' };
      case 'sports_ground': return { icon: Trophy, bgColor: 'bg-orange-100', color: 'text-orange-600' };
      case 'portable_equipment': return { icon: Camera, bgColor: 'bg-teal-100', color: 'text-teal-600' };
      case 'auditorium': return { icon: Mic, bgColor: 'bg-rose-100', color: 'text-rose-600' };
      default: return { icon: BookOpen, bgColor: 'bg-gray-100', color: 'text-gray-600' };
    }
  };

  const { icon: Icon, bgColor, color } = getIconAndColor(resource.type);

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-2xl border border-gray-100/80 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col h-full relative group"
    >
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className={`p-8 flex justify-center items-center ${bgColor} relative overflow-hidden`}>
        {/* Background icon blur */}
        <Icon className={`absolute -right-4 -bottom-4 w-32 h-32 opacity-10 ${color}`} />
        <Icon className={`w-14 h-14 ${color} relative z-10`} />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-bold text-xl text-gray-900 truncate pr-2 group-hover:text-indigo-600 transition-colors" title={resource.name}>
            {resource.name}
          </h3>
          <Badge variant={getResourceStatusBadgeVariant(resource.status)}>
            {resource.status.replace('_', ' ')}
          </Badge>
        </div>
        
        <p className="text-sm font-medium text-gray-500 mb-6">{RESOURCE_TYPE_LABELS[resource.type]}</p>
        
        <div className="space-y-3 mb-6 flex-grow">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-3 text-gray-400 shrink-0" />
            <span className="truncate">{resource.building}, {resource.location}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Users className="w-4 h-4 mr-3 text-gray-400 shrink-0" />
            <span>{resource.capacity} capacity</span>
          </div>
        </div>

        {resource.features.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto pt-5 border-t border-gray-100">
            {resource.features.slice(0, 3).map((feature, idx) => (
              <span key={idx} className="inline-block bg-gray-50 text-gray-600 text-xs px-2.5 py-1.5 rounded-md font-medium border border-gray-100">
                {feature}
              </span>
            ))}
            {resource.features.length > 3 && (
              <span className="inline-block bg-gray-50 text-gray-500 text-xs px-2.5 py-1.5 rounded-md font-medium border border-gray-100">
                +{resource.features.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
