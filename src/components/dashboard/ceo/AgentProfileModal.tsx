import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter, // Optional: If you need a footer
  DialogClose, // To close the dialog
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Import FontAwesomeIcon
import { faBriefcase, faCalendarCheck, faComment } from '@fortawesome/free-solid-svg-icons'; // Import desired FA icons
import type { Agent, AgentStatus } from '@/lib/mock-data';

interface AgentProfileModalProps {
  agent: Agent | null;
  isOpen: boolean;
  onClose: () => void;
}

const statusClasses: Record<AgentStatus, string> = {
    Online: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300", // Adjusted for dark mode
    Offline: "bg-gray-100 text-gray-800 dark:bg-gray-700/50 dark:text-gray-400",
    Busy: "bg-yellow-100 text-yellow-800 dark:bg-yellow-800/50 dark:text-yellow-300",
};


export default function AgentProfileModal({ agent, isOpen, onClose }: AgentProfileModalProps) {
  if (!agent) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center space-x-4 mb-4">
             <Avatar className="h-16 w-16">
                <AvatarImage src={agent.avatarUrl} alt={agent.name} />
                <AvatarFallback>{agent.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
             </Avatar>
             <div>
                <DialogTitle className="text-xl">{agent.name}</DialogTitle>
                <DialogDescription>{agent.designation}</DialogDescription>
                 <Badge className={`mt-1 text-xs ${statusClasses[agent.status]}`}>{agent.status}</Badge>
             </div>
          </div>
        </DialogHeader>

        <div className="py-4 space-y-4">
           <div className="flex items-center space-x-2">
                 <FontAwesomeIcon icon={faBriefcase} className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm">Completed Sales:</span>
                <Badge variant="secondary">{agent.completedSales}</Badge>
           </div>
            <div className="flex items-center space-x-2">
                 <FontAwesomeIcon icon={faCalendarCheck} className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm">Upcoming Appointments:</span>
                <Badge variant="outline">{agent.upcomingAppointments}</Badge>
           </div>
            {/* Add more details if needed, e.g., Contact Info, Performance History */}
        </div>

         <DialogFooter className="mt-4 sm:justify-start">
              <Button type="button">
                  <FontAwesomeIcon icon={faComment} className="mr-2 h-4 w-4" /> Send Message (Mock)
              </Button>
             <DialogClose asChild>
                  <Button type="button" variant="secondary">
                    Close
                  </Button>
            </DialogClose>
         </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
