
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlusCircle, faEdit, faTrashAlt, faFilter, faUsers, faTags } from "@fortawesome/free-solid-svg-icons";
import { mockMarketingSegments, MarketingSegment } from '@/lib/mock-data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog";
import ClientFilterBuilder from '@/components/dashboard/marketing/client-filter-builder';
import { useToast } from '@/hooks/use-toast';

export default function MarketingSegmentsPage() {
  const [segments, setSegments] = useState<MarketingSegment[]>(mockMarketingSegments);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState(false);
  const [editingSegment, setEditingSegment] = useState<MarketingSegment | null>(null);
  const [newSegmentName, setNewSegmentName] = useState('');
  const [newSegmentDescription, setNewSegmentDescription] = useState('');
  const [newSegmentCriteria, setNewSegmentCriteria] = useState(''); // Simple text for now
  const { toast } = useToast();

  const handleOpenModal = (segment?: MarketingSegment) => {
    if (segment) {
      setEditingSegment(segment);
      setNewSegmentName(segment.name);
      setNewSegmentDescription(segment.description);
      setNewSegmentCriteria(segment.criteriaSummary);
    } else {
      setEditingSegment(null);
      setNewSegmentName('');
      setNewSegmentDescription('');
      setNewSegmentCriteria('');
    }
    setIsAddEditModalOpen(true);
  };

  const handleSaveSegment = () => {
    if (!newSegmentName || !newSegmentDescription || !newSegmentCriteria) {
      toast({ title: "Error", description: "Please fill all segment details.", variant: "destructive" });
      return;
    }

    if (editingSegment) {
      // Update existing segment (mock)
      setSegments(prev => prev.map(s => s.id === editingSegment.id ? { ...s, name: newSegmentName, description: newSegmentDescription, criteriaSummary: newSegmentCriteria } : s));
      toast({ title: "Segment Updated (Mock)", description: `${newSegmentName} has been updated.` });
    } else {
      // Add new segment (mock)
      const newSegment: MarketingSegment = {
        id: `seg_${Date.now()}`,
        name: newSegmentName,
        description: newSegmentDescription,
        criteriaSummary: newSegmentCriteria,
        clientCount: Math.floor(Math.random() * 100), // Mock client count
      };
      setSegments(prev => [newSegment, ...prev]);
      toast({ title: "Segment Added (Mock)", description: `${newSegment.name} has been created.` });
    }
    setIsAddEditModalOpen(false);
  };

  const handleDeleteSegment = (segmentId: string) => {
    // Mock delete
    const segmentName = segments.find(s => s.id === segmentId)?.name || 'Segment';
    setSegments(prev => prev.filter(s => s.id !== segmentId));
    toast({ title: "Segment Deleted (Mock)", description: `${segmentName} has been removed.`, variant: "destructive"});
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2"><FontAwesomeIcon icon={faTags} /> Client Segments</CardTitle>
            <CardDescription>Define and manage your target client groups for campaigns.</CardDescription>
          </div>
          <Button onClick={() => handleOpenModal()}>
            <FontAwesomeIcon icon={faPlusCircle} className="mr-2 h-4 w-4" /> Add New Segment
          </Button>
        </CardHeader>
        <CardContent>
          {segments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {segments.map((segment) => (
                <Card key={segment.id} className="flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                        <CardTitle className="text-lg">{segment.name}</CardTitle>
                        {/* <Badge variant="secondary">{segment.clientCount} Clients</Badge> */}
                    </div>
                    <CardDescription className="text-xs text-muted-foreground">
                        Criteria: {segment.criteriaSummary}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                     <p className="text-sm text-muted-foreground line-clamp-2">{segment.description}</p>
                     <p className="text-sm font-semibold mt-2 text-primary">{segment.clientCount} Clients (Mock)</p>
                  </CardContent>
                  <CardContent className="border-t pt-3 flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" className="text-xs" onClick={() => handleOpenModal(segment)}>
                            <FontAwesomeIcon icon={faEdit} className="mr-1.5 h-3 w-3"/> Edit
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs text-destructive hover:text-destructive/90" onClick={() => handleDeleteSegment(segment.id)}>
                           <FontAwesomeIcon icon={faTrashAlt} className="mr-1.5 h-3 w-3"/> Delete
                        </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-10">No segments defined yet. Click "Add New Segment" to start.</p>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Segment Modal */}
      <Dialog open={isAddEditModalOpen} onOpenChange={setIsAddEditModalOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>{editingSegment ? 'Edit Segment' : 'Create New Segment'}</DialogTitle>
            <DialogDescription>
              {editingSegment ? `Update details for ${editingSegment.name}.` : 'Define the criteria for your new client segment.'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4 max-h-[70vh] overflow-y-auto pr-2">
            <div>
              <Label htmlFor="segmentName">Segment Name *</Label>
              <Input id="segmentName" value={newSegmentName} onChange={(e) => setNewSegmentName(e.target.value)} placeholder="e.g., High Budget Diaspora" required />
            </div>
            <div>
              <Label htmlFor="segmentDescription">Description *</Label>
              <Input id="segmentDescription" value={newSegmentDescription} onChange={(e) => setNewSegmentDescription(e.target.value)} placeholder="e.g., Diaspora clients with budget over 50M NGN" required />
            </div>
            <div>
                <Label htmlFor="segmentCriteria">Criteria Summary *</Label>
                <Input id="segmentCriteria" value={newSegmentCriteria} onChange={(e) => setNewSegmentCriteria(e.target.value)} placeholder="e.g., Tag: Diaspora AND Budget: >50M" required />
                <p className="text-xs text-muted-foreground mt-1">Describe the main rules for this segment.</p>
            </div>
            {/* ClientFilterBuilder can be integrated here for complex rule creation in a real app */}
            {/* <div className="mt-4">
                <h3 className="text-sm font-medium mb-2">Define Rules (Advanced - Mock UI)</h3>
                <ClientFilterBuilder />
            </div> */}
          </div>
          <DialogFooter className="pt-4">
            <DialogClose asChild><Button type="button" variant="outline">Cancel</Button></DialogClose>
            <Button type="button" onClick={handleSaveSegment}>{editingSegment ? 'Save Changes' : 'Create Segment'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
