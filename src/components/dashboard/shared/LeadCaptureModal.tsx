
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';

interface LeadCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyName: string;
  propertyLocation?: string;
}

export default function LeadCaptureModal({ isOpen, onClose, propertyName, propertyLocation }: LeadCaptureModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredEstate, setPreferredEstate] = useState(propertyLocation || '');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!name || !email || !phone) {
      toast({
        title: "Inquiry Failed",
        description: "Please fill in your name, email, and phone number.",
        variant: "destructive",
      });
      setIsLoading(false);
      return;
    }

    // Simulate API call
    console.log("Lead captured (mock):", {
      name,
      email,
      phone,
      preferredEstate: preferredEstate || propertyName, // Fallback to propertyName if estate not specified
      message,
      inquiredProperty: propertyName,
    });

    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: "Inquiry Sent!",
      description: "Thank you for your interest. We will contact you shortly.",
    });

    // Reset form and close modal
    setName('');
    setEmail('');
    setPhone('');
    setPreferredEstate(propertyLocation || '');
    setMessage('');
    setIsLoading(false);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Request Tour / View Details</DialogTitle>
          <DialogDescription>
            Interested in "{propertyName}"? Please provide your details.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lead-name" className="text-right">Name</Label>
              <Input id="lead-name" value={name} onChange={e => setName(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lead-email" className="text-right">Email</Label>
              <Input id="lead-email" type="email" value={email} onChange={e => setEmail(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lead-phone" className="text-right">Phone</Label>
              <Input id="lead-phone" type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="col-span-3" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="lead-estate" className="text-right">Preferred Estate</Label>
              <Input id="lead-estate" value={preferredEstate} onChange={e => setPreferredEstate(e.target.value)} className="col-span-3" placeholder={propertyLocation || propertyName}/>
            </div>
            <div className="grid grid-cols-1 items-start gap-2">
              <Label htmlFor="lead-message">Message (Optional)</Label>
              <Textarea id="lead-message" value={message} onChange={e => setMessage(e.target.value)} placeholder="Any specific questions or preferences?" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Sending...' : <><FontAwesomeIcon icon={faPaperPlane} className="mr-2"/> Send Inquiry</>}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
