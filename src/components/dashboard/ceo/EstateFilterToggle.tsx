
'use client';

import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter } from '@fortawesome/free-solid-svg-icons';
import { Label } from '@/components/ui/label';

interface EstateFilterToggleProps {
  estates: string[];
  selectedEstate: string | 'all';
  onFilterChange: (estate: string | 'all') => void;
}

export default function EstateFilterToggle({ estates, selectedEstate, onFilterChange }: EstateFilterToggleProps) {
  return (
    <div className="flex items-center gap-2">
      {/* Optional: Add a label for clarity on smaller screens if needed */}
      {/* <Label htmlFor="estate-filter" className="text-sm text-muted-foreground hidden sm:block">View by Estate:</Label> */}
      <Select value={selectedEstate} onValueChange={onFilterChange}>
        <SelectTrigger id="estate-filter" className="w-full sm:w-[180px] md:w-[220px] h-9 text-sm focus:ring-primary border-input">
           <FontAwesomeIcon icon={faFilter} className="h-3.5 w-3.5 text-muted-foreground mr-1.5 -ml-0.5" />
          <SelectValue placeholder="All Estates" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Estates</SelectItem>
          {estates.map(estate => (
            <SelectItem key={estate} value={estate}>
              {estate}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
