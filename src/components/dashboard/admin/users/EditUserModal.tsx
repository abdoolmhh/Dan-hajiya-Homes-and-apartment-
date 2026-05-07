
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
import type { Employee as User, EmployeeStatus } from '@/lib/mock-data'; // Use Employee as User type

interface EditUserModalProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedUser: User) => void;
  allRoles: string[]; // Pass roles for dropdown
  userStatuses: EmployeeStatus[]; // Pass statuses for dropdown
}

export default function EditUserModal({ user, isOpen, onClose, onSave, allRoles, userStatuses }: EditUserModalProps) {
  const [formData, setFormData] = useState<User | null>(null);

  useEffect(() => {
    if (user && isOpen) {
      setFormData({ ...user });
    } else {
      setFormData(null);
    }
  }, [user, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (formData) {
      setFormData({ ...formData, [name]: name === 'salary' ? parseFloat(value) || 0 : value });
    }
  };

  const handleSelectChange = (name: keyof User, value: string) => {
    if (formData) {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      if (!formData.name || !formData.email || !formData.role || !formData.status) {
        console.error("Required fields are missing");
        return;
      }
      onSave(formData);
    }
  };

  if (!isOpen || !formData) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Edit User: {user?.name}</DialogTitle>
          <DialogDescription>Update the user's details below.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-name" className="text-right">Name</Label>
              <Input id="edit-name" name="name" value={formData.name} onChange={handleChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-email" className="text-right">Email</Label>
              <Input id="edit-email" name="email" type="email" value={formData.email} onChange={handleChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-phone" className="text-right">Phone</Label>
              <Input id="edit-phone" name="phone" type="tel" value={formData.phone || ''} onChange={handleChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-role" className="text-right">Role</Label>
              <Select value={formData.role} onValueChange={(value) => handleSelectChange('role', value)} required>
                <SelectTrigger id="edit-role" className="col-span-3"><SelectValue placeholder="Select Role" /></SelectTrigger>
                <SelectContent>
                  {allRoles.map(roleOption => (
                    <SelectItem key={roleOption} value={roleOption}>{roleOption}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-department" className="text-right">Department</Label>
              <Input id="edit-department" name="department" value={formData.department || ''} onChange={handleChange} className="col-span-3" />
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-salary" className="text-right">Salary (NGN)</Label>
                <Input id="edit-salary" name="salary" type="number" value={String(formData.salary || 0)} onChange={handleChange} className="col-span-3" />
             </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-status" className="text-right">Status</Label>
              <Select value={formData.status} onValueChange={(value) => handleSelectChange('status', value as EmployeeStatus)} required>
                <SelectTrigger id="edit-status" className="col-span-3"><SelectValue placeholder="Select Status" /></SelectTrigger>
                <SelectContent>
                  {userStatuses.map(statusOption => (
                    <SelectItem key={statusOption} value={statusOption}>{statusOption}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="edit-joinDate" className="text-right">Join Date</Label>
                <Input id="edit-joinDate" name="joinDate" value={formData.joinDate || ''} className="col-span-3" disabled />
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
