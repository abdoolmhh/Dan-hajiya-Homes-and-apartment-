
'use client';

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faExclamationCircle,
  faExclamationTriangle,
  faInfoCircle,
  faCheckCircle,
  faBell,
  faArchive, // Using archive for Acknowledge
  faUserShield // Using shield for Assign to Admin
} from '@fortawesome/free-solid-svg-icons';
import { alertsMockData, Alert, AlertType } from '@/lib/mock-data';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { employeesMockData } from '@/lib/mock-data';
import { ScrollArea } from '@/components/ui/scroll-area';

interface AlertsPanelProps {
    simpleView?: boolean;
}

const alertTypeConfig: Record<AlertType, { icon: any; colorClass: string; title: string }> = {
  'Urgent': { icon: faExclamationCircle, colorClass: 'border-red-500 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700', title: 'Urgent Alert' },
  'Warning': { icon: faExclamationTriangle, colorClass: 'border-yellow-500 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700', title: 'Warning' },
  'Info': { icon: faInfoCircle, colorClass: 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700', title: 'Information' },
  'Success': { icon: faCheckCircle, colorClass: 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700', title: 'Success' },
  'Low Inventory': { icon: faExclamationTriangle, colorClass: 'border-orange-500 bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700', title: 'Low Inventory' },
  'Missed Tour': { icon: faExclamationCircle, colorClass: 'border-red-500 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700', title: 'Missed Tour' },
  'High-Value Inquiry': { icon: faBell, colorClass: 'border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700', title: 'High-Value Inquiry' },
};

export default function AlertsPanel({ simpleView = false }: AlertsPanelProps) {
  const [alerts, setAlerts] = useState(alertsMockData);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedAlertForAssignment, setSelectedAlertForAssignment] = useState<Alert | null>(null);
  const [assignToAdminId, setAssignToAdminId] = useState('');
  const { toast } = useToast();

  const unreadAlerts = alerts.filter(a => !a.read);
  const displayedAlerts = simpleView ? unreadAlerts.slice(0, 3) : unreadAlerts; // Show 3 unread in simple view

  const handleAcknowledge = (alertId: string) => {
    setAlerts(prevAlerts =>
      prevAlerts.map(alert =>
        alert.id === alertId ? { ...alert, read: true } : alert
      )
    );
    toast({ title: "Alert Acknowledged", description: `Alert ID ${alertId} has been marked as read.` });
  };

  const openAssignModal = (alert: Alert) => {
    setSelectedAlertForAssignment(alert);
    setIsAssignModalOpen(true);
  };

  const handleAssignToAdmin = () => {
    if (!selectedAlertForAssignment || !assignToAdminId) return;
    toast({ title: "Alert Assigned (Mock)", description: `Alert "${selectedAlertForAssignment.message.substring(0,30)}..." assigned to Admin ID: ${assignToAdminId}.` });
    // Mark as read and remove from immediate view if needed, or just log assignment
    setAlerts(prevAlerts => prevAlerts.map(a => a.id === selectedAlertForAssignment.id ? {...a, read: true} : a));
    setIsAssignModalOpen(false);
    setAssignToAdminId('');
  };

  const adminUsers = employeesMockData.filter(emp => emp.role === 'Admin');

  return (
    <>
      <div className={cn("space-y-3", simpleView && "max-h-[200px] overflow-y-auto pr-1")}>
        {displayedAlerts.length > 0 ? displayedAlerts.map(alert => {
          const config = alertTypeConfig[alert.type] || alertTypeConfig['Info'];
          return (
            <div key={alert.id} className={cn("p-3 rounded-md border-l-4 flex items-start gap-3 shadow-sm hover:shadow-md transition-shadow", config.colorClass, !alert.read && "bg-opacity-70")}>
              <FontAwesomeIcon icon={config.icon} className="h-5 w-5 mt-0.5 shrink-0" />
              <div className="flex-grow">
                <p className="text-sm font-medium">{config.title}</p>
                <p className="text-xs">{alert.message}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
                </p>
              </div>
              {!simpleView && (
                <div className="flex flex-col gap-1 shrink-0 ml-2">
                  <Button variant="ghost" size="xs" className="text-xs h-6 px-1.5 hover:bg-black/5" onClick={() => handleAcknowledge(alert.id)}>
                    <FontAwesomeIcon icon={faArchive} className="mr-1 h-3 w-3"/> Acknowledge
                  </Button>
                  <Button variant="outline" size="xs" className="text-xs h-6 px-1.5 border-current hover:bg-black/10" onClick={() => openAssignModal(alert)}>
                     <FontAwesomeIcon icon={faUserShield} className="mr-1 h-3 w-3"/> Assign
                  </Button>
                </div>
              )}
            </div>
          );
        }) : (
          <div className="text-center text-muted-foreground py-6">
            <FontAwesomeIcon icon={faBell} className="h-8 w-8 mx-auto mb-2 text-muted-foreground/50" />
            No new alerts.
          </div>
        )}
      </div>

      {/* Assign Alert Modal */}
      <Dialog open={isAssignModalOpen} onOpenChange={setIsAssignModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign Alert to Admin</DialogTitle>
            <DialogDescription>
              Alert: "{selectedAlertForAssignment?.message.substring(0, 50)}..."
            </DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="admin-select-alert">Select Admin Staff</Label>
            <Select value={assignToAdminId} onValueChange={setAssignToAdminId}>
              <SelectTrigger id="admin-select-alert">
                <SelectValue placeholder="Choose an admin" />
              </SelectTrigger>
              <SelectContent>
                {adminUsers.map(admin => (
                  <SelectItem key={admin.id} value={admin.id}>{admin.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button onClick={handleAssignToAdmin} disabled={!assignToAdminId}>Confirm Assignment</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
