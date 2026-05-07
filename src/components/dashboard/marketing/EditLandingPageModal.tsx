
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
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { LandingPageItem } from '@/lib/mock-data';
import { mockLeadForms } from '@/lib/mock-data'; // For linked form dropdown

interface EditLandingPageModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (pageData: LandingPageItem) => void;
  pageData?: LandingPageItem | null; // Existing page data for editing, null for new page
}

export default function EditLandingPageModal({ isOpen, onClose, onSave, pageData }: EditLandingPageModalProps) {
  const [name, setName] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [headline, setHeadline] = useState('');
  const [subheading, setSubheading] = useState('');
  const [heroImageUrl, setHeroImageUrl] = useState('');
  const [heroImageHint, setHeroImageHint] = useState('');
  const [linkedFormId, setLinkedFormId] = useState('');
  const [assignedTags, setAssignedTags] = useState(''); // Comma-separated

  useEffect(() => {
    if (pageData) {
      setName(pageData.name);
      setTargetAudience(pageData.targetAudience);
      setHeadline(pageData.headline);
      setSubheading(pageData.subheading);
      setHeroImageUrl(pageData.heroImageUrl || '');
      setHeroImageHint(pageData.heroImageHint || '');
      setLinkedFormId(pageData.linkedFormId);
      setAssignedTags(pageData.assignedTags.join(', '));
    } else {
      // Reset for new page
      setName('');
      setTargetAudience('');
      setHeadline('');
      setSubheading('');
      setHeroImageUrl('');
      setHeroImageHint('');
      setLinkedFormId('');
      setAssignedTags('');
    }
  }, [pageData, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation
    if (!name || !targetAudience || !headline || !subheading || !linkedFormId) {
      // Add toast for error
      console.error("Required fields are missing");
      return;
    }

    const finalPageData: LandingPageItem = {
      id: pageData?.id || `lp_temp_${Date.now()}`, // Use existing ID or temp if new
      name,
      targetAudience,
      status: pageData?.status || 'Inactive', // Default to Inactive for new pages
      headline,
      subheading,
      heroImageUrl: heroImageUrl || 'https://placehold.co/1200x800.png', // Default placeholder
      heroImageHint: heroImageHint || `${name} hero image`,
      linkedFormId,
      assignedTags: assignedTags.split(',').map(tag => tag.trim()).filter(tag => tag),
    };
    onSave(finalPageData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{pageData ? 'Edit Landing Page' : 'Create New Landing Page'}</DialogTitle>
          <DialogDescription>
            {pageData ? `Update details for ${pageData.name}.` : 'Configure your new campaign landing page.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
          <div>
            <Label htmlFor="pageName">Page Name *</Label>
            <Input id="pageName" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Katampe VIP Offer" required />
          </div>
          <div>
            <Label htmlFor="targetAudience">Target Audience *</Label>
            <Input id="targetAudience" value={targetAudience} onChange={(e) => setTargetAudience(e.target.value)} placeholder="e.g., Diaspora Buyers" required />
          </div>
          <div>
            <Label htmlFor="headline">Headline Text *</Label>
            <Textarea id="headline" value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="e.g., Secure Abuja Land Without Flying In" required />
          </div>
          <div>
            <Label htmlFor="subheading">Subheading *</Label>
            <Textarea id="subheading" value={subheading} onChange={(e) => setSubheading(e.target.value)} placeholder="e.g., From London to New York..." required />
          </div>
          <div>
            <Label htmlFor="heroImageUrl">Hero Image URL</Label>
            <Input id="heroImageUrl" value={heroImageUrl} onChange={(e) => setHeroImageUrl(e.target.value)} placeholder="https://placehold.co/1200x800.png" />
          </div>
          <div>
            <Label htmlFor="heroImageHint">Hero Image AI Hint</Label>
            <Input id="heroImageHint" value={heroImageHint} onChange={(e) => setHeroImageHint(e.target.value)} placeholder="e.g., abuja skyline city view" />
          </div>
          <div>
            <Label htmlFor="linkedFormId">Linked Form *</Label>
            <Select value={linkedFormId} onValueChange={setLinkedFormId} required>
              <SelectTrigger><SelectValue placeholder="Select a form" /></SelectTrigger>
              <SelectContent>
                {mockLeadForms.map(form => (
                  <SelectItem key={form.id} value={form.id}>{form.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="assignedTags">Auto-assign Tags (comma-separated)</Label>
            <Input id="assignedTags" value={assignedTags} onChange={(e) => setAssignedTags(e.target.value)} placeholder="e.g., VIP, Diaspora, ₦50M+" />
          </div>
          <DialogFooter className="pt-4">
            <DialogClose asChild><Button type="button" variant="outline" onClick={onClose}>Cancel</Button></DialogClose>
            <Button type="submit">{pageData ? 'Save Changes' : 'Create Page'}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
