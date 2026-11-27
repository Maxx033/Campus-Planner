"use client";

import React from 'react';

interface DonutChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
  centerLabel?: string;
  centerValue?: string | number;
}

export function DonutChart({ data, size = 200, centerLabel, centerValue }: DonutChartProps) {
  const total = data.reduce((acc, curr) => acc + curr.value, 0);
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  
  let currentOffset = 0;

  return (
    <div className="flex flex-col items-center">
      <svg 
        width={size} 
        height={size} 
        viewBox="0 0 100 100" 
        className="transform -rotate-90 overflow-visible"
      >
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="transparent"
          stroke="#f3f4f6"
          strokeWidth="12"
        />
        
        {data.map((item, index) => {
          if (item.value === 0) return null;
          
          const percentage = item.value / (total || 1);
          const strokeDasharray = `${percentage * circumference} ${circumference}`;
          const strokeDashoffset = -currentOffset;
          
          currentOffset += percentage * circumference;

          return (
            <circle
              key={index}
              cx="50"
              cy="50"
              r={radius}
              fill="transparent"
              stroke={item.color}
              strokeWidth="12"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out hover:opacity-80 cursor-pointer"
            >
              <title>{item.label}: {item.value}</title>
            </circle>
          );
        })}

        {(centerLabel || centerValue !== undefined) && (
          <g className="transform rotate-90 origin-center text-center">
            {centerValue !== undefined && (
              <text 
                x="50" 
                y="48" 
                textAnchor="middle" 
                alignmentBaseline="middle" 
                className="text-lg font-bold fill-gray-900"
              >
                {centerValue}
              </text>
            )}
            {centerLabel && (
              <text 
                x="50" 
                y="58" 
                textAnchor="middle" 
                alignmentBaseline="middle" 
                className="text-[8px] font-medium fill-gray-500 uppercase tracking-wider"
              >
                {centerLabel}
              </text>
            )}
          </g>
        )}
      </svg>

      <div className="mt-6 w-full grid grid-cols-2 gap-3 px-4">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 text-sm">
            <span 
              className="w-3 h-3 rounded-full shrink-0" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-gray-600 truncate">{item.label}</span>
            <span className="ml-auto font-medium text-gray-900">{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
