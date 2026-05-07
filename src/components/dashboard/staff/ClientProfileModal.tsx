
import React from 'react';
import Link from 'next/link'; // Import Link component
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
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faHistory, faStickyNote, faComment } from '@fortawesome/free-solid-svg-icons';
import { Separator } from '@/components/ui/separator';

// Mock data structure for client profile modal
interface ClientProfile {
    id: string;
    name: string;
    avatar: string;
    lastContact: string;
    nextAction: string;
    // Add more detailed mock data as needed
    email?: string;
    phone?: string;
    purchaseHistory?: { plotId: string; date: string; price: number }[];
    notes?: string[];
}

interface ClientProfileModalProps {
  client: ClientProfile | null;
  isOpen: boolean;
  onClose: () => void;
}

// Mock Purchase History and Notes
const mockHistory = [
    { plotId: 'A-12', date: '2023-10-15', price: 1200000 },
];
const mockNotes = [
    'Interested in corner plots specifically.',
    'Budget flexible, prefers Zone B.',
    'Followed up on 2024-07-28 regarding financing.',
];

export default function ClientProfileModal({ client, isOpen, onClose }: ClientProfileModalProps) {
  if (!client) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center space-x-4 mb-4">
             <Avatar className="h-16 w-16">
                <AvatarImage src={client.avatar} alt={client.name} />
                <AvatarFallback>{client.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
             </Avatar>
             <div>
                <DialogTitle className="text-xl">{client.name}</DialogTitle>
                <DialogDescription>
                    Last Contact: {client.lastContact} <br/>
                    Next Action: {client.nextAction}
                </DialogDescription>
                {/* Optional: Add tags or status badges */}
                {/* <Badge className="mt-1 text-xs">Potential Buyer</Badge> */}
             </div>
          </div>
        </DialogHeader>

        <Separator className="my-4" />

        <div className="py-2 space-y-6 max-h-[50vh] overflow-y-auto pr-3">
            {/* Purchase History Section */}
            <div>
                 <h4 className="font-semibold text-md mb-2 flex items-center gap-2">
                     <FontAwesomeIcon icon={faHistory} className="text-muted-foreground" /> Purchase History
                 </h4>
                 {mockHistory.length > 0 ? (
                     <ul className="space-y-1 text-sm list-disc pl-5 text-muted-foreground">
                        {mockHistory.map((item, index) => (
                            <li key={index}>Plot {item.plotId} on {item.date} (₦{item.price.toLocaleString()})</li>
                        ))}
                     </ul>
                 ) : (
                     <p className="text-sm text-muted-foreground italic">No purchase history.</p>
                 )}
            </div>

             {/* Notes Section */}
             <div>
                  <h4 className="font-semibold text-md mb-2 flex items-center gap-2">
                     <FontAwesomeIcon icon={faStickyNote} className="text-muted-foreground" /> Notes
                 </h4>
                 {mockNotes.length > 0 ? (
                      <ul className="space-y-2 text-sm text-muted-foreground border-l-2 pl-3 border-dashed">
                         {mockNotes.map((note, index) => (
                             <li key={index}>"{note}"</li>
                         ))}
                      </ul>
                 ) : (
                      <p className="text-sm text-muted-foreground italic">No notes recorded.</p>
                 )}
                  {/* Add Note Input Placeholder */}
                  {/* <Textarea placeholder="Add a new note..." className="mt-2 text-sm"/>
                  <Button size="sm" variant="outline" className="mt-1 text-xs">Add Note</Button> */}
             </div>
        </div>

         <DialogFooter className="mt-6 sm:justify-start">
             {/* Adjust chat link as needed */}
             <Link href={`/dashboard/client/chat?clientId=${client.id}`} passHref>
                  <Button type="button">
                      <FontAwesomeIcon icon={faComment} className="mr-2 h-4 w-4" /> Chat with {client.name.split(' ')[0]}
                  </Button>
             </Link>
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
