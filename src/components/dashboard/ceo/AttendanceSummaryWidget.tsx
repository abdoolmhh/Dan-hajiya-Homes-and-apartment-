
'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { mockAttendanceData, employeesMockData } from '@/lib/mock-data';
import { format, parseISO, isToday } from 'date-fns';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUsers, faUserCheck, faUserSlash } from '@fortawesome/free-solid-svg-icons';

export default function AttendanceSummaryWidget() {
    const [attendanceRecords, setAttendanceRecords] = useState(mockAttendanceData);

     useEffect(() => {
        const storedAttendance = localStorage.getItem('danmamaAttendance');
        if (storedAttendance) {
            const parsedRecords = JSON.parse(storedAttendance).map((rec: any) => ({
                ...rec,
                timestamp: parseISO(rec.timestamp) 
            }));
            
            const existingIds = new Set(attendanceRecords.map(r => r.id));
            const newRecords = parsedRecords.filter(r => !existingIds.has(r.id));
            if (newRecords.length > 0) {
                setAttendanceRecords(prevRecords => [...prevRecords, ...newRecords]);
            } else if (attendanceRecords.length === 0 && parsedRecords.length > 0) {
                setAttendanceRecords(parsedRecords);
            }
        }
    }, []);

    const todayAttendance = useMemo(() => {
        return attendanceRecords.filter(record => isToday(record.timestamp));
    }, [attendanceRecords]);

    const presentCount = todayAttendance.length;
    const totalActiveStaff = employeesMockData.filter(emp => emp.status === 'Active').length;
    const absentCount = totalActiveStaff - presentCount;

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between p-2 border-b">
                <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faUserCheck} className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Present:</span>
                </div>
                <span className="text-sm font-semibold">{presentCount}</span>
            </div>
            <div className="flex items-center justify-between p-2 border-b">
                 <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faUserSlash} className="h-4 w-4 text-red-500" />
                    <span className="text-sm">Absent:</span>
                </div>
                <span className="text-sm font-semibold">{absentCount > 0 ? absentCount : 0}</span>
            </div>
            <div className="flex items-center justify-between p-2">
                <div className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faUsers} className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Total Active:</span>
                </div>
                <span className="text-sm font-semibold">{totalActiveStaff}</span>
            </div>
            {todayAttendance.slice(0,3).map(record => (
                 <div key={record.id} className="text-xs p-1 bg-muted/50 rounded">
                     {record.employeeName} - <span className="text-muted-foreground">{format(record.timestamp, 'p')}</span>
                 </div>
            ))}
        </div>
    );
}
