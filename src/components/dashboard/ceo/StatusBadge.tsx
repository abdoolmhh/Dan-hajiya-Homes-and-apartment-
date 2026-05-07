import React from 'react';
import { cn } from '@/lib/utils';
import type { AgentStatus } from '@/lib/mock-data'; // Assuming AgentStatus is defined here

interface StatusBadgeProps {
  status: AgentStatus;
  showLabel?: boolean;
  className?: string;
}

const statusConfig: Record<AgentStatus, { color: string; label: string }> = {
  Online: { color: 'bg-green-500', label: 'Online' },
  Offline: { color: 'bg-gray-500', label: 'Offline' },
  Busy: { color: 'bg-yellow-500', label: 'Busy' },
};

export default function StatusBadge({ status, showLabel = true, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <div className={cn("flex items-center text-xs", className)}>
      <span className={`mr-1.5 h-2 w-2 rounded-full ${config.color}`} />
      {showLabel && <span>{config.label}</span>}
    </div>
  );
}
