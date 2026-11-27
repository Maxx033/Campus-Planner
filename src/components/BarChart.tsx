"use client";

import React from 'react';

interface BarChartProps {
  data: { label: string; value: number; color: string }[];
  maxValue?: number;
}

export function BarChart({ data, maxValue }: BarChartProps) {
  const max = maxValue || Math.max(...data.map(d => d.value), 1);
  const barHeight = 28;
  const gap = 12;
  const totalHeight = data.length * (barHeight + gap);

  return (
    <div className="w-full">
      <svg className="w-full h-auto overflow-visible" viewBox={`0 0 400 ${totalHeight}`} preserveAspectRatio="xMidYMid meet">
        {data.map((item, index) => {
          const y = index * (barHeight + gap);
          // Allow up to 100% width. Reserve some space for labels. 
          // We'll use 150px for left labels, 200px for bar area, 50px for right values.
          const leftLabelWidth = 140;
          const barAreaWidth = 210;
          
          const barWidth = Math.max((item.value / max) * barAreaWidth, 2);

          return (
            <g key={index} className="transition-all duration-500 ease-out">
              <text 
                x={leftLabelWidth - 10} 
                y={y + barHeight / 2} 
                alignmentBaseline="middle" 
                textAnchor="end"
                className="text-xs fill-gray-600 font-medium"
              >
                {item.label}
              </text>
              
              <rect
                x={leftLabelWidth}
                y={y}
                width={barAreaWidth}
                height={barHeight}
                className="fill-gray-100 rx-2"
                rx={4}
              />
              
              <rect
                x={leftLabelWidth}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={item.color}
                className="transition-all duration-1000 ease-out"
                rx={4}
              />
              
              <text
                x={leftLabelWidth + barWidth + 10}
                y={y + barHeight / 2}
                alignmentBaseline="middle"
                className="text-xs fill-gray-900 font-bold"
              >
                {item.value}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
