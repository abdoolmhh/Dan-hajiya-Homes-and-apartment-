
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
import type { Employee } from '@/lib/mock-data';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoneyBillWave } from '@fortawesome/free-solid-svg-icons';

interface UpdateSalaryModalProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (employeeId: string, newSalary: number) => void;
}

export default function UpdateSalaryModal({ employee, isOpen, onClose, onSave }: UpdateSalaryModalProps) {
  const [newSalary, setNewSalary] = useState<number | string>('');

  useEffect(() => {
    // Initialize form data when employee prop changes or modal opens
    if (employee && isOpen) {
      setNewSalary(employee.salary); // Set current salary initially
    } else {
      setNewSalary(''); // Clear form data when modal is closed or no employee
    }
  }, [employee, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const salaryValue = typeof newSalary === 'string' ? parseFloat(newSalary) : newSalary;

    if (employee && typeof salaryValue === 'number' && salaryValue >= 0) {
      onSave(employee.id, salaryValue);
    } else {
        // Add validation feedback if needed (e.g., using toast)
        console.error("Invalid salary input");
    }
  };

  if (!isOpen || !employee) {
    return null; // Don't render the modal if not open or no data
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
             <FontAwesomeIcon icon={faMoneyBillWave} /> Update Salary for {employee.name}
          </DialogTitle>
          <DialogDescription>
              Set the new monthly salary for {employee.name}. Current: NGN {employee.salary.toLocaleString()}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
           <div className="grid gap-4 py-4">
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="salary" className="text-right">New Salary (NGN)</Label>
              <Input
                 id="salary"
                 name="salary"
                 type="number"
                 value={newSalary}
                 onChange={(e) => setNewSalary(e.target.value)}
                 className="col-span-3"
                 required
                 min="0" // Ensure non-negative salary
                 placeholder="Enter new monthly salary"
              />
            </div>
           </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">Cancel</Button>
            </DialogClose>
            <Button type="submit">Update Salary</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
