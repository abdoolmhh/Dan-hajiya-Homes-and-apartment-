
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LandingPageItem, estateFacilities, promoOffers, leadFormLocationOptions, leadFormEstateOptions, budgetOptions } from '@/lib/mock-data'; // Corrected import
import Image from 'next/image';
import { useToast } from "@/hooks/use-toast";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';

interface LandingPagePreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  page: LandingPageItem;
}

export default function LandingPagePreviewModal({ isOpen, onClose, page }: LandingPagePreviewModalProps) {
  const { toast } = useToast();
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadLocation, setLeadLocation] = useState('');
  const [leadBudget, setLeadBudget] = useState('');
  const [leadPreferredEstate, setLeadPreferredEstate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleMockFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Lead Captured (Mock)!",
        description: `Thank you, ${leadName}. Your inquiry for "${page.name}" has been received. Tags: ${page.assignedTags.join(', ')}${leadBudget ? ', Budget: '+leadBudget : ''}.`,
      });
      // Reset form fields
      setLeadName('');
      setLeadPhone('');
      setLeadLocation('');
      setLeadBudget('');
      setLeadPreferredEstate('');
      setIsSubmitting(false);
      // onClose(); // Optionally close modal on submit
    }, 1000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-3xl max-h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle>Preview: {page.name}</DialogTitle>
          <DialogDescription>This is a mock preview of your landing page.</DialogDescription>
        </DialogHeader>

        <div className="flex-grow overflow-y-auto space-y-6 p-1 pr-3">
          {/* Hero Section */}
          <section className="relative h-64 md:h-80 rounded-lg overflow-hidden bg-gray-800">
            <Image
              src={page.heroImageUrl || 'https://placehold.co/1200x800.png'}
              alt={page.name}
              layout="fill"
              objectFit="cover"
              className="opacity-60"
              data-ai-hint={page.heroImageHint || "real estate hero image"}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-black/30">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 shadow-md">{page.headline}</h1>
              <p className="text-lg md:text-xl text-gray-200 shadow-sm">{page.subheading}</p>
            </div>
          </section>

          {/* Estate Features & Promo Offers (Side by Side on larger screens) */}
          <section className="grid md:grid-cols-2 gap-6">
            <div>
              <h2 className="text-xl font-semibold text-primary mb-3">Estate Features</h2>
              <ul className="space-y-1.5 text-sm list-disc pl-5 text-muted-foreground">
                {estateFacilities.map((feature, index) => ( // Changed from estateFeatures to estateFacilities
                  <li key={index}>{feature.title} - {feature.description}</li> // Displaying title and description from WhyChooseUsPoint structure
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-primary mb-3">Exclusive Promo Offers</h2>
              <ul className="space-y-1.5 text-sm list-disc pl-5 text-muted-foreground">
                {promoOffers.map((offer, index) => (
                  <li key={index}>{offer}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Lead Capture Form */}
          <section className="border-t pt-6">
            <h2 className="text-xl font-semibold text-center text-primary mb-4">Interested? Get in Touch!</h2>
            <form onSubmit={handleMockFormSubmit} className="max-w-lg mx-auto space-y-4">
              <div>
                <Label htmlFor="lead-name">Full Name *</Label>
                <Input id="lead-name" value={leadName} onChange={(e) => setLeadName(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="lead-phone">Phone Number *</Label>
                <Input id="lead-phone" type="tel" value={leadPhone} onChange={(e) => setLeadPhone(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="lead-location">Your Location *</Label>
                <Select value={leadLocation} onValueChange={setLeadLocation} required>
                  <SelectTrigger><SelectValue placeholder="Select your location" /></SelectTrigger>
                  <SelectContent>
                    {leadFormLocationOptions.map(loc => <SelectItem key={loc} value={loc}>{loc}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="lead-budget">Budget Range (NGN)</Label>
                 <Select value={leadBudget} onValueChange={setLeadBudget}>
                  <SelectTrigger><SelectValue placeholder="Select your budget range" /></SelectTrigger>
                  <SelectContent>
                    {budgetOptions.map(budget => <SelectItem key={budget} value={budget}>{budget}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="lead-estate">Preferred Estate</Label>
                <Select value={leadPreferredEstate} onValueChange={setLeadPreferredEstate}>
                  <SelectTrigger><SelectValue placeholder="Select preferred estate" /></SelectTrigger>
                  <SelectContent>
                    {leadFormEstateOptions.map(estate => <SelectItem key={estate} value={estate}>{estate}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90" disabled={isSubmitting}>
                 {isSubmitting ? 'Submitting...' : <><FontAwesomeIcon icon={faPaperPlane} className="mr-2" /> Book Free Tour / Request Brochure</>}
              </Button>
            </form>
          </section>
        </div>

        <DialogFooter className="flex-shrink-0 pt-4 border-t">
          <DialogClose asChild>
            <Button type="button" variant="outline">Close Preview</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
