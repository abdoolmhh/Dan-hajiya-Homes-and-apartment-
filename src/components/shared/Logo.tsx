
'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'white';
  isCollapsed?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

/**
 * Reusable SVG Logo for Danhajiya Home and Apartment LTD
 */
export function Logo({ 
  className, 
  variant = 'default', 
  isCollapsed = false,
  size = 'md'
}: LogoProps) {
  const primaryColor = variant === 'white' ? '#FFFFFF' : '#FF4500'; // Brand Orange
  const textColor = variant === 'white' ? '#FFFFFF' : '#111827'; // Dark Gray
  
  const sizeMap = {
    sm: 'h-6',
    md: 'h-10',
    lg: 'h-14',
    xl: 'h-20'
  };

  return (
    <div className={cn("flex items-center gap-2.5 select-none", className, sizeMap[size])}>
      {/* SVG Icon */}
      <svg 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto shrink-0"
      >
        {/* House / Building Silhouette */}
        <path 
          d="M50 12L12 45V88H88V45L50 12Z" 
          stroke={primaryColor} 
          strokeWidth="6" 
          strokeLinejoin="round" 
        />
        {/* Stylized Arch / Doorway */}
        <path 
          d="M32 50C32 40 40 32 50 32C60 32 68 40 68 50V88H32V50Z" 
          fill={primaryColor} 
        />
        {/* Smart Core / Center Detail */}
        <rect x="46" y="70" width="8" height="18" fill={variant === 'white' ? '#111827' : 'white'} />
      </svg>

      {/* Text Branding */}
      {!isCollapsed && (
        <div className="flex flex-col justify-center leading-none">
          <span 
            className="text-2xl font-black tracking-tighter" 
            style={{ color: textColor }}
          >
            DANHAJIYA
          </span>
          <span 
            className="text-[7.5px] font-bold tracking-[0.25em] uppercase opacity-80" 
            style={{ color: textColor }}
          >
            Home & Apartment LTD
          </span>
        </div>
      )}
    </div>
  );
}
