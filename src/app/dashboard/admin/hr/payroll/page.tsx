
'use client';

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { employeesMockData, Employee } from '@/lib/mock-data';
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPrint, faMoneyCheckDollar, faCalendarDays, faFilter, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, getMonth, getYear, setMonth, setYear } from 'date-fns';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge"; // Added import for Badge

// Mock payment status data structure (in a real app, fetch from DB)
type PaymentStatus = 'Paid' | 'Pending';
interface PayrollRecord {
    employeeId: string;
    month: number; // 0-11
    year: number;
    status: PaymentStatus;
    paymentDate?: Date; // Optional: Date when payment was marked
}

// Initialize mock payroll data (example for current month)
const currentMonth = getMonth(new Date());
const currentYear = getYear(new Date());

const initialPayrollData: PayrollRecord[] = employeesMockData
    .filter(emp => emp.status !== 'Terminated') // Don't include terminated employees in current payroll
    .map(emp => ({
        employeeId: emp.id,
        month: currentMonth,
        year: currentYear,
        status: 'Pending' as PaymentStatus,
    }));

export default function PayrollPage() {
    const [payrollData, setPayrollData] = useState<PayrollRecord[]>(initialPayrollData);
    const [selectedEmployees, setSelectedEmployees] = useState<Set<string>>(new Set());
    const [selectedMonth, setSelectedMonth] = useState<number>(currentMonth);
    const [selectedYear, setSelectedYear] = useState<number>(currentYear);
    const { toast } = useToast();

    const handleSelectAll = (checked: boolean | 'indeterminate') => {
        if (checked === true) {
            const allPendingIds = currentMonthPayroll
                .filter(p => p.status === 'Pending')
                .map(p => p.employeeId);
            setSelectedEmployees(new Set(allPendingIds));
        } else {
            setSelectedEmployees(new Set());
        }
    };

    const handleSelectEmployee = (employeeId: string, checked: boolean | 'indeterminate') => {
        const newSelection = new Set(selectedEmployees);
        if (checked === true) {
            newSelection.add(employeeId);
        } else {
            newSelection.delete(employeeId);
        }
        setSelectedEmployees(newSelection);
    };

    const markAsPaid = (employeeIds: string[]) => {
        if (employeeIds.length === 0) {
             toast({ title: "No employees selected", variant: "destructive" });
             return;
        }

        console.log(`Marking employees as paid for ${format(new Date(selectedYear, selectedMonth), 'MMMM yyyy')}:`, employeeIds);
        // Simulate API call
        const paymentDate = new Date();
        setPayrollData(prevData =>
            prevData.map(record =>
                employeeIds.includes(record.employeeId) && record.month === selectedMonth && record.year === selectedYear
                    ? { ...record, status: 'Paid', paymentDate }
                    : record
            )
        );

        toast({
            title: "Payment Status Updated",
            description: `${employeeIds.length} employee(s) marked as paid for ${format(new Date(selectedYear, selectedMonth), 'MMMM yyyy')}.`,
        });
        setSelectedEmployees(new Set()); // Clear selection after action
    };

     const handlePrintReceipt = (employeeId: string) => {
         const employee = employeesMockData.find(emp => emp.id === employeeId);
         if (employee) {
             // Mock print functionality
            toast({ title: "Print Receipt (Mock)", description: `Generating payslip for ${employee.name} - NGN ${employee.salary.toLocaleString()} for ${format(new Date(selectedYear, selectedMonth), 'MMMM yyyy')}.` });
            // In a real app, generate PDF or use window.print() with specific content
         }
    };


    // Filter payroll data for the selected month and year
    const currentMonthPayroll = useMemo(() => {
         // Find existing records for the selected period
         const existingRecords = payrollData.filter(p => p.month === selectedMonth && p.year === selectedYear);
         const existingRecordIds = new Set(existingRecords.map(r => r.employeeId));

         // Create records for employees who don't have one for the selected period (assumed Pending)
         const newPendingRecords = employeesMockData
            .filter(emp => emp.status !== 'Terminated' && !existingRecordIds.has(emp.id))
            .map(emp => ({
                employeeId: emp.id,
                month: selectedMonth,
                year: selectedYear,
                status: 'Pending' as PaymentStatus,
            }));

        return [...existingRecords, ...newPendingRecords].map(payrollRecord => {
            const employeeDetails = employeesMockData.find(emp => emp.id === payrollRecord.employeeId);
            return {
                ...payrollRecord,
                employeeName: employeeDetails?.name || 'Unknown Employee',
                employeeRole: employeeDetails?.role || 'N/A',
                salary: employeeDetails?.salary || 0,
            };
        });
    }, [payrollData, selectedMonth, selectedYear]);

    const allSelected = currentMonthPayroll.length > 0 && currentMonthPayroll.every(p => selectedEmployees.has(p.employeeId) || p.status === 'Paid');
    const isIndeterminate = selectedEmployees.size > 0 && !allSelected;

    const years = Array.from({ length: 5 }, (_, i) => currentYear - i); // Last 5 years
    const months = Array.from({ length: 12 }, (_, i) => ({ value: i, label: format(new Date(0, i), 'MMMM') }));


    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                            <CardTitle>Payroll Management</CardTitle>
                            <CardDescription>Mark salary payments and view payroll history.</CardDescription>
                        </div>
                         <div className="flex items-center gap-2 w-full sm:w-auto">
                             <Select value={String(selectedMonth)} onValueChange={(value) => setSelectedMonth(Number(value))}>
                                <SelectTrigger className="w-[150px]">
                                    <SelectValue placeholder="Select Month" />
                                </SelectTrigger>
                                <SelectContent>
                                    {months.map(month => (
                                        <SelectItem key={month.value} value={String(month.value)}>{month.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                             <Select value={String(selectedYear)} onValueChange={(value) => setSelectedYear(Number(value))}>
                                <SelectTrigger className="w-[100px]">
                                    <SelectValue placeholder="Year" />
                                </SelectTrigger>
                                <SelectContent>
                                    {years.map(year => (
                                        <SelectItem key={year} value={String(year)}>{year}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                             {/* <Button variant="outline"><FontAwesomeIcon icon={faFilter} className="mr-2" /> Filter</Button> */}
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="mb-4 flex justify-end">
                         <Button
                            onClick={() => markAsPaid(Array.from(selectedEmployees))}
                            disabled={selectedEmployees.size === 0}
                        >
                            <FontAwesomeIcon icon={faMoneyCheckDollar} className="mr-2 h-4 w-4"/> Mark ({selectedEmployees.size}) as Paid
                        </Button>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[50px]">
                                     <Checkbox
                                        checked={allSelected || isIndeterminate}
                                        onCheckedChange={handleSelectAll}
                                        aria-label="Select all pending employees"
                                        data-state={isIndeterminate ? 'indeterminate' : undefined}
                                    />
                                </TableHead>
                                <TableHead>Employee</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Salary (NGN)</TableHead>
                                <TableHead>Status ({format(new Date(selectedYear, selectedMonth), 'MMMM yyyy')})</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {currentMonthPayroll.map((record) => (
                                <TableRow key={record.employeeId} data-state={selectedEmployees.has(record.employeeId) ? 'selected' : undefined}>
                                    <TableCell>
                                        <Checkbox
                                            checked={selectedEmployees.has(record.employeeId) || record.status === 'Paid'}
                                            onCheckedChange={(checked) => handleSelectEmployee(record.employeeId, checked)}
                                            disabled={record.status === 'Paid'}
                                            aria-label={`Select employee ${record.employeeName}`}
                                        />
                                    </TableCell>
                                    <TableCell className="font-medium">{record.employeeName}</TableCell>
                                    <TableCell>{record.employeeRole}</TableCell>
                                    <TableCell>{record.salary.toLocaleString()}</TableCell>
                                    <TableCell>
                                        <Badge variant={record.status === 'Paid' ? 'default' : 'outline'}>
                                            {record.status === 'Paid' && <FontAwesomeIcon icon={faCheckCircle} className="mr-1 text-green-500"/>}
                                            {record.status}
                                            {record.status === 'Paid' && record.paymentDate && <span className="ml-1 text-xs text-muted-foreground">({format(record.paymentDate, 'PP')})</span>}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                         <Button
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => handlePrintReceipt(record.employeeId)}
                                            title="Print Payslip"
                                            disabled={record.status !== 'Paid'} // Only allow printing for paid
                                         >
                                            <FontAwesomeIcon icon={faPrint} className="h-4 w-4"/>
                                        </Button>
                                         {/* Add View Details button if needed */}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                     {currentMonthPayroll.length === 0 && (
                         <p className="text-center text-muted-foreground py-8">No payroll data available for the selected period.</p>
                     )}
                </CardContent>
            </Card>
        </div>
    );
}
