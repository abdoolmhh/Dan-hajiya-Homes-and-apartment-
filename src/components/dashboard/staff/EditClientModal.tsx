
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
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Client, ClientStatus } from '@/lib/mock-data';
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit } from '@fortawesome/free-solid-svg-icons';

interface EditClientModalProps {
  client: Client | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedClient: Client) => void;
}

const clientStatuses: ClientStatus[] = ["Active", "Prospect", "New Lead", "Inactive", "Churned"];

export default function EditClientModal({ client, isOpen, onClose, onSave }: EditClientModalProps) {
  const [formData, setFormData] = useState<Client | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (client && isOpen) {
      setFormData({ ...client });
    } else {
      setFormData(null);
    }
  }, [client, isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (formData) {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSelectChange = (name: keyof Client, value: string) => {
    if (formData) {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      if (!formData.name || !formData.email || !formData.phone) {
        toast({
          title: "Validation Error",
          description: "Name, email, and phone are required.",
          variant: "destructive",
        });
        return;
      }
      onSave(formData);
      onClose();
    }
  };

  if (!isOpen || !formData) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FontAwesomeIcon icon={faEdit} /> Edit Client: {client?.name}
          </DialogTitle>
          <DialogDescription>Update the client's details below.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto pr-2">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-client-name" className="text-right">Name</Label>
              <Input id="edit-client-name" name="name" value={formData.name} onChange={handleChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-client-email" className="text-right">Email</Label>
              <Input id="edit-client-email" name="email" type="email" value={formData.email} onChange={handleChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-client-phone" className="text-right">Phone</Label>
              <Input id="edit-client-phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-client-status" className="text-right">Status</Label>
              <Select value={formData.status} onValueChange={(value) => handleSelectChange('status', value as ClientStatus)} required>
                <SelectTrigger id="edit-client-status" className="col-span-3"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {clientStatuses.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-client-lastContact" className="text-right">Last Contact</Label>
              <Input id="edit-client-lastContact" name="lastContact" type="date" value={formData.lastContact ? new Date(formData.lastContact).toISOString().split('T')[0] : ''} onChange={handleChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="edit-client-nextAction" className="text-right">Next Action</Label>
              <Input id="edit-client-nextAction" name="nextAction" value={formData.nextAction || ''} onChange={handleChange} className="col-span-3" />
            </div>
            <div className="grid grid-cols-1 items-start gap-4">
              <Label htmlFor="edit-client-notes">Notes</Label>
              <Textarea id="edit-client-notes" name="notes" value={formData.notes?.join('\n') || ''} onChange={(e) => handleSelectChange('notes', e.target.value.split('\n'))} className="col-span-3" rows={3} placeholder="Client notes, one per line"/>
            </div>
          </div>
          <DialogFooter className="mt-4">
            <DialogClose asChild>
              <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            </DialogClose>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
