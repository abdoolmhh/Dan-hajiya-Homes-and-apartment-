
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus, faEdit, faEye, faCalendarAlt, faMoneyBillWave, faTrashAlt, faPrint, faClock, faSearch, faSitemap } from '@fortawesome/free-solid-svg-icons'; // Added faSearch, faSitemap
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Employee, employeesMockData as initialEmployees, EmployeeStatus, mockBranches } from '@/lib/mock-data';
import EmployeeProfileModal from '@/components/dashboard/admin/hr/EmployeeProfileModal';
import EditEmployeeModal from '@/components/dashboard/admin/hr/EditEmployeeModal';
import DeleteEmployeeDialog from '@/components/dashboard/admin/hr/DeleteEmployeeDialog';
import UpdateSalaryModal from '@/components/dashboard/admin/hr/UpdateSalaryModal';
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter, // Import DialogFooter
  DialogClose, // Import DialogClose
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


// Mock data for attendance (in real app, this would come from a database)
type AttendanceRecord = {
    employeeId: string;
    date: string; // YYYY-MM-DD
    isPresent: boolean;
}

// Initialize attendance for all employees for the current day
const initialAttendance: AttendanceRecord[] = initialEmployees.map(emp => ({
    employeeId: emp.id,
    date: new Date().toISOString().slice(0, 10), // Today's date in YYYY-MM-DD
    isPresent: false, // Initially marked as absent
}));

