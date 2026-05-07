import React from 'react';
import { cn } from '@/lib/utils';

interface ChartWrapperProps {
  children: React.ReactNode;
  className?: string;
  height?: string; // e.g., 'h-[300px]'
}

export default function ChartWrapper({ children, className, height = 'h-[300px]' }: ChartWrapperProps) {
  return (
    <div className={cn('relative', height, className)}>
      {children}
    </div>
  );
}
