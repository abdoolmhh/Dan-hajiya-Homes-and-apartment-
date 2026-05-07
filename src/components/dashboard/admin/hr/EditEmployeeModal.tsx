
'use client';

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Employee, EmployeeStatus } from '@/lib/mock-data';
import { mockBranches } from '@/lib/mock-data'; // Import branches

interface EditEmployeeModalProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedEmployee: Employee) => void;
}

// Example roles and departments (should ideally come from a config or API)
const roles = ["Agent", "Staff", "IT Specialist", "Legal Counsel", "Marketing Manager", "Admin", "CEO", "Senior Agent", "Junior Agent", "Team Lead"]; // Added roles from mock data
const departments = ["Sales", "Operations", "IT", "Legal", "Marketing", "Administration", "Engineering", "Construction Services"];
const statuses: EmployeeStatus[] = ["Active", "On Leave", "Terminated"];

export default function EditEmployeeModal({ employee, isOpen, onClose, onSave }: EditEmployeeModalProps) {
  const [formData, setFormData] = useState<Employee | null>(null);

  useEffect(() => {
    // Initialize form data when employee prop changes or modal opens
    if (employee && isOpen) {
      setFormData({ ...employee });
    } else {
      setFormData(null); // Clear form data when modal is closed or no employee
    }
  }, [employee, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (formData) {
       setFormData({ ...formData, [name]: value });
    }
  };

  const handleSelectChange = (name: keyof Employee, value: string) => {
     if (formData) {
       setFormData({ ...formData, [name]: value });
     }
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      // Add basic validation if needed
      if (!formData.name || !formData.email || !formData.role || !formData.department || !formData.status) {
          console.error("Required fields are missing");
          // Optionally show a toast message
          return;
      }
      onSave(formData);
    }
  };

  if (!isOpen || !formData) {
    return null; // Don't render the modal if not open or no data
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit Employee: {employee?.name}</DialogTitle>
          <DialogDescription>Update the employee's details below.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
           <div className="grid gap-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
             {/* Name */}
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-name" className="text-right">Name</Label>
              <Input id="edit-name" name="name" value={formData.name} onChange={handleChange} className="col-span-3" required />
            </div>
             {/* Email */}
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-email" className="text-right">Email</Label>
              <Input id="edit-email" name="email" type="email" value={formData.email} onChange={handleChange} className="col-span-3" required />
            </div>
             {/* Phone */}
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-phone" className="text-right">Phone</Label>
              <Input id="edit-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} className="col-span-3" />
            </div>
            {/* Role */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-role" className="text-right">Role</Label>
              <Select value={formData.role} onValueChange={(value) => handleSelectChange('role', value)} required>
                <SelectTrigger id="edit-role" className="col-span-3">
                  <SelectValue placeholder="Select Role" />
                </SelectTrigger>
                <SelectContent>
                  {/* Use Set to ensure unique roles */}
                  {[...new Set(roles)].map(role => (
                    <SelectItem key={role} value={role}>{role}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* Department */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-department" className="text-right">Department</Label>
              <Select value={formData.department} onValueChange={(value) => handleSelectChange('department', value)} required>
                <SelectTrigger id="edit-department" className="col-span-3">
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {/* NEW: Branch */}
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-branch" className="text-right">Branch</Label>
              <Select value={formData.branchId} onValueChange={(value) => handleSelectChange('branchId', value)} required>
                <SelectTrigger id="edit-branch" className="col-span-3">
                  <SelectValue placeholder="Select Branch" />
                </SelectTrigger>
                <SelectContent>
                  {mockBranches.map(branch => (
                    <SelectItem key={branch.id} value={branch.id}>{branch.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
             {/* Status */}
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-status" className="text-right">Status</Label>
              <Select value={formData.status} onValueChange={(value) => handleSelectChange('status', value as EmployeeStatus)} required>
                <SelectTrigger id="edit-status" className="col-span-3">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
              {/* Join Date (Read Only for simplicity, could be Date Picker) */}
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-joinDate" className="text-right">Join Date</Label>
                <Input id="edit-joinDate" name="joinDate" value={formData.joinDate} className="col-span-3" disabled />
             </div>
             {/* Salary (Read Only - separate modal for update) */}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-salary" className="text-right">Salary (NGN)</Label>
                <Input id="edit-salary" name="salary" value={formData.salary.toLocaleString()} className="col-span-3" disabled />
             </div>
           </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            </DialogClose>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