export default function EmployeeManagementPage() {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isSalaryModalOpen, setIsSalaryModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false); // State for Add Modal
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(initialAttendance);
    const [attendanceView, setAttendanceView] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const { toast } = useToast();

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(event.target.value);
  };

  const filteredEmployees = employees.filter(employee =>
    employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
    employee.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Modal Open/Close Handlers
  const openViewModal = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsViewModalOpen(true);
  };
  const openEditModal = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsEditModalOpen(true);
  };
    const openAddModal = () => {
        setIsAddModalOpen(true);
    };
  const openDeleteModal = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsDeleteModalOpen(true);
  };
   const openSalaryModal = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsSalaryModalOpen(true);
  };

    const closeAddModal = () => {
        setIsAddModalOpen(false);
    };


  // CRUD Handlers (Modify Mock Data)
  const handleAddEmployee = (newEmployeeData: Omit<Employee, 'id'>) => {
      // In a real app, send this data to the backend API
      const newEmployee: Employee = {
        ...newEmployeeData,
        id: `emp_${Date.now()}`, // Simple unique ID generation
      };
      setEmployees(prev => [newEmployee, ...prev]);
      // Also add attendance record for new employee
      setAttendance(prev => [...prev, {
          employeeId: newEmployee.id,
          date: new Date().toISOString().slice(0, 10),
          isPresent: false,
      }]);

      toast({ title: "Employee Added", description: `${newEmployee.name} has been added.` });
      closeAddModal();
  };

  const handleUpdateEmployee = (updatedEmployee: Employee) => {
      // In a real app, send this data to the backend API
      setEmployees(prev => prev.map(emp => emp.id === updatedEmployee.id ? updatedEmployee : emp));
      toast({ title: "Employee Updated", description: `${updatedEmployee.name}'s profile has been updated.` });
      setIsEditModalOpen(false); // Close modal on successful update
  };

  const handleDeleteEmployee = (employeeId: string) => {
      // In a real app, send a delete request to the backend API
      const employeeToDelete = employees.find(emp => emp.id === employeeId);
      setEmployees(prev => prev.filter(emp => emp.id !== employeeId));
      // Also remove attendance records
      setAttendance(prev => prev.filter(record => record.employeeId !== employeeId));

      toast({ title: "Employee Deleted", description: `${employeeToDelete?.name || 'Employee'} has been deleted.`, variant: "destructive" });
      setIsDeleteModalOpen(false); // Close confirmation dialog
      setSelectedEmployee(null);
  };

   const handleUpdateSalary = (employeeId: string, newSalary: number) => {
     const employeeToUpdate = employees.find(emp => emp.id === employeeId);
     if (!employeeToUpdate) return;

     setEmployees(prev =>
        prev.map(emp =>
            emp.id === employeeId ? { ...emp, salary: newSalary } : emp
        )
     );
     toast({ title: "Salary Updated", description: `${employeeToUpdate.name}'s salary updated to NGN ${newSalary.toLocaleString()}.` });
     setIsSalaryModalOpen(false); // Close salary modal
  };

    const handlePrintReceipt = (employee: Employee) => {
        // Mock print functionality - in a real app, generate a PDF or use print API
        toast({ title: "Print Receipt", description: `Printing mock receipt for ${employee.name} - NGN ${employee.salary.toLocaleString()}` });
    };

  const toggleAttendance = (employeeId: string) => {
        const currentDate = new Date().toISOString().slice(0, 10);
        const existingRecord = attendance.find(record => record.employeeId === employeeId && record.date === currentDate);

        if (existingRecord) {
            // Toggle existing record
            setAttendance(prev => prev.map(record =>
                record.employeeId === employeeId && record.date === currentDate
                    ? { ...record, isPresent: !record.isPresent }
                    : record
            ));
        } else {
            // Create new record if not exists for today
             setAttendance(prev => [...prev, {
                employeeId: employeeId,
                date: currentDate,
                isPresent: true, // Mark as present when creating a new record via click
            }]);
        }
  };

   const getStatusBadgeVariant = (status: Employee['status']) => {
        switch (status) {
            case 'Active': return 'default';
            case 'On Leave': return 'secondary';
            case 'Terminated': return 'destructive';
            default: return 'outline';
        }
    };

     const getAttendanceStatus = (employeeId: string, date: string): boolean => {
        const record = attendance.find(record => record.employeeId === employeeId && record.date === date);
         return record ? record.isPresent : false; // Default to absent if no record
     };

      const getAttendanceSummary = () => {
            const today = new Date().toISOString().slice(0, 10);
            const presentCount = attendance.filter(record => record.date === today && record.isPresent).length;
            // Calculate absent based on employees who don't have a 'present' record for today
            const absentCount = employees.length - presentCount;


            return {
                present: presentCount,
                absent: absentCount
            };
        };

        const attendanceSummary = getAttendanceSummary();

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Employee Management</CardTitle>
            <CardDescription>Manage employee profiles, attendance, and payroll information.</CardDescription>
          </div>
           {/* Add Employee Modal Trigger */}
           <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                <DialogTrigger asChild>
                    <Button>
                        <FontAwesomeIcon icon={faUserPlus} className="mr-2 h-4 w-4"/> Add Employee
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[500px]">
                  <DialogHeader>
                    <DialogTitle>Add New Employee</DialogTitle>
                    <DialogDescription>
                     Fill in the details to add a new employee.
                    </DialogDescription>
                  </DialogHeader>
                   {/* Add Employee Modal Content */}
                   <AddEmployeeForm onSave={handleAddEmployee} onClose={closeAddModal}/>
                </DialogContent>
           </Dialog>
        </CardHeader>
        <CardContent>
           <div className="mb-4 flex flex-col sm:flex-row items-center gap-4">
                <div className="flex items-center space-x-2">
                    <Button variant={attendanceView === 'daily' ? 'default' : 'outline'} size="sm" onClick={() => setAttendanceView('daily')}>Daily</Button>
                    <Button variant={attendanceView === 'weekly' ? 'default' : 'outline'} size="sm" onClick={() => setAttendanceView('weekly')} disabled>Weekly</Button> {/* Disable unimplemented views */}
                    <Button variant={attendanceView === 'monthly' ? 'default' : 'outline'} size="sm" onClick={() => setAttendanceView('monthly')} disabled>Monthly</Button> {/* Disable unimplemented views */}
                </div>
                <div className="flex-grow sm:flex-grow-0 relative w-full sm:w-auto max-w-sm ml-auto"> {/* Added ml-auto and adjusted width */}
                    <FontAwesomeIcon icon={faSearch} className="absolute left-2.5 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search employees..." // Simplified placeholder
                        className="pl-8 w-full" // Ensure input takes full width on small screens
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>
            </div>

          {filteredEmployees.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredEmployees.map((employee) => {
                const isPresentToday = getAttendanceStatus(employee.id, new Date().toISOString().slice(0, 10));
                const branchName = mockBranches.find(b => b.id === employee.branchId)?.name || 'N/A';
                return (
                    <Card key={employee.id} className="flex flex-col">
                    <CardHeader className="flex items-center gap-4 pb-2">
                        <Avatar className="h-12 w-12">
                        <AvatarImage src={employee.avatar} alt={employee.name} />
                        <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                        <CardTitle className="text-base font-semibold truncate">{employee.name}</CardTitle> {/* Adjusted size */}
                        <CardDescription className="text-xs truncate">{employee.role}</CardDescription> {/* Added truncate */}
                            <Badge variant={getStatusBadgeVariant(employee.status)} className={`mt-1 text-xs ${employee.status !== 'Active' ? 'opacity-70' : ''}`}>{employee.status}</Badge>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow pt-2 pb-4 text-xs text-muted-foreground"> {/* Adjusted size */}
                        <p className="truncate">Dept: {employee.department}</p>
                        <p className="truncate flex items-center gap-1"><FontAwesomeIcon icon={faSitemap} className="w-3 h-3"/> Branch: {branchName}</p>
                    </CardContent>
                    <CardFooter className="pt-0 flex flex-wrap gap-1 justify-end border-t mt-auto pt-3">
                        {/* CRUD Actions */}
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="View Profile" onClick={() => openViewModal(employee)}> {/* Smaller icons */}
                            <FontAwesomeIcon icon={faEye} className="h-3.5 w-3.5"/>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="Edit Details" onClick={() => openEditModal(employee)}>
                            <FontAwesomeIcon icon={faEdit} className="h-3.5 w-3.5"/>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="Update Salary" onClick={() => openSalaryModal(employee)}>
                            <FontAwesomeIcon icon={faMoneyBillWave} className="h-3.5 w-3.5"/>
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80 h-7 w-7" title="Delete Employee" onClick={() => openDeleteModal(employee)}>
                            <FontAwesomeIcon icon={faTrashAlt} className="h-3.5 w-3.5"/>
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="Print Receipt" onClick={() => handlePrintReceipt(employee)}>
                            <FontAwesomeIcon icon={faPrint} className="h-3.5 w-3.5"/>
                        </Button>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            title={isPresentToday ? "Mark Absent" : "Mark Present"}
                            onClick={() => toggleAttendance(employee.id)}
                            disabled={employee.status === 'Terminated'} // Disable attendance for terminated employees
                                >
                            <FontAwesomeIcon icon={faClock} className={isPresentToday ? "h-3.5 w-3.5 text-green-500" : "h-3.5 w-3.5 text-red-500"}/>
                        </Button>
                    </CardFooter>
                    </Card>
                );
             })}
            </div>
          ) : (
            <p className="text-muted-foreground text-center py-8">No employees found matching your search.</p>
          )}
           {/* Add Pagination if needed */}
        </CardContent>
         <CardContent>
                <h4 className="font-semibold mb-2">Today's Attendance Summary</h4>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm"> {/* Responsive wrapping */}
                   <p><span className="font-bold text-green-500">{attendanceSummary.present}</span> Present</p>
                   <p><span className="font-bold text-red-500">{attendanceSummary.absent}</span> Absent</p>
                </div>
                {/* Placeholder for Weekly/Monthly View */}
                {attendanceView !== 'daily' && (
                    <p className="text-sm text-muted-foreground mt-4 italic">
                       {attendanceView.charAt(0).toUpperCase() + attendanceView.slice(1)} attendance view coming soon.
                   </p>
                )}
            </CardContent>
      </Card>

      {/* Modals */}
      {selectedEmployee && (
          <>
              <EmployeeProfileModal
                  employee={selectedEmployee}
                  isOpen={isViewModalOpen}
                  onClose={() => setIsViewModalOpen(false)}
              />
              <EditEmployeeModal
                  employee={selectedEmployee}
                  isOpen={isEditModalOpen}
                  onClose={() => setIsEditModalOpen(false)}
                  onSave={handleUpdateEmployee}
              />
              <DeleteEmployeeDialog
                   employeeId={selectedEmployee.id}
                   employeeName={selectedEmployee.name}
                   isOpen={isDeleteModalOpen}
                   onClose={() => setIsDeleteModalOpen(false)}
                   onConfirm={handleDeleteEmployee}
               />
               <UpdateSalaryModal
                   employee={selectedEmployee}
                   isOpen={isSalaryModalOpen}
                   onClose={() => setIsSalaryModalOpen(false)}
                   onSave={handleUpdateSalary}
               />
          </>
      )}
    </div>
  );
}

