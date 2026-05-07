
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBell, faExclamationTriangle, faStoreSlash, faUserClock, // Replaced faUserNinja with faUserClock for Missed Tour
  faDollarSign, faCheck, faShareSquare, faArchive, faUserShield, faExternalLinkAlt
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
import Link from 'next/link';

interface AlertsPanelProps {
    simpleView?: boolean; // Kept for potential reuse, but RealTimeAlerts is specific to CEO page
}

const alertTypeConfig: Record<AlertType, { icon: any; colorClass: string; title: string }> = {
  'Urgent': { icon: faExclamationTriangle, colorClass: 'border-red-500 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700', title: 'Urgent Alert' },
  'Warning': { icon: faExclamationTriangle, colorClass: 'border-yellow-500 bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300 dark:border-yellow-700', title: 'Warning' },
  'Info': { icon: faBell, colorClass: 'border-blue-500 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-700', title: 'Information' },
  'Success': { icon: faCheck, colorClass: 'border-green-500 bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300 dark:border-green-700', title: 'Success' },
  'Low Inventory': { icon: faStoreSlash, colorClass: 'border-orange-500 bg-orange-50 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300 dark:border-orange-700', title: 'Low Inventory' },
  'Missed Tour': { icon: faUserClock, colorClass: 'border-red-500 bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-300 dark:border-red-700', title: 'Missed Tour' },
  'High-Value Inquiry': { icon: faDollarSign, colorClass: 'border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-700', title: 'High-Value Inquiry' },
};

export default function RealTimeAlerts({ simpleView = false }: AlertsPanelProps) {
  const [alerts, setAlerts] = useState(alertsMockData);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedAlertForAssignment, setSelectedAlertForAssignment] = useState<Alert | null>(null);
  const [assignToAdminId, setAssignToAdminId] = useState('');
  const { toast } = useToast();

  const unreadAlerts = alerts.filter(a => !a.read);
  // For CEO dashboard, always show a few, prioritize unread.
  const displayedAlerts = unreadAlerts.length > 0 ? unreadAlerts.slice(0, 3) : alerts.slice(0,3);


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
    setAlerts(prevAlerts => prevAlerts.map(a => a.id === selectedAlertForAssignment.id ? {...a, read: true} : a));
    setIsAssignModalOpen(false);
    setAssignToAdminId('');
  };

  const adminUsers = employeesMockData.filter(emp => emp.role === 'Admin');

  return (
    <>
      <Card className="shadow-lg h-full flex flex-col">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg font-semibold flex items-center">
            <FontAwesomeIcon icon={faBell} className="mr-2 text-primary" />
            Real-Time Alerts
          </CardTitle>
          <CardDescription className="text-xs">Critical notifications requiring attention.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow p-3 sm:p-4 overflow-hidden">
          <ScrollArea className="h-[240px] sm:h-[280px] pr-1">
            <div className="space-y-2.5">
            {displayedAlerts.length > 0 ? displayedAlerts.map(alert => {
              const config = alertTypeConfig[alert.type] || alertTypeConfig['Info'];
              return (
                <div key={alert.id} className={cn("p-2.5 rounded-md border-l-4 flex items-start gap-2.5 shadow-sm hover:shadow-md transition-shadow", config.colorClass, !alert.read && "bg-opacity-80 dark:bg-opacity-50")}>
                  <FontAwesomeIcon icon={config.icon} className="h-4 w-4 mt-0.5 shrink-0" />
                  <div className="flex-grow">
                    <p className="text-xs sm:text-sm font-medium">{config.title}</p>
                    <p className="text-xs text-muted-foreground dark:text-current dark:opacity-80">{alert.message}</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground/80 dark:text-current dark:opacity-60 mt-0.5">
                      {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                  {!alert.read && (
                    <div className="flex flex-col gap-1 shrink-0 ml-1">
                      <Button variant="ghost" size="xs" className="text-xs h-5 px-1 hover:bg-black/5 dark:hover:bg-white/10" onClick={() => handleAcknowledge(alert.id)}>
                        <FontAwesomeIcon icon={faArchive} className="mr-1 h-2.5 w-2.5"/> Ack
                      </Button>
                      <Button variant="outline" size="xs" className="text-xs h-5 px-1 border-current hover:bg-black/10 dark:hover:bg-white/10" onClick={() => openAssignModal(alert)}>
                        <FontAwesomeIcon icon={faUserShield} className="mr-1 h-2.5 w-2.5"/> Assign
                      </Button>
                    </div>
                  )}
                </div>
              );
            }) : (
              <div className="text-center text-muted-foreground py-10">
                <FontAwesomeIcon icon={faBell} className="h-8 w-8 mx-auto mb-2 text-muted-foreground/50" />
                No new alerts.
              </div>
            )}
            </div>
          </ScrollArea>
        </CardContent>
         <div className="p-3 border-t mt-auto">
             <Link href="/dashboard/ceo/alerts" passHref>
                 <Button variant="outline" size="sm" className="w-full text-xs">
                    <FontAwesomeIcon icon={faExternalLinkAlt} className="mr-1.5 h-3 w-3"/> View All Alerts
                </Button>
             </Link>
        </div>
      </Card>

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
