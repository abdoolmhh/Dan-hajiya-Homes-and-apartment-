
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlusCircle, faEdit, faEye, faTrashAlt, faCopy } from '@fortawesome/free-solid-svg-icons';
import { mockLandingPages as initialLandingPages, LandingPageItem, mockLeadForms } from '@/lib/mock-data';
import { useToast } from "@/hooks/use-toast";
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import EditLandingPageModal from '@/components/dashboard/marketing/EditLandingPageModal';
import LandingPagePreviewModal from '@/components/dashboard/marketing/LandingPagePreviewModal';

export default function CampaignLandingPagesPage() {
  const [landingPages, setLandingPages] = useState<LandingPageItem[]>(initialLandingPages);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPreviewModalOpen, setIsPreviewModalOpen] = useState(false);
  const [editingPage, setEditingPage] = useState<LandingPageItem | null>(null);
  const [previewingPage, setPreviewingPage] = useState<LandingPageItem | null>(null);
  const { toast } = useToast();

  const handleOpenEditModal = (page?: LandingPageItem) => {
    setEditingPage(page || null); // Pass null for new page
    setIsEditModalOpen(true);
  };

  const handleOpenPreviewModal = (page: LandingPageItem) => {
    setPreviewingPage(page);
    setIsPreviewModalOpen(true);
  };

  const handleSavePage = (pageData: LandingPageItem) => {
    if (editingPage) {
      // Update existing page
      setLandingPages(prev => prev.map(p => p.id === pageData.id ? pageData : p));
      toast({ title: "Page Updated", description: `${pageData.name} has been updated.` });
    } else {
      // Add new page
      const newPageWithId = { ...pageData, id: `lp_${Date.now()}` };
      setLandingPages(prev => [newPageWithId, ...prev]);
      toast({ title: "Page Added", description: `${pageData.name} has been created.` });
    }
    setIsEditModalOpen(false);
  };

  const togglePageStatus = (pageId: string) => {
    setLandingPages(prev => prev.map(p => {
      if (p.id === pageId) {
        const newStatus = p.status === 'Active' ? 'Inactive' : 'Active';
        if (newStatus === 'Active') {
          toast({ title: "Page Activated", description: `${p.name} is now live on the Main Website (Mock).` });
        } else {
          toast({ title: "Page Deactivated", description: `${p.name} is no longer live on the Main Website (Mock).` });
        }
        return { ...p, status: newStatus };
      }
      return p;
    }));
  };

  const handleDeletePage = (pageId: string) => {
    // Mock delete
    const pageName = landingPages.find(p => p.id === pageId)?.name || 'Page';
    setLandingPages(prev => prev.filter(p => p.id !== pageId));
    toast({ title: "Page Deleted (Mock)", description: `${pageName} has been removed.`, variant: "destructive" });
  };

  const handleDuplicatePage = (page: LandingPageItem) => {
     // Mock duplicate
    const duplicatedPage: LandingPageItem = {
      ...page,
      id: `lp_copy_${Date.now()}`,
      name: `${page.name} (Copy)`,
      status: 'Inactive',
    };
    setLandingPages(prev => [duplicatedPage, ...prev]);
    toast({ title: "Page Duplicated (Mock)", description: `${page.name} has been duplicated as ${duplicatedPage.name}.` });
  };


  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Campaign Landing Pages</CardTitle>
            <CardDescription>Manage pre-built landing pages. Active pages appear on the Main Website.</CardDescription>
          </div>
          <Button onClick={() => handleOpenEditModal()}>
            <FontAwesomeIcon icon={faPlusCircle} className="mr-2 h-4 w-4" /> New Landing Page
          </Button>
        </CardHeader>
        <CardContent>
          {landingPages.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {landingPages.map((page) => (
                <Card key={page.id} className="flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{page.name}</CardTitle>
                         <Switch
                            checked={page.status === 'Active'}
                            onCheckedChange={() => togglePageStatus(page.id)}
                            aria-label={`Toggle status for ${page.name}`}
                        />
                    </div>
                    <CardDescription className="text-xs">
                        Target: {page.targetAudience} | Status: <Badge variant={page.status === 'Active' ? 'default' : 'outline'} className={`capitalize ${page.status === 'Active' ? 'bg-green-500 hover:bg-green-600' : ''}`}>{page.status}</Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-2">
                     {page.heroImageUrl && (
                        <div className="relative h-24 w-full rounded-md overflow-hidden bg-muted">
                            <Image src={page.heroImageUrl} alt={`${page.name} background`} layout="fill" objectFit="cover" data-ai-hint={page.heroImageHint || "landing page background"}/>
                        </div>
                     )}
                     <p className="text-xs text-muted-foreground line-clamp-1" title={page.headline}>Headline: {page.headline}</p>
                     {page.assignedTags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                            {page.assignedTags.slice(0,3).map(tag => <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>)}
                            {page.assignedTags.length > 3 && <Badge variant="secondary" className="text-xs">...</Badge>}
                        </div>
                     )}
                  </CardContent>
                  <CardFooter className="border-t pt-3 flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Preview" onClick={() => handleOpenPreviewModal(page)}>
                            <FontAwesomeIcon icon={faEye} className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Edit" onClick={() => handleOpenEditModal(page)}>
                            <FontAwesomeIcon icon={faEdit} className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="Duplicate" onClick={() => handleDuplicatePage(page)}>
                            <FontAwesomeIcon icon={faCopy} className="h-4 w-4" />
                        </Button>
                         <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive/80 h-8 w-8" title="Delete" onClick={() => handleDeletePage(page.id)}>
                            <FontAwesomeIcon icon={faTrashAlt} className="h-4 w-4" />
                        </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-10">No landing pages created yet.</p>
          )}
        </CardContent>
      </Card>

      {isEditModalOpen && (
        <EditLandingPageModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSavePage}
          pageData={editingPage}
        />
      )}
      {isPreviewModalOpen && previewingPage && (
        <LandingPagePreviewModal
          isOpen={isPreviewModalOpen}
          onClose={() => setIsPreviewModalOpen(false)}
          page={previewingPage}
        />
      )}
    </div>
  );
}