// Separate component for the Add Employee form
interface AddEmployeeFormProps {
    onSave: (newEmployeeData: Omit<Employee, 'id'>) => void;
    onClose: () => void;
}

const AddEmployeeForm: React.FC<AddEmployeeFormProps> = ({ onSave, onClose }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [role, setRole] = useState('');
    const [department, setDepartment] = useState('');
    const [salary, setSalary] = useState('');
    const [joinDate, setJoinDate] = useState(new Date().toISOString().slice(0, 10)); // Default to today
    const [branchId, setBranchId] = useState(''); // NEW: state for branch

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
         if (!name || !email || !role || !department || !salary || !joinDate || !branchId) {
            // Add basic validation feedback if needed (e.g., toast)
            console.error("All fields except phone are required.");
            return;
        }
        const newEmployee = {
            name,
            email,
            phone,
            role,
            department,
            salary: parseFloat(salary), // Parse salary as float/int
            joinDate,
            status: 'Active' as const, // Default status
            avatar: `https://picsum.photos/seed/${name.split(' ').join('')}/100`, // Generate avatar seed from name
            branchId, // NEW: Include branchId
        };
        onSave(newEmployee);
    };

    return (
        <form onSubmit={handleSubmit} className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-name" className="text-right">Name</Label>
                <Input id="add-name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-email" className="text-right">Email</Label>
                <Input id="add-email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-phone" className="text-right">Phone</Label>
                <Input id="add-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-role" className="text-right">Role</Label>
                <Input id="add-role" value={role} onChange={e => setRole(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-department" className="text-right">Department</Label>
                <Input id="add-department" value={department} onChange={e => setDepartment(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-branch" className="text-right">Branch</Label>
                <Select value={branchId} onValueChange={setBranchId} required>
                    <SelectTrigger id="add-branch" className="col-span-3"><SelectValue placeholder="Select Branch" /></SelectTrigger>
                    <SelectContent>
                        {mockBranches.map(branch => <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-salary" className="text-right">Salary (NGN)</Label>
                <Input id="add-salary" type="number" value={salary} onChange={e => setSalary(e.target.value)} className="col-span-3" required min="0" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="add-joinDate" className="text-right">Join Date</Label>
                <Input id="add-joinDate" type="date" value={joinDate} onChange={e => setJoinDate(e.target.value)} className="col-span-3" required />
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
                </DialogClose>
                <Button type="submit">Create Employee</Button>
            </DialogFooter>
        </form>
    );
};
