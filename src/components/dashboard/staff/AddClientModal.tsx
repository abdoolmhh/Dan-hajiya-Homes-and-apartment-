
'use client';

import React, { useState } from 'react';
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
import type { Client, ClientStatus } from '@/lib/mock-data'; // Ensure ClientStatus is exported
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';

interface AddClientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newClient: Client) => void;
  assignedAgentId: string; // ID of the currently logged-in staff/agent
}

const clientStatuses: ClientStatus[] = ["Active", "Prospect", "New Lead", "Inactive", "Churned"];

export default function AddClientModal({ isOpen, onClose, onSave, assignedAgentId }: AddClientModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<ClientStatus>('New Lead');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      toast({
        title: "Validation Error",
        description: "Name, email, and phone are required.",
        variant: "destructive",
      });
      return;
    }

    const newClient: Client = {
      id: `client_${Date.now()}`, // Simple unique ID
      name,
      email,
      phone,
      status,
      avatar: `https://placehold.co/100x100.png?text=${name.charAt(0)}`, // Placeholder avatar
      assignedAgentId, // Assign to the current agent
      lastContact: new Date().toISOString().split('T')[0], // Set last contact to today
      nextAction: 'Initial Follow-up',
      notes: [],
    };
    onSave(newClient);
    // Reset form fields
    setName('');
    setEmail('');
    setPhone('');
    setStatus('New Lead');
    onClose(); // Close the modal
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FontAwesomeIcon icon={faUserPlus} /> Add New Client
          </DialogTitle>
          <DialogDescription>
            Enter the details for the new client.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="add-client-name" className="text-right">Name</Label>
              <Input id="add-client-name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="add-client-email" className="text-right">Email</Label>
              <Input id="add-client-email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="add-client-phone" className="text-right">Phone</Label>
              <Input id="add-client-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="add-client-status" className="text-right">Status</Label>
              <Select value={status} onValueChange={(value) => setStatus(value as ClientStatus)} required>
                <SelectTrigger id="add-client-status" className="col-span-3">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  {clientStatuses.map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            </DialogClose>
            <Button type="submit">Add Client</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
