
'use client';

import React from 'react';
import { employeesMockData } from '@/lib/mock-data'; // Assuming employee data is here
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ScrollArea } from '@/components/ui/scroll-area'; // Import ScrollArea

interface DepartmentStaffListProps {
    department: string; // e.g., 'it', 'legal', 'marketing'
}

// Map department slugs to full names used in mock data
const departmentNameMap: Record<string, string> = {
    it: 'IT',
    legal: 'Legal',
    marketing: 'Marketing',
};

export default function DepartmentStaffList({ department }: DepartmentStaffListProps) {
    const departmentFullName = departmentNameMap[department];
    const staffInDepartment = employeesMockData.filter(
        emp => emp.department === departmentFullName && emp.status === 'Active'
    );

    if (staffInDepartment.length === 0) {
        return <p className="text-xs text-muted-foreground px-1 italic">No active staff found.</p>;
    }

    return (
        <ScrollArea className="h-full"> {/* Added ScrollArea for better handling of long lists */}
            <ul className="space-y-2 pr-2"> {/* Added padding-right for scrollbar */}
                {staffInDepartment.map(staff => (
                    <li key={staff.id}>
                        <TooltipProvider delayDuration={100}>
                        <Tooltip>
                            <TooltipTrigger asChild>
                            <div className="flex items-center gap-2 p-1 rounded hover:bg-sidebar-accent cursor-default">
                                    <Avatar className="h-6 w-6">
                                        <AvatarImage src={staff.avatar} alt={staff.name} />
                                        <AvatarFallback className="text-xs">
                                            {staff.name.split(' ').map(n => n[0]).join('')}
                                        </AvatarFallback>
                                    </Avatar>
                                    <span className="text-sm truncate">{staff.name}</span>
                            </div>
                            </TooltipTrigger>
                            <TooltipContent side="right" className="bg-popover text-popover-foreground border max-w-xs">
                                <p className="font-semibold">{staff.name}</p>
                                <p className="text-xs text-muted-foreground">{staff.role}</p>
                                {staff.responsibilities && staff.responsibilities.length > 0 && (
                                    <div className="mt-1 pt-1 border-t border-border">
                                        <p className="text-xs font-medium text-muted-foreground mb-0.5">Responsibilities:</p>
                                        <ul className="list-disc list-inside space-y-0.5">
                                            {staff.responsibilities.map((resp, index) => (
                                                <li key={index} className="text-xs text-muted-foreground">{resp}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </TooltipContent>
                        </Tooltip>
                        </TooltipProvider>
                    </li>
                ))}
            </ul>
        </ScrollArea>
    );
}

