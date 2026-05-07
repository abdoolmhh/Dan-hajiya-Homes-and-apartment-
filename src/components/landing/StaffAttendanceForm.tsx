'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { employeesMockData, Employee, AttendanceRecord } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { format } from 'date-fns';
import { Combobox } from '@/components/ui/combobox';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCalendarCheck, faFingerprint } from '@fortawesome/free-solid-svg-icons';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface StaffAttendanceFormProps {
  // Props if needed, e.g., for initial state or callbacks
}

export default function StaffAttendanceForm({}: StaffAttendanceFormProps) {
  // const [staffNameInput, setStaffNameInput] = useState(''); // For Combobox display if needed - Combobox handles its own display now
  const [selectedStaff, setSelectedStaff] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [attendedStaffInfo, setAttendedStaffInfo] = useState<Employee | null>(null);
  const [attendanceTime, setAttendanceTime] = useState<Date | null>(null);
  const { toast } = useToast();

  const staffOptions = employeesMockData
    .filter(emp => emp.status === 'Active')
    .map(emp => ({ value: emp.id, label: emp.name }));

  const handleAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStaff) {
      toast({
        title: "Error",
        description: "Please select a staff member.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);

    const now = new Date();
    const newAttendanceRecord: AttendanceRecord = {
      id: `att_${Date.now()}`,
      employeeId: selectedStaff.id,
      employeeName: selectedStaff.name,
      department: selectedStaff.department,
      timestamp: now,
    };

    try {
      console.log("Capturing attendance (mock):", newAttendanceRecord);
      const existingAttendance = JSON.parse(localStorage.getItem('danmamaAttendance') || '[]');
      localStorage.setItem('danmamaAttendance', JSON.stringify([...existingAttendance, newAttendanceRecord]));

      setAttendedStaffInfo(selectedStaff);
      setAttendanceTime(now);
      setShowWelcomeModal(true);

      toast({
        title: "Attendance Captured!",
        description: `${selectedStaff.name}'s attendance recorded at ${format(now, 'p')}.`,
      });
      setSelectedStaff(null); // Reset selection
      // setStaffNameInput(''); // Reset input display if needed by Combobox - Combobox handles its own display
    } catch (error) {
      console.error("Failed to save attendance:", error);
      toast({
        title: "Error",
        description: "Failed to record attendance. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Card className="shadow-2xl border border-border">
        <CardHeader className="text-center">
          <FontAwesomeIcon icon={faFingerprint} className="h-12 w-12 text-primary mx-auto mb-4" />
          <CardTitle className="text-2xl">Staff Attendance</CardTitle>
          <CardDescription>Quickly mark your attendance for today.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAttendance} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="staff-name-select">Staff Name</Label>
              <Combobox
                options={staffOptions}
                value={selectedStaff ? selectedStaff.id : ''}
                onSelect={(value) => {
                  const staff = employeesMockData.find(emp => emp.id === value);
                  setSelectedStaff(staff || null);
                }}
                placeholder="Select your name..."
                inputPlaceholder="Search staff..."
                emptyText="No staff found."
                className="w-full"
                name="staff-name-select"
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading || !selectedStaff}>
              {isLoading ? 'Processing...' : (
                <>
                  <FontAwesomeIcon icon={faCalendarCheck} className="mr-2 h-4 w-4" /> Mark Attendance
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {attendedStaffInfo && attendanceTime && (
        <Dialog open={showWelcomeModal} onOpenChange={setShowWelcomeModal}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center text-2xl">Welcome, {attendedStaffInfo.name}!</DialogTitle>
              <DialogDescription className="text-center">
                Your attendance has been successfully recorded.
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col items-center py-4">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={attendedStaffInfo.avatar} alt={attendedStaffInfo.name} data-ai-hint="staff avatar large"/>
                <AvatarFallback className="text-3xl">
                  {attendedStaffInfo.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <p className="text-lg font-medium">{attendedStaffInfo.name}</p>
              <p className="text-sm text-muted-foreground">{attendedStaffInfo.department} Department</p>
              <p className="text-sm text-muted-foreground mt-2">
                Checked in at: {format(attendanceTime, 'PPP p')}
              </p>
            </div>
            <DialogClose asChild>
              <Button type="button" className="w-full">
                Great!
              </Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}
