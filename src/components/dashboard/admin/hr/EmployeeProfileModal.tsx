
import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from '@/components/ui/separator';
import type { Employee, EmployeeStatus } from '@/lib/mock-data'; // Import EmployeeStatus
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserTie, faBuilding, faPhone, faEnvelope, faCalendarAlt, faMoneyBillWave } from '@fortawesome/free-solid-svg-icons';

interface EmployeeProfileModalProps {
  employee: Employee | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function EmployeeProfileModal({ employee, isOpen, onClose }: EmployeeProfileModalProps) {
  if (!employee) return null;

    const getStatusBadgeVariant = (status: EmployeeStatus) => { // Use EmployeeStatus type
        switch (status) {
            case 'Active': return 'default';
            case 'On Leave': return 'secondary';
            case 'Terminated': return 'destructive';
            default: return 'outline';
        }
    };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center space-x-4 mb-4">
             <Avatar className="h-16 w-16">
                <AvatarImage src={employee.avatar} alt={employee.name} />
                <AvatarFallback>{employee.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
             </Avatar>
             <div>
                <DialogTitle className="text-xl">{employee.name}</DialogTitle>
                <DialogDescription>{employee.role} - {employee.department}</DialogDescription>
                 <Badge variant={getStatusBadgeVariant(employee.status)} className={`mt-1 text-xs ${employee.status !== 'Active' ? 'opacity-70' : ''}`}>{employee.status}</Badge>
             </div>
          </div>
        </DialogHeader>

        <Separator className="my-4" />

        <div className="py-2 space-y-3 text-sm">
             <div className="flex items-center gap-2">
                 <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4 text-muted-foreground"/>
                 <span>{employee.email}</span>
             </div>
              <div className="flex items-center gap-2">
                 <FontAwesomeIcon icon={faPhone} className="w-4 h-4 text-muted-foreground"/>
                 <span>{employee.phone}</span>
             </div>
              <div className="flex items-center gap-2">
                 <FontAwesomeIcon icon={faCalendarAlt} className="w-4 h-4 text-muted-foreground"/>
                 <span>Joined: {employee.joinDate}</span>
             </div>
              <div className="flex items-center gap-2">
                 <FontAwesomeIcon icon={faMoneyBillWave} className="w-4 h-4 text-muted-foreground"/>
                 <span>Salary: NGN {employee.salary.toLocaleString()}</span>
             </div>
             {/* Add more details if needed */}
        </div>

         <DialogFooter className="mt-6 sm:justify-end">
             <DialogClose asChild>
                  <Button type="button" variant="outline">
                    Close
                  </Button>
            </DialogClose>
            {/* Optional: Add Edit button here */}
            {/* <Button type="button">Edit Profile</Button> */}
         </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
