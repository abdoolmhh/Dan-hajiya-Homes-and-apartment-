
'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsersCog, faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons';
import { employeesMockData, Employee, AttendanceRecord, mockAttendanceData } from '@/lib/mock-data';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { isToday, parseISO } from 'date-fns';

const getDailyAttendanceStatus = (employeeId: string, attendanceLog: AttendanceRecord[]): { colorClass: string; label: string } => {
  const today = new Date();
  const todaysRecord = attendanceLog.find(
    record => record.employeeId === employeeId && isToday(record.timestamp)
  );

  if (todaysRecord) {
    return { colorClass: 'bg-green-500', label: 'Present Today' };
  }
  return { colorClass: 'bg-red-500', label: 'Absent Today' };
};

export default function StaffStatusPanel() {
  const [dailyAttendance, setDailyAttendance] = useState<AttendanceRecord[]>(mockAttendanceData);

  useEffect(() => {
    const storedAttendance = localStorage.getItem('danmamaAttendance');
    if (storedAttendance) {
      const parsedRecords: AttendanceRecord[] = JSON.parse(storedAttendance).map((rec: any) => ({
        ...rec,
        timestamp: parseISO(rec.timestamp) // Ensure timestamp is a Date object
      }));
      setDailyAttendance(parsedRecords);
    }
    // If nothing in local storage, it defaults to mockAttendanceData, which is fine for this mock.
  }, []);

  const activeStaff = useMemo(() => {
    return employeesMockData.filter(emp => emp.status === 'Active');
  }, []);

  return (
    <Card className="shadow-lg h-full flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-semibold flex items-center">
          <FontAwesomeIcon icon={faUsersCog} className="mr-2 text-primary" />
          Today's Attendance
        </CardTitle>
        <CardDescription className="text-xs">Quick overview of staff daily presence.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-3 sm:p-4">
        {activeStaff.length > 0 ? (
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex space-x-3 pb-2">
              {activeStaff.map(staff => {
                const attendanceStatus = getDailyAttendanceStatus(staff.id, dailyAttendance);
                return (
                  <TooltipProvider key={staff.id} delayDuration={50}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex flex-col items-center space-y-1 w-16 text-center shrink-0 cursor-default">
                          <Avatar className="h-10 w-10 relative ring-1 ring-border">
                            <AvatarImage src={staff.avatar} alt={staff.name} data-ai-hint="staff avatar"/>
                            <AvatarFallback>{staff.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            <span className={`absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full ring-2 ring-background ${attendanceStatus.colorClass}`} />
                          </Avatar>
                          <p className="text-xs font-medium truncate w-full text-foreground" title={staff.name}>{staff.name.split(' ')[0]}</p>
                          <p className="text-[10px] text-muted-foreground truncate w-full">{staff.role.split(' ')[0]}</p>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="text-xs p-2">
                        <p className="font-semibold">{staff.name}</p>
                        <p>{staff.role} - {staff.department}</p>
                        <p>Status: <span style={{color: attendanceStatus.colorClass.replace('bg-', 'text-')}}>{attendanceStatus.label}</span></p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                );
              })}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">No active staff data available.</p>
        )}
      </CardContent>
      <div className="p-3 border-t mt-auto">
         <Link href="/dashboard/ceo/attendance" passHref>
             <Button variant="outline" size="sm" className="w-full text-xs">
                <FontAwesomeIcon icon={faExternalLinkAlt} className="mr-1.5 h-3 w-3" /> View Full Attendance
            </Button>
         </Link>
       </div>
    </Card>
  );
}
