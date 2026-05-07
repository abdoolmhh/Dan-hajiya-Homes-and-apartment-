
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from '@/components/ui/input';
import { DatePickerWithRange } from '@/components/ui/date-range-picker'; // Assume this component exists
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilter, faCalendarDays, faUsers, faChartBar } from "@fortawesome/free-solid-svg-icons";
import { mockAttendanceData, employeesMockData, AttendanceRecord } from '@/lib/mock-data';
import { format, parseISO, isWithinInterval, startOfDay, endOfDay, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear } from 'date-fns';
import type { DateRange } from 'react-day-picker';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale,
  ChartOptions,
} from 'chart.js';
import 'chartjs-adapter-date-fns';
import { Label } from '@/components/ui/label'; // Import Label component

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TimeScale
);


const initialDateRange: DateRange = {
    from: startOfDay(new Date()),
    to: endOfDay(new Date()),
};


export default function AttendanceManagementPage() {
    const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(mockAttendanceData);
    const [filterDepartment, setFilterDepartment] = useState<string>('all');
    const [filterEmployeeId, setFilterEmployeeId] = useState<string>('all');
    const [dateRange, setDateRange] = useState<DateRange | undefined>(initialDateRange);
    const [searchTerm, setSearchTerm] = useState('');

    // Populate attendance from localStorage on mount (if any)
    useEffect(() => {
        const storedAttendance = localStorage.getItem('danmamaAttendance');
        if (storedAttendance) {
            const parsedRecords: AttendanceRecord[] = JSON.parse(storedAttendance).map((rec: any) => ({
                ...rec,
                timestamp: parseISO(rec.timestamp) // Ensure timestamp is a Date object
            }));
            setAttendanceRecords(prevRecords => {
                 // Simple merge: Add new records, avoid duplicates by ID
                const existingIds = new Set(prevRecords.map(r => r.id));
                const newRecords = parsedRecords.filter(r => !existingIds.has(r.id));
                return [...prevRecords, ...newRecords];
            });
        }
    }, []);


    const departments = ['all', ...new Set(employeesMockData.map(emp => emp.department))];
    const employees = ['all', ...employeesMockData.filter(emp => filterDepartment === 'all' || emp.department === filterDepartment).map(emp => ({ id: emp.id, name: emp.name }))];


    const filteredRecords = useMemo(() => {
        return attendanceRecords.filter(record => {
            const matchesDepartment = filterDepartment === 'all' || record.department === filterDepartment;
            const matchesEmployee = filterEmployeeId === 'all' || record.employeeId === filterEmployeeId;
            const matchesSearch = searchTerm === '' || record.employeeName.toLowerCase().includes(searchTerm.toLowerCase());

            let matchesDate = true;
            if (dateRange?.from && dateRange?.to) {
                matchesDate = isWithinInterval(record.timestamp, { start: startOfDay(dateRange.from), end: endOfDay(dateRange.to) });
            } else if (dateRange?.from) {
                matchesDate = isWithinInterval(record.timestamp, { start: startOfDay(dateRange.from), end: endOfDay(dateRange.from) });
            }
            return matchesDepartment && matchesEmployee && matchesDate && matchesSearch;
        }).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
    }, [attendanceRecords, filterDepartment, filterEmployeeId, dateRange, searchTerm]);


    const dailyAttendanceCounts = useMemo(() => {
        const counts: { [date: string]: number } = {};
        filteredRecords.forEach(record => {
            const dateStr = format(record.timestamp, 'yyyy-MM-dd');
            counts[dateStr] = (counts[dateStr] || 0) + 1;
        });
        return Object.entries(counts)
            .map(([date, count]) => ({ date, count }))
            .sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [filteredRecords]);

    const attendanceByEmployee = useMemo(() => {
        const counts: { [name: string]: number } = {};
        filteredRecords.forEach(record => {
            counts[record.employeeName] = (counts[record.employeeName] || 0) + 1;
        });
        return Object.entries(counts)
            .map(([name, count]) => ({ name, count }))
            .sort((a,b) => b.count - a.count)
            .slice(0, 10); // Top 10
    }, [filteredRecords]);


    const lineChartData = {
        labels: dailyAttendanceCounts.map(d => d.date),
        datasets: [{
            label: 'Daily Attendance Count',
            data: dailyAttendanceCounts.map(d => d.count),
            borderColor: 'hsl(var(--primary))',
            backgroundColor: 'hsla(var(--primary-hsl), 0.2)',
            fill: true,
            tension: 0.1,
        }],
    };

    const barChartData = {
        labels: attendanceByEmployee.map(e => e.name),
        datasets: [{
            label: 'Attendance Count by Employee',
            data: attendanceByEmployee.map(e => e.count),
            backgroundColor: 'hsl(var(--chart-2))',
            borderColor: 'hsl(var(--chart-2))',
            borderWidth: 1,
        }],
    };

    const chartOptions: ChartOptions<'line' | 'bar'> = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: true, labels: {color: 'hsl(var(--foreground))'} }, tooltip: { enabled: true } },
        scales: {
            x: { ticks: { color: 'hsl(var(--muted-foreground))' }, grid: { color: 'hsl(var(--border))' } },
            y: { ticks: { color: 'hsl(var(--muted-foreground))', stepSize: 1 }, grid: { color: 'hsl(var(--border))' }, beginAtZero: true }
        }
    };


    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Staff Attendance Records</CardTitle>
                    <CardDescription>View and filter staff attendance logs.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
                        <div>
                            <Label htmlFor="date-range">Date Range</Label>
                            <DatePickerWithRange date={dateRange} onDateChange={setDateRange} className="w-full" />
                        </div>
                        <div>
                            <Label htmlFor="department-filter">Department</Label>
                            <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                                <SelectTrigger id="department-filter"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {departments.map(dept => <SelectItem key={dept} value={dept}>{dept === 'all' ? 'All Departments' : dept}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="employee-filter">Employee</Label>
                            <Select value={filterEmployeeId} onValueChange={setFilterEmployeeId} disabled={filterDepartment === 'all' && employees.length > 20 /* Performance guard */}>
                                <SelectTrigger id="employee-filter"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {employees.map(emp => <SelectItem key={emp.id || emp} value={emp.id || emp}>{(emp.name || emp) === 'all' ? 'All Employees' : (emp.name || emp)}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label htmlFor="search-term">Search by Name</Label>
                            <Input id="search-term" placeholder="Enter staff name..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                        </div>
                    </div>

                     {/* Mini Analytical Dashboard */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <Card>
                            <CardHeader><CardTitle className="text-lg flex items-center gap-2"><FontAwesomeIcon icon={faCalendarDays}/> Daily Attendance Trend</CardTitle></CardHeader>
                            <CardContent className="h-[250px]">
                                <Line data={lineChartData} options={chartOptions as ChartOptions<'line'>} />
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader><CardTitle className="text-lg flex items-center gap-2"><FontAwesomeIcon icon={faUsers}/> Top Attended Employees</CardTitle></CardHeader>
                            <CardContent className="h-[250px]">
                                <Bar data={barChartData} options={{...chartOptions, indexAxis: 'y'} as ChartOptions<'bar'>} />
                            </CardContent>
                        </Card>
                    </div>


                    {filteredRecords.length > 0 ? (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Employee Name</TableHead>
                                    <TableHead>Department</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Time</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredRecords.map(record => (
                                    <TableRow key={record.id}>
                                        <TableCell>{record.employeeName}</TableCell>
                                        <TableCell>{record.department}</TableCell>
                                        <TableCell>{format(record.timestamp, 'PPP')}</TableCell>
                                        <TableCell>{format(record.timestamp, 'p')}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    ) : (
                        <p className="text-center text-muted-foreground py-8">No attendance records found for the selected filters.</p>
                    )}
                    {/* Add Pagination if needed */}
                </CardContent>
            </Card>
        </div>
    );
}
